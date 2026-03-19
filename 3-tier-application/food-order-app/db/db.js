const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "#RDS Endpoint url.",
  user: "#RDS DB username",
  password: "RDS DB password",
  database: "ordersdb"
});

db.connect((err) => {
  if (err) {
    console.log("DB connection failed:", err);
  } else {
    console.log("Connected to DB");
  }
});

module.exports = db;
