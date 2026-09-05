const mysql = require("mysql2/promise");

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "Password",
  database: "shoplite"
});

module.exports = pool;
