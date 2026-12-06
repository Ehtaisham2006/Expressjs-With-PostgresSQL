import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
});

export const initializeDatabase = async () => {
  const client = await pool.connect();

  try {
    const usersCheck = await client.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables
        WHERE table_schema = 'public'
        AND table_name = 'users'
      );
    `);

    if (usersCheck.rows[0].exists) {
      console.log("Users table already exists");
    } else {
      await client.query(`
        CREATE TABLE users(
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        password TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )   
        `);
      console.log(" Users table created successfully");
    }
  } catch (error) {
    console.error("Database initialization failed:", error.message);
    throw error;
  } finally {
    client.release();
  }
};

export default pool;