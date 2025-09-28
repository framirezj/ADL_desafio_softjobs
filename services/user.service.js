import {
  create as createUserModel,
  verificarCredenciales,
  findUser as findUserModel,
} from "../models/user.model.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

export async function findUser(email) {
  const user = await findUserModel(email);

  if (!user) {
    throw {
      code: 404,
      message: "Usuario no encontrado",
    };
  }
  return user;
}

export async function login({ email, password }) {
  const user = await verificarCredenciales({ email, password });

  if (!user) {
    throw {
      code: 401,
      message: "Credenciales inválidas",
    };
  }

  const token = jwt.sign({ email: user.email }, "super_secret");

  return token;
}

export async function create(body) {
  const { password, ...rest } = body;

  if (!body.password || !body.email) {
    throw {
      code: 400, //bad request
      message: "Email y Password no pueden estar vacíos.",
    };
  }

  const passwordHashed = await bcrypt.hash(password, 10);

  const user = {
    ...rest,
    password: passwordHashed,
  };

  const userDb = await createUserModel(user);
  const { password: passwordDb, ...userSafe } = userDb;
  return userSafe;
}
