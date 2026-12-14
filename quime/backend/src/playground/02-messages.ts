import { config } from '../config/index.ts';


type Message = { role: 'system' | 'user' | 'assistant'; content: string };


const ask = async ( messages: Message[], temperature: number = 1 ): Promise<string> =>{

    const response = await fetch(`${config.aiBaseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${config.aiApiKey}`
        },
        body: JSON.stringify({ model: config.aiModel, messages, temperature })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(`AI error ${response.status}: ${JSON.stringify(data)}`);
    }

    return data.choices[0].message.content;
}

// Request 1: the model has no memory
const first = await ask([
    { role: 'user', content: 'Give me one name for a coffee shop , only the name' }
], 1.5);
console.log('1 →', first);

