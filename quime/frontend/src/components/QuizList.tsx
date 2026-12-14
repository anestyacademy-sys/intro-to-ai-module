import { useObject } from "@ai-sdk/react";
import QuestionCard from "./QuestionCard";
import { API_URL } from "../services/api";
import { aiQuizSchema, type AiQuiz } from "../schemas/ai-quiz.schema";
import { useState } from "react";

interface Props {
    quiz: AiQuiz | null
}


function QuizList( { quiz } : Props ){

    const [ answers, setAnswers ] = useState<Record<number, number>>({});


    const { object } = useObject({
        id: 'quiz',
        api: `${API_URL}/quiz/stream`,
        schema: aiQuizSchema
    })


    const handleAnswer = ( questionIndex: number, choiceIndex: number )=>{
        setAnswers( (prev)=>({ ...prev, [questionIndex]: choiceIndex }) )
    }


    if(!object) return null;

    const title= quiz?.title ?? object?.title;
 
    const questions = quiz?.questions ?? object?.questions ?? [];

    const answeredCount = Object.keys(answers).length;
    const score = questions.filter((question, index)=> answers[index] === question?.answerIndex ).length;


    if(!object && !quiz) return null;

    return (
        <section>
             { object.title && <h2 className="mt-10 mb-5 text-2xl font-bold">{title}</h2> }

            <div className="flex flex-col gap-4">
                {questions.map((question, index)=>(
                    <QuestionCard 
                        key={index} 
                        index={index} 
                        question={question}
                        chosen={answers[index]}
                        locked={ quiz === null }
                        onChoose={(choiceIndex)=>handleAnswer(index, choiceIndex)}
                    />
                ))}
            </div>


             {quiz && answeredCount === quiz.questions.length && (
                <div className="mt-8 rounded-2xl bg-surface p-6 text-center">
                    <p className="text-3xl font-bold">{score} / {quiz.questions.length}</p>
                    <p className="mt-1 text-cream/60">
                        {score === quiz.questions.length ? "Perfect!" : "Read the explanations, then try another lesson."}
                    </p>
                </div>
            )}
        </section>
    )

}

export default QuizList;