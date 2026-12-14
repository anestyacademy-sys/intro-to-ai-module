import dotenv from 'dotenv';
dotenv.config();


const required = (name: string): string => {
    const value = process.env[name];
    if (!value) {
        throw new Error(`${name} is missing in .env`);
    }
    return value;
}


export const config = {

    port: parseInt( process.env.PORT || '4000' ),
    nodeEnv: process.env.NODE_ENV || 'development',
    mongodb_url: process.env.MONGODB_URL || 'mongodb://localhost:27017/quizme',

    aiApiKey: required('AI_API_KEY'),
    aiModel: process.env.AI_MODEL || 'gemini-3.1-flash',
    aiBaseUrl: process.env.AI_BASE_URL || 'https://generativelanguage.googleapis.com/v1beta/openai'

}