import java.util.LinkedList;
import java.util.Queue;

/**
 * Queue (FIFO). add() throws if the queue is full; offer() returns false instead.
 * peek() reads the head, poll() removes and returns it (both return null when empty).
 */
public class QueueDemo {
    public static void main(String[] args) {
        Queue<Integer> queue = new LinkedList<>();
        queue.add(10);
        queue.add(20);
        queue.add(30);
        queue.offer(40);
        queue.offer(5);

        System.out.println("queue " + queue);          // [10, 20, 30, 40, 5]
        System.out.println("peek  " + queue.peek());   // 10
        System.out.println("poll  " + queue.poll());   // 10 (removed)
        System.out.println("queue " + queue);          // [20, 30, 40, 5]
        System.out.println("size  " + queue.size());   // 4
    }
}
