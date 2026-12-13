import java.util.Collections;
import java.util.PriorityQueue;

/**
 * PriorityQueue is a binary min-heap by default: the head is always the smallest element.
 * Printing the queue shows the internal heap order, not sorted order.
 */
public class PriorityQueueDemo {
    public static void main(String[] args) {
        PriorityQueue<Integer> minHeap = new PriorityQueue<>();
        minHeap.add(10);
        minHeap.add(20);
        minHeap.add(30);
        minHeap.offer(40);
        minHeap.add(7);
        minHeap.offer(8);

        System.out.println("heap  " + minHeap);
        System.out.println("peek  " + minHeap.peek()); // 7 (smallest)
        System.out.println("poll  " + minHeap.poll()); // 7 (removed)
        System.out.println("peek  " + minHeap.peek()); // 8 (new smallest)
        System.out.println("size  " + minHeap.size()); // 5

        PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());
        maxHeap.addAll(minHeap);
        System.out.println("max-heap peek " + maxHeap.peek()); // 40
    }
}
