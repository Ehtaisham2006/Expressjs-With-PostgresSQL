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
    // 1. Check & create users table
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
        CREATE TABLE users (
          id SERIAL PRIMARY KEY,
          name VARCHAR(100) NOT NULL,
          email VARCHAR(100) UNIQUE NOT NULL,
          password TEXT NOT NULL,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
      `);
      console.log("Users table created successfully");
    }

    // 2. Check & create products table
    const productsCheck = await client.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables
        WHERE table_schema = 'public'
        AND table_name = 'products'
      );
    `);

    if (productsCheck.rows[0].exists) {
      console.log("Products table already exists");
    } else {
      await client.query(`
        CREATE TABLE products (
          id SERIAL PRIMARY KEY,
          user_id INT REFERENCES users(id) ON DELETE CASCADE,
          product_number VARCHAR(50) UNIQUE NOT NULL,
          name VARCHAR(150) NOT NULL,
          description TEXT,
          price NUMERIC(10, 2) NOT NULL,
          material VARCHAR(100),
          leather_type VARCHAR(100),
          jacket_style VARCHAR(100),
          color VARCHAR(50),
          sizes TEXT[] DEFAULT '{}',
          gender VARCHAR(20),
          image_url TEXT[] DEFAULT '{}',
          stock_quantity INT DEFAULT 0,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
      `);
      console.log("Products table created successfully");
    }
  } catch (error) {
    console.error("Database initialization failed:", error.message);
    throw error;
  } finally {
    client.release();
  }
};

export default pool;