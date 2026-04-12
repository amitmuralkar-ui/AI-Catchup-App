module.exports = [
"[project]/lib/store.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useAppStore",
    ()=>useAppStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/zustand/esm/react.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$middleware$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/zustand/esm/middleware.mjs [app-ssr] (ecmascript)");
;
;
const todayISO = ()=>new Date().toISOString().split('T')[0];
const seedFitnessHistory = ()=>{
    const seededScores = [
        62,
        65,
        68,
        71,
        73,
        74,
        75
    ];
    return seededScores.map((score, index)=>{
        const d = new Date();
        d.setDate(d.getDate() - (6 - index));
        return {
            date: d.toISOString().split('T')[0],
            score
        };
    });
};
const defaultProfile = {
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
    categoriesEngaged: [
        'core_ai_technologies',
        'industry_applications'
    ],
    achievements: [
        'early_adopter',
        'consistent_reader'
    ],
    categoryLastEngaged: {
        core_ai_technologies: todayISO(),
        industry_applications: todayISO()
    },
    fitnessHistory: seedFitnessHistory(),
    // Streak freeze
    lastStreakFreezeDate: null,
    streakFreezesUsed: 0
};
const mockArticles = [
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
];
const mockVideos = [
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
];
const mockContentItems = [
    ...mockArticles,
    ...mockVideos
];
const useAppStore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["create"])()((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$middleware$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["persist"])((set, get)=>({
        // User data
        userProfile: defaultProfile,
        updateProfile: (updates)=>set((state)=>({
                    userProfile: {
                        ...state.userProfile,
                        ...updates
                    }
                })),
        // App state
        currentScreen: 'onboarding',
        setCurrentScreen: (screen)=>set({
                currentScreen: screen
            }),
        // Content
        contentItems: mockContentItems,
        selectedArticle: null,
        setSelectedArticle: (article)=>set({
                selectedArticle: article
            }),
        // Content actions
        markArticleRead: (articleId)=>set((state)=>{
                const updatedItems = state.contentItems.map((item)=>item.type === 'article' && item.id === articleId ? {
                        ...item,
                        read: true
                    } : item);
                const article = state.contentItems.find((item)=>item.type === 'article' && item.id === articleId);
                const today = todayISO();
                const newState = {
                    contentItems: updatedItems,
                    userProfile: {
                        ...state.userProfile,
                        totalArticlesRead: state.userProfile.totalArticlesRead + 1,
                        categoriesEngaged: article && Array.isArray(state.userProfile.categoriesEngaged) && !state.userProfile.categoriesEngaged.includes(article.category) ? [
                            ...state.userProfile.categoriesEngaged,
                            article.category
                        ] : Array.isArray(state.userProfile.categoriesEngaged) ? state.userProfile.categoriesEngaged : [],
                        categoryLastEngaged: article ? {
                            ...state.userProfile.categoryLastEngaged || {},
                            [article.category]: today
                        } : state.userProfile.categoryLastEngaged || {}
                    }
                };
                // Trigger fitness score update
                setTimeout(()=>get().updateFitnessScore(), 0);
                // Also check achievements
                setTimeout(()=>get().checkAndUnlockAchievements(), 0);
                return newState;
            }),
        toggleSaveArticle: (articleId)=>set((state)=>{
                const updatedItems = state.contentItems.map((item)=>item.type === 'article' && item.id === articleId ? {
                        ...item,
                        saved: !item.saved
                    } : item);
                const article = state.contentItems.find((item)=>item.type === 'article' && item.id === articleId);
                const isSaving = !state.contentItems.find((item)=>item.type === 'article' && item.id === articleId)?.saved;
                const newState = {
                    contentItems: updatedItems,
                    userProfile: {
                        ...state.userProfile,
                        totalArticlesSaved: isSaving ? state.userProfile.totalArticlesSaved + 1 : Math.max(0, state.userProfile.totalArticlesSaved - 1)
                    }
                };
                // Trigger fitness score update
                setTimeout(()=>get().updateFitnessScore(), 0);
                // Also check achievements
                setTimeout(()=>get().checkAndUnlockAchievements(), 0);
                return newState;
            }),
        // Onboarding
        onboardingComplete: false,
        completeOnboarding: ()=>set({
                onboardingComplete: true,
                currentScreen: 'home'
            }),
        // Fitness actions
        updateFitnessScore: ()=>set((state)=>{
                const profile = state.userProfile;
                // Calculate engagement depth (0-25 points)
                // Based on articles read and saved
                const engagementDepth = Math.min(25, profile.totalArticlesRead * 2 + profile.totalArticlesSaved * 3);
                // Calculate category coverage (0-20 points)
                // Based on unique categories engaged
                const categoryCoverage = Math.min(20, (Array.isArray(profile.categoriesEngaged) ? profile.categoriesEngaged.length : 0) * 4);
                // Calculate consistency (0-30 points)
                // Based on current streak
                const consistency = Math.min(30, profile.currentStreak * 3);
                // Calculate breadth (0-25 points)
                // Based on variety of engagement
                const breadth = Math.min(25, (profile.totalArticlesRead + profile.totalArticlesSaved) * 0.5);
                // Total fitness score (0-100)
                const totalScore = Math.min(100, engagementDepth + categoryCoverage + consistency + breadth);
                const scoreRounded = Math.round(totalScore);
                const today = todayISO();
                const existingHistory = Array.isArray(profile.fitnessHistory) ? [
                    ...profile.fitnessHistory
                ] : [];
                const existingIndex = existingHistory.findIndex((entry)=>entry.date === today);
                if (existingIndex >= 0) {
                    existingHistory[existingIndex] = {
                        ...existingHistory[existingIndex],
                        score: scoreRounded
                    };
                } else {
                    existingHistory.push({
                        date: today,
                        score: scoreRounded
                    });
                }
                const newProfile = {
                    ...profile,
                    fitnessScore: scoreRounded,
                    fitnessHistory: existingHistory.filter((e)=>Number.isFinite(e.score)).slice(-7)
                };
                // Check for new achievements
                setTimeout(()=>get().checkAndUnlockAchievements(), 0);
                return {
                    userProfile: newProfile
                };
            }),
        recordArticleEngagement: (articleId, action)=>set((state)=>{
                // Additional engagement tracking for future use
                console.log(`Article ${articleId} ${action} recorded`);
                // Trigger fitness score update
                setTimeout(()=>get().updateFitnessScore(), 0);
                return state;
            }),
        markVideoWatched: (videoId)=>set((state)=>{
                // Guard: only fire once per session — skip if already watched
                const alreadyWatched = state.contentItems.find((item)=>item.type === 'video' && item.id === videoId)?.read;
                if (alreadyWatched) return state;
                const updatedItems = state.contentItems.map((item)=>item.type === 'video' && item.id === videoId ? {
                        ...item,
                        read: true
                    } : item);
                const video = state.contentItems.find((item)=>item.type === 'video' && item.id === videoId);
                const today = todayISO();
                const newState = {
                    contentItems: updatedItems,
                    userProfile: {
                        ...state.userProfile,
                        totalArticlesRead: state.userProfile.totalArticlesRead + 1,
                        categoriesEngaged: video && Array.isArray(state.userProfile.categoriesEngaged) && !state.userProfile.categoriesEngaged.includes(video.category) ? [
                            ...state.userProfile.categoriesEngaged,
                            video.category
                        ] : Array.isArray(state.userProfile.categoriesEngaged) ? state.userProfile.categoriesEngaged : [],
                        categoryLastEngaged: video ? {
                            ...state.userProfile.categoryLastEngaged || {},
                            [video.category]: today
                        } : state.userProfile.categoryLastEngaged || {}
                    }
                };
                // Trigger fitness score update
                setTimeout(()=>get().updateFitnessScore(), 0);
                // Also check achievements
                setTimeout(()=>get().checkAndUnlockAchievements(), 0);
                return newState;
            }),
        toggleSaveVideo: (videoId)=>set((state)=>{
                const updatedItems = state.contentItems.map((item)=>item.type === 'video' && item.id === videoId ? {
                        ...item,
                        saved: !item.saved
                    } : item);
                const video = state.contentItems.find((item)=>item.type === 'video' && item.id === videoId);
                const isSaving = !state.contentItems.find((item)=>item.type === 'video' && item.id === videoId)?.saved;
                const newState = {
                    contentItems: updatedItems,
                    userProfile: {
                        ...state.userProfile,
                        totalArticlesSaved: isSaving ? state.userProfile.totalArticlesSaved + 1 : Math.max(0, state.userProfile.totalArticlesSaved - 1)
                    }
                };
                // Trigger fitness score update
                setTimeout(()=>get().updateFitnessScore(), 0);
                // Also check achievements
                setTimeout(()=>get().checkAndUnlockAchievements(), 0);
                return newState;
            }),
        updateStreak: ()=>set((state)=>{
                const today = todayISO();
                const lastLogin = state.userProfile.lastLoginDate;
                let newStreak = state.userProfile.currentStreak;
                if (lastLogin !== today) {
                    // Check if it's consecutive day
                    const lastLoginDate = new Date(lastLogin);
                    const todayDate = new Date(today);
                    // Guard: invalid date string (corrupted localStorage) — treat as new day, preserve streak
                    if (!isFinite(lastLoginDate.getTime())) {
                        return {
                            userProfile: {
                                ...state.userProfile,
                                lastLoginDate: today
                            }
                        };
                    }
                    const diffTime = todayDate.getTime() - lastLoginDate.getTime();
                    const diffDays = diffTime / (1000 * 3600 * 24);
                    if (diffDays === 1) {
                        newStreak += 1;
                    } else if (diffDays > 1) {
                        // Check if streak freeze was used recently (within the gap period)
                        const lastFreeze = state.userProfile.lastStreakFreezeDate;
                        if (lastFreeze) {
                            const lastFreezeDate = new Date(lastFreeze);
                            const daysSinceFreeze = (todayDate.getTime() - lastFreezeDate.getTime()) / (1000 * 3600 * 24);
                            // If freeze was used within the gap period, maintain streak
                            if (daysSinceFreeze <= diffDays && daysSinceFreeze > 0) {
                                newStreak = state.userProfile.currentStreak; // Maintain current streak
                            } else {
                                newStreak = 1; // Reset streak
                            }
                        } else {
                            newStreak = 1; // Reset streak
                        }
                    }
                }
                const newProfile = {
                    ...state.userProfile,
                    currentStreak: newStreak,
                    lastLoginDate: today
                };
                // Check for new achievements after streak update
                setTimeout(()=>get().checkAndUnlockAchievements(), 0);
                return {
                    userProfile: newProfile
                };
            }),
        useStreakFreeze: ()=>{
            const state = get();
            if (!state.canUseStreakFreeze()) {
                return false;
            }
            set((currentState)=>({
                    userProfile: {
                        ...currentState.userProfile,
                        lastStreakFreezeDate: todayISO(),
                        streakFreezesUsed: currentState.userProfile.streakFreezesUsed + 1,
                        currentStreak: Math.max(1, currentState.userProfile.currentStreak) // Ensure minimum streak of 1
                    }
                }));
            // Check achievements after using freeze
            setTimeout(()=>get().checkAndUnlockAchievements(), 0);
            return true;
        },
        canUseStreakFreeze: ()=>{
            const state = get();
            const today = todayISO();
            const lastFreeze = state.userProfile.lastStreakFreezeDate;
            // Can use freeze if:
            // 1. Haven't used more than 1 freeze this month
            // 2. Last freeze was not today
            // 3. Have used less than 1 freeze total (for now, can expand later)
            if (state.userProfile.streakFreezesUsed >= 1) {
                return false;
            }
            if (lastFreeze === today) {
                return false;
            }
            return true;
        },
        getCoolingCategories: ()=>{
            const state = get();
            const selectedInterests = Array.isArray(state.userProfile.selectedInterests) ? state.userProfile.selectedInterests : [];
            const categoryLastEngaged = state.userProfile.categoryLastEngaged || {};
            const now = Date.now();
            const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
            return selectedInterests.filter((categoryId)=>{
                const lastEngaged = categoryLastEngaged[categoryId];
                if (!lastEngaged) {
                    return true;
                }
                const lastTime = new Date(lastEngaged).getTime();
                if (!Number.isFinite(lastTime)) {
                    return true;
                }
                return now - lastTime > sevenDaysMs;
            });
        },
        checkAndUnlockAchievements: ()=>set((state)=>{
                const profile = state.userProfile;
                const currentAchievements = Array.isArray(profile.achievements) ? profile.achievements : [];
                const newAchievements = [
                    ...currentAchievements
                ];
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
                };
                // Check each achievement
                Object.entries(achievementCriteria).forEach(([achievement, criteria])=>{
                    if (criteria && !newAchievements.includes(achievement)) {
                        newAchievements.push(achievement);
                    }
                });
                return {
                    userProfile: {
                        ...profile,
                        achievements: newAchievements
                    }
                };
            }),
        resetProgress: ()=>{
            try {
                localStorage.removeItem('userName');
            } catch  {}
            set({
                userProfile: {
                    ...defaultProfile,
                    selectedInterests: []
                },
                contentItems: mockContentItems,
                onboardingComplete: false,
                currentScreen: 'onboarding'
            });
        }
    }), {
    name: 'ai-catchup-storage',
    partialize: (state)=>({
            userProfile: state.userProfile,
            onboardingComplete: state.onboardingComplete,
            currentScreen: state.currentScreen,
            contentItems: state.contentItems
        }),
    // Migration to ensure new fields are properly initialized
    migrate: (persistedState, version)=>{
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
                expertiseLevel: [
                    'beginner',
                    'intermediate',
                    'expert'
                ].includes(persistedState.userProfile.expertiseLevel) ? persistedState.userProfile.expertiseLevel : 'intermediate'
            };
        }
        return persistedState;
    }
}));
}),
"[project]/components/OnboardingScreen.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>OnboardingScreen
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/store.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
const INTERESTS = [
    {
        id: 'core_ai_technologies',
        label: 'Core AI & Models',
        description: 'Architectures, benchmarks, model releases'
    },
    {
        id: 'industry_applications',
        label: 'Industry Applications',
        description: 'Healthcare, finance, transportation and more'
    },
    {
        id: 'business_productivity',
        label: 'Business & Productivity',
        description: 'Enterprise tools, workflow automation'
    },
    {
        id: 'creative_media',
        label: 'Creative & Media',
        description: 'Art, content creation, entertainment'
    },
    {
        id: 'research_science',
        label: 'Research & Science',
        description: 'Academic papers, scientific breakthroughs'
    },
    {
        id: 'ethics_policy',
        label: 'Ethics & Policy',
        description: 'Regulation, safety, societal impact'
    }
];
const EXPERTISE_OPTIONS = [
    {
        id: 'beginner',
        label: 'Give me the highlights',
        description: 'Plain English, key point only'
    },
    {
        id: 'intermediate',
        label: 'Balanced depth',
        description: 'Context + key details, no jargon'
    },
    {
        id: 'expert',
        label: 'Full technical detail',
        description: 'Architecture, benchmarks, methodology'
    }
];
const STEP_ORDER = [
    'interests',
    'expertise',
    'name'
];
function OnboardingScreen() {
    const { userProfile, updateProfile, completeOnboarding } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useAppStore"])();
    const [step, setStep] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('interests');
    const [visible, setVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const [name, setName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const nameInputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const selectedInterests = userProfile.selectedInterests;
    const expertiseLevel = userProfile.expertiseLevel;
    // Auto-focus name input when step 3 appears
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (step === 'name') {
            setTimeout(()=>nameInputRef.current?.focus(), 160);
        }
    }, [
        step
    ]);
    const toggleInterest = (id)=>{
        const updated = selectedInterests.includes(id) ? selectedInterests.filter((i)=>i !== id) : [
            ...selectedInterests,
            id
        ];
        updateProfile({
            selectedInterests: updated
        });
    };
    const transitionTo = (next)=>{
        setVisible(false);
        setTimeout(()=>{
            setStep(next);
            setVisible(true);
        }, 150);
    };
    const handleContinue = ()=>{
        const idx = STEP_ORDER.indexOf(step);
        if (step === 'name') {
            const trimmed = name.trim();
            if (trimmed) {
                try {
                    localStorage.setItem('userName', trimmed);
                } catch  {}
            }
            completeOnboarding();
            return;
        }
        transitionTo(STEP_ORDER[idx + 1]);
    };
    const handleBack = ()=>{
        const idx = STEP_ORDER.indexOf(step);
        if (idx > 0) transitionTo(STEP_ORDER[idx - 1]);
    };
    const continueDisabled = step === 'interests' && selectedInterests.length === 0 || step === 'name' && name.trim().length < 1;
    const stepIndex = STEP_ORDER.indexOf(step);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen flex flex-col",
        style: {
            background: 'var(--bg)'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "h-14 flex items-center px-5",
                children: stepIndex > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: handleBack,
                    className: "flex items-center gap-1 text-sm font-medium",
                    style: {
                        color: 'var(--text-2)'
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            width: "16",
                            height: "16",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polyline", {
                                points: "15 18 9 12 15 6"
                            }, void 0, false, {
                                fileName: "[project]/components/OnboardingScreen.tsx",
                                lineNumber: 128,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/OnboardingScreen.tsx",
                            lineNumber: 127,
                            columnNumber: 13
                        }, this),
                        "Back"
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/OnboardingScreen.tsx",
                    lineNumber: 122,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/OnboardingScreen.tsx",
                lineNumber: 120,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 px-5 pb-8 overflow-y-auto",
                style: {
                    opacity: visible ? 1 : 0,
                    transition: 'opacity 150ms ease'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2 mb-8",
                        children: STEP_ORDER.map((s, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    height: '6px',
                                    borderRadius: '3px',
                                    background: i === stepIndex ? 'var(--accent)' : 'var(--border-strong)',
                                    width: i === stepIndex ? '18px' : '6px',
                                    transition: 'all 200ms ease'
                                }
                            }, s, false, {
                                fileName: "[project]/components/OnboardingScreen.tsx",
                                lineNumber: 146,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/OnboardingScreen.tsx",
                        lineNumber: 144,
                        columnNumber: 9
                    }, this),
                    step === 'interests' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "font-bold mb-2",
                                style: {
                                    fontSize: '26px',
                                    lineHeight: '1.2',
                                    color: 'var(--text-1)'
                                },
                                children: [
                                    "What kind of AI coverage",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                        fileName: "[project]/components/OnboardingScreen.tsx",
                                        lineNumber: 163,
                                        columnNumber: 39
                                    }, this),
                                    "matters to you?"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/OnboardingScreen.tsx",
                                lineNumber: 162,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mb-6",
                                style: {
                                    fontSize: '13px',
                                    fontWeight: 500,
                                    color: 'var(--text-2)'
                                },
                                children: "Select all that apply — you can change this anytime."
                            }, void 0, false, {
                                fileName: "[project]/components/OnboardingScreen.tsx",
                                lineNumber: 165,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col gap-3",
                                children: INTERESTS.map((interest)=>{
                                    const checked = selectedInterests.includes(interest.id);
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>toggleInterest(interest.id),
                                        className: "content-card flex items-center gap-3 p-4 text-left w-full",
                                        style: {
                                            borderColor: checked ? 'var(--accent)' : undefined,
                                            background: checked ? 'var(--accent-light)' : 'var(--surface)'
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    width: '18px',
                                                    height: '18px',
                                                    borderRadius: '4px',
                                                    border: checked ? 'none' : '1.5px solid var(--border-strong)',
                                                    background: checked ? 'var(--accent)' : 'transparent',
                                                    flexShrink: 0,
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    transition: 'all 120ms ease'
                                                },
                                                children: checked && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                    width: "10",
                                                    height: "10",
                                                    viewBox: "0 0 10 10",
                                                    fill: "none",
                                                    stroke: "white",
                                                    strokeWidth: "2",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polyline", {
                                                        points: "1.5,5 4,7.5 8.5,2"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/OnboardingScreen.tsx",
                                                        lineNumber: 198,
                                                        columnNumber: 27
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/components/OnboardingScreen.tsx",
                                                    lineNumber: 197,
                                                    columnNumber: 25
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/OnboardingScreen.tsx",
                                                lineNumber: 182,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            fontSize: '15px',
                                                            fontWeight: 500,
                                                            color: 'var(--text-1)'
                                                        },
                                                        children: interest.label
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/OnboardingScreen.tsx",
                                                        lineNumber: 203,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            fontSize: '11px',
                                                            color: 'var(--text-3)',
                                                            marginTop: '2px'
                                                        },
                                                        children: interest.description
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/OnboardingScreen.tsx",
                                                        lineNumber: 206,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/OnboardingScreen.tsx",
                                                lineNumber: 202,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, interest.id, true, {
                                        fileName: "[project]/components/OnboardingScreen.tsx",
                                        lineNumber: 172,
                                        columnNumber: 19
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/components/OnboardingScreen.tsx",
                                lineNumber: 168,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true),
                    step === 'expertise' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "font-bold mb-2",
                                style: {
                                    fontSize: '26px',
                                    lineHeight: '1.2',
                                    color: 'var(--text-1)'
                                },
                                children: [
                                    "How deep do you want",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                        fileName: "[project]/components/OnboardingScreen.tsx",
                                        lineNumber: 221,
                                        columnNumber: 35
                                    }, this),
                                    "to go?"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/OnboardingScreen.tsx",
                                lineNumber: 220,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mb-6",
                                style: {
                                    fontSize: '13px',
                                    fontWeight: 500,
                                    color: 'var(--text-2)'
                                },
                                children: "We tailor the summary depth to your level."
                            }, void 0, false, {
                                fileName: "[project]/components/OnboardingScreen.tsx",
                                lineNumber: 223,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col gap-3",
                                children: EXPERTISE_OPTIONS.map((option)=>{
                                    const selected = expertiseLevel === option.id;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>updateProfile({
                                                expertiseLevel: option.id
                                            }),
                                        className: "content-card flex items-center gap-3 p-4 text-left w-full",
                                        style: {
                                            borderColor: selected ? 'var(--accent)' : undefined,
                                            background: selected ? 'var(--accent-light)' : 'var(--surface)'
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    width: '18px',
                                                    height: '18px',
                                                    borderRadius: '50%',
                                                    border: selected ? 'none' : '1.5px solid var(--border-strong)',
                                                    background: selected ? 'var(--accent)' : 'transparent',
                                                    flexShrink: 0,
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    transition: 'all 120ms ease'
                                                },
                                                children: selected && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    style: {
                                                        width: '6px',
                                                        height: '6px',
                                                        borderRadius: '50%',
                                                        background: 'white'
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/components/OnboardingScreen.tsx",
                                                    lineNumber: 255,
                                                    columnNumber: 25
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/OnboardingScreen.tsx",
                                                lineNumber: 240,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            fontSize: '15px',
                                                            fontWeight: 500,
                                                            color: 'var(--text-1)'
                                                        },
                                                        children: option.label
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/OnboardingScreen.tsx",
                                                        lineNumber: 259,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            fontSize: '11px',
                                                            color: 'var(--text-3)',
                                                            marginTop: '2px'
                                                        },
                                                        children: option.description
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/OnboardingScreen.tsx",
                                                        lineNumber: 262,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/OnboardingScreen.tsx",
                                                lineNumber: 258,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, option.id, true, {
                                        fileName: "[project]/components/OnboardingScreen.tsx",
                                        lineNumber: 230,
                                        columnNumber: 19
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/components/OnboardingScreen.tsx",
                                lineNumber: 226,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true),
                    step === 'name' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "font-bold mb-2",
                                style: {
                                    fontSize: '26px',
                                    lineHeight: '1.2',
                                    color: 'var(--text-1)'
                                },
                                children: "What should we call you?"
                            }, void 0, false, {
                                fileName: "[project]/components/OnboardingScreen.tsx",
                                lineNumber: 276,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mb-6",
                                style: {
                                    fontSize: '13px',
                                    fontWeight: 500,
                                    color: 'var(--text-2)'
                                },
                                children: "We’ll use this to personalise your briefing."
                            }, void 0, false, {
                                fileName: "[project]/components/OnboardingScreen.tsx",
                                lineNumber: 279,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                ref: nameInputRef,
                                type: "text",
                                value: name,
                                onChange: (e)=>setName(e.target.value),
                                onKeyDown: (e)=>{
                                    if (e.key === 'Enter' && !continueDisabled) handleContinue();
                                },
                                placeholder: "Your name",
                                style: {
                                    width: '100%',
                                    padding: '13px 14px',
                                    border: '1.5px solid var(--border)',
                                    borderRadius: '10px',
                                    fontFamily: 'inherit',
                                    fontSize: '15px',
                                    color: 'var(--text-1)',
                                    background: 'var(--surface)',
                                    outline: 'none'
                                },
                                onFocus: (e)=>{
                                    e.target.style.borderColor = 'var(--accent)';
                                },
                                onBlur: (e)=>{
                                    e.target.style.borderColor = 'var(--border)';
                                }
                            }, void 0, false, {
                                fileName: "[project]/components/OnboardingScreen.tsx",
                                lineNumber: 282,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: handleContinue,
                        disabled: continueDisabled,
                        className: "btn-primary mt-8",
                        children: step === 'name' ? 'Start my briefing' : 'Continue'
                    }, void 0, false, {
                        fileName: "[project]/components/OnboardingScreen.tsx",
                        lineNumber: 307,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/OnboardingScreen.tsx",
                lineNumber: 136,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/OnboardingScreen.tsx",
        lineNumber: 118,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/HomeScreen.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>HomeScreen
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/store.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$video$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Video$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/video.js [app-ssr] (ecmascript) <export default as Video>");
'use client';
;
;
;
;
const CATEGORIES = [
    {
        id: 'all',
        label: 'All'
    },
    {
        id: 'core_ai_technologies',
        label: 'Core AI'
    },
    {
        id: 'industry_applications',
        label: 'Industry'
    },
    {
        id: 'business_productivity',
        label: 'Business'
    },
    {
        id: 'research_science',
        label: 'Research'
    },
    {
        id: 'creative_media',
        label: 'Creative'
    },
    {
        id: 'ethics_policy',
        label: 'Ethics'
    }
];
const CATEGORY_LABELS = Object.fromEntries(CATEGORIES.map((c)=>[
        c.id,
        c.label
    ]));
function getGreeting() {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
}
function formatDate() {
    return new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric'
    });
}
function getReadTime(item) {
    if (item.type === 'video') return `${Math.ceil(item.duration / 60)} min video`;
    return item.time ?? '3 min read';
}
function HomeScreen({ onNavigate }) {
    const { contentItems, userProfile, markArticleRead, markVideoWatched, updateStreak } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useAppStore"])();
    const [selectedCategory, setSelectedCategory] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(()=>userProfile.selectedInterests.length > 0 ? userProfile.selectedInterests[0] : 'all');
    const [userName, setUserName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        updateStreak();
        try {
            const stored = localStorage.getItem('userName');
            if (stored) setUserName(stored);
        } catch  {}
    }, [
        updateStreak
    ]);
    const filteredItems = contentItems.filter((item)=>{
        if (selectedCategory !== 'all') return item.category === selectedCategory;
        if (userProfile.selectedInterests.length === 0) return true;
        return userProfile.selectedInterests.includes(item.category);
    });
    const greeting = `${getGreeting()}${userName ? `, ${userName}` : ''}.`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            background: 'var(--bg)',
            paddingBottom: '80px'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    padding: '64px 20px 16px',
                    background: 'var(--bg)'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        style: {
                            fontSize: '26px',
                            fontWeight: 700,
                            lineHeight: 1.2,
                            color: 'var(--text-1)'
                        },
                        children: greeting
                    }, void 0, false, {
                        fileName: "[project]/components/HomeScreen.tsx",
                        lineNumber: 69,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        style: {
                            fontSize: '13px',
                            fontWeight: 500,
                            color: 'var(--text-2)',
                            marginTop: '4px'
                        },
                        children: [
                            formatDate(),
                            "  ·  ",
                            filteredItems.length,
                            " items today"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/HomeScreen.tsx",
                        lineNumber: 72,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/HomeScreen.tsx",
                lineNumber: 68,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    height: '1px',
                    background: 'var(--border)',
                    flexShrink: 0
                }
            }, void 0, false, {
                fileName: "[project]/components/HomeScreen.tsx",
                lineNumber: 78,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    display: 'flex',
                    gap: '8px',
                    padding: '12px 20px',
                    overflowX: 'auto',
                    flexShrink: 0,
                    scrollbarWidth: 'none'
                },
                children: CATEGORIES.map((cat)=>{
                    const isInterest = cat.id === 'all' || userProfile.selectedInterests.length === 0 || userProfile.selectedInterests.includes(cat.id);
                    const isActive = selectedCategory === cat.id;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setSelectedCategory(cat.id),
                        style: {
                            padding: '5px 12px',
                            borderRadius: '20px',
                            border: isActive ? '1px solid var(--accent)' : '1px solid var(--border)',
                            background: isActive ? 'var(--accent-light)' : 'var(--bg)',
                            color: isActive ? 'var(--accent)' : 'var(--text-2)',
                            fontSize: '12px',
                            fontWeight: 500,
                            whiteSpace: 'nowrap',
                            cursor: 'pointer',
                            opacity: isInterest ? 1 : 0.4,
                            flexShrink: 0
                        },
                        children: cat.label
                    }, cat.id, false, {
                        fileName: "[project]/components/HomeScreen.tsx",
                        lineNumber: 89,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/components/HomeScreen.tsx",
                lineNumber: 81,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    height: '1px',
                    background: 'var(--border)',
                    flexShrink: 0
                }
            }, void 0, false, {
                fileName: "[project]/components/HomeScreen.tsx",
                lineNumber: 113,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    flex: 1,
                    padding: '16px 20px',
                    overflowY: 'auto'
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '10px',
                        maxWidth: '640px',
                        margin: '0 auto'
                    },
                    children: filteredItems.map((item)=>{
                        const isRead = !!item.read;
                        const source = item.type === 'video' ? item.channelName : item.source;
                        const readTime = getReadTime(item);
                        const categoryLabel = CATEGORY_LABELS[item.category] ?? item.category;
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            onClick: ()=>{
                                if (item.type === 'video') markVideoWatched(item.id);
                                else markArticleRead(item.id);
                                onNavigate('detail', item);
                            },
                            style: {
                                background: 'var(--surface)',
                                border: '1px solid var(--border)',
                                borderRadius: '10px',
                                padding: '16px',
                                cursor: 'pointer',
                                opacity: isRead ? 0.65 : 1,
                                boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
                                transition: 'border-color 120ms ease'
                            },
                            onMouseEnter: (e)=>{
                                e.currentTarget.style.borderColor = 'var(--border-strong)';
                            },
                            onMouseLeave: (e)=>{
                                e.currentTarget.style.borderColor = 'var(--border)';
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '4px',
                                        fontSize: '11px',
                                        color: 'var(--text-3)',
                                        marginBottom: '6px'
                                    },
                                    children: [
                                        item.type === 'video' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$video$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Video$3e$__["Video"], {
                                            size: 11,
                                            style: {
                                                flexShrink: 0
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/components/HomeScreen.tsx",
                                            lineNumber: 147,
                                            columnNumber: 45
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: [
                                                categoryLabel,
                                                " · ",
                                                readTime
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/HomeScreen.tsx",
                                            lineNumber: 148,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/HomeScreen.tsx",
                                    lineNumber: 146,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    style: {
                                        fontSize: '16px',
                                        fontWeight: 600,
                                        lineHeight: 1.35,
                                        color: 'var(--text-1)',
                                        marginBottom: '6px'
                                    },
                                    children: item.title
                                }, void 0, false, {
                                    fileName: "[project]/components/HomeScreen.tsx",
                                    lineNumber: 152,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    style: {
                                        fontSize: '13px',
                                        color: 'var(--text-2)',
                                        lineHeight: 1.55,
                                        marginBottom: '10px',
                                        display: '-webkit-box',
                                        WebkitLineClamp: 2,
                                        WebkitBoxOrient: 'vertical',
                                        overflow: 'hidden'
                                    },
                                    children: item.summary
                                }, void 0, false, {
                                    fileName: "[project]/components/HomeScreen.tsx",
                                    lineNumber: 157,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between'
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            style: {
                                                fontSize: '11px',
                                                color: 'var(--text-3)'
                                            },
                                            children: source
                                        }, void 0, false, {
                                            fileName: "[project]/components/HomeScreen.tsx",
                                            lineNumber: 172,
                                            columnNumber: 19
                                        }, this),
                                        isRead && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            style: {
                                                fontSize: '11px',
                                                fontWeight: 600,
                                                color: 'var(--success)'
                                            },
                                            children: "✓"
                                        }, void 0, false, {
                                            fileName: "[project]/components/HomeScreen.tsx",
                                            lineNumber: 173,
                                            columnNumber: 30
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/HomeScreen.tsx",
                                    lineNumber: 171,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, `${item.type}-${item.id}`, true, {
                            fileName: "[project]/components/HomeScreen.tsx",
                            lineNumber: 125,
                            columnNumber: 15
                        }, this);
                    })
                }, void 0, false, {
                    fileName: "[project]/components/HomeScreen.tsx",
                    lineNumber: 117,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/HomeScreen.tsx",
                lineNumber: 116,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/HomeScreen.tsx",
        lineNumber: 65,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/DetailScreen.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>DetailScreen
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/store.ts [app-ssr] (ecmascript)");
'use client';
;
;
const CATEGORY_LABELS = {
    core_ai_technologies: 'Core AI',
    industry_applications: 'Industry',
    business_productivity: 'Business',
    creative_media: 'Creative',
    research_science: 'Research',
    ethics_policy: 'Ethics'
};
function DetailScreen({ article, onBack }) {
    const { toggleSaveArticle, toggleSaveVideo, markVideoWatched, recordArticleEngagement } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useAppStore"])();
    if (!article) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "min-h-screen flex items-center justify-center",
            style: {
                background: 'var(--bg)'
            },
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-center px-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        style: {
                            fontSize: '20px',
                            fontWeight: 600,
                            color: 'var(--text-1)',
                            marginBottom: '16px'
                        },
                        children: "Content not found"
                    }, void 0, false, {
                        fileName: "[project]/components/DetailScreen.tsx",
                        lineNumber: 26,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "btn-ghost",
                        onClick: onBack,
                        children: "Go Back"
                    }, void 0, false, {
                        fileName: "[project]/components/DetailScreen.tsx",
                        lineNumber: 29,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/DetailScreen.tsx",
                lineNumber: 25,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/DetailScreen.tsx",
            lineNumber: 24,
            columnNumber: 7
        }, this);
    }
    const isVideo = article.type === 'video';
    const categoryLabel = CATEGORY_LABELS[article.category] ?? article.category;
    const source = isVideo ? article.channelName : article.source;
    const readTimeMinutes = isVideo ? Math.ceil(article.duration / 60) : Math.ceil((article.summary?.split(/\s+/).length || 0) / 200) || 3;
    const readLabel = isVideo ? `${readTimeMinutes} min video` : `${readTimeMinutes} min read`;
    const handleShare = ()=>{
        const text = `${article.title} — ${source}`;
        navigator.clipboard.writeText(text).catch(()=>{});
        if (!isVideo) recordArticleEngagement(article.id, 'share');
    };
    const handleBookmark = ()=>{
        if (isVideo) toggleSaveVideo(article.id);
        else toggleSaveArticle(article.id);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen flex flex-col",
        style: {
            background: 'var(--bg)'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-2 px-5 pt-14 pb-4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: onBack,
                    style: {
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        color: 'var(--text-2)',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        padding: 0
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            width: "18",
                            height: "18",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polyline", {
                                points: "15 18 9 12 15 6"
                            }, void 0, false, {
                                fileName: "[project]/components/DetailScreen.tsx",
                                lineNumber: 64,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/DetailScreen.tsx",
                            lineNumber: 63,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            style: {
                                fontSize: '12px',
                                fontWeight: 500
                            },
                            children: categoryLabel
                        }, void 0, false, {
                            fileName: "[project]/components/DetailScreen.tsx",
                            lineNumber: 66,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/DetailScreen.tsx",
                    lineNumber: 59,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/DetailScreen.tsx",
                lineNumber: 58,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    height: '1px',
                    background: 'var(--border)'
                }
            }, void 0, false, {
                fileName: "[project]/components/DetailScreen.tsx",
                lineNumber: 69,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 overflow-y-auto scrollbar-hide px-5 pb-10",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-2xl mx-auto",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            style: {
                                fontSize: '22px',
                                fontWeight: 700,
                                lineHeight: 1.3,
                                color: 'var(--text-1)',
                                marginTop: '20px',
                                marginBottom: '10px'
                            },
                            children: article.title
                        }, void 0, false, {
                            fileName: "[project]/components/DetailScreen.tsx",
                            lineNumber: 76,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            style: {
                                fontSize: '11px',
                                color: 'var(--text-3)',
                                marginBottom: '20px'
                            },
                            children: [
                                source,
                                " · ",
                                article.time,
                                " · ",
                                readLabel
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/DetailScreen.tsx",
                            lineNumber: 88,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                height: '1px',
                                background: 'var(--border)',
                                marginBottom: '20px'
                            }
                        }, void 0, false, {
                            fileName: "[project]/components/DetailScreen.tsx",
                            lineNumber: 91,
                            columnNumber: 11
                        }, this),
                        isVideo && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mx-auto aspect-video rounded-lg overflow-hidden mb-5",
                            style: {
                                background: '#000'
                            },
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("iframe", {
                                src: `https://www.youtube.com/embed/${article.videoId}?rel=0`,
                                title: article.title,
                                className: "w-full h-full",
                                allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
                                allowFullScreen: true,
                                onLoad: ()=>markVideoWatched(article.id)
                            }, void 0, false, {
                                fileName: "[project]/components/DetailScreen.tsx",
                                lineNumber: 96,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/DetailScreen.tsx",
                            lineNumber: 95,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            style: {
                                fontSize: '15px',
                                fontWeight: 400,
                                lineHeight: 1.7,
                                color: 'var(--text-2)',
                                marginBottom: '20px'
                            },
                            children: article.summary
                        }, void 0, false, {
                            fileName: "[project]/components/DetailScreen.tsx",
                            lineNumber: 108,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                background: 'var(--accent-light)',
                                border: '1px solid rgba(29,106,255,0.15)',
                                borderRadius: '6px',
                                padding: '12px 14px',
                                marginBottom: '20px'
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    style: {
                                        fontSize: '12px',
                                        fontWeight: 600,
                                        color: 'var(--accent)',
                                        marginBottom: '8px'
                                    },
                                    children: "Key Takeaways"
                                }, void 0, false, {
                                    fileName: "[project]/components/DetailScreen.tsx",
                                    lineNumber: 126,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                    style: {
                                        paddingLeft: '16px',
                                        margin: 0
                                    },
                                    children: (article.takeaways ?? [
                                        'Improved reasoning capabilities across multiple benchmarks',
                                        'Enhanced multimodal processing for better context understanding',
                                        'Optimized training methods for faster convergence'
                                    ]).map((point, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            style: {
                                                fontSize: '13px',
                                                color: 'var(--text-1)',
                                                marginBottom: i < 2 ? '4px' : 0,
                                                lineHeight: 1.5
                                            },
                                            children: point
                                        }, i, false, {
                                            fileName: "[project]/components/DetailScreen.tsx",
                                            lineNumber: 135,
                                            columnNumber: 17
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/components/DetailScreen.tsx",
                                    lineNumber: 129,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/DetailScreen.tsx",
                            lineNumber: 119,
                            columnNumber: 11
                        }, this),
                        !isVideo ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: article.url ?? article.sourceUrl ?? '#',
                            target: "_blank",
                            rel: "noopener noreferrer",
                            style: {
                                display: 'inline-block',
                                fontSize: '12px',
                                fontWeight: 600,
                                color: 'var(--accent)',
                                textDecoration: 'none',
                                marginBottom: '24px'
                            },
                            children: "Read full article ↗"
                        }, void 0, false, {
                            fileName: "[project]/components/DetailScreen.tsx",
                            lineNumber: 152,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: `https://youtube.com/watch?v=${article.videoId}`,
                            target: "_blank",
                            rel: "noopener noreferrer",
                            style: {
                                display: 'inline-block',
                                fontSize: '12px',
                                fontWeight: 600,
                                color: 'var(--accent)',
                                textDecoration: 'none',
                                marginBottom: '24px'
                            },
                            children: "Watch on YouTube ↗"
                        }, void 0, false, {
                            fileName: "[project]/components/DetailScreen.tsx",
                            lineNumber: 168,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                display: 'flex',
                                gap: '10px'
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: handleBookmark,
                                    className: "btn-ghost",
                                    style: {
                                        flex: 1,
                                        color: article.saved ? 'var(--accent)' : undefined,
                                        borderColor: article.saved ? 'var(--accent)' : undefined
                                    },
                                    children: article.saved ? 'Bookmarked' : 'Bookmark'
                                }, void 0, false, {
                                    fileName: "[project]/components/DetailScreen.tsx",
                                    lineNumber: 187,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: handleShare,
                                    className: "btn-ghost",
                                    style: {
                                        flex: 1
                                    },
                                    children: "Share"
                                }, void 0, false, {
                                    fileName: "[project]/components/DetailScreen.tsx",
                                    lineNumber: 198,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/DetailScreen.tsx",
                            lineNumber: 186,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/DetailScreen.tsx",
                    lineNumber: 73,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/DetailScreen.tsx",
                lineNumber: 72,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/DetailScreen.tsx",
        lineNumber: 55,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/StatsScreen.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>StatsScreen
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/store.ts [app-ssr] (ecmascript)");
'use client';
;
;
const CATEGORY_LABELS = {
    core_ai_technologies: 'Core AI',
    industry_applications: 'Industry',
    business_productivity: 'Business',
    creative_media: 'Creative',
    research_science: 'Research',
    ethics_policy: 'Ethics'
};
function SectionHeader({ children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
        style: {
            fontSize: '11px',
            fontWeight: 600,
            letterSpacing: '0.07em',
            textTransform: 'uppercase',
            color: 'var(--text-3)',
            marginBottom: '12px',
            marginTop: '24px'
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/components/StatsScreen.tsx",
        lineNumber: 21,
        columnNumber: 5
    }, this);
}
function MetricRow({ label, value }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '12px 0',
            borderBottom: '1px solid var(--border)'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                style: {
                    fontSize: '15px',
                    color: 'var(--text-1)'
                },
                children: label
            }, void 0, false, {
                fileName: "[project]/components/StatsScreen.tsx",
                lineNumber: 44,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                style: {
                    fontSize: '12px',
                    fontWeight: 600,
                    color: 'var(--text-2)'
                },
                children: value
            }, void 0, false, {
                fileName: "[project]/components/StatsScreen.tsx",
                lineNumber: 45,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/StatsScreen.tsx",
        lineNumber: 37,
        columnNumber: 5
    }, this);
}
function CoverageBar({ pct, warning }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            height: '5px',
            background: 'var(--border)',
            borderRadius: '3px',
            overflow: 'hidden'
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            style: {
                height: '100%',
                width: `${Math.min(100, pct)}%`,
                background: warning ? 'var(--warning)' : 'var(--accent)',
                borderRadius: '3px',
                transition: 'width 400ms ease'
            }
        }, void 0, false, {
            fileName: "[project]/components/StatsScreen.tsx",
            lineNumber: 53,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/StatsScreen.tsx",
        lineNumber: 52,
        columnNumber: 5
    }, this);
}
function StatsScreen({ onBack, onNavigateToCategory }) {
    const { userProfile, contentItems, getCoolingCategories } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useAppStore"])();
    const articlesRead = contentItems.filter((i)=>i.read && i.type === 'article').length;
    const videosWatched = contentItems.filter((i)=>i.read && i.type === 'video').length;
    const primaryInterest = userProfile.selectedInterests[0];
    const deepDiverCount = contentItems.filter((i)=>i.type === 'article' && i.read && i.category === primaryInterest).length;
    const coolingCategories = getCoolingCategories();
    const history = Array.isArray(userProfile.fitnessHistory) ? userProfile.fitnessHistory : [];
    const prevScore = history.length >= 2 ? history[history.length - 2]?.score ?? 0 : 0;
    const scoreDiff = userProfile.fitnessScore - prevScore;
    const trendPositive = scoreDiff >= 0;
    // Coverage %: articles read in category / total articles in category
    const categories = userProfile.selectedInterests.length > 0 ? userProfile.selectedInterests : Object.keys(CATEGORY_LABELS);
    const coverageData = categories.map((cat)=>{
        const total = contentItems.filter((i)=>i.category === cat).length;
        const read = contentItems.filter((i)=>i.category === cat && i.read).length;
        const pct = total > 0 ? Math.round(read / total * 100) : 0;
        return {
            cat,
            pct,
            cooling: coolingCategories.includes(cat)
        };
    });
    const challenges = [
        {
            title: 'The Generalist',
            desc: 'Read from 4 different categories this week',
            progress: Math.min(userProfile.categoriesEngaged.length, 4),
            target: 4
        },
        {
            title: 'Deep Diver',
            desc: 'Read 5 articles in your primary interest',
            progress: Math.min(deepDiverCount, 5),
            target: 5
        },
        {
            title: 'Video Learner',
            desc: 'Watch 2 YouTube videos',
            progress: Math.min(videosWatched, 2),
            target: 2
        }
    ];
    const weekStart = new Date();
    weekStart.setDate(weekStart.getDate() - weekStart.getDay());
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekEnd.getDate() + 6);
    const weekLabel = `${weekStart.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric'
    })} – ${weekEnd.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric'
    })}`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen flex flex-col pb-24",
        style: {
            background: 'var(--bg)'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "px-5 pt-12 pb-4",
                style: {
                    background: 'var(--bg)'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        style: {
                            fontSize: '26px',
                            fontWeight: 700,
                            lineHeight: 1.2,
                            color: 'var(--text-1)'
                        },
                        children: "Your AI Fitness"
                    }, void 0, false, {
                        fileName: "[project]/components/StatsScreen.tsx",
                        lineNumber: 122,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        style: {
                            fontSize: '13px',
                            fontWeight: 500,
                            color: 'var(--text-2)',
                            marginTop: '4px'
                        },
                        children: [
                            "Week of ",
                            weekLabel
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/StatsScreen.tsx",
                        lineNumber: 125,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/StatsScreen.tsx",
                lineNumber: 121,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    height: '1px',
                    background: 'var(--border)'
                }
            }, void 0, false, {
                fileName: "[project]/components/StatsScreen.tsx",
                lineNumber: 129,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 overflow-y-auto scrollbar-hide px-5",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-2xl mx-auto",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                textAlign: 'center',
                                padding: '24px 0 20px'
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        fontSize: '56px',
                                        fontWeight: 700,
                                        color: 'var(--text-1)',
                                        lineHeight: 1,
                                        letterSpacing: '-2px'
                                    },
                                    children: userProfile.fitnessScore
                                }, void 0, false, {
                                    fileName: "[project]/components/StatsScreen.tsx",
                                    lineNumber: 136,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        fontSize: '13px',
                                        fontWeight: 500,
                                        color: 'var(--text-2)',
                                        marginTop: '6px'
                                    },
                                    children: "Fitness Score"
                                }, void 0, false, {
                                    fileName: "[project]/components/StatsScreen.tsx",
                                    lineNumber: 145,
                                    columnNumber: 13
                                }, this),
                                history.length >= 2 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        fontSize: '13px',
                                        fontWeight: 500,
                                        color: trendPositive ? 'var(--success)' : 'var(--warning)',
                                        marginTop: '8px'
                                    },
                                    children: [
                                        trendPositive ? '↑' : '↓',
                                        " ",
                                        Math.abs(scoreDiff),
                                        " pts from last week"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/StatsScreen.tsx",
                                    lineNumber: 149,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/StatsScreen.tsx",
                            lineNumber: 135,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                height: '1px',
                                background: 'var(--border)'
                            }
                        }, void 0, false, {
                            fileName: "[project]/components/StatsScreen.tsx",
                            lineNumber: 159,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SectionHeader, {
                            children: "This Week"
                        }, void 0, false, {
                            fileName: "[project]/components/StatsScreen.tsx",
                            lineNumber: 162,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                borderTop: '1px solid var(--border)'
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(MetricRow, {
                                    label: "Articles read",
                                    value: `${articlesRead}`
                                }, void 0, false, {
                                    fileName: "[project]/components/StatsScreen.tsx",
                                    lineNumber: 164,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(MetricRow, {
                                    label: "Videos watched",
                                    value: `${videosWatched}`
                                }, void 0, false, {
                                    fileName: "[project]/components/StatsScreen.tsx",
                                    lineNumber: 165,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(MetricRow, {
                                    label: "Streak",
                                    value: `${userProfile.currentStreak} days`
                                }, void 0, false, {
                                    fileName: "[project]/components/StatsScreen.tsx",
                                    lineNumber: 166,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/StatsScreen.tsx",
                            lineNumber: 163,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SectionHeader, {
                            children: "Coverage by Topic"
                        }, void 0, false, {
                            fileName: "[project]/components/StatsScreen.tsx",
                            lineNumber: 170,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '14px'
                            },
                            children: coverageData.map(({ cat, pct, cooling })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            style: {
                                                display: 'flex',
                                                justifyContent: 'space-between',
                                                marginBottom: '6px'
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    style: {
                                                        fontSize: '12px',
                                                        fontWeight: 500,
                                                        color: cooling ? 'var(--warning)' : 'var(--text-2)'
                                                    },
                                                    children: CATEGORY_LABELS[cat] ?? cat
                                                }, void 0, false, {
                                                    fileName: "[project]/components/StatsScreen.tsx",
                                                    lineNumber: 175,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    style: {
                                                        fontSize: '12px',
                                                        fontWeight: 600,
                                                        color: cooling ? 'var(--warning)' : 'var(--text-2)'
                                                    },
                                                    children: [
                                                        pct,
                                                        "%"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/StatsScreen.tsx",
                                                    lineNumber: 178,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/StatsScreen.tsx",
                                            lineNumber: 174,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(CoverageBar, {
                                            pct: pct,
                                            warning: cooling
                                        }, void 0, false, {
                                            fileName: "[project]/components/StatsScreen.tsx",
                                            lineNumber: 182,
                                            columnNumber: 17
                                        }, this),
                                        cooling && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>onNavigateToCategory?.(cat),
                                            style: {
                                                display: 'block',
                                                fontSize: '12px',
                                                fontWeight: 500,
                                                color: 'var(--warning)',
                                                marginTop: '4px',
                                                background: 'none',
                                                border: 'none',
                                                padding: 0,
                                                cursor: 'pointer',
                                                textAlign: 'left'
                                            },
                                            children: [
                                                CATEGORY_LABELS[cat],
                                                " is cooling — tap to catch up."
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/StatsScreen.tsx",
                                            lineNumber: 184,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, cat, true, {
                                    fileName: "[project]/components/StatsScreen.tsx",
                                    lineNumber: 173,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/components/StatsScreen.tsx",
                            lineNumber: 171,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SectionHeader, {
                            children: "Challenges"
                        }, void 0, false, {
                            fileName: "[project]/components/StatsScreen.tsx",
                            lineNumber: 207,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '10px',
                                paddingBottom: '32px'
                            },
                            children: challenges.map((c)=>{
                                const done = c.progress >= c.target;
                                const pct = Math.round(c.progress / c.target * 100);
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        background: 'var(--surface)',
                                        border: '1px solid var(--border)',
                                        borderRadius: '10px',
                                        padding: '14px 16px'
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            style: {
                                                display: 'flex',
                                                justifyContent: 'space-between',
                                                alignItems: 'flex-start',
                                                marginBottom: '4px'
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            style: {
                                                                fontSize: '12px',
                                                                fontWeight: 600,
                                                                color: 'var(--text-1)'
                                                            },
                                                            children: c.title
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/StatsScreen.tsx",
                                                            lineNumber: 224,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            style: {
                                                                fontSize: '11px',
                                                                color: 'var(--text-3)',
                                                                marginTop: '2px'
                                                            },
                                                            children: c.desc
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/StatsScreen.tsx",
                                                            lineNumber: 225,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/StatsScreen.tsx",
                                                    lineNumber: 223,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    style: {
                                                        fontSize: '12px',
                                                        fontWeight: 600,
                                                        color: done ? 'var(--success)' : 'var(--text-2)',
                                                        flexShrink: 0,
                                                        marginLeft: '8px'
                                                    },
                                                    children: [
                                                        c.progress,
                                                        " / ",
                                                        c.target,
                                                        done ? ' ✓' : ''
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/StatsScreen.tsx",
                                                    lineNumber: 227,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/StatsScreen.tsx",
                                            lineNumber: 222,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            style: {
                                                marginTop: '10px',
                                                height: '5px',
                                                background: 'var(--border)',
                                                borderRadius: '3px',
                                                overflow: 'hidden'
                                            },
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    height: '100%',
                                                    width: `${Math.min(100, pct)}%`,
                                                    background: done ? 'var(--success)' : 'var(--accent)',
                                                    borderRadius: '3px'
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/components/StatsScreen.tsx",
                                                lineNumber: 238,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/StatsScreen.tsx",
                                            lineNumber: 237,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, c.title, true, {
                                    fileName: "[project]/components/StatsScreen.tsx",
                                    lineNumber: 213,
                                    columnNumber: 17
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/components/StatsScreen.tsx",
                            lineNumber: 208,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/StatsScreen.tsx",
                    lineNumber: 132,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/StatsScreen.tsx",
                lineNumber: 131,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/StatsScreen.tsx",
        lineNumber: 118,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/SettingsScreen.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SettingsScreen
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/store.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
const CATEGORY_LABELS = {
    core_ai_technologies: 'Core AI & Models',
    industry_applications: 'Industry Applications',
    business_productivity: 'Business & Productivity',
    creative_media: 'Creative & Media',
    research_science: 'Research & Science',
    ethics_policy: 'Ethics & Policy'
};
const EXPERTISE_LABELS = {
    beginner: 'Give me the highlights',
    intermediate: 'Balanced depth',
    expert: 'Full technical detail'
};
function SectionHeader({ children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
        style: {
            fontSize: '11px',
            fontWeight: 600,
            letterSpacing: '0.07em',
            textTransform: 'uppercase',
            color: 'var(--text-3)',
            marginBottom: '12px',
            marginTop: '24px'
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/components/SettingsScreen.tsx",
        lineNumber: 27,
        columnNumber: 5
    }, this);
}
function Toggle({ on, onToggle }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        onClick: onToggle,
        style: {
            width: '40px',
            height: '22px',
            borderRadius: '11px',
            background: on ? 'var(--success)' : 'var(--border-strong)',
            border: 'none',
            cursor: 'pointer',
            position: 'relative',
            transition: 'background 200ms ease',
            flexShrink: 0
        },
        "aria-pressed": on,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            style: {
                position: 'absolute',
                top: '3px',
                left: on ? '21px' : '3px',
                width: '16px',
                height: '16px',
                borderRadius: '50%',
                background: '#fff',
                transition: 'left 200ms ease'
            }
        }, void 0, false, {
            fileName: "[project]/components/SettingsScreen.tsx",
            lineNumber: 58,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/SettingsScreen.tsx",
        lineNumber: 43,
        columnNumber: 5
    }, this);
}
function ToggleRow({ label, on, onToggle }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '14px 0',
            borderBottom: '1px solid var(--border)'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                style: {
                    fontSize: '15px',
                    color: 'var(--text-1)'
                },
                children: label
            }, void 0, false, {
                fileName: "[project]/components/SettingsScreen.tsx",
                lineNumber: 81,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Toggle, {
                on: on,
                onToggle: onToggle
            }, void 0, false, {
                fileName: "[project]/components/SettingsScreen.tsx",
                lineNumber: 82,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/SettingsScreen.tsx",
        lineNumber: 74,
        columnNumber: 5
    }, this);
}
function SettingsScreen({ onBack }) {
    const { userProfile, updateProfile, resetProgress } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useAppStore"])();
    const [userName, setUserName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [editingInterests, setEditingInterests] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [editingExpertise, setEditingExpertise] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [darkMode, setDarkMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [notifDaily, setNotifDaily] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(userProfile.notifications ?? false);
    const [notifWeekly, setNotifWeekly] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        setUserName(("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : '');
        setDarkMode(document.documentElement.classList.contains('dark'));
        // Re-read userName if it changes (e.g. after onboarding or reset)
        const handleStorage = (e)=>{
            if (e.key === 'userName') setUserName(e.newValue ?? '');
        };
        window.addEventListener('storage', handleStorage);
        return ()=>window.removeEventListener('storage', handleStorage);
    }, []);
    const toggleDark = ()=>{
        const next = !darkMode;
        document.documentElement.classList.toggle('dark', next);
        setDarkMode(next);
        updateProfile({
            theme: next ? 'dark' : 'light'
        });
    };
    const toggleInterest = (id)=>{
        const current = userProfile.selectedInterests;
        const updated = current.includes(id) ? current.filter((x)=>x !== id) : [
            ...current,
            id
        ];
        updateProfile({
            selectedInterests: updated
        });
    };
    const handleResetHistory = ()=>{
        const confirmed = window.confirm('This will reset all progress and return to onboarding. Continue?');
        if (confirmed) resetProgress();
    };
    const expertiseLevel = userProfile.expertiseLevel ?? 'intermediate';
    const expertiseLabel = EXPERTISE_LABELS[expertiseLevel] ?? expertiseLevel;
    const interestList = userProfile.selectedInterests.length > 0 ? userProfile.selectedInterests.map((id)=>CATEGORY_LABELS[id] ?? id).join(', ') : 'None selected';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen flex flex-col pb-24",
        style: {
            background: 'var(--bg)'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "px-5 pt-12 pb-4",
                style: {
                    background: 'var(--bg)'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        style: {
                            fontSize: '26px',
                            fontWeight: 700,
                            lineHeight: 1.2,
                            color: 'var(--text-1)'
                        },
                        children: "You"
                    }, void 0, false, {
                        fileName: "[project]/components/SettingsScreen.tsx",
                        lineNumber: 140,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        style: {
                            fontSize: '13px',
                            fontWeight: 500,
                            color: 'var(--text-2)',
                            marginTop: '4px'
                        },
                        children: [
                            userName ? `${userName} · ` : '',
                            expertiseLabel,
                            " level"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/SettingsScreen.tsx",
                        lineNumber: 143,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/SettingsScreen.tsx",
                lineNumber: 139,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    height: '1px',
                    background: 'var(--border)'
                }
            }, void 0, false, {
                fileName: "[project]/components/SettingsScreen.tsx",
                lineNumber: 147,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 overflow-y-auto scrollbar-hide px-5",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-2xl mx-auto pb-10",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SectionHeader, {
                            children: "Interests"
                        }, void 0, false, {
                            fileName: "[project]/components/SettingsScreen.tsx",
                            lineNumber: 153,
                            columnNumber: 11
                        }, this),
                        !editingInterests ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                background: 'var(--surface)',
                                border: '1px solid var(--border)',
                                borderRadius: '10px',
                                padding: '14px 16px'
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    style: {
                                        fontSize: '14px',
                                        color: 'var(--text-1)',
                                        lineHeight: 1.5,
                                        marginBottom: '10px'
                                    },
                                    children: interestList
                                }, void 0, false, {
                                    fileName: "[project]/components/SettingsScreen.tsx",
                                    lineNumber: 162,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>setEditingInterests(true),
                                    style: {
                                        fontSize: '12px',
                                        fontWeight: 600,
                                        color: 'var(--accent)',
                                        background: 'none',
                                        border: 'none',
                                        cursor: 'pointer',
                                        padding: 0
                                    },
                                    children: "Edit interests"
                                }, void 0, false, {
                                    fileName: "[project]/components/SettingsScreen.tsx",
                                    lineNumber: 165,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/SettingsScreen.tsx",
                            lineNumber: 156,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                background: 'var(--surface)',
                                border: '1px solid var(--border)',
                                borderRadius: '10px',
                                padding: '14px 16px'
                            },
                            children: [
                                Object.entries(CATEGORY_LABELS).map(([id, label])=>{
                                    const selected = userProfile.selectedInterests.includes(id);
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>toggleInterest(id),
                                        style: {
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '10px',
                                            width: '100%',
                                            padding: '10px 0',
                                            background: 'none',
                                            border: 'none',
                                            borderBottom: '1px solid var(--border)',
                                            cursor: 'pointer',
                                            textAlign: 'left'
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                style: {
                                                    width: '18px',
                                                    height: '18px',
                                                    borderRadius: '4px',
                                                    border: selected ? 'none' : '1.5px solid var(--border-strong)',
                                                    background: selected ? 'var(--accent)' : 'transparent',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    flexShrink: 0,
                                                    fontSize: '11px',
                                                    color: '#fff'
                                                },
                                                children: selected ? '✓' : ''
                                            }, void 0, false, {
                                                fileName: "[project]/components/SettingsScreen.tsx",
                                                lineNumber: 198,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                style: {
                                                    fontSize: '14px',
                                                    fontWeight: 500,
                                                    color: 'var(--text-1)'
                                                },
                                                children: label
                                            }, void 0, false, {
                                                fileName: "[project]/components/SettingsScreen.tsx",
                                                lineNumber: 213,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, id, true, {
                                        fileName: "[project]/components/SettingsScreen.tsx",
                                        lineNumber: 182,
                                        columnNumber: 19
                                    }, this);
                                }),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>setEditingInterests(false),
                                    style: {
                                        fontSize: '12px',
                                        fontWeight: 600,
                                        color: 'var(--accent)',
                                        background: 'none',
                                        border: 'none',
                                        cursor: 'pointer',
                                        padding: '10px 0 0',
                                        display: 'block'
                                    },
                                    children: "Done"
                                }, void 0, false, {
                                    fileName: "[project]/components/SettingsScreen.tsx",
                                    lineNumber: 217,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/SettingsScreen.tsx",
                            lineNumber: 173,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SectionHeader, {
                            children: "Expertise Level"
                        }, void 0, false, {
                            fileName: "[project]/components/SettingsScreen.tsx",
                            lineNumber: 227,
                            columnNumber: 11
                        }, this),
                        !editingExpertise ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                background: 'var(--surface)',
                                border: '1px solid var(--border)',
                                borderRadius: '10px',
                                padding: '14px 16px'
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    style: {
                                        fontSize: '14px',
                                        color: 'var(--text-1)',
                                        marginBottom: '10px'
                                    },
                                    children: [
                                        expertiseLabel,
                                        " — ",
                                        expertiseLevel
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/SettingsScreen.tsx",
                                    lineNumber: 236,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>setEditingExpertise(true),
                                    style: {
                                        fontSize: '12px',
                                        fontWeight: 600,
                                        color: 'var(--accent)',
                                        background: 'none',
                                        border: 'none',
                                        cursor: 'pointer',
                                        padding: 0
                                    },
                                    children: "Change level"
                                }, void 0, false, {
                                    fileName: "[project]/components/SettingsScreen.tsx",
                                    lineNumber: 239,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/SettingsScreen.tsx",
                            lineNumber: 230,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                background: 'var(--surface)',
                                border: '1px solid var(--border)',
                                borderRadius: '10px',
                                padding: '14px 16px'
                            },
                            children: [
                                'beginner',
                                'intermediate',
                                'expert'
                            ].map((level)=>{
                                const selected = expertiseLevel === level;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>{
                                        updateProfile({
                                            expertiseLevel: level
                                        });
                                        setEditingExpertise(false);
                                    },
                                    style: {
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '10px',
                                        width: '100%',
                                        padding: '12px 0',
                                        background: 'none',
                                        border: 'none',
                                        borderBottom: '1px solid var(--border)',
                                        cursor: 'pointer',
                                        textAlign: 'left'
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            style: {
                                                width: '16px',
                                                height: '16px',
                                                borderRadius: '50%',
                                                border: selected ? 'none' : '1.5px solid var(--border-strong)',
                                                background: selected ? 'var(--accent)' : 'transparent',
                                                flexShrink: 0
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/components/SettingsScreen.tsx",
                                            lineNumber: 272,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            style: {
                                                fontSize: '14px',
                                                fontWeight: selected ? 600 : 400,
                                                color: selected ? 'var(--accent)' : 'var(--text-1)'
                                            },
                                            children: EXPERTISE_LABELS[level]
                                        }, void 0, false, {
                                            fileName: "[project]/components/SettingsScreen.tsx",
                                            lineNumber: 280,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, level, true, {
                                    fileName: "[project]/components/SettingsScreen.tsx",
                                    lineNumber: 256,
                                    columnNumber: 19
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/components/SettingsScreen.tsx",
                            lineNumber: 247,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SectionHeader, {
                            children: "Notifications"
                        }, void 0, false, {
                            fileName: "[project]/components/SettingsScreen.tsx",
                            lineNumber: 290,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                borderTop: '1px solid var(--border)'
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ToggleRow, {
                                    label: "Daily brief at 8:00 AM",
                                    on: notifDaily,
                                    onToggle: ()=>{
                                        setNotifDaily((p)=>!p);
                                        updateProfile({
                                            notifications: !notifDaily
                                        });
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/components/SettingsScreen.tsx",
                                    lineNumber: 292,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ToggleRow, {
                                    label: "Weekly summary",
                                    on: notifWeekly,
                                    onToggle: ()=>setNotifWeekly((p)=>!p)
                                }, void 0, false, {
                                    fileName: "[project]/components/SettingsScreen.tsx",
                                    lineNumber: 297,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/SettingsScreen.tsx",
                            lineNumber: 291,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SectionHeader, {
                            children: "App"
                        }, void 0, false, {
                            fileName: "[project]/components/SettingsScreen.tsx",
                            lineNumber: 305,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                borderTop: '1px solid var(--border)'
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ToggleRow, {
                                    label: "Dark mode",
                                    on: darkMode,
                                    onToggle: toggleDark
                                }, void 0, false, {
                                    fileName: "[project]/components/SettingsScreen.tsx",
                                    lineNumber: 307,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        padding: '14px 0',
                                        cursor: 'pointer'
                                    },
                                    onClick: handleResetHistory,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            style: {
                                                fontSize: '15px',
                                                color: 'var(--destructive)'
                                            },
                                            children: "Clear reading history"
                                        }, void 0, false, {
                                            fileName: "[project]/components/SettingsScreen.tsx",
                                            lineNumber: 318,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                            width: "16",
                                            height: "16",
                                            viewBox: "0 0 24 24",
                                            fill: "none",
                                            stroke: "var(--text-3)",
                                            strokeWidth: "2",
                                            strokeLinecap: "round",
                                            strokeLinejoin: "round",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polyline", {
                                                points: "9 18 15 12 9 6"
                                            }, void 0, false, {
                                                fileName: "[project]/components/SettingsScreen.tsx",
                                                lineNumber: 320,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/SettingsScreen.tsx",
                                            lineNumber: 319,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/SettingsScreen.tsx",
                                    lineNumber: 308,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/SettingsScreen.tsx",
                            lineNumber: 306,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/SettingsScreen.tsx",
                    lineNumber: 150,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/SettingsScreen.tsx",
                lineNumber: 149,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/SettingsScreen.tsx",
        lineNumber: 136,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/SavedScreen.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SavedScreen
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/store.ts [app-ssr] (ecmascript)");
'use client';
;
;
const CATEGORY_LABELS = {
    core_ai_technologies: 'Core AI',
    industry_applications: 'Industry',
    business_productivity: 'Business',
    creative_media: 'Creative',
    research_science: 'Research',
    ethics_policy: 'Ethics'
};
function SavedScreen({ onNavigate }) {
    const { contentItems, markArticleRead, markVideoWatched, toggleSaveArticle, toggleSaveVideo } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useAppStore"])();
    const savedItems = contentItems.filter((item)=>item.saved);
    const handleItemClick = (item)=>{
        if (item.type === 'article') markArticleRead(item.id);
        else markVideoWatched(item.id);
        onNavigate('detail', item);
    };
    const handleRemove = (e, item)=>{
        e.stopPropagation();
        if (item.type === 'video') toggleSaveVideo(item.id);
        else toggleSaveArticle(item.id);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen flex flex-col pb-24",
        style: {
            background: 'var(--bg)'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "px-5 pt-12 pb-4",
                style: {
                    background: 'var(--bg)'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        style: {
                            fontSize: '26px',
                            fontWeight: 700,
                            lineHeight: 1.2,
                            color: 'var(--text-1)'
                        },
                        children: "Saved"
                    }, void 0, false, {
                        fileName: "[project]/components/SavedScreen.tsx",
                        lineNumber: 40,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        style: {
                            fontSize: '13px',
                            fontWeight: 500,
                            color: 'var(--text-2)',
                            marginTop: '4px'
                        },
                        children: [
                            savedItems.length,
                            " ",
                            savedItems.length === 1 ? 'item' : 'items'
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/SavedScreen.tsx",
                        lineNumber: 43,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/SavedScreen.tsx",
                lineNumber: 39,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    height: '1px',
                    background: 'var(--border)'
                }
            }, void 0, false, {
                fileName: "[project]/components/SavedScreen.tsx",
                lineNumber: 47,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 overflow-y-auto scrollbar-hide px-5 pt-4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-2xl mx-auto",
                    children: savedItems.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            textAlign: 'center',
                            padding: '60px 20px'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                style: {
                                    fontSize: '15px',
                                    fontWeight: 500,
                                    color: 'var(--text-2)',
                                    marginBottom: '6px'
                                },
                                children: "No saved articles yet."
                            }, void 0, false, {
                                fileName: "[project]/components/SavedScreen.tsx",
                                lineNumber: 54,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                style: {
                                    fontSize: '13px',
                                    color: 'var(--text-3)'
                                },
                                children: "Bookmark an article to see it here."
                            }, void 0, false, {
                                fileName: "[project]/components/SavedScreen.tsx",
                                lineNumber: 57,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/SavedScreen.tsx",
                        lineNumber: 53,
                        columnNumber: 13
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '10px',
                            paddingBottom: '32px'
                        },
                        children: savedItems.map((item)=>{
                            const categoryLabel = CATEGORY_LABELS[item.category] ?? item.category;
                            const readTime = item.type === 'video' ? `${Math.ceil(item.duration / 60)} min video` : `${Math.ceil((item.summary?.split(/\s+/).length || 0) / 200) || 3} min read`;
                            const source = item.type === 'video' ? item.channelName : item.source;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                onClick: ()=>handleItemClick(item),
                                className: "content-card",
                                style: {
                                    padding: '14px 16px',
                                    cursor: 'pointer'
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        style: {
                                            fontSize: '11px',
                                            fontWeight: 400,
                                            color: 'var(--text-3)',
                                            marginBottom: '6px'
                                        },
                                        children: [
                                            categoryLabel,
                                            " · ",
                                            readTime
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/SavedScreen.tsx",
                                        lineNumber: 78,
                                        columnNumber: 21
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        style: {
                                            fontSize: '15px',
                                            fontWeight: 600,
                                            color: 'var(--text-1)',
                                            lineHeight: 1.35,
                                            marginBottom: '10px'
                                        },
                                        children: item.title
                                    }, void 0, false, {
                                        fileName: "[project]/components/SavedScreen.tsx",
                                        lineNumber: 83,
                                        columnNumber: 21
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center'
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                style: {
                                                    fontSize: '11px',
                                                    color: 'var(--text-3)'
                                                },
                                                children: source
                                            }, void 0, false, {
                                                fileName: "[project]/components/SavedScreen.tsx",
                                                lineNumber: 95,
                                                columnNumber: 23
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: (e)=>handleRemove(e, item),
                                                style: {
                                                    fontSize: '16px',
                                                    color: 'var(--text-3)',
                                                    background: 'none',
                                                    border: 'none',
                                                    cursor: 'pointer',
                                                    padding: '0 4px',
                                                    lineHeight: 1
                                                },
                                                onMouseEnter: (e)=>{
                                                    e.currentTarget.style.color = 'var(--destructive)';
                                                },
                                                onMouseLeave: (e)=>{
                                                    e.currentTarget.style.color = 'var(--text-3)';
                                                },
                                                "aria-label": "Remove bookmark",
                                                children: "×"
                                            }, void 0, false, {
                                                fileName: "[project]/components/SavedScreen.tsx",
                                                lineNumber: 96,
                                                columnNumber: 23
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/SavedScreen.tsx",
                                        lineNumber: 94,
                                        columnNumber: 21
                                    }, this)
                                ]
                            }, item.id, true, {
                                fileName: "[project]/components/SavedScreen.tsx",
                                lineNumber: 71,
                                columnNumber: 19
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/components/SavedScreen.tsx",
                        lineNumber: 62,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/SavedScreen.tsx",
                    lineNumber: 50,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/SavedScreen.tsx",
                lineNumber: 49,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/SavedScreen.tsx",
        lineNumber: 36,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/LeaderboardScreen.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>LeaderboardScreen
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/store.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
const weekEntries = [
    {
        rank: 1,
        name: 'R. Chen',
        score: 98
    },
    {
        rank: 2,
        name: 'K. Silva',
        score: 96
    },
    {
        rank: 3,
        name: 'D. Patel',
        score: 94
    },
    {
        rank: 4,
        name: 'M. Jordan',
        score: 92
    },
    {
        rank: 5,
        name: 'A. Rivera',
        score: 90
    },
    {
        rank: 6,
        name: 'T. Brooks',
        score: 88
    },
    {
        rank: 7,
        name: 'L. Khan',
        score: 86
    },
    {
        rank: 8,
        name: 'S. Park',
        score: 84
    },
    {
        rank: 9,
        name: 'N. Ward',
        score: 82
    },
    {
        rank: 10,
        name: 'P. Diaz',
        score: 80
    }
];
const TOTAL_READERS = 247;
function LeaderboardScreen({ onBack }) {
    const { userProfile } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useAppStore"])();
    const currentUserRow = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const rank = Math.max(11, 110 - userProfile.fitnessScore);
        const percentile = Math.max(1, Math.round((TOTAL_READERS - rank + 1) / TOTAL_READERS * 100));
        return {
            rank,
            percentile
        };
    }, [
        userProfile.fitnessScore
    ]);
    const topFive = weekEntries.slice(0, 5);
    const userRank = Math.max(6, currentUserRow.rank) // ensure surrounding rows never overlap top-5
    ;
    const surroundingEntries = [
        {
            rank: userRank - 2,
            name: 'F. Yamamoto',
            score: userProfile.fitnessScore + 4
        },
        {
            rank: userRank - 1,
            name: 'G. Okonkwo',
            score: userProfile.fitnessScore + 2
        },
        {
            rank: userRank,
            name: 'You',
            score: userProfile.fitnessScore
        },
        {
            rank: userRank + 1,
            name: 'H. Lindqvist',
            score: Math.max(0, userProfile.fitnessScore - 2)
        },
        {
            rank: userRank + 2,
            name: 'I. Ferreira',
            score: Math.max(0, userProfile.fitnessScore - 4)
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen flex flex-col pb-24",
        style: {
            background: 'var(--bg)'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "px-5 pt-12 pb-4",
                style: {
                    background: 'var(--bg)'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        style: {
                            fontSize: '26px',
                            fontWeight: 700,
                            lineHeight: 1.2,
                            color: 'var(--text-1)'
                        },
                        children: "Leaderboard"
                    }, void 0, false, {
                        fileName: "[project]/components/LeaderboardScreen.tsx",
                        lineNumber: 56,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        style: {
                            fontSize: '13px',
                            fontWeight: 500,
                            color: 'var(--text-2)',
                            marginTop: '4px'
                        },
                        children: [
                            "This week · ",
                            TOTAL_READERS,
                            " readers"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/LeaderboardScreen.tsx",
                        lineNumber: 59,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/LeaderboardScreen.tsx",
                lineNumber: 55,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    height: '1px',
                    background: 'var(--border)'
                }
            }, void 0, false, {
                fileName: "[project]/components/LeaderboardScreen.tsx",
                lineNumber: 63,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 overflow-y-auto scrollbar-hide px-5",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-2xl mx-auto",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                background: 'var(--accent-light)',
                                border: '1px solid rgba(29,106,255,0.2)',
                                borderRadius: '10px',
                                padding: '14px 16px',
                                margin: '20px 0 24px'
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    style: {
                                        fontSize: '13px',
                                        fontWeight: 700,
                                        color: 'var(--accent)'
                                    },
                                    children: [
                                        "Your rank: #",
                                        currentUserRow.rank
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/LeaderboardScreen.tsx",
                                    lineNumber: 76,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    style: {
                                        fontSize: '11px',
                                        fontWeight: 400,
                                        color: 'var(--accent)',
                                        marginTop: '4px'
                                    },
                                    children: [
                                        userProfile.fitnessScore,
                                        " pts · Top ",
                                        currentUserRow.percentile,
                                        "%"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/LeaderboardScreen.tsx",
                                    lineNumber: 79,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/LeaderboardScreen.tsx",
                            lineNumber: 69,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            style: {
                                fontSize: '11px',
                                fontWeight: 600,
                                letterSpacing: '0.07em',
                                textTransform: 'uppercase',
                                color: 'var(--text-3)',
                                marginBottom: '12px'
                            },
                            children: "Top Rankings"
                        }, void 0, false, {
                            fileName: "[project]/components/LeaderboardScreen.tsx",
                            lineNumber: 85,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                borderTop: '1px solid var(--border)'
                            },
                            children: topFive.map((entry)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        display: 'flex',
                                        alignItems: 'center',
                                        padding: '12px 0',
                                        borderBottom: '1px solid var(--border)'
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            style: {
                                                width: '28px',
                                                fontSize: '13px',
                                                fontWeight: 600,
                                                color: 'var(--text-3)',
                                                textAlign: 'right',
                                                marginRight: '12px'
                                            },
                                            children: entry.rank
                                        }, void 0, false, {
                                            fileName: "[project]/components/LeaderboardScreen.tsx",
                                            lineNumber: 107,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            style: {
                                                flex: 1,
                                                fontSize: '14px',
                                                fontWeight: 500,
                                                color: 'var(--text-1)'
                                            },
                                            children: entry.name
                                        }, void 0, false, {
                                            fileName: "[project]/components/LeaderboardScreen.tsx",
                                            lineNumber: 110,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            style: {
                                                fontSize: '13px',
                                                fontWeight: 600,
                                                color: 'var(--text-2)'
                                            },
                                            children: [
                                                entry.score,
                                                " pts"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/LeaderboardScreen.tsx",
                                            lineNumber: 113,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, entry.rank, true, {
                                    fileName: "[project]/components/LeaderboardScreen.tsx",
                                    lineNumber: 98,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/components/LeaderboardScreen.tsx",
                            lineNumber: 96,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                borderTop: '1px dashed var(--border-strong)',
                                textAlign: 'center',
                                padding: '8px 0',
                                fontSize: '11px',
                                color: 'var(--text-3)',
                                letterSpacing: '0.1em'
                            },
                            children: "· · ·"
                        }, void 0, false, {
                            fileName: "[project]/components/LeaderboardScreen.tsx",
                            lineNumber: 121,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                borderTop: '1px solid var(--border)'
                            },
                            children: surroundingEntries.map((entry)=>{
                                const isUser = entry.name === 'You';
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        display: 'flex',
                                        alignItems: 'center',
                                        padding: '12px 8px',
                                        borderBottom: '1px solid var(--border)',
                                        background: isUser ? 'var(--accent-light)' : 'transparent',
                                        borderRadius: isUser ? '6px' : 0
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            style: {
                                                width: '28px',
                                                fontSize: '13px',
                                                fontWeight: 600,
                                                color: isUser ? 'var(--accent)' : 'var(--text-3)',
                                                textAlign: 'right',
                                                marginRight: '12px'
                                            },
                                            children: entry.rank
                                        }, void 0, false, {
                                            fileName: "[project]/components/LeaderboardScreen.tsx",
                                            lineNumber: 148,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            style: {
                                                flex: 1,
                                                fontSize: '14px',
                                                fontWeight: isUser ? 600 : 500,
                                                color: isUser ? 'var(--accent)' : 'var(--text-1)'
                                            },
                                            children: entry.name
                                        }, void 0, false, {
                                            fileName: "[project]/components/LeaderboardScreen.tsx",
                                            lineNumber: 158,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            style: {
                                                fontSize: '13px',
                                                fontWeight: 600,
                                                color: isUser ? 'var(--accent)' : 'var(--text-2)'
                                            },
                                            children: [
                                                entry.score,
                                                " pts"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/LeaderboardScreen.tsx",
                                            lineNumber: 166,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, entry.rank, true, {
                                    fileName: "[project]/components/LeaderboardScreen.tsx",
                                    lineNumber: 137,
                                    columnNumber: 17
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/components/LeaderboardScreen.tsx",
                            lineNumber: 133,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            style: {
                                fontSize: '12px',
                                color: 'var(--text-3)',
                                textAlign: 'center',
                                padding: '20px 0 32px'
                            },
                            children: "Rankings are anonymous. Adjust visibility in settings."
                        }, void 0, false, {
                            fileName: "[project]/components/LeaderboardScreen.tsx",
                            lineNumber: 178,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/LeaderboardScreen.tsx",
                    lineNumber: 66,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/LeaderboardScreen.tsx",
                lineNumber: 65,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/LeaderboardScreen.tsx",
        lineNumber: 52,
        columnNumber: 5
    }, this);
}
}),
"[project]/app/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AICatchUpApp
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Home$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/house.js [app-ssr] (ecmascript) <export default as Home>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chart-column.js [app-ssr] (ecmascript) <export default as BarChart3>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bookmark$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bookmark$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/bookmark.js [app-ssr] (ecmascript) <export default as Bookmark>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/user.js [app-ssr] (ecmascript) <export default as User>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trophy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trophy$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trophy.js [app-ssr] (ecmascript) <export default as Trophy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$OnboardingScreen$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/OnboardingScreen.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$HomeScreen$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/HomeScreen.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$DetailScreen$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/DetailScreen.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$StatsScreen$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/StatsScreen.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SettingsScreen$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/SettingsScreen.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SavedScreen$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/SavedScreen.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$LeaderboardScreen$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/LeaderboardScreen.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/store.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
;
;
;
;
const NAV_ITEMS = [
    {
        screen: 'home',
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Home$3e$__["Home"],
        label: 'Today'
    },
    {
        screen: 'leaderboard',
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trophy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trophy$3e$__["Trophy"],
        label: 'Leaderboard'
    },
    {
        screen: 'fitness',
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__["BarChart3"],
        label: 'Stats'
    },
    {
        screen: 'saved',
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bookmark$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bookmark$3e$__["Bookmark"],
        label: 'Saved'
    },
    {
        screen: 'settings',
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"],
        label: 'You'
    }
];
const NAV_SCREENS = new Set([
    'home',
    'leaderboard',
    'fitness',
    'saved',
    'settings'
]);
function AICatchUpApp() {
    const [isMounted, setIsMounted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const { currentScreen, selectedArticle, setCurrentScreen, setSelectedArticle, userProfile } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useAppStore"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        setIsMounted(true);
        // Apply persisted dark mode preference on mount
        document.documentElement.classList.toggle('dark', userProfile.theme === 'dark');
    }, []);
    if (!isMounted) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            style: {
                minHeight: '100vh',
                background: 'var(--bg)'
            }
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 36,
            columnNumber: 12
        }, this);
    }
    const handleScreenChange = (screen, article)=>{
        setCurrentScreen(screen);
        if (article) setSelectedArticle(article);
    };
    const showNav = NAV_SCREENS.has(currentScreen);
    const renderScreen = ()=>{
        switch(currentScreen){
            case 'onboarding':
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$OnboardingScreen$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 48,
                    columnNumber: 34
                }, this);
            case 'home':
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$HomeScreen$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    onNavigate: handleScreenChange
                }, void 0, false, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 49,
                    columnNumber: 34
                }, this);
            case 'saved':
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SavedScreen$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    onNavigate: handleScreenChange
                }, void 0, false, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 50,
                    columnNumber: 34
                }, this);
            case 'detail':
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$DetailScreen$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    article: selectedArticle,
                    onBack: ()=>handleScreenChange('home')
                }, void 0, false, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 51,
                    columnNumber: 34
                }, this);
            case 'fitness':
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$StatsScreen$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    onBack: ()=>handleScreenChange('home'),
                    onNavigateToCategory: ()=>handleScreenChange('home')
                }, void 0, false, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 52,
                    columnNumber: 34
                }, this);
            case 'leaderboard':
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$LeaderboardScreen$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    onBack: ()=>handleScreenChange('home')
                }, void 0, false, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 53,
                    columnNumber: 34
                }, this);
            case 'settings':
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SettingsScreen$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    onBack: ()=>handleScreenChange('home')
                }, void 0, false, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 54,
                    columnNumber: 34
                }, this);
            default:
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$OnboardingScreen$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 55,
                    columnNumber: 34
                }, this);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            minHeight: '100vh',
            background: 'var(--bg)'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    minHeight: '100vh',
                    paddingBottom: showNav ? '64px' : 0
                },
                children: renderScreen()
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 61,
                columnNumber: 7
            }, this),
            showNav && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    position: 'fixed',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    zIndex: 50,
                    background: 'var(--surface)',
                    borderTop: '1px solid var(--border)'
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-around',
                        maxWidth: '640px',
                        margin: '0 auto',
                        height: '64px',
                        padding: '0 8px'
                    },
                    children: NAV_ITEMS.map(({ screen, icon: Icon, label })=>{
                        const active = currentScreen === screen;
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>handleScreenChange(screen),
                            style: {
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                gap: '2px',
                                background: 'none',
                                border: 'none',
                                cursor: 'pointer',
                                padding: '6px 12px',
                                color: active ? 'var(--accent)' : 'var(--text-3)',
                                minWidth: '48px'
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                    size: 20
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 86,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    style: {
                                        fontSize: '10px',
                                        fontWeight: 500
                                    },
                                    children: label
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 87,
                                    columnNumber: 19
                                }, this)
                            ]
                        }, screen, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 77,
                            columnNumber: 17
                        }, this);
                    })
                }, void 0, false, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 70,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 66,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 60,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=_0xrhlj3._.js.map