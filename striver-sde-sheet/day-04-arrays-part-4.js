// Striver's SDE Sheet - Day 4: Arrays Part 4 (hashing)
// Run: node striver-sde-sheet/day-04-arrays-part-4.js

// ---------------------------------------------------------------------------
// Two Sum. Variant 1: is there a pair with sum = target ("YES"/"NO")?
//          Variant 2: return the indices of that pair ([-1, -1] if none).
// ---------------------------------------------------------------------------

// Brute, variant 1. Time: O(n^2)   Space: O(1)
function twoSumExistsBrute(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] + arr[j] === target) return 'YES';
    }
  }
  return 'NO';
}

// Brute, variant 2. Time: O(n^2)   Space: O(1)
function twoSumIndicesBrute(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] + arr[j] === target) return [i, j];
    }
  }
  return [-1, -1];
}

// Hash map, variant 1: look for target - num among the numbers seen so far.
// Time: O(n)   Space: O(n)
function twoSumExists(arr, target) {
  const seen = new Map();
  for (let i = 0; i < arr.length; i++) {
    if (seen.has(target - arr[i])) return 'YES';
    seen.set(arr[i], i);
  }
  return 'NO';
}

// Hash map, variant 2. Time: O(n)   Space: O(n)
function twoSumIndices(arr, target) {
  const seen = new Map();
  for (let i = 0; i < arr.length; i++) {
    const needed = target - arr[i];
    if (seen.has(needed)) return [seen.get(needed), i];
    seen.set(arr[i], i);
  }
  return [-1, -1];
}

// Two pointers on a sorted copy, variant 1 only (sorting loses the indices).
// Time: O(n log n)   Space: O(n) for the sorted copy
function twoSumExistsTwoPointer(input, target) {
  const arr = [...input].sort((a, b) => a - b); // fixed: the array must be sorted
  let left = 0;
  let right = arr.length - 1;
  while (left < right) {
    const sum = arr[left] + arr[right];
    if (sum === target) return 'YES';
    if (sum < target) left++;
    else right--; // fixed: was left--
  }
  return 'NO';
}

// ---------------------------------------------------------------------------
// 4Sum: all unique quadruplets with sum = target.
// ---------------------------------------------------------------------------

// Brute: four nested loops, sorted quadruplets de-duplicated through a Set of
// strings. Time: O(n^4)   Space: O(number of quadruplets)
function fourSumBrute(nums, target) {
  const n = nums.length;
  const set = new Set();
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      for (let k = j + 1; k < n; k++) {
        for (let l = k + 1; l < n; l++) {
          if (nums[i] + nums[j] + nums[k] + nums[l] === target) {
            const temp = [nums[i], nums[j], nums[k], nums[l]].sort((a, b) => a - b);
            set.add(JSON.stringify(temp)); // fixed: a Set of arrays does not de-duplicate
          }
        }
      }
    }
  }
  return Array.from(set, (s) => JSON.parse(s));
}

// Better: three loops plus a hash set for the fourth number.
// Time: O(n^3 * log m)   Space: O(n) + O(number of quadruplets)
function fourSumHashing(arr, target) {
  const n = arr.length;
  const set = new Set();
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const hashset = new Set();
      for (let k = j + 1; k < n; k++) {
        const fourth = target - (arr[i] + arr[j] + arr[k]);
        if (hashset.has(fourth)) {
          const temp = [arr[i], arr[j], arr[k], fourth].sort((a, b) => a - b);
          set.add(JSON.stringify(temp));
        }
        hashset.add(arr[k]);
      }
    }
  }
  return Array.from(set, (s) => JSON.parse(s));
}

// Optimal: sort, fix i and j, then two pointers k and l; skip duplicates.
// Time: O(n^3)   Space: O(1) besides the output
function fourSum(input, target) {
  const arr = [...input].sort((a, b) => a - b);
  const n = arr.length;
  const ans = [];
  for (let i = 0; i < n; i++) {
    if (i > 0 && arr[i] === arr[i - 1]) continue;
    for (let j = i + 1; j < n; j++) {
      if (j > i + 1 && arr[j] === arr[j - 1]) continue; // fixed: was j > 0
      let k = j + 1;
      let l = n - 1;
      while (k < l) {
        const sum = arr[i] + arr[j] + arr[k] + arr[l];
        if (sum === target) {
          ans.push([arr[i], arr[j], arr[k], arr[l]]);
          k++;
          l--;
          // fixed: skip all duplicates (a single `continue` did not skip them)
          while (k < l && arr[k] === arr[k - 1]) k++;
          while (k < l && arr[l] === arr[l + 1]) l--;
        } else if (sum < target) k++;
        else l--;
      }
    }
  }
  return ans;
}

