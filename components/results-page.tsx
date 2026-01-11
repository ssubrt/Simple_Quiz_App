"use client"

import { useSelector, useDispatch } from "react-redux"
import type { RootState, AppDispatch } from "@/lib/store"
import { resetQuiz } from "@/lib/slices/quizSlice"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export function ResultsPage() {
  const dispatch = useDispatch<AppDispatch>()
  const { questions, userAnswers, email } = useSelector((state: RootState) => state.quiz)

  const correctAnswers = userAnswers.filter((answer, index) => answer === questions[index]?.correct_answer).length

  const score = Math.round((correctAnswers / questions.length) * 100)
  const attempted = userAnswers.filter((a) => a !== null).length

  const handleRetakeQuiz = () => {
    dispatch(resetQuiz())
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Score Card */}
        <div className="mb-8">
          <Card className="p-8 shadow-xl border-0 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500">
            <div className="text-center text-white">
              <h1 className="text-4xl font-bold mb-4">Quiz Complete!</h1>
              <p className="text-lg mb-8 text-blue-100">Great job, {email}!</p>

              {/* Score Display */}
              <div className="flex justify-around items-center mb-8 flex-wrap gap-6">
                <div className="text-center">
                  <div className="text-6xl font-bold mb-2">{score}%</div>
                  <p className="text-blue-100">Score</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold mb-2">
                    {correctAnswers}/{questions.length}
                  </div>
                  <p className="text-blue-100">Correct</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold mb-2">
                    {attempted}/{questions.length}
                  </div>
                  <p className="text-blue-100">Attempted</p>
                </div>
              </div>

              {/* Performance Message */}
              <div className="inline-block px-6 py-3 bg-white bg-opacity-20 rounded-lg backdrop-blur">
                <p className="text-lg font-semibold">
                  {score >= 80 ? "🎉 Excellent performance!" : score >= 60 ? "👏 Good effort!" : "💪 Keep practicing!"}
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Results Details */}
        <div className="space-y-4 mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Review Your Answers</h2>

          {questions.map((question, index) => {
            const userAnswer = userAnswers[index]
            const isCorrect = userAnswer === question.correct_answer
            const wasAttempted = userAnswer !== null

            return (
              <Card
                key={index}
                className={`p-6 border-l-4 shadow-md transition-all duration-200 hover:shadow-lg ${
                  isCorrect
                    ? "border-l-green-500 bg-green-50"
                    : wasAttempted
                      ? "border-l-red-500 bg-red-50"
                      : "border-l-gray-300 bg-gray-50"
                }`}
              >
                <div className="mb-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-gray-900 text-lg">{question.question}</h3>
                    <span
                      className={`text-sm px-3 py-1 rounded-full font-medium ${
                        isCorrect
                          ? "bg-green-200 text-green-700"
                          : wasAttempted
                            ? "bg-red-200 text-red-700"
                            : "bg-gray-200 text-gray-700"
                      }`}
                    >
                      {isCorrect ? "✓ Correct" : wasAttempted ? "✗ Incorrect" : "Not answered"}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{question.category}</p>
                </div>

                <div className="space-y-3">
                  {wasAttempted && (
                    <div className="p-3 bg-white rounded border border-red-200">
                      <p className="text-sm font-medium text-gray-700 mb-1">Your Answer:</p>
                      <p className="text-gray-900">{userAnswer}</p>
                    </div>
                  )}

                  <div className="p-3 bg-white rounded border border-green-200">
                    <p className="text-sm font-medium text-gray-700 mb-1">Correct Answer:</p>
                    <p className="text-gray-900">{question.correct_answer}</p>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 justify-center">
          <Button
            onClick={handleRetakeQuiz}
            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105"
          >
            Retake Quiz
          </Button>
          <Button variant="outline" onClick={() => (window.location.href = "/")} className="px-8 py-3">
            Home
          </Button>
        </div>
      </div>
    </div>
  )
}
