# Technical Architecture Document
## AI Catch-Up: Personalized AI Intelligence Briefings

**Date**: April 4, 2026  
**Architect**: Winston  
**Version**: 1.2 - V2 UX Compatibility Confirmed  
**Status**: Architecture Stable — V2 UX Adopted (frontend only)

> **V2 UX Note (April 4, 2026)**: The approved minimalist UX prototype (V2) requires **no backend or infrastructure changes**. All services, data models, API contracts, and async jobs are unaffected. The V2 UX is a frontend presentation layer change — design tokens, component structure, and navigation labels. Onboarding now collects `name` at Step 3 and defers notification preference to Settings post-onboarding; all underlying data fields remain identical. The `expertise_level` enum values (`beginner`/`intermediate`/`expert`) are unchanged — V2 display labels map 1:1. Gamification data (fitness score, streaks, challenges) continues to be computed and stored identically; the only change is that this data is now surfaced exclusively on the Stats screen, not inline in the content feed.

---

## Executive Summary

This document defines the technical architecture for AI Catch-Up, translating the product requirements into concrete system design decisions. The architecture balances three competing priorities:

- **Performance**: Sub-200ms personalization + summary generation for 50K+ DAU
- **Cost Efficiency**: Optimize LLM API spend (150K+ calls/day) through caching, batching, multi-model strategy
- **Scalability**: Handle 10x growth (500K DAU) without architectural redesign

**Key Design Decisions**:
1. **Modular Microservices** - Loosely coupled services for content aggregation, classification, summarization, and personalization
2. **Async Processing** - Summary generation happens offline; users receive pre-computed briefs
3. **Tiered LLM Strategy** - Different models for different tasks (fast cheap models for tagging, premium models for summaries)
4. **ML Classification Pipeline** - Dedicated classifier buckets content into Models/Use Cases/Releases
5. **Edge Caching & CDN** - Global distribution of static content and summaries

---

## 1. System Architecture Overview

