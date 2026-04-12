# Epic List & Roadmap
## AI Catch-Up: Personalized AI Intelligence Briefings

**Date**: April 3, 2026  
**PM**: John  
**Version**: 1.1 - Updated Categorization Framework  
**Status**: Updated Epic Breakdown

---

## Overview

This document breaks down the PRD + Architecture into epics and user stories. The roadmap is organized into 3 phases aligned with the 12-month delivery plan.

**Total Planned Epics**: 12 major epics  
**Estimated Total Stories**: ~120 user stories  
**MVP Scope (Phase 1)**: 5 epics, ~40 stories, 3 months

---

## Phase 1: MVP (Months 1-3)

Goal: **Ship core experience** - Content aggregation, personalization, summaries, mobile PWA

### Epic 1: Foundation & Infrastructure
**Owner**: Architect + DevOps  
**Duration**: 2-3 weeks  
**Dependency**: None (start first)  
**Complexity**: High

**Description**: Establish all infrastructure, databases, CI/CD, and deployment pipelines. This is the foundation for all other work.

**User Stories**:
- [ ] 1-1: Set up AWS infrastructure (VPC, RDS, ElastiCache, S3, ALB)
- [ ] 1-2: Configure PostgreSQL schema and migrations framework
- [ ] 1-3: Set up Redis cluster and caching strategy
- [ ] 1-4: Configure Elasticsearch cluster for search
- [ ] 1-5: Set up Docker + Docker Compose for local development
- [ ] 1-6: Configure GitHub Actions CI/CD pipeline
- [ ] 1-7: Set up monitoring (CloudWatch + DataDog integration)
- [ ] 1-8: Configure API Gateway (rate limiting, auth)
- [ ] 1-9: Implement JWT authentication flow
- [ ] 1-10: Set up logging infrastructure (centralized logs)

**Acceptance Criteria**:
- All infrastructure accessible via Terraform
- Local dev environment works with `docker-compose up`
- CI/CD pipeline auto-tests and deploys on git push
- Monitoring dashboards live in DataDog

**Story Points**: 50 (foundation work is heavy)

---

### Epic 2: User Management & Authentication
**Owner**: Backend Developer  
**Duration**: 2 weeks  
**Dependency**: Epic 1  
**Complexity**: Medium

**Description**: User signup, login, profile management, preferences (category selection, topic interests, expertise level).

**User Stories**:
- [ ] 2-1: User signup flow (email validation, password reset)
- [ ] 2-2: User login with JWT tokens
- [ ] 2-3: Create user profile (name, avatar, bio)
- [ ] 2-4: Store user preferences (topic interests, expertise level)
- [ ] 2-5: Category preference selection (Models/Use Cases/Releases)
- [ ] 2-6: Source weight customization (trust levels per source)
- [ ] 2-7: Notification preference settings (daily/weekly time)
- [ ] 2-8: OAuth2 integration (Google/GitHub login)
- [ ] 2-9: User settings API endpoints
- [ ] 2-10: Profile update/editing endpoints

**Acceptance Criteria**:
- Users can sign up with email
- Users can login and stay authenticated for 7 days
- Preferences are persisted and used in personalization
- Settings endpoint returns all user prefs in < 50ms

**Story Points**: 35

---

### Epic 3: Content Aggregation Pipeline
**Owner**: Data Engineer  
**Duration**: 3 weeks  
**Dependency**: Epic 1  
**Complexity**: High

**Description**: Build data pipeline to extract content from 5 core sources (HN, ArXiv, TechCrunch, MIT, VentureBeat). Handle RSS feeds, API integrations, error handling.

**User Stories**:
- [ ] 3-1: Implement Hacker News RSS feed parser
- [ ] 3-2: Implement ArXiv API integration
- [ ] 3-3: Implement TechCrunch RSS parser
- [ ] 3-4: Implement MIT Technology Review RSS parser
- [ ] 3-5: Implement VentureBeat RSS parser
- [ ] 3-6: Store content in PostgreSQL with metadata
- [ ] 3-7: Implement duplicate detection (fuzzy match)
- [ ] 3-8: Create content extraction job (runs every 2 hours)
- [ ] 3-9: Implement error handling & retry logic
- [ ] 3-10: Add content indexing to Elasticsearch
- [ ] 3-11: Create monitoring dashboard for pipeline health
- [ ] 3-12: Implement content cleanup (archive old items after 30 days)

