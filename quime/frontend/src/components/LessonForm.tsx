import { useState } from "react";
import type { Difficulty } from "../types/Quiz";
import { useObject } from "@ai-sdk/react";
import { API_URL } from "../services/api";
import { aiQuizSchema, type AiQuiz } from "../schemas/ai-quiz.schema";

const MIN_LENGTH = 50;

interface Props {
    onQuizReady : ( quiz: AiQuiz | null ) => void;
}

function LessonForm({ onQuizReady } : Props){


    const [ lesson, setLesson ] = useState('');
    const [ count, setCount ] = useState(4);
    const [ difficulty, setDifficulty ] = useState<Difficulty>('medium');


    const length = lesson.trim().length;

    const { submit, isLoading } = useObject({
        id: 'quiz',
        api: `${API_URL}/quiz/stream`,
        schema: aiQuizSchema,

        onFinish: ({ object }) =>{
            if(object) onQuizReady(object);
        }
    })


    const handleSubmit = ( e: React.SubmitEvent )=>{
        e.preventDefault();
        onQuizReady(null);
        submit({ lesson, count, difficulty })
    }


    return (
         <form className="mt-8 flex flex-col gap-4" onSubmit={handleSubmit} >

            <textarea
                rows={7}
                placeholder="Paste your lesson here…"
                value={lesson}
                onChange={(e)=>setLesson(e.target.value)}
                className="rounded-2xl border border-white/12 bg-field p-4 text-[15px] leading-relaxed text-cream outline-none focus:border-violet disabled:opacity-60"
            />

            <div className="flex flex-wrap items-center gap-3">

                <select
                    value={count}
                    disabled={isLoading}
                    onChange={(e)=>setCount(Number(e.target.value))}
                    className="rounded-full border border-white/12 bg-field px-4 py-2.5 text-sm"
                >
                    <option value={3}>3 questions</option>
                    <option value={4}>4 questions</option>
                    <option value={5}>5 questions</option>
                    <option value={10}>10 questions</option>
                </select>

                <select
                    value={difficulty}
                    disabled={isLoading}
                    onChange={(e)=>setDifficulty(e.target.value as Difficulty)}
                    className="rounded-full border border-white/12 bg-field px-4 py-2.5 text-sm"
                >
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                </select>

                <button
                    type="submit"
                    disabled={isLoading || length < MIN_LENGTH }
                    className="brand-gradient cursor-pointer rounded-full px-6 py-2.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                    Generate the quiz
                </button>

            </div>
        </form>
    )
}


export default LessonForm;