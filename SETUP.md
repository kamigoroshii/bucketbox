# 🚀 Getting Started with Bucket Box Development

This guide will help you set up the Bucket Box development environment from scratch.

---

## 📋 Prerequisites

Before you start, ensure you have:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** or **yarn** - Comes with Node.js
- **Git** - [Download](https://git-scm.com/)
- **VS Code** (recommended) - [Download](https://code.visualstudio.com/)
- **PostgreSQL** (local or cloud) - [Download](https://www.postgresql.org/)
- **Redis** (optional for local dev) - [Download](https://redis.io/)

---

## 🛠️ Development Environment Setup

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/bucketbox.git
cd bucketbox
```

### 2. Install Dependencies

#### Backend
```bash
cd backend
npm install
```

#### Frontend (Mobile - React Native)
```bash
cd frontend/mobile
npm install
```

#### Frontend (Web - Next.js)
```bash
cd frontend/web
npm install
```

---

## ⚙️ Configuration

### 1. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project: "Bucket Box"
3. Enable **Authentication** (Email/Password, Google)
4. Enable **Cloud Messaging** (for push notifications)
5. Download `google-services.json` (Android) and `GoogleService-Info.plist` (iOS)
6. Get your Firebase config object

### 2. Google Cloud Setup (Maps API)

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create new project: "Bucket Box"
3. Enable these APIs:
   - Maps JavaScript API
   - Places API
   - Geocoding API
   - Directions API
4. Create API key
5. Restrict API key (set application restrictions)

### 3. Environment Variables

Create `.env` files in each project:

#### Backend (`backend/.env`)
```env
# Server
NODE_ENV=development
PORT=4000

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/bucketbox
REDIS_URL=redis://localhost:6379

# Firebase
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY="your-private-key"
FIREBASE_CLIENT_EMAIL=your-client-email

# Google Maps
GOOGLE_MAPS_API_KEY=your-api-key

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-this

# OpenAI (optional for chatbot)
OPENAI_API_KEY=your-openai-key

# AWS S3 (for file uploads)
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key
AWS_BUCKET_NAME=bucketbox-uploads
AWS_REGION=ap-south-1

# Email (SendGrid)
SENDGRID_API_KEY=your-sendgrid-key
FROM_EMAIL=noreply@bucketbox.com

# SMS (MSG91 - optional)
MSG91_AUTH_KEY=your-msg91-key
MSG91_SENDER_ID=BKTBOX
```

#### Frontend Web (`frontend/web/.env.local`)
```env
NEXT_PUBLIC_API_URL=http://localhost:4000/api
NEXT_PUBLIC_GRAPHQL_URL=http://localhost:4000/graphql

NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abcdef

NEXT_PUBLIC_GOOGLE_MAPS_KEY=your-maps-key
```

#### Frontend Mobile (`frontend/mobile/.env`)
```env
API_URL=http://localhost:4000/api
GRAPHQL_URL=http://localhost:4000/graphql
GOOGLE_MAPS_KEY=your-maps-key
```

---

## 🗄️ Database Setup

### PostgreSQL

#### Option 1: Local PostgreSQL
```bash
# Install PostgreSQL
# Create database
psql -U postgres
CREATE DATABASE bucketbox;

# Run migrations
cd backend
npm run migrate
```

#### Option 2: Cloud PostgreSQL (Recommended for MVP)

**Neon (Free Tier)**:
1. Go to [neon.tech](https://neon.tech/)
2. Sign up and create project
3. Copy connection string
4. Paste in `DATABASE_URL`

**Supabase (Free Tier)**:
1. Go to [supabase.com](https://supabase.com/)
2. Create project
3. Copy connection string
4. Paste in `DATABASE_URL`

#### Run Migrations
```bash
cd backend
npm run migrate
npm run seed  # Optional: seed with test data
```

---

### Redis (Optional for Development)

#### Option 1: Local Redis (Windows)
```bash
# Using WSL2
wsl
sudo apt update
sudo apt install redis-server
redis-server
```

#### Option 2: Cloud Redis (Recommended)
1. Go to [redis.com](https://redis.com/try-free/)
2. Create free database
3. Copy connection string
4. Paste in `REDIS_URL`

---

## 🚀 Running the Application

### Backend
```bash
cd backend
npm run dev
# Server runs on http://localhost:4000
```

### Frontend - Web
```bash
cd frontend/web
npm run dev
# Next.js runs on http://localhost:3000
```

### Frontend - Mobile
```bash
cd frontend/mobile
npm start
# Expo will open
# Press 'a' for Android, 'i' for iOS
```

---

## 📱 Mobile Development (React Native)

### iOS (Mac only)
```bash
# Install CocoaPods
sudo gem install cocoapods

cd frontend/mobile/ios
pod install

# Run
npm run ios
```

### Android
```bash
# Make sure Android Studio is installed
# Set ANDROID_HOME environment variable

npm run android
```

### Expo (Easier for beginners)
```bash
npm install -g expo-cli
cd frontend/mobile
expo start
# Scan QR code with Expo Go app
```

---

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test
npm run test:watch  # Watch mode
npm run test:coverage  # Coverage report
```

### Frontend Tests
```bash
cd frontend/web
npm test

cd frontend/mobile
npm test
```

---

## 🐳 Docker Setup (Optional)

If you want to use Docker for development:

```bash
# Start all services
docker-compose up -d

# This will start:
# - PostgreSQL on port 5432
# - Redis on port 6379
# - Backend on port 4000
```

---

## 📦 Building for Production

### Backend
```bash
cd backend
npm run build
npm run start:prod
```

### Frontend Web
```bash
cd frontend/web
npm run build
npm start
```

### Mobile - Android
```bash
cd frontend/mobile
npm run build:android
# APK will be in android/app/build/outputs/apk/release/
```

### Mobile - iOS
```bash
cd frontend/mobile
npm run build:ios
# Use Xcode to archive and upload to App Store
```

---

## 🛠️ Useful Commands

### Database
```bash
npm run migrate        # Run migrations
npm run migrate:rollback  # Rollback last migration
npm run seed           # Seed database
npm run db:reset       # Reset database (DANGER!)
```

### Code Quality
```bash
npm run lint           # Run ESLint
npm run format         # Run Prettier
npm run type-check     # TypeScript checks
```

### Development
```bash
npm run dev            # Development mode
npm run build          # Production build
npm run start          # Start production server
npm run clean          # Clean build artifacts
```

---

## 🔧 VS Code Extensions (Recommended)

Install these for better DX:

- **ESLint** - Code linting
- **Prettier** - Code formatting
- **GitLens** - Git superpowers
- **Thunder Client** - API testing
- **Tailwind CSS IntelliSense** - Tailwind autocomplete
- **PostgreSQL** - Database management
- **React Native Tools** - Mobile dev
- **GraphQL** - GraphQL syntax

---

## 📚 Project Structure

```
bucketbox/
├── backend/              # Node.js + Express + GraphQL
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── graphql/
│   │   ├── middleware/
│   │   └── utils/
│   ├── migrations/
│   ├── seeds/
│   └── tests/
├── frontend/
│   ├── mobile/          # React Native
│   │   ├── src/
│   │   │   ├── screens/
│   │   │   ├── components/
│   │   │   ├── navigation/
│   │   │   ├── hooks/
│   │   │   ├── context/
│   │   │   └── utils/
│   │   └── assets/
│   └── web/            # Next.js
│       ├── app/
│       ├── components/
│       ├── lib/
│       └── public/
├── ml/                 # ML models & scripts
│   ├── recommendation/
│   ├── classification/
│   └── training_data/
├── docs/               # Documentation
├── design/            # Figma files, assets
└── infrastructure/    # Docker, K8s, CI/CD
```

---

## 🐛 Troubleshooting

### Port already in use
```bash
# Kill process on port 4000
npx kill-port 4000
```

### Database connection fails
```bash
# Check if PostgreSQL is running
pg_isready

# Check connection string
echo $DATABASE_URL
```

### Redis connection fails
```bash
# Check if Redis is running
redis-cli ping
# Should return PONG
```

### React Native not starting
```bash
# Clear cache
cd frontend/mobile
npm start -- --reset-cache

# Clear watchman (Mac/Linux)
watchman watch-del-all
```

### Can't install dependencies
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

## 📖 Learning Resources

### Essential Docs
- [Node.js](https://nodejs.org/docs)
- [React Native](https://reactnative.dev/docs/getting-started)
- [Next.js](https://nextjs.org/docs)
- [PostgreSQL](https://www.postgresql.org/docs/)
- [GraphQL](https://graphql.org/learn/)

### Tutorials
- React Native: [official tutorial](https://reactnative.dev/docs/tutorial)
- Next.js: [Learn Next.js](https://nextjs.org/learn)
- GraphQL: [How to GraphQL](https://www.howtographql.com/)

---

## 💬 Getting Help

- **Documentation**: Check `/docs` folder
- **Issues**: Create GitHub issue
- **Discussions**: Use GitHub Discussions
- **Email**: support@bucketbox.com

---

## ✅ Quick Start Checklist

Before you start coding:

- [ ] Node.js installed (v18+)
- [ ] Git configured
- [ ] Firebase project created
- [ ] Google Cloud project created (Maps API enabled)
- [ ] Database setup (Neon/Supabase recommended)
- [ ] Environment variables configured
- [ ] Dependencies installed
- [ ] Backend running on :4000
- [ ] Frontend running on :3000
- [ ] Mobile app opens in Expo

---

**You're ready to build! 🚀**

Start with the backend first, then move to frontend.
Check `/docs/ROADMAP.md` for development priorities.
