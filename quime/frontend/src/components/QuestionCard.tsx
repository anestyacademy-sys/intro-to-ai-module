import type { DeepPartial } from "ai";
import type { AiQuestion } from "../schemas/ai-quiz.schema";


interface Props {
    index: number;
    question: DeepPartial<AiQuestion> | undefined;
    chosen: number | undefined;
    locked : boolean;
    onChoose: ( choiceIndex : number ) => void;
}

function QuestionCard({ index, question, chosen, locked, onChoose }: Props){

    const answered = chosen !== undefined;

     // the color of a choice once the student has answered
    const choiceStyle = (choiceIndex: number) =>{
        if (!answered) return "border-white/12 hover:border-violet";
        if (choiceIndex === question?.answerIndex) return "border-green-500 bg-green-500/10";
        if (choiceIndex === chosen) return "border-red-500 bg-red-500/10";
        return "border-white/12 opacity-50";
    }

    return (
        <div className="rounded-2xl bg-surface p-6">

            <p className="mb-4 font-semibold">
                <span className="text-violet-soft">{index + 1}.</span> {question?.question}
            </p>

            <div className="flex flex-col gap-2">
                {question?.choices?.map((choice, choiceIndex)=>(
                    <button 
                        key={choiceIndex} 
                        onClick={()=>onChoose(choiceIndex)} 
                        disabled={ locked || answered }
                        className={ ` rounded-xl border px-4 py-3 text-left text-[15px] transition-colors enabled:cursor-pointer ${choiceStyle(choiceIndex)} `  }    
                    > 
                        { choice }
                    </button>
                ))}
            </div>

            {answered && (
                <p className="mt-4 text-sm leading-relaxed text-cream/70">
                    {chosen === question?.answerIndex ? "✓ Correct. " : "✗ Wrong. "}
                    {question?.explanation}
                </p>
            )}

        </div>
    );
}


export default QuestionCard;