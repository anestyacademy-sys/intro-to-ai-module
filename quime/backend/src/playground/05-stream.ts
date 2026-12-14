import { generateText, streamText } from 'ai';
import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { config } from '../config/index.ts';


const google = createGoogleGenerativeAI({ apiKey: config.aiApiKey });

const prompt = 'Write a short lesson for beginners about let, const and var in JavaScript, about 400 words, with small code examples.';


// ---------- 1. generateText: we wait for the whole answer ----------

// let start = Date.now();

// const { text } = await generateText({ model: google(config.aiModel), prompt });

// console.log(text);
// console.log(`\n[generateText] nothing for ${Date.now() - start} ms, then everything at once\n`);


// ---------- 2. streamText: we get the answer piece by piece ----------

let start = Date.now();
let firstPieceAt = 0;

const result = streamText({ model: google(config.aiModel), prompt });

for await ( const piece of result.textStream ){
    if(!firstPieceAt) firstPieceAt = Date.now() - start;
    process.stdout.write(piece);
}


console.log(`\n\n[streamText] first piece after ${firstPieceAt} ms, last one after ${Date.now() - start} ms`);

