export type AttachmentStyle = "secure" | "anxious" | "avoidant" | "disorganized"

export interface Question {
  id: number
  text: string
  category: AttachmentStyle
  scenario?: string
}

export const questions: Question[] = [
  // Secure questions (5)
  {
    id: 1,
    text: "When your partner has a rough day, you find yourself naturally wanting to be their safe harbor—and it doesn't drain you.",
    category: "secure",
    scenario: "Your partner comes home visibly stressed from work...",
  },
  {
    id: 2,
    text: "You can share your deepest vulnerabilities without rehearsing what you'll say or bracing for rejection.",
    category: "secure",
    scenario: "A heart-to-heart conversation is brewing...",
  },
  {
    id: 3,
    text: "When conflict arises, your instinct is to move toward understanding, not away from the discomfort.",
    category: "secure",
    scenario: "You and your partner just had a disagreement...",
  },
  {
    id: 4,
    text: "You feel genuinely happy when your partner spends quality time with their friends—no second-guessing required.",
    category: "secure",
    scenario: "They're heading out for a friends' night...",
  },
  {
    id: 5,
    text: "Your sense of self remains steady whether you're in a relationship or flying solo.",
    category: "secure",
    scenario: "Reflecting on your identity...",
  },

  // Anxious questions (5)
  {
    id: 6,
    text: "You see your crush posted a story with someone else. Your nervous system immediately goes into overdrive.",
    category: "anxious",
    scenario: "Late night scroll, unexpected discovery...",
  },
  {
    id: 7,
    text: "When they don't text back within an hour, you find yourself crafting narratives about what you did wrong.",
    category: "anxious",
    scenario: "The message shows 'delivered' but no reply...",
  },
  {
    id: 8,
    text: "You've caught yourself re-reading old messages to decode hidden meanings or reassure yourself things are okay.",
    category: "anxious",
    scenario: "3 AM, phone in hand...",
  },
  {
    id: 9,
    text: "After meeting someone new, you find yourself daydreaming about the future before knowing if they're even available.",
    category: "anxious",
    scenario: "Great chemistry on a first date...",
  },
  {
    id: 10,
    text: "The phrase 'we need to talk' triggers a visceral fear response, even when it's probably nothing.",
    category: "anxious",
    scenario: "Those four words appear on your screen...",
  },

  // Avoidant questions (5)
  {
    id: 11,
    text: "When a connection starts feeling 'too real,' your first instinct is to create distance to protect your peace.",
    category: "avoidant",
    scenario: "Things are getting serious...",
  },
  {
    id: 12,
    text: "You've been told you're 'hard to read' or 'emotionally unavailable' by more than one person.",
    category: "avoidant",
    scenario: "Feedback from past connections...",
  },
  {
    id: 13,
    text: "The idea of merging your life completely with someone else feels more suffocating than romantic.",
    category: "avoidant",
    scenario: "Imagining the future...",
  },
  {
    id: 14,
    text: "When partners express needs, your inner voice sometimes whispers that they're being 'too much.'",
    category: "avoidant",
    scenario: "They want more quality time together...",
  },
  {
    id: 15,
    text: "You feel most attracted to people who are slightly out of reach—the chase feels safer than the catch.",
    category: "avoidant",
    scenario: "Reflecting on your patterns...",
  },

  // Disorganized questions (5)
  {
    id: 16,
    text: "You crave deep intimacy, but when someone actually offers it, part of you wants to run.",
    category: "disorganized",
    scenario: "They say 'I love you' for the first time...",
  },
  {
    id: 17,
    text: "Your feelings about the same person can swing from intense attachment to wanting complete space—sometimes in the same day.",
    category: "disorganized",
    scenario: "Emotional weather forecast: unpredictable...",
  },
  {
    id: 18,
    text: "You've sabotaged good relationships because the vulnerability felt too dangerous.",
    category: "disorganized",
    scenario: "Looking back at what could have been...",
  },
  {
    id: 19,
    text: "Peace in a relationship sometimes feels suspicious—like you're waiting for the other shoe to drop.",
    category: "disorganized",
    scenario: "Everything is going well, but...",
  },
  {
    id: 20,
    text: "You find yourself attracted to intensity and chaos, even when you know calm would be healthier.",
    category: "disorganized",
    scenario: "Examining your relationship history...",
  },
]

