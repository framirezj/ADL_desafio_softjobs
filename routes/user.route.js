import express from "express";
import { create, findUser, login } from "../services/user.service.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = express.Router();

/* RUTAS */

/* ruta protegida */
router.get("/usuarios", authMiddleware, async (req, res) => {
  try {
    const user = await findUser(req.user.email);
    res.status(200).json([user]);
  } catch (error) {
    res.status(error.code || 500).json({ error: error.message });
  }
});

/* autenticación */
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const token = await login({ email, password });
    res.status(200).json({token: token});
  } catch (error) {
    res.status(error.code || 500).json({ error: error.message });
  }
});

/* registro de usuarios */
router.post("/usuarios", async (req, res) => {
  try {
  res.status(201).json(await create(req.body));
  } catch (error) {
    res.status(error.code || 500).json({ error: error.message });
  }
  
});

export default router;