// ---------------------------------------------------------------------------
// Longest Consecutive Sequence (e.g. [100,4,200,1,3,2] -> 4 for 1,2,3,4).
// ---------------------------------------------------------------------------

function linearSearch(arr, num) {
  for (const x of arr) if (x === num) return true;
  return false;
}

// Brute: from every element, keep searching for the next number.
// Time: O(n^2)   Space: O(1)
function longestConsecutiveBrute(arr) {
  if (arr.length === 0) return 0;
  let longest = 1;
  for (const start of arr) {
    let x = start;
    let count = 1;
    while (linearSearch(arr, x + 1)) {
      x += 1;
      count += 1;
    }
    longest = Math.max(longest, count);
  }
  return longest;
}

// Better: sort, then walk counting runs (duplicates are ignored).
// Time: O(n log n) + O(n)   Space: O(1) (sorts a copy here)
function longestConsecutiveSorting(input) {
  if (input.length === 0) return 0;
  const arr = [...input].sort((a, b) => a - b);
  let lastSmaller = arr[0];
  let count = 1;
  let longest = 1;
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] === lastSmaller + 1) {
      count += 1;
      lastSmaller = arr[i];
    } else if (arr[i] !== lastSmaller) {
      count = 1;
      lastSmaller = arr[i];
    }
    longest = Math.max(longest, count);
  }
  return longest;
}

// Optimal: put everything in a Set and only start counting from numbers that
// have no predecessor (x - 1 not in the set).
// Time: O(n) + O(2n) ~ O(3n)   Space: O(n)
function longestConsecutive(arr) {
  if (arr.length === 0) return 0;
  const set = new Set(arr);
  let longest = 1;
  for (const it of set) {
    if (!set.has(it - 1)) {
      let count = 1;
      let x = it;
      while (set.has(x + 1)) {
        x += 1;
        count += 1;
      }
      longest = Math.max(longest, count);
    }
  }
  return longest;
}

// ---------------------------------------------------------------------------
// Largest subarray with sum 0: if the same prefix sum appears at indices i < j,
// the subarray (i, j] sums to 0. Store the first index of every prefix sum.
// Time: O(n)   Space: O(n)
// ---------------------------------------------------------------------------
function largestZeroSumSubarray(a) {
  const firstIndex = new Map();
  let maxLen = 0;
  let sum = 0;
  for (let i = 0; i < a.length; i++) {
    sum += a[i];
    if (sum === 0) {
      maxLen = i + 1;
    } else if (firstIndex.has(sum)) {
      maxLen = Math.max(maxLen, i - firstIndex.get(sum));
    } else {
      firstIndex.set(sum, i);
    }
  }
  return maxLen;
}

// ---------------------------------------------------------------------------
// Count the number of subarrays with XOR equal to k.
// ---------------------------------------------------------------------------

// Brute: every subarray, XOR computed from scratch. Time: O(n^3)   Space: O(1)
function subarraysWithXorKBrute(a, k) {
  let cnt = 0;
  for (let i = 0; i < a.length; i++) {
    for (let j = i; j < a.length; j++) {
      let xorr = 0;
      for (let t = i; t <= j; t++) xorr ^= a[t];
      if (xorr === k) cnt++;
    }
  }
  return cnt;
}

// Better: extend the XOR as j moves. Time: O(n^2)   Space: O(1)
function subarraysWithXorKBetter(a, k) {
  let cnt = 0;
  for (let i = 0; i < a.length; i++) {
    let xorr = 0;
    for (let j = i; j < a.length; j++) {
      xorr ^= a[j];
      if (xorr === k) cnt++;
    }
  }
  return cnt;
}

// Optimal: prefix XOR xr; a subarray ending here has XOR k when an earlier
// prefix equals xr ^ k. Count earlier prefixes in a map.
// Time: O(n)   Space: O(n)
function subarraysWithXorK(a, k) {
  let xr = 0;
  const mpp = new Map([[0, 1]]);
  let cnt = 0;
  for (const x of a) {
    xr ^= x;
    cnt += mpp.get(xr ^ k) || 0;
    mpp.set(xr, (mpp.get(xr) || 0) + 1);
  }
  return cnt;
}

