// Striver's SDE Sheet - Day 1: Arrays
// Run: node striver-sde-sheet/day-01-arrays.js

// ---------------------------------------------------------------------------
// Set Matrix Zeroes: if an element is 0, set its entire row and column to 0.
// ---------------------------------------------------------------------------

// Brute force: mark the non-zero cells of the affected rows/columns with -1,
// then turn every -1 into 0. (Assumes the matrix contains no -1 values.)
// Time: O((n*m)*(n+m)) + O(n*m)   Space: O(1)
function setMatrixZeroesBrute(matrix) {
  const n = matrix.length;
  const m = matrix[0].length;

  const markRow = (i) => {
    for (let j = 0; j < m; j++) if (matrix[i][j] !== 0) matrix[i][j] = -1;
  };
  const markColumn = (j) => {
    for (let i = 0; i < n; i++) if (matrix[i][j] !== 0) matrix[i][j] = -1;
  };

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      if (matrix[i][j] === 0) {
        markRow(i);
        markColumn(j);
      }
    }
  }
  // wherever -1 is present we turn it into 0
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      if (matrix[i][j] === -1) matrix[i][j] = 0;
    }
  }
  return matrix;
}

// Better: remember which rows and columns contain a zero in two extra arrays.
// Time: O(2*n*m)   Space: O(n + m)
function setMatrixZeroesBetter(matrix) {
  const n = matrix.length;
  const m = matrix[0].length;
  const row = new Array(n).fill(0);
  const col = new Array(m).fill(0);

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      if (matrix[i][j] === 0) {
        row[i] = 1;
        col[j] = 1;
      }
    }
  }
  // if the row or column is marked, the cell becomes 0
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      if (row[i] || col[j]) matrix[i][j] = 0;
    }
  }
  return matrix;
}

// Optimal: use the first row / first column of the matrix itself as the
// marker arrays, with a separate flag (col0) for column 0.
// Time: O(2*n*m)   Space: O(1)
function setMatrixZeroesOptimal(matrix) {
  const n = matrix.length;
  const m = matrix[0].length;
  let col0 = 1;

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      if (matrix[i][j] === 0) {
        matrix[i][0] = 0; // mark i-th row
        if (j !== 0) matrix[0][j] = 0; // mark j-th column
        else col0 = 0;
      }
    }
  }
  // fill (1,1) .. (n-1,m-1) using the markers
  for (let i = 1; i < n; i++) {
    for (let j = 1; j < m; j++) {
      if (matrix[i][j] !== 0 && (matrix[i][0] === 0 || matrix[0][j] === 0)) {
        matrix[i][j] = 0;
      }
    }
  }
  // first row depends on matrix[0][0]
  if (matrix[0][0] === 0) {
    for (let j = 0; j < m; j++) matrix[0][j] = 0;
  }
  // first column depends on col0
  if (col0 === 0) {
    for (let i = 0; i < n; i++) matrix[i][0] = 0;
  }
  return matrix;
}

// ---------------------------------------------------------------------------
// Pascal's Triangle (three variations)
// ---------------------------------------------------------------------------

// nCr computed iteratively. Time: O(r)   Space: O(1)
function nCr(n, r) {
  let res = 1;
  for (let i = 0; i < r; i++) {
    res = res * (n - i);
    res = res / (i + 1);
  }
  return Math.round(res);
}

// Variation 1: element at (row r, column c), both 1-based.
// Time: O(c)   Space: O(1)
function pascalElement(r, c) {
  return nCr(r - 1, c - 1);
}

// Variation 2: the n-th row of Pascal's triangle.
// Time: O(n)   Space: O(1) besides the output
function pascalRow(n) {
  let ans = 1;
  const row = [1];
  for (let col = 1; col < n; col++) {
    ans = ans * (n - col);
    ans = ans / col;
    row.push(ans);
  }
  return row;
}

// Variation 3 (naive): whole triangle, computing each element with nCr.
// Time: O(n^3)   Space: O(1) besides the output
function pascalTriangleNaive(n) {
  const ans = [];
  for (let row = 1; row <= n; row++) {
    const temp = [];
    for (let col = 1; col <= row; col++) temp.push(nCr(row - 1, col - 1));
    ans.push(temp);
  }
  return ans;
}

// Variation 3 (optimal): whole triangle, generating each row in O(row).
// Time: O(n^2)   Space: O(1) besides the output
function pascalTriangle(n) {
  const ans = [];
  for (let row = 1; row <= n; row++) ans.push(pascalRow(row));
  return ans;
}

// ---------------------------------------------------------------------------
// Next Permutation: rearrange into the lexicographically next permutation.
// 1. find the break point (first i from the right with A[i] < A[i+1])
// 2. swap A[i] with the smallest element on its right that is greater
// 3. reverse the part after the break point
// Time: O(3n)   Space: O(1)
// ---------------------------------------------------------------------------
function nextPermutation(A) {
  const n = A.length;
  let ind = -1;
  for (let i = n - 2; i >= 0; i--) {
    if (A[i] < A[i + 1]) {
      ind = i;
      break;
    }
  }
  // already the last permutation: the next one is the first (sorted) one
  if (ind === -1) return A.reverse();

  for (let i = n - 1; i > ind; i--) {
    if (A[i] > A[ind]) {
      [A[i], A[ind]] = [A[ind], A[i]];
      break;
    }
  }
  let left = ind + 1;
  let right = n - 1;
  while (left < right) {
    [A[left], A[right]] = [A[right], A[left]];
    left++;
    right--;
  }
  return A;
}

