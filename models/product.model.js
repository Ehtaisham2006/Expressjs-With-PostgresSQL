import pool from "../config/db.js";
export const createProduct = async ({
  user_id,
  product_number,
  name,
  description,
  price,
  material,
  leather_type,
  jacket_style,
  color,
  sizes,
  gender,
  image_url,
  stock_quantity
}) => {
  return pool.query(
    `INSERT INTO products (
       user_id,
       product_number,
       name,
       description,
       price,
       material,
       leather_type,
       jacket_style,
       color,
       sizes,
       gender,
       image_url,
       stock_quantity
     )
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
     RETURNING *`,
    [
      user_id,
      product_number,
      name,
      description,
      price,
      material,
      leather_type,
      jacket_style,
      color,
      sizes,
      gender,
      image_url,
      stock_quantity
    ]
  );
};

export const getAllProducts = async () => {
  return pool.query("SELECT * FROM products ORDER BY created_at DESC");
};

export const getProductById = async (id) => {
  return pool.query("SELECT * FROM products WHERE id = $1", [id]);
};