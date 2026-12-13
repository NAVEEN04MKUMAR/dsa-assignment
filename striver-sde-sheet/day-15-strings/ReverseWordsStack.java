import java.util.Stack;

/**
 * Striver's SDE Sheet - Day 15: Reverse Words in a String (stack approach).
 *
 * Problem: given a string s, reverse the order of its words.
 * Example: "this is an amazing program" -> "program amazing an is this".
 *
 * Approach: build each word character by character, push it on a stack when a
 * space is met, then pop the words to build the answer.
 * Time: O(n)   Space: O(n)
 *
 * Run: javac ReverseWordsStack.java && java ReverseWordsStack
 */
public class ReverseWordsStack {

    public static String reverseWords(String st) {
        Stack<String> stack = new Stack<>();
        StringBuilder word = new StringBuilder();
        for (int i = 0; i < st.length(); i++) {
            if (st.charAt(i) == ' ') {
                if (word.length() > 0) {
                    stack.push(word.toString());
                    word.setLength(0);
                }
            } else {
                word.append(st.charAt(i));
            }
        }
        // push the last word
        if (word.length() > 0) {
            stack.push(word.toString());
        }

        StringBuilder ans = new StringBuilder();
        while (!stack.isEmpty()) {
            ans.append(stack.pop());
            if (!stack.isEmpty()) {
                ans.append(' ');
            }
        }
        return ans.toString();
    }

    public static void main(String[] args) {
        String st = "how are you";
        System.out.println("Before: " + st);
        System.out.println("After:  " + reverseWords(st)); // you are how
    }
}
