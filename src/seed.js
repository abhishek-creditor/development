const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  try {
    const courses = await prisma.courses.createMany({
      data: [
        {
          title: "Web Development Fundamentals",
          description: "Learn the basics of web development including HTML, CSS, and JavaScript",
          category: "Web Development",
          estimated_duration: 40,
          price: 49.99,
          courseType: "SEQUENTIAL",
          course_status: "PUBLISHED",
          requireFinalQuiz: true
        },
        {
          title: "Advanced JavaScript",
          description: "Deep dive into modern JavaScript concepts and frameworks",
          category: "Programming",
          estimated_duration: 60,
          price: 79.99,
          courseType: "SEQUENTIAL",
          course_status: "PUBLISHED",
          requireFinalQuiz: true
        },
        {
          title: "Python for Data Science",
          description: "Learn Python and its application in data science",
          category: "Data Science",
          estimated_duration: 50,
          price: 59.99,
          courseType: "SEQUENTIAL",
          course_status: "PUBLISHED",
          requireFinalQuiz: true
        },
        {
          title: "UI/UX Design Principles",
          description: "Master the fundamentals of UI/UX design",
          category: "Design",
          estimated_duration: 30,
          price: 39.99,
          courseType: "SEQUENTIAL",
          course_status: "PUBLISHED",
          requireFinalQuiz: false
        },
        {
          title: "Mobile App Development",
          description: "Build mobile apps for Android and iOS",
          category: "Mobile Development",
          estimated_duration: 70,
          price: 89.99,
          courseType: "SEQUENTIAL",
          course_status: "PUBLISHED",
          requireFinalQuiz: true
        }
      ],
      skipDuplicates: true
    });

   
    const allCourses = await prisma.courses.findMany();

    
    for (const course of allCourses) {
      const createdModules = await prisma.modules.createMany({
        data: [
          {
            title: `Module 1 of ${course.title}`,
            description: `First module of ${course.title}`,
            order: 1,
            estimated_duration: 10,
            module_status: "PUBLISHED",
            course_id: course.id
          },
          {
            title: `Module 2 of ${course.title}`,
            description: `Second module of ${course.title}`,
            order: 2,
            estimated_duration: 10,
            module_status: "PUBLISHED",
            course_id: course.id
          }
        ],
        skipDuplicates: true
      });
    }

    
    const allModules = await prisma.modules.findMany();

    
    for (const module of allModules) {
      const createdUnits = await prisma.units.createMany({
        data: [
          {
            title: `Unit 1 of ${module.title}`,
            description: `First unit of ${module.title}`,
            order: 1,
            module_id: module.id
          },
          {
            title: `Unit 2 of ${module.title}`,
            description: `Second unit of ${module.title}`,
            order: 2,
            module_id: module.id
          }
        ],
        skipDuplicates: true
      });
    }

    
    const allUnits = await prisma.units.findMany();

   
    for (const unit of allUnits) {
      const createdLessons = await prisma.lessons.createMany({
        data: [
          {
            title: `Lesson 1 of ${unit.title}`,
            description: `First lesson of ${unit.title}`,
            order: 1,
            lesson_status: "PUBLISHED",
            unit_id: unit.id
          },
          {
            title: `Lesson 2 of ${unit.title}`,
            description: `Second lesson of ${unit.title}`,
            order: 2,
            lesson_status: "PUBLISHED",
            unit_id: unit.id
          }
        ],
        skipDuplicates: true
      });
    }

    console.log('Seed data created successfully!');
  } catch (error) {
    console.error('Error seeding data:', error);
  } finally {
    await prisma.$disconnect();
  }
}

main();