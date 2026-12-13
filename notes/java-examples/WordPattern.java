import java.util.HashMap;
import java.util.Map;

/**
 * Word pattern: does "abba" match "ant bat bat ant"?
 * Each letter must map to exactly one word and each word to exactly one letter (a bijection),
 * so two maps are needed. Time O(n), space O(n).
 */
public class WordPattern {

    static boolean matches(String pattern, String sentence) {
        String[] words = sentence.split(" ");
        if (words.length != pattern.length()) {
            return false;
        }
        Map<Character, String> letterToWord = new HashMap<>();
        Map<String, Character> wordToLetter = new HashMap<>();
        for (int i = 0; i < pattern.length(); i++) {
            char letter = pattern.charAt(i);
            String word = words[i];
            String mappedWord = letterToWord.putIfAbsent(letter, word);
            Character mappedLetter = wordToLetter.putIfAbsent(word, letter);
            if ((mappedWord != null && !mappedWord.equals(word))
                    || (mappedLetter != null && mappedLetter != letter)) {
                return false;
            }
        }
        return true;
    }

    public static void main(String[] args) {
        System.out.println(matches("abba", "ant bat bat ant")); // true
        System.out.println(matches("abba", "ant bat bat cat")); // false
        System.out.println(matches("abba", "ant ant ant ant")); // false (a and b both map to ant)
    }
}