### 1.1 High-Level Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                                                                       │
│  CLIENT LAYER                                                         │
│  ┌──────────────┐         ┌──────────────┐       ┌──────────────┐   │
│  │ Web UI       │         │ Mobile PWA   │       │ Native Apps  │   │
│  │ (React/Next) │         │ (PWA)        │       │ (iOS/Android)│   │
│  └──────┬───────┘         └──────┬───────┘       └──────┬───────┘   │
│         │                        │                       │            │
│         └────────────────┬───────┴───────────────────────┘            │
│                          │ GraphQL / REST API                         │
│         ┌────────────────▼─────────────────┐                         │
│         │   CDN (CloudFlare/CloudFront)    │ Static content, cached  │
│         │   summaries, user preferences    │ briefs                  │
│         └────────────────┬─────────────────┘                         │
│                          │                                            │
├──────────────────────────┼──────────────────────────────────────────┤
│                          │                                            │
│  API GATEWAY LAYER       │                                            │
│  ┌──────────────────────▼─────────┐                                 │
│  │ API Gateway (Kong/AWS ALB)      │ Rate limiting, auth, routing   │
│  │ - Authentication (JWT/OAuth)    │                                 │
│  │ - Rate limiting (per user)      │                                 │
│  │ - Request validation            │                                 │
│  └──────────────────────┬──────────┘                                 │
│                         │                                             │
├────────────────────────────────────────────────────────────────────┤
│                         │                                             │
│  CORE SERVICES LAYER    │                                             │
│                         │                                             │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ 1. BRIEF SERVICE (Node.js/Python)                           │   │
│  │    Retrieves user's daily brief + AI Fitness               │   │
│  │    - Checks cache for pre-generated brief                  │   │
│  │    - Personalizes based on user prefs, engagement history   │   │
│  │    - Returns categorized content (6 categories: Core AI, Industry, Business, Creative, Research, Ethics) │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                       │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ 2. PERSONALIZATION SERVICE (Python/ML)                      │   │
│  │    Scoring & ranking for user's brief                      │   │
│  │    - Content Score = (Category × Topic × Recency × Source) │   │
│  │    - Redis cache for user models (trained offline)          │   │
│  │    - Inference API: < 50ms per user                         │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                       │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ 3. USER ENGAGEMENT SERVICE (Node.js)                        │   │
│  │    AI Fitness tracking & scoring                           │   │
│  │    - Real-time fitness score calculation                    │   │
│  │    - Streak management, achievement unlocking               │   │
│  │    - Leaderboard computation (once daily)                   │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                       │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ 4. CONTENT SERVICE (Node.js)                                │   │
│  │    Source content retrieval & metadata                     │   │
│  │    - Fetches from content database                          │   │
│  │    - Returns summary + engagement options                   │   │
│  │    - Tracks user engagement (clicks, bookmarks, shares)     │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                       │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ 5. SETTINGS SERVICE (Node.js)                               │   │
│  │    User preferences & configuration                        │   │
│  │    - Category preferences, topic interests                  │   │
│  │    - Notification settings, expertise level                 │   │
│  │    - Source trust weights, display preferences              │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                       │
├────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ASYNCHRONOUS JOBS LAYER (Orchestrated by Celery/BullMQ)            │
│                                                                       │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │ JOB 1: Daily Summary Generation (Runs 2x/day: 6AM, 6PM UTC) │  │
│  │   For each user:                                             │  │
│  │   1. Fetch new content since last brief                      │  │
│  │   2. Run through classification pipeline (6 categories: Core AI, Industry, Business, Creative, Research, Ethics)      │  │
│  │   3. Score & rank content for user                           │  │
│  │   4. Generate category-specific summaries (via LLM)          │  │
│  │   5. Cache brief for quick delivery                          │  │
│  │   6. Trigger notifications                                   │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                                                                       │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │ JOB 2: Content Classification Pipeline (Every 2 hrs)         │  │
│  │   For each new content item:                                 │  │
│  │   1. Extract (RSS, web scrape, YouTube API)                  │  │
│  │   2. Classify into categories (6 categories: Core AI, Industry, Business, Creative, Research, Ethics)    │  │
│  │   3. Extract metadata (source, publish date, author, etc.)   │  │
│  │   4. Index for search & filtering                            │  │
│  │   5. Store in PostgreSQL + Elasticsearch                     │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                                                                       │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │ JOB 3: LLM Batch Summarization (After classification)        │  │
│  │   Process N classified items:                                │  │
│  │   1. Batch items by category (reduce API calls)              │  │
│  │   2. Generate summaries asynchronously                       │  │
│  │   3. Store summaries + metadata in database                  │  │
│  │   4. Update cache with new summaries                         │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                                                                       │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │ JOB 4: Leaderboard & Achievement Updates (Daily)             │  │
│  │   1. Calculate scores for all users                          │  │
│  │   2. Rank users for leaderboards                             │  │
│  │   3. Unlock achievement badges                               │  │
│  │   4. Send notifications for milestones                       │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                                                                       │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │ JOB 5: ML Model Retraining (Weekly)                          │  │
│  │   1. Collect new engagement data                             │  │
│  │   2. Retrain personalization & classification models         │  │
│  │   3. A/B test new model versions                             │  │
│  │   4. Deploy best performer to production                     │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                                                                       │
├────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  DATA LAYER                                                          │
│                                                                       │
│  ┌──────────────────┐  ┌──────────────────┐  ┌────────────────────┐ │
│  │ PostgreSQL       │  │ Redis Cache      │  │ Elasticsearch      │ │
│  │ - Users          │  │ - User models    │  │ - Content index    │ │
│  │ - Content        │  │ - Cached briefs  │  │ - Search engine    │ │
│  │ - Engagement log │  │ - Session state  │  │ - Analytics         │ │
│  │ - Fitness scores │  │ - Rate limit     │  │ - Full-text search │ │
│  │ - Bookmarks      │  │ - Prefetch data  │  │                    │ │
│  └──────────────────┘  └──────────────────┘  └────────────────────┘ │
│                                                                       │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ S3 / Object Storage - Content backups, model artifacts      │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                       │
├────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  EXTERNAL INTEGRATIONS                                               │
│                                                                       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐               │
│  │ LLM APIs     │  │ Data Sources │  │ Services     │               │
│  │ - Claude     │  │ - RSS feeds  │  │ - Auth0/JWT  │               │
│  │ - GPT-4      │  │ - YouTube    │  │ - Stripe     │               │
│  │ - Llama      │  │ - Reddit API │  │ - SendGrid   │               │
│  │ (tiered)     │  │ - Web scrape │  │ - Slack      │               │
│  │              │  │ - GitHub     │  │ - Analytics  │               │
│  └──────────────┘  └──────────────┘  └──────────────┘               │
│                                                                       │
└─────────────────────────────────────────────────────────────────────┘
```

### 1.2 Deployment Architecture

**Production Environment** (AWS recommended):
- **Frontend**: CloudFront (CDN) → S3 (static assets)
- **API Gateway**: AWS ALB + API Gateway (auto-scaling)
- **Services**: ECS Fargate (containerized microservices)
- **Data**: RDS PostgreSQL (managed), ElastiCache Redis, S3
- **Jobs**: Lambda + ECS for scheduled tasks
- **LLM**: Claude API (primary), GPT-4 (fallback), Llama (cost-optimized)
- **Monitoring**: CloudWatch, DataDog, PagerDuty

**Multi-Region Strategy**: Primary region (US-East-1) + standby (EU-West-1) for resilience

---

## 2. Data Architecture

### 2.1 Data Model (PostgreSQL)

```sql
-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  created_at TIMESTAMP,
  expertise_level ENUM('beginner', 'intermediate', 'expert'),
  notification_preference ENUM('daily', 'weekly'),
  last_login TIMESTAMP,
  --  Indexed for frequent queries
);

