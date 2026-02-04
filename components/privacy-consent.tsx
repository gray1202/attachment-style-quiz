"use client"

import { Shield, Heart, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"

interface PrivacyConsentProps {
  onAccept: () => void
}

export function PrivacyConsent({ onAccept }: PrivacyConsentProps) {
  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="relative w-full max-w-lg">
        {/* Paper texture overlay */}
        <div 
          className="absolute inset-0 rounded-3xl opacity-50"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%' height='100%' filter='url(%23noise)' opacity='0.08'/%3E%3C/svg%3E")`,
          }}
        />
        
        <div className="relative bg-card rounded-3xl shadow-2xl shadow-primary/10 border border-border/50 p-8 md:p-10">
          {/* Decorative top element */}
          <div className="absolute -top-6 left-1/2 -translate-x-1/2">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center border border-border/50 shadow-lg">
              <Heart className="w-5 h-5 text-primary" />
            </div>
          </div>

          <div className="text-center pt-4">
            <h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mb-3">
              Before We Begin
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed mb-8">
              A moment of transparency for your peace of mind
            </p>
          </div>

          <div className="space-y-5 mb-8">
            <div className="flex items-start gap-4 p-4 rounded-2xl bg-muted/50">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Heart className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-medium text-foreground text-sm mb-1">For Self-Discovery</p>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  This assessment is created for entertainment and personal growth purposes only. It is not a clinical diagnosis or medical advice.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-2xl bg-muted/50">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                <Lock className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="font-medium text-foreground text-sm mb-1">Your Privacy Matters</p>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  Your responses are processed locally in your browser. We do not store, sell, or share your personal data with third parties.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-2xl bg-muted/50">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Shield className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-medium text-foreground text-sm mb-1">Safe Space</p>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  There are no right or wrong answers. This is a judgment-free exploration of your relational patterns.
                </p>
              </div>
            </div>
          </div>

          <Button
            onClick={onAccept}
            size="lg"
            className="w-full rounded-2xl py-6 text-base font-medium shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all duration-300"
          >
            I Accept & Begin
          </Button>

          <p className="text-center text-xs text-muted-foreground mt-6 leading-relaxed">
            By continuing, you acknowledge that you have read and agree to our privacy guidelines.
          </p>
        </div>
      </div>
    </div>
  )
}
