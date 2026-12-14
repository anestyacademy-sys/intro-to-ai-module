import { generateText } from 'ai';
import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { config } from '../config/index.ts';


const google = createGoogleGenerativeAI({ apiKey: config.aiApiKey });


const { text } = await generateText({
    model: google(config.aiModel),
    temperature: 0.2,
    system: 'Write 2 multiple-choice questions about the lesson. Answer in JSON with this shape: { "questions": [ { "question": string, "choices": string[], "answer": number } ] }',
    prompt: 'In JavaScript, let declares a variable that can change, and const declares a variable that cannot be reassigned. var is the old way: it is function-scoped and should be avoided in modern code.'
});


console.log(text);

const data = JSON.parse(text);
console.log(data.questions[0].question);