import java.util.ArrayList;
import java.util.List;
import java.util.ListIterator;

/**
 * ListIterator can move forwards and backwards, and can modify the list while iterating
 * (set, add, remove) without a ConcurrentModificationException.
 */
public class ListIteratorDemo {
    public static void main(String[] args) {
        List<String> names = new ArrayList<>(List.of("alice", "bob", "carol", "da04v-e"));

        ListIterator<String> it = names.listIterator();
        System.out.println("forward traversal");
        while (it.hasNext()) {
            System.out.println("index " + it.nextIndex() + " value " + it.next());
        }

        System.out.println("backward traversal");
        while (it.hasPrevious()) {
            System.out.println("index " + it.previousIndex() + " value " + it.previous());
        }

        System.out.println("replace a value with set()");
        it = names.listIterator();
        while (it.hasNext()) {
            if (it.next().equals("alice")) {
                it.set("eve");
            }
        }
        System.out.println(names);

        System.out.println("replace each value with only its letters");
        it = names.listIterator();
        while (it.hasNext()) {
            String element = it.next();
            StringBuilder letters = new StringBuilder();
            for (char ch : element.toCharArray()) {
                if (Character.isLetter(ch)) {
                    letters.append(ch);
                }
            }
            it.set(letters.toString());
        }
        System.out.println(names); // [eve, bob, carol, dave]
    }
}
