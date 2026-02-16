# 🏗️ Bucket Box - Technical Architecture

**Version**: 1.0  
**Last Updated**: February 2026

---

## 📐 System Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                             │
├─────────────────────────────────────────────────────────────────┤
│  React Native (Mobile)  │  Next.js (Web)  │  Admin Dashboard    │
└─────────────────────────────────────────────────────────────────┘
                              ↓ ↑
                        HTTPS / WebSocket
                              ↓ ↑
┌─────────────────────────────────────────────────────────────────┐
│                         API GATEWAY                              │
├─────────────────────────────────────────────────────────────────┤
│             GraphQL (Apollo Server) + REST API                   │
│              Authentication Middleware (Firebase)                │
└─────────────────────────────────────────────────────────────────┘
                              ↓ ↑
┌─────────────────────────────────────────────────────────────────┐
│                      BACKEND SERVICES                            │
├─────────────────────────────────────────────────────────────────┤
│  Auth       │  Bucket    │  Social   │  Events   │  Notifications│
│  Service    │  Service   │  Service  │  Service  │  Service      │
├─────────────────────────────────────────────────────────────────┤
│  Location   │  AI/ML     │  Chat     │  Payment  │  Analytics    │
│  Service    │  Service   │  Service  │  Service  │  Service      │
└─────────────────────────────────────────────────────────────────┘
                              ↓ ↑
┌─────────────────────────────────────────────────────────────────┐
│                       DATA LAYER                                 │
├─────────────────────────────────────────────────────────────────┤
│  PostgreSQL  │  Redis    │  MongoDB   │  S3       │  ElasticSearch│
│  (Primary)   │  (Cache)  │  (Logs)    │  (Media)  │  (Search)    │
└─────────────────────────────────────────────────────────────────┘
                              ↓ ↑
┌─────────────────────────────────────────────────────────────────┐
│                    EXTERNAL SERVICES                             │
├─────────────────────────────────────────────────────────────────┤
│  Google Maps │ Firebase  │  OpenAI   │  Payment  │  Email/SMS   │
│  Places API  │  Auth/FCM │  API      │  Gateway  │  Services    │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🗄️ Database Schema Design

### PostgreSQL (Primary Database)

#### **Users Table**
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    firebase_uid VARCHAR(128) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    username VARCHAR(50) UNIQUE NOT NULL,
    full_name VARCHAR(100),
    avatar_url TEXT,
    bio TEXT,
    location_lat DECIMAL(10, 8),
    location_lng DECIMAL(11, 8),
    location_city VARCHAR(100),
    search_radius_km INT DEFAULT 30,
    is_premium BOOLEAN DEFAULT FALSE,
    experience_points INT DEFAULT 0,
    level INT DEFAULT 1,
    streak_days INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_users_location ON users (location_lat, location_lng);
CREATE INDEX idx_users_username ON users (username);
```

#### **Bucket Items Table**
```sql
CREATE TABLE bucket_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    category VARCHAR(50), -- travel, food, adventure, culture, etc.
    tags TEXT[], -- array of tags
    status VARCHAR(20) DEFAULT 'active', -- active, completed, archived
    priority INT DEFAULT 0, -- 1-5 priority
    is_public BOOLEAN DEFAULT TRUE,
    completed_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_bucket_items_user ON bucket_items (user_id);
CREATE INDEX idx_bucket_items_status ON bucket_items (status);
CREATE INDEX idx_bucket_items_category ON bucket_items (category);
```

#### **Places Table** (Cached from Google Places)
```sql
CREATE TABLE places (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    google_place_id VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    address TEXT,
    location_lat DECIMAL(10, 8) NOT NULL,
    location_lng DECIMAL(11, 8) NOT NULL,
    category VARCHAR(100),
    tags TEXT[],
    rating DECIMAL(2, 1),
    price_level INT, -- 0-4
    photo_urls TEXT[],
    website TEXT,
    phone VARCHAR(20),
    opening_hours JSONB,
    metadata JSONB, -- flexible storage
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_places_location ON places (location_lat, location_lng);
CREATE INDEX idx_places_google_id ON places (google_place_id);
CREATE INDEX idx_places_category ON places (category);
```

#### **Bucket Place Matches Table**
```sql
CREATE TABLE bucket_place_matches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    bucket_item_id UUID REFERENCES bucket_items(id) ON DELETE CASCADE,
    place_id UUID REFERENCES places(id) ON DELETE CASCADE,
    match_score DECIMAL(3, 2), -- 0.00 to 1.00
    distance_km DECIMAL(6, 2),
    is_saved BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(bucket_item_id, place_id)
);

