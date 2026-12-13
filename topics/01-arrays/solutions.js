// Topic 01: one-dimensional arrays.
// Run: node topics/01-arrays/solutions.js
// Full problem statements: ./questions.md

/**
 * Remove Element (LeetCode 27)
 * Remove every occurrence of `val` from `nums` in place and return the number k
 * of remaining elements; the first k slots of `nums` hold the kept values.
 * Approach: write pointer `count` copies every non-`val` element forward.
 * Time O(n), Space O(1).
 */
function removeElement(nums, val) {
  let count = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== val) nums[count++] = nums[i];
  }
  return count;
}

/**
 * Search Insert Position (LeetCode 35)
 * Given a sorted array of distinct integers, return the index of `target`, or
 * the index where it would be inserted to keep the array sorted.
 * Approach: binary search; when the loop ends, `end + 1` is the insert position.
 * Adapted from the GeeksforGeeks article "Search insert position of K in a
 * sorted array" (JavaScript version contributed by Surbhi Tyagi).
 * Time O(log n), Space O(1).
 */
function searchInsert(nums, target) {
  let start = 0;
  let end = nums.length - 1;
  while (start <= end) {
    const mid = Math.floor((start + end) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) start = mid + 1;
    else end = mid - 1;
  }
  return end + 1;
}

/**
 * Contains Duplicate (LeetCode 217), brute force.
 * Return true if any value appears at least twice.
 * Approach: compare every pair.
 * Time O(n^2), Space O(1).
 */
function containsDuplicateBrute(nums) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = 0; j < i; j++) {
      if (nums[i] === nums[j]) return true;
    }
  }
  return false;
}

/**
 * Contains Duplicate (LeetCode 217), sorting.
 * Approach: after sorting, equal values sit next to each other, so compare
 * neighbours. Sorts a copy with a numeric comparator so the input is untouched.
 * Time O(n log n), Space O(n) for the copy.
 */
function containsDuplicateSorted(nums) {
  const sorted = [...nums].sort((a, b) => a - b);
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] === sorted[i - 1]) return true;
  }
  return false;
}

/**
 * 3Sum Closest (LeetCode 16)
 * Find three numbers whose sum is closest to `target` and return that sum.
 * Approach: sort, fix one element, move two pointers inward.
 * Time O(n^2), Space O(1) apart from the in-place sort.
 */
function threeSumClosest(nums, target) {
  nums.sort((a, b) => a - b);
  let closestSum = nums[0] + nums[1] + nums[2];
  for (let i = 0; i < nums.length - 2; i++) {
    let left = i + 1;
    let right = nums.length - 1;
    while (left < right) {
      const sum = nums[i] + nums[left] + nums[right];
      if (sum === target) return target;
      if (Math.abs(sum - target) < Math.abs(closestSum - target)) closestSum = sum;
      if (sum < target) left++;
      else right--;
    }
  }
  return closestSum;
}

/**
 * 4Sum (LeetCode 18)
 * Return all unique quadruplets that add up to `target`.
 * Approach: sort, fix the first two indices (skipping repeats), then use two
 * pointers for the last two and skip duplicate values after each match.
 * Fixed: the loop bounds were `n - 4` / `n - 3`, which skipped valid quadruplets.
 * Time O(n^3), Space O(1) apart from the output.
 */
function fourSum(nums, target) {
  nums.sort((a, b) => a - b);
  const n = nums.length;
  const result = [];
  for (let i = 0; i < n - 3; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue;
    for (let j = i + 1; j < n - 2; j++) {
      if (j > i + 1 && nums[j] === nums[j - 1]) continue;
      let left = j + 1;
      let right = n - 1;
      while (left < right) {
        const sum = nums[i] + nums[j] + nums[left] + nums[right];
        if (sum === target) {
          result.push([nums[i], nums[j], nums[left], nums[right]]);
          left++;
          right--;
          while (left < right && nums[left] === nums[left - 1]) left++;
          while (left < right && nums[right] === nums[right + 1]) right--;
        } else if (sum < target) {
          left++;
        } else {
          right--;
        }
      }
    }
  }
  return result;
}

/**
 * Find the Difference of Two Arrays (LeetCode 2215)
 * answer[0] = distinct values of nums1 not in nums2, answer[1] = the reverse.
 * Approach: build a Set for each array and filter the distinct values.
 * Time O(n + m), Space O(n + m).
 */
function findDifference(nums1, nums2) {
  const set1 = new Set(nums1);
  const set2 = new Set(nums2);
  return [
    [...set1].filter((num) => !set2.has(num)),
    [...set2].filter((num) => !set1.has(num)),
  ];
}

/**
 * Squares of a Sorted Array (LeetCode 977)
 * Return the squares of a sorted array, also sorted.
 * Approach: the largest square is at one of the two ends, so compare absolute
 * values with two pointers and fill the result from the back.
 * Fixed: `rightValue` read nums[left], and `unshift` made the loop O(n^2).
 * Time O(n), Space O(n) for the output.
 */
