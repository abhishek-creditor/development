const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const createQuiz = async (quizData) => {
  try {
    const newQuiz = await prisma.quizzes.create({
      data: {
        module_id: quizData.module_id,
        title: quizData.title,
        type: quizData.type,
        maxAttempts: quizData.maxAttempts ?? null,
        time_estimate: quizData.time_estimate ?? null,
        actions: quizData.actions ?? {},
        max_score: quizData.max_score ?? 100,
        min_score: quizData.min_score ?? 30
      }
    });
    return newQuiz;
  } catch (error) {
    console.error('Error creating quiz:', error);
    throw error;
  }
};


const getAllQuizzes = async () => {
  return await prisma.quizzes.findMany({
    include: {
      module: true,         
      questions: true       
    }
  });
};


const getQuizById = async (quizId) => {
  return await prisma.quizzes.findUnique({
    where: { id: quizId },
    include: {
      module: true,
      questions: true,
    },
  });
};


const updateQuizById = async (quizId, data) => {
  return await prisma.quizzes.update({
    where: { id: quizId },
    data,
  });
};


const addQuestionToQuiz = async (quizId, questionData) => {
  return await prisma.$transaction(async (tx) => {
    const quizExists = await tx.quizzes.findUnique({ where: { id: quizId } });
    if (!quizExists) {
      throw new Error('Quiz not found with the given ID.');
    }
    const createdQuestion = await tx.quiz_questions.create({
      data: {
        quiz_id: quizId,
        question: questionData.text,
        correct_answer: questionData.correctAnswer,
        question_type: questionData.question_type || 'MCQ',
      },
    });
    if (
      !Array.isArray(questionData.question_options) ||
      questionData.question_options.length === 0
    ) {
      throw new Error('question_options array is required and cannot be empty.');
    }
    const allOptionsValid = questionData.question_options.every(
      (opt) => typeof opt.text === 'string' && opt.text.trim() !== ''
    );
    if (!allOptionsValid) {
      throw new Error('All question_options must have non-empty text.');
    }
    const formattedOptions = questionData.question_options.map((opt) => ({
      questionId: createdQuestion.id,
      text: opt.text.trim(),
      isCorrect: opt.isCorrect ?? false,
      matchWith: opt.matchWith || null,
    }));
    await tx.question_options.createMany({ data: formattedOptions });
    return createdQuestion;
  });
};


const deleteQuiz = async (quizId) => {
  try {
    return await prisma.$transaction(async (tx) => {
      await tx.quiz_question_responses.deleteMany({
        where: {
          question: {
            quiz_id: quizId,
          },
        },
      });
      await tx.question_options.deleteMany({
        where: {
          question: {
            quiz_id: quizId,
          },
        },
      });
      await tx.quiz_questions.deleteMany({
        where: {
          quiz_id: quizId,
        },
      });
      await tx.user_quiz_attempts.deleteMany({
        where: {
          quiz_id: quizId,
        },
      });
      const deletedQuiz = await tx.quizzes.delete({
        where: {
          id: quizId,
        },
      });
      return deletedQuiz;
    });
  } catch (error) {
    console.error('Error deleting quiz:', error);
    throw error;
  }
};


const bulkUploadQuestions = async (quizId, questions) => {
  try {
    return await prisma.$transaction(async (tx) => {
      const createdQuestions = [];
      for (const q of questions) {
        const createdQuestion = await tx.quiz_questions.create({
          data: {
            quiz_id: quizId,
            question: q.text,
            correct_answer: q.correctAnswer || '',
            question_type: q.question_type || 'MCQ',
          },
        });

        if (Array.isArray(q.question_options) && q.question_options.length > 0) {
          const optionData = q.question_options.map((opt) => ({
            questionId: createdQuestion.id,
            text: opt.text,
            isCorrect: opt.isCorrect ?? false,
            matchWith: opt.matchWith || null,
          }));

          await tx.question_options.createMany({ data: optionData });
        }
        createdQuestions.push(createdQuestion);
      }
      return createdQuestions;
    });
  } catch (error) {
    console.error('Error adding questions in bulk:', error);
    throw error;
  }
};


