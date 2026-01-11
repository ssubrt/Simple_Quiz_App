# Quiz Master - Next.js Quiz Application with Redux

A modern, interactive quiz application built with Next.js 16, TypeScript, Redux Toolkit, and TailwindCSS. The application fetches trivia questions from the Open Trivia Database API and provides a timed quiz experience with a beautiful UI.

## 🚀 Features

- **Email Validation**: Users must enter a valid email to start the quiz
- **15 Trivia Questions**: Dynamically fetched from Open Trivia Database
- **30-Minute Timer**: Countdown timer with auto-submit on timeout
- **Question Navigation**: Easy navigation between questions with visual indicators
- **Progress Tracking**: Track visited questions and answered questions
- **Answer Review**: Review and change answers before final submission
- **Results Page**: Detailed results showing score and answer breakdown
- **Responsive Design**: Beautiful gradient UI that works on all devices
- **State Management**: Redux Toolkit for predictable state management
- **Type Safety**: Full TypeScript support throughout the application

## 📁 Project Structure

```
next-js-app-with-redux/
├── app/                          # Next.js 16 App Router
│   ├── layout.tsx               # Root layout with providers
│   ├── page.tsx                 # Main page with conditional rendering
│   ├── providers.tsx            # Redux store provider wrapper
│   ├── globals.css              # Global styles and Tailwind imports
│   └── api/
│       └── quiz/
│           └── route.ts         # API route for fetching quiz questions
│
├── components/                   # React components
│   ├── welcome-page.tsx         # Landing page with email input
│   ├── quiz-page.tsx            # Main quiz interface
│   ├── results-page.tsx         # Results display after completion
│   ├── timer.tsx                # Countdown timer component
│   ├── question-navigator.tsx   # Question grid navigation
│   ├── theme-provider.tsx       # Theme context provider
│   └── ui/                      # Reusable UI components (shadcn/ui)
│       ├── button.tsx
│       ├── input.tsx
│       ├── card.tsx
│       ├── progress.tsx
│       └── ... (other UI components)
│
├── lib/                         # Library code and utilities
│   ├── store.ts                # Redux store configuration
│   ├── utils.ts                # Utility functions (cn, etc.)
│   └── slices/
│       └── quizSlice.ts        # Quiz state management slice
│
├── public/                      # Static assets
├── styles/                      # Additional styles
├── components.json              # shadcn/ui configuration
├── tsconfig.json                # TypeScript configuration
├── next.config.mjs              # Next.js configuration
├── postcss.config.mjs           # PostCSS configuration
└── package.json                 # Dependencies and scripts
```

## 🏗️ Architecture Overview

### State Management (Redux Toolkit)

The application uses Redux Toolkit for centralized state management with the following structure:

**Quiz State (`lib/slices/quizSlice.ts`):**
```typescript
{
  questions: Question[]           // Array of quiz questions
  currentQuestionIndex: number    // Current active question
  userAnswers: (string | null)[]  // User's answers array
  email: string                   // User's email
  quizStarted: boolean           // Quiz started flag
  quizCompleted: boolean         // Quiz completed flag
  timeRemaining: number          // Seconds remaining (1800s = 30 min)
  visitedQuestions: number[]     // Track visited question indices
  loading: boolean               // Loading state
  error: string | null           // Error message
}
```

**Redux Actions:**
- `setQuestions`: Initialize quiz with shuffled answers
- `setEmail`: Store user's email
- `startQuiz`: Begin the quiz session
- `completeQuiz`: Mark quiz as finished
- `setCurrentQuestion`: Navigate to specific question
- `answerQuestion`: Record user's answer
- `decrementTime`: Update countdown timer
- `resetQuiz`: Reset to initial state
- `setLoading`: Toggle loading state
- `setError`: Set error message

### Component Hierarchy

```
App (page.tsx)
├── Conditional Rendering:
│   ├── Loading State (spinner)
│   ├── Error State (error message)
│   ├── WelcomePage (email entry)
│   ├── QuizPage (main quiz)
│   │   ├── Timer
│   │   ├── QuestionNavigator
│   │   └── Question Display
│   └── ResultsPage (score & review)
```

### API Routes

**`/api/quiz` (GET)**
- Fetches 15 random trivia questions from Open Trivia Database
- Returns questions with category, difficulty, and shuffled answers
- Error handling for API failures

### Key Components Analysis

#### 1. **WelcomePage** (`components/welcome-page.tsx`)
- Email validation with regex pattern
- Fetches quiz questions on start
- Dispatches Redux actions to initialize quiz
- Error handling and loading states
- Beautiful gradient card design

#### 2. **QuizPage** (`components/quiz-page.tsx`)
- Displays current question with multiple choice answers
- Question navigation with Previous/Next buttons
- Visual feedback for answered questions
- Submit quiz functionality
- Integrates Timer and QuestionNavigator components

