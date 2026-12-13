# Java Interview Notes

My Java interview preparation notes (core Java, OOP, exceptions, multithreading). Snippets that are only fragments are marked as such. Complete, runnable programs for collections and concurrency are in [`java-examples/`](java-examples/); see [section 11](#11-runnable-examples-collections-and-concurrency).

## Contents

1. [Java platform basics](#1-java-platform-basics)
2. [Classes and objects](#2-classes-and-objects)
3. [Wrapper classes, autoboxing and casting](#3-wrapper-classes-autoboxing-and-casting)
4. [`equals` and `hashCode`](#4-equals-and-hashcode)
5. [Inheritance and polymorphism](#5-inheritance-and-polymorphism)
6. [Interfaces and abstract classes](#6-interfaces-and-abstract-classes)
7. [Constructors](#7-constructors)
8. [Exception handling](#8-exception-handling)
9. [Design principles: coupling, cohesion, encapsulation](#9-design-principles-coupling-cohesion-encapsulation)
10. [Multithreading](#10-multithreading)
11. [Runnable examples: collections and concurrency](#11-runnable-examples-collections-and-concurrency)

---

## 1. Java platform basics

### Why is Java so popular?

- **Platform independence**: "Write Once, Run Anywhere" (WORA). Java compiles to bytecode that runs on any system with a Java Virtual Machine (JVM).
- **Reliability and stability**: around since 1995, with strong backward compatibility.
- **Versatility**: web back ends (Spring), Android apps, enterprise and banking systems, big data (Hadoop, Spark, Kafka), embedded and IoT devices.
- **Object-oriented**: code is easier to organise, scale and maintain.
- **Huge ecosystem**: libraries, tools and community, plus automatic memory management.

### What is platform independence?

The same compiled program runs on any operating system and hardware without changes:

1. **Bytecode compilation**: `javac` compiles `.java` source into platform-neutral **bytecode** (`.class` files), not machine code.
2. **The JVM**: each platform (Windows, Linux, macOS) has its own JVM, which translates bytecode into native machine instructions (interpreter plus JIT compiler).
3. **No recompilation**: the same `.class` files run on every JVM.

Steps: write the code (`.java`) → compile (`javac`) → run on any JVM (`java`).

### What is bytecode?

Bytecode is the intermediate, platform-independent instruction set produced by the Java compiler and stored in `.class` files. The JVM executes it.

```java
public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}
```

```bash
javac HelloWorld.java   # produces HelloWorld.class (bytecode)
java HelloWorld         # the JVM loads and runs the bytecode
```

### JDK vs JRE vs JVM

- **JVM** (Java Virtual Machine): the engine that loads and executes bytecode; makes platform independence possible.
- **JRE** (Java Runtime Environment): JVM plus the standard class libraries; what you need to **run** Java programs.
- **JDK** (Java Development Kit): JRE plus development tools (`javac`, `jar`, `javadoc`, debugger); what you need to **develop** Java programs.

JDK ⊃ JRE ⊃ JVM. Since Java 11, the JRE is no longer shipped as a separate download; you install a JDK (or build a custom runtime with `jlink`).

### Important differences between C++ and Java

| | Java | C++ |
| --- | --- | --- |
| Focus | Platform independence, simplicity, safety | Performance, flexibility, system-level programming |
| Compilation | Bytecode run by the JVM | Native machine code |
| Speed | Slight overhead from the JVM and garbage collection (the JIT closes much of the gap) | Usually faster |
| Memory | Automatic garbage collection | Manual (`new`/`delete`, smart pointers) |
| Pointers | No pointer arithmetic; references only | Pointers and pointer arithmetic |
| Multiple inheritance | Only through interfaces | Supported for classes |
| Operator overloading | Not supported | Supported |

## 2. Classes and objects

### "Class holder" (data holder / POJO)

A holder class is a simple class whose job is to store related data, often called a POJO (Plain Old Java Object). Since Java 16, a `record` is a concise way to write an immutable data holder: `record User(String name, int age) {}`.

```java
public class User {
    String name;
    int age;

    public User(String name, int age) {
        this.name = name;
        this.age = age;
    }
}

// usage (fragment)
User user = new User("Alice", 25);
System.out.println("Name: " + user.name + ", Age: " + user.age);
```

### What is a class?

A class is a blueprint for creating objects. It defines the **fields** (data) and **methods** (behaviour) that its objects will have.

- Blueprint for objects: each object is an independent instance with its own state.
- Encapsulation: groups data and methods, and controls access to them.
- Inheritance: a class can extend another class to reuse its code.
- Polymorphism: a class can override methods of its parent or implement an interface.

```java
public class Car {
    String brand;
    int year;

    public Car(String brand, int year) {
        this.brand = brand;
        this.year = year;
    }

    public void displayDetails() {
        System.out.println("Brand: " + brand + ", Year: " + year);
    }

    public static void main(String[] args) {
        Car car1 = new Car("Toyota", 2021);
        Car car2 = new Car("Honda", 2020);
        car1.displayDetails(); // Brand: Toyota, Year: 2021
        car2.displayDetails(); // Brand: Honda, Year: 2020
    }
}
```

### What is an object?

An object is an **instance** of a class, created with `new`, which calls a constructor and allocates memory on the heap. Every object has:

- **State**: the values of its fields
- **Behaviour**: its methods
- **Identity**: it is a distinct object, even if another object has the same state

Object lifecycle: **declaration** (`Car car1;` creates only a reference variable) → **instantiation** (`car1 = new Car(...)` allocates the object) → **initialisation** (the constructor sets the fields) → the object becomes eligible for garbage collection when nothing references it.

### State of an object

The state is the data held in the object's fields at a given moment. It is dynamic (it changes as fields are updated) and is normally encapsulated behind methods.

```java
class Car {
    private final String brand;
    private int speed;

    Car(String brand, int speed) {
        this.brand = brand;
        this.speed = speed;
    }

    void accelerate(int increment) { // behaviour that changes the state
        speed += increment;
    }

    void brake(int decrement) {
        speed -= decrement;
    }

    void displayState() {
        System.out.println("Brand: " + brand + ", Speed: " + speed);
    }
}

public class Main {
    public static void main(String[] args) {
        Car car = new Car("Honda", 30);
        car.displayState();  // Brand: Honda, Speed: 30
        car.accelerate(10);
        car.displayState();  // Brand: Honda, Speed: 40
        car.brake(5);
        car.displayState();  // Brand: Honda, Speed: 35
    }
}
```

### Behaviour of an object

Behaviour is what an object can do, defined by the methods of its class (`accelerate()`, `brake()` above). Methods usually read or change the object's state and hide the implementation details.

## 3. Wrapper classes, autoboxing and casting

### Creating wrapper objects

Each primitive has a wrapper class: `int` → `Integer`, `double` → `Double`, `boolean` → `Boolean`, `char` → `Character`, and so on. Collections such as `List<Integer>` need wrapper objects.

```java
// 1. valueOf(): preferred. Caches common values (e.g. Integer -128..127), so it is memory-efficient.
Integer intValue = Integer.valueOf(10);
Double doubleValue = Double.valueOf(20.5);
Boolean booleanValue = Boolean.valueOf(true);

// 2. Parsing a String: parseInt returns a primitive int; valueOf(String) returns an Integer.
int parsed = Integer.parseInt("100");
Integer boxedFromString = Integer.valueOf("100");

// 3. Autoboxing: the compiler converts primitives to wrappers automatically.
Integer autoBoxed = 10;     // Integer.valueOf(10)
Double autoDouble = 20.5;

// 4. Constructors: always create a new object. Deprecated since Java 9 (marked for removal).
// Integer old = new Integer(10);
```

### Autoboxing and unboxing

- **Autoboxing**: automatic conversion of a primitive to its wrapper (`int` → `Integer`).
- **Unboxing**: the reverse (`Integer` → `int`).

They make collections and generic APIs easier to use. Watch out: unboxing a `null` wrapper throws `NullPointerException`, and comparing wrappers with `==` compares references (it only appears to work inside the cache range).

```java
Integer a = 127, b = 127;
System.out.println(a == b);       // true  (same cached object)
Integer c = 128, d = 128;
System.out.println(c == d);       // false (different objects)
System.out.println(c.equals(d));  // true  (compare values with equals)
```

### What is casting?

Casting converts a value from one type to another.

**Primitive casting**

- **Widening** (implicit): smaller → larger type (`int` → `long` → `double`). Done automatically, no data loss.
- **Narrowing** (explicit): larger → smaller type (`double` → `int`). Needs a cast and may lose data.

```java
int num = 100;
double widened = num;          // 100.0 (implicit)

double price = 99.99;
int narrowed = (int) price;    // 99 (fraction truncated)
```

**Object casting** (within an inheritance hierarchy)

- **Upcasting**: child → parent type. Implicit and always safe.
- **Downcasting**: parent → child type. Needs an explicit cast and works only if the object really is of that type, otherwise `ClassCastException`. Check with `instanceof` first.

```java
class Animal {
    void eat() { System.out.println("Animal is eating."); }
}

class Dog extends Animal {
    void bark() { System.out.println("Dog is barking."); }
}

class Puppy extends Dog {
    void play() { System.out.println("Puppy is playing."); }
}

public class Main {
    public static void main(String[] args) {
        Animal animal = new Puppy(); // upcasting (implicit)

        Dog dog = (Dog) animal;      // downcasting: the object is really a Puppy, so this is safe
        dog.bark();                  // Dog is barking.

        if (dog instanceof Puppy puppy) { // pattern matching for instanceof (Java 16+)
            puppy.play();                 // Puppy is playing.
        }
    }
}
```

## 4. `equals` and `hashCode`

### The `equals` contract

`==` compares references (is it the same object?). `equals()` compares logical content. A correct `equals` must be:

- **Reflexive**: `x.equals(x)` is `true`.
- **Symmetric**: `x.equals(y)` is `true` if and only if `y.equals(x)` is `true`.
- **Transitive**: if `x.equals(y)` and `y.equals(z)`, then `x.equals(z)`.
- **Consistent**: repeated calls return the same result while the objects do not change.
- **Null-safe**: `x.equals(null)` is `false`.

Whenever you override `equals`, also override `hashCode`.

```java
import java.util.Objects;

class Person {
    private final String name;

    Person(String name) {
        this.name = name;
    }

    @Override
    public boolean equals(Object obj) {
        if (this == obj) return true;                                  // same reference
        if (obj == null || getClass() != obj.getClass()) return false; // null or different class
        Person other = (Person) obj;
        return Objects.equals(name, other.name);
    }

    @Override
    public int hashCode() {
        return Objects.hash(name);
    }
}

public class Main {
    public static void main(String[] args) {
        Person p1 = new Person("Alice");
        Person p2 = new Person("Alice");
        Person p3 = new Person("Bob");

        System.out.println(p1.equals(p2));                  // true  (same content)
        System.out.println(p1.equals(p3));                  // false
        System.out.println(p1 == p2);                       // false (different objects)
        System.out.println(p1.hashCode() == p2.hashCode()); // true  (equal objects -> equal hash codes)
    }
}
```

### What is `hashCode`?

`hashCode()` returns an `int` that represents an object's data. Hash-based collections (`HashMap`, `HashSet`, `Hashtable`) use it to pick a bucket, so lookups are fast.

Contract with `equals`:

- If two objects are equal according to `equals`, they **must** have the same hash code.
- Two objects with the same hash code are **not necessarily** equal (a hash collision); `equals` then decides.

```java
import java.util.HashSet;
import java.util.Objects;

class Person {
    private final String name;
    private final int age;

    Person(String name, int age) {
        this.name = name;
        this.age = age;
    }

    @Override
    public boolean equals(Object obj) {
        if (this == obj) return true;
        if (obj == null || getClass() != obj.getClass()) return false;
        Person other = (Person) obj;
        return age == other.age && Objects.equals(name, other.name);
    }

    @Override
    public int hashCode() {
        return Objects.hash(name, age);
    }

    @Override
    public String toString() {
        return "Person{name='" + name + "', age=" + age + "}";
    }
}

public class Main {
    public static void main(String[] args) {
        HashSet<Person> people = new HashSet<>();
        people.add(new Person("Alice", 25));
        people.add(new Person("Alice", 25)); // not added: equal to the first one
        people.add(new Person("Bob", 30));
        System.out.println(people.size()); // 2
    }
}
```

## 5. Inheritance and polymorphism

### Inheritance

Inheritance lets a class (subclass / child) acquire the fields and methods of another class (superclass / parent) with `extends`. It promotes code reuse and models an "is-a" relationship.

```java
class Animal {
    void eat() { System.out.println("This animal can eat."); }
}

class Dog extends Animal {
    void bark() { System.out.println("The dog can bark."); }
}

public class Main {
    public static void main(String[] args) {
        Dog dog = new Dog();
        dog.eat();  // inherited from Animal
        dog.bark(); // defined in Dog
    }
}
```

### Types of inheritance

1. **Single**: `class B extends A`
2. **Multilevel**: `class B extends A`, `class C extends B` (C gets the methods of A and B)
3. **Hierarchical**: `class B extends A`, `class C extends A`
4. **Multiple**: not allowed with classes; a class can implement several interfaces
5. **Hybrid**: a mix of the above; in Java only possible with interfaces

```java
// multilevel
class Grandparent {
    void displayGrandparent() { System.out.println("This is the grandparent class."); }
}
class Parent extends Grandparent {
    void displayParent() { System.out.println("This is the parent class."); }
}
class Child extends Parent {
    void displayChild() { System.out.println("This is the child class."); }
}

// hierarchical
class Cat extends Animal {
    void meow() { System.out.println("The cat can meow."); }
}

// multiple inheritance of type through interfaces
interface Printable { void print(); }
interface Readable { void read(); }

class Document implements Printable, Readable {
    public void print() { System.out.println("Printing the document."); }
    public void read() { System.out.println("Reading the document."); }
}
```

### Why no multiple inheritance with classes?

If a class could extend two classes that both define `work()`, the compiler could not know which one to inherit (the "diamond problem"). Java forbids it:

```java
class Parent1 { void work() { System.out.println("Work from Parent1"); } }
class Parent2 { void work() { System.out.println("Work from Parent2"); } }

// class Child extends Parent1, Parent2 {} // compile error
```

A class **can** implement several interfaces. Abstract interface methods have no body, so there is nothing to choose between. Since Java 8, interfaces can have `default` methods; if two interfaces provide the same default method, the class must override it (and can call a specific one with `Parent1.super.work()`).

```java
interface Worker1 { void work(); }
interface Worker2 { void work(); }

class Employee implements Worker1, Worker2 {
    public void work() { System.out.println("Employee is working"); }
}
```

### Method overloading (compile-time polymorphism)

Several methods in the same class with the **same name** but **different parameter lists** (number, types, or order of types). The return type alone does not distinguish overloads.

```java
class Calculator {
    int add(int a, int b) { return a + b; }
    int add(int a, int b, int c) { return a + b + c; }          // different number
    double add(double a, double b) { return a + b; }            // different types
}

class Display {
    void show(int a, String b) { System.out.println("Integer: " + a + ", String: " + b); }
    void show(String b, int a) { System.out.println("String: " + b + ", Integer: " + a); } // different order
}
```

### Method overriding (runtime polymorphism)

A subclass provides its own implementation of a method already defined in its superclass, with the same name, parameters and a compatible return type. `@Override` asks the compiler to check this. Which version runs is decided at runtime by the object's actual type.

```java
class PaymentGateway {
    void processPayment(double amount) {
        System.out.println("Processing payment of $" + amount + " using a generic gateway...");
    }
}

class CreditCardPayment extends PaymentGateway {
    @Override
    void processPayment(double amount) {
        System.out.println("Processing $" + amount + " using the credit card gateway...");
    }
}

class PayPalPayment extends PaymentGateway {
    @Override
    void processPayment(double amount) {
        System.out.println("Processing $" + amount + " using the PayPal gateway...");
    }
}

public class PaymentSystem {
    public static void main(String[] args) {
        PaymentGateway payment;          // superclass reference

        payment = new CreditCardPayment(); // holds a subclass object
        payment.processPayment(100.00);    // Processing $100.0 using the credit card gateway...

        payment = new PayPalPayment();
        payment.processPayment(200.00);    // Processing $200.0 using the PayPal gateway...
    }
}
```

### Can a superclass reference hold a subclass object?

Yes. A subclass object "is-a" superclass object, so `PaymentGateway payment = new PayPalPayment();` is valid (upcasting). Through that reference you can only call methods declared in the superclass, but the **overridden** version of the subclass runs. This is the basis of runtime polymorphism (see the example above).

## 6. Interfaces and abstract classes

### What is an interface?

An interface is a reference type that acts as a **contract**: it declares methods that implementing classes must provide. It is used for abstraction, multiple inheritance of type and loose coupling.

```java
interface Fly { void fly(); }
interface Swim { void swim(); }

class Duck implements Fly, Swim {      // implementing an interface: "implements" + all its methods
    public void fly() { System.out.println("duck is flying"); }
    public void swim() { System.out.println("duck is swimming"); }
}

public class Main {
    public static void main(String[] args) {
        Fly f = new Duck();  // referenced through the interface type
        Swim s = new Duck();
        f.fly();   // duck is flying
        s.swim();  // duck is swimming
    }
}
```

Why use interfaces?

- **Abstraction**: define *what* to do, not *how*.
- **Multiple inheritance of type**: a class can implement many interfaces.
- **Polymorphism**: objects can be used through their interface type.
- **Loose coupling**: code depends on the contract, not on a concrete class.

### Can an interface extend another interface?

Yes, with `extends`, and an interface can extend several interfaces. A class implementing the child interface must implement the methods of both.

```java
interface Flyer { void fly(); }
interface Swimmer extends Flyer { void swim(); }

class Duck implements Swimmer {
    public void fly() { System.out.println("fly"); }
    public void swim() { System.out.println("swim"); }
}

// Swimmer s = new Duck(); s.fly(); s.swim(); prints "fly" then "swim"
```

### Abstract class vs interface

| Feature | Abstract class | Interface |
| --- | --- | --- |
| Purpose | Common base for closely related classes | A contract (capability) for any class |
| Methods | Abstract and concrete | Abstract; `default` and `static` (Java 8); `private` (Java 9) |
| Fields | Any instance and static fields | Only constants (`public static final`) |
| Constructors | Yes | No |
| Inheritance | A class extends only one | A class implements many |
| Access modifiers | Any | Members are `public` by default |
| Best for | Sharing state and code between related classes | Shared behaviour across unrelated classes |

Example: an abstract `Vehicle` class can hold the common `start()` and `stop()` logic, with subclasses such as `Car` and `Plane` implementing an abstract `move()`. Interfaces such as `Flyable` and `Floatable` add capabilities to unrelated classes; a `Seaplane` can implement both.

## 7. Constructors

A constructor is a special method that initialises a new object. It runs automatically when the object is created with `new`.

- It has the **same name as the class**.
- It has **no return type**, not even `void`.
- It can be **overloaded** (several constructors with different parameters).
- `this(...)` calls another constructor of the same class; `super(...)` calls the parent constructor (always the first statement).

### Types of constructors

**Default constructor**: added by the compiler only if the class declares no constructor. It sets fields to their default values (`0`, `false`, `null`).

```java
class Person {
    String name;
    int age;
}
// new Person().name -> null, new Person().age -> 0
```

**No-argument constructor**: written explicitly, without parameters.

```java
class Person {
    String name;
    int age;

    Person() {
        name = "John Doe";
        age = 30;
    }
}
```

**Parameterised constructor**: takes values to initialise the object.

```java
class Person {
    String name;
    int age;

    Person(String name, int age) {
        this.name = name; // "this" refers to the current object's field
        this.age = age;
    }
}
// new Person("Alice", 25)
```

**Copy constructor**: creates a new object by copying another one (Java has no built-in copy constructor; you write it yourself).

```java
class Person {
    String name;
    int age;

    Person(String name, int age) {
        this.name = name;
        this.age = age;
    }

    Person(Person other) {
        this.name = other.name;
        this.age = other.age;
    }
}
// Person p2 = new Person(new Person("Bob", 40)); // p2.name -> Bob
```

## 8. Exception handling

### Exception propagation

If a method does not handle an exception, it **propagates** up the call stack to the caller, and so on, until a matching `catch` is found. If nothing catches it, even in `main`, the thread terminates and the JVM prints the stack trace. This chain of handlers resembles the **Chain of Responsibility** pattern: each level can handle the exception or pass it on.

```java
public class Main {
    public static void main(String[] args) {
        try {
            method1();
        } catch (Exception e) {
            System.out.println("handled exception: " + e.getMessage());
        }
    }

    static void method1() throws Exception { method2(); }
    static void method2() throws Exception { method3(); }
    static void method3() throws Exception { throw new Exception("something went wrong"); }
}
// Output: handled exception: something went wrong
```

Without the `try`/`catch` in `main` (and `main` declared `throws Exception`), the output is the stack trace:

```text
Exception in thread "main" java.lang.Exception: something went wrong
    at Main.method3(Main.java:...)
    at Main.method2(Main.java:...)
    at Main.method1(Main.java:...)
    at Main.main(Main.java:...)
```

### The `finally` block

`finally` contains code that runs whether or not an exception occurs: after a normal `try`, after a `catch`, and even when the `try` block executes `return`. It is used for cleanup: closing files, database connections and sockets, releasing locks.

```java
public class FinallyExample {
    public static void main(String[] args) {
        try {
            System.out.println("Inside try block");
            int result = 10 / 0; // throws ArithmeticException
        } catch (ArithmeticException e) {
            System.out.println("Exception caught: " + e.getMessage());
        } finally {
            System.out.println("Finally block executed");
        }
        System.out.println(demo());
    }

    static String demo() {
        try {
            return "Returning from try block";
        } finally {
            System.out.println("Finally runs before the method returns");
        }
    }
}
// Inside try block
// Exception caught: / by zero
// Finally block executed
// Finally runs before the method returns
// Returning from try block
```

Real-world uses of `finally`:

- **File handling**: close the file even if reading fails, to avoid file locks and leaks.
- **Database connections**: return connections to the pool.
- **Network sockets**: free network resources.
- **Locks**: `lock.unlock()` in `finally` so other threads are not blocked forever (deadlock).
- **Other sessions**: clean up resources such as mail sessions.

```java
import java.util.concurrent.locks.Lock;
import java.util.concurrent.locks.ReentrantLock;

public class LockExample {
    private static final Lock lock = new ReentrantLock();

    public static void main(String[] args) {
        lock.lock();
        try {
            System.out.println("Updating shared resource");
        } finally {
            lock.unlock(); // always released
            System.out.println("Lock released");
        }
    }
}
```

For anything that implements `AutoCloseable` (files, streams, JDBC connections, sockets), prefer **try-with-resources**, which closes the resource automatically, even on exceptions:

```java
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;

public class FileHandlingExample {
    public static void main(String[] args) {
        try (BufferedReader reader = new BufferedReader(new FileReader("config.txt"))) {
            System.out.println("First line: " + reader.readLine());
        } catch (IOException e) {
            System.out.println("Error while reading the file: " + e.getMessage());
        } // reader is closed here automatically
    }
}
```

### When is `finally` not executed?

`finally` runs for normal completion, `return`, and any thrown exception or error (including `OutOfMemoryError` and `StackOverflowError`, if the JVM can still run code). It does **not** run when:

- `System.exit()` (or `Runtime.halt()`) is called in the `try` or `catch`: the JVM shuts down immediately.
- The JVM process itself dies: killed by the operating system (`kill -9`), a native crash, or power loss.
- The thread never leaves the `try` block, for example an infinite loop or a deadlock.
- The JVM exits while a **daemon** thread is still inside the `try` block.

```java
public class FinallyExample {
    public static void main(String[] args) {
        try {
            System.out.println("Try block");
            System.exit(0);                     // JVM terminates here
        } finally {
            System.out.println("Finally block"); // never printed
        }
    }
}
```

### Is `try` without `catch` allowed?

Yes, if it has a `finally` block (or is a try-with-resources statement). The exception still propagates to the caller, but the cleanup code runs.

```java
import java.io.FileReader;
import java.io.IOException;

public class TryWithoutCatch {
    public static void main(String[] args) throws IOException {
        FileReader file = null;
        try {
            file = new FileReader("example.txt"); // may throw; the exception propagates
            System.out.println("File opened successfully");
        } finally {
            if (file != null) {
                file.close();
                System.out.println("File closed in finally block");
            }
        }
    }
}
```

### Is `try` without both `catch` and `finally` allowed?

No. A plain `try` must be followed by `catch`, `finally`, or both; otherwise the compiler reports `'try' without 'catch', 'finally' or resource declarations`. The only exception is try-with-resources, which can stand alone.

Valid combinations: `try`+`catch`, `try`+`finally`, `try`+`catch`+`finally`, and try-with-resources with optional `catch`/`finally`.

## 9. Design principles: coupling, cohesion, encapsulation

### Loose vs tight coupling

**Coupling** is how much one class depends on the concrete details of another.

**Loose coupling**: the class depends on an interface, and the concrete implementation is injected (dependency injection). Payment methods can be added or swapped without changing `ShoppingApp`.

```java
interface PaymentService {
    void processPayment();
}

class PayPal implements PaymentService {
    public void processPayment() { System.out.println("Payment processed using PayPal."); }
}

class Stripe implements PaymentService {
    public void processPayment() { System.out.println("Payment processed using Stripe."); }
}

class ShoppingApp {
    private final PaymentService paymentService;

    ShoppingApp(PaymentService paymentService) { // injected through the constructor
        this.paymentService = paymentService;
    }

    void checkout() {
        System.out.println("Starting checkout process...");
        paymentService.processPayment();
    }
}

public class Main {
    public static void main(String[] args) {
        new ShoppingApp(new PayPal()).checkout();
        new ShoppingApp(new Stripe()).checkout();
    }
}
```

**Tight coupling**: the class creates and depends on concrete classes directly. Adding a new payment method means changing `ShoppingApp` and adding another method.

```java
class ShoppingApp {
    private final PayPal payPal = new PayPal(); // direct dependency on concrete classes
    private final Stripe stripe = new Stripe();

    void checkoutWithPayPal() { payPal.processPayment(); }
    void checkoutWithStripe() { stripe.processPayment(); }
}
```

### High vs low cohesion

**Cohesion** is how focused a class is on a single responsibility. Think of a restaurant:

- **High cohesion** (a well-run restaurant): the chef cooks, the waiter takes orders and serves, the cashier handles payments. Each class has one clear job, so it is easier to understand, test, reuse and change.
- **Low cohesion** (a chaotic restaurant): one person, or one class, cooks, serves and takes payments. Unrelated responsibilities are mixed, so changes in one area risk breaking another.

```java
// High cohesion: each class has a single responsibility
class Chef {
    void prepareFood() { System.out.println("Chef is preparing food."); }
}

class Waiter {
    void takeOrder() { System.out.println("Waiter is taking the order."); }
    void serveFood() { System.out.println("Waiter is serving the food."); }
}

class Cashier {
    void processPayment() { System.out.println("Cashier is processing the payment."); }
}

// Low cohesion: one class does everything
class Restaurant {
    void takeOrder() { System.out.println("Taking the order."); }
    void prepareFood() { System.out.println("Preparing the food."); }
    void serveFood() { System.out.println("Serving the food."); }
    void processPayment() { System.out.println("Processing the payment."); }
}
```

Aim for **loose coupling and high cohesion**.

### Encapsulation

Encapsulation bundles data (fields) and the methods that work on that data into one class, and restricts direct access to the data:

- fields are `private`;
- access goes through public methods (getters, setters, or meaningful operations) that can validate input.

Benefits: data integrity and security, freedom to change the internal implementation without breaking callers, and easier maintenance.

Analogy: you cannot edit a bank's database to change your balance; you use controlled operations such as deposit, withdraw and check balance.

```java
class BankAccount {
    private double balance; // hidden data

    BankAccount(double initialBalance) {
        this.balance = Math.max(initialBalance, 0);
    }

    double getBalance() {
        return balance;
    }

    void deposit(double amount) {
        if (amount <= 0) {
            System.out.println("Deposit amount must be positive.");
            return;
        }
        balance += amount;
        System.out.println("Deposited: $" + amount);
    }

    void withdraw(double amount) {
        if (amount <= 0) {
            System.out.println("Withdrawal amount must be positive.");
        } else if (amount > balance) {
            System.out.println("Insufficient balance.");
        } else {
            balance -= amount;
            System.out.println("Withdrawn: $" + amount);
        }
    }
}

public class Main {
    public static void main(String[] args) {
        BankAccount account = new BankAccount(1000);
        account.deposit(500);                          // Deposited: $500.0
        System.out.println(account.getBalance());      // 1500.0
        account.withdraw(300);                         // Withdrawn: $300.0
        account.withdraw(1500);                        // Insufficient balance.
    }
}
```

## 10. Multithreading

A thread is an independent path of execution. Multiple threads let a program do several things at once, for example downloading two files at the same time.

### 1. Extending `Thread`

Override `run()` and call `start()` (not `run()`; calling `run()` directly runs it on the current thread).

```java
class DownloadTask extends Thread {
    private final String fileName;

    DownloadTask(String fileName) {
        this.fileName = fileName;
    }

    @Override
    public void run() {
        System.out.println("downloading " + fileName);
        try {
            Thread.sleep(2000); // simulate a slow download
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
        System.out.println("download complete " + fileName);
    }
}

public class Main {
    public static void main(String[] args) {
        new DownloadTask("file1.pdf").start(); // both downloads run at the same time
        new DownloadTask("file2.pdf").start();
    }
}
```

### 2. Implementing `Runnable`

Put the task in a `Runnable` and pass it to a `Thread` (or to an executor).

```java
class Transaction implements Runnable {
    private final String type;
    private final double amount;

    Transaction(String type, double amount) {
        this.type = type;
        this.amount = amount;
    }

    @Override
    public void run() {
        System.out.println(type + " of $" + amount + " completed by " + Thread.currentThread().getName());
    }
}

public class Main {
    public static void main(String[] args) {
        new Thread(new Transaction("deposit", 500)).start();
        new Thread(new Transaction("deposit", 5000)).start();
    }
}
```

### `Thread` vs `Runnable`

| Extending `Thread` | Implementing `Runnable` |
| --- | --- |
| The class cannot extend any other class (single inheritance) | The class can still extend another class |
| Task and thread are the same object | Task is separate from the thread that runs it |
| Each task needs its own `Thread` object | The same task object can be run by several threads or submitted to a thread pool |
| Fine for quick demos | Preferred in real projects |

### 3. Lambda expressions

`Runnable` has a single method, so a lambda works when you don't want a separate class.

```java
public class Main {
    public static void main(String[] args) {
        Thread emailThread = new Thread(() -> {
            System.out.println("sending email to user...");
            try {
                Thread.sleep(2000);
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
            System.out.println("email sent successfully");
        });
        emailThread.start();
    }
}
```

### 4. `ExecutorService` (thread pools)

Creating a thread per task is expensive. An `ExecutorService` keeps a pool of threads and reuses them; you just submit tasks. This is how servers handle many users efficiently.

```java
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

class CustomerRequest implements Runnable {
    private final int customerId;

    CustomerRequest(int customerId) {
        this.customerId = customerId;
    }

    @Override
    public void run() {
        System.out.println("processing request for customer " + customerId);
        try {
            Thread.sleep(1000);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
        System.out.println("request for customer " + customerId + " completed");
    }
}

public class Main {
    public static void main(String[] args) {
        ExecutorService service = Executors.newFixedThreadPool(3); // 3 threads serve 5 customers
        for (int i = 1; i <= 5; i++) {
            service.execute(new CustomerRequest(i));
        }
        service.shutdown(); // stop accepting tasks; submitted ones still finish
    }
}
```

See [`ExecutorServiceDemo.java`](java-examples/ExecutorServiceDemo.java) for fixed, cached, single-thread and scheduled pools, and [`ThreadPriorityDemo.java`](java-examples/ThreadPriorityDemo.java) for thread priorities (only a hint to the scheduler).

## 11. Runnable examples: collections and concurrency

Each file in [`java-examples/`](java-examples/) is a standalone program with one public class. Compile and run them with JDK 17+:

```bash
cd notes/java-examples
javac -d out *.java
java -cp out HashMapDemo
```

| File | Topic |
| --- | --- |
| [`LinkedListIteratorDemo.java`](java-examples/LinkedListIteratorDemo.java) | Iterating a `LinkedList` with an `Iterator` |
| [`ListIteratorDemo.java`](java-examples/ListIteratorDemo.java) | `ListIterator`: forward/backward traversal, `set()` while iterating |
| [`CommonElements.java`](java-examples/CommonElements.java) | Common elements of two lists, `retainAll` |
| [`EmployeeSearch.java`](java-examples/EmployeeSearch.java) | Searching a list of objects by name (name from the command line) |
| [`SalaryIncrement.java`](java-examples/SalaryIncrement.java) | Getters/setters, updating objects in a list |
| [`ReverseStringWithStack.java`](java-examples/ReverseStringWithStack.java) | Stack (LIFO) with `ArrayDeque` |
| [`QueueDemo.java`](java-examples/QueueDemo.java) | `Queue` (FIFO): `add`/`offer`, `peek`/`poll` |
| [`PriorityQueueDemo.java`](java-examples/PriorityQueueDemo.java) | `PriorityQueue` as min-heap and max-heap |
| [`DuplicateWords.java`](java-examples/DuplicateWords.java) | Finding duplicates with a `HashSet` |
| [`HashMapDemo.java`](java-examples/HashMapDemo.java) | `HashMap` operations: `get`, `putIfAbsent`, `remove`, `replace`, entry iteration |
| [`WordPattern.java`](java-examples/WordPattern.java) | Word pattern matching with two maps (bijection) |
| [`ComparableDemo.java`](java-examples/ComparableDemo.java) | Natural ordering with `Comparable` |
| [`ComparatorDemo.java`](java-examples/ComparatorDemo.java) | Custom orderings with `Comparator` (anonymous class and Java 8 helpers) |
| [`OddEvenDemo.java`](java-examples/OddEvenDemo.java) | Splitting numbers into odd and even |
| [`SerializationDemo.java`](java-examples/SerializationDemo.java) | Serialization, deserialization and `transient` |
| [`ThreadDemo.java`](java-examples/ThreadDemo.java) | Two threads running concurrently, `join()` |
| [`ThreadPriorityDemo.java`](java-examples/ThreadPriorityDemo.java) | Thread priorities |
| [`ExecutorServiceDemo.java`](java-examples/ExecutorServiceDemo.java) | Fixed, cached, single-thread and scheduled executors |

### Comparable vs Comparator

| `Comparable` | `Comparator` |
| --- | --- |
| Implemented by the class being sorted (`compareTo`) | A separate object (`compare`) |
| One "natural" ordering | Any number of orderings |
| `Collections.sort(list)` | `list.sort(comparator)` / `Collections.sort(list, comparator)` |

### Unfinished exercise: matrix comparison

An exploration that was never finished: compare each cell of a square matrix with the values in its row and column. Kept for reference; it compiles but does not yet compute anything meaningful.

```java
public class MatrixExercise {
    public static void main(String[] args) {
        int[][] matrix = {
            {1, 2, 1},
            {2, 5, 2},
            {1, 8, 1}
        };
        for (int row = 0; row < matrix.length; row++) {
            for (int col = 0; col < matrix[row].length; col++) {
                int count = 0;
                for (int k = 0; k < matrix.length; k++) {
                    if (matrix[row][k] == matrix[k][col]) {
                        count++; // cells where the row value equals the column value
                    }
                }
                System.out.println("row " + row + ", col " + col + ": " + count + " matches");
            }
        }
    }
}
```
