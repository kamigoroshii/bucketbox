# Bucket Box - Complete Project

🪣 **Turn dreams into doable plans**

Location-aware life-experience engine that matches your bucket list with nearby places, events, and experiences.

---

## 🚀 Quick Links

- **Documentation**: [/docs](./docs/)
- **Setup Guide**: [SETUP.md](./SETUP.md)
- **Roadmap**: [docs/ROADMAP.md](./docs/ROADMAP.md)
- **Architecture**: [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)
- **Pitch Deck**: [docs/PITCH_DECK.md](./docs/PITCH_DECK.md)
- **Cost Breakdown**: [docs/COST_BREAKDOWN.md](./docs/COST_BREAKDOWN.md)

---

## 📁 Project Structure

```
bucketbox/
├── README.md                 # This file
├── SETUP.md                  # Development setup guide
├── docs/                     # Documentation
│   ├── ROADMAP.md           # 12-month development roadmap
│   ├── ARCHITECTURE.md      # Technical architecture
│   ├── PITCH_DECK.md        # Investor pitch deck
│   └── COST_BREAKDOWN.md    # Financial projections
├── backend/                  # Node.js + Express + GraphQL
│   ├── src/                 # Source code
│   ├── package.json
│   └── README.md
├── frontend/
│   ├── mobile/              # React Native app
│   │   ├── src/
│   │   └── package.json
│   └── web/                 # Next.js web app
│       ├── app/
│       └── package.json
├── ml/                      # ML models & scripts
│   ├── recommendation/
│   └── requirements.txt
├── design/                  # Figma files, brand assets
└── infrastructure/          # Docker, K8s, CI/CD configs
```

---

## 🎯 What is Bucket Box?

Bucket Box is a **location-aware life-experience engine** that:

1. **Personalizes** bucket lists to each user
2. **Matches** goals with nearby places and events
3. **Connects** people through shared experiences
4. **Motivates** action through social features and gamification

### Key Features

- 📝 Smart bucket list management
- 📍 Location-based matching (Google Maps integration)
- 🗺️ Interactive map with nearby opportunities
- 👥 Social feed and community events
- 🔔 Smart notifications (event reminders, nearby matches)
- 🏆 Gamification (badges, streaks, levels)
- 🤖 AI chatbot for place recommendations
- 📱 Cross-platform (iOS, Android, Web)

---

## 🛠️ Tech Stack

### Frontend
- **Mobile**: React Native (iOS & Android)
- **Web**: Next.js + React + Tailwind CSS
- **State Management**: Zustand / Redux Toolkit

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **API**: GraphQL (Apollo Server) + REST
- **Database**: PostgreSQL (Prisma ORM)
- **Cache**: Redis
- **Auth**: Firebase Authentication

### ML/AI
- **Recommendation Engine**: Python + TensorFlow
- **Chatbot**: OpenAI API / RAG system
- **Serving**: FastAPI

### Infrastructure
- **Cloud**: AWS / GCP
- **Storage**: S3 (media files)
- **CDN**: CloudFront
- **Containers**: Docker + Kubernetes (scale stage)

### Key APIs
- Google Maps Platform (Places, Geocoding, Directions)
- Firebase (Auth, Cloud Messaging)
- OpenAI (chatbot)

---

## 🚀 Getting Started

### Prerequisites

- Node.js v18+
- Python 3.10+ (for ML)
- PostgreSQL
- Redis (optional for local dev)
- Firebase account
- Google Cloud account (Maps API)

### Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/bucketbox.git
   cd bucketbox
   ```

2. **Follow the setup guide**
   ```bash
   # See SETUP.md for detailed instructions
   ```

3. **Install dependencies**
   ```bash
   # Backend
   cd backend && npm install

   # Frontend Web
   cd frontend/web && npm install

   # Frontend Mobile
   cd frontend/mobile && npm install
   ```

4. **Configure environment variables**
   ```bash
   # Copy .env.example files and fill in your keys
   cp backend/.env.example backend/.env
   cp frontend/web/.env.local.example frontend/web/.env.local
   ```

5. **Run development servers**
   ```bash
   # Backend (Terminal 1)
   cd backend && npm run dev

   # Web (Terminal 2)
   cd frontend/web && npm run dev

   # Mobile (Terminal 3)
   cd frontend/mobile && npm start
   ```

---

## 📊 Development Roadmap

### Month 1-2: Foundation
- ✅ Complete UI/UX design (Figma)
- ✅ Database schema design
- ✅ Development environment setup

### Month 3-4: MVP Core
- ⏳ Authentication system
- ⏳ Bucket list CRUD
- ⏳ Google Maps integration
- ⏳ Location matching

### Month 5-6: Social Features
- 🔲 Post creation
- 🔲 Social feed
- 🔲 "Add to bucket" viral feature
- 🔲 Interactive map

### Month 7-8: Events & Community
- 🔲 Event registration
- 🔲 Notification system
- 🔲 Community batches

### Month 9-10: AI/ML
- 🔲 Recommendation engine
- 🔲 Feed ranking algorithm
- 🔲 AI chatbot

### Month 11: Beta Launch
- 🔲 Launch in one city (hyperlocal)
- 🔲 Marketing campaigns
- 🔲 Partnerships

### Month 12: Fundraising
- 🔲 Pitch deck finalized
- 🔲 Investor outreach
- 🔲 Expand to 3 cities

See [docs/ROADMAP.md](./docs/ROADMAP.md) for full details.

---

## 💰 Cost Structure

### MVP Phase (Month 1-6)
- **Cost**: ₹0 - ₹3,000/month
- Free tiers cover everything

### Beta Launch (Month 7-9)
- **Cost**: ₹10,000 - ₹15,000/month
- 500-1,000 users

### Public Launch (Month 10-12)
- **Cost**: ₹35,000 - ₹50,000/month
- 5,000-10,000 users

See [docs/COST_BREAKDOWN.md](./docs/COST_BREAKDOWN.md) for detailed analysis.

---

## 🎤 Fundraising

**Target**: ₹50L - ₹1Cr (Pre-Seed / Seed)  
**Use of Funds**:
- 40% Engineering team
- 30% Marketing & growth
- 20% Operations
- 10% Buffer

**12-Month Goal**:
- 50,000 users across 5 cities
- ₹10-15L revenue run rate
- Ready for Series A

See [docs/PITCH_DECK.md](./docs/PITCH_DECK.md) for full pitch.

---

## 🤝 Contributing

This is currently a private startup project. If you're interested in collaboration:

- **Email**: founder@bucketbox.com
- **LinkedIn**: [Your LinkedIn]
- **Twitter**: [@bucketbox](https://twitter.com/bucketbox)

---

## 📄 License

**Proprietary** - All rights reserved.

This is a private commercial project. Unauthorized copying, distribution, or use is prohibited.

---

## 🌟 Vision

> "Make every city feel playable."

We're building a world where:
- Bucket lists are location-aware and actionable
- Dreams become reality through community
- Every experience is an opportunity to connect

**Join us in turning dreams into doable plans. 🚀**

---

**Built with 💪 by the Bucket Box team**