-- User preferences (1-to-1 with users)
CREATE TABLE user_preferences (
  user_id UUID PRIMARY KEY REFERENCES users(id),
  category_weights JSONB, -- {"core_ai_technologies": 40, "industry_applications": 60, "business_productivity": 30, "creative_media": 20, "research_science": 25, "ethics_policy": 15}
  topic_interests JSONB, -- ["NLP", "CV", "RL", "GenerativeAI"]
  source_weights JSONB, -- {"arxiv": 1.0, "hn": 0.8, "reddit": 0.6}
  summary_depth ENUM('brief', 'detailed'), -- Per expertise level
  timezone VARCHAR(50),
  updated_at TIMESTAMP
);

-- Content table (all sources aggregated)
CREATE TABLE content (
  id UUID PRIMARY KEY,
  title VARCHAR(500) NOT NULL,
  source_type ENUM('arxiv', 'hn', 'techcrunch', 'github', 'youtube', 'reddit', 'medium'),
  source_id VARCHAR(255), -- Original ID from source (e.g., arxiv:2024.03421)
  url VARCHAR(2048),
  published_at TIMESTAMP NOT NULL,
  
  -- Classification (populated by ML classifier)
  category ENUM('core_ai_technologies', 'industry_applications', 'business_productivity', 'creative_media', 'research_science', 'ethics_policy'),
  category_confidence FLOAT, -- 0.0-1.0
  topic_tags JSONB, -- ["transformer", "llm", "computer_vision"]
  
  -- Metadata
  author VARCHAR(255),
  description TEXT,
  engagement_summary JSONB, -- {"youtube_views": 5000, "github_stars": 150}
  
  -- For content quality & relevance
  source_quality_score FLOAT, -- 0.0-1.0 (ArXiv high, Reddit low)
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP,
  
  INDEX idx_published_at (published_at),
  INDEX idx_category (category),
  INDEX idx_topic_tags USING GIN (topic_tags)
);

-- Content Summaries (pre-computed, cached)
CREATE TABLE content_summaries (
  id UUID PRIMARY KEY,
  content_id UUID NOT NULL REFERENCES content(id),
  
  -- Category-specific summary
  category ENUM('core_ai_technologies', 'industry_applications', 'business_productivity', 'creative_media', 'research_science', 'ethics_policy'),
  headline VARCHAR(500),
  summary_text TEXT,
  summary_bullets JSONB, -- Array of key points
  
  -- Metadata for rendering
  summary_depth ENUM('brief', 'detailed'),
  llm_model_used VARCHAR(50), -- "claude-sonnet-3", "gpt-4-turbo", etc
  
  created_at TIMESTAMP,
  expires_at TIMESTAMP, -- Summaries cached for 30 days
  
  INDEX idx_content_id (content_id),
  INDEX idx_category (category)
);

-- User engagement tracking
CREATE TABLE user_engagement (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id),
  content_id UUID NOT NULL REFERENCES content(id),
  
  action ENUM('view', 'click', 'read', 'bookmark', 'share', 'watch_video'),
  duration_seconds INT, -- Time spent on article
  timestamp TIMESTAMP,
  
  INDEX idx_user_id_timestamp (user_id, timestamp)
);

-- AI Fitness Score (snapshot: denormalized for fast queries)
CREATE TABLE fitness_scores (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id),
  date DATE,
  
  -- Score components
  engagement_depth_pts INT,
  category_coverage_pts INT,
  source_diversity_pts INT,
  topic_breadth_pts INT,
  consistency_multiplier FLOAT,
  
  -- Final score
  total_score INT, -- 0-100
  percentile FLOAT, -- 0.0-1.0 (user's position vs all users)
  
  -- Streak management
  current_streak INT,
  streak_frozen BOOLEAN,
  last_logged_date DATE,
  
  PRIMARY KEY (user_id, date),
  INDEX idx_user_date (user_id, date)
);

-- User daily briefs (cached for fast delivery)
CREATE TABLE user_briefs (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id),
  brief_date DATE,
  
  -- Cached brief structure
  brief_content JSONB, -- {
                       --   "core_ai_technologies": [{...}, {...}],
                       --   "industry_applications": [{...}],
                       --   "business_productivity": [{...}],
                       --   "creative_media": [{...}],
                       --   "research_science": [{...}],
                       --   "ethics_policy": [{...}]
                       -- }
  
  created_at TIMESTAMP,
  delivered_at TIMESTAMP,
  viewed_at TIMESTAMP,
  
  PRIMARY KEY (user_id, brief_date),
  INDEX idx_user_date (user_id, brief_date)
);

