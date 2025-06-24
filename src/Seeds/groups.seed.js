const prisma = require("../config/prismaClient");


async function seedGroups() {
  try {
    await prisma.groups.createMany({
      data: [
        {
          id: 'group-1',
          name: 'Web Dev Enthusiasts',
          created_by: 'zubair',
          description: 'A group for all web development lovers.',
        },
        {
          id: 'group-2',
          name: 'AI Researchers',
          created_by: 'zubair',
          description: 'Discuss trends and research in AI.',
        },
      ],
      skipDuplicates: true,
    });

    console.log('Groups seeded');
  } catch (err) {
    console.error('Error seeding groups:', err);
  }
}

// seedGroups().then(async ()=>{
//   await prisma.$disconnect();
// })

module.exports = { seedGroups };
