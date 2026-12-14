
import { useState } from "react"
import LessonForm from "./components/LessonForm"
import QuizList from "./components/QuizList"
import type { AiQuiz } from "./schemas/ai-quiz.schema"

function App() {

  const [ quiz , setQuiz ] = useState<AiQuiz | null>(null);

  return (
    <div className="min-h-screen bg-ink font-sans text-cream">
      <main className="mx-auto max-w-2xl px-5 py-14">

        <h1 className="text-4xl font-bold tracking-tight">
          Quiz<span className="text-violet">Me</span>
        </h1>
        <p className="mt-2 text-cream/60">Paste a lesson, answer the quiz.</p>

        <LessonForm onQuizReady={setQuiz} />

        <QuizList key={quiz ? 'answering' : 'writing'} quiz={quiz}  />

      </main>
    </div>
  )
}

export default App
