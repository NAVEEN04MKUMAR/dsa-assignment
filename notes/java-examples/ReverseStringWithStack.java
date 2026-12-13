import java.util.ArrayDeque;
import java.util.Deque;

/**
 * Reverse a string using a stack (LIFO): push every character, then pop them all.
 * Time O(n), space O(n).
 */
public class ReverseStringWithStack {

    static String reverse(String input) {
        Deque<Character> stack = new ArrayDeque<>(); // preferred over the legacy Stack class
        for (char ch : input.toCharArray()) {
            stack.push(ch);
        }
        StringBuilder reversed = new StringBuilder();
        while (!stack.isEmpty()) {
            reversed.append(stack.pop());
        }
        return reversed.toString();
    }

    public static void main(String[] args) {
        System.out.println(reverse("hello"));       // olleh
        System.out.println(reverse("collections")); // snoitcelloc
    }
}
