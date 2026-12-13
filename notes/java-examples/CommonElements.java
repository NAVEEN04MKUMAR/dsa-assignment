import java.util.ArrayList;
import java.util.List;

/**
 * Find the elements that appear in both lists.
 * contains() on a List is O(n), so this is O(n * m); use a HashSet for O(n + m).
 */
public class CommonElements {
    public static void main(String[] args) {
        List<String> first = new ArrayList<>(List.of("a", "b", "c", "d"));
        List<String> second = new ArrayList<>(List.of("e", "b", "c", "f"));

        List<String> common = new ArrayList<>();
        for (String element : first) {
            if (second.contains(element)) {
                common.add(element);
            }
        }
        System.out.println("first  " + first);
        System.out.println("second " + second);
        System.out.println("common " + common); // [b, c]

        // the same with the Collections API
        List<String> retained = new ArrayList<>(first);
        retained.retainAll(second);
        System.out.println("retainAll " + retained);
    }
}
