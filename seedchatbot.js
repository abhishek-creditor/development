// const { PrismaClient } = require('@prisma/client');
// const prisma = new PrismaClient();
const prisma = require("./src/config/prismaClient");
const redisClient = require("./src/config/Redis");

async function main() {
 const dummyQuestions = [
  // Membership-related
  {
    question: "What are the different membership plans available?",
    response: "We offer Basic, Pro, and Enterprise plans to suit various needs.",
    section_id: "07317862-2b50-46f8-af6d-4cc1fe2872d9",
  },
  {
    question: "What’s included in the Basic membership?",
    response: "Basic membership includes access to selected courses and limited support.",
    section_id: "07317862-2b50-46f8-af6d-4cc1fe2872d9",
  },
  {
    question: "How do I upgrade from Basic to Pro or Enterprise?",
    response: "Go to your account settings and choose 'Upgrade Plan'.",
    section_id: "07317862-2b50-46f8-af6d-4cc1fe2872d9",
  },
  {
    question: "Is there a free trial available before subscribing?",
    response: "Yes, we offer a 7-day free trial for new users.",
    section_id: "07317862-2b50-46f8-af6d-4cc1fe2872d9",
  },
  {
    question: "Can I cancel my membership anytime?",
    response: "Yes, you can cancel your membership from your account dashboard.",
    section_id: "07317862-2b50-46f8-af6d-4cc1fe2872d9",
  },

  // Navigation & LMS Usage
  {
    question: "How do I access my enrolled courses?",
    response: "Log in and go to 'My Courses' from the dashboard.",
    section_id: "07317862-2b50-46f8-af6d-4cc1fe2872d9",
  },
  {
    question: "Where can I view my progress or course completion status?",
    response: "Progress can be tracked within each course under the progress tab.",
    section_id: "07317862-2b50-46f8-af6d-4cc1fe2872d9",
  },
  {
    question: "How do I join live sessions or webinars?",
    response: "Live sessions are listed in your dashboard with a 'Join' button.",
    section_id: "07317862-2b50-46f8-af6d-4cc1fe2872d9",
  },
  {
    question: "Where do I find my certificates after course completion?",
    response: "Certificates are available in your 'Achievements' section once you complete a course.",
    section_id: "07317862-2b50-46f8-af6d-4cc1fe2872d9",
  },
  {
    question: "How can I reset my LMS password or update my profile?",
    response: "Go to Account Settings to update profile info or reset your password.",
    section_id: "07317862-2b50-46f8-af6d-4cc1fe2872d9",
  },

  // Payment & EMI
  {
    question: "What payment methods are accepted?",
    response: "We accept credit/debit cards, net banking, UPI, and wallets.",
    section_id: "07317862-2b50-46f8-af6d-4cc1fe2872d9",
  },
  {
    question: "Do you offer EMI or installment payment options?",
    response: "Yes, EMI is available for select plans and payment methods.",
    section_id: "07317862-2b50-46f8-af6d-4cc1fe2872d9",
  },
  {
    question: "Is there a refund policy if I cancel my plan early?",
    response: "Yes, we offer a 14-day refund policy on select plans.",
    section_id: "07317862-2b50-46f8-af6d-4cc1fe2872d9",
  },
  {
    question: "Can I pay annually instead of monthly?",
    response: "Yes, we offer both monthly and annual payment options.",
    section_id: "07317862-2b50-46f8-af6d-4cc1fe2872d9",
  },

  // Course Types & Formats
  {
    question: "Are the courses live or self-paced?",
    response: "We offer both live sessions and self-paced video modules.",
    section_id: "07317862-2b50-46f8-af6d-4cc1fe2872d9",
  },
  {
    question: "How long do I have access to the course content?",
    response: "Course access duration depends on your membership plan.",
    section_id: "07317862-2b50-46f8-af6d-4cc1fe2872d9",
  },
  {
    question: "Do I need to complete the course within a deadline?",
    response: "Self-paced courses have flexible timelines, while live courses follow schedules.",
    section_id: "07317862-2b50-46f8-af6d-4cc1fe2872d9",
  },
  {
    question: "Can I download the course videos or materials?",
    response: "Some materials are downloadable, while videos are streamed online.",
    section_id: "07317862-2b50-46f8-af6d-4cc1fe2872d9",
  },

  // General & Support
  {
    question: "Is there any community or discussion forum I can join?",
    response: "Yes, we have a member-only community forum accessible via your dashboard.",
    section_id: "07317862-2b50-46f8-af6d-4cc1fe2872d9",
  },
  {
    question: "How can I contact support if I face a technical issue?",
    response: "Use the support chat or email us at support@example.com for assistance.",
    section_id: "07317862-2b50-46f8-af6d-4cc1fe2872d9",
  }
];

  for (const q of dummyQuestions) {
    await prisma.chatbot_questions.create({
      data: q
    });
  }

  console.log('Dummy chatbot questions inserted.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => {
    prisma.$disconnect();
  });
