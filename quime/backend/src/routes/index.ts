import { Router } from "express";
import { sendSuccess } from "../utils/response.ts";
import quizRoute from './quiz.routes.ts';

const router = Router();


router.get('/health', (req, res)=>{
    sendSuccess(res, { status: 'ok' }, 'QuizMe API is running');
});


router.use('/quiz' , quizRoute);

export default router;