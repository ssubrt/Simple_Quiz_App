"use client"

import { Card } from "@/components/ui/card"

interface QuestionNavigatorProps {
  questions: any[]
  currentQuestionIndex: number
  userAnswers: (string | null)[]
  onSelectQuestion: (index: number) => void
}

export function QuestionNavigator({
  questions,
  currentQuestionIndex,
  userAnswers,
  onSelectQuestion,
}: QuestionNavigatorProps) {
  return (
    <Card className="p-4 shadow-lg border-0 sticky top-4">
      <h3 className="font-bold text-gray-900 mb-4">Questions Overview</h3>
      <div className="grid grid-cols-5 gap-2">
        {questions.map((_, index) => {
          const isAnswered = userAnswers[index] !== null
          const isCurrent = index === currentQuestionIndex

          return (
            <button
              key={index}
              onClick={() => onSelectQuestion(index)}
              className={`aspect-square rounded-lg font-semibold text-sm transition-all duration-200 ${
                isCurrent
                  ? "bg-gradient-to-br from-blue-600 to-purple-600 text-white scale-110"
                  : isAnswered
                    ? "bg-green-100 text-green-700 hover:bg-green-200"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
              title={`Question ${index + 1}`}
            >
              {index + 1}
            </button>
          )
        })}
      </div>
      <div className="mt-4 pt-4 border-t border-gray-200 space-y-2">
        <div className="flex items-center gap-2 text-xs">
          <div className="w-3 h-3 rounded bg-gradient-to-br from-blue-600 to-purple-600" />
          <span className="text-gray-600">Current</span>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <div className="w-3 h-3 rounded bg-green-100" />
          <span className="text-gray-600">Answered</span>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <div className="w-3 h-3 rounded bg-gray-200" />
          <span className="text-gray-600">Not visited</span>
        </div>
      </div>
    </Card>
  )
}
