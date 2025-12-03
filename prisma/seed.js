const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  const u = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      name: 'Admin',
      password: 'changeme'
    }
  })
  console.log('Seeded user', u.email)
}

main()
  .catch(e => { console.error(e); process.exit(1) })
  .finally(async () => { await prisma.$disconnect() })