**Acceptance Criteria**:
- 150-200 new content items aggregated every 2 hours
- < 5% duplicate detection error rate
- Pipeline SLA: 99% uptime, < 5 min latency end-to-end
- All sources indexed in Elasticsearch within 10 min of publish

**Story Points**: 55

---

### Epic 4: LLM Integration & Summarization
**Owner**: ML Engineer + Backend  
**Duration**: 3 weeks  
**Dependency**: Epic 3 (content aggregation)  
**Complexity**: High

**Description**: Integrate Claude API for summary generation. Implement batch processing, caching, cost optimization.

**User Stories**:
- [ ] 4-1: Set up Claude API client with error handling
- [ ] 4-2: Create summary generation prompt for each category
- [ ] 4-3: Implement batch summarization (10-20 items per call)
- [ ] 4-4: Create summary caching strategy (30-day TTL)
- [ ] 4-5: Implement summary storage in PostgreSQL
- [ ] 4-6: Create fallback for API failures (use cached/default summaries)
- [ ] 4-7: Implement cost tracking (log API spend)
- [ ] 4-8: Set up async job for batch LLM processing
- [ ] 4-9: Create monitoring for LLM latency + cost
- [ ] 4-10: Implement rate limiting for LLM API calls
- [ ] 4-11: Test & validate summary quality (manual review)
- [ ] 4-12: Optimize costs (batching, caching, early wins)

**Acceptance Criteria**:
- 150+ summaries generated per day
- Average latency per summary < 1 second (batch)
- Cost < $10/day for 5K users
- Fallback works if API unavailable
- Summaries cached and reused across users

**Story Points**: 60

---

### Epic 5: Mobile PWA & Frontend Foundation
**Owner**: Frontend Developer  
**Duration**: 3 weeks  
**Dependency**: Epic 2 (auth)  
**Complexity**: Medium-High

**Description**: Build Progressive Web App with responsive design. Implement onboarding, settings, basic brief view.

**User Stories**:
- [ ] 5-1: Set up Next.js project with TypeScript
- [ ] 5-2: Configure TailwindCSS + component library (Radix UI)
- [ ] 5-3: Create reusable UI components (Button, Card, Input, etc.)
- [ ] 5-4: Implement responsive layout (mobile-first)
- [ ] 5-5: Create onboarding flow screens
- [ ] 5-6: Create login/signup pages
- [ ] 5-7: Implement user settings/preferences UI
- [ ] 5-8: Create notification settings UI
- [ ] 5-9: Build PWA service worker (offline capability)
- [ ] 5-10: Add install-to-home-screen functionality
- [ ] 5-11: Set up SWR for data fetching + caching
- [ ] 5-12: Create basic brief view layout (placeholder)
- [ ] 5-13: Implement dark mode support
- [ ] 5-14: Performance optimization (image lazy-load, code splitting)

**Acceptance Criteria**:
- App installs on iOS/Android home screens
- Works offline (cached content)
- Responsive on 320px - 2560px widths
- Lighthouse score > 90 (performance)
- Bundle size < 200KB (gzipped)

**Story Points**: 50

---

### Epic 6: Personalization Engine (MVP)
**Owner**: Backend + ML Engineer  
**Duration**: 2 weeks  
**Dependency**: Epic 3 (content), Epic 2 (user prefs)  
**Complexity**: High

**Description**: Implement basic personalization scoring without ML. Manual topic tagging, simple scoring formula.

**User Stories**:
- [ ] 6-1: Implement manual topic tagging for content
- [ ] 6-2: Create Content Score formula (Category × Topic × Recency × Source)
- [ ] 6-3: Implement scoring algorithm in Python
- [ ] 6-4: Cache user scoring model in Redis
- [ ] 6-5: Create personalization API endpoint (< 50ms)
- [ ] 6-6: Test scoring accuracy on sample users
- [ ] 6-7: Create personalization monitoring dashboard
- [ ] 6-8: Handle cold-start problem (new users)

