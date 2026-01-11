"use client"

import { useEffect } from "react"
import { useSelector, useDispatch } from "react-redux"
import type { RootState, AppDispatch } from "@/lib/store"
import { setCurrentQuestion, answerQuestion, decrementTime, completeQuiz } from "@/lib/slices/quizSlice"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Timer } from "./timer"
import { QuestionNavigator } from "./question-navigator"

export function QuizPage() {
  const dispatch = useDispatch<AppDispatch>()
  const { questions, currentQuestionIndex, userAnswers, timeRemaining, quizCompleted } = useSelector(
    (state: RootState) => state.quiz,
  )

  useEffect(() => {
    const interval = setInterval(() => {
      dispatch(decrementTime())
    }, 1000)

    return () => clearInterval(interval)
  }, [dispatch])

  useEffect(() => {
    if (timeRemaining === 0 && !quizCompleted) {
      dispatch(completeQuiz())
    }
  }, [timeRemaining, quizCompleted, dispatch])

  if (quizCompleted) {
    return null
  }

  if (!questions.length) {
    return <div>Loading...</div>
  }

  const currentQuestion = questions[currentQuestionIndex]
  const currentAnswer = userAnswers[currentQuestionIndex]
  const isAnswered = currentAnswer !== null

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header with Timer */}
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Quiz Master</h1>
          <Timer timeRemaining={timeRemaining} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Question Navigator Sidebar */}
          <div className="lg:col-span-1">
            <QuestionNavigator
              questions={questions}
              currentQuestionIndex={currentQuestionIndex}
              userAnswers={userAnswers}
              onSelectQuestion={(index) => dispatch(setCurrentQuestion(index))}
            />
          </div>

          {/* Main Quiz Content */}
          <div className="lg:col-span-3">
            <Card className="p-8 shadow-xl border-0">
              {/* Progress */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">
                    Question {currentQuestionIndex + 1} of {questions.length}
                  </span>
                  <span className="text-xs px-3 py-1 bg-purple-100 text-purple-700 rounded-full font-medium">
                    {currentQuestion.difficulty}
                  </span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300"
                    style={{
                      width: `${((currentQuestionIndex + 1) / questions.length) * 100}%`,
                    }}
                  />
                </div>
              </div>

              {/* Question */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-2 leading-tight">{currentQuestion.question}</h2>
                <p className="text-sm text-gray-500">{currentQuestion.category}</p>
              </div>

              {/* Answer Options */}
              <div className="space-y-3 mb-8">
                {currentQuestion.all_answers?.map((answer, index) => (
                  <button
                    key={index}
                    onClick={() => dispatch(answerQuestion({ index: currentQuestionIndex, answer }))}
                    className={`w-full p-4 text-left rounded-lg border-2 transition-all duration-200 ${
                      currentAnswer === answer
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200 bg-white hover:border-gray-300"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          currentAnswer === answer ? "border-blue-500 bg-blue-500" : "border-gray-300"
                        }`}
                      >
                        {currentAnswer === answer && (
                          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        )}
                      </div>
                      <span className="text-gray-900 font-medium">{answer}</span>
                    </div>
                  </button>
                ))}
              </div>

              {/* Navigation Buttons */}
              <div className="flex gap-3 justify-between">
                <Button
                  onClick={() => dispatch(setCurrentQuestion(currentQuestionIndex - 1))}
                  disabled={currentQuestionIndex === 0}
                  variant="outline"
                  className="flex-1"
                >
                  ← Previous
                </Button>

                {currentQuestionIndex === questions.length - 1 ? (
                  <Button
                    onClick={() => dispatch(completeQuiz())}
                    disabled={!isAnswered}
                    className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white"
                  >
                    Submit Quiz
                  </Button>
                ) : (
                  <Button
                    onClick={() => dispatch(setCurrentQuestion(currentQuestionIndex + 1))}
                    className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                  >
                    Next →
                  </Button>
                )}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
