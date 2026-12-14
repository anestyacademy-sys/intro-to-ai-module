import { parsePartialJson } from 'ai';


// what the browser receives, piece by piece, while the AI writes a quiz
const pieces = [
    '{"title": "JavaScript var',
    'iables", "questions": [{"question": "Which keyword',
    ' declares a variable that cannot be reassigned?", "choices": ["let", "co',
    'nst", "var", "function"], "answerIndex": 1'
];


let received = '';

for (const piece of pieces) {

    received += piece;

    // JSON.parse needs the whole JSON
    try {
        JSON.parse(received);
    } catch {
        console.log('JSON.parse        ✗ not valid JSON yet');
    }

    // parsePartialJson closes what is open and gives what it can
    const { value } = await parsePartialJson(received);
    console.log('parsePartialJson ', JSON.stringify(value), '\n');
}
