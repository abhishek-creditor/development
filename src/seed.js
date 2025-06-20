const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  // Step 1: Create a course
  const course = await prisma.courses.create({
    data: {
      title: 'Full Stack Web Development',
      description: 'Master frontend and backend skills from scratch',
      isHidden: false,
      category: 'Web Development',
      course_status: 'PUBLISHED', 
      estimated_duration: 120,
      courseType: 'SEQUENTIAL', 
      lockModules: 'LOCKED',    
      price: 499.99,
      requireFinalQuiz: true,
    },
  });

  // Step 2: Create 4 modules linked to the course
  const modules = await prisma.modules.createMany({
    data: [
      {
        course_id: course.id,
        title: 'HTML & CSS Fundamentals',
        order: 1,
        description: 'Learn the building blocks of web design',
      },
      {
        course_id: course.id,
        title: 'JavaScript Essentials',
        order: 2,
        description: 'Understand the core language of the web',
      },
      {
        course_id: course.id,
        title: 'Frontend with React',
        order: 3,
        description: 'Build interactive UIs using React.js',
      },
      {
        course_id: course.id,
        title: 'Backend with Node.js',
        order: 4,
        description: 'Create APIs and handle server-side logic using Node.js',
      },
    ],
  });

  console.log(' Course created:', course.title);
  console.log(' 4 Modules created successfully!');
}

main()
  .catch((e) => {
    console.error(' Error seeding data:', e);
    process.exit(1);
  })
  .finally(async () => {
    prisma.$disconnect();
  });
