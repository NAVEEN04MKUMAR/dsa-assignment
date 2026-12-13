// Topic 04: recursion (assignments 9 and 10).
// Run: node topics/04-recursion/solutions.js
// Full problem statements: ./questions.md

/**
 * Power of Two (LeetCode 231)
 * Return true if n == 2^x for some integer x.
 * Approach: keep halving while n is even; a power of two ends at exactly 1.
 * (Iterative; the recursive form is isPowerOfTwo(n / 2) with the same checks.)
 * Time O(log n), Space O(1).
 */
function isPowerOfTwo(n) {
  if (n <= 0) return false;
  while (n > 1) {
    if (n % 2 !== 0) return false;
    n = n / 2;
  }
  return true;
}

/**
 * Sum of the first n natural numbers.
 * Recurrence: sum(n) = n + sum(n - 1), sum(0) = 0.
 * Time O(n), Space O(n) for the call stack.
 */
function sumOfNaturalNumbers(n) {
  if (n <= 0) return 0;
  return n + sumOfNaturalNumbers(n - 1);
}

/**
 * Factorial of N.
 * Recurrence: n! = n * (n - 1)!, 0! = 1! = 1.
 * Time O(n), Space O(n) for the call stack.
 */
function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}

/**
 * N raised to the power P.
 * Recurrence: N^P = N * N^(P - 1), N^0 = 1.
 * Time O(P), Space O(P) for the call stack.
 */
function power(n, p) {
  if (p === 0) return 1;
  return n * power(n, p - 1);
}

/**
 * Maximum element of an array using recursion.
 * Recurrence: max(arr[i..]) = Math.max(arr[i], max(arr[i+1..])).
 * Time O(n), Space O(n) for the call stack.
 */
function findMax(arr, index = 0) {
  if (index === arr.length - 1) return arr[index];
  return Math.max(arr[index], findMax(arr, index + 1));
}

/**
 * All permutations of a string.
 * Approach: pick each character as the next one, recurse on the remaining
 * characters, and collect the finished prefixes. Returns the list instead of
 * printing it, so the caller decides how to show it.
 * Time O(n * n!), Space O(n * n!) for the output.
 */
function permutations(str, prefix = '', result = []) {
  if (str.length === 0) {
    result.push(prefix);
    return result;
  }
  for (let i = 0; i < str.length; i++) {
    const remaining = str.slice(0, i) + str.slice(i + 1);
    permutations(remaining, prefix + str[i], result);
  }
  return result;
}

/**
 * Product of all array elements using recursion.
 * Recurrence: product(arr[i..]) = arr[i] * product(arr[i+1..]); empty product is 1.
 * Time O(n), Space O(n) for the call stack.
 */
function arrayProduct(arr, index = 0) {
  if (index >= arr.length) return 1;
  return arr[index] * arrayProduct(arr, index + 1);
}

/**
 * Power of Three (LeetCode 326)
 * Return true if n == 3^x for some integer x.
 * Recurrence: n is a power of three if n == 1, or n % 3 == 0 and n / 3 is one.
 * Time O(log n), Space O(log n) for the call stack.
 */
function isPowerOfThree(n) {
  if (n === 1) return true;
  if (n <= 0 || n % 3 !== 0) return false;
  return isPowerOfThree(n / 3);
}

/**
 * Elimination Game (LeetCode 390)
 * Starting with [1..n], remove every other number alternately from the left
 * and from the right until one number is left.
 * Approach (simulation): keep the elements at odd indices, then reverse the
 * survivors so the next pass also works left to right.
 * Fixed: the loop counter `i` was an implicit global.
 * Time O(n), Space O(n). (An O(log n) math solution exists.)
 */
function lastRemaining(n) {
  const start = Array.from({ length: n }, (_, i) => i + 1);
  return eliminate(start);
}

function eliminate(arr) {
  if (arr.length === 1) return arr[0];
  const next = [];
  for (let i = 1; i < arr.length; i += 2) next.push(arr[i]);
  return eliminate(next.reverse());
}

/**
 * Length of a string using recursion.
 * Recurrence: len("") = 0, len(s) = 1 + len(s without its first character).
 * Time O(n^2) because of slice copies (O(n) with an index), Space O(n).
 */
function stringLength(str) {
  if (str === '') return 0;
  return 1 + stringLength(str.slice(1));
}

module.exports = {
  isPowerOfTwo,
  sumOfNaturalNumbers,
  factorial,
  power,
  findMax,
  permutations,
  arrayProduct,
  isPowerOfThree,
  lastRemaining,
  stringLength,
};

if (require.main === module) {
  console.log('isPowerOfTwo(16) ->', isPowerOfTwo(16), '| isPowerOfTwo(3) ->', isPowerOfTwo(3)); // true | false
  console.log('sumOfNaturalNumbers(5) ->', sumOfNaturalNumbers(5)); // 15
  console.log('factorial(5) ->', factorial(5)); // 120
  console.log('power(2, 5) ->', power(2, 5)); // 32
  console.log('findMax([1,4,45,6,10,-8]) ->', findMax([1, 4, 45, 6, 10, -8])); // 45
  console.log('permutations("ABC") ->', permutations('ABC').join(' ')); // ABC ACB BAC BCA CAB CBA
  console.log('arrayProduct([1,6,3]) ->', arrayProduct([1, 6, 3])); // 18
  console.log('isPowerOfThree(27) ->', isPowerOfThree(27), '| isPowerOfThree(28) ->', isPowerOfThree(28)); // true | false
  console.log('lastRemaining(9) ->', lastRemaining(9)); // 6
  console.log('stringLength("GEEKSFORGEEKS") ->', stringLength('GEEKSFORGEEKS')); // 13
}
