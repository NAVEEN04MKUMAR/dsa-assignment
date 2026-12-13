import java.util.ArrayList;
import java.util.List;

/**
 * Give a raise based on role and experience, using getters and setters.
 * Developers with more than 1 year of experience get +5000, testers +2000.
 */
public class SalaryIncrement {

    static class Employee {
        private final String name;
        private final int experience;
        private double salary;
        private final int id;
        private final String role;

        Employee(String name, int experience, double salary, int id, String role) {
            this.name = name;
            this.experience = experience;
            this.salary = salary;
            this.id = id;
            this.role = role;
        }

        String getName() { return name; }
        int getExperience() { return experience; }
        double getSalary() { return salary; }
        void setSalary(double salary) { this.salary = salary; }
        String getRole() { return role; }

        @Override
        public String toString() {
            return "{name: " + name + ", exp: " + experience + ", salary: " + salary + ", id: " + id + ", role: " + role + "}";
        }
    }

    public static void main(String[] args) {
        List<Employee> employees = new ArrayList<>();
        employees.add(new Employee("Alice", 0, 10000.00, 1, "developer"));
        employees.add(new Employee("Bob", 1, 20000.00, 2, "tester"));
        employees.add(new Employee("Carol", 2, 30000.00, 3, "developer"));
        employees.add(new Employee("Dave", 3, 40000.00, 4, "tester"));
        employees.add(new Employee("Eve", 4, 50000.00, 5, "developer"));
        employees.add(new Employee("Frank", 5, 60000.00, 6, "tester"));

        for (Employee e : employees) {
            if (e.getExperience() <= 1) {
                continue;
            }
            double raise = e.getRole().equals("developer") ? 5000 : e.getRole().equals("tester") ? 2000 : 0;
            double before = e.getSalary();
            e.setSalary(before + raise);
            System.out.println(e.getName() + " (" + e.getRole() + "): " + before + " -> " + e.getSalary());
        }
        System.out.println(employees);
    }
}