export interface DimensionScore {
  security: number
  emotionalSensitivity: number
  socialEnergy: number
  intimacyComfort: number
}

export interface AttachmentStyleInfo {
  title: string
  subtitle: string
  description: string
  soulQuote: string
  characteristics: string[]
  growthTips: string[]
  actionPlan: string[]
  color: string
  gradientFrom: string
  gradientTo: string
  dimensions: DimensionScore
}

export const attachmentStyles: Record<AttachmentStyle, AttachmentStyleInfo> = {
  secure: {
    title: "The Grounded Soul",
    subtitle: "Secure Attachment",
    description:
      "Your nervous system has learned the art of co-regulation. You navigate relational dynamics with an innate sense of emotional sovereignty—trusting both yourself and others to show up authentically. This is rare. This is powerful.",
    soulQuote: "I am whole within myself, and I choose connection from abundance, not scarcity.",
    characteristics: [
      "Your subconscious trust patterns are well-calibrated.",
      "You possess high nervous system capacity for intimacy.",
      "Conflict feels like collaboration, not catastrophe.",
      "Your relational dynamics flow without constant vigilance.",
      "Emotional sovereignty is your natural state.",
      "You offer presence without losing yourself.",
    ],
    growthTips: [
      "Continue cultivating your emotional attunement—it's a gift to share.",
      "Hold space for partners with different attachment blueprints.",
      "Model secure relating for your community; be the lighthouse.",
      "Deepen your practice of mindful presence in relationships.",
    ],
    actionPlan: [
      "You are a 'Heart-Leader'. Maintain your high standards while showing others what healthy relating looks like.",
      "Protect your peace. Don't let unhealed shadows drain your light—boundaries are acts of self-love.",
    ],
    color: "bg-[#A8B5A0]",
    gradientFrom: "from-[#A8B5A0]",
    gradientTo: "to-[#8FA089]",
    dimensions: { security: 95, emotionalSensitivity: 70, socialEnergy: 80, intimacyComfort: 90 },
  },
  anxious: {
    title: "The Deep Feeler",
    subtitle: "Anxious Attachment",
    description:
      "Your emotional sensitivity is a superpower waiting to be channeled. You possess an extraordinary capacity for attunement—you feel everything deeply. Your nervous system craves connection, and that hunger is not a flaw. It's the echo of an unmet need learning to find its home.",
    soulQuote: "My depth of feeling is not too much—it's exactly enough for the right person.",
    characteristics: [
      "Heightened subconscious triggers around abandonment.",
      "Your nervous system runs in hypervigilance mode.",
      "Deep attunement to relational dynamics and micro-shifts.",
      "Emotional sensitivity that borders on intuition.",
      "Love language: quality time and reassurance.",
      "You remember every detail because you care that much.",
    ],
    growthTips: [
      "Develop nervous system regulation practices—your body needs to learn safety.",
      "Build emotional sovereignty through solo activities that ground you.",
      "Practice sitting with uncertainty without seeking immediate resolution.",
      "Recognize the difference between intuition and anxiety.",
      "Your capacity for love is beautiful—learn to give it to yourself first.",
    ],
    actionPlan: [
      "Try the '15-Minute Rule': When anxiety spikes, phone in another room. Do one self-nurturing activity before responding.",
      "Work on 'dating yourself'. Your future partner should be the cherry on top, not the whole cake.",
    ],
    color: "bg-[#C4A99B]",
    gradientFrom: "from-[#C4A99B]",
    gradientTo: "to-[#B89485]",
    dimensions: { security: 45, emotionalSensitivity: 95, socialEnergy: 85, intimacyComfort: 60 },
  },
  avoidant: {
    title: "The Sacred Soloist",
    subtitle: "Avoidant Attachment",
    description:
      "Your independence is a fortress built from wisdom. You've learned that relying solely on yourself is safe—and it was, once. But beneath that autonomy lies a nervous system that learned to deactivate rather than reach out. Your growth edge? Discovering that interdependence isn't a threat to your sovereignty.",
    soulQuote: "My independence is my strength, and allowing others in is my evolution.",
    characteristics: [
      "Subconscious deactivation when intimacy approaches.",
      "High nervous system capacity for solitude.",
      "Relational dynamics feel easier at a comfortable distance.",
      "Emotional expression requires deliberate effort.",
      "Freedom is your highest value—and sometimes your shield.",
      "You show love through actions, not words.",
    ],
    growthTips: [
      "Practice 'micro-vulnerability'—small shares that build trust gradually.",
      "Notice when you're creating distance and get curious about the underlying fear.",
      "Challenge the belief that needing others equals weakness.",
      "Develop tolerance for closeness in small, consistent doses.",
      "Your capacity for self-sufficiency is admirable; interdependence is the next level.",
    ],
    actionPlan: [
      "Practice 'Micro-Vulnerability'. Share one real feeling today. It's not losing independence—it's building connection.",
      "Look for 'Safe Spaces' rather than 'Exits'. Your growth lies in staying when things get real.",
    ],
    color: "bg-[#9AABB8]",
    gradientFrom: "from-[#9AABB8]",
    gradientTo: "to-[#7E96A3]",
    dimensions: { security: 55, emotionalSensitivity: 40, socialEnergy: 50, intimacyComfort: 35 },
  },
  disorganized: {
    title: "The Beautiful Paradox",
    subtitle: "Disorganized Attachment",
    description:
      "You contain multitudes that sometimes feel at war. Your nervous system learned that the same people who offered comfort also brought pain—creating a complex dance of 'come here, go away.' This isn't a character flaw; it's an intelligent adaptation. Your path forward is integration, not perfection.",
    soulQuote: "I am learning to trust the rhythm of my own heart, even when it feels uncertain.",
    characteristics: [
      "Subconscious triggers around both intimacy and abandonment.",
      "Nervous system oscillates between hyperactivation and deactivation.",
      "Relational dynamics can feel like emotional weather—unpredictable.",
      "Deep capacity for love intertwined with protective mechanisms.",
      "Intensity feels familiar; calm can feel suspicious.",
      "You're doing profound work just by being here.",
    ],
    growthTips: [
      "Prioritize nervous system regulation—somatic work can be transformative.",
      "Build tolerance for stability; peace is not a prelude to pain.",
      "Work with a trauma-informed therapist to unravel early relational patterns.",
      "Practice radical self-compassion; shame has no place in healing.",
      "Celebrate every moment you choose trust over protection.",
      "You are not broken; you are beautifully adaptive.",
    ],
    actionPlan: [
      "Focus on Nervous System Regulation. Your body often mistakes 'peace' for 'boring'. Lean toward consistency over intensity.",
      "Trust is a slow-build. You don't have to give it all away on day one. Slow is smooth, smooth is fast.",
    ],
    color: "bg-[#C9B1B1]",
    gradientFrom: "from-[#C9B1B1]",
    gradientTo: "to-[#B89999]",
    dimensions: { security: 35, emotionalSensitivity: 90, socialEnergy: 65, intimacyComfort: 40 },
  },
}

export const likertOptions = [
  { value: 1, label: "Not Me At All" },
  { value: 2, label: "Rarely Me" },
  { value: 3, label: "Sometimes" },
  { value: 4, label: "Often Me" },
  { value: 5, label: "This Is So Me" },
]

export const dimensionLabels: Record<keyof DimensionScore, string> = {
  security: "Security Index",
  emotionalSensitivity: "Emotional Sensitivity",
  socialEnergy: "Social Energy",
  intimacyComfort: "Intimacy Comfort",
}
