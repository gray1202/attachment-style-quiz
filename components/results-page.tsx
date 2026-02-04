"use client"

import { RefreshCw, CheckCircle, Lightbulb, Compass, Brain } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { attachmentStyles, type AttachmentStyle } from "@/lib/quiz-data"
import { AffirmationCard } from "./affirmation-card"
import { DimensionChart, EnergyBars } from "./dimension-chart"

interface ResultsPageProps {
  result: AttachmentStyle
  onRetake: () => void
}

export function ResultsPage({ result, onRetake }: ResultsPageProps) {
  const styleInfo = attachmentStyles[result]

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Soft organic background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full opacity-30"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%' height='100%' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E")`,
          }}
        />
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/8 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent/8 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 py-12 md:py-20 relative z-10">
        {/* Result Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-sm font-medium text-primary uppercase tracking-[0.2em] mb-5">
            Your Results
          </p>
          <h1 className="font-serif text-4xl md:text-5xl font-semibold text-foreground mb-4 leading-tight">
            {styleInfo.title}
          </h1>
          <p className="text-lg text-muted-foreground mb-8 font-light">
            {styleInfo.subtitle}
          </p>
          <p className="text-base text-muted-foreground leading-relaxed max-w-2xl mx-auto font-light">
            {styleInfo.description}
          </p>
        </div>

        {/* Affirmation Card Section */}
        <div className="max-w-xl mx-auto mb-20">
          <h2 className="font-serif text-lg font-medium text-center text-foreground mb-8">
            Your Affirmation
          </h2>
          <AffirmationCard styleInfo={styleInfo} resultType={result} />
        </div>

        {/* Multi-Dimensional Analysis */}
        <div className="max-w-5xl mx-auto mb-14">
          <h2 className="font-serif text-lg font-medium text-center text-foreground mb-10">
            Your Relational Profile
          </h2>
          
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Radar Chart */}
            <Card className="border-border bg-card shadow-sm rounded-3xl">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-3 text-base font-medium">
                  <div className="w-10 h-10 rounded-2xl bg-muted flex items-center justify-center">
                    <Brain className="w-5 h-5 text-muted-foreground" />
                  </div>
                  Pattern Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <DimensionChart dimensions={styleInfo.dimensions} />
              </CardContent>
            </Card>

            {/* Energy Bars */}
            <Card className="border-border bg-card shadow-sm rounded-3xl">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-3 text-base font-medium">
                  <div className="w-10 h-10 rounded-2xl bg-muted flex items-center justify-center">
                    <Compass className="w-5 h-5 text-muted-foreground" />
                  </div>
                  Dimension Breakdown
                </CardTitle>
              </CardHeader>
              <CardContent>
                <EnergyBars dimensions={styleInfo.dimensions} />
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-6 mb-14">
          {/* Characteristics Card */}
          <Card className="border-border bg-card shadow-sm rounded-3xl">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-3 text-base font-medium">
                <div className="w-10 h-10 rounded-2xl bg-muted flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-muted-foreground" />
                </div>
                Core Patterns
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {styleInfo.characteristics.map((char, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                    <span className="text-muted-foreground leading-relaxed text-sm font-light">
                      {char}
                    </span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Growth Tips Card */}
          <Card className="border-border bg-card shadow-sm rounded-3xl">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-3 text-base font-medium">
                <div className="w-10 h-10 rounded-2xl bg-muted flex items-center justify-center">
                  <Lightbulb className="w-5 h-5 text-muted-foreground" />
                </div>
                Growth Pathways
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {styleInfo.growthTips.map((tip, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-medium text-muted-foreground">
                        {index + 1}
                      </span>
                    </div>
                    <span className="text-muted-foreground leading-relaxed text-sm font-light">
                      {tip}
                    </span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Action Plan Section */}
        <div className="max-w-5xl mx-auto mb-20">
          <Card className="border-border bg-card shadow-sm rounded-3xl">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-3 text-base font-medium">
                <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <Compass className="w-5 h-5 text-primary" />
                </div>
                Your Action Plan
              </CardTitle>
              <p className="text-muted-foreground text-sm mt-2 font-light">
                Practical wisdom for your journey ahead
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                {styleInfo.actionPlan.map((advice, index) => (
                  <div
                    key={index}
                    className="p-5 bg-muted/50 rounded-2xl"
                  >
                    <p className="text-foreground leading-relaxed text-sm font-light">
                      {advice}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Retake Button */}
        <div className="text-center mb-14">
          <Button
            onClick={onRetake}
            variant="outline"
            size="lg"
            className="rounded-2xl text-base px-8 py-6 bg-transparent border-border hover:bg-muted"
          >
            <RefreshCw className="w-5 h-5 mr-2" />
            Take Again
          </Button>
        </div>

        {/* Footer */}
        <div className="text-center space-y-6">
          <p className="text-sm text-muted-foreground max-w-lg mx-auto leading-[1.8] font-light">
            Attachment patterns are not fixed—they evolve with awareness, intention, 
            and sometimes professional support. This is the beginning of understanding, 
            not a final verdict.
          </p>
          
          {/* Trust & Security Badge */}
          <div className="flex items-center justify-center gap-2 text-muted-foreground/70">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
            <span className="text-xs font-medium">
              Secure & Private: Your data is processed locally and never stored on our servers.
            </span>
          </div>
          
          <p className="text-[10px] text-muted-foreground/50 uppercase tracking-[0.15em]">
            © 2026 Attachment Style Quiz. For personal growth only.
          </p>
        </div>
      </div>
    </div>
  )
}
