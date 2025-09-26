import { create as save } from "../models/user.model.js";

export async function create(body) {
  const user = await save(body);
  const { password, lenguage, ...userSafe } = user;
  return userSafe;
}
