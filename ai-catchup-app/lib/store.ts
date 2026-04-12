import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface UserProfile {
  id: string
  selectedInterests: string[]
  expertiseLevel: 'beginner' | 'intermediate' | 'expert'
  streak: number
  score: number
  theme: 'light' | 'dark'
  notifications: boolean
  notificationTime: string
  // Fitness tracking
  fitnessScore: number
  currentStreak: number
  lastLoginDate: string
  totalArticlesRead: number
  totalArticlesSaved: number
  categoriesEngaged: string[]
  achievements: string[]
  categoryLastEngaged: Record<string, string>
  fitnessHistory: { date: string; score: number }[]
  // Streak freeze
  lastStreakFreezeDate: string | null
  streakFreezesUsed: number
}

interface ArticleContent {
  type: 'article'
  id: number
  title: string
  summary: string
  source: string
  time: string
  category: string
  engagement: string
  url?: string
  takeaways?: string[]
  read?: boolean
  saved?: boolean
}

interface VideoContent {
  type: 'video'
  id: string
  title: string
  summary: string
  source: string
  time: string
  category: string
  engagement: string
  read?: boolean
  saved?: boolean
  // Video-specific fields
  videoId: string
  channelName: string
  channelUrl: string
  duration: number // seconds
  viewCount: number
  likeCount: number
  commentCount: number
  thumbnail: string
  embedUrl: string
  transcript?: string
}

type ContentItem = ArticleContent | VideoContent

interface AppState {
  // User data
  userProfile: UserProfile
  updateProfile: (updates: Partial<UserProfile>) => void

  // App state
  currentScreen: 'onboarding' | 'home' | 'detail' | 'fitness' | 'settings' | 'saved' | 'leaderboard'
  setCurrentScreen: (screen: 'onboarding' | 'home' | 'detail' | 'fitness' | 'settings' | 'saved' | 'leaderboard') => void
  contentItems: ContentItem[]
  selectedArticle: ArticleContent | VideoContent | null
  setSelectedArticle: (article: ArticleContent | VideoContent | null) => void

  // Content actions
  markArticleRead: (articleId: number) => void
  toggleSaveArticle: (articleId: number) => void
  markVideoWatched: (videoId: string) => void
  toggleSaveVideo: (videoId: string) => void

  // Onboarding
  onboardingComplete: boolean
  completeOnboarding: () => void

  // Fitness actions
  updateFitnessScore: () => void
  recordArticleEngagement: (articleId: number, action: 'read' | 'save' | 'share') => void
  updateStreak: () => void
  useStreakFreeze: () => boolean
  canUseStreakFreeze: () => boolean
  getCoolingCategories: () => string[]
  checkAndUnlockAchievements: () => void

  // Account actions
  resetProgress: () => void
}

const todayISO = () => new Date().toISOString().split('T')[0]

const seedFitnessHistory = () => {
  const seededScores = [62, 65, 68, 71, 73, 74, 75]
  return seededScores.map((score, index) => {
    const d = new Date()
    d.setDate(d.getDate() - (6 - index))
    return { date: d.toISOString().split('T')[0], score }
  })
}

const defaultProfile: UserProfile = {
  id: 'user-1',
  selectedInterests: [],
  expertiseLevel: 'intermediate',
  streak: 8,
  score: 75,
  theme: 'light',
  notifications: true,
  notificationTime: '08:00',
  // Fitness tracking
  fitnessScore: 75,
  currentStreak: 8,
  lastLoginDate: todayISO(),
  totalArticlesRead: 24,
  totalArticlesSaved: 8,
  categoriesEngaged: ['core_ai_technologies', 'industry_applications'],
  achievements: ['early_adopter', 'consistent_reader'],
  categoryLastEngaged: {
    core_ai_technologies: todayISO(),
    industry_applications: todayISO()
  },
  fitnessHistory: seedFitnessHistory(),
  // Streak freeze
  lastStreakFreezeDate: null,
  streakFreezesUsed: 0
}

