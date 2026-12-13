import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;

/**
 * Serialization turns an object into a byte stream (here written to a file);
 * deserialization rebuilds the object from those bytes.
 * try-with-resources closes the streams automatically.
 */
public class SerializationDemo {

    static class Data implements Serializable {
        private static final long serialVersionUID = 12345678L;
        final int id;
        final String name;
        transient String cachedLabel = "not serialized"; // transient fields are skipped

        Data(String name, int id) {
            this.name = name;
            this.id = id;
        }

        @Override
        public String toString() {
            return name + " " + id + " (cachedLabel=" + cachedLabel + ")";
        }
    }

    public static void main(String[] args) throws IOException, ClassNotFoundException {
        File file = File.createTempFile("data", ".ser");
        file.deleteOnExit();

        Data original = new Data("java", 102);
        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream(file))) {
            out.writeObject(original);
        }
        System.out.println("serialized:   " + original);

        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream(file))) {
            Data copy = (Data) in.readObject();
            System.out.println("deserialized: " + copy); // cachedLabel is null after deserialization
        }
    }
}
