CREATE DATABASE IF NOT EXISTS shoplite;
USE shoplite;

-- Categories
CREATE TABLE categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE
);

-- Products
CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  stock INT NOT NULL,
  category_id INT,
  image_url VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
);

-- Orders
CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  customer_name VARCHAR(255) NOT NULL,
  customer_email VARCHAR(255) NOT NULL,
  customer_address TEXT NOT NULL,
  total_amount DECIMAL(10,2) NOT NULL,
  status VARCHAR(50) DEFAULT 'PLACED',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Order Items
CREATE TABLE order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT,
  product_id INT,
  quantity INT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Sample Categories
INSERT INTO categories (name) VALUES ('Electronics'), ('Books'), ('Accessories'), ('Stationery');

-- Sample Products
INSERT INTO products (name, description, price, stock, category_id, image_url)
VALUES
('Wireless Headphones', 'Bluetooth headphones with noise cancellation', 2999, 10, 1, 'https://via.placeholder.com/150'),
('Mechanical Keyboard', 'RGB backlit mechanical keyboard', 4999, 15, 1, 'https://via.placeholder.com/150'),
('Laptop Stand', 'Adjustable aluminum laptop stand', 1999, 20, 3, 'https://via.placeholder.com/150'),
('USB-C Hub', 'Multiport USB-C hub with HDMI', 2499, 12, 3, 'https://via.placeholder.com/150'),
('Clean Code', 'Book by Robert C. Martin', 599, 30, 2, 'https://via.placeholder.com/150'),
('Atomic Habits', 'Book by James Clear', 499, 25, 2, 'https://via.placeholder.com/150'),
('Notebook', '200-page ruled notebook', 99, 50, 4, 'https://via.placeholder.com/150'),
('Wireless Mouse', 'Ergonomic wireless mouse', 799, 18, 1, 'https://via.placeholder.com/150');
