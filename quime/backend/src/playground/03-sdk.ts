import { generateText } from 'ai';
import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { config } from '../config/index.ts';


const google = createGoogleGenerativeAI({ apiKey: config.aiApiKey });


const { text, usage } = await generateText({
    model: google(config.aiModel),
    system: 'You are a teacher. Answer in Tunisian Derja, in two short sentences.',
    prompt: 'What is a variable in programming?',
    temperature: 0.2
})

console.log(text);
console.log('tokens : ', usage);

