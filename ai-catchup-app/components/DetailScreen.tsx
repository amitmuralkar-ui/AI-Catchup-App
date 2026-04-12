'use client'

import { useAppStore } from '@/lib/store'

interface DetailScreenProps {
  article: any
  onBack: () => void
}

const CATEGORY_LABELS: Record<string, string> = {
  core_ai_technologies:  'Core AI',
  industry_applications: 'Industry',
  business_productivity: 'Business',
  creative_media:        'Creative',
  research_science:      'Research',
  ethics_policy:         'Ethics',
}

export default function DetailScreen({ article, onBack }: DetailScreenProps) {
  const { toggleSaveArticle, toggleSaveVideo, markVideoWatched, recordArticleEngagement } = useAppStore()

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--bg)' }}>
        <div className="text-center px-6">
          <h2 style={{ fontSize: '20px', fontWeight: 600, color: 'var(--text-1)', marginBottom: '16px' }}>
            Content not found
          </h2>
          <button className="btn-ghost" onClick={onBack}>Go Back</button>
        </div>
      </div>
    )
  }

  const isVideo = article.type === 'video'
  const categoryLabel = CATEGORY_LABELS[article.category] ?? article.category
  const source = isVideo ? article.channelName : article.source
  const readTimeMinutes = isVideo
    ? Math.ceil((article.duration as number) / 60)
    : Math.ceil((article.summary?.split(/\s+/).length || 0) / 200) || 3
  const readLabel = isVideo ? `${readTimeMinutes} min video` : `${readTimeMinutes} min read`

  const handleShare = () => {
    const text = `${article.title} — ${source}`
    navigator.clipboard.writeText(text).catch(() => {})
    if (!isVideo) recordArticleEngagement(article.id, 'share')
  }

  const handleBookmark = () => {
    if (isVideo) toggleSaveVideo(article.id)
    else toggleSaveArticle(article.id)
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg)' }}>

      {/* ── Back nav ── */}
      <div className="flex items-center gap-2 px-5 pt-14 pb-4">
        <button
          onClick={onBack}
          style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-2)', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          <span style={{ fontSize: '12px', fontWeight: 500 }}>{categoryLabel}</span>
        </button>
      </div>
      <div style={{ height: '1px', background: 'var(--border)' }} />

      {/* ── Content ── */}
      <div className="flex-1 overflow-y-auto scrollbar-hide px-5 pb-10">
        <div className="max-w-2xl mx-auto">

          {/* Title */}
          <h1 style={{
            fontSize: '22px',
            fontWeight: 700,
            lineHeight: 1.3,
            color: 'var(--text-1)',
            marginTop: '20px',
            marginBottom: '10px',
          }}>
            {article.title}
          </h1>

          {/* Metadata */}
          <p style={{ fontSize: '11px', color: 'var(--text-3)', marginBottom: '20px' }}>
            {source}&nbsp;·&nbsp;{article.time}&nbsp;·&nbsp;{readLabel}
          </p>
          <div style={{ height: '1px', background: 'var(--border)', marginBottom: '20px' }} />

          {/* Video embed */}
          {isVideo && (
            <div className="mx-auto aspect-video rounded-lg overflow-hidden mb-5" style={{ background: '#000' }}>
              <iframe
                src={`https://www.youtube.com/embed/${article.videoId}?rel=0`}
                title={article.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                onLoad={() => markVideoWatched(article.id)}
              />
            </div>
          )}

          {/* Body summary */}
          <p style={{
            fontSize: '15px',
            fontWeight: 400,
            lineHeight: 1.7,
            color: 'var(--text-2)',
            marginBottom: '20px',
          }}>
            {article.summary}
          </p>

          {/* Key Takeaways */}
          <div style={{
            background: 'var(--accent-light)',
            border: '1px solid rgba(29,106,255,0.15)',
            borderRadius: '6px',
            padding: '12px 14px',
            marginBottom: '20px',
          }}>
            <p style={{ fontSize: '12px', fontWeight: 600, color: 'var(--accent)', marginBottom: '8px' }}>
              Key Takeaways
            </p>
            <ul style={{ paddingLeft: '16px', margin: 0 }}>
              {(article.takeaways ?? [
                'Improved reasoning capabilities across multiple benchmarks',
                'Enhanced multimodal processing for better context understanding',
                'Optimized training methods for faster convergence',
              ]).map((point: string, i: number) => (
                <li
                  key={i}
                  style={{
                    fontSize: '13px',
                    color: 'var(--text-1)',
                    marginBottom: i < 2 ? '4px' : 0,
                    lineHeight: 1.5,
                  }}
                >
                  {point}
                </li>
              ))}
            </ul>
          </div>

          {/* Source link */}
          {!isVideo ? (
            <a
              href={article.url ?? article.sourceUrl ?? '#'}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-block',
                fontSize: '12px',
                fontWeight: 600,
                color: 'var(--accent)',
                textDecoration: 'none',
                marginBottom: '24px',
              }}
            >
              Read full article ↗
            </a>
          ) : (
            <a
              href={`https://youtube.com/watch?v=${article.videoId}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-block',
                fontSize: '12px',
                fontWeight: 600,
                color: 'var(--accent)',
                textDecoration: 'none',
                marginBottom: '24px',
              }}
            >
              Watch on YouTube ↗
            </a>
          )}

          {/* Ghost action buttons */}
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              onClick={handleBookmark}
              className="btn-ghost"
              style={{
                flex: 1,
                color: article.saved ? 'var(--accent)' : undefined,
                borderColor: article.saved ? 'var(--accent)' : undefined,
              }}
            >
              {article.saved ? 'Bookmarked' : 'Bookmark'}
            </button>
            <button onClick={handleShare} className="btn-ghost" style={{ flex: 1 }}>
              Share
            </button>
          </div>

        </div>
      </div>
    </div>
  )
}
