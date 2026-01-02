'use server';

import { prisma } from '@/lib/prisma';
import { QuestionDifficulty, QuestionType } from '@prisma/client';
import { revalidatePath } from 'next/cache';
// simple slugify utility
function defaultSlugify(text: string) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-') // Replace spaces with -
    .replace(/[^\w\-]+/g, '') // Remove all non-word chars
    .replace(/\-\-+/g, '-') // Replace multiple - with single -
    .replace(/^-+/, '') // Trim - from start of text
    .replace(/-+$/, ''); // Trim - from end of text
}

const generateSlug = (title: string) => {
  return defaultSlugify(title);
};

interface CreateQuestionData {
  title: string;
  question: string;
  correctAnswer: string;
  difficulty: QuestionDifficulty;
  questionType: QuestionType;
  isPremiumQuestion: boolean;
  hint?: string | null;
  codeSnippet?: string | null;
  afterQuestionInfo?: string | null;
}

export async function createQuestion(data: CreateQuestionData) {
  try {
    // Basic validation
    if (!data.title || !data.question || !data.correctAnswer) {
      return { success: false, error: 'Missing required fields' };
    }

    let slug = generateSlug(data.title);

    // ensure slug is unique
    let count = 0;
    while (true) {
      const existing = await prisma.questions.findUnique({
        where: { slug: count === 0 ? slug : `${slug}-${count}` },
      });
      if (!existing) {
        if (count > 0) slug = `${slug}-${count}`;
        break;
      }
      count++;
    }

    const question = await prisma.questions.create({
      data: {
        ...data,
        slug,
        questionDate: new Date().toISOString().split('T')[0], 
      },
    });

    revalidatePath('/admin/questions');
    revalidatePath('/admin/questions/list');

    return { success: true, question };
  } catch (error) {
    console.error('Error creating question:', error);
    return { success: false, error: 'Failed to create question' };
  }
}
