const pool = require("../config/db");

exports.createOrder = async (data) => {
  const { customer_name, customer_email, customer_address, items } = data;

  if (!customer_name || !customer_email || !customer_address || !items || items.length === 0) {
    throw new Error("Invalid order data");
  }

  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    // Calculate total
    let total = 0;
    for (const item of items) {
      const [rows] = await connection.query("SELECT price, stock FROM products WHERE id=?", [item.product_id]);
      if (rows.length === 0) throw new Error("Product not found");
      const product = rows[0];
      if (product.stock < item.quantity) throw new Error("Product is out of stock");
      total += product.price * item.quantity;
    }

    // Create order
    const [orderResult] = await connection.query(
      "INSERT INTO orders (customer_name, customer_email, customer_address, total_amount) VALUES (?, ?, ?, ?)",
      [customer_name, customer_email, customer_address, total]
    );
    const orderId = orderResult.insertId;

    // Create order items and reduce stock
    for (const item of items) {
      const [rows] = await connection.query("SELECT price, stock FROM products WHERE id=?", [item.product_id]);
      const product = rows[0];
      await connection.query(
        "INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)",
        [orderId, item.product_id, item.quantity, product.price]
      );
      await connection.query("UPDATE products SET stock = stock - ? WHERE id=?", [item.quantity, item.product_id]);
    }

    await connection.commit();
    connection.release();

    return { orderId, total };
  } catch (err) {
    await connection.rollback();
    connection.release();
    throw err;
  }
};

exports.getOrders = async () => {
  const [rows] = await pool.query("SELECT * FROM orders");
  return rows;
};

exports.updateOrderStatus = async (id, status) => {
  await pool.query("UPDATE orders SET status=? WHERE id=?", [status, id]);
  return { id, status };
};