function sortedSquares(nums) {
  const result = new Array(nums.length);
  let left = 0;
  let right = nums.length - 1;
  for (let pos = nums.length - 1; pos >= 0; pos--) {
    if (Math.abs(nums[left]) >= Math.abs(nums[right])) {
      result[pos] = nums[left] * nums[left];
      left++;
    } else {
      result[pos] = nums[right] * nums[right];
      right--;
    }
  }
  return result;
}

/**
 * Shuffle the Array (LeetCode 1470)
 * Turn [x1..xn, y1..yn] into [x1, y1, x2, y2, ..., xn, yn].
 * Approach: for each i, push nums[i] and nums[i + n].
 * Time O(n), Space O(n) for the output.
 */
function shuffleArray(nums, n) {
  const result = [];
  for (let i = 0; i < n; i++) {
    result.push(nums[i], nums[i + n]);
  }
  return result;
}

/**
 * Find the Distance Value Between Two Arrays (LeetCode 1385)
 * Count elements arr1[i] with no arr2[j] such that |arr1[i] - arr2[j]| <= d.
 * Approach: for each element of arr1, scan arr2 and stop at the first close value.
 * Time O(n * m), Space O(1).
 */
function findTheDistanceValue(arr1, arr2, d) {
  let distance = 0;
  for (const a of arr1) {
    let found = false;
    for (const b of arr2) {
      if (Math.abs(a - b) <= d) {
        found = true;
        break;
      }
    }
    if (!found) distance++;
  }
  return distance;
}

/**
 * Find All Duplicates in an Array (LeetCode 442), frequency map.
 * Values are in [1, n] and appear once or twice; return those that appear twice.
 * Approach: count occurrences in a Map, then collect values with count 2.
 * Time O(n), Space O(n). The problem asks for O(1) extra space; see the
 * in-place version below.
 */
function findDuplicates(nums) {
  const frequency = new Map();
  for (const num of nums) frequency.set(num, (frequency.get(num) || 0) + 1);
  const result = [];
  for (const [num, count] of frequency) {
    if (count === 2) result.push(num);
  }
  return result;
}

/**
 * Find All Duplicates in an Array (LeetCode 442), O(1) extra space.
 * Approach: use index |num| - 1 as a marker and flip it negative on first visit;
 * if it is already negative, |num| was seen before. Mutates `nums`.
 * Time O(n), Space O(1) apart from the output.
 */
function findDuplicatesInPlace(nums) {
  const result = [];
  for (let i = 0; i < nums.length; i++) {
    const index = Math.abs(nums[i]) - 1;
    if (nums[index] < 0) result.push(index + 1);
    else nums[index] = -nums[index];
  }
  return result;
}

module.exports = {
  removeElement,
  searchInsert,
  containsDuplicateBrute,
  containsDuplicateSorted,
  threeSumClosest,
  fourSum,
  findDifference,
  sortedSquares,
  shuffleArray,
  findTheDistanceValue,
  findDuplicates,
  findDuplicatesInPlace,
};

if (require.main === module) {
  const nums = [3, 2, 2, 3];
  console.log('removeElement([3,2,2,3], 3) ->', removeElement(nums, 3), nums.slice(0, 2)); // 2 [2,2]
  console.log('searchInsert([1,3,5,6], 5) ->', searchInsert([1, 3, 5, 6], 5)); // 2
  console.log('searchInsert([1,3,5,6], 2) ->', searchInsert([1, 3, 5, 6], 2)); // 1
  console.log('containsDuplicateBrute([1,2,3,1]) ->', containsDuplicateBrute([1, 2, 3, 1])); // true
  console.log('containsDuplicateSorted([1,2,3,4]) ->', containsDuplicateSorted([1, 2, 3, 4])); // false
  console.log('threeSumClosest([-1,2,1,-4], 1) ->', threeSumClosest([-1, 2, 1, -4], 1)); // 2
  console.log('fourSum([1,0,-1,0,-2,2], 0) ->', JSON.stringify(fourSum([1, 0, -1, 0, -2, 2], 0))); // [[-2,-1,1,2],[-2,0,0,2],[-1,0,0,1]]
  console.log('findDifference([1,2,3], [2,4,6]) ->', JSON.stringify(findDifference([1, 2, 3], [2, 4, 6]))); // [[1,3],[4,6]]
  console.log('sortedSquares([-4,-1,0,3,10]) ->', sortedSquares([-4, -1, 0, 3, 10])); // [0,1,9,16,100]
  console.log('shuffleArray([2,5,1,3,4,7], 3) ->', shuffleArray([2, 5, 1, 3, 4, 7], 3)); // [2,3,5,4,1,7]
  console.log('findTheDistanceValue([4,5,8], [10,9,1,8], 2) ->', findTheDistanceValue([4, 5, 8], [10, 9, 1, 8], 2)); // 2
  console.log('findDuplicates([4,3,2,7,8,2,3,1]) ->', findDuplicates([4, 3, 2, 7, 8, 2, 3, 1])); // [3,2] (any order)
  console.log('findDuplicatesInPlace([4,3,2,7,8,2,3,1]) ->', findDuplicatesInPlace([4, 3, 2, 7, 8, 2, 3, 1])); // [2,3]
}
