const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const fs = require('fs');

async function main() {
  console.log('🤖 Robotje is gestart met het vullen van de database...');

  // 1. We lezen de JSON bestanden uit en pakken direct de lijst eruit (met .users, .hosts, etc.)
  const users = JSON.parse(fs.readFileSync('./src/data/users.json', 'utf-8')).users;
  const hosts = JSON.parse(fs.readFileSync('./src/data/hosts.json', 'utf-8')).hosts;
  const properties = JSON.parse(fs.readFileSync('./src/data/properties.json', 'utf-8')).properties;
  const amenities = JSON.parse(fs.readFileSync('./src/data/amenities.json', 'utf-8')).amenities;
  const bookings = JSON.parse(fs.readFileSync('./src/data/bookings.json', 'utf-8')).bookings;
  const reviews = JSON.parse(fs.readFileSync('./src/data/reviews.json', 'utf-8')).reviews;

  // 2. We gooien de database eerst leeg (volgorde is belangrijk ivm relaties!)
  await prisma.review.deleteMany();
  await prisma.booking.deleteMany();
  await prisma.property.deleteMany();
  await prisma.amenity.deleteMany();
  await prisma.host.deleteMany();
  await prisma.user.deleteMany();

  // 3. We stoppen de data erin
  await prisma.amenity.createMany({ data: amenities });
  await prisma.host.createMany({ data: hosts });
  await prisma.user.createMany({ data: users });
  await prisma.property.createMany({ data: properties });
  await prisma.booking.createMany({ data: bookings });
  await prisma.review.createMany({ data: reviews });

  console.log('✅ Database is succesvol gevuld met nep-data! 🎉');
}

main()
  .catch((e) => {
    console.error('❌ Er ging iets mis:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });