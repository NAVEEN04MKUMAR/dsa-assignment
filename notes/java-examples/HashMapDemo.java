import java.util.HashMap;
import java.util.Map;

/**
 * Common HashMap operations. HashMap does not guarantee iteration order
 * (use LinkedHashMap for insertion order or TreeMap for sorted keys).
 */
public class HashMapDemo {
    public static void main(String[] args) {
        Map<Integer, String> map = new HashMap<>();
        map.put(1, "java");
        map.put(2, "javascript");
        map.put(3, "python");
        map.put(4, "mysql");
        map.put(5, "c++");
        map.put(6, "c");
        System.out.println("map " + map);

        System.out.println("get(1)              " + map.get(1));                 // java
        System.out.println("get(7)              " + map.get(7));                 // null (missing key)
        System.out.println("containsValue java  " + map.containsValue("java"));  // true
        System.out.println("containsValue ruby  " + map.containsValue("ruby"));  // false
        System.out.println("putIfAbsent(1, go)  " + map.putIfAbsent(1, "go"));   // java: key exists, nothing changes
        System.out.println("remove(1)           " + map.remove(1));              // java
        System.out.println("remove(6, c)        " + map.remove(6, "c"));         // true: key and value match
        System.out.println("remove(7, x)        " + map.remove(7, "x"));         // false
        System.out.println("replace(2, ruby)    " + map.replace(2, "ruby"));     // javascript (old value)
        System.out.println("replace(2,ruby,go)  " + map.replace(2, "ruby", "go")); // true
        System.out.println("size                " + map.size());                 // 4
        System.out.println("keySet              " + map.keySet());
        System.out.println("values              " + map.values());

        // iterate over entries and update one value
        for (Map.Entry<Integer, String> entry : map.entrySet()) {
            System.out.println("entry " + entry.getKey() + " = " + entry.getValue());
            if (entry.getKey().equals(4)) {
                entry.setValue("compiler");
            }
        }
        System.out.println("after setValue " + map);
    }
}
