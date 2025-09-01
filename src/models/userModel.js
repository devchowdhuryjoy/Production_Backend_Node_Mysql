const db = require("../config/db");

exports.findByEmail = async (email) => {
  const [rows] = await db.query("SELECT * FROM users WHERE email = ?", [email]);
  return rows[0];
};

exports.createUser = async (name, email, password, image) => {
  const [result] = await db.query(
    "INSERT INTO users (name, email, password, image) VALUES (?, ?, ?, ?)",
    [name, email, password, image]
  );
  return result.insertId;
};



