// Topic 03: strings.
// Run: node topics/03-strings/solutions.js
// Full problem statements: ./questions.md

/**
 * Strobogrammatic Number (LeetCode 246)
 * Return true if `num` reads the same after rotating it 180 degrees.
 * Approach: valid rotated pairs are 0-0, 1-1, 6-9, 8-8, 9-6; check the pair at
 * both ends with two pointers moving inward.
 * Time O(n), Space O(1).
 */
function isStrobogrammatic(num) {
  const pairs = { 0: '0', 1: '1', 6: '9', 8: '8', 9: '6' };
  let left = 0;
  let right = num.length - 1;
  while (left <= right) {
    if (pairs[num[left]] !== num[right]) return false;
    left++;
    right--;
  }
  return true;
}

/**
 * Add Strings (LeetCode 415)
 * Add two non-negative integers given as strings without converting them to numbers.
 * Approach: add digit by digit from the right, keeping a carry.
 * Fixed: the second digit was read with index `i` instead of `j`.
 * Time O(max(n, m)), Space O(max(n, m)) for the result.
 */
function addStrings(num1, num2) {
  const digits = [];
  let carry = 0;
  let i = num1.length - 1;
  let j = num2.length - 1;
  while (i >= 0 || j >= 0 || carry > 0) {
    const digit1 = i >= 0 ? num1.charCodeAt(i) - 48 : 0;
    const digit2 = j >= 0 ? num2.charCodeAt(j) - 48 : 0;
    const sum = digit1 + digit2 + carry;
    digits.push(sum % 10);
    carry = Math.floor(sum / 10);
    i--;
    j--;
  }
  return digits.reverse().join('');
}

/**
 * Reverse Words in a String III (LeetCode 557)
 * Reverse the characters of each word while keeping word order and spaces.
 * Approach: scan for spaces; reverse each word between `start` and the space.
 * Fixed: the result started as an array and was then concatenated as a string.
 * Time O(n), Space O(n).
 */
function reverseWords(s) {
  let result = '';
  let start = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === ' ') {
      result += s.substring(start, i).split('').reverse().join('') + ' ';
      start = i + 1;
    }
  }
  result += s.substring(start).split('').reverse().join('');
  return result;
}

/**
 * Reverse String II (LeetCode 541)
 * Reverse the first k characters of every 2k-character block.
 * Approach: step through the string 2k at a time; reverse s[i, i+k) and keep
 * s[i+k, i+2k) unchanged.
 * Time O(n), Space O(n).
 */
function reverseStr(s, k) {
  let result = '';
  for (let i = 0; i < s.length; i += 2 * k) {
    result += s.substring(i, i + k).split('').reverse().join('');
    result += s.substring(i + k, i + 2 * k);
  }
  return result;
}

module.exports = { isStrobogrammatic, addStrings, reverseWords, reverseStr };

if (require.main === module) {
  console.log('isStrobogrammatic("69") ->', isStrobogrammatic('69')); // true
  console.log('isStrobogrammatic("818") ->', isStrobogrammatic('818')); // true
  console.log('isStrobogrammatic("123") ->', isStrobogrammatic('123')); // false
  console.log('addStrings("11", "123") ->', addStrings('11', '123')); // "134"
  console.log('addStrings("99", "1") ->', addStrings('99', '1')); // "100"
  console.log('reverseWords("Let\'s take LeetCode contest") ->', reverseWords("Let's take LeetCode contest")); // "s'teL ekat edoCteeL tsetnoc"
  console.log('reverseStr("abcdefg", 2) ->', reverseStr('abcdefg', 2)); // "bacdfeg"
}
