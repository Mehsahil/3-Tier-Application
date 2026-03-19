const express = require("express");
const cors = require("cors");

const db = require("../db/db");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/order", (req, res) => {

  const { name, price, quantity } = req.body;

  const sql =
    "INSERT INTO orders (name, price, quantity) VALUES (?, ?, ?)";

  db.query(sql, [name, price, quantity], (err) => {

    if (err) {
      console.log(err);
      return res.status(500).send("DB Error");
    }

    res.json({
      message: "Thank you for your order!"
    });

  });

});

app.listen(5000, () => {
  console.log("Backend running on port 5000");
});
