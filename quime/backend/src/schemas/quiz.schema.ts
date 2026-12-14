import { z } from 'zod';


export const createQuizSchema = z.object({

    lesson: z
        .string('lesson must be a string')
        .min(50, 'lesson must be at least 50 characters')
        .max(8000, 'lesson cannot exceed 8000 characters')
        .trim(),

    count: z
        .number('count must be a number')
        .int()
        .min(1, 'at least 1 question')
        .max(10, 'at most 10 questions')
        .optional(),

    difficulty: z
        .enum(['easy', 'medium', 'hard'], 'difficulty must be easy, medium or hard')
        .optional()

})


export type CreateQuizInput = z.infer<typeof createQuizSchema>;