const mockArticles: ArticleContent[] = [
  {
    type: 'article',
    id: 1,
    title: "Grok-2 released: Multimodal AI with improved reasoning",
    summary: "Multimodal AI model with improved reasoning capabilities and enhanced performance across multiple benchmarks. Features advanced context understanding and real-time adaptation.",
    source: "xAI",
    time: "2 hrs ago",
    category: "core_ai_technologies",
    engagement: "243 views",
    url: "https://x.ai/blog/grok-2",
    takeaways: [
      "Grok-2 scores 87.5% on MMLU, surpassing GPT-4o and Claude 3.5 Sonnet on key benchmarks",
      "New multimodal understanding lets it analyze images, charts, and documents natively",
      "Aurora image generation is integrated directly, enabling text-to-image in the same conversation"
    ],
    read: true
  },
  {
    type: 'article',
    id: 2,
    title: "Vision Transformer improvements for medical imaging",
    summary: "New research shows significant improvements in medical image analysis using enhanced Vision Transformer architectures with attention mechanisms optimized for healthcare applications.",
    source: "ArXiv",
    time: "4 hrs ago",
    category: "industry_applications",
    engagement: "156 views",
    url: "https://arxiv.org/abs/2301.03892",
    takeaways: [
      "ViT-Med achieves 94.3% sensitivity in detecting early-stage tumours, vs. 87% for CNN baselines",
      "Attention maps now provide explainable heatmaps that radiologists can verify in clinical workflows",
      "Fine-tuning on 5,000 labelled scans outperforms models trained on 500,000 with older architectures"
    ]
  },
  {
    type: 'article',
    id: 3,
    title: "AI-powered code review automation",
    summary: "New tools automate code review processes, catching bugs and suggesting improvements with 85% accuracy. Reduces development time and improves code quality across teams.",
    source: "GitHub Blog",
    time: "6 hrs ago",
    category: "business_productivity",
    engagement: "312 views",
    url: "https://github.blog/ai-and-ml/generative-ai/",
    takeaways: [
      "GitHub Copilot code review catches 85% of bugs before human reviewers, cutting review cycles by 40%",
      "Security vulnerability detection now covers OWASP Top 10 with contextual fix suggestions inline",
      "Teams report a 3x faster onboarding for junior developers thanks to AI-generated code explanations"
    ],
    saved: true
  },
  {
    type: 'article',
    id: 4,
    title: "OpenAI GPT-4 Turbo now available",
    summary: "Faster, more efficient GPT-4 variant with improved context window and reduced latency. Perfect for real-time applications and complex reasoning tasks.",
    source: "OpenAI",
    time: "8 hrs ago",
    category: "core_ai_technologies",
    engagement: "1.2k views",
    url: "https://openai.com/blog/new-models-and-developer-products-announced-at-devday",
    takeaways: [
      "128K context window — up from 32K — allows full codebases and lengthy documents in a single prompt",
      "Latency is 3x lower than GPT-4, making real-time voice and interactive apps viable",
      "Input token cost cut by 3x, making large-scale enterprise deployments significantly cheaper"
    ]
  },
  {
    type: 'article',
    id: 5,
    title: "Federated learning breakthrough in healthcare",
    summary: "Novel approach enables training AI models across multiple hospitals without sharing sensitive patient data, maintaining privacy while improving diagnostic accuracy.",
    source: "Nature Medicine",
    time: "10 hrs ago",
    category: "industry_applications",
    engagement: "198 views",
    url: "https://www.nature.com/articles/s41591-021-01614-0",
    takeaways: [
      "Model trained across 20 hospitals achieves diagnostic parity with centralised training — zero patient data shared",
      "Differential privacy guarantees ε < 1.0, meeting HIPAA and GDPR requirements out-of-the-box",
      "Rare disease detection improved 22% because rare cases distributed across hospitals now contribute to a single model"
    ],
    saved: true
  },
  {
    type: 'article',
    id: 6,
    title: "Mixture of Experts: Scaling AI efficiently",
    summary: "Latest advances in sparse transformer architectures enable 10x more efficient scaling. New MoE frameworks achieve state-of-the-art on benchmark tasks with reduced compute requirements.",
    source: "ArXiv",
    time: "1 hr ago",
    category: "core_ai_technologies",
    engagement: "567 views",
    url: "https://arxiv.org/abs/2401.04088",
    takeaways: [
      "Only 2 of 64 experts activate per token, cutting inference FLOPs by 87% vs. dense models of equal capacity",
      "Mixtral 8x7B matches GPT-3.5 quality at a fraction of the serving cost, enabling broad deployment",
      "Router load-balancing losses solve expert collapse — a key failure mode in earlier MoE architectures"
    ]
  },
  {
    type: 'article',
    id: 7,
    title: "AI in financial fraud detection hits 99.2% accuracy",
    summary: "JPMorgan Chase deploys new AI system detecting fraudulent transactions with unprecedented accuracy, saving the banking industry $2.3B annually in prevented losses.",
    source: "VentureBeat",
    time: "3 hrs ago",
    category: "industry_applications",
    engagement: "892 views",
    url: "https://venturebeat.com/ai/how-ai-is-transforming-financial-fraud-detection/",
    takeaways: [
      "Graph neural networks map transaction relationships in real time, catching synthetic identity fraud missed by rules engines",
      "False positive rate dropped from 4.2% to 0.3%, saving customers from blocked legitimate transactions",
      "Model retrains daily on new fraud patterns, adapting to adversarial attacks within 24 hours"
    ],
    read: true
  },
  {
    type: 'article',
    id: 8,
    title: "Enterprise AI adoption reaches 71% in 2026",
    summary: "New McKinsey survey shows AI implementation across enterprises is accelerating. Companies report 40% productivity gains while facing challenges with data quality and talent.",
    source: "McKinsey",
    time: "5 hrs ago",
    category: "business_productivity",
    engagement: "1.5k views",
    url: "https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai",
    takeaways: [
      "71% of enterprises now use AI in at least one business function, up from 55% in 2023",
      "Top barrier is not technology — it's data quality and governance, cited by 63% of respondents",
      "Companies that embed AI into core workflows (not pilots) report 40% productivity gains vs. 8% for pilots"
    ]
  },
  {
    type: 'article',
    id: 9,
    title: "Generative AI for music composition: Tools and ethics",
    summary: "Leading AI music tools like AIVA and Amper now generate full orchestral scores. Musicians debate copyright, authenticity, and the role of human creativity in the AI era.",
    source: "Wired",
    time: "7 hrs ago",
    category: "creative_media",
    engagement: "445 views",
    url: "https://www.wired.com/story/generative-ai-music-copyright/",
    takeaways: [
      "AIVA and Suno can generate commercially viable tracks in minutes, but training data ownership remains legally unresolved",
      "SAG-AFTRA's new AI music guidelines require explicit consent and royalty sharing when artist likenesses are trained on",
      "Hybrid human-AI workflows (AI for instrumentation, human for melody/lyrics) are emerging as the accepted creative middle ground"
    ]
  },
  {
    type: 'article',
    id: 10,
    title: "AI art tools win major design competitions",
    summary: "Midjourney and Runway ML-generated designs win international art and design competitions. Winners debate whether to credit AI tools and spark conversations about artistic authorship.",
    source: "Design Week",
    time: "9 hrs ago",
    category: "creative_media",
    engagement: "678 views",
    url: "https://www.designweek.co.uk/issues/ai-in-design/",
    takeaways: [
      "Midjourney v6 entries claimed two Gold awards at D&AD 2025, sparking rule reviews across major competitions",
      "Judges could not reliably distinguish AI-assisted work from traditional digital design in blind evaluations",
      "Most competition bodies now require disclosure of AI tool usage, with separate judging categories under discussion"
    ],
    saved: true
  },
  {
    type: 'article',
    id: 11,
    title: "Quantum-inspired algorithms yield 30% speedup",
    summary: "Researchers at MIT develop new quantum-inspired classical algorithms achieving 30% speedup on optimization problems. Breakthrough could accelerate AI training pipelines.",
    source: "MIT News",
    time: "11 hrs ago",
    category: "research_science",
    engagement: "234 views",
    url: "https://news.mit.edu/topic/artificial-intelligence2",
    takeaways: [
      "Quantum-inspired tensor networks cut matrix multiplication cost, achieving 30% speedup without quantum hardware",
      "The approach works on standard GPUs today, making it immediately deployable in production AI training pipelines",
      "Benchmark tests on LLM pre-training show 18% wall-clock time reduction with no accuracy regression"
    ]
  },
  {
    type: 'article',
    id: 12,
    title: "Protein folding AI discovers 100,000+ new structures",
    summary: "AlphaFold3 expansion predicts structure of over 100 million known proteins, unlocking potential for drug discovery. Researchers celebrate breakthroughs in understanding protein interactions.",
    source: "Nature",
    time: "1 day ago",
    category: "research_science",
    engagement: "2.1k views",
    url: "https://www.nature.com/articles/s41586-024-07487-w",
    takeaways: [
      "AlphaFold3 predicts protein-DNA, protein-RNA, and protein-ligand interactions — not just protein structure alone",
      "Drug target identification that previously took years now takes days, with 3 new drug candidates already in preclinical trials",
      "The full database of 100M+ structures is freely accessible to academic researchers via the EMBL-EBI portal"
    ],
    read: true
  },
  {
    type: 'article',
    id: 13,
    title: "EU AI Act enforcement begins: First penalties issued",
    summary: "European Commission issues €500M in penalties to tech companies for non-compliance with new AI Act. Experts predict global regulatory wave to follow.",
    source: "Reuters",
    time: "12 hrs ago",
    category: "ethics_policy",
    engagement: "956 views",
    url: "https://www.reuters.com/technology/eu-ai-act-enters-into-force/",
    takeaways: [
      "High-risk AI systems (hiring, credit scoring, biometrics) now require mandatory conformity assessments before EU deployment",
      "€500M in fines issued to three companies for operating prohibited AI practices including real-time public biometric surveillance",
      "US and UK regulators are watching closely — analysts expect similar frameworks in both markets by 2027"
    ]
  },
  {
    type: 'article',
    id: 14,
    title: "AI bias in hiring: New research reveals systemic issues",
    summary: "Stanford study finds major AI hiring tools exhibit consistent gender and racial biases. Calls for independent auditing and transparency in AI-powered recruitment.",
    source: "Stanford HAI",
    time: "18 hrs ago",
    category: "ethics_policy",
    engagement: "1.8k views",
    url: "https://hai.stanford.edu/news/ai-hiring-tools-bias",
    takeaways: [
      "Audit of 10 major AI hiring platforms found all 10 showed statistically significant gender bias in resume ranking",
      "Bias persists even after names are removed — proxy signals like university names and zip codes encode demographic information",
      "Researchers recommend mandatory third-party bias audits, with results published publicly before enterprise deployment"
    ],
    saved: true
  }
]

