import type { Request, Response } from 'express';

import { generateQuizText, streamQuiz, QuizCountError } from '../services/ai.service.ts';
import { sendSuccess, sendBadRequest, sendCreated, sendNotFound } from '../utils/response.ts';
import type { CreateQuizInput } from '../schemas/quiz.schema.ts';
import { config } from '../config/index.ts';
import { Quiz } from '../models/quiz.models.ts';
import { APICallError, RetryError } from 'ai';


// POST /api/quiz  -> a quiz (plain text for now) about the lesson
export const createQuiz = async ( req: Request, res: Response )=>{

    try {

        const { lesson, count, difficulty } = req.body as CreateQuizInput;

        const result = await generateQuizText(lesson, {  count: count ?? 5 , difficulty : difficulty ?? 'medium' });

        if(result.quiz.questions.length === 0){
            return sendBadRequest(res, 'this text is not a lesson')
        }

        
        const quiz = new Quiz({
            title: result.quiz.title,
            lesson,
            difficulty: difficulty,
            questions: result.quiz.questions,
            aiModel: config.aiModel,
            inputTokens: result.usage.inputTokens ?? 0,
            outputTokens: result.usage.outputTokens ?? 0
        });

        await quiz.save();

        sendCreated(res, quiz, 'quiz generated');

    } catch (error) {
        console.error('quiz generation failed', error);

        const cause = RetryError.isInstance(error) ? error.lastError : error;

        if(APICallError.isInstance(cause) && (cause.statusCode === 429 || cause.statusCode === 503  ) ){
            return sendBadRequest(res, 'the AI is busy , try again in a minute');
        }

        sendBadRequest(res, 'could not generate the quiz');

    }

}

// POST /api/quiz/stream  -> the quiz JSON, sent piece by piece while the AI writes it
export const createQuizStream = async (req: Request, res: Response)=>{


    const { lesson, count, difficulty } = req.body as CreateQuizInput;

    const options = {
        count: count ?? 5,
        difficulty: difficulty ?? 'medium'
    }

    const result = streamQuiz(lesson, options);

    res.setHeader('Content-Type', 'text/plain; charset=utf-8');

    for await (const text of result.textStream){
        res.write(text);
    }

    res.end();

    try {

        const quiz = await result.output;
        const usage = await result.usage;

        if(quiz.questions.length !== options.count) return;

        const savedQuiz = new Quiz({
            title: quiz.title,
            lesson,
            difficulty: options.difficulty,
            questions: quiz.questions,
            aiModel: config.aiModel,
            inputTokens: usage.inputTokens ?? 0,
            outputTokens: usage.outputTokens ?? 0
        })

        await savedQuiz.save();

        
    } catch (error) {
        console.log('stramed quiz not saved' , error);
        
    }



}


// GET /api/quiz/list  -> the saved quizzes, newest first (without the questions)
export const listQuizzes = async ( req: Request, res: Response )=>{

    try {

        const list = await Quiz
            .find()
            .select('title difficulty questions createdAt')
            .sort({ createdAt: -1 });

        const summary = list.map((quiz) => ({
            _id: quiz._id,
            title: quiz.title,
            difficulty: quiz.difficulty,
            questionCount: quiz.questions.length,
            createdAt: quiz.createdAt
        }));

        sendSuccess(res, summary, 'list of quizzes');

    } catch (error) {
        sendBadRequest(res, 'error in list', error);
    }

}


// GET /api/quiz/:id  -> one quiz, with its questions
export const getQuiz = async ( req: Request, res: Response )=>{

    try {

        const { id } = req.params;

        const quiz = await Quiz.findById(id);

        if(!quiz){
            return sendNotFound(res, 'quiz not found');
        }

        sendSuccess(res, quiz, 'quiz detail');

    } catch (error) {
        sendBadRequest(res, 'error in detail', error);
    }

}