const updateQuestionWithOptions = async (quizId, questionId, {question, correct_answer, question_type, question_options }) => {
  return await prisma.$transaction(async (tx) => {
    const existing = await tx.quiz_questions.findUnique({
      where: { id: questionId },
    });

    if (!existing || existing.quiz_id !== quizId) {
      throw new Error('Question not found in specified quiz');
    }
    const updatedQuestion = await tx.quiz_questions.update({
      where: { id: questionId },
      data: {
        question,
        correct_answer,
        question_type,
      },
    });
    await tx.question_options.deleteMany({
      where: { questionId },
    });
    const formattedOptions = question_options.map((opt) => ({
      questionId,
      text: opt.text,
      isCorrect: opt.isCorrect ?? false,
      matchWith: opt.matchWith || null,
    }));
    await tx.question_options.createMany({
      data: formattedOptions,
    });
    return updatedQuestion;
  });
};


const bulkUpdateQuestions = async (quizId, questions) => {
  return await prisma.$transaction(async (tx) => {
    const updatedQuestions = [];
    for (const q of questions) {
      if (!q.id) {
        console.warn('Skipping question without ID');
        continue;
      }
      const existing = await tx.quiz_questions.findUnique({
        where: { id: q.id },
      });

      if (!existing || existing.quiz_id !== quizId) {
        console.warn(`Skipping: question not found or not in quiz ${quizId}`);
        continue;
      }
      const updated = await tx.quiz_questions.update({
        where: { id: q.id },
        data: {
          question: q.text,
          correct_answer: q.correctAnswer,
          question_type: q.question_type,
        },
      });

      if (Array.isArray(q.question_options)) {
        await tx.question_options.deleteMany({
          where: { questionId: q.id },
        });
        const formattedOptions = q.question_options.map((opt) => ({
          questionId: q.id,
          text: opt.text,
          isCorrect: opt.isCorrect ?? false,
          matchWith: opt.matchWith || null,
        }));
        await tx.question_options.createMany({
          data: formattedOptions,
        });
      }
      updatedQuestions.push(updated);
    }
    return updatedQuestions;
  });
};


const deleteQuestionById = async (quizId, questionId) => {
  return await prisma.$transaction(async (tx) => {
    const question = await tx.quiz_questions.findUnique({
      where: { id: questionId },
    });
    if (!question || question.quiz_id !== quizId) {
      throw new Error('Question not found in this quiz');
    }
    await tx.quiz_question_responses.deleteMany({
      where: { questionId },
    });
    await tx.question_options.deleteMany({
      where: { questionId },
    });
    const deleted = await tx.quiz_questions.delete({
      where: { id: questionId },
    });
    return deleted;
  });
};


const getAllQuestionsByQuizId = async (quizId) => {
  return await prisma.quiz_questions.findMany({
    where: {
      quiz_id: quizId,
    },
    include: {
      question_options: true, 
    },
    orderBy: {
      created_at: 'asc',
    },
  });
};


const getAllAttemptsByQuizId = async (quizId) => {
  const attempts = await prisma.user_quiz_attempts.findMany({
    where: { quiz_id: quizId },
    include: {
      user: {
        select: {
          id: true,
          first_name: true,
          last_name: true,
          email: true,
        },
      },
      quiz_question_responses: {
        include: {
          question: {
            select: {
              id: true,
              question: true,
              question_type: true,
            },
          },
        },
      },
    },
    orderBy: {
      attempt_date: 'desc',
    },
  });

  return attempts.map(attempt => {
    let finalStatus = 'NOT_ATTEMPTED';

    if (attempt.status === 'PENDING') {
      finalStatus = 'PENDING';
    } else if (attempt.status === 'COMPLETED') {
      finalStatus = 'COMPLETED';
    }

    return {
      attemptId: attempt.id,
      userId: attempt.user.id,
      name: `${attempt.user.first_name} ${attempt.user.last_name}`,
      email: attempt.user.email,
      score: attempt.score,
      passed: attempt.passed,
      remarks: attempt.remarks,
      status: finalStatus,
      attemptDate: attempt.attempt_date,
      questionResponses: attempt.quiz_question_responses
    };
  });
};


