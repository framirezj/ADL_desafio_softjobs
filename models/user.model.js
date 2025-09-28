import pool from "../config/db.js";

const table = "usuarios";

export const findUser = async (email) => {
  const query = `SELECT * FROM usuarios WHERE email = $1`;
  const values = [email];

  const { rows } = await pool.query(query, values);

  if (rows.length === 0) {
    return null;
  }

  const { password, ...userSafe } = rows[0];

  return userSafe; //{id: 1, email: "test@test.cl, NO PASSWORD"}
};

export const verificarCredenciales = async ({ email, password }) => {
  const query = `SELECT * FROM usuarios WHERE email = $1 AND password = $2`;
  const values = [email, password];

  const { rows } = await pool.query(query, values);

  if (rows.length === 0) {
    return null;
  }

  const { password: passwordDb, ...userSafe } = rows[0];
  return userSafe;
};

export const create = async (user) => {
  const { email, password, rol, lenguage } = user;

  const query = `INSERT INTO ${table} (email, password, rol, lenguage) VALUES ($1,$2,$3,$4) RETURNING *`;
  const values = [email, password, rol, lenguage];

  const { rows } = await pool.query(query, values);

  return rows[0];
};


