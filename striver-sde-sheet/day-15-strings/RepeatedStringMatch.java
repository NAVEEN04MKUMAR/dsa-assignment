/**
 * Striver's SDE Sheet - Day 15: Repeated String Match (LeetCode 686).
 *
 * Problem: return the minimum number of times string a must be repeated so
 * that b is a substring of it, or -1 if that is impossible.
 * Example: a = "abcd", b = "cdabcdab" -> 3 ("abcdabcdabcd").
 *
 * Approach: repeat a until it is at least as long as b (ceil(|b| / |a|)
 * times); b can only fit in that string or in one more copy of a.
 * Time: O(n * (m + n)) with String.contains   Space: O(m + n)
 *
 * Run: javac RepeatedStringMatch.java && java RepeatedStringMatch
 */
public class RepeatedStringMatch {

    public static int repeatedStringMatch(String a, String b) {
        int repeated = (int) Math.ceil((double) b.length() / a.length());
        StringBuilder repeat = new StringBuilder();
        for (int i = 0; i < repeated; i++) {
            repeat.append(a);
        }
        if (repeat.toString().contains(b)) {
            return repeated;
        }
        repeat.append(a);
        if (repeat.toString().contains(b)) {
            return repeated + 1;
        }
        return -1;
    }

    public static void main(String[] args) {
        System.out.println(repeatedStringMatch("abcd", "cdabcdab")); // 3
        System.out.println(repeatedStringMatch("efgh", "iefghe"));   // -1
        System.out.println(repeatedStringMatch("a", "aa"));          // 2
    }
}
