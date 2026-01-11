"use client"

interface TimerProps {
  timeRemaining: number
}

export function Timer({ timeRemaining }: TimerProps) {
  const minutes = Math.floor(timeRemaining / 60)
  const seconds = timeRemaining % 60

  const isWarning = timeRemaining < 300 // 5 minutes
  const isCritical = timeRemaining < 60 // 1 minute

  return (
    <div
      className={`px-4 py-2 rounded-lg font-bold text-lg flex items-center gap-2 ${
        isCritical
          ? "bg-red-100 text-red-700"
          : isWarning
            ? "bg-yellow-100 text-yellow-700"
            : "bg-blue-100 text-blue-700"
      }`}
    >
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
        <path
          fillRule="evenodd"
          d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00-.293.707l-2.829 2.829a1 1 0 101.414 1.414L9 11.414V6z"
          clipRule="evenodd"
        />
      </svg>
      {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
    </div>
  )
}
