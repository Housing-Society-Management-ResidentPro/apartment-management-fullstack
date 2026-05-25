import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.Statement;

public class InsertFlats {
    public static void main(String[] args) {
        String url = "jdbc:mysql://localhost:3306/residentpro";
        String user = "root";
        String pass = "1234";
        try (Connection con = DriverManager.getConnection(url, user, pass);
             Statement stmt = con.createStatement()) {
            
            String[] flats = {"A-103", "A-104", "B-203", "B-204", "C-302", "C-303", "C-304"};
            for (String f : flats) {
                try {
                    stmt.executeUpdate("INSERT INTO flat_registry (flat_number, is_claimed) VALUES ('" + f + "', false)");
                    System.out.println("Inserted: " + f);
                } catch (Exception e) {
                    // Try to update if insert fails (maybe no unique constraint, or maybe there is)
                    System.out.println("Duplicate/Error on " + f + ": " + e.getMessage());
                }
            }
        } catch (Exception ex) {
            ex.printStackTrace();
        }
    }
}
