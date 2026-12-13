import java.util.ArrayList;
import java.util.List;

/**
 * Search a list of employees by name (case-insensitive).
 * Usage: java EmployeeSearch [name]   (defaults to "bob")
 */
public class EmployeeSearch {

    static class Employee {
        private final int id;
        private final String name;
        private final double salary;
        private final int leaveDays;

        Employee(int id, String name, double salary, int leaveDays) {
            this.id = id;
            this.name = name;
            this.salary = salary;
            this.leaveDays = leaveDays;
        }

        void display() {
            System.out.println("ID: " + id + ", Name: " + name + ", Salary: " + salary + ", Leave: " + leaveDays);
        }

        boolean matchesName(String username) {
            return name.equalsIgnoreCase(username);
        }
    }

    public static void main(String[] args) {
        List<Employee> employees = new ArrayList<>();
        employees.add(new Employee(101, "Alice", 100000, 1));
        employees.add(new Employee(102, "Bob", 100000, 2));
        employees.add(new Employee(103, "Carol", 100000, 3));
        employees.add(new Employee(104, "Dave", 100000, 0));

        String username = args.length > 0 ? args[0] : "bob";
        System.out.println("Searching for: " + username);

        boolean found = false;
        for (Employee employee : employees) {
            if (employee.matchesName(username)) {
                employee.display();
                found = true;
                break;
            }
        }
        if (!found) {
            System.out.println("username " + username + " not found");
        }
    }
}
