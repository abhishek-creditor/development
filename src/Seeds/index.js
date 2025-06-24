const prisma = require("../config/prismaClient");

// User-related seeds
const { seedUsers } = require('./users.seed');
const { seedUserRoles } = require('./user_roles.seed');

// Course-related seeds
const { seedCourses } = require('./courses.seed');
const { seedCourseAdmins } = require('./course_admins.seed');
const { seedCourseInstructors } = require('./course_instructors.seed');
const { seedCourseReviews } = require('./course_reviews.seed');

// Catalog-related
const { seedCatalogs } = require('./catalogs.seed');
const { seedCatalogCourses } = require('./catalog_courses.seed');
const { seedUserCatalogAccess } = require('./user_catalog_access.seed');
const { seedUserCourseAccess } = require('./user_course_access.seed');

// Module / Unit / Lesson
const { seedModules } = require('./modules.seed');
const { seedUnits } = require('./units.seed');
const { seedLessons } = require('./lessons.seed');
const { seedLessonResources } = require('./lesson_resource.seed');
const { seedUserModuleProgress } = require('./user_module_progress.seed');
const { seedUserLessonProgress } = require('./user_lesson_progress.seed');

// Assignments
const { seedAssignments } = require('./assignments.seed');
const { seedAssignmentSubmissions } = require('./assignmentSubmission.seed');

// Quizzes
const { seedQuizzes } = require('./quizzes.seed');
const { seedQuizQuestions } = require('./quiz_questions.seed');
const { seedQuestionOptions } = require('./question_options.seed');
const { seedUserQuizAttempts } = require('./user_quiz_attempts.seed');
const { seedQuizQuestionResponses } = require('./quiz_question_responses.seed');

// Orders
const { seedOrders } = require('./orders.seed');
const { seedOrderItems } = require('./order_items.seed');

// Conversations / Chat
const { seedConversations } = require('./conversations.seed');
const { seedChatMessages } = require('./chat_messages.seed');

// Logs / Notifications / Contact
const { seedLogs } = require('./logs.seed');
const { seedNotifications } = require('./notifications.seed');
const { seedContactUs } = require('./contactus.seed');

// Chatbot
const { seedChatbotSections } = require('./chatbot_sections.seed');
const { seedChatbotQuestions } = require('./chatbot_questions.seed');

// Groups
const { seedGroups } = require('./groups.seed');
const { seedGroupMembers } = require('./group_member.seed');
const { seedGroupPosts } = require('./group_post.seed');
const { seedComments } = require('./comment.seed');
const { seedLikes } = require('./like.seed');
const { seedGroupMessages } = require('./group_message.seed');






async function main() {
  
  await seedUsers();
  await seedUserRoles();

  await seedCatalogs();

  await seedCourses();
  await seedCourseAdmins();
  await seedCourseInstructors();
  await seedCourseReviews();

  
  await seedCatalogCourses();
  await seedUserCatalogAccess();
  await seedUserCourseAccess();

  await seedModules();
  await seedUnits();
  await seedLessons();
  await seedLessonResources();
  await seedUserModuleProgress();
  await seedUserLessonProgress();

  await seedAssignments();
  // await seedAssignmentSubmissions(); // mig

  await seedQuizzes();
  await seedQuizQuestions();
  await seedQuestionOptions();
  await seedUserQuizAttempts();
  await seedQuizQuestionResponses();

  await seedOrders();
  await seedOrderItems();

  await seedConversations();
  await seedChatMessages();

  await seedLogs();
  // await seedNotifications(); //mig
  await seedContactUs();

  await seedChatbotSections();
  await seedChatbotQuestions();

  await seedGroups();
  await seedGroupMembers();
  await seedGroupPosts();
  await seedComments();
  await seedLikes();
  await seedGroupMessages();
}

main()
  .then(() => {
    console.log('All seed data inserted');
  })
  .catch((err) => {
    console.error('Seeding failed:', err);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