const addOptions = async (questionId, options) => {
  const formattedOptions = options.map(option => ({
    questionId,
    text: option.text,
    matchWith: option.matchWith || null,
    isCorrect: option.isCorrect ?? null,
  }));

  return await prisma.question_options.createMany({
    data: formattedOptions,
    skipDuplicates: true,
  });
};


const updateOption = async (optionId, updateData) => {
  return await prisma.question_options.update({
    where: { id: optionId },
    data: {
      text: updateData.text,
      matchWith: updateData.matchWith,
      isCorrect: updateData.isCorrect,
    },
  });
};


const deleteOption = async (optionId) => {
  try {
    return await prisma.question_options.delete({
      where: { id: optionId },
    });
  } catch (error) {
    return null;
  }
};


const getOverallAnalyticsByQuizId = async (quizId) => {
  const attempts = await prisma.user_quiz_attempts.findMany({
    where: {
      quiz_id: quizId,
      status: 'COMPLETED',
    },
    select: {
      score: true,
      passed: true,
    },
  });

  const totalAttempts = attempts.length;
  const passedCount = attempts.filter(a => a.passed).length;
  const failedCount = totalAttempts - passedCount;
  const totalScore = attempts.reduce((sum, a) => sum + a.score, 0);
  const averageScore = totalAttempts > 0 ? Math.round(totalScore / totalAttempts) : 0;
  const passPercentage = totalAttempts > 0 ? Math.round((passedCount / totalAttempts) * 100) : 0;
  const scores = attempts.map(a => a.score);
  const highestScore = scores.length > 0 ? Math.max(...scores) : 0;
  const lowestScore = scores.length > 0 ? Math.min(...scores) : 0;
  const totalQuestions = await prisma.quiz_questions.count({
    where: { quiz_id: quizId },
  });
  const quiz = await prisma.quizzes.findUnique({
    where: { id: quizId },
    select: {
      title: true,
      max_score: true,
      min_score: true,
      time_estimate: true,
    },
  });

  return {
    quizTitle: quiz?.title || "Untitled Quiz",
    totalAttempts,
    totalQuestions,
    passedCount,
    failedCount,
    averageScore,
    passPercentage,
    highestScore,
    lowestScore,
    maxScore: quiz?.max_score || 100,
    minScore: quiz?.min_score || 30,
    timeEstimate: quiz?.time_estimate || null,
  };
};


const getUserQuizAnalytics = async (quizId, userId) => {
  const latestAttempt = await prisma.user_quiz_attempts.findFirst({
    where: {
      quiz_id: quizId,
      user_id: userId,
    },
    orderBy: {
      attempt_date: 'desc',
    },
    select: {
      id: true,
      score: true,
      passed: true,
      status: true,
      attempt_date: true,
      remarks: true,
    },
  });

  if (!latestAttempt) {
    return {
      message: 'No attempt found for this user',
      status: 'NOT_ATTEMPTED',
    };
  }

  const totalQuestions = await prisma.quiz_questions.count({
    where: { quiz_id: quizId },
  });

  const answeredCount = await prisma.quiz_question_responses.count({
    where: {
      attemptId: latestAttempt.id,
    },
  });

  let status = 'NOT_ATTEMPTED';
  if (answeredCount === totalQuestions) {
    status = 'COMPLETED';
  } else if (answeredCount > 0 && answeredCount < totalQuestions) {
    status = 'PENDING';
  }

  return {
    score: latestAttempt.score,
    passed: latestAttempt.passed,
    status,
    attemptDate: latestAttempt.attempt_date,
    remarks: latestAttempt.remarks || '',
    answeredCount,
    totalQuestions,
  };
};


