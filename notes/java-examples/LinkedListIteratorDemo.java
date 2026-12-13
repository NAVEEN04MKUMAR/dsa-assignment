import java.util.Iterator;
import java.util.LinkedList;
import java.util.List;

/**
 * Iterating over a LinkedList with an explicit Iterator.
 * The same code works for any List implementation (ArrayList, LinkedList, ...).
 */
public class LinkedListIteratorDemo {
    public static void main(String[] args) {
        List<String> values = new LinkedList<>();
        values.add("10");
        values.add("20");
        values.add("30");

        Iterator<String> iterator = values.iterator();
        while (iterator.hasNext()) {
            String value = iterator.next();
            System.out.println("iteration " + value);
        }
    }
}
