# ShopLite – E-Commerce and Inventory Management System

## 📌 Project Description
ShopLite is a beginner-friendly full-stack e-commerce web application built for students preparing for internships or campus placements.  
It demonstrates **frontend development, backend development, REST APIs, CRUD operations, MySQL relational database, and transaction-based order processing**.

---

## 🚀 Features
- Browse, search, and filter products
- View product details
- Add to cart, update quantities, remove items
- Checkout with customer information
- Order confirmation with ID and total
- Admin dashboard:
  - Manage products (add, edit, delete, update stock)
  - View and update orders with statuses

---

## 🛠️ Technology Stack
- **Frontend:** HTML5, CSS3, Vanilla JavaScript  
- **Backend:** Node.js, Express.js  
- **Database:** MySQL  
- **Communication:** REST APIs, fetch(), async/await  
- **Tools:** VS Code, MySQL Workbench, npm, Git/GitHub  

---

## 📂 Project Architecture
shoplite/
│
├── package.json
├── server.js
├── database.sql
├── README.md
├── .gitignore
│
├── config/
│   └── db.js
│
├── routes/
│   ├── productRoutes.js
│   ├── categoryRoutes.js
│   └── orderRoutes.js
│
├── controllers/
│   ├── productController.js
│   ├── categoryController.js
│   └── orderController.js
│
├── services/
│   ├── productService.js
│   ├── categoryService.js
│   └── orderService.js
│
└── public/
├── index.html
├── admin.html
├── style.css
├── app.js
└── admin.js


---

## 🗄️ Database Schema
- **categories** → id, name  
- **products** → id, name, description, price, stock, category_id, image_url, created_at  
- **orders** → id, customer_name, customer_email, customer_address, total_amount, status, created_at  
- **order_items** → id, order_id, product_id, quantity, price  

Relationships:
- One category → many products  
- One order → many order_items  
- One product → many order_items  

---

## 🔗 API Endpoints
### Products
- `GET /api/products` → all products  
- `GET /api/products/:id` → single product  
- `POST /api/products` → create product  
- `PUT /api/products/:id` → update product  
- `DELETE /api/products/:id` → delete product  

### Categories
- `GET /api/categories` → all categories  
- `POST /api/categories` → create category  

### Orders
- `POST /api/orders` → create order with transaction  
- `GET /api/orders` → view all orders  
- `PUT /api/orders/:id/status` → update order status  

---

## ⚙️ Installation Instructions (Windows)
1. Extract project ZIP.  
2. Open folder in VS Code.  
3. Open MySQL Workbench → run `database.sql`.  
4. Edit `config/db.js` → replace `YOUR_PASSWORD` with your MySQL root password.  
5. In VS Code terminal:  
   ```bash
   npm install
   npm start
