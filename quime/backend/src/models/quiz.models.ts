import mongoose, { Schema, Document } from "mongoose";

import type { Difficulty } from "../prompt/quiz.prompt.ts";
import type { AiQuestion } from "../schemas/ai-quiz.schema.ts";


export interface IQuiz extends Document {
    title: string;
    lesson: string;
    difficulty: Difficulty;
    questions: AiQuestion[];
    aiModel: string;
    inputTokens: number;
    outputTokens: number;
    createdAt: Date;
    updatedAt: Date;
}


const questionSchema = new Schema<AiQuestion>(
    {
        question: { type: String, required: true },
        choices: { type: [String], required: true },
        answerIndex: { type: Number, required: true, min: 0, max: 3 },
        explanation: { type: String, required: true }
    },
    { _id: false }
)


const quizSchema = new Schema<IQuiz>({

        title: {
            type: String,
            required: [ true, 'quiz title is required' ]
        },
        lesson: {
            type: String,
            required: [ true, 'lesson is required' ]
        },
        difficulty: {
            type: String,
            enum: ['easy', 'medium', 'hard'],
            default: 'medium'
        },
        questions: {
            type: [questionSchema],
            required: true
        },
        aiModel: {
            type: String,
            required: true
        },
        inputTokens: {
            type: Number,
            default: 0
        },
        outputTokens: {
            type: Number,
            default: 0
        }

    },
    {
        timestamps: true
    }

)


export const Quiz = mongoose.model<IQuiz>('Quiz', quizSchema);