CREATE INDEX idx_matches_bucket ON bucket_place_matches (bucket_item_id);
CREATE INDEX idx_matches_place ON bucket_place_matches (place_id);
```

#### **Events Table**
```sql
CREATE TABLE events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    creator_id UUID REFERENCES users(id),
    place_id UUID REFERENCES places(id),
    title VARCHAR(200) NOT NULL,
    description TEXT,
    category VARCHAR(50),
    tags TEXT[],
    event_date TIMESTAMP NOT NULL,
    end_date TIMESTAMP,
    max_attendees INT,
    current_attendees INT DEFAULT 0,
    is_public BOOLEAN DEFAULT TRUE,
    entry_fee DECIMAL(10, 2) DEFAULT 0,
    status VARCHAR(20) DEFAULT 'upcoming', -- upcoming, ongoing, completed, cancelled
    location_lat DECIMAL(10, 8),
    location_lng DECIMAL(11, 8),
    image_url TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_events_date ON events (event_date);
CREATE INDEX idx_events_location ON events (location_lat, location_lng);
CREATE INDEX idx_events_creator ON events (creator_id);
```

#### **Event Attendees Table**
```sql
CREATE TABLE event_attendees (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    event_id UUID REFERENCES events(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    status VARCHAR(20) DEFAULT 'registered', -- registered, attended, cancelled
    registered_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(event_id, user_id)
);

CREATE INDEX idx_attendees_event ON event_attendees (event_id);
CREATE INDEX idx_attendees_user ON event_attendees (user_id);
```

#### **Posts Table**
```sql
CREATE TABLE posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    bucket_item_id UUID REFERENCES bucket_items(id) ON DELETE SET NULL,
    place_id UUID REFERENCES places(id) ON DELETE SET NULL,
    event_id UUID REFERENCES events(id) ON DELETE SET NULL,
    content TEXT,
    image_urls TEXT[],
    location_lat DECIMAL(10, 8),
    location_lng DECIMAL(11, 8),
    likes_count INT DEFAULT 0,
    comments_count INT DEFAULT 0,
    saves_count INT DEFAULT 0,
    is_public BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_posts_user ON posts (user_id);
CREATE INDEX idx_posts_bucket ON posts (bucket_item_id);
CREATE INDEX idx_posts_location ON posts (location_lat, location_lng);
CREATE INDEX idx_posts_created ON posts (created_at DESC);
```

#### **Social Interactions Table**
```sql
CREATE TABLE post_interactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    interaction_type VARCHAR(20) NOT NULL, -- like, save, report
    created_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(post_id, user_id, interaction_type)
);

