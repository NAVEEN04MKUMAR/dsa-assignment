// Striver's SDE Sheet - Day 2: Arrays Part 2
// Run: node striver-sde-sheet/day-02-arrays-part-2.js

// ---------------------------------------------------------------------------
// Rotate Image by 90 degrees (clockwise), n x n matrix.
// ---------------------------------------------------------------------------

// Brute: copy row i into column (n - 1 - i) of a new matrix.
// Time: O(n^2)   Space: O(n^2)
function rotateMatrixCopy(matrix) {
  const n = matrix.length;
  const rotated = Array.from({ length: n }, () => Array(n).fill(0));
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      rotated[j][n - i - 1] = matrix[i][j];
    }
  }
  return rotated;
}

// Optimal: transpose in place, then reverse every row.
// Time: O(n^2)   Space: O(1)
function rotateMatrixInPlace(matrix) {
  const n = matrix.length;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      [matrix[j][i], matrix[i][j]] = [matrix[i][j], matrix[j][i]];
    }
  }
  for (let i = 0; i < n; i++) matrix[i].reverse();
  return matrix;
}

// ---------------------------------------------------------------------------
// Merge Overlapping Intervals
// Input: [[1,3],[2,6],[8,10],[15,18]]  Output: [[1,6],[8,10],[15,18]]
// ---------------------------------------------------------------------------

// Brute: sort, then for each interval scan forward and extend while overlapping;
// skip intervals already covered by the last merged one.
// Time: O(n log n) + O(2n)   Space: O(n) for the answer
function mergeIntervalsBrute(input) {
  const intervals = input.map((x) => [...x]).sort((a, b) => a[0] - b[0]);
  const n = intervals.length;
  const ans = [];
  for (let i = 0; i < n; i++) {
    const start = intervals[i][0];
    let end = intervals[i][1];
    // already merged into the previous interval
    if (ans.length && end <= ans[ans.length - 1][1]) continue;
    for (let j = i + 1; j < n; j++) {
      if (intervals[j][0] <= end) end = Math.max(end, intervals[j][1]);
      else break;
    }
    ans.push([start, end]);
  }
  return ans;
}

// Optimal: sort, then merge in a single pass against the last merged interval.
// Time: O(n log n) + O(n)   Space: O(n) for the answer
function mergeIntervals(input) {
  if (input.length === 0) return [];
  const intervals = input.map((x) => [...x]).sort((a, b) => a[0] - b[0]);
  const ans = [intervals[0]];
  for (let i = 1; i < intervals.length; i++) {
    const last = ans[ans.length - 1];
    const curr = intervals[i];
    if (curr[0] <= last[1]) last[1] = Math.max(last[1], curr[1]); // overlap
    else ans.push(curr); // no overlap
  }
  return ans;
}

// ---------------------------------------------------------------------------
// Merge two sorted arrays (LeetCode 88): nums1 has length m + n, the last n
// slots are 0 placeholders; store the merged result inside nums1.
// ---------------------------------------------------------------------------

// With an extra array: classic two-pointer merge, then copy back.
// Time: O(m + n)   Space: O(m + n)
function mergeSortedWithExtraSpace(nums1, m, nums2, n) {
  const merged = new Array(m + n);
  let left = 0;
  let right = 0;
  let index = 0;
  while (left < m && right < n) {
    if (nums1[left] <= nums2[right]) merged[index++] = nums1[left++];
    else merged[index++] = nums2[right++];
  }
  while (left < m) merged[index++] = nums1[left++];
  while (right < n) merged[index++] = nums2[right++];
  for (let i = 0; i < m + n; i++) nums1[i] = merged[i];
  return nums1;
}

// Without extra space: fill nums1 from the back with the larger element.
// Time: O(m + n)   Space: O(1)
function mergeSortedInPlace(nums1, m, nums2, n) {
  let lastIndex = m + n - 1;
  let left = m - 1;
  let right = n - 1;
  while (left >= 0 && right >= 0) {
    if (nums1[left] > nums2[right]) nums1[lastIndex--] = nums1[left--];
    else nums1[lastIndex--] = nums2[right--];
  }
  while (right >= 0) nums1[lastIndex--] = nums2[right--];
  return nums1;
}

// ---------------------------------------------------------------------------
// Find the duplicate in an array of N + 1 integers (values in 1..N).
// ---------------------------------------------------------------------------

// Frequency array: return the first value seen twice.
// Time: O(n)   Space: O(n)
function findDuplicateFrequency(arr) {
  const freq = Array(arr.length + 1).fill(0);
  for (const x of arr) {
    if (freq[x] === 0) freq[x] = 1;
    else return x;
  }
  return -1;
}

// Floyd's cycle detection: treat i -> arr[i] as a linked list; the duplicate
// is the entrance of the cycle.
// Time: O(n)   Space: O(1)
function findDuplicateFloyd(arr) {
  let slow = arr[0];
  let fast = arr[0];
  // phase 1: find a meeting point inside the cycle
  do {
    slow = arr[slow];
    fast = arr[arr[fast]];
  } while (slow !== fast);
  // phase 2: find the entrance of the cycle
  fast = arr[0];
  while (slow !== fast) {
    slow = arr[slow];
    fast = arr[fast];
  }
  return slow;
}