**Acceptance Criteria**:
- Scoring executes in < 50ms per user
- Cold-start users get sensible defaults
- Scoring considers all 4 factors proportionally
- API returns ranked content items < 100ms

**Story Points**: 40

---

### Epic 7: Daily Brief Generation & Delivery (MVP)
**Owner**: Backend Developer  
**Duration**: 2 weeks  
**Dependency**: Epic 4 (summaries), Epic 6 (personalization)  
**Complexity**: Medium

**Description**: Create daily brief (morning/evening) by combining personalized content + summaries. Cache briefs for fast delivery.

**User Stories**:
- [ ] 7-1: Implement daily brief generation job (runs 6AM, 6PM UTC)
- [ ] 7-2: Fetch personalized content for user (top 12-18 items)
- [ ] 7-3: Retrieve or generate summaries for those items
- [ ] 7-4: Assemble brief in JSON structure
- [ ] 7-5: Cache brief in Redis (48h TTL)
- [ ] 7-6: Create GET /brief API endpoint
- [ ] 7-7: Implement brief viewing tracking
- [ ] 7-8: Create notification trigger (email/push)
- [ ] 7-9: Implement brief refresh logic (user can refresh manually)
- [ ] 7-10: Handle edge cases (no content available, user preference changes)

**Acceptance Criteria**:
- Brief generation completes for all users < 2 hours
- Brief delivery API < 100ms (cache hit)
- Briefs delivered before user's notification time
- Tracking shows view rate, engagement metrics

**Story Points**: 35

---

### Epic 8: Basic Notification System
**Owner**: Backend Developer  
**Duration**: 1 week  
**Dependency**: Epic 2 (user prefs), Epic 7 (briefs)  
**Complexity**: Low-Medium

**Description**: Send email/push notifications for daily briefs. Respect user preferences for timing and frequency.

**User Stories**:
- [ ] 8-1: Set up email service (SendGrid/SES)
- [ ] 8-2: Create email template for daily brief
- [ ] 8-3: Implement email sending service
- [ ] 8-4: Set up push notification service (FCM/APNs)
- [ ] 8-5: Create notification preference API
- [ ] 8-6: Implement scheduling (respect timezone + user preference)
- [ ] 8-7: Create unsubscribe link in emails
- [ ] 8-8: Implement notification analytics (delivery rate, open rate)
- [ ] 8-9: Test notification delivery across providers

**Acceptance Criteria**:
- Emails delivered in < 5 minutes
- Push notifications delivered in < 30 seconds
- 95%+ delivery rate
- Unsubscribe works immediately

**Story Points**: 20

---

## MVP Completion Check (End of Month 3)

By end of Phase 1, we should have:

✅ **User-Facing**:
- User can sign up, login
- User preferences captured (topics, categories, expertise)
- User receives daily brief at configured time
- Brief contains personalized, summarized content
- Mobile PWA works on iPhone/Android

✅ **Backend**:
- Content aggregated from 5 sources every 2 hours
- 150+ content items indexed and searchable
- LLM summaries generated and cached
- Personalization scores computed in real-time
- Briefs pre-generated and cached for fast delivery

✅ **Operations**:
- Infrastructure deployed and monitored
- CI/CD pipeline functional
- Logging and alerts in place

**Not in MVP** ❌:
- YouTube integration
- Web scraping
- ML classification
- AI Fitness Score
- Leaderboards
- Native apps
- B2B features

---

## Phase 2: AI Fitness & Categories (Months 4-6)

Goal: **Gamify engagement** - Add AI Fitness Score, category organization, advanced personalization

### Epic 9: Content Classification (ML Pipeline)
**Owner**: ML Engineer  
**Duration**: 3 weeks  
**Dependency**: Epic 3 (content data)  
**Complexity**: High

**Description**: Build ML classifier to auto-categorize content into 🤖 Core AI, 🏥 Industry, 💼 Business, 🎨 Creative, 🔬 Research, ⚖️ Ethics. Train on labeled data.

