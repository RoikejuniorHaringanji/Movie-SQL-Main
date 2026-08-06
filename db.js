const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "movies_db",
  password: "Roike23",
  port: 5432,
});

module.exports = pool;