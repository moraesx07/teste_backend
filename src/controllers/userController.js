import {
  findAll,
  create,
  remove,
  update,
  updateRole,
} from "../models/userModel.js";
import { z } from "zod";

const userSchema = z.object({
  username: z.string().min(1, "Nome de usuário é obrigatório"),
  email: z.string().email("E-mail inválido"),
  password: z.string().optional(),
  role: z.enum(["parcial", "user"]).optional(),
  photo: z.string().optional(),
});

const roleSchema = z.object({
  role: z.enum(["parcial", "user"]).optional(),
});

export const getUsers = async (req, res) => {
  try {
    const users = await findAll();
    res.status(200).json({ success: true, data: users });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Erro interno no servidor", error: error.message });
  }
};

export const createUser = async (req, res) => {
  try {
    const userData = userSchema.parse(req.body);
    const result = await create(userData);
    res.status(201).json({ success: true, message: "Usuário criado com sucesso", userId: result.lastInsertRowid });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ success: false, message: "Erro de validação", details: error.errors });
    }
    console.error(error);
    res.status(500).json({ success: false, message: "Erro interno no servidor", error: error.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await remove(id);
    if (result.changes === 0) {
      return res.status(404).json({ success: false, message: "Usuário não encontrado" });
    }
    res.status(200).json({ success: true, message: "Usuário deletado com sucesso" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Erro interno no servidor", error: error.message });
  }
};

export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const userData = userSchema.parse(req.body);
    const result = await update(id, userData);
    if (result.changes === 0) {
      return res.status(404).json({ success: false, message: "Usuário não encontrado" });
    }
    res.status(200).json({ success: true, message: "Usuário atualizado com sucesso" });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ success: false, message: "Erro de validação", details: error.errors });
    }
    console.error(error);
    res.status(500).json({ success: false, message: "Erro interno no servidor", error: error.message });
  }
};

export const updateUserRole = async (req, res) => {
  try {
    const { id } = req.params;
    const { role } = roleSchema.parse(req.body);
    const result = await updateRole(id, role);
    if (result.changes === 0) {
      return res.status(404).json({ success: false, message: "Usuário não encontrado" });
    }
    res.status(200).json({ success: true, message: "Permissão do usuário atualizada com sucesso" });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ success: false, message: "Erro de validação", details: error.errors });
    }
    console.error(error);
    res.status(500).json({ success: false, message: "Erro interno no servidor", error: error.message });
  }
};

export { userSchema, roleSchema };
