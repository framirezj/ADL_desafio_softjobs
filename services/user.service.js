import {
  create as createUserModel,
  verificarCredenciales,
  findUser as findUserModel,
} from "../models/user.model.js";
import jwt from "jsonwebtoken";

export async function findUser(email) {
  const user = await findUserModel(email);

  if (!user) {
    throw {
      code: 404,
      message: "Usuario no encontrado"
    };
  }
  return user;
}

export async function login({ email, password }) {
  const user = await verificarCredenciales({ email, password });

  if (!user) {
    throw {
      code: 401,
      message: "Credenciales inválidas"
    };
  }

  const token = jwt.sign({ email: user.email }, "super_secret");

  return token;
}

export async function create(body) {
  const user = await createUserModel(body);
  const { password, ...userSafe } = user;
  return userSafe;
}
