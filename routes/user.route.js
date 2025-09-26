import express from "express";
import { create } from "../services/user.service.js";

const router = express.Router();

router.get("/", async (req, res) => {
  res.json({ message: "hola desde router user" });
});

router.post("/", async (req, res) => {
  console.log(req.body);
  res.status(201).json(await create(req.body));
});

export default router;

/* usuarios ( id SERIAL, email VARCHAR(50) NOT NULL, password
VARCHAR(60) NOT NULL, rol VARCHAR(25), lenguage VARCHAR(20) );
 */
