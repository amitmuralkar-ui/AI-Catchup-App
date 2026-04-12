'use client'

import { useAppStore } from '@/lib/store'

interface SavedScreenProps {
  onNavigate: (screen: string, article?: any) => void
}

const CATEGORY_LABELS: Record<string, string> = {
  core_ai_technologies:  'Core AI',
  industry_applications: 'Industry',
  business_productivity: 'Business',
  creative_media:        'Creative',
  research_science:      'Research',
  ethics_policy:         'Ethics',
}

export default function SavedScreen({ onNavigate }: SavedScreenProps) {
  const { contentItems, markArticleRead, markVideoWatched, toggleSaveArticle, toggleSaveVideo } = useAppStore()

  const savedItems = contentItems.filter(item => item.saved)

  const handleItemClick = (item: typeof contentItems[0]) => {
    if (item.type === 'article') markArticleRead(item.id)
    else markVideoWatched(item.id)
    onNavigate('detail', item)
  }

  const handleRemove = (e: React.MouseEvent, item: typeof contentItems[0]) => {
    e.stopPropagation()
    if (item.type === 'video') toggleSaveVideo(item.id)
    else toggleSaveArticle(item.id)
  }

  return (
    <div className="min-h-screen flex flex-col pb-24" style={{ background: 'var(--bg)' }}>

      {/* Header */}
      <div className="px-5 pt-12 pb-4" style={{ background: 'var(--bg)' }}>
        <h1 style={{ fontSize: '26px', fontWeight: 700, lineHeight: 1.2, color: 'var(--text-1)' }}>
          Saved
        </h1>
        <p style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-2)', marginTop: '4px' }}>
          {savedItems.length} {savedItems.length === 1 ? 'item' : 'items'}
        </p>
      </div>
      <div style={{ height: '1px', background: 'var(--border)' }} />

      <div className="flex-1 overflow-y-auto scrollbar-hide px-5 pt-4">
        <div className="max-w-2xl mx-auto">

          {savedItems.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px' }}>
              <p style={{ fontSize: '15px', fontWeight: 500, color: 'var(--text-2)', marginBottom: '6px' }}>
                No saved articles yet.
              </p>
              <p style={{ fontSize: '13px', color: 'var(--text-3)' }}>
                Bookmark an article to see it here.
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', paddingBottom: '32px' }}>
              {savedItems.map((item) => {
                const categoryLabel = CATEGORY_LABELS[item.category] ?? item.category
                const readTime = item.type === 'video'
                  ? `${Math.ceil((item.duration as number) / 60)} min video`
                  : `${Math.ceil((item.summary?.split(/\s+/).length || 0) / 200) || 3} min read`
                const source = item.type === 'video' ? (item as any).channelName : item.source

                return (
                  <div
                    key={item.id}
                    onClick={() => handleItemClick(item)}
                    className="content-card"
                    style={{ padding: '14px 16px', cursor: 'pointer' }}
                  >
                    {/* Meta */}
                    <p style={{ fontSize: '11px', fontWeight: 400, color: 'var(--text-3)', marginBottom: '6px' }}>
                      {categoryLabel}&nbsp;·&nbsp;{readTime}
                    </p>

                    {/* Title */}
                    <p style={{
                      fontSize: '15px',
                      fontWeight: 600,
                      color: 'var(--text-1)',
                      lineHeight: 1.35,
                      marginBottom: '10px',
                    }}>
                      {item.title}
                    </p>

                    {/* Footer */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '11px', color: 'var(--text-3)' }}>{source}</span>
                      <button
                        onClick={(e) => handleRemove(e, item)}
                        style={{
                          fontSize: '16px',
                          color: 'var(--text-3)',
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          padding: '0 4px',
                          lineHeight: 1,
                        }}
                        onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = 'var(--destructive)' }}
                        onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-3)' }}
                        aria-label="Remove bookmark"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}

        </div>
      </div>
    </div>
  )
}