const mockVideos: VideoContent[] = [
  {
    type: 'video',
    id: 'yt-1',
    title: "The Future of Multimodal AI: Grok-2 Deep Dive",
    summary: "Comprehensive analysis of xAI's Grok-2 model capabilities, including multimodal processing, reasoning improvements, and real-world applications.",
    source: "YouTube",
    time: "3 hrs ago",
    category: "core_ai_technologies",
    engagement: "12k views",
    videoId: 'dQw4w9WgXcQ',
    channelName: 'AI Explained',
    channelUrl: 'https://youtube.com/@AIExplained',
    duration: 1847,
    viewCount: 12000,
    likeCount: 850,
    commentCount: 127,
    thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    read: true
  },
  {
    type: 'video',
    id: 'yt-2',
    title: "Vision Transformers in Medical Imaging: Breakthrough Results",
    summary: "Latest research on Vision Transformer applications in radiology and medical diagnosis, with case studies from leading hospitals.",
    source: "YouTube",
    time: "5 hrs ago",
    category: "industry_applications",
    engagement: "8.5k views",
    videoId: '9bZkp7q19f0',
    channelName: 'Medical AI Research',
    channelUrl: 'https://youtube.com/@MedicalAIResearch',
    duration: 2156,
    viewCount: 8500,
    likeCount: 623,
    commentCount: 89,
    thumbnail: 'https://img.youtube.com/vi/9bZkp7q19f0/maxresdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/9bZkp7q19f0'
  },
  {
    type: 'video',
    id: 'yt-3',
    title: "AI Code Review: From Theory to Production",
    summary: "How AI-powered code review tools are transforming software development workflows, with demos and best practices.",
    source: "YouTube",
    time: "7 hrs ago",
    category: "business_productivity",
    engagement: "15k views",
    videoId: 'J---aiyznGQ',
    channelName: 'DevOps Insights',
    channelUrl: 'https://youtube.com/@DevOpsInsights',
    duration: 1623,
    viewCount: 15000,
    likeCount: 1247,
    commentCount: 203,
    thumbnail: 'https://img.youtube.com/vi/J---aiyznGQ/maxresdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/J---aiyznGQ'
  },
  {
    type: 'video',
    id: 'yt-4',
    title: "How I Use AI for Creative Writing and Storytelling",
    summary: "Author explores AI tools for drafting, editing, and ideation. Discusses workflow integration, creative control, and the future of collaborative AI-human writing.",
    source: "YouTube",
    time: "2 hrs ago",
    category: "creative_media",
    engagement: "5.2k views",
    videoId: 'abc123def45',
    channelName: 'The Creative AI',
    channelUrl: 'https://youtube.com/@TheCreativeAI',
    duration: 1204,
    viewCount: 5200,
    likeCount: 412,
    commentCount: 67,
    thumbnail: 'https://img.youtube.com/vi/abc123def45/maxresdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/abc123def45',
    saved: true
  },
  {
    type: 'video',
    id: 'yt-5',
    title: "AlphaFold3: Predicting Protein Interactions at Scale",
    summary: "DeepMind researchers present AlphaFold3 expansion predicting structure of 100M proteins. Implications for drug discovery, materials science, and structural biology.",
    source: "YouTube",
    time: "8 hrs ago",
    category: "research_science",
    engagement: "18k views",
    videoId: 'ghi789jkl012',
    channelName: 'DeepMind',
    channelUrl: 'https://youtube.com/@DeepMind',
    duration: 2847,
    viewCount: 18000,
    likeCount: 1652,
    commentCount: 298,
    thumbnail: 'https://img.youtube.com/vi/ghi789jkl012/maxresdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/ghi789jkl012',
    read: true
  },
  {
    type: 'video',
    id: 'yt-6',
    title: "The AI Ethics Crisis: Bias, Privacy, and Regulation",
    summary: "Panel discussion featuring AI ethicists, regulators, and industry leaders debate the urgent challenges facing AI deployment. Bold takes on the EU AI Act and corporate accountability.",
    source: "YouTube",
    time: "12 hrs ago",
    category: "ethics_policy",
    engagement: "24k views",
    videoId: 'mno345pqr678',
    channelName: 'AI Policy Matters',
    channelUrl: 'https://youtube.com/@AIPolicyMatters',
    duration: 3456,
    viewCount: 24000,
    likeCount: 2100,
    commentCount: 541,
    thumbnail: 'https://img.youtube.com/vi/mno345pqr678/maxresdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/mno345pqr678',
    saved: true
  }
]

