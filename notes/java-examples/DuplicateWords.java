import java.util.HashSet;
import java.util.LinkedHashSet;
import java.util.Set;

/**
 * Print the words that appear more than once in a sentence.
 * HashSet.add() returns false when the element is already present. Time O(n).
 */
public class DuplicateWords {
    public static void main(String[] args) {
        String input = "collection is the framework of java then oops is the major concept of java";
        Set<String> seen = new HashSet<>();
        Set<String> duplicates = new LinkedHashSet<>(); // keeps first-duplicate order

        for (String word : input.split(" ")) {
            if (!seen.add(word)) {
                duplicates.add(word);
            }
        }
        System.out.println("duplicates: " + duplicates); // [is, the, of, java]
    }
}
