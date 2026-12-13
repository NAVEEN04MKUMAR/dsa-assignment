import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/**
 * Comparable defines the "natural order" of a class inside the class itself (one ordering).
 * compareTo() must live in the class being sorted, here Student.
 */
public class ComparableDemo {

    static class Student implements Comparable<Student> {
        final int age;
        final String name;

        Student(int age, String name) {
            this.age = age;
            this.name = name;
        }

        @Override
        public int compareTo(Student other) {
            return Integer.compare(this.age, other.age); // avoids overflow of this.age - other.age
        }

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

        Collections.sort(students);
        System.out.println("Sorted by age:");
        students.forEach(System.out::println);
    }
}