#### 3. **ResultsPage** (`components/results-page.tsx`)
- Calculates and displays final score
- Shows correct vs incorrect answers
- Provides detailed answer review
- Option to restart quiz

#### 4. **Timer** (`components/timer.tsx`)
- Countdown from 30 minutes (1800 seconds)
- Auto-submits quiz when time expires
- Visual warnings when time is low
- Uses useEffect with setInterval

#### 5. **QuestionNavigator** (`components/question-navigator.tsx`)
- Grid display of all questions (1-15)
- Visual indicators for:
  - Current question (highlighted)
  - Answered questions (different color)
  - Visited questions (marked)
- Click to jump to any question

## 🛠️ Technology Stack

### Core Framework
- **Next.js 16.0.10**: React framework with App Router
- **React 19**: Latest React with concurrent features
- **TypeScript**: Full type safety

### State Management
- **Redux Toolkit 2.11.2**: Modern Redux with less boilerplate
- **React-Redux 9**: Official React bindings for Redux

### UI & Styling
- **TailwindCSS**: Utility-first CSS framework
- **shadcn/ui**: High-quality, customizable React components
- **Radix UI**: Unstyled, accessible component primitives
- **Lucide React**: Beautiful SVG icons
- **Class Variance Authority**: Component variant styling

### Forms & Validation
- **React Hook Form**: Performant form handling
- **@hookform/resolvers**: Form validation resolvers

### Additional Libraries
- **date-fns**: Modern date utility library
- **clsx**: Conditional className utility
- **Embla Carousel**: Smooth carousel component

## 🚦 Getting Started

### Prerequisites
- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd next-js-app-with-redux
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. **Run development server**
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. **Open in browser**
Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

```json
{
  "dev": "next dev",           // Start development server
  "build": "next build",       // Build for production
  "start": "next start",       // Start production server
  "lint": "eslint ."          // Run ESLint
}
```

## 📝 Usage Flow

1. **Enter Email**: User lands on welcome page and enters email
2. **Fetch Questions**: App fetches 15 questions from API
3. **Start Quiz**: Timer starts (30 minutes)
4. **Answer Questions**: 
   - Navigate using Previous/Next buttons
   - Jump to specific questions using navigator
   - Answers are saved in Redux store
5. **Submit Quiz**: 
   - Manual submit or auto-submit on timeout
   - Navigate to results page
6. **View Results**: 
   - See score and percentage
   - Review correct/incorrect answers
   - Option to restart

## 🎨 UI/UX Features

- **Gradient Backgrounds**: Beautiful blue-purple gradients
- **Card-based Layout**: Clean, modern card designs
- **Smooth Transitions**: CSS transitions for better UX
- **Loading States**: Spinners and loading indicators
- **Error Handling**: User-friendly error messages
- **Responsive Design**: Mobile-first approach
- **Accessible Components**: Radix UI primitives for a11y

## 🔒 Data Flow

```
User Input → Redux Action → Store Update → Component Re-render
     ↓
API Call (quiz questions)
     ↓
Redux State (questions, answers)
     ↓
Component Display (WelcomePage → QuizPage → ResultsPage)
```

## 🧩 Key Design Patterns

1. **Redux Toolkit Slices**: Modular state management
2. **Custom Hooks**: Reusable logic (useSelector, useDispatch)
3. **Composition**: Small, focused components
4. **Server Components**: Next.js App Router optimization
5. **API Routes**: Serverless API endpoints
6. **Type Safety**: TypeScript interfaces for all data

## 🔄 State Persistence

Currently, the quiz state is stored in Redux (client-side only). On page refresh, the state is lost. To add persistence:

**Potential Enhancements:**
- Add Redux Persist for localStorage
- Use server-side sessions
- Implement database storage for results

## 🚀 Deployment

### Vercel (Recommended)
```bash
vercel
```

### Build for Production
```bash
npm run build
npm start
```

## 📦 Dependencies Overview

### Production Dependencies
- `@reduxjs/toolkit`: State management
- `next`: Framework
- `react` & `react-dom`: UI library
- `react-redux`: Redux bindings
- `lucide-react`: Icons
- `clsx` & `tailwind-merge`: Styling utilities
- `@radix-ui/*`: UI primitives
- Multiple shadcn/ui components

### Dev Dependencies
- `typescript`: Type checking
- `@types/*`: Type definitions
- `eslint`: Code linting
- `tailwindcss`: Styling
- `postcss` & `autoprefixer`: CSS processing

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is private and not licensed for public use.

## 🙏 Acknowledgments

- [Open Trivia Database](https://opentdb.com/) for the quiz API
- [shadcn/ui](https://ui.shadcn.com/) for beautiful UI components
- [Radix UI](https://www.radix-ui.com/) for accessible primitives
- [Vercel](https://vercel.com/) for Next.js framework

## 📞 Support

For questions or issues, please open an issue in the repository.

---

**Built with ❤️ using Next.js and Redux Toolkit**
