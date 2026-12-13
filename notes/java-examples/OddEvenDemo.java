import java.util.ArrayList;
import java.util.List;

/**
 * Split an array into odd and even numbers with the % operator.
 */
public class OddEvenDemo {
    public static void main(String[] args) {
        int[] numbers = {1, 2, 3, 5, 4, 7, 10};
        List<Integer> odd = new ArrayList<>();
        List<Integer> even = new ArrayList<>();
        for (int n : numbers) {
            if (n % 2 != 0) {
                odd.add(n);
            } else {
                even.add(n);
            }
        }
        System.out.println("odd  " + odd);  // [1, 3, 5, 7]
        System.out.println("even " + even); // [2, 4, 10]
    }
}
