import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

/**
 * Comparator defines an ordering outside the class, so one class can be sorted in many ways.
 */
public class ComparatorDemo {

    static class Student {
        final int age;
        final String name;

        Student(int age, String name) {
            this.age = age;
            this.name = name;
        }

        int getAge() { return age; }
        String getName() { return name; }

        @Override
        public String toString() {
            return "Student[name=" + name + ", age=" + age + "]";
        }
    }

    public static void main(String[] args) {
        List<Student> students = new ArrayList<>();
        students.add(new Student(27, "Frank"));
        students.add(new Student(22, "Alice"));
        students.add(new Student(23, "Bob"));
        students.add(new Student(24, "Carol"));
        students.add(new Student(25, "Dave"));

        // anonymous class (pre-Java 8 style)
        Comparator<Student> byAge = new Comparator<Student>() {
            @Override
            public int compare(Student s1, Student s2) {
                return Integer.compare(s1.age, s2.age);
            }
        };
        students.sort(byAge);
        System.out.println("Sorted by age:");
        students.forEach(System.out::println);

        // Java 8+ helper methods
        students.sort(Comparator.comparing(Student::getName));
        System.out.println("Sorted by name:");
        students.forEach(System.out::println);

        students.sort(Comparator.comparingInt(Student::getAge).reversed());
        System.out.println("Sorted by age, descending:");
        students.forEach(System.out::println);
    }
}