const getUserQuestionPerformance = async (quizId, userId) => {
  const latestAttempt = await prisma.user_quiz_attempts.findFirst({
    where: {
      quiz_id: quizId,
      user_id: userId,
    },
    orderBy: {
      attempt_date: 'desc'
    },
    select: {
      id: true
    }
  });

  if (!latestAttempt) return [];

  const attemptId = latestAttempt.id;
  const responses = await prisma.quiz_question_responses.findMany({
    where: {
      attemptId: attemptId
    },
    include: {
      question: {
        include: {
          quiz: true
        }
      }
    }
  });

  return responses.map(response => {
    const question = response.question;
    return {
      quizTitle: question.quiz.title,
      questionId: response.questionId,
      questionText: question.question,
      userAnswer: response.selected,
      correctAnswer: question.correct_answer,
      isCorrect: response.isCorrect,
      marksObtained: response.isCorrect ? 1 : 0, 
    };
  });
};


const getQuizSubmissionStatus = async (quizId) => {
  const submissions = await prisma.user_quiz_attempts.findMany({
    where: { quiz_id: quizId },
    select: {
      id: true,
      user_id: true,
      score: true,
      status: true,
      attempt_date: true,
      remarks: true,
      user: {
        select: {
          first_name: true,
          last_name: true,
          email: true
        }
      }
    },
    orderBy: {
      attempt_date: 'desc'
    }
  });
  const submissionList = submissions.map(sub => ({
    attemptId: sub.id,
    userId: sub.user_id,
    userName: `${sub.user.first_name} ${sub.user.last_name}`,
    email: sub.user.email,
    status: sub.status,
    score: sub.score,
    attemptDate: sub.attempt_date,
    remarks: sub.remarks || ''
  }));
  const totalEnrolled = submissions.length;
  const completed = submissions.filter(s => s.status === 'COMPLETED').length;
  const pending = submissions.filter(s => s.status === 'PENDING').length;
  const notAttempted = submissions.filter(s => s.status === 'NOT_ATTEMPTED').length;
  const summary = {
    totalEnrolled,
    completed,
    pending,
    notAttempted
  };
  return { submissions: submissionList, summary };
};


const getQuizScores = async (quizId) => {
  const results = await prisma.user_quiz_attempts.findMany({
    where: {
      quiz_id: quizId,
      status: 'COMPLETED'
    },
    select: {
      user_id: true,
      score: true,
      passed: true,
      attempt_date: true,
      user: {
        select: {
          first_name: true,
          last_name: true,
          email: true
        }
      }
    },
    orderBy: {
      attempt_date: 'desc'
    }
  });
  return results.map(r => ({
    userId: r.user_id,
    userName: `${r.user.first_name} ${r.user.last_name}`,
    email: r.user.email,
    score: r.score,
    passed: r.passed,
    attemptDate: r.attempt_date
  }));
};

                                    // All for users side:


const startOrResumeAttempt = async (userId, quizId) => {
  const quiz = await prisma.quizzes.findUnique({
    where: { id: quizId },
    include: {
      questions: {
        include: { question_options: true }
      }
    }
  });
  if (!quiz) return null;
  let existingAttempt = await prisma.user_quiz_attempts.findFirst({
    where: {
      user_id: userId,
      quiz_id: quizId,
      status: {
        in: ['NOT_ATTEMPTED']
      }
    },
    include: {
      quiz_question_responses: false
    }
  });
  if (existingAttempt) {
    return existingAttempt;
  }
  const newAttempt = await prisma.user_quiz_attempts.create({
    data: {
      user_id: userId,
      quiz_id: quizId,
      score: 0,
      passed: false,
      status: 'PENDING' 
    },
    include: {
      quiz_question_responses: false
    }
  });
  return newAttempt;
};


