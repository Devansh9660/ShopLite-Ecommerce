const mysql = require("mysql2/promise");

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "Devansh@9525",
  database: "shoplite"
});

module.exports = pool;
