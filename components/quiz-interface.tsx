"use client"

import { useState, useEffect, useRef } from "react"
import { ChevronLeft, ChevronRight, Sparkles, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { questions, likertOptions, type AttachmentStyle } from "@/lib/quiz-data"

interface QuizInterfaceProps {
  onComplete: (result: AttachmentStyle, scores: Record<number, number>) => void
  onBack: () => void
}

// Animated counter hook for smooth percentage tweening
function useAnimatedNumber(target: number, duration: number = 400) {
  const [current, setCurrent] = useState(target)
  const animationRef = useRef<number>()
  const startTimeRef = useRef<number>()
  const startValueRef = useRef(target)

  useEffect(() => {
    startValueRef.current = current
    startTimeRef.current = performance.now()

    const animate = (currentTime: number) => {
      const elapsed = currentTime - (startTimeRef.current || 0)
      const progress = Math.min(elapsed / duration, 1)
      
      // Ease-out cubic for smooth deceleration
      const eased = 1 - Math.pow(1 - progress, 3)
      const newValue = startValueRef.current + (target - startValueRef.current) * eased
      
      setCurrent(Math.round(newValue))
      
      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate)
      }
    }

    animationRef.current = requestAnimationFrame(animate)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [target, duration])

  return current
}

export function QuizInterface({ onComplete, onBack }: QuizInterfaceProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [isComplete, setIsComplete] = useState(false)

  const progress = ((currentQuestion + 1) / questions.length) * 100
  const animatedProgress = useAnimatedNumber(Math.round(progress), 500)
  const question = questions[currentQuestion]
  const currentAnswer = answers[question.id]

  const handleAnswer = (value: number) => {
    setAnswers((prev) => ({ ...prev, [question.id]: value }))
  }

  const handleNext = () => {
    if (currentAnswer === undefined) return

    setIsTransitioning(true)
    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion((prev) => prev + 1)
      } else {
        const result = calculateResult()
        onComplete(result, answers)
      }
      setIsTransitioning(false)
    }, 400)
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setIsTransitioning(true)
      setTimeout(() => {
        setCurrentQuestion((prev) => prev - 1)
        setIsTransitioning(false)
      }, 400)
    }
  }

  const calculateResult = (): AttachmentStyle => {
    const scores: Record<AttachmentStyle, number> = {
      secure: 0,
      anxious: 0,
      avoidant: 0,
      disorganized: 0,
    }

    questions.forEach((q) => {
      const answer = answers[q.id] || 3
      scores[q.category] += answer
    })

    let maxScore = 0
    let result: AttachmentStyle = "secure"

    ;(Object.keys(scores) as AttachmentStyle[]).forEach((style) => {
      if (scores[style] > maxScore) {
        maxScore = scores[style]
        result = style
      }
    })

    return result
  }

  return (
    <div className="min-h-screen bg-background flex flex-col relative overflow-hidden">
      {/* Soft organic background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full opacity-30"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%' height='100%' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E")`,
          }}
        />
        <div className="absolute top-1/3 -left-48 w-96 h-96 bg-primary/8 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 -right-48 w-96 h-96 bg-accent/8 rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <div className="border-b border-border bg-card/80 backdrop-blur-xl relative z-10">
        <div className="container mx-auto px-4 py-5">
          <div className="flex items-center justify-between mb-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="text-muted-foreground hover:text-foreground rounded-xl"
            >
              <ChevronLeft className="w-4 h-4 mr-1" />
              Exit
            </Button>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground">
                {currentQuestion + 1} of {questions.length}
              </span>
            </div>
          </div>
          
          {/* Progress bar */}
          <div className="h-1.5 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-500 ease-out rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Question Content */}
      <div className="flex-1 flex items-center justify-center p-4 relative z-10">
        <div className="w-full max-w-2xl">
          <div
            className={cn(
              "transition-all duration-400 ease-out",
              isTransitioning 
                ? "opacity-0 translate-y-8 scale-95" 
                : "opacity-100 translate-y-0 scale-100"
            )}
          >
            {/* Scenario tag */}
            {question.scenario && (
              <div className="text-center mb-8">
                <span className="inline-block px-5 py-2.5 rounded-full bg-card border border-border text-muted-foreground text-sm font-medium shadow-sm">
                  {question.scenario}
                </span>
              </div>
            )}

            {/* Question */}
            <h2 className="font-serif text-xl md:text-2xl font-medium text-foreground text-center mb-12 leading-relaxed px-4">
              {question.text}
            </h2>

            {/* Likert Scale */}
            <div className="space-y-3">
              {likertOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleAnswer(option.value)}
                  className={cn(
                    "w-full p-5 rounded-2xl border text-left transition-all duration-300",
                    "hover:border-primary/50 hover:bg-card hover:shadow-sm",
                    currentAnswer === option.value
                      ? "border-primary bg-card shadow-md"
                      : "border-border bg-card/50"
                  )}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={cn(
                        "w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-300",
                        currentAnswer === option.value
                          ? "border-primary bg-primary scale-110"
                          : "border-muted-foreground/50"
                      )}
                    >
                      {currentAnswer === option.value && (
                        <div className="w-2 h-2 rounded-full bg-primary-foreground" />
                      )}
                    </div>
                    <span className={cn(
                      "font-medium transition-colors",
                      currentAnswer === option.value 
                        ? "text-foreground" 
                        : "text-muted-foreground"
                    )}>
                      {option.label}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center mt-12">
            <Button
              variant="ghost"
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className="rounded-xl"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <Button
              onClick={handleNext}
              disabled={currentAnswer === undefined}
              className="rounded-xl px-8 shadow-lg shadow-primary/15"
            >
              {currentQuestion === questions.length - 1 ? "Reveal Results" : "Continue"}
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
