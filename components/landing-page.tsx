"use client"

import { useState } from "react"
import { Heart, Shield, Zap, Sparkles, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PrivacyConsent } from "./privacy-consent"

interface LandingPageProps {
  onStart: () => void
}

const attachmentStyles = [
  {
    title: "The Grounded Soul",
    description: "Navigates intimacy with ease. Your nervous system knows safety.",
    icon: Shield,
  },
  {
    title: "The Deep Feeler",
    description: "Loves with intensity. Your attunement is a superpower.",
    icon: Heart,
  },
  {
    title: "The Sacred Soloist",
    description: "Values sovereignty. Independence is your sanctuary.",
    icon: Zap,
  },
  {
    title: "The Beautiful Paradox",
    description: "Contains multitudes. Your complexity is your depth.",
    icon: Sparkles,
  },
]

export function LandingPage({ onStart }: LandingPageProps) {
  const [showPrivacyModal, setShowPrivacyModal] = useState(false)

  const handleStartClick = () => {
    setShowPrivacyModal(true)
  }

  const handleAcceptPrivacy = () => {
    setShowPrivacyModal(false)
    onStart()
  }

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Soft organic background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full opacity-30"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%' height='100%' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E")`,
          }}
        />
        <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-primary/8 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-[400px] h-[400px] bg-accent/8 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-muted/50 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-card border border-border shadow-sm mb-10">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-muted-foreground">Self-Discovery Assessment</span>
          </div>
          
          <h1 className="font-serif text-4xl md:text-6xl font-semibold text-foreground mb-6 text-balance leading-tight">
            Discover Your
            <br />
            <span className="text-primary">Attachment Style</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-12 max-w-2xl mx-auto font-light">
            Explore the hidden patterns that shape how you love and connect. 
            A gentle journey into understanding your heart's language.
          </p>
          
          <Button
            onClick={handleStartClick}
            size="lg"
            className="text-base px-10 py-7 rounded-2xl shadow-xl shadow-primary/15 hover:shadow-primary/25 transition-all duration-500 group"
          >
            Begin Your Journey
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          
          <p className="text-sm text-muted-foreground mt-8 font-light">
            20 thoughtful questions · 5 minute experience
          </p>
        </div>

        {/* Attachment Styles Overview */}
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-lg font-medium text-center text-foreground mb-10">
            The Four Archetypes
          </h2>
          
          <div className="grid md:grid-cols-2 gap-5">
            {attachmentStyles.map((style, index) => (
              <div
                key={style.title}
                className="group p-6 rounded-3xl bg-card border border-border/50 shadow-sm hover:shadow-md hover:border-border transition-all duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                    <style.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-medium text-foreground mb-1.5">
                      {style.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed font-light">
                      {style.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Note */}
        <div className="text-center mt-24 space-y-6">
          <p className="text-sm text-muted-foreground max-w-lg mx-auto leading-[1.8] font-light">
            This assessment explores relational dynamics and attachment theory. 
            Results are for self-discovery—not clinical diagnosis. 
            Your patterns can evolve with awareness and intention.
          </p>
          
          {/* Trust & Security Badge */}
          <div className="flex items-center justify-center gap-2 text-muted-foreground/70">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
            <span className="text-xs font-medium">
              Secure & Private: Your data is processed locally and never stored.
            </span>
          </div>
        </div>
      </div>

      {/* Privacy Consent Modal */}
      {showPrivacyModal && (
        <PrivacyConsent onAccept={handleAcceptPrivacy} />
      )}
    </div>
  )
}
