/**
 * Striver's SDE Sheet - Day 15: Reverse Words in a String (single pass).
 *
 * Problem: given a string s, reverse the order of its words.
 *
 * Approach: scan left to right, build the current word in temp and prepend it
 * to the answer whenever a space ends it; the last word is added after the loop.
 * Time: O(n) scans (string concatenation makes it O(n^2) in the worst case)
 * Space: O(1) extra besides the answer
 *
 * Run: javac ReverseWordsTwoPointer.java && java ReverseWordsTwoPointer
 */
public class ReverseWordsTwoPointer {

    public static String reverseWords(String s) {
        int left = 0;
        int right = s.length() - 1;
        String temp = "";
        String ans = "";

        while (left <= right) {
            char c = s.charAt(left);
            if (c != ' ') {
                temp = temp + c; // form a word
            } else if (!temp.equals("")) {
                // add a finished word in front of the answer
                ans = ans.equals("") ? temp : temp + " " + ans;
                temp = "";
            }
            left++;
        }
        // the last word is added separately
        if (!temp.equals("")) {
            ans = ans.equals("") ? temp : temp + " " + ans;
        }
        return ans;
    }

    public static void main(String[] args) {
        String st = "this is an amazing program";
        System.out.println("Before: " + st);
        System.out.println("After:  " + reverseWords(st)); // program amazing an is this
    }
}