-- Bookmarks (user-saved content)
CREATE TABLE bookmarks (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id),
  content_id UUID NOT NULL REFERENCES content(id),
  created_at TIMESTAMP,
  
  UNIQUE(user_id, content_id),
  INDEX idx_user_id (user_id)
);
```

### 2.2 Caching Strategy (Redis)

**Cache Layers**:

```
1. USER MODEL CACHE (Redis)
   Key: user:{user_id}:model
   Value: Serialized ML model (feature weights for personalization)
   TTL: 7 days (retrains weekly)
   
2. BRIEF CACHE (Redis)
   Key: brief:{user_id}:{date}
   Value: Pre-computed daily brief (JSON)
   TTL: 48 hours (generated 2x daily)
   
3. CONTENT METADATA CACHE (Redis)
   Key: content:{content_id}:meta
   Value: Content + classification + summary
   TTL: 30 days (expires with summary)
   
4. LEADERBOARD CACHE (Redis)
   Key: leaderboard:{period} (e.g., "week", "all_time")
   Value: Sorted set of (user_id, score) pairs
   TTL: 24 hours (updated daily at midnight)
   
5. USER PREFERENCES CACHE (Redis)
   Key: user:{user_id}:prefs
   Value: Serialized user preferences (categories, topics, weights)
   TTL: 1 hour (frequently accessed, quick invalidation on change)
   
6. SESSION CACHE (Redis)
   Key: session:{session_id}
   Value: User auth + temporary state
   TTL: 24 hours
```

**Cache Invalidation Strategy**:
- Brief cache: Invalidated after new brief generation
- Leaderboard: Invalidated at 1 AM UTC daily
- User preferences: Invalidated on user settings change
- Content: Invalidated when summary expires

### 2.3 Elasticsearch Indexing

**Index Structure** (for search & filtering):

```json
{
  "mappings": {
    "properties": {
      "id": { "type": "keyword" },
      "title": { "type": "text", "analyzer": "english" },
      "description": { "type": "text", "analyzer": "english" },
      "category": { "type": "keyword" },
      "topic_tags": { "type": "keyword" },
      "source_type": { "type": "keyword" },
      "published_at": { "type": "date" },
      "author": { "type": "keyword" },
      "engagement_summary": { "type": "object" },
      "source_quality_score": { "type": "float" }
    }
  }
}
```

**Search Queries**:
- Full-text content search (for bookmark search feature)
- Faceted filtering (by category, topic, source, date)
- Trending content (by engagement)

---

## 3. LLM Strategy & Cost Optimization

### 3.1 Tiered LLM Approach

**Challenge**: 50K DAU × 3 categories × ~3 items/category = 450K summaries/day

**Solution**: Use different LLMs for different tasks based on cost-quality tradeoff

| Task | Model | Rationale | Est. Cost/Call | Daily Calls | Daily Cost |
|------|-------|-----------|----------------|-------------|------------|
| **Content Classification** | Llama 2 (self-hosted or local) | Fast, cheap categorization | $0.0001 | 150K | $15 |
| **Brief Summary Gen** | Claude 3 Sonnet | Balanced quality/cost | $0.003 | 150K | $450 |
| **Research Summary Gen** | Claude 3.5 (research-heavy) | High quality for models | $0.02 | 30K | $600 |
| **Executive Summary Gen** | GPT-4 Turbo | Premium for releases | $0.03 | 20K | $600 |
| **Fallback/Backfill** | Open source (Llama 13B) | Emergency fallback | $0.0005 | 10K | $5 |

**Daily LLM Cost**: ~$1,670/day (50K DAU) = **$51K/month**

### 3.2 Cost Optimization Tactics

1. **Batch Processing**
   - Group 10-20 items into single API call
   - Use "system" message that summarizes multiple items at once
   - Reduces calls by 70%
   - **New monthly cost**: ~$15K

2. **Caching & Reuse**
   - Store summaries for 30 days
   - If same content re-indexed, retrieve cached summary
   - ~20% of content is duplicated across sources (HN appears on Reddit, etc.)
   - **Savings**: ~$3K/month

3. **Content Filtering Before LLM**
   - Pre-filter low-quality content (engagement score < threshold)
   - Skip summarizing low-priority items
   - Only summarize top 20% of content
   - **Additional savings**: ~$4K/month

4. **Model Inference Server** (Optional post-MVP)
   - Self-host Llama for classification (eliminate $15/day)
   - Potentially self-host for low-tier summaries
   - Trade: +$2K/month infra, save ~$5K/month on API
   - **Net savings**: ~$3K/month

**Optimized Monthly Cost**: **~$8-10K/month** (vs. initial $50K)

**Per-User CAC**: $10,000 / 50,000 users = **$0.20/user/month** ✅

---

## 4. Content Classification Pipeline

### 4.1 ML Classification System

**Goal**: Automatically bucket content into 🤖 Core AI | 🏥 Industry | 💼 Business | 🎨 Creative | 🔬 Research | ⚖️ Ethics

**Approach**: Multi-label text classifier with fine-tuned transformer

**Model**: Fine-tuned BERT/RoBERTa on labeled AI content

**Training Data**:
- 5K labeled examples (collected during MVP beta)
- Classes: new_models, new_use_cases, new_releases (multi-label allowed)
- Example: "GPT-4 Turbo Released" → [new_models=0.95, new_releases=0.90]

**Pipeline**:

```
1. Content Extract
   Input: RSS XML, web page, YouTube transcript, Reddit thread
   → Parse title, description, content
   
