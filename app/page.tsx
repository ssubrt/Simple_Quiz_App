"use client"

import { useSelector } from "react-redux"
import type { RootState } from "@/lib/store"
import { WelcomePage } from "@/components/welcome-page"
import { QuizPage } from "@/components/quiz-page"
import { ResultsPage } from "@/components/results-page"

export default function Home() {
  const { quizStarted, quizCompleted, loading, error } = useSelector((state: RootState) => state.quiz)

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 mb-4 animate-spin">
            <div className="w-12 h-12 rounded-full border-4 border-white border-t-transparent"></div>
          </div>
          <p className="text-gray-600 font-medium">Loading your quiz...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full text-center">
          <div className="text-5xl mb-4">⚠️</div>
          <p className="text-gray-900 font-bold text-lg mb-2">Oops! Something went wrong</p>
          <p className="text-gray-600">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  if (quizCompleted) {
    return <ResultsPage />
  }

  if (quizStarted) {
    return <QuizPage />
  }

  return <WelcomePage />
}
