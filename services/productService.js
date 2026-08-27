const pool = require("../config/db");

exports.getProducts = async (search, category) => {
  let query = "SELECT * FROM products";
  let params = [];

  if (search) {
    query += " WHERE name LIKE ?";
    params.push(`%${search}%`);
  } else if (category) {
    query += " WHERE category_id = ?";
    params.push(category);
  }

  const [rows] = await pool.query(query, params);
  return rows;
};

exports.getProductById = async (id) => {
  const [rows] = await pool.query("SELECT * FROM products WHERE id = ?", [id]);
  return rows[0];
};

exports.createProduct = async (data) => {
  const { name, description, price, stock, category_id, image_url } = data;
  const [result] = await pool.query(
    "INSERT INTO products (name, description, price, stock, category_id, image_url) VALUES (?, ?, ?, ?, ?, ?)",
    [name, description, price, stock, category_id, image_url]
  );
  return { id: result.insertId, ...data };
};

exports.updateProduct = async (id, data) => {
  const { name, description, price, stock, category_id, image_url } = data;
  await pool.query(
    "UPDATE products SET name=?, description=?, price=?, stock=?, category_id=?, image_url=? WHERE id=?",
    [name, description, price, stock, category_id, image_url, id]
  );
  return { id, ...data };
};

exports.deleteProduct = async (id) => {
  await pool.query("DELETE FROM products WHERE id=?", [id]);
};