CREATE INDEX idx_interactions_post ON post_interactions (post_id);
CREATE INDEX idx_interactions_user ON post_interactions (user_id);
```

#### **Comments Table**
```sql
CREATE TABLE comments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    parent_comment_id UUID REFERENCES comments(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    likes_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_comments_post ON comments (post_id);
CREATE INDEX idx_comments_user ON comments (user_id);
```

#### **Notifications Table**
```sql
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    type VARCHAR(50) NOT NULL, -- event_nearby, friend_completed, trending, etc.
    title VARCHAR(200) NOT NULL,
    message TEXT,
    data JSONB, -- flexible payload
    is_read BOOLEAN DEFAULT FALSE,
    deep_link TEXT, -- for app navigation
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_notifications_user ON notifications (user_id, is_read);
CREATE INDEX idx_notifications_created ON notifications (created_at DESC);
```

#### **Badges Table**
```sql
CREATE TABLE badges (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    description TEXT,
    icon_url TEXT,
    criteria JSONB, -- flexible criteria definition
    points INT DEFAULT 0,
    rarity VARCHAR(20) DEFAULT 'common' -- common, rare, epic, legendary
);

CREATE TABLE user_badges (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    badge_id UUID REFERENCES badges(id) ON DELETE CASCADE,
    earned_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(user_id, badge_id)
);
```

---

### Redis (Caching & Real-time)

**Usage Patterns**:
```
- User sessions: session:{user_id}
- Location cache: location:{lat}:{lng}:places
- Feed cache: feed:{user_id}:page:{n}
- Trending data: trending:city:{city_id}:day
- Rate limiting: rate_limit:{user_id}:{action}
- Real-time leaderboards: leaderboard:global
- Notification queue: notifications:pending
```

**Key Structures**:
```redis
# User session
HSET session:user123 "location_lat" "17.385044" "location_lng" "78.486671"

# Trending places
ZADD trending:hyderabad:2026-02-16 50 "place_uuid_1" 45 "place_uuid_2"

# Feed cache (list of post IDs)
LPUSH feed:user123:page:1 "post_uuid_1" "post_uuid_2"
EXPIRE feed:user123:page:1 300

# Rate limiting
SETEX rate_limit:user123:post_create 60 5
```

---

### MongoDB (Activity Logs & Analytics)

**Collections**:

1. **user_activity_logs**
```json
{
  "_id": "ObjectId",
  "user_id": "UUID",
  "action": "bucket_item_added | place_viewed | event_joined | etc.",
  "metadata": {
    "bucket_item_id": "UUID",
    "place_id": "UUID",
    "location": {"lat": 17.385, "lng": 78.486}
  },
  "timestamp": "ISODate",
  "device": "mobile | web",
  "app_version": "1.2.0"
}
```

2. **search_queries**
```json
{
  "_id": "ObjectId",
  "user_id": "UUID",
  "query": "scuba diving near me",
  "results_count": 15,
  "location": {"lat": 17.385, "lng": 78.486},
  "timestamp": "ISODate"
}
```

3. **ml_training_data**
```json
{
  "_id": "ObjectId",
  "user_id": "UUID",
  "interaction_type": "click | like | save | ignore",
  "item_id": "UUID",
  "item_type": "place | event | post",
  "context": {
    "time_of_day": "morning",
    "day_of_week": "saturday",
    "distance_km": 5.2
  },
  "timestamp": "ISODate"
}
```

---

## 🔧 Backend Services Architecture

### 1. Auth Service
**Responsibilities**:
- User registration / login via Firebase
- JWT token generation & validation
- Profile management
- Social login (Google, Apple)

**Tech**: Firebase Admin SDK, Express middleware

---

### 2. Bucket Service
**Responsibilities**:
- CRUD operations on bucket items
- Match bucket items with places
- Scoring algorithm for matches

**Key Algorithm**:
```javascript
calculateMatchScore(bucketItem, place) {
  // Factors:
  // 1. Text similarity (tags, title, description) - 40%
  // 2. Category match - 30%
  // 3. User ratings - 20%
  // 4. Popularity - 10%
  
  return weightedScore; // 0.00 to 1.00
}
```

---

### 3. Location Service
**Responsibilities**:
- Geocoding / reverse geocoding
- Distance calculations
- Nearby search (radius-based)
- Integration with Google Places API

**Optimization**:
- Cache place data in PostgreSQL
- Use Redis for hot location queries
- Batch API requests to reduce costs

---

### 4. Social Service
**Responsibilities**:
- Post creation / deletion
- Feed generation (personalized)
- Like / comment / save actions
- Social graph management

**Feed Ranking Algorithm**:
```python
def calculate_feed_score(post, user):
    # Factors:
    distance_score = 1 / (1 + distance_km)  # 30%
    recency_score = 1 / (1 + hours_ago)     # 20%
    social_score = (likes + comments) / 10  # 25%
    interest_match = cosine_similarity()     # 25%
    
    return weighted_sum([
        (distance_score, 0.30),
        (recency_score, 0.20),
        (social_score, 0.25),
        (interest_match, 0.25)
    ])
```

---

### 5. Events Service
**Responsibilities**:
- Event creation & management
- RSVP handling
- Attendee limits
- Event recommendations

---

### 6. Notifications Service
**Responsibilities**:
- Push notifications (Firebase CM)
- Email notifications
- In-app notifications
- Notification preferences

**Notification Triggers**:
1. Event within 5km happening this weekend
2. Friend completed bucket item
3. Trending place near you
4. Event reminder (1 day before)
5. Comment on your post
6. Someone added your post to their bucket

---

### 7. AI/ML Service
**Responsibilities**:
- Recommendation engine
- Feed personalization
- Tag classification (NLP)
- Chatbot responses

**ML Models**:
```
1. Content-Based Filtering
   - Input: User bucket items + preferences
   - Output: Recommended places/events

2. Collaborative Filtering
   - Input: User behavior matrix
   - Output: "Users like you enjoyed..."

3. Tag Classification
   - Input: Place description
   - Output: Tags (adventure, food, culture, etc.)

4. Chatbot (RAG)
   - Input: User query
   - Output: Context-aware response
```

---

## 🔐 Security Architecture

### Authentication Flow
```
1. User signs up → Firebase Authentication
2. Backend receives Firebase ID token
3. Verify token with Firebase Admin SDK
4. Create user record in PostgreSQL
5. Generate custom JWT (optional, for GraphQL)
6. Return JWT to client
```

### Authorization
- Role-based access control (RBAC)
- Roles: `user`, `premium`, `admin`, `moderator`
- Middleware checks on all protected routes

### Data Protection
- All passwords hashed (handled by Firebase)
- Encrypted connections (HTTPS/TLS)
- SQL injection prevention (parameterized queries)
- XSS protection (input sanitization)
- Rate limiting (Redis-based)

---

## 🚀 Deployment Architecture

### Development Environment
```
Local Machine
├── Frontend: localhost:3000 (Next.js)
├── Mobile: Expo Go
├── Backend: localhost:4000 (Express)
├── Database: Docker PostgreSQL
└── Redis: Docker Redis
```

### Staging Environment
```
AWS / GCP
├── Frontend: Vercel (auto-deploy from GitHub)
├── Backend: Railway / Render (free tier)
├── Database: Supabase / Neon (free tier)
└── Redis: Redis Labs (free tier)
```

### Production Environment (Scale Stage)
```
AWS / GCP
├── Frontend: Vercel / Cloudflare Pages
├── Backend: ECS / Cloud Run (Docker containers)
├── Load Balancer: ALB / Cloud Load Balancer
├── Database: RDS PostgreSQL (Multi-AZ)
├── Cache: ElastiCache Redis (cluster mode)
├── Storage: S3 / Cloud Storage
├── CDN: CloudFront / Cloud CDN
└── Monitoring: DataDog / New Relic
```

---

## 📊 Scalability Considerations

### Horizontal Scaling
- Stateless backend services
- Session management via Redis
- Database read replicas
- CDN for static assets

### Database Optimization
- Proper indexing on frequently queried columns
- Connection pooling
- Query optimization
- Partitioning large tables (posts, logs)

### Caching Strategy
```
Level 1: Browser cache (static assets)
Level 2: CDN cache (images, JS/CSS)
Level 3: Redis cache (API responses)
Level 4: Database query cache
```

### Cost Optimization
- Cache Google Maps API responses
- Compress images (WebP format)
- Lazy loading
- Pagination (offset-based → cursor-based)
- Archive old data to cold storage

---

## 🧪 Testing Strategy

### Unit Tests
- Backend services (Jest)
- Utility functions
- ML model evaluation

### Integration Tests
- API endpoint tests
- Database queries
- External API mocking

### E2E Tests
- Critical user flows (Cypress / Detox)
- Registration → Add bucket → Find match → Complete

### Load Testing
- Apache JMeter / Artillery
- Simulate 10K concurrent users

---

## 📈 Monitoring & Observability

### Metrics to Track
- API response times
- Error rates
- Database query performance
- Cache hit ratio
- Active users
- Feature usage

### Tools
- **APM**: DataDog, New Relic
- **Logs**: ELK Stack (ElasticSearch, Logstash, Kibana)
- **Alerts**: PagerDuty, Slack webhooks
- **Analytics**: Mixpanel, Amplitude

---

## 🔄 CI/CD Pipeline

```yaml
# GitHub Actions Workflow

on: [push, pull_request]

jobs:
  test:
    - Lint code
    - Run unit tests
    - Run integration tests
  
  build:
    - Build Docker image
    - Push to container registry
  
  deploy:
    - Deploy to staging (auto)
    - Deploy to production (manual approval)
```

---

## 🎯 API Design Principles

### GraphQL Schema (Example)
```graphql
type Query {
  me: User
  bucketItems(status: BucketStatus): [BucketItem!]!
  matchingPlaces(bucketItemId: ID!, radius: Int): [Place!]!
  feed(limit: Int, offset: Int): [Post!]!
  events(category: String, radius: Int): [Event!]!
}

type Mutation {
  addBucketItem(input: BucketItemInput!): BucketItem!
  completeBucketItem(id: ID!): BucketItem!
  createPost(input: PostInput!): Post!
  joinEvent(eventId: ID!): EventAttendee!
  addToBucketFromPost(postId: ID!): BucketItem!
}

type Subscription {
  notificationReceived(userId: ID!): Notification!
}
```

### REST API (Fallback)
```
POST   /api/auth/register
POST   /api/auth/login
GET    /api/users/me
PATCH  /api/users/me

GET    /api/bucket
POST   /api/bucket
PUT    /api/bucket/:id
DELETE /api/bucket/:id

GET    /api/places/nearby
GET    /api/places/:id

GET    /api/feed
POST   /api/posts
GET    /api/posts/:id

GET    /api/events
POST   /api/events
POST   /api/events/:id/join
```

---

**This architecture is designed to scale from 100 users to 1 million users without major rewriting.**