**User Stories**:
- [ ] 9-1: Collect 5K labeled examples (content + category)
- [ ] 9-2: Data preprocessing and feature engineering
- [ ] 9-3: Train RoBERTa classifier (fine-tuned)
- [ ] 9-4: Evaluate model accuracy (target > 85%)
- [ ] 9-5: Set up inference server (GPU)
- [ ] 9-6: Implement batch classification job
- [ ] 9-7: Store classification results in PostgreSQL
- [ ] 9-8: Create model versioning and rollback strategy
- [ ] 9-9: Set up weekly retraining pipeline
- [ ] 9-10: A/B test model versions on users

**Acceptance Criteria**:
- Classification accuracy > 85% on holdout test set
- Inference latency < 50ms per item
- Model retraining completes weekly without downtime
- Ability to rollback to previous model if accuracy drops

**Story Points**: 50

---

### Epic 10: AI Fitness Score Gamification
**Owner**: Backend + Frontend  
**Duration**: 3 weeks  
**Dependency**: Epic 7 (briefs), Epic 9 (classification)  
**Complexity**: Medium-High

**Description**: Implement AI Fitness Score tracking with achievements, streaks, leaderboards. Psychological design with ethical guardrails.

**User Stories**:
- [ ] 10-1: Design fitness score formula
- [ ] 10-2: Implement engagement depth scoring
- [ ] 10-3: Implement source diversity scoring
- [ ] 10-4: Implement category coverage scoring
- [ ] 10-5: Implement topic breadth scoring
- [ ] 10-6: Implement consistency multiplier
- [ ] 10-7: Calculate daily fitness scores
- [ ] 10-8: Implement streak tracking
- [ ] 10-9: Implement streak freeze mechanic (1x/month)
- [ ] 10-10: Create achievements/badges system
- [ ] 10-11: Implement leaderboard computation
- [ ] 10-12: Create fitness score UI
- [ ] 10-13: Implement achievement unlock notifications
- [ ] 10-14: Create ethical safeguards (no shame-based messaging)

**Acceptance Criteria**:
- All users have fitness scores calculated daily
- Streaks tracked accurately (frozen count works)
- Leaderboards computed in < 1 hour (run nightly)
- Messaging avoids shame/anxiety (tone review)
- UI shows progress clearly (graphs, badges)

**Story Points**: 50

---

### Epic 11: YouTube Integration
**Owner**: Data Engineer  
**Duration**: 2 weeks  
**Dependency**: Epic 3 (content pipeline)  
**Complexity**: Medium

**Description**: Add YouTube as content source. Extract videos from curated channels, track engagement metrics.

**User Stories**:
- [ ] 11-1: Create approved channels list (50-100 AI channels)
- [ ] 11-2: Implement YouTube Data API integration
- [ ] 11-3: Extract video metadata (title, description, publish date)
- [ ] 11-4: Extract engagement metrics (views, likes, comments)
- [ ] 11-5: Store YouTube content in PostgreSQL
- [ ] 11-6: Classify YouTube content (use classifier)
- [ ] 11-7: Index YouTube videos in Elasticsearch
- [ ] 11-8: Create YouTube video summary prompt
- [ ] 11-9: Handle transcripts (auto-generate if available)
- [ ] 11-10: Test quota usage and optimize

**Acceptance Criteria**:
- 20-50 new videos per day aggregated
- Engagement tracking accurate
- Quota costs < $100/month (mostly free tier)
- Video summaries generated alongside other content

**Story Points**: 30

---

### Epic 12: Advanced Personalization (ML Models)
**Owner**: ML Engineer + Backend  
**Duration**: 2 weeks  
**Dependency**: Epic 9 (classification), Epic 10 (fitness)  
**Complexity**: High

**Description**: Train ML models for better user personalization. Move from heuristic scoring to learned models based on engagement.