// ---------------------------------------------------------------------------
// Longest Substring Without Repeating Characters.
// ---------------------------------------------------------------------------

// Brute: from every start, extend until a character repeats.
// Time: O(n^2)   Space: O(n)
function longestUniqueSubstringBrute(str) {
  let maxLength = 0; // fixed: Number.MIN_VALUE is a tiny positive number, not a minimum
  for (let i = 0; i < str.length; i++) {
    const charSet = new Set();
    let j = i;
    while (j < str.length && !charSet.has(str[j])) {
      charSet.add(str[j]);
      j++;
    }
    // fixed: also counts substrings that reach the end of the string
    maxLength = Math.max(maxLength, j - i);
  }
  return maxLength;
}

// Sliding window with a Set: shrink from the left while there is a duplicate.
// Time: O(2n)   Space: O(n)
function longestUniqueSubstringSet(str) {
  let maxLength = 0;
  const charSet = new Set();
  let left = 0;
  for (let right = 0; right < str.length; right++) {
    while (charSet.has(str[right])) {
      charSet.delete(str[left]);
      left++;
    }
    charSet.add(str[right]);
    maxLength = Math.max(maxLength, right - left + 1);
  }
  return maxLength;
}

// Optimal: remember the last index of every character and jump `left` past it.
// Time: O(n)   Space: O(n)
function lengthOfLongestSubstring(s) {
  const lastIndex = new Map();
  let left = 0;
  let len = 0;
  for (let right = 0; right < s.length; right++) {
    if (lastIndex.has(s[right])) left = Math.max(lastIndex.get(s[right]) + 1, left);
    lastIndex.set(s[right], right);
    len = Math.max(len, right - left + 1);
  }
  return len;
}

module.exports = {
  twoSumExistsBrute,
  twoSumIndicesBrute,
  twoSumExists,
  twoSumIndices,
  twoSumExistsTwoPointer,
  fourSumBrute,
  fourSumHashing,
  fourSum,
  longestConsecutiveBrute,
  longestConsecutiveSorting,
  longestConsecutive,
  largestZeroSumSubarray,
  subarraysWithXorKBrute,
  subarraysWithXorKBetter,
  subarraysWithXorK,
  longestUniqueSubstringBrute,
  longestUniqueSubstringSet,
  lengthOfLongestSubstring,
};

if (require.main === module) {
  const arr = [1, 4, 5, 6, 7, 2];
  console.log('Two sum exists 99 (brute/map/two-pointer):',
    twoSumExistsBrute(arr, 99), twoSumExists(arr, 99), twoSumExistsTwoPointer(arr, 99)); // NO NO NO
  console.log('Two sum exists 3 (brute/map/two-pointer):',
    twoSumExistsBrute(arr, 3), twoSumExists(arr, 3), twoSumExistsTwoPointer(arr, 3)); // YES YES YES
  console.log('Two sum indices 3 (brute/map):', twoSumIndicesBrute(arr, 3), twoSumIndices(arr, 3)); // [0,5] [0,5]

  const nums = [4, 3, 3, 4, 4, 2, 1, 2, 1, 1];
  console.log('4Sum = 9 (brute):  ', JSON.stringify(fourSumBrute(nums, 9)));
  console.log('4Sum = 9 (hashing):', JSON.stringify(fourSumHashing(nums, 9)));
  console.log('4Sum = 9 (optimal):', JSON.stringify(fourSum(nums, 9)));

  const seq = [100, 4, 200, 1, 3, 2];
  console.log('Longest consecutive (brute/sort/set):',
    longestConsecutiveBrute(seq), longestConsecutiveSorting(seq), longestConsecutive(seq)); // 4 4 4

  console.log('Largest zero-sum subarray [9,-3,3,-1,6,-5]:', largestZeroSumSubarray([9, -3, 3, -1, 6, -5])); // 5

  const xa = [4, 2, 2, 6, 4];
  console.log('Subarrays with XOR 6 (brute/better/optimal):',
    subarraysWithXorKBrute(xa, 6), subarraysWithXorKBetter(xa, 6), subarraysWithXorK(xa, 6)); // 4 4 4

  const s = 'takeUforward';
  console.log('Longest unique substring (brute/set/map):',
    longestUniqueSubstringBrute(s), longestUniqueSubstringSet(s), lengthOfLongestSubstring(s)); // 9 9 9
}
