// Topic 02: 2-D arrays and array problems from assignment 6.
// Run: node topics/02-2d-arrays/solutions.js
// Full problem statements: ./questions.md

/**
 * Valid Mountain Array (LeetCode 941)
 * Return true if the array strictly increases to a peak and then strictly
 * decreases, with the peak neither first nor last and length >= 3.
 * Approach: walk up while increasing, check the peak position, walk down while
 * decreasing, and check that the walk reached the end.
 * Time O(n), Space O(1).
 */
function validMountainArray(arr) {
  if (arr.length < 3) return false;
  let i = 1;
  while (i < arr.length && arr[i] > arr[i - 1]) i++;
  if (i === 1 || i === arr.length) return false;
  while (i < arr.length && arr[i] < arr[i - 1]) i++;
  return i === arr.length;
}

/**
 * Minimize Product Sum of Two Arrays (LeetCode 1874)
 * Rearrange nums1 to minimise sum(nums1[i] * nums2[i]).
 * Approach: pair the smallest values of one array with the largest of the
 * other (sort both, multiply nums1[i] with nums2[n - 1 - i]).
 * Time O(n log n), Space O(1) apart from the in-place sorts.
 */
function minProductSum(nums1, nums2) {
  nums1.sort((a, b) => a - b);
  nums2.sort((a, b) => a - b);
  const n = nums1.length;
  let sum = 0;
  for (let i = 0; i < n; i++) sum += nums1[i] * nums2[n - i - 1];
  return sum;
}

/**
 * Sparse Matrix Multiplication (LeetCode 311)
 * Return mat1 (m x k) times mat2 (k x n).
 * Approach: standard triple loop; skipping zero entries of mat1 avoids most of
 * the work when the matrices are sparse.
 * Time O(m * k * n) worst case, Space O(m * n) for the result.
 */
function multiplySparseMatrices(mat1, mat2) {
  const m = mat1.length;
  const k = mat1[0].length;
  const n = mat2[0].length;
  const result = Array.from({ length: m }, () => new Array(n).fill(0));
  for (let i = 0; i < m; i++) {
    for (let l = 0; l < k; l++) {
      if (mat1[i][l] === 0) continue;
      for (let j = 0; j < n; j++) result[i][j] += mat1[i][l] * mat2[l][j];
    }
  }
  return result;
}

module.exports = { validMountainArray, minProductSum, multiplySparseMatrices };

if (require.main === module) {
  console.log('validMountainArray([2,1]) ->', validMountainArray([2, 1])); // false
  console.log('validMountainArray([1,2,3,2,1]) ->', validMountainArray([1, 2, 3, 2, 1])); // true
  console.log('validMountainArray([1,2,3,4,5,4]) ->', validMountainArray([1, 2, 3, 4, 5, 4])); // true
  console.log('minProductSum([5,3,4,2], [4,2,2,5]) ->', minProductSum([5, 3, 4, 2], [4, 2, 2, 5])); // 40
  const mat1 = [[1, 0, 0], [-1, 0, 3]];
  const mat2 = [[7, 0, 0], [0, 0, 0], [0, 0, 1]];
  console.log('multiplySparseMatrices ->', JSON.stringify(multiplySparseMatrices(mat1, mat2))); // [[7,0,0],[-7,0,3]]
}