// ---------------------------------------------------------------------------
// Repeat and Missing Number: array of size n with values 1..n where one value
// appears twice (repeating) and one is absent (missing). Returns [repeating, missing].
// ---------------------------------------------------------------------------

// Brute: count every candidate 1..n. Time: O(n^2)   Space: O(1)
function repeatMissingBrute(a) {
  const n = a.length;
  let repeated = -1;
  let missing = -1;
  for (let i = 1; i <= n; i++) {
    let count = 0;
    for (let j = 0; j < n; j++) if (a[j] === i) count++;
    if (count === 2) repeated = i;
    else if (count === 0) missing = i;
    if (repeated !== -1 && missing !== -1) break;
  }
  return [repeated, missing];
}

// Math: with x = repeating, y = missing
//   S - Sn   = x - y
//   S2 - S2n = x^2 - y^2  =>  x + y = (S2 - S2n) / (x - y)
// Time: O(n)   Space: O(1)
function repeatMissingMath(c) {
  const n = c.length;
  const sn = (n * (n + 1)) / 2;
  const s2n = (n * (n + 1) * (2 * n + 1)) / 6;
  let s = 0;
  let s2 = 0;
  for (const x of c) {
    s += x;
    s2 += x * x;
  }
  const val1 = s - sn; // x - y
  const val2 = (s2 - s2n) / val1; // x + y
  const x = (val1 + val2) / 2;
  const y = x - val1;
  return [x, y];
}

// XOR: xor of all elements and 1..n gives x ^ y; split numbers into two groups
// by the rightmost set bit, then check which group value actually repeats.
// Time: O(n)   Space: O(1)
function repeatMissingXor(c) {
  const n = c.length;
  let xr = 0;
  for (let i = 0; i < n; i++) {
    xr ^= c[i];
    xr ^= i + 1;
  }
  const bit = xr & ~(xr - 1); // isolate the rightmost set bit
  let zero = 0;
  let one = 0;
  for (let i = 0; i < n; i++) {
    if ((c[i] & bit) !== 0) one ^= c[i];
    else zero ^= c[i];
  }
  for (let i = 1; i <= n; i++) {
    if ((i & bit) !== 0) one ^= i;
    else zero ^= i;
  }
  let cnt = 0;
  for (const x of c) if (x === zero) cnt++;
  return cnt === 2 ? [zero, one] : [one, zero];
}

// ---------------------------------------------------------------------------
// Count Inversions: number of pairs (i < j) with a[i] > a[j].
// Brute force. Time: O(n^2)   Space: O(1)
// (The merge-sort counting idea is used in Day 3 "Reverse Pairs".)
// ---------------------------------------------------------------------------
function countInversions(a) {
  let cnt = 0;
  for (let i = 0; i < a.length; i++) {
    for (let j = i + 1; j < a.length; j++) {
      if (a[i] > a[j]) cnt++;
    }
  }
  return cnt;
}

module.exports = {
  rotateMatrixCopy,
  rotateMatrixInPlace,
  mergeIntervalsBrute,
  mergeIntervals,
  mergeSortedWithExtraSpace,
  mergeSortedInPlace,
  findDuplicateFrequency,
  findDuplicateFloyd,
  repeatMissingBrute,
  repeatMissingMath,
  repeatMissingXor,
  countInversions,
};

if (require.main === module) {
  const m3 = () => [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
  console.log('Rotate (copy):    ', JSON.stringify(rotateMatrixCopy(m3())));
  console.log('Rotate (in place):', JSON.stringify(rotateMatrixInPlace(m3())));

  const intervals = [[1, 3], [2, 6], [8, 10], [15, 18]];
  console.log('Merge intervals (brute):  ', JSON.stringify(mergeIntervalsBrute(intervals)));
  console.log('Merge intervals (optimal):', JSON.stringify(mergeIntervals(intervals)));

  console.log('Merge sorted (extra space):', mergeSortedWithExtraSpace([1, 2, 3, 0, 0, 0], 3, [2, 5, 6], 3).join(' '));
  console.log('Merge sorted (in place):   ', mergeSortedInPlace([1, 2, 3, 0, 0, 0], 3, [2, 5, 6], 3).join(' '));

  console.log('Find duplicate (frequency/Floyd):',
    findDuplicateFrequency([1, 3, 4, 2, 2]), findDuplicateFloyd([1, 3, 4, 2, 2])); // 2 2

  console.log('Repeat & missing (brute):', repeatMissingBrute([1, 2, 3, 4, 4])); // [4, 5]
  console.log('Repeat & missing (math): ', repeatMissingMath([1, 2, 3, 4, 5, 6, 7, 7])); // [7, 8]
  console.log('Repeat & missing (xor):  ', repeatMissingXor([1, 2, 3, 3])); // [3, 4]

  console.log('Count inversions [5,4,3,2,1]:', countInversions([5, 4, 3, 2, 1])); // 10
}