const submitQuiz = async (userId, quizId) => {
  const attempt = await prisma.user_quiz_attempts.findFirst({
    where: {
      user_id: userId,
      quiz_id: quizId,
      status: 'PENDING',
    },
    include: {
      quiz_question_responses: true,
      quiz: {
        select: {
          max_score: true,
          min_score: true,
          actions: true, 
        },
      },
    },
  });

  if (!attempt) return null;
  const totalQuestions = attempt.quiz_question_responses.length;
  const correctAnswers = attempt.quiz_question_responses.filter(q => q.isCorrect).length;
  const incorrectAnswers = totalQuestions - correctAnswers;

  const maxScore = attempt.quiz.max_score || 100;
  const minScore = attempt.quiz.min_score || 30;

  const actions = attempt.quiz.actions || {};
  const negativeMarkingEnabled = actions.negativeMarking === true;
  const negativePerWrong = actions.negativePerWrong || 0;
  const perQuestionMark = totalQuestions > 0 ? maxScore / totalQuestions : 0;
  const rawScore = totalQuestions > 0 ? (correctAnswers / totalQuestions) * maxScore : 0;
  const negativeScore = negativeMarkingEnabled ? (incorrectAnswers * negativePerWrong)+(incorrectAnswers*perQuestionMark) : 0;
  const finalScore = Math.max(0, Math.round(rawScore - negativeScore));
  const passed = finalScore >= minScore;

  const updatedAttempt = await prisma.user_quiz_attempts.update({
    where: { id: attempt.id },
    data: {
      score: finalScore,
      passed,
      status: 'COMPLETED',
      remarks: passed ? 'Well done!' : 'Needs improvement',
    },
  });

  return updatedAttempt;
};


const getQuizStatus = async (userId, quizId) => {
  const attempt = await prisma.user_quiz_attempts.findFirst({
    where: {
      user_id: userId,
      quiz_id: quizId,
    },
    orderBy: {
      attempt_date: 'desc', 
    },
    select: {
      status: true, 
    },
  });

  return attempt ? attempt.status : 'NOT_ATTEMPTED';
};


const getQuizAttemptSummary = async (attemptId) => {
  return await prisma.user_quiz_attempts.findUnique({
    where: { id: attemptId },
    include: {
      quiz: {
        select: {
          title: true,
          type: true,
          max_score: true,
          min_score: true,
        },
      },
    },
  });
};


const getRemainingAttempts = async (userId, quizId) => {
  const quiz = await prisma.quizzes.findUnique({
    where: { id: quizId },
    select: {
      maxAttempts: true,
    },
  });
  if (!quiz) return null;
  const attempted = await prisma.user_quiz_attempts.count({
    where: {
      user_id: userId,
      quiz_id: quizId,
    },
  });
  const maxAttempts = quiz.maxAttempts || 1;
  const remaining = Math.max(0, maxAttempts - attempted);
  return {
    maxAttempts,
    attempted,
    remaining,
  };
};


const getAllQuizzesForUser = async (userId) => {
  const quizzes = await prisma.quizzes.findMany({
    include: {
      user_attempts: {
        where: { user_id: userId },
        orderBy: { attempt_date: 'desc' },
        take: 1 
      }
    }
  });
  return quizzes.map(quiz => {
    const attempt = quiz.user_attempts[0];
    return {
      quizId: quiz.id,
      title: quiz.title,
      maxScore: quiz.max_score,
      status: attempt ? attempt.status : 'NOT_ATTEMPTED',
      score: attempt?.score || null,
      attemptDate: attempt?.attempt_date || null,
    };
  });
};


module.exports = {
  createQuiz,
  getAllQuizzes,
  getQuizById,
  updateQuizById,
  addQuestionToQuiz,
  deleteQuiz,
  bulkUploadQuestions,
  updateQuestionWithOptions,
  bulkUpdateQuestions,
  deleteQuestionById,
  getAllQuestionsByQuizId,
  getAllAttemptsByQuizId,
  addOptions,
  updateOption,
  deleteOption,
  getOverallAnalyticsByQuizId,
  getUserQuizAnalytics,
  getUserQuestionPerformance,
  getQuizSubmissionStatus,
  startOrResumeAttempt,
  submitQuiz,
  getQuizStatus,
  getQuizScores,
  getQuizAttemptSummary,
  getRemainingAttempts,
  getAllQuizzesForUser,
};

