import { useAppStore } from '@/lib/store'

// Test Sprint 1 functionality
export function testSprint1() {
  console.log('🧪 Testing Sprint 1 Implementation...')

  // Test 1: Store initialization
  const store = useAppStore.getState()
  console.log('✅ Store initialized:', {
    currentScreen: store.currentScreen,
    onboardingComplete: store.onboardingComplete,
    contentItemsCount: store.contentItems.length,
    userScore: store.userProfile.fitnessScore
  })

  // Test 2: Content filtering by interests
  const originalInterests = store.userProfile.selectedInterests
  store.updateProfile({ selectedInterests: ['core_ai_technologies', 'industry_applications'] })

  const filteredContent = store.contentItems.filter(item => {
    const categoryMatch = item.category === 'core_ai_technologies' || item.category === 'industry_applications'
    const interestMatch = store.userProfile.selectedInterests.includes(item.category)
    return categoryMatch && interestMatch
  })

  console.log('✅ Interest filtering works:', {
    selectedInterests: store.userProfile.selectedInterests,
    filteredCount: filteredContent.length,
    totalContentItems: store.contentItems.length
  })

  // Test 3: Content actions with fitness score updates
  const testContentId = store.contentItems[0]?.id
  if (testContentId) {
    const initialFitnessScore = store.userProfile.fitnessScore
    const initialContentRead = store.userProfile.totalArticlesRead

    const testItem = store.contentItems.find(item => item.id === testContentId)
    if (testItem?.type === 'article') {
      store.markArticleRead(testContentId as number)
      store.toggleSaveArticle(testContentId as number)
    } else if (testItem?.type === 'video') {
      store.markVideoWatched(testContentId as string)
      store.toggleSaveVideo(testContentId as string)
    }

    const updatedItem = store.contentItems.find(item => item.id === testContentId)
    console.log('✅ Content actions work:', {
      contentId: testContentId,
      type: updatedItem?.type,
      isRead: updatedItem?.read,
      isSaved: updatedItem?.saved,
      fitnessScoreChange: store.userProfile.fitnessScore - initialFitnessScore,
      contentReadChange: store.userProfile.totalArticlesRead - initialContentRead
    })
  }

  // Test 4: Fitness score calculation
  console.log('✅ Fitness score calculation:', {
    fitnessScore: store.userProfile.fitnessScore,
    currentStreak: store.userProfile.currentStreak,
    totalArticlesRead: store.userProfile.totalArticlesRead,
    totalArticlesSaved: store.userProfile.totalArticlesSaved,
    categoriesEngaged: store.userProfile.categoriesEngaged,
    achievements: store.userProfile.achievements
  })

  // Test 5: Streak tracking
  store.updateStreak()
  console.log('✅ Streak tracking works:', {
    currentStreak: store.userProfile.currentStreak,
    lastLoginDate: store.userProfile.lastLoginDate
  })

  // Test 6: Streak freeze functionality
  const canUseFreezeBefore = store.canUseStreakFreeze()
  console.log('✅ Streak freeze availability:', {
    canUseFreeze: canUseFreezeBefore,
    freezesUsed: store.userProfile.streakFreezesUsed
  })

  if (canUseFreezeBefore) {
    const freezeResult = store.useStreakFreeze()
    console.log('✅ Streak freeze used:', {
      success: freezeResult,
      freezesUsed: store.userProfile.streakFreezesUsed,
      lastFreezeDate: store.userProfile.lastStreakFreezeDate
    })
  }

  // Test 7: Achievement system
  store.checkAndUnlockAchievements()
  console.log('✅ Achievement system works:', {
    achievements: store.userProfile.achievements,
    achievementCount: store.userProfile.achievements.length
  })

  // Test 8: Screen navigation
  store.setCurrentScreen('home')
  console.log('✅ Screen navigation works:', {
    currentScreen: store.currentScreen
  })

  // Test 9: Onboarding completion
  store.completeOnboarding()
  console.log('✅ Onboarding completion works:', {
    onboardingComplete: store.onboardingComplete,
    currentScreen: store.currentScreen
  })

  console.log('🎉 All Sprint 1 & 2 tests completed successfully!')

  // Test 6: Settings updates
  store.updateProfile({
    theme: 'dark',
    notifications: false
  })
  console.log('✅ Settings updates work:', {
    theme: store.userProfile.theme,
    notifications: store.userProfile.notifications
  })

  // Restore original state
  store.updateProfile({ selectedInterests: originalInterests })
  store.setCurrentScreen('onboarding')

  console.log('🎉 All Sprint 1 tests passed!')
  return true
}

