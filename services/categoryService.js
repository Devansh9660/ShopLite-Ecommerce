const pool = require("../config/db");

exports.getCategories = async () => {
  const [rows] = await pool.query("SELECT * FROM categories");
  return rows;
};

exports.createCategory = async (data) => {
  const { name } = data;
  const [result] = await pool.query("INSERT INTO categories (name) VALUES (?)", [name]);
  return { id: result.insertId, name };
};
