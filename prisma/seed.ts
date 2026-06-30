import "dotenv/config"
import prisma from "../src/lib/prisma"
import bcrypt from "bcryptjs"

async function main() {
  
  const school = await prisma.school.upsert({
    where: { domain: "binus.edu" },
    update: {},
    create: { name: "BINUS University", domain: "binus.edu", type: "university" },
  })

  const hashed = await bcrypt.hash("admin123", 10)
  await prisma.user.upsert({
    where: { email: "admin@binus.edu" },
    update: {},
    create: {
      email: "admin@binus.edu",
      name: "Super Admin",
      password: hashed,
      role: "SUPER_ADMIN",
      schoolId: school.id,
    },
  })

  console.log("Seed done: admin@binus.edu / admin123")
}

main().catch(console.error).finally(async () => {
  
  await prisma.$disconnect()
})
