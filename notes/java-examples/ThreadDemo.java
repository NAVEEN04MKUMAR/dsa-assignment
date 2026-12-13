/**
 * Two threads running at the same time: their output interleaves instead of
 * one task waiting for the other to finish. The exact order can differ on every run.
 */
public class ThreadDemo {

    static class Task extends Thread {
        private final String taskName;

        Task(String taskName) {
            this.taskName = taskName;
        }

        @Override
        public void run() {
            for (int i = 1; i <= 3; i++) {
                System.out.println(taskName + " - Step " + i);
                try {
                    Thread.sleep(200);
                } catch (InterruptedException e) {
                    Thread.currentThread().interrupt();
                    return;
                }
            }
        }
    }

    public static void main(String[] args) throws InterruptedException {
        Task download = new Task("download file");
        Task music = new Task("play music");
        download.start();
        music.start();
        download.join(); // wait for both to finish
        music.join();
        System.out.println("both tasks finished");
    }
}
