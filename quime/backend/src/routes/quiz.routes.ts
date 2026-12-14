import { Router } from "express";

import { createQuiz, createQuizStream, getQuiz, listQuizzes } from "../controllers/quiz.controllers.ts";
import { validateBody } from "../middleware/validate.middleware.ts";
import { createQuizSchema } from "../schemas/quiz.schema.ts";


const router = Router();


router.post('/', validateBody(createQuizSchema), createQuiz);
router.post('/stream', validateBody(createQuizSchema), createQuizStream);
router.get('/list', listQuizzes);
router.get('/:id', getQuiz )

export default router;

