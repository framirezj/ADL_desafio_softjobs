import pool from "../config/db.js";

const table = "usuarios";

export const findAll = async () => {
  const res = await pool.query(`SELECT * FROM ${table} ORDER BY id`);
  return res.rows;
};

export const create = async (user) => {
  const { email, password, rol, lenguage } = user;

  const query = `INSERT INTO ${table} (email, password, rol, lenguage) VALUES ($1,$2,$3,$4) RETURNING *`;
  const values = [email, password, rol, lenguage];

  const { rows } = await pool.query(query, values);

  return rows[0];
};

/* usuarios ( id SERIAL, email VARCHAR(50) NOT NULL, password
VARCHAR(60) NOT NULL, rol VARCHAR(25), lenguage VARCHAR(20) );
 */
