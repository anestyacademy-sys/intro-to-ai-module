import { generateText, Output, streamText } from 'ai';
import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { config } from '../config/index.ts';
import { buildQuizSystemPrompt, wrapLesson, QUIZ_EXAMPLE } from '../prompt/quiz.prompt.ts';
import type { QuizOptions } from '../prompt/quiz.prompt.ts';
import { aiQuizSchema } from '../schemas/ai-quiz.schema.ts';

const google = createGoogleGenerativeAI({ apiKey: config.aiApiKey });

const MAX_ATTEMPTS = 2;

export class QuizCountError extends Error {}

export const generateQuizText = async ( lesson: string, options: QuizOptions ) =>{


    for(let attempt= 1; attempt <= MAX_ATTEMPTS ; attempt++){

        const { output, usage } = await generateText({
            model: google(config.aiModel),
            temperature: 0.2,
            system: buildQuizSystemPrompt(options),
            messages: [
                { role: 'user', content: wrapLesson(QUIZ_EXAMPLE.lesson) },
                { role: 'assistant', content: JSON.stringify( QUIZ_EXAMPLE.quiz ) },

                { role: 'user' , content : wrapLesson(lesson) }
            ],
            output: Output.object({ schema: aiQuizSchema })
        });

        const found = output.questions.length;

        if(found === 0 ||  found === options.count ){
            return { quiz: output, usage }
        }

        console.warn(`attempt ${attempt}: ${found} questions instead of ${options.count}`);

    }
    throw new QuizCountError(` the AI did not return${options.count} questions ` );

}


export const streamQuiz = (lesson: string, options: QuizOptions)=>{

    return streamText({
        model: google(config.aiModel),
        temperature: 0.2,
        system: buildQuizSystemPrompt(options),
        messages: [
            { role: 'user', content: wrapLesson(QUIZ_EXAMPLE.lesson) },
            { role: 'assistant', content: JSON.stringify( QUIZ_EXAMPLE.quiz ) },

            { role: 'user' , content : wrapLesson(lesson) }
        ],
        output: Output.object({ schema: aiQuizSchema })
    })

}



