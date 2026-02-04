"use client"

import { useRef, useCallback, useState } from "react"
import { Download, Share2, Instagram, Music2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { AttachmentStyleInfo } from "@/lib/quiz-data"
import { toast } from "@/components/ui/use-toast"

interface AffirmationCardProps {
  styleInfo: AttachmentStyleInfo
}

export function AffirmationCard({ styleInfo }: AffirmationCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [shareMenuOpen, setShareMenuOpen] = useState(false)

  type SharePlatform = "instagram" | "tiktok" | "youtube" | "x" | "reddit"

  const getEmojiPoolForStyle = (title: string): string[] => {
    if (title.includes("Grounded")) {
      return ["🌿", "🍃", "🪴", "🧘‍♀️", "☁️", "🌞"]
    }
    if (title.includes("Deep Feeler")) {
      return ["💧", "🌊", "🫶", "💙", "🌙", "✨"]
    }
    if (title.includes("Sacred Soloist")) {
      return ["🌌", "🌙", "🛸", "🧭", "🏜️", "🕯️"]
    }
    if (title.includes("Beautiful Paradox")) {
      return ["🌀", "🎭", "🦋", "🌈", "💫", "🌪️"]
    }
    return ["✨", "🌿", "🌙", "💫", "🌸", "🦋"]
  }

  const handleDownload = useCallback(async () => {
    if (!cardRef.current) return

    try {
      const htmlToImage = await import("html-to-image")
      const download = (await import("downloadjs")).default

      if (!download) {
        throw new Error("downloadjs failed to load")
      }

      const dataUrl = await htmlToImage.toPng(cardRef.current, {
        cacheBust: true,
        pixelRatio: 2,
      })

      const fileName = `attachment-style-${styleInfo.subtitle
        .toLowerCase()
        .replace(/\s+/g, "-")}.png`

      download(dataUrl, fileName, "image/png")
    } catch (error) {
      console.error("Failed to generate image:", error)
    }
  }, [styleInfo.subtitle])

  const buildShareContext = () => {
    const shareUrl =
      typeof window !== "undefined" && window.location
        ? window.location.href
        : ""

    const emojiPool = getEmojiPoolForStyle(styleInfo.title)
    const chosenEmoji =
      emojiPool[Math.floor(Math.random() * emojiPool.length)] ?? "🌿"

    const shareText = `I just took the Attachment Style Quiz and found out I'm a ${styleInfo.title}! ${chosenEmoji} Check your style here:`

    return { shareUrl, shareText }
  }

  const saveImageWithMessage = async (platformName: string) => {
    try {
      // Reuse the same high-fidelity download logic as the Save Card button.
      await handleDownload()

      toast({
        title: "Image saved",
        description: `Image saved! Please open ${platformName} to post your Story.`,
      })
    } catch (error) {
      console.error("Failed to save image for sharing:", error)
    }
  }

  const handleShare = useCallback(
    async (platform: SharePlatform) => {
      const { shareUrl, shareText } = buildShareContext()

      // For X and Reddit we only share the quiz URL + text.
      // The actual card image is provided via the page's Open Graph meta tags.
      const encodedText = encodeURIComponent(shareText)
      const encodedUrl = encodeURIComponent(shareUrl)

      const twitterUrl = `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`
      const redditUrl = `https://www.reddit.com/submit?title=${encodedText}&url=${encodedUrl}`

      switch (platform) {
        case "instagram":
          // Instagram requires a manually uploaded image from the camera roll.
          await saveImageWithMessage("Instagram")
          break
        case "tiktok":
          // TikTok also requires a local image/video upload from the user.
          await saveImageWithMessage("TikTok")
          break
        case "youtube":
          // YouTube Shorts / videos cannot be posted directly from a URL – only after upload.
          await saveImageWithMessage("YouTube")
          break
        case "x":
          window.open(twitterUrl, "_blank", "noopener,noreferrer")
          break
        case "reddit":
          window.open(redditUrl, "_blank", "noopener,noreferrer")
          break
      }
    },
    [styleInfo.title, styleInfo.subtitle]
  )

  return (
    <div className="space-y-6">
      {/* The visual card for download - Instagram Stories 9:16 aspect ratio */}
      <div
        ref={cardRef}
        className={cn(
          "relative overflow-hidden rounded-3xl border border-border/30",
          "bg-gradient-to-br shadow-2xl",
          "aspect-[9/16] max-w-[360px] mx-auto",
          styleInfo.gradientFrom,
          styleInfo.gradientTo
        )}
      >
        {/* Paper grain overlay - enhanced texture */}
        <div 
          className="absolute inset-0 opacity-50 mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='grain'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23grain)'/%3E%3C/svg%3E")`,
          }}
        />
        
        {/* Subtle light overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/10 pointer-events-none" />
        
        {/* Decorative border */}
        <div className="absolute inset-5 md:inset-6 border border-white/25 rounded-2xl pointer-events-none" />
        
        {/* Content - centered with generous padding */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center px-8 md:px-12 py-16">
          <p className="text-[11px] font-medium text-white/70 uppercase tracking-[0.3em] mb-8">
            {styleInfo.subtitle}
          </p>
          
          <h3 className="font-serif text-3xl md:text-4xl font-semibold text-white mb-12 leading-tight text-center text-balance">
            {styleInfo.title}
          </h3>
          
          <div className="max-w-[280px] mx-auto flex-1 flex items-center">
            <p className="font-serif text-lg md:text-xl text-white/95 italic leading-[1.7] text-center">
              "{styleInfo.soulQuote}"
            </p>
          </div>

          <div className="mt-auto pt-10 w-full text-center">
            <div className="inline-block px-6 py-3 border border-white/20 rounded-full">
              <p className="text-[9px] text-white/50 uppercase tracking-[0.25em] font-medium">
                Attachment Style Assessment
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="px-4">
        <div className="flex flex-row gap-3 justify-center max-w-md mx-auto">
          <Button
            onClick={handleDownload}
            variant="outline"
            className="flex-1 h-11 text-sm rounded-2xl bg-transparent border-border hover:bg-muted"
          >
            <Download className="w-4 h-4 mr-2" />
            Save Card
          </Button>
          <div
            className="relative flex-1 group"
            onMouseLeave={() => setShareMenuOpen(false)}
          >
            <Button
              variant="outline"
              className="h-11 w-full text-sm rounded-2xl bg-transparent border-border hover:bg-muted"
              onClick={async () => {
                const { shareUrl, shareText } = buildShareContext()

                if (typeof navigator !== "undefined" && "share" in navigator) {
                  try {
                    await (navigator as Navigator & {
                      share: (data: ShareData) => Promise<void>
                    }).share({
                      title: `My Attachment Style: ${styleInfo.title}`,
                      text: shareText,
                      url: shareUrl,
                    })
                    return
                  } catch (error) {
                    if ((error as Error).name === "AbortError") {
                      return
                    }
                  }
                }

                // Fallback: toggle the hover/click menu (desktop hover, mobile click)
                setShareMenuOpen((open) => !open)
              }}
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
            <div
              className={cn(
                "pointer-events-none absolute left-1/2 top-full z-20 -translate-x-1/2 -translate-y-2 opacity-0",
                "transition-all duration-200 ease-out",
                "group-hover:pointer-events-auto group-hover:opacity-100 group-hover:translate-y-0",
                shareMenuOpen &&
                  "pointer-events-auto opacity-100 translate-y-0"
              )}
            >
              {/* Hover bridge area between button and menu to prevent flicker */}
              <div className="pt-1">
                <div className="backdrop-blur-lg bg-white/70 dark:bg-slate-900/70 border border-white/20 dark:border-slate-700/60 shadow-xl rounded-2xl px-3 py-2">
                  <div className="flex items-center gap-2">
                    {/* Instagram */}
                    <button
                      type="button"
                      className="p-1.5 rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] hover:brightness-110 transition-all"
                      onClick={() => void handleShare("instagram")}
                    >
                      <Instagram className="w-4 h-4 text-white" />
                    </button>
                    {/* TikTok */}
                    <button
                      type="button"
                      className="p-1.5 rounded-xl bg-black hover:brightness-110 transition-all"
                      onClick={() => void handleShare("tiktok")}
                    >
                      <Music2 className="w-4 h-4 text-[#25F4EE]" />
                    </button>
                    {/* YouTube - red play button */}
                    <button
                      type="button"
                      className="p-1.5 rounded-xl bg-transparent hover:brightness-110 transition-all"
                      onClick={() => void handleShare("youtube")}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="w-5 h-5"
                      >
                        <rect
                          x="2"
                          y="5"
                          width="20"
                          height="14"
                          rx="4"
                          fill="#FF0000"
                        />
                        <polygon
                          points="11 9 16 12 11 15"
                          fill="#FFFFFF"
                        />
                      </svg>
                    </button>
                    {/* X (Twitter) - white X on black */}
                    <button
                      type="button"
                      className="p-1.5 rounded-full bg-black hover:brightness-110 transition-all"
                      onClick={() => void handleShare("x")}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="w-4 h-4"
                      >
                        <rect width="24" height="24" rx="12" fill="#000000" />
                        <path
                          d="M8 7.5L10.9 7.5L16 16.5H13.1L8 7.5Z"
                          fill="white"
                        />
                        <path
                          d="M13.1 7.5H16L8.9 16.5H6L13.1 7.5Z"
                          fill="white"
                        />
                      </svg>
                    </button>
                    {/* Reddit - orange circle with white alien */}
                    <button
                      type="button"
                      className="p-1.5 rounded-full bg-transparent hover:brightness-110 transition-all"
                      onClick={() => void handleShare("reddit")}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="w-5 h-5"
                      >
                        <circle cx="12" cy="12" r="10" fill="#FF4500" />
                        <circle cx="9" cy="12" r="1" fill="#FFFFFF" />
                        <circle cx="15" cy="12" r="1" fill="#FFFFFF" />
                        <path
                          d="M9 15C9.7 15.7 10.8 16.1 12 16.1C13.2 16.1 14.3 15.7 15 15"
                          stroke="#FFFFFF"
                          strokeWidth="0.9"
                          strokeLinecap="round"
                          fill="none"
                        />
                        <path
                          d="M13.8 7.2L15.5 7.6"
                          stroke="#FFFFFF"
                          strokeWidth="0.9"
                          strokeLinecap="round"
                        />
                        <circle cx="16.5" cy="7" r="0.9" fill="#FFFFFF" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