**User Stories**:
- [ ] 12-1: Collect engagement data (clicks, reads, bookmarks, shares)
- [ ] 12-2: Engineer features (user interest vectors, content embeddings)
- [ ] 12-3: Train LightGBM ranking model
- [ ] 12-4: Evaluate model on holdout users
- [ ] 12-5: A/B test new model vs old
- [ ] 12-6: Deploy winning model
- [ ] 12-7: Implement online learning (retrain weekly)
- [ ] 12-8: Cache user models in Redis
- [ ] 12-9: Implement cold-start handling (new users)

**Acceptance Criteria**:
- Ranking model improves engagement by 10%+
- A/B test shows statistical significance (p < 0.05)
- Model inference < 100ms per user
- Weekly retraining doesn't impact production

**Story Points**: 40

---

### Epic 13: Web Scraping (Additional Sources)
**Owner**: Data Engineer  
**Duration**: 2 weeks  
**Dependency**: Epic 3 (pipeline)  
**Complexity**: Medium

**Description**: Add web scraping for GitHub, Reddit, Medium, Dev.to. Supplement RSS feeds with additional sources.

**User Stories**:
- [ ] 13-1: Implement GitHub trending repos scraper
- [ ] 13-2: Implement GitHub API integration
- [ ] 13-3: Implement Reddit scraper (r/MachineLearning, r/LanguageModels)
- [ ] 13-4: Implement Medium articles scraper
- [ ] 13-5: Implement Dev.to RSS + API
- [ ] 13-6: Handle robots.txt compliance
- [ ] 13-7: Implement rate limiting + respectful scraping
- [ ] 13-8: Test & validate data quality
- [ ] 13-9: Create monitoring dashboard

**Acceptance Criteria**:
- 100+ new items from web sources per day
- < 0.5% block rate from source sites
- Respect robots.txt and rate limits
- High data quality (no junk/spam)

**Story Points**: 35

---

## Phase 3: Scale & Premium Features (Months 7-12)

Goal: **Scale to 50K users** - Native apps, expert feeds, B2B dashboard, advanced analytics

### Epic 14: Native Apps (iOS/Android)
**Owner**: Mobile Developer  
**Duration**: 4 weeks  
**Dependency**: Epic 5 (PWA foundation)  
**Complexity**: High

**Description**: Build native iOS/Android apps with enhanced notifications, offline mode, widgets.

**User Stories**:
- [ ] 14-1: Set up React Native project
- [ ] 14-2: Port UI components to React Native
- [ ] 14-3: Implement native notifications (APNs, FCM)
- [ ] 14-4: Add home screen widget (fitness score)
- [ ] 14-5: Implement deep linking
- [ ] 14-6: Add app store screenshots/metadata
- [ ] 14-7: Set up app signing and deployment
- [ ] 14-8: Implement crash reporting (Sentry)
- [ ] 14-9: User testing and feedback loop
- [ ] 14-10: iOS App Store submission
- [ ] 14-11: Google Play Store submission

**Acceptance Criteria**:
- Apps available on both app stores
- 95%+ of PWA functionality available
- Faster notifications (30s vs email)
- 4.5+ star ratings in stores

**Story Points**: 60

---

### Epic 15: Expert Feeds & Knowledge Streams (Premium)
**Owner**: Backend + Frontend  
**Duration**: 2 weeks  
**Dependency**: Epic 12 (personalization)  
**Complexity**: Medium

**Description**: Allow users to create custom "knowledge streams" or follow expert curators. Premium feature.

**User Stories**:
- [ ] 15-1: Design Knowledge Streams data model
- [ ] 15-2: Implement stream creation/editing
- [ ] 15-3: Implement content filtering by stream
- [ ] 15-4: Create expert profiles (thought leaders)
- [ ] 15-5: Implement "follow expert" feed
- [ ] 15-6: Create stream sharing (public/private)
- [ ] 15-7: Implement popular streams discovery
- [ ] 15-8: Create UI for streams management
- [ ] 15-9: Integrate streams with daily briefs

**Acceptance Criteria**:
- Users can create unlimited streams
- Streams filter content accurately
- Expert feeds discoverable and followable
- Share links work and show stream preview

**Story Points**: 30

---

### Epic 16: B2B Team Dashboard (Enterprise)
**Owner**: Backend + Full-stack  
**Duration**: 4 weeks  
**Dependency**: Epic 10 (fitness)  
**Complexity**: High

