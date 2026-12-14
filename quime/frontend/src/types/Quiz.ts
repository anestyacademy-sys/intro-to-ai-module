export type Difficulty = 'easy' | 'medium' | 'hard';

// what we send to POST /api/quiz/stream
export interface QuizRequest {
    lesson: string;
    count: number;
    difficulty: Difficulty;
}