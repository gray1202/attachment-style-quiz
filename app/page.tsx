"use client"

import { useState } from "react"
import { LandingPage } from "@/components/landing-page"
import { QuizInterface } from "@/components/quiz-interface"
import { LoadingScreen } from "@/components/loading-screen"
import { ResultsPage } from "@/components/results-page"
import type { AttachmentStyle } from "@/lib/quiz-data"

type Screen = "landing" | "quiz" | "loading" | "results"

export default function AttachmentStyleQuiz() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("landing")
  const [result, setResult] = useState<AttachmentStyle | null>(null)

  const handleStartQuiz = () => {
    setCurrentScreen("quiz")
  }

  const handleQuizComplete = (attachmentStyle: AttachmentStyle) => {
    setResult(attachmentStyle)
    setCurrentScreen("loading")
  }

  const handleLoadingComplete = () => {
    setCurrentScreen("results")
  }

  const handleRetake = () => {
    setResult(null)
    setCurrentScreen("landing")
  }

  const handleBackToLanding = () => {
    setCurrentScreen("landing")
  }

  return (
    <main className="min-h-screen">
      {currentScreen === "landing" && (
        <div className="animate-in fade-in duration-700">
          <LandingPage onStart={handleStartQuiz} />
        </div>
      )}
      {currentScreen === "quiz" && (
        <div className="animate-in fade-in duration-700">
          <QuizInterface
            onComplete={handleQuizComplete}
            onBack={handleBackToLanding}
          />
        </div>
      )}
      {currentScreen === "loading" && (
        <div className="animate-in fade-in duration-700">
          <LoadingScreen onComplete={handleLoadingComplete} />
        </div>
      )}
      {currentScreen === "results" && result && (
        <div className="animate-in fade-in duration-700">
          <ResultsPage result={result} onRetake={handleRetake} />
        </div>
      )}
    </main>
  )
}