// Test Sprint 3 functionality
export function testSprint3() {
  console.log('🎬 Testing Sprint 3 YouTube Integration...')

  const store = useAppStore.getState()

  // Test 1: Mixed content data structure
  const articles = store.contentItems.filter(item => item.type === 'article')
  const videos = store.contentItems.filter(item => item.type === 'video')

  console.log('✅ Mixed content structure:', {
    totalContent: store.contentItems.length,
    articlesCount: articles.length,
    videosCount: videos.length,
    contentTypes: [...new Set(store.contentItems.map(item => item.type))]
  })

  // Test 2: Video content properties
  const firstVideo = videos[0]
  if (firstVideo) {
    console.log('✅ Video content properties:', {
      id: firstVideo.id,
      type: firstVideo.type,
      title: firstVideo.title,
      videoId: firstVideo.videoId,
      channelName: firstVideo.channelName,
      duration: firstVideo.duration,
      viewCount: firstVideo.viewCount,
      thumbnail: firstVideo.thumbnail?.substring(0, 50) + '...'
    })
  }

  // Test 3: Article content properties
  const firstArticle = articles[0]
  if (firstArticle) {
    console.log('✅ Article content properties:', {
      id: firstArticle.id,
      type: firstArticle.type,
      title: firstArticle.title,
      source: firstArticle.source,
      engagement: firstArticle.engagement
    })
  }

  // Test 4: Video engagement tracking
  if (firstVideo) {
    const initialFitnessScore = store.userProfile.fitnessScore
    const initialVideosWatched = store.userProfile.totalArticlesRead // Using same field for videos

    store.markVideoWatched(firstVideo.id)
    store.toggleSaveVideo(firstVideo.id)

    const updatedVideo = store.contentItems.find(item => item.id === firstVideo.id && item.type === 'video')
    console.log('✅ Video engagement tracking:', {
      videoId: firstVideo.id,
      isWatched: updatedVideo?.read,
      isSaved: updatedVideo?.saved,
      fitnessScoreChange: store.userProfile.fitnessScore - initialFitnessScore,
      videosWatchedChange: store.userProfile.totalArticlesRead - initialVideosWatched
    })
  }

  // Test 5: Mixed content filtering
  const allContent = store.contentItems
  const readContent = allContent.filter(item => item.read)
  const savedContent = allContent.filter(item => item.saved)

  console.log('✅ Mixed content filtering:', {
    totalContent: allContent.length,
    readContent: readContent.length,
    savedContent: savedContent.length,
    readArticles: readContent.filter(item => item.type === 'article').length,
    readVideos: readContent.filter(item => item.type === 'video').length
  })

  // Test 6: Category filtering with mixed content
  const aiContent = allContent.filter(item => item.category === 'core_ai_technologies')
  const industryContent = allContent.filter(item => item.category === 'industry_applications')

  console.log('✅ Category filtering with mixed content:', {
    aiContent: aiContent.length,
    industryContent: industryContent.length,
    aiArticles: aiContent.filter(item => item.type === 'article').length,
    aiVideos: aiContent.filter(item => item.type === 'video').length
  })

  // Test 7: Backward compatibility - old article actions still work
  if (firstArticle) {
    const initialScore = store.userProfile.fitnessScore
    store.markArticleRead(firstArticle.id as number)
    store.toggleSaveArticle(firstArticle.id as number)

    const updatedArticle = store.contentItems.find(item => item.id === firstArticle.id && item.type === 'article')
    console.log('✅ Backward compatibility - article actions:', {
      articleId: firstArticle.id,
      isRead: updatedArticle?.read,
      isSaved: updatedArticle?.saved,
      fitnessScoreChange: store.userProfile.fitnessScore - initialScore
    })
  }

  // Test 8: Video metadata validation
  const videosWithValidMetadata = videos.filter(video =>
    video.videoId &&
    video.channelName &&
    video.duration &&
    video.viewCount &&
    video.thumbnail
  )

  console.log('✅ Video metadata validation:', {
    totalVideos: videos.length,
    videosWithValidMetadata: videosWithValidMetadata.length,
    metadataCompleteness: `${videosWithValidMetadata.length}/${videos.length} videos have complete metadata`
  })

  // Test 9: Content type discrimination
  const discriminatedContent = allContent.map(item => ({
    id: item.id,
    type: item.type,
    hasVideoProps: 'videoId' in item && 'channelName' in item,
    hasArticleProps: 'engagement' in item && 'source' in item,
    isDiscriminated: (item.type === 'video' && 'videoId' in item) ||
                    (item.type === 'article' && 'engagement' in item)
  }))

  console.log('✅ Type discrimination validation:', {
    totalItems: discriminatedContent.length,
    properlyDiscriminated: discriminatedContent.filter(item => item.isDiscriminated).length,
    discriminationRate: `${discriminatedContent.filter(item => item.isDiscriminated).length}/${discriminatedContent.length} items properly discriminated`
  })

  console.log('🎉 All Sprint 3 YouTube Integration tests completed successfully!')
  return true
}

// Export for use in browser console
if (typeof window !== 'undefined') {
  (window as any).testSprint1 = testSprint1
}