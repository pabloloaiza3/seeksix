import express from "express";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const router = express.Router();
const prisma = new PrismaClient();

// =========================
// OBTENER TODOS LOS USUARIOS
// =========================
router.get("/users", async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      orderBy: { id: "asc" },
    });
    res.json(users);
  } catch (error) {
    console.error("Error al obtener usuarios:", error);
    res.status(500).json({ error: "Error al obtener usuarios" });
  }
});

// =========================
// CREAR NUEVO ADMIN
// =========================
router.post("/admins", async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const admin = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: "ADMIN",
        avatar: `https://picsum.photos/seed/${name}/200`,
      },
    });
    res.json(admin);
  } catch (error) {
    console.error("Error al crear admin:", error);
    res.status(500).json({ error: "Error al crear administrador" });
  }
});

// =========================
// EDITAR USUARIO O ADMIN
// =========================
router.put("/users/:id", async (req, res) => {
  const { id } = req.params;
  const { name, email, role } = req.body;
  try {
    const updated = await prisma.user.update({
      where: { id: parseInt(id) },
      data: { name, email, role },
    });
    res.json(updated);
  } catch (error) {
    console.error("Error al actualizar usuario:", error);
    res.status(500).json({ error: "Error al actualizar usuario" });
  }
});

// =========================
// ELIMINAR USUARIO O ADMIN
// =========================
router.delete("/users/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.user.delete({
      where: { id: parseInt(id) },
    });
    res.json({ success: true });
  } catch (error) {
    console.error("Error al eliminar usuario:", error);
    res.status(500).json({ error: "Error al eliminar usuario" });
  }
});

export default router;
