import { z } from 'zod';


// What the AI must return. One schema = the format for the model + the type for our code.

export const aiQuestionSchema = z
    .object({

        question: z
            .string()
            .min(5)
            .describe('The question, in the language of the lesson'),

        choices: z
            .array(z.string().min(1))
            .length(4)
            .describe('Exactly 4 possible answers, in the language of the lesson'),

        answerIndex: z
            .number()
            .int()
            .min(0)
            .max(3)
            .describe('The position of the correct answer in choices: 0, 1, 2 or 3'),

        explanation: z
            .string()
            .min(5)
            .describe('One sentence, based on the lesson, that explains why the answer is correct')

    })
    // a rule JSON cannot express: the 4 choices are all different
    .refine(
        (question) => new Set(question.choices).size === 4,
        'the 4 choices must be different'
    );


export const aiQuizSchema = z.object({

    title: z
        .string()
        .describe('A short title for the quiz, in the language of the lesson'),

    questions: z
        .array(aiQuestionSchema)
        .max(10)
        .describe('The questions. Empty if the text is not a lesson.')

});


export type AiQuestion = z.infer<typeof aiQuestionSchema>;
export type AiQuiz = z.infer<typeof aiQuizSchema>;