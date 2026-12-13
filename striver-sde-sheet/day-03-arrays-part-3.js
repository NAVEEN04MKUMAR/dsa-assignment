// Striver's SDE Sheet - Day 3: Arrays Part 3
// Run: node striver-sde-sheet/day-03-arrays-part-3.js

// ---------------------------------------------------------------------------
// Search in a 2D matrix: every row is sorted and the first element of a row is
// greater than the last element of the previous row. Is `target` present?
// ---------------------------------------------------------------------------

// Brute: scan every cell. Time: O(n*m)   Space: O(1)
function searchMatrixBrute(matrix, target) {
  for (const row of matrix) {
    for (const value of row) {
      if (value === target) return true;
    }
  }
  return false;
}

// Binary search on a single sorted array. Time: O(log n)   Space: O(1)
function binarySearch(nums, target) {
  let low = 0;
  let high = nums.length - 1; // fixed: `high` was an implicit global
  while (low <= high) {
    const mid = Math.floor((low + high) / 2); // fixed: was Math.floor((low + high / 2))
    if (nums[mid] === target) return true;
    if (nums[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return false; // fixed: used to fall through and return undefined
}

// Better: find the only row whose range can contain target, binary search it.
// Time: O(n + log m)   Space: O(1)
function searchMatrixRowBinarySearch(matrix, target) {
  const m = matrix[0].length;
  for (const row of matrix) {
    if (row[0] <= target && target <= row[m - 1]) return binarySearch(row, target);
  }
  return false;
}

// Optimal: treat the matrix as one flattened sorted array of n*m elements and
// map an index back to (row, col) = (Math.floor(idx / m), idx % m).
// Time: O(log(n*m))   Space: O(1)
function searchMatrix(matrix, target) {
  const n = matrix.length;
  const m = matrix[0].length;
  let low = 0;
  let high = n * m - 1;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const value = matrix[Math.floor(mid / m)][mid % m];
    if (value === target) return true;
    if (value < target) low = mid + 1;
    else high = mid - 1;
  }
  return false;
}

// ---------------------------------------------------------------------------
// Pow(x, n)
// ---------------------------------------------------------------------------

// Brute: multiply n times (n >= 0). Time: O(n)   Space: O(1)
function powBrute(x, n) {
  let ans = 1.0;
  for (let i = 0; i < n; i++) ans *= x;
  return ans;
}

// Binary exponentiation: square x and halve n when n is even, otherwise use
// one factor. Negative n returns the reciprocal.
// Time: O(log n)   Space: O(1)
function myPow(x, n) {
  if (x === 0 || x === 1) return x;
  let ans = 1.0;
  let num = Math.abs(n);
  let base = x;
  while (num > 0) {
    if (num % 2 === 1) {
      ans *= base;
      num -= 1;
    } else {
      base *= base;
      num /= 2;
    }
  }
  return n < 0 ? 1 / ans : ans;
}

// ---------------------------------------------------------------------------
// Majority Element (> n/2 times). Return -1 if it does not exist.
// ---------------------------------------------------------------------------

// Brute: count every element. Time: O(n^2)   Space: O(1)
function majorityElementBrute(arr) {
  const n = arr.length;
  for (let i = 0; i < n; i++) {
    let count = 0; // fixed: `count` was an implicit global
    for (let j = 0; j < n; j++) if (arr[j] === arr[i]) count++;
    if (count > Math.floor(n / 2)) return arr[i];
  }
  return -1;
}

// Hash map of frequencies. Time: O(n)   Space: O(n)
function majorityElementMap(arr) {
  const n = arr.length;
  const map = new Map();
  for (const num of arr) map.set(num, (map.get(num) || 0) + 1);
  for (const [num, count] of map) {
    if (count > Math.floor(n / 2)) return num;
  }
  return -1;
}

// Moore's Voting Algorithm: the majority element survives pairwise
// cancellation; a second pass verifies it.
// Time: O(n) + O(n)   Space: O(1)
function majorityElement(arr) {
  let count = 0;
  let element;
  for (const x of arr) {
    if (count === 0) {
      count = 1;
      element = x;
    } else if (x === element) count++;
    else count--;
  }
  let count1 = 0;
  for (const x of arr) if (x === element) count1++;
  return count1 > Math.floor(arr.length / 2) ? element : -1;
}

// ---------------------------------------------------------------------------
// Majority Elements (> n/3 times). There can be at most two such elements.
// ---------------------------------------------------------------------------

// Brute: count each candidate that is not already in the answer.
// Time: O(n^2)   Space: O(1)
function majorityElementsNBy3Brute(v) {
  const n = v.length;
  const ls = [];
  for (let i = 0; i < n; i++) {
    if (!ls.includes(v[i])) {
      let cnt = 0;
      for (let j = 0; j < n; j++) if (v[j] === v[i]) cnt++;
      if (cnt > Math.floor(n / 3)) ls.push(v[i]);
    }
    if (ls.length === 2) break;
  }
  return ls;
}

// Hash map: add an element the moment its count reaches floor(n/3) + 1.
// Time: O(n)   Space: O(n)
function majorityElementsNBy3Map(v) {
  const n = v.length;
  const ls = [];
  const mpp = new Map();
  const mini = Math.floor(n / 3) + 1;
  for (const x of v) {
    mpp.set(x, (mpp.get(x) || 0) + 1);
    if (mpp.get(x) === mini) ls.push(x);
    if (ls.length === 2) break;
  }
  return ls;
}

// Extended Moore's Voting: keep two candidates, then verify their counts.
// Time: O(n) + O(n)   Space: O(1)
function majorityElementsNBy3(v) {
  let cnt1 = 0;
  let cnt2 = 0;
  let el1 = -Infinity;
  let el2 = -Infinity;
  for (const x of v) {
    if (cnt1 === 0 && el2 !== x) {
      cnt1 = 1;
      el1 = x;
    } else if (cnt2 === 0 && el1 !== x) {
      cnt2 = 1;
      el2 = x;
    } else if (x === el1) cnt1++;
    else if (x === el2) cnt2++;
    else {
      cnt1--;
      cnt2--;
    }
  }
  cnt1 = 0;
  cnt2 = 0;
  for (const x of v) {
    if (x === el1) cnt1++;
    if (x === el2) cnt2++;
  }
  const mini = Math.floor(v.length / 3) + 1;
  const ls = [];
  if (cnt1 >= mini) ls.push(el1);
  if (cnt2 >= mini) ls.push(el2);
  return ls;
}

// ---------------------------------------------------------------------------
// Reverse Pairs: count pairs (i < j) with a[i] > 2 * a[j].
// ---------------------------------------------------------------------------

// Brute: check every pair. Time: O(n^2)   Space: O(1)
function reversePairsBrute(a) {
  let cnt = 0;
  for (let i = 0; i < a.length; i++) {
    for (let j = i + 1; j < a.length; j++) {
      if (a[i] > 2 * a[j]) cnt++;
    }
  }
  return cnt;
}

// Standard merge step of merge sort.
function merge(arr, low, mid, high) {
  const temp = [];
  let left = low;
  let right = mid + 1;
  while (left <= mid && right <= high) {
    if (arr[left] <= arr[right]) temp.push(arr[left++]);
    else temp.push(arr[right++]);
  }
  while (left <= mid) temp.push(arr[left++]);
  while (right <= high) temp.push(arr[right++]);
  for (let i = low; i <= high; i++) arr[i] = temp[i - low];
}

// Both halves are sorted, so for each left element the matching right
// elements form a prefix; the right pointer only moves forward.
function countReversePairsAcross(arr, low, mid, high) {
  let right = mid + 1;
  let cnt = 0;
  for (let i = low; i <= mid; i++) {
    while (right <= high && arr[i] > 2 * arr[right]) right++;
    cnt += right - (mid + 1);
  }
  return cnt;
}

function mergeSortCount(arr, low, high) {
  if (low >= high) return 0;
  const mid = Math.floor((low + high) / 2);
  let cnt = 0;
  cnt += mergeSortCount(arr, low, mid);
  cnt += mergeSortCount(arr, mid + 1, high);
  cnt += countReversePairsAcross(arr, low, mid, high);
  merge(arr, low, mid, high);
  return cnt;
}

// Optimal: modified merge sort. Time: O(2n log n)   Space: O(n)
function reversePairs(a) {
  return mergeSortCount([...a], 0, a.length - 1);
}

module.exports = {
  searchMatrixBrute,
  binarySearch,
  searchMatrixRowBinarySearch,
  searchMatrix,
  powBrute,
  myPow,
  majorityElementBrute,
  majorityElementMap,
  majorityElement,
  majorityElementsNBy3Brute,
  majorityElementsNBy3Map,
  majorityElementsNBy3,
  reversePairsBrute,
  reversePairs,
};

if (require.main === module) {
  const matrix = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]];
  console.log('Search 8 (brute):', searchMatrixBrute(matrix, 8)); // true
  console.log('Search 13 (row + binary search):', searchMatrixRowBinarySearch(matrix, 13)); // false
  console.log('Search 7 (row + binary search):', searchMatrixRowBinarySearch(matrix, 7)); // true
  console.log('Search 12 (flattened binary search):', searchMatrix(matrix, 12)); // true

  console.log('pow(2, 3) brute:', powBrute(2, 3)); // 8
  console.log('myPow(2, 21):', myPow(2, 21)); // 2097152
  console.log('myPow(2, -2):', myPow(2, -2)); // 0.25

  const maj = [1, 1, 1, 2, 2, 2, 4, 4, 4, 4, 4, 4, 4];
  console.log('Majority > n/2 (brute/map/Moore):',
    majorityElementBrute(maj), majorityElementMap(maj), majorityElement(maj)); // 4 4 4

  const maj3 = [11, 33, 33, 11, 33, 11];
  console.log('Majority > n/3 (brute):', majorityElementsNBy3Brute(maj3).join(' '));
  console.log('Majority > n/3 (map):  ', majorityElementsNBy3Map(maj3).join(' '));
  console.log('Majority > n/3 (Moore):', majorityElementsNBy3(maj3).join(' '));

  console.log('Reverse pairs [4,1,2,3,1] (brute/merge sort):',
    reversePairsBrute([4, 1, 2, 3, 1]), reversePairs([4, 1, 2, 3, 1])); // 3 3
}
