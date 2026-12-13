/**
 * Striver's SDE Sheet - Day 15: Longest Palindromic Substring.
 *
 * Approach: expand around every centre - a single character (odd length) and
 * the gap between two characters (even length) - and keep the longest window.
 * Time: O(n^2)   Space: O(1)
 *
 * Run: javac LongestPalindromicSubstring.java && java LongestPalindromicSubstring
 */
public class LongestPalindromicSubstring {

    public static String longestPalindrome(String s) {
        if (s == null || s.isEmpty()) {
            return "";
        }
        int start = 0;
        int end = 0;
        for (int i = 0; i < s.length(); i++) {
            int len1 = expandFromCenter(s, i, i);     // odd length palindrome
            int len2 = expandFromCenter(s, i, i + 1); // even length palindrome
            int len = Math.max(len1, len2);
            if (len > end - start) {
                start = i - (len - 1) / 2;
                end = i + len / 2;
            }
        }
        return s.substring(start, end + 1); // substring excludes the end index
    }

    // Move left back and right forward while the characters match.
    private static int expandFromCenter(String s, int left, int right) {
        while (left >= 0 && right < s.length() && s.charAt(left) == s.charAt(right)) {
            left--;
            right++;
        }
        return right - left - 1;
    }

    public static void main(String[] args) {
        System.out.println(longestPalindrome("abcdefghhgfedcba")); // abcdefghhgfedcba
        System.out.println(longestPalindrome("babad"));            // aba ("bab" is equally valid)
        System.out.println(longestPalindrome("cbbd"));             // bb
    }
}
