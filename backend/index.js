// backend/index.js
import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import superAdminRoutes from "./routes/superadmin.js"; // ✅ Rutas extra del super admin

const prisma = new PrismaClient();
const app = express();

app.use(cors());
app.use(express.json());

// ===================================================
// RUTA DE REGISTRO
// ===================================================
app.post("/api/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Verificar si ya existe el correo
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return res.status(400).json({ error: "El correo ya está registrado." });
    }

    // Encriptar contraseña
    const hashed = await bcrypt.hash(password, 10);

    // Crear usuario por defecto activo
    const newUser = await prisma.user.create({
      data: {
        name,
        email,
        password: hashed,
        isActive: true, // ✅ Nuevo campo por defecto
      },
    });

    res.json(newUser);
  } catch (error) {
    console.error("Error en registro:", error);
    res.status(500).json({ error: "Error interno del servidor." });
  }
});

// ===================================================
// RUTA DE LOGIN
// ===================================================
app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });

    if (!user) {
      return res.status(400).json({ error: "Correo o contraseña incorrectos." });
    }

    // ✅ Bloquear acceso si la cuenta está desactivada
    if (!user.isActive) {
      return res
        .status(403)
        .json({ error: "Cuenta desactivada. Contacte al administrador." });
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.status(400).json({ error: "Correo o contraseña incorrectos." });
    }

    res.json(user);
  } catch (error) {
    console.error("Error en login:", error);
    res.status(500).json({ error: "Error interno del servidor." });
  }
});

// ===================================================
// RUTA DE PRUEBA: LISTAR USUARIOS
// ===================================================
app.get("/api/users", async (req, res) => {
  try {
    const users = await prisma.user.findMany();
    res.json(users);
  } catch (error) {
    console.error("Error al obtener usuarios:", error);
    res.status(500).json({ error: "Error al obtener usuarios." });
  }
});

// ===================================================
// ✅ SUPERADMIN: RUTAS CRUD AVANZADAS
// ===================================================
// Importa las rutas de superAdmin (ver abajo)
app.use("/api/superadmin", superAdminRoutes);

// ===================================================
// ✅ NUEVAS RUTAS DIRECTAS (DESACTIVAR / ACTIVAR USUARIOS)
// ===================================================

// Desactivar usuario o administrador
app.put("/api/superadmin/users/:id/deactivate", async (req, res) => {
  try {
    const { id } = req.params;

    const user = await prisma.user.update({
      where: { id: Number(id) },
      data: { isActive: false },
    });

    res.json({
      message: `✅ Usuario "${user.name}" ha sido desactivado.`,
      user,
    });
  } catch (error) {
    console.error("Error al desactivar usuario:", error);
    res.status(500).json({ error: "Error al desactivar usuario." });
  }
});

// Activar usuario o administrador
app.put("/api/superadmin/users/:id/activate", async (req, res) => {
  try {
    const { id } = req.params;

    const user = await prisma.user.update({
      where: { id: Number(id) },
      data: { isActive: true },
    });

    res.json({
      message: `🟢 Usuario "${user.name}" ha sido reactivado.`,
      user,
    });
  } catch (error) {
    console.error("Error al activar usuario:", error);
    res.status(500).json({ error: "Error al activar usuario." });
  }
});

// ===================================================
// INICIAR SERVIDOR
// ===================================================
app.listen(4000, () =>
  console.log("✅ Servidor corriendo en http://localhost:4000")
);
