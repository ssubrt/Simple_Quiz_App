import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

export interface Question {
  question: string
  correct_answer: string
  incorrect_answers: string[]
  all_answers?: string[]
  category?: string
  difficulty?: string
  type?: string
}

export interface QuizState {
  questions: Question[]
  currentQuestionIndex: number
  userAnswers: (string | null)[]
  email: string
  quizStarted: boolean
  quizCompleted: boolean
  timeRemaining: number
  visitedQuestions: number[]
  loading: boolean
  error: string | null
}

const initialState: QuizState = {
  questions: [],
  currentQuestionIndex: 0,
  userAnswers: [],
  email: "",
  quizStarted: false,
  quizCompleted: false,
  timeRemaining: 30 * 60, 
  visitedQuestions: [],
  loading: false,
  error: null,
}

export const quizSlice = createSlice({
  name: "quiz",
  initialState,
  reducers: {
    setQuestions: (state, action: PayloadAction<Question[]>) => {
      state.questions = action.payload.map((q) => ({
        ...q,
        all_answers: [...q.incorrect_answers, q.correct_answer].sort(() => Math.random() - 0.5),
      }))
      state.userAnswers = new Array(action.payload.length).fill(null)
    },
    setEmail: (state, action: PayloadAction<string>) => {
      state.email = action.payload
    },
    startQuiz: (state) => {
      state.quizStarted = true
      if (!state.visitedQuestions.includes(0)) {
        state.visitedQuestions.push(0)
      }
    },
    completeQuiz: (state) => {
      state.quizCompleted = true
      state.quizStarted = false
    },
    setCurrentQuestion: (state, action: PayloadAction<number>) => {
      state.currentQuestionIndex = action.payload
      if (!state.visitedQuestions.includes(action.payload)) {
        state.visitedQuestions.push(action.payload)
      }
    },
    answerQuestion: (state, action: PayloadAction<{ index: number; answer: string }>) => {
      state.userAnswers[action.payload.index] = action.payload.answer
    },
    decrementTime: (state) => {
      if (state.timeRemaining > 0) {
        state.timeRemaining -= 1
      }
    },
    resetQuiz: (state) => {
      return initialState
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload
    },
  },
})

export const {
  setQuestions,
  setEmail,
  startQuiz,
  completeQuiz,
  setCurrentQuestion,
  answerQuestion,
  decrementTime,
  resetQuiz,
  setLoading,
  setError,
} = quizSlice.actions

export default quizSlice.reducer
