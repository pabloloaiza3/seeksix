import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const users = [
    { name: "SuperAdmin Test", email: "super@test.com", password: "123456", role: "SUPERADMIN" },
    { name: "Admin Test", email: "admin@test.com", password: "123456", role: "ADMIN" },
    { name: "Host Test", email: "host@test.com", password: "123456", role: "HOST" },
    { name: "Pablo Test", email: "pablo@test.com", password: "123456", role: "USER" },
    { name: "Usuario Test", email: "user@test.com", password: "123456", role: "USER" },
  ];

  for (const u of users) {
    const hashed = await bcrypt.hash(u.password, 10);
    await prisma.user.upsert({
      where: { email: u.email },
      update: {},
      create: {
        name: u.name,
        email: u.email,
        password: hashed,
        role: u.role,
        isActive: true,
      },
    });
  }

  console.log("✅ Usuarios creados o actualizados correctamente.");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