**Description**: Build team dashboard for organizations. Track team AI fitness, learning culture, expertise gaps.

**User Stories**:
- [ ] 16-1: Design team dashboard data model
- [ ] 16-2: Implement team creation and management
- [ ] 16-3: Implement team member SSO (SAML/OAuth)
- [ ] 16-4: Create team fitness leaderboard
- [ ] 16-5: Implement expertise heatmap (who knows what?)
- [ ] 16-6: Create learning culture analytics
- [ ] 16-7: Build admin controls for team settings
- [ ] 16-8: Implement team reporting (PDF export)
- [ ] 16-9: Create role-based access (admin, viewer)
- [ ] 16-10: Build team onboarding flow

**Acceptance Criteria**:
- Teams can have 10-1000+ members
- Admin can configure team settings
- Analytics update in real-time
- Reports exportable as PDF

**Story Points**: 50

---

### Epic 17: Analytics & Insights
**Owner**: Backend + Analytics  
**Duration**: 2 weeks  
**Dependency**: Earlier epics  
**Complexity**: Medium

**Description**: Implement comprehensive analytics dashboard. Track engagement, retention, feature usage.

**User Stories**:
- [ ] 17-1: Design analytics data model
- [ ] 17-2: Implement event tracking (views, clicks, shares)
- [ ] 17-3: Create engagement funnel analysis
- [ ] 17-4: Implement retention cohort analysis
- [ ] 17-5: Create feature adoption dashboard
- [ ] 17-6: Implement user segmentation
- [ ] 17-7: Create revenue/CAC metrics
- [ ] 17-8: Build admin analytics dashboard
- [ ] 17-9: Create analytics API for custom reports

**Acceptance Criteria**:
- All key metrics tracked and queryable
- Dashboards load in < 2 seconds
- Retention cohorts show 7/30/90 day metrics
- Revenue metrics integrated with Stripe

**Story Points**: 30

---

## Timeline Summary

| Phase | Duration | Epics | Stories | Notes |
|-------|----------|-------|---------|-------|
| **MVP** | Months 1-3 | 8 | ~40 | Core experience, no AI Fitness yet |
| **Phase 2** | Months 4-6 | 5 | ~40 | Gamification, ML, new sources |
| **Phase 3** | Months 7-12 | 4 | ~40 | Scale, premium features |

**Parallel Work**:
- Foundation (Epic 1) starts immediately, unblocks all others
- Frontend (Epic 5) can start after Epic 2 (auth)
- Personalization (Epic 6) can start after Epic 3 (content)
- Multiple epics run in parallel by Week 3-4

**Critical Path**:
Epic 1 (Foundation) → Epic 3 (Content) → Epic 4 (LLM) → Epic 7 (Briefs) → MVP Ready

---

## Resource Allocation (Recommended Team)

**Month 1-3 (MVP)**:
- 1 Architect (Winston) - Infrastructure, technical decisions
- 2 Backend Developers - Content pipeline, LLM, personalization
- 1 Frontend Developer - UI, PWA
- 1 Data Engineer - Data pipeline, ML models
- 1 QA Engineer - Testing, monitoring

**Month 4-6 (Phase 2)**:
- +1 ML Engineer - Classification, advanced personalization
- +1 Backend Developer - Gamification, fitness score

**Month 7-12 (Phase 3)**:
- +1 Mobile Developer - Native apps
- +1 Full-stack Developer - B2B features
- +1 Analytics Engineer - Insights, reporting

---

## Approval & Sign-Off

| Role | Name | Status |
|------|------|--------|
| **PM** | John | ✅ Ready for sprint planning |
| **Architect** | Winston | ✅ Approved (architecture alignment) |
| **Next: UX Designer** | Sally | ⏳ Parallel UX design |

**Next Phase**: 
1. Sally creates detailed UX design & wireframes (in parallel)
2. Bob (Scrum Master) conducts sprint planning
3. Amelia (Developer) begins Epic 1 implementation

---

**Document Status**: READY FOR SPRINT PLANNING  
**PM**: John  
**Date**: April 3, 2026