const mockContentItems: ContentItem[] = [...mockArticles, ...mockVideos]

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // User data
      userProfile: defaultProfile,
      updateProfile: (updates) =>
        set((state) => ({
          userProfile: { ...state.userProfile, ...updates }
        })),

      // App state
      currentScreen: 'onboarding',
      setCurrentScreen: (screen) => set({ currentScreen: screen }),

      // Content
      contentItems: mockContentItems,
      selectedArticle: null,
      setSelectedArticle: (article) => set({ selectedArticle: article }),

      // Content actions
      markArticleRead: (articleId: number) => set((state) => {
        const updatedItems = state.contentItems.map(item =>
          item.type === 'article' && item.id === articleId
            ? { ...item, read: true }
            : item
        )
        const article = state.contentItems.find(item => item.type === 'article' && item.id === articleId)
        const today = todayISO()
        const newState = {
          contentItems: updatedItems,
          userProfile: {
            ...state.userProfile,
            totalArticlesRead: state.userProfile.totalArticlesRead + 1,
            categoriesEngaged: article && Array.isArray(state.userProfile.categoriesEngaged) && !state.userProfile.categoriesEngaged.includes(article.category)
              ? [...state.userProfile.categoriesEngaged, article.category]
              : (Array.isArray(state.userProfile.categoriesEngaged) ? state.userProfile.categoriesEngaged : []),
            categoryLastEngaged: article
              ? {
                  ...(state.userProfile.categoryLastEngaged || {}),
                  [article.category]: today
                }
              : (state.userProfile.categoryLastEngaged || {})
          }
        }
        // Trigger fitness score update
        setTimeout(() => get().updateFitnessScore(), 0)
        // Also check achievements
        setTimeout(() => get().checkAndUnlockAchievements(), 0)
        return newState
      }),
      toggleSaveArticle: (articleId: number) => set((state) => {
        const updatedItems = state.contentItems.map(item =>
          item.type === 'article' && item.id === articleId
            ? { ...item, saved: !item.saved }
            : item
        )
        const article = state.contentItems.find(item => item.type === 'article' && item.id === articleId)
        const isSaving = !state.contentItems.find(item => item.type === 'article' && item.id === articleId)?.saved
        const newState = {
          contentItems: updatedItems,
          userProfile: {
            ...state.userProfile,
            totalArticlesSaved: isSaving
              ? state.userProfile.totalArticlesSaved + 1
              : Math.max(0, state.userProfile.totalArticlesSaved - 1)
          }
        }
        // Trigger fitness score update
        setTimeout(() => get().updateFitnessScore(), 0)
        // Also check achievements
        setTimeout(() => get().checkAndUnlockAchievements(), 0)
        return newState
      }),

      // Onboarding
      onboardingComplete: false,
      completeOnboarding: () => set({ onboardingComplete: true, currentScreen: 'home' }),

      // Fitness actions
      updateFitnessScore: () => set((state) => {
        const profile = state.userProfile

        // Calculate engagement depth (0-25 points)
        // Based on articles read and saved
        const engagementDepth = Math.min(25, (profile.totalArticlesRead * 2) + (profile.totalArticlesSaved * 3))

        // Calculate category coverage (0-20 points)
        // Based on unique categories engaged
        const categoryCoverage = Math.min(20, (Array.isArray(profile.categoriesEngaged) ? profile.categoriesEngaged.length : 0) * 4)

        // Calculate consistency (0-30 points)
        // Based on current streak
        const consistency = Math.min(30, profile.currentStreak * 3)

        // Calculate breadth (0-25 points)
        // Based on variety of engagement
        const breadth = Math.min(25, (profile.totalArticlesRead + profile.totalArticlesSaved) * 0.5)

        // Total fitness score (0-100)
        const totalScore = Math.min(100, engagementDepth + categoryCoverage + consistency + breadth)
        const scoreRounded = Math.round(totalScore)
        const today = todayISO()
        const existingHistory = Array.isArray(profile.fitnessHistory) ? [...profile.fitnessHistory] : []
        const existingIndex = existingHistory.findIndex((entry) => entry.date === today)
        if (existingIndex >= 0) {
          existingHistory[existingIndex] = { ...existingHistory[existingIndex], score: scoreRounded }
        } else {
          existingHistory.push({ date: today, score: scoreRounded })
        }

        const newProfile = {
          ...profile,
          fitnessScore: scoreRounded,
          fitnessHistory: existingHistory.filter(e => Number.isFinite(e.score)).slice(-7)
        }

        // Check for new achievements
        setTimeout(() => get().checkAndUnlockAchievements(), 0)

        return {
          userProfile: newProfile
        }
      }),

      recordArticleEngagement: (articleId, action) => set((state) => {
        // Additional engagement tracking for future use
        console.log(`Article ${articleId} ${action} recorded`)
        // Trigger fitness score update
        setTimeout(() => get().updateFitnessScore(), 0)
        return state
      }),

      markVideoWatched: (videoId: string) => set((state) => {
        // Guard: only fire once per session — skip if already watched
        const alreadyWatched = state.contentItems.find(item => item.type === 'video' && item.id === videoId)?.read
        if (alreadyWatched) return state

        const updatedItems = state.contentItems.map(item =>
          item.type === 'video' && item.id === videoId
            ? { ...item, read: true }
            : item
        )
        const video = state.contentItems.find(item => item.type === 'video' && item.id === videoId)
        const today = todayISO()
        const newState = {
          contentItems: updatedItems,
          userProfile: {
            ...state.userProfile,
            totalArticlesRead: state.userProfile.totalArticlesRead + 1, // Videos count as articles for fitness
            categoriesEngaged: video && Array.isArray(state.userProfile.categoriesEngaged) && !state.userProfile.categoriesEngaged.includes(video.category)
              ? [...state.userProfile.categoriesEngaged, video.category]
              : (Array.isArray(state.userProfile.categoriesEngaged) ? state.userProfile.categoriesEngaged : []),
            categoryLastEngaged: video
              ? {
                  ...(state.userProfile.categoryLastEngaged || {}),
                  [video.category]: today
                }
              : (state.userProfile.categoryLastEngaged || {})
          }
        }
        // Trigger fitness score update
        setTimeout(() => get().updateFitnessScore(), 0)
        // Also check achievements
        setTimeout(() => get().checkAndUnlockAchievements(), 0)
        return newState
      }),

      toggleSaveVideo: (videoId: string) => set((state) => {
        const updatedItems = state.contentItems.map(item =>
          item.type === 'video' && item.id === videoId
            ? { ...item, saved: !item.saved }
            : item
        )
        const video = state.contentItems.find(item => item.type === 'video' && item.id === videoId)
        const isSaving = !state.contentItems.find(item => item.type === 'video' && item.id === videoId)?.saved
        const newState = {
          contentItems: updatedItems,
          userProfile: {
            ...state.userProfile,
            totalArticlesSaved: isSaving
              ? state.userProfile.totalArticlesSaved + 1
              : Math.max(0, state.userProfile.totalArticlesSaved - 1)
          }
        }
        // Trigger fitness score update
        setTimeout(() => get().updateFitnessScore(), 0)
        // Also check achievements
        setTimeout(() => get().checkAndUnlockAchievements(), 0)
        return newState
      }),

      updateStreak: () => set((state) => {
        const today = todayISO()
        const lastLogin = state.userProfile.lastLoginDate

        let newStreak = state.userProfile.currentStreak
        if (lastLogin !== today) {
          // Check if it's consecutive day
          const lastLoginDate = new Date(lastLogin)
          const todayDate = new Date(today)
          // Guard: invalid date string (corrupted localStorage) — treat as new day, preserve streak
          if (!isFinite(lastLoginDate.getTime())) {
            return { userProfile: { ...state.userProfile, lastLoginDate: today } }
          }
          const diffTime = todayDate.getTime() - lastLoginDate.getTime()
          const diffDays = diffTime / (1000 * 3600 * 24)

          if (diffDays === 1) {
            newStreak += 1
          } else if (diffDays > 1) {
            // Check if streak freeze was used recently (within the gap period)
            const lastFreeze = state.userProfile.lastStreakFreezeDate
            if (lastFreeze) {
              const lastFreezeDate = new Date(lastFreeze)
              const daysSinceFreeze = (todayDate.getTime() - lastFreezeDate.getTime()) / (1000 * 3600 * 24)

              // If freeze was used within the gap period, maintain streak
              if (daysSinceFreeze <= diffDays && daysSinceFreeze > 0) {
                newStreak = state.userProfile.currentStreak // Maintain current streak
              } else {
                newStreak = 1 // Reset streak
              }
            } else {
              newStreak = 1 // Reset streak
            }
          }
        }

        const newProfile = {
          ...state.userProfile,
          currentStreak: newStreak,
          lastLoginDate: today
        }

        // Check for new achievements after streak update
        setTimeout(() => get().checkAndUnlockAchievements(), 0)

        return {
          userProfile: newProfile
        }
      }),

      useStreakFreeze: () => {
        const state = get()
        if (!state.canUseStreakFreeze()) {
          return false
        }

        set((currentState) => ({
          userProfile: {
            ...currentState.userProfile,
            lastStreakFreezeDate: todayISO(),
            streakFreezesUsed: currentState.userProfile.streakFreezesUsed + 1,
            currentStreak: Math.max(1, currentState.userProfile.currentStreak) // Ensure minimum streak of 1
          }
        }))
        // Check achievements after using freeze
        setTimeout(() => get().checkAndUnlockAchievements(), 0)
        return true
      },

      canUseStreakFreeze: () => {
        const state = get()
        const today = todayISO()
        const lastFreeze = state.userProfile.lastStreakFreezeDate

        // Can use freeze if:
        // 1. Haven't used more than 1 freeze this month
        // 2. Last freeze was not today
        // 3. Have used less than 1 freeze total (for now, can expand later)

        if (state.userProfile.streakFreezesUsed >= 1) {
          return false
        }

        if (lastFreeze === today) {
          return false
        }

        return true
      },

      getCoolingCategories: () => {
        const state = get()
        const selectedInterests = Array.isArray(state.userProfile.selectedInterests)
          ? state.userProfile.selectedInterests
          : []
        const categoryLastEngaged = state.userProfile.categoryLastEngaged || {}
        const now = Date.now()
        const sevenDaysMs = 7 * 24 * 60 * 60 * 1000

        return selectedInterests.filter((categoryId) => {
          const lastEngaged = categoryLastEngaged[categoryId]
          if (!lastEngaged) {
            return true
          }
          const lastTime = new Date(lastEngaged).getTime()
          if (!Number.isFinite(lastTime)) {
            return true
          }
          return now - lastTime > sevenDaysMs
        })
      },

      checkAndUnlockAchievements: () => set((state) => {
        const profile = state.userProfile
        const currentAchievements = Array.isArray(profile.achievements) ? profile.achievements : []
        const newAchievements = [...currentAchievements]

        // Achievement definitions
        const achievementCriteria = {
          'first_steps': profile.totalArticlesRead >= 1,
          'early_adopter': profile.totalArticlesRead >= 5,
          'consistent_reader': profile.currentStreak >= 7,
          'knowledge_seeker': profile.totalArticlesRead >= 25,
          'category_explorer': (Array.isArray(profile.categoriesEngaged) ? profile.categoriesEngaged.length : 0) >= 3,
          'streak_master': profile.currentStreak >= 30,
          'fitness_champion': profile.fitnessScore >= 90,
          'balanced_explorer': (Array.isArray(profile.categoriesEngaged) ? profile.categoriesEngaged.length : 0) >= 6 && profile.fitnessScore >= 75,
          'dedicated_scholar': profile.totalArticlesRead >= 100,
          'streak_freeze_used': profile.streakFreezesUsed >= 1
        }

        // Check each achievement
        Object.entries(achievementCriteria).forEach(([achievement, criteria]) => {
          if (criteria && !newAchievements.includes(achievement)) {
            newAchievements.push(achievement)
          }
        })

        return {
          userProfile: {
            ...profile,
            achievements: newAchievements
          }
        }
      }),

      resetProgress: () => {
        try { localStorage.removeItem('userName') } catch {}
        set({
          userProfile: {
            ...defaultProfile,
            selectedInterests: []
          },
          contentItems: mockContentItems,
          onboardingComplete: false,
          currentScreen: 'onboarding'
        })
      }
    }),
    {
      name: 'ai-catchup-storage',
      partialize: (state) => ({
        userProfile: state.userProfile,
        onboardingComplete: state.onboardingComplete,
        currentScreen: state.currentScreen,
        contentItems: state.contentItems
      }),
      // Migration to ensure new fields are properly initialized
      migrate: (persistedState: any, version: number) => {
        if (persistedState && persistedState.userProfile) {
          // Ensure all new fitness fields exist
          persistedState.userProfile = {
            ...defaultProfile,
            ...persistedState.userProfile,
            // Ensure arrays are initialized if they don't exist
            achievements: persistedState.userProfile.achievements || [],
            categoriesEngaged: persistedState.userProfile.categoriesEngaged || [],
            selectedInterests: persistedState.userProfile.selectedInterests || [],
            // Ensure streak freeze fields exist
            lastStreakFreezeDate: persistedState.userProfile.lastStreakFreezeDate || null,
            streakFreezesUsed: persistedState.userProfile.streakFreezesUsed || 0,
            categoryLastEngaged: persistedState.userProfile.categoryLastEngaged || {},
            fitnessHistory: persistedState.userProfile.fitnessHistory || seedFitnessHistory(),
            // Ensure expertiseLevel is valid after migration
            expertiseLevel: (
              ['beginner', 'intermediate', 'expert'].includes(persistedState.userProfile.expertiseLevel)
                ? persistedState.userProfile.expertiseLevel
                : 'intermediate'
            ) as 'beginner' | 'intermediate' | 'expert'
          }
        }
        return persistedState
      }
    }
  )
)