2. Preprocessing
   → Clean HTML, expand URLs, extract metadata
   → Remove duplicates (fuzzy match on title)
   
3. Classification (Inference)
   → Input: [title, description, author, source_type]
   → Model: Fine-tuned RoBERTa (hosted on GPU)
   → Output: {new_models: 0.92, new_use_cases: 0.15, new_releases: 0.03}
   → Select categories with confidence > 0.5
   
4. Metadata Extraction
   → Extract topic tags (NLP, CV, RL, etc.) using keyword matching
   → Extract key metrics (if present)
   → Assign source quality score
   
5. Storage
   → Insert into PostgreSQL content table
   → Index in Elasticsearch
   → Publish event for summary generation job
```

**Inference Performance**:
- Batch size: 32
- Latency: ~50ms per item (on GPU)
- Throughput: ~2,000 items/hour
- Cost: Self-hosted GPU instance (~$50/month if on Runpod/Lambda Labs)

**Retraining**: Weekly (new data from user engagement + manual labels)

---

## 5. Summary Generation Strategy

### 5.1 Async Summary Generation

**Flow**:

```
1. Content Classified (see section 4)
   → Event published to queue: "content.classified"
   
2. Summary Generation Job Triggered
   → Check if summary already cached (content deduplication)
   → If cached, skip to step 4
   → If new, proceed to step 3
   
3. LLM Summary Call (Async, batched)
   - Wait for 10-20 items to accumulate (max 5 min wait)
   - Batch call to Claude/GPT-4 with system prompt for category
   - Store summary in content_summaries table
   - Cache in Redis
   
4. Brief Assembly
   - For each user:
     - Select top 12-18 content items per personalization score
     - Retrieve pre-generated summaries
     - Assemble into categorized brief structure
     - Cache brief in Redis
   
5. Notification Trigger
   - Email/push notifications sent to user
   - Brief ready for next morning view
```

**Key Point**: Summaries are pre-generated ASYNC, so user's API call is fast (Redis hit)

### 5.2 Summary Formats by Category

**🤖 CORE AI TECHNOLOGIES Summary Template**:
```json
{
  "headline": "GPT-4o Multimodal Model Released",
  "architecture_summary": "Unified transformer with vision, text, audio in single model. 128K context window.",
  "capabilities": ["Vision understanding", "Improved reasoning", "Faster inference"],
  "performance": {
    "benchmark": "MMLU",
    "score": 92.3,
    "improvement_vs_prev": "+2.1%"
  },
  "implications": "Consolidates need for separate vision models. Major implications for multimodal applications.",
  "links": {
    "paper": "https://...",
    "github": "https://...",
    "official": "https://..."
  }
}
```

**🏥 INDUSTRY APPLICATIONS Summary Template**:
```json
{
  "headline": "AI Powers Autonomous Robotics in Warehouses",
  "problem_solved": "Automate repetitive warehouse packing tasks. Reduce labor costs 40%, increase throughput 2x.",
  "implementation": {
    "tech_stack": "Vision Transformer + RL for grasping",
    "cost": "$50K per unit",
    "training_time": "2 weeks"
  },
  "results": {
    "accuracy": "94% successful grasps",
    "throughput": "100 items/hour",
    "payback_period": "8 months"
  },
  "try_it": "Available as cloud API: api.warehouse-ai.com",
  "links": {
    "tutorial": "https://...",
    "github": "https://...",
    "live_demo": "https://..."
  }
}
```

**💼 BUSINESS & PRODUCTIVITY Summary Template**:
```json
{
  "headline": "Claude 4 Released - 200K Context Window",
  "features": ["200K context (up from 100K)", "Faster processing", "Lower pricing"],
  "availability": {
    "regions": ["US", "EU", "Asia"],
    "pricing": "$20/M tokens input, $60/M tokens output",
    "access": "Public beta, available now"
  },
  "competitive_context": "1.5x cheaper than GPT-5, same speed",
  "business_impact": "Reduces summarization costs. Enables long-context retrieval-augmented generation.",
  "links": {
    "announcement": "https://...",
    "pricing": "https://...",
    "docs": "https://..."
  }
}
```

---

## 6. Personalization Engine

### 6.1 Real-Time Scoring Algorithm

**Goal**: Rank 150+ daily content items for user in <100ms

**Approach**: Pre-computed user models + async reranking

**User Model** (trained weekly):
```
user_model = {
  "category_weights": {
    "new_models": 0.40,
    "new_use_cases": 0.55,
    "new_releases": 0.30
  },
  "topic_interests": {
    "nlp": 0.95,           # High interest
    "computer_vision": 0.60,
    "reinforcement_learning": 0.40,
    "robotics": 0.70
  },
  "source_quality_weights": {
    "arxiv": 1.0,          # Prefer rigorous sources
    "hacker_news": 0.85,
    "github": 0.90,
    "reddit": 0.50,        # Lower quality
    "youtube": 0.75
  },
  "recency_decay": "exponential", # Prefers new content
  "engagement_bias": {...}        # If read a lot of NLP, boost more NLP
}
```

**Real-Time Scoring**:

```
For each content item:

Score = (
  Category Weight[content.category] × 0.4 +
  Topic Relevance[content.topics, user.interests] × 0.3 +
  Recency[content.published_at] × 0.15 +
  Source Quality[content.source] × 0.15
) × Engagement Bias[user context]

Example:
- New Models paper on Transformers:
  Score = (0.40 × 0.4) + (0.95 × 0.3) + (0.95 × 0.15) + (1.0 × 0.15)
  Score = 0.16 + 0.285 + 0.1425 + 0.15 = 0.7375
  
- Reddit thread on robotics:
  Score = (0.30 × 0.4) + (0.70 × 0.3) + (0.70 × 0.15) + (0.50 × 0.15)
  Score = 0.12 + 0.21 + 0.105 + 0.075 = 0.51
```

**Implementation** (Redis):
1. Load user_model from Redis cache
2. Score all content items (vectorized computation, <50ms)
3. Sort by score descending
4. Select top 12-18 items (balanced across categories)
5. Return with summaries

**Retraining** (Weekly):
- Collect user engagement data for 1,000 random users
- Train new models using LightGBM (fast gradient boosting)
- A/B test new vs old models for 1 week
- Deploy winner to production

---

## 7. YouTube Integration Strategy

### 7.1 YouTube Data Extraction

**Challenge**: Extract content + engagement from YouTube without overwhelming quota

**Approach**: 
- Focus on curated channel list (50-100 top AI channels)
- Use YouTube Data API v3 (cheapest quota cost)
- Extract: Title, description, publish date, view count, like/comment metrics

**Implementation**:

```python
# YouTube API integration (Python)
from googleapiclient.discovery import build

youtube = build('youtube', 'v3', developerKey=API_KEY)

def extract_uploads(channel_id):
    """Extract latest 10 uploads from channel"""
    # Get uploads playlist ID
    channel = youtube.channels().list(
        part='contentDetails',
        id=channel_id
    ).execute()
    
    uploads_id = channel['items'][0]['contentDetails']['relatedPlaylists']['uploads']
    
    # Get latest videos
    videos = youtube.playlistItems().list(
        part='contentDetails',
        playlistId=uploads_id,
        maxResults=10,
        order='date'
    ).execute()
    
    video_ids = [item['contentDetails']['videoId'] for item in videos['items']]
    
    # Get engagement metrics
    stats = youtube.videos().list(
        part='statistics,snippet',
        id=','.join(video_ids)
    ).execute()
    
    return stats

# Store in content table
for video in stats['items']:
    content = {
        'title': video['snippet']['title'],
        'url': f"https://youtube.com/watch?v={video['id']}",
        'published_at': video['snippet']['publishedAt'],
        'description': video['snippet']['description'],
        'source_type': 'youtube',
        'engagement_summary': {
            'youtube_views': video['statistics']['viewCount'],
            'likes': video['statistics'].get('likeCount', 0),
            'comments': video['statistics']['commentCount']
        }
    }
    store_content(content)
