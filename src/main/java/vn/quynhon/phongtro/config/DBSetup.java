package vn.quynhon.phongtro.config;

import java.sql.Connection;
import java.sql.Statement;
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;

public class DBSetup {
    public static void main(String[] args) {
        try {
            // Get connection
            Connection conn = DBConnection.getConnection();
            if (conn == null) {
                System.out.println("Cannot connect to database");
                return;
            }

            // Read and execute schema.sql
            Statement stmt = conn.createStatement();
            BufferedReader reader = new BufferedReader(new FileReader("database/schema.sql"));
            String line;
            StringBuilder sql = new StringBuilder();

            while ((line = reader.readLine()) != null) {
                sql.append(line).append("\n");
                if (line.trim().endsWith(";")) {
                    String sqlCommand = sql.toString().trim();
                    if (!sqlCommand.isEmpty()) {
                        try {
                            stmt.execute(sqlCommand);
                            System.out.println("Executed: " + sqlCommand.substring(0, Math.min(50, sqlCommand.length())) + "...");
                        } catch (Exception e) {
                            System.out.println("Error executing: " + e.getMessage());
                        }
                    }
                    sql = new StringBuilder();
                }
            }

            reader.close();
            stmt.close();
            conn.close();

            System.out.println("Database setup completed");

        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}