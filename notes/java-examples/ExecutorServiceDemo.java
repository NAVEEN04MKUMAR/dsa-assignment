import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;

/**
 * ExecutorService (java.util.concurrent) runs tasks on a managed pool of threads,
 * so you submit tasks instead of creating and managing Thread objects yourself.
 */
public class ExecutorServiceDemo {

    public static void main(String[] args) throws InterruptedException {
        // 1. Fixed thread pool: a fixed number of threads (good when the load is known).
        //    6 tasks are shared between 3 threads.
        ExecutorService fixed = Executors.newFixedThreadPool(3);
        for (int i = 0; i < 6; i++) {
            final int task = i;
            fixed.execute(() -> System.out.println("fixed:  task " + task + " by " + Thread.currentThread().getName()));
        }
        shutdownAndWait(fixed);

        // 2. Cached thread pool: creates threads as needed and reuses idle ones
        //    (good for many short-lived tasks).
        ExecutorService cached = Executors.newCachedThreadPool();
        for (int i = 0; i < 4; i++) {
            final int task = i;
            cached.execute(() -> System.out.println("cached: task " + task + " by " + Thread.currentThread().getName()));
        }
        shutdownAndWait(cached);

        // 3. Single thread executor: one thread, tasks run one after another in order.
        ExecutorService single = Executors.newSingleThreadExecutor();
        for (int i = 0; i < 4; i++) {
            final int task = i;
            single.execute(() -> System.out.println("single: task " + task + " by " + Thread.currentThread().getName()));
        }
        shutdownAndWait(single);

        // 4. Scheduled thread pool: run tasks after a delay or periodically (timers, scheduled jobs).
        ScheduledExecutorService scheduler = Executors.newScheduledThreadPool(2);
        long start = System.currentTimeMillis();
        scheduler.schedule(
                () -> System.out.println("scheduled: ran after " + (System.currentTimeMillis() - start) + " ms"),
                1, TimeUnit.SECONDS);
        shutdownAndWait(scheduler); // already-scheduled delayed tasks still run after shutdown()
    }

    private static void shutdownAndWait(ExecutorService executor) throws InterruptedException {
        executor.shutdown(); // stop accepting new tasks
        if (!executor.awaitTermination(10, TimeUnit.SECONDS)) {
            executor.shutdownNow();
        }
    }
}
