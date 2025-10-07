import jwt from "jsonwebtoken";
import { z } from "zod";
import { findUserByEmailAndPassword } from "../models/userModel.js";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1)
});

export async function login(req, res) {
  try {
    const { email, password } = loginSchema.parse(req.body);
    const user = await findUserByEmailAndPassword(email, password);
    if (!user) {
      return res.status(401).json({ message: "Credenciais inválidas" });
    }
    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, process.env.JWT_SECRET, { expiresIn: "2h" });
    res.json({ token });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ message: "Erro de validação", details: err.errors });
    }
    res.status(500).json({ message: "Erro interno no servidor" });
  }
}
