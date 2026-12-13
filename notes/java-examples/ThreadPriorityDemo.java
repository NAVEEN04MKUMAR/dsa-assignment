/**
 * Thread priority (1 = MIN, 5 = NORM, 10 = MAX) is only a hint to the scheduler.
 * The JVM and operating system decide the real order, so a higher priority
 * does not guarantee that a thread runs first.
 */
public class ThreadPriorityDemo {

    static class Transaction extends Thread {
        Transaction(String name) {
            super(name);
        }

        @Override
        public void run() {
            System.out.println(getName() + " priority: " + getPriority());
        }
    }

    public static void main(String[] args) throws InterruptedException {
        Transaction salaryDeposit = new Transaction("salary deposit");
        Transaction fundTransfer = new Transaction("fund transfer");
        Transaction balanceCheck = new Transaction("balance check");

        salaryDeposit.setPriority(Thread.MAX_PRIORITY);
        fundTransfer.setPriority(Thread.NORM_PRIORITY);
        balanceCheck.setPriority(Thread.MIN_PRIORITY);

        salaryDeposit.start();
        fundTransfer.start();
        balanceCheck.start();

        salaryDeposit.join();
        fundTransfer.join();
        balanceCheck.join();
    }
}