// Related (also Day 10): print all permutations using backtracking by swapping.
// Time: O(n! * n)   Space: O(n) recursion depth (+ output)
function permute(nums) {
  const arr = [...nums];
  const result = [];
  const swap = (i, j) => {
    [arr[i], arr[j]] = [arr[j], arr[i]];
  };
  function recurPermute(index) {
    if (index === arr.length) {
      result.push([...arr]);
      return;
    }
    for (let i = index; i < arr.length; i++) {
      swap(index, i); // fix arr[i] at position index
      recurPermute(index + 1);
      swap(index, i); // backtrack
    }
  }
  recurPermute(0);
  return result;
}

// ---------------------------------------------------------------------------
// Maximum Subarray Sum (Kadane's algorithm)
// ---------------------------------------------------------------------------

// Brute: try every subarray and sum it. Time: O(n^3)   Space: O(1)
function maxSubarraySumBrute(arr) {
  let maxi = -Infinity;
  for (let i = 0; i < arr.length; i++) {
    for (let j = i; j < arr.length; j++) {
      let sum = 0;
      for (let k = i; k <= j; k++) sum += arr[k];
      maxi = Math.max(maxi, sum);
    }
  }
  return maxi;
}

// Better: extend the running sum instead of re-adding. Time: O(n^2)   Space: O(1)
function maxSubarraySumBetter(arr) {
  let maxi = -Infinity;
  for (let i = 0; i < arr.length; i++) {
    let sum = 0;
    for (let j = i; j < arr.length; j++) {
      sum += arr[j];
      maxi = Math.max(maxi, sum);
    }
  }
  return maxi;
}

// Optimal (Kadane): drop the running sum whenever it becomes negative.
// Time: O(n)   Space: O(1)
function maxSubarraySum(arr) {
  let maxi = -Infinity;
  let sum = 0;
  for (const x of arr) {
    sum += x;
    if (sum > maxi) maxi = sum;
    if (sum < 0) sum = 0;
  }
  return maxi;
}

// ---------------------------------------------------------------------------
// Sort an array of 0s, 1s and 2s (Dutch National Flag algorithm).
// 0s go to the left of `low`, 2s to the right of `high`, 1s stay in the middle.
// Time: O(n)   Space: O(1)
// ---------------------------------------------------------------------------
function sortColors(arr) {
  let low = 0;
  let mid = 0;
  let high = arr.length - 1;
  while (mid <= high) {
    if (arr[mid] === 0) {
      [arr[low], arr[mid]] = [arr[mid], arr[low]];
      low++;
      mid++;
    } else if (arr[mid] === 1) {
      mid++;
    } else {
      [arr[high], arr[mid]] = [arr[mid], arr[high]];
      high--;
    }
  }
  return arr;
}

// ---------------------------------------------------------------------------
// Best Time to Buy and Sell Stock (one transaction).
// ---------------------------------------------------------------------------

// Brute: try every (buy, sell) pair. Time: O(n^2)   Space: O(1)
function maxProfitBrute(prices) {
  let max = 0;
  for (let i = 0; i < prices.length; i++) {
    for (let j = i + 1; j < prices.length; j++) {
      max = Math.max(max, prices[j] - prices[i]);
    }
  }
  return max;
}

// Optimal: keep the minimum price seen so far and the best profit selling today.
// Time: O(n)   Space: O(1)
function maxProfit(prices) {
  let max = 0;
  let min = Infinity;
  for (const price of prices) {
    min = Math.min(min, price);
    max = Math.max(max, price - min);
  }
  return max;
}

module.exports = {
  setMatrixZeroesBrute,
  setMatrixZeroesBetter,
  setMatrixZeroesOptimal,
  nCr,
  pascalElement,
  pascalRow,
  pascalTriangleNaive,
  pascalTriangle,
  nextPermutation,
  permute,
  maxSubarraySumBrute,
  maxSubarraySumBetter,
  maxSubarraySum,
  sortColors,
  maxProfitBrute,
  maxProfit,
};

if (require.main === module) {
  const grid = () => [[1, 1, 1], [1, 0, 1], [1, 1, 1]];
  console.log('Set matrix zeroes (brute):  ', JSON.stringify(setMatrixZeroesBrute(grid())));
  console.log('Set matrix zeroes (better): ', JSON.stringify(setMatrixZeroesBetter(grid())));
  console.log('Set matrix zeroes (optimal):', JSON.stringify(setMatrixZeroesOptimal(grid())));

  console.log('Pascal element (5,3):', pascalElement(5, 3)); // 6
  console.log('Pascal row 5:', pascalRow(5).join(' ')); // 1 4 6 4 1
  console.log('Pascal triangle (naive) 5:', JSON.stringify(pascalTriangleNaive(5)));
  console.log('Pascal triangle 5:', JSON.stringify(pascalTriangle(5)));

  console.log('Next permutation of [2,1,5,4,3,0,0]:', nextPermutation([2, 1, 5, 4, 3, 0, 0]).join(' '));
  console.log('All permutations of [1,2,3]:', permute([1, 2, 3]).map((p) => p.join('')).join(' '));

  const kadane = [-2, 1, -3, 4, -1, 2, 1, -5, 4];
  console.log('Max subarray sum (brute/better/kadane):',
    maxSubarraySumBrute(kadane), maxSubarraySumBetter(kadane), maxSubarraySum(kadane)); // 6 6 6

  console.log('Sort colors [2,0,2,1,1,0]:', sortColors([2, 0, 2, 1, 1, 0]).join(' '));

  const prices = [7, 1, 5, 3, 6, 4];
  console.log('Max profit (brute/optimal):', maxProfitBrute(prices), maxProfit(prices)); // 5 5
}