```

**Quote Limits**:
- YouTube Data API quota: 10,000 units/day
- channels.list: 1 unit per channel
- playlistItems.list: 1 unit per request
- videos.list: 1 unit per request
- **For 100 channels × 2 requests each**: 200 units/day ✅

**Cost**: Free (YouTube API quota is free at this scale)

### 7.2 YouTube Engagement as Signal

**Usage**:
- View count: Proxy for content popularity
- Like/comment ratio: Engagement quality signal
- Upload frequency: Channel activity indicator

**Integration into scoring**:
```
source_quality for youtube = (
  views / views_avg × 0.5 +
  likes / likes_avg × 0.3 +
  comments / comments_avg × 0.2
)
```

---

## 8. Non-Functional Requirements

### 8.1 Latency & Performance

| Endpoint | Target | Strategy |
|----------|--------|----------|
| **GET /brief** (user's daily brief) | < 100ms p50, < 500ms p95 | Redis cache hit 99% |
| **GET /content/{id}** (single article) | < 50ms p50 | DB index + cache |
| **POST /engagement** (log click) | < 200ms | Async queue |
| **GET /fitness-score** | < 50ms | Cached daily score |
| **GET /leaderboard** | < 200ms | Cached sorted set |

**How We Achieve**:
- Brief: Pre-generated async, cache hit from Redis
- Content: Indexed in PostgreSQL, Elasticsearch, small object
- Engagement: Async write to queue (no blocking)
- Fitness: Computed once daily, cached 24h
- Leaderboard: Computed once daily, cached 24h

### 8.2 Availability & Reliability

**Target**: 99.9% uptime (43 min downtime/month allowed)

**Architecture**:
- Multi-AZ RDS (automatic failover)
- Distributed app servers (ECS auto-scaling)
- Redis cluster mode (high availability)
- CDN fallback for static content
- Graceful degradation: If LLM API down, serve cached summaries

**Monitoring**:
- CloudWatch alarms on all critical services
- DataDog for application metrics
- PagerDuty for incident response

### 8.3 Scalability

**Horizontal Scaling Plan**:

| Users | Infrastructure Changes |
|-------|--------------------------|
| 5K | 1 app instance, 1 DB instance (dev mode) |
| 50K | 3-5 app instances, RDS multi-AZ, Redis cluster |
| 500K | 20+ app instances, read replicas for DB, sharded Redis, CDN globally distributed |

**Without architectural redesign**, we can scale to 500K+ DAU

### 8.4 Security & Compliance

**Authentication**:
- JWT tokens (Auth0 or Firebase)
- OAuth 2.0 for social login (if needed)
- MFA optional for premium users

**Data Privacy**:
- GDPR compliant: User data export, deletion requests within 30 days
- Encrypt data in transit (TLS 1.3)
- Encrypt sensitive data at rest (PII, engagement logs)
- No third-party ad tracking

**API Security**:
- Rate limiting: 100 requests/minute per user
- DDoS protection: CloudFlare
- Input validation on all endpoints
- SQL injection prevention: Parameterized queries

**Compliance**:
- GDPR: Store data only per user consent
- CCPA: Data deletion within 45 days
- SOC 2 audit path (post-MVP if B2B grows)

---

## 9. Deployment & DevOps

### 9.1 Tech Stack

**Frontend**:
- React 18 + Next.js 14 (server-side rendering, static generation)
- TypeScript for type safety
- TailwindCSS + Radix UI (component library)
- SWR for data fetching (caching, revalidation)
- Vercel or Netlify for deployment

**Backend Services**:
- Node.js 20 (Express/Fastify) for APIs
- Python 3.11 for data pipeline + ML
- FastAPI for ML inference server
- Celery + Redis for job queues
- Docker for containerization

**Databases & Caches**:
- PostgreSQL 15 (relational data)
- Redis 7 (caching, sessions, job queue)
- Elasticsearch 8 (search)
- S3 for object storage

**LLM Integration**:
- Anthropic Claude API (primary)
- OpenAI GPT-4 API (fallback)
- Ollama / Llama 2 self-hosted (classification)

**DevOps & Monitoring**:
- Docker + Docker Compose (local dev)
- Kubernetes (EKS) or ECS (production)
- GitHub Actions (CI/CD)
- Terraform (infrastructure as code)
- DataDog (monitoring, logging)

### 9.2 CI/CD Pipeline

```
1. Develop branch: Auto-test, lint, build Docker images
2. Staging: Deploy to staging environment, run integration tests
3. Main/Production: Manual approval, blue-green deployment, canary rollout
4. Rollback: Automated if error rate > 1% for 5 min
```

### 9.3 Database Migrations

- SQL migrations tracked in git
- Alembic (Python) or Flyway (JavaScript) for version control
- Rollback-safe migrations only (additive, not destructive)
- Test migrations on staging before production

---

## 10. Roadmap & Phases

### Phase 1: MVP (Months 1-3)
- ✅ Content aggregation (5 sources: HN, ArXiv, TC, MIT, VB)
- ✅ Basic personalization (topic interests, expertise level)
- ✅ LLM summarization (Claude Sonnet)
- ✅ Mobile PWA
- ✅ Notifications
- ⏳ NO YouTube yet
- ⏳ NO ML classification (manual categorization)
- ⏳ NO AI Fitness

**Tech Debt Acceptable**: Manual content classification, one LLM model, minimal caching

### Phase 2: Content Categories + Fitness (Months 4-6)
- ✅ Add YouTube integration
- ✅ ML classifier (auto-categorization into Models/Use Cases/Releases)
- ✅ AI Fitness Score gamification
- ✅ Leaderboards + achievements
- ✅ Web scraping (GitHub, Reddit, Medium)
- ✅ Tiered LLM strategy (cost optimization)

**Tech Debt**: Refactor classification pipeline if model accuracy < 85%

### Phase 3: Scale (Months 7-12)
- ✅ Native apps (iOS/Android)
- ✅ Expert feeds (thought leader curation)
- ✅ Knowledge streams (user collections)
- ✅ B2B team dashboard
- ✅ Multi-region deployment
- ✅ Advanced analytics

---

## 11. Known Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|-----------|
| **LLM API Rate Limits** | Can't generate summaries | Batch processing, queue management, self-hosted fallback |
| **YouTube Data Access** | Can't extract content | Fallback to official channel pages, pre-approved channels only |
| **Web Scraping Blocks** | Content aggregation fails | Respect robots.txt, use RSS feeds primarily, proxy rotation if needed |
| **ML Model Accuracy < 85%** | Misclassification | Retraining, ensemble models, human-in-the-loop for feedback |
| **Cold Start Problem** | New users see poor recommendations | Default templates per category, trending items for all users |
| **Redis Cache Crash** | User briefs unavailable | Immediate fall-back to database, rebuild cache on restart |
| **Database Writes Maxed** | Engagement tracking fails | Write queue, async batching, shard if needed |

---

## 12. Success Criteria

| Metric | Target | How Measured |
|--------|--------|--------------|
| **API Latency (p95)** | < 500ms | CloudWatch metrics |
| **Brief Generation Time** | < 1 sec | Job completion logs |
| **LLM API Cost/User** | < $0.20/month | Cost monitoring dashboard |
| **Classification Accuracy** | > 85% | Manual labeling of 100 samples |
| **Cache Hit Rate** | > 95% | Redis metrics |
| **System Uptime** | > 99.9% | Uptime monitoring |
| **Concurrent Users Supported** | 10K simultaneous | Load testing |

---

## 13. Architecture Decision Records (ADRs)

### ADR-1: Async Summary Generation

**Decision**: Generate summaries asynchronously offline, cache for users

**Rationale**:
- Reduces user API latency from 5sec → 100ms
- Enables batch LLM calls (70% cost reduction)
- Can pre-compute all summaries before user wakes up

**Alternative**: Real-time summary generation (rejected: too slow, too expensive)

### ADR-2: Tiered LLM Strategy

**Decision**: Use Llama for classification, Claude Sonnet for summaries, GPT-4 for premium

**Rationale**:
- Balances cost (Llama free/cheap) vs quality (Claude good, GPT expensive)
- ~70% cost savings vs single-model approach
- Allows future optimization without rewrite

**Alternative**: Single model for everything (rejected: $50K/month too expensive)

### ADR-3: Redis Caching Over Database Reads

**Decision**: Cache briefs, scores, leaderboards in Redis, rebuild daily

**Rationale**:
- < 100ms response time vs 500ms database queries
- Reduces database load for 50K+ concurrent users
- Acceptable staleness (1 day for leaderboard)

**Alternative**: Real-time database queries (rejected: too slow, scales poorly)

### ADR-4: Content Deduplication by Title Similarity

**Decision**: Fuzzy match on titles to identify duplicate content across sources

**Rationale**:
- ~20% content is duplicated (same article on HN, Reddit, Twitter)
- Reuse cached summaries, avoid duplication in briefs
- Improves content variety in user's brief

**Alternative**: No deduplication (rejected: duplicate entries hurt UX)

---

## 14. Conclusion

This architecture successfully balances:

✅ **Performance**: All user-facing APIs < 500ms with caching and async processing

✅ **Cost Efficiency**: ~$10K/month LLM spend (via batching, tiering, caching) vs $50K with naive approach

✅ **Scalability**: Handles 5K → 500K DAU without architectural redesign

✅ **Maintainability**: Modular services, clear separation of concerns, documented decisions

**Next Steps**:
1. Architecture review with Winston + team
2. Identify and de-risk critical unknowns (YouTube API limits, ML model accuracy)
3. Prototype high-risk components (LLM cost, classification pipeline)
4. Begin infrastructure setup (AWS accounts, Terraform, CI/CD)

---

**Document Status**: READY FOR REVIEW  
**Architect**: Winston  
**Date**: April 3, 2026  
**Next Phase**: Epic breakdown + Sprint planning with the team
