# ChatSphere Development Setup Guide

**Last Updated**: 2025-11-27  
**Target Platform**: React Native (Expo) + Node.js Backend  
**Prerequisites**: Node.js 18+, PostgreSQL 15+, Redis 7+, Docker (optional)

---

## Table of Contents
1. [Quick Start](#quick-start)
2. [Prerequisites](#prerequisites)
3. [Mobile App Setup](#mobile-app-setup)
4. [Backend Server Setup](#backend-server-setup)
5. [Database Setup](#database-setup)
6. [Environment Configuration](#environment-configuration)
7. [Running the Application](#running-the-application)
8. [Troubleshooting](#troubleshooting)

---

## Quick Start

```powershell
# Clone and navigate to project
cd C:\Users\Moin\Downloads\ChatSphere\ChatSphere

# Install mobile dependencies
npm install

# Install backend dependencies (Phase 2+)
cd server
npm install
cd ..

# Setup environment variables
cp .env.example .env
# Edit .env with your configuration

# Start development
npm run dev          # Mobile app (Expo)
npm run server:dev   # Backend server (Phase 2+)
```

---

## Prerequisites

### Required Software

#### 1. Node.js & npm
- **Version**: Node.js 18.x or 20.x
- **Download**: https://nodejs.org/
- **Verify Installation**:
  ```powershell
  node --version  # Should show v18.x.x or v20.x.x
  npm --version   # Should show 9.x.x or 10.x.x
  ```

#### 2. Expo CLI
```powershell
npm install -g expo-cli eas-cli
expo --version
eas --version
```

#### 3. PostgreSQL (Phase 2+)
- **Version**: 15.x or higher
- **Windows**: Download from https://www.postgresql.org/download/windows/
- **Verify**:
  ```powershell
  psql --version  # Should show 15.x
  ```

#### 4. Redis (Phase 2+)
- **Windows**: Use Docker or WSL2
- **Docker**:
  ```powershell
  docker run -d -p 6379:6379 --name redis redis:7-alpine
  ```
- **Verify**:
  ```powershell
  docker exec -it redis redis-cli ping  # Should return PONG
  ```

#### 5. Git
```powershell
git --version
```

### Optional Tools

#### Android Studio (for Android development)
- Download: https://developer.android.com/studio
- Install Android SDK and emulator

#### Xcode (for iOS development - macOS only)
- Download from Mac App Store
- Install iOS Simulator

#### Docker Desktop (recommended)
- Download: https://www.docker.com/products/docker-desktop/
- Used for PostgreSQL, Redis, mediasoup, Coturn

---

## Mobile App Setup

### 1. Install Dependencies

```powershell
# Navigate to project root
cd C:\Users\Moin\Downloads\ChatSphere\ChatSphere

# Install all dependencies
npm install
```

### 2. Current Dependencies (Phase 1)

The mobile app currently has these dependencies:
- **Expo SDK**: 54.0.23
- **React**: 19.1.0
- **React Native**: 0.81.5
- **Navigation**: React Navigation 7.x
- **UI**: Expo Vector Icons, Expo Blur, Expo Image
- **Storage**: AsyncStorage

### 3. Additional Dependencies (Phase 2+)

Will be added in later phases:
```json
{
  "socket.io-client": "^4.6.1",
  "react-native-webrtc": "^118.0.0",
  "@react-native-community/netinfo": "^11.2.1",
  "react-native-fs": "^2.20.0",
  "react-native-image-picker": "^7.1.0",
  "react-native-document-picker": "^9.1.1",
  "react-native-audio-recorder-player": "^3.6.4",
  "react-native-permissions": "^4.0.3",
  "react-native-contacts": "^7.0.8",
  "@notifee/react-native": "^7.8.2",
  "@react-native-firebase/app": "^19.0.1",
  "@react-native-firebase/messaging": "^19.0.1",
  "realm": "^12.5.1",
  "@privacyresearch/libsignal-protocol-typescript": "^0.0.12"
}
```

### 4. EAS Configuration (Phase 5+)

For native modules (WebRTC, contacts, etc.), you'll need EAS Build:

```powershell
# Login to Expo
eas login

# Configure EAS
eas build:configure

# Create development build
eas build --profile development --platform android
eas build --profile development --platform ios
```

---

## Backend Server Setup (Phase 2+)

### 1. Directory Structure

```
server/
├── src/
│   ├── config/          # Configuration files
│   ├── controllers/     # Route controllers
│   ├── middleware/      # Express middleware
│   ├── models/          # Database models (Prisma)
│   ├── routes/          # API routes
│   ├── services/        # Business logic
│   ├── socket/          # Socket.IO handlers
│   ├── utils/           # Utility functions
│   └── index.ts         # Entry point
├── prisma/
│   ├── schema.prisma    # Database schema
│   └── migrations/      # Database migrations
├── tests/               # Backend tests
├── .env.example         # Environment template
├── package.json
└── tsconfig.json
```

### 2. Install Backend Dependencies (Phase 2)

```powershell
cd server
npm init -y
npm install express socket.io pg @prisma/client redis ioredis jsonwebtoken bcrypt dotenv helmet cors express-rate-limit joi
npm install -D typescript @types/node @types/express @types/bcrypt @types/jsonwebtoken ts-node nodemon prisma
```

### 3. Initialize Prisma (Phase 2)

```powershell
cd server
npx prisma init
# Edit prisma/schema.prisma with database schema
npx prisma migrate dev --name init
npx prisma generate
```

---

## Database Setup (Phase 2+)

### 1. PostgreSQL Setup

#### Create Database
```sql
-- Connect to PostgreSQL
psql -U postgres

-- Create database
CREATE DATABASE chatsphere;

-- Create user
CREATE USER chatsphere_user WITH PASSWORD 'your_secure_password';

-- Grant privileges
GRANT ALL PRIVILEGES ON DATABASE chatsphere TO chatsphere_user;

-- Exit
\q
```

#### Connection String
```
DATABASE_URL="postgresql://chatsphere_user:your_secure_password@localhost:5432/chatsphere?schema=public"
```

### 2. Redis Setup

```powershell
# Using Docker
docker run -d -p 6379:6379 --name redis-chatsphere redis:7-alpine

# Verify connection
docker exec -it redis-chatsphere redis-cli ping
```

### 3. Run Migrations (Phase 2)

```powershell
cd server
npx prisma migrate dev
npx prisma db seed  # Seed demo data
```

---

## Environment Configuration

### 1. Mobile App Environment (.env in root)

Create `.env` in project root:

```env
# API Configuration
API_URL=http://localhost:3000
SOCKET_URL=http://localhost:3000
WS_URL=ws://localhost:3000

# For production
# API_URL=https://api.chatsphere.com
# SOCKET_URL=https://api.chatsphere.com
# WS_URL=wss://api.chatsphere.com

# Expo Configuration
EXPO_PUBLIC_API_URL=http://localhost:3000
```

### 2. Backend Server Environment (server/.env)

Create `server/.env`:

```env
# Server Configuration
NODE_ENV=development
PORT=3000
HOST=0.0.0.0

# Database
DATABASE_URL="postgresql://chatsphere_user:password@localhost:5432/chatsphere?schema=public"

# Redis
REDIS_URL=redis://localhost:6379
REDIS_PASSWORD=

# JWT
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_REFRESH_SECRET=your_super_secret_refresh_key_change_in_production
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

# Twilio (for SMS OTP)
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=+1234567890

# AWS S3 (for media storage)
AWS_ACCESS_KEY_ID=your_aws_access_key
AWS_SECRET_ACCESS_KEY=your_aws_secret_key
AWS_REGION=us-east-1
AWS_S3_BUCKET=chatsphere-media

# Firebase (for push notifications)
FIREBASE_PROJECT_ID=your_firebase_project_id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk@your-project.iam.gserviceaccount.com

# Agora (for calling - optional)
AGORA_APP_ID=your_agora_app_id
AGORA_APP_CERTIFICATE=your_agora_certificate

# TURN Server (for WebRTC)
TURN_SERVER_URL=turn:your-turn-server.com:3478
TURN_USERNAME=your_turn_username
TURN_CREDENTIAL=your_turn_password

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# CORS
CORS_ORIGIN=http://localhost:19000,exp://192.168.1.100:19000

# Email (for verification)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASSWORD=your_app_password
```

### 3. Create .env.example Files

```powershell
# Root .env.example
Copy-Item .env .env.example

# Server .env.example
Copy-Item server\.env server\.env.example

# Remove sensitive values from .example files manually
```

---

## Running the Application

### Phase 1 (Current - UI Only)

```powershell
# Start Expo development server
npm run dev

# Or
npx expo start

# Options:
# - Press 'a' for Android emulator
# - Press 'i' for iOS simulator
# - Scan QR code with Expo Go app on physical device
```

### Phase 2+ (With Backend)

#### Terminal 1: Backend Server
```powershell
cd server
npm run dev
# Server runs on http://localhost:3000
```

#### Terminal 2: Redis (if not using Docker)
```powershell
docker start redis-chatsphere
```

#### Terminal 3: Mobile App
```powershell
npm run dev
```

#### Terminal 4: PostgreSQL (if not running as service)
```powershell
# Usually runs as Windows service automatically
# Check with:
Get-Service -Name postgresql*
```

---

## Development Workflow

### 1. Starting Fresh Development Session

```powershell
# 1. Start Docker services (Redis, PostgreSQL)
docker-compose up -d

# 2. Start backend server
cd server
npm run dev

# 3. Start mobile app (new terminal)
cd ..
npm run dev
```

### 2. Database Changes

```powershell
# 1. Edit prisma/schema.prisma
# 2. Create migration
cd server
npx prisma migrate dev --name your_migration_name

# 3. Generate Prisma Client
npx prisma generate

# 4. Restart server
```

### 3. Testing on Physical Device

```powershell
# 1. Ensure device and computer on same network
# 2. Update .env with your local IP
EXPO_PUBLIC_API_URL=http://192.168.1.100:3000

# 3. Start Expo
npm run dev

# 4. Scan QR code with Expo Go app
```

---

## Troubleshooting

### Issue: "Cannot connect to server"

**Solution**:
1. Check backend server is running: `http://localhost:3000/health`
2. Check firewall settings
3. Verify API_URL in .env matches server address
4. For physical device, use local IP instead of localhost

### Issue: "Database connection failed"

**Solution**:
1. Verify PostgreSQL is running:
   ```powershell
   Get-Service -Name postgresql*
   ```
2. Check DATABASE_URL in server/.env
3. Test connection:
   ```powershell
   cd server
   npx prisma db push
   ```

### Issue: "Redis connection refused"

**Solution**:
1. Check Redis container:
   ```powershell
   docker ps | findstr redis
   ```
2. Start Redis:
   ```powershell
   docker start redis-chatsphere
   ```
3. Test connection:
   ```powershell
   docker exec -it redis-chatsphere redis-cli ping
   ```

### Issue: "Expo app crashes on startup"

**Solution**:
1. Clear cache:
   ```powershell
   npx expo start -c
   ```
2. Reinstall dependencies:
   ```powershell
   Remove-Item -Recurse -Force node_modules
   npm install
   ```
3. Check for missing components (Avatar, MessageBubble should exist)

### Issue: "WebRTC not working"

**Solution** (Phase 5+):
1. Ensure using EAS development build (not Expo Go)
2. Check TURN server configuration
3. Verify permissions for camera/microphone
4. Test on physical device (WebRTC doesn't work in simulator)

### Issue: "Push notifications not received"

**Solution** (Phase 8+):
1. Verify FCM/APNs configuration
2. Check device token is saved in database
3. Ensure app has notification permissions
4. Test with Firebase Console test message

---

## Useful Commands

### Mobile App
```powershell
npm run dev              # Start Expo dev server
npm run android          # Start on Android
npm run ios              # Start on iOS
npm run lint             # Run ESLint
npm run format           # Format code with Prettier
npx expo start -c        # Clear cache and start
```

### Backend (Phase 2+)
```powershell
cd server
npm run dev              # Start development server with nodemon
npm run build            # Build TypeScript
npm run start            # Start production server
npm test                 # Run tests
npx prisma studio        # Open Prisma Studio (database GUI)
npx prisma migrate dev   # Run migrations
npx prisma db seed       # Seed database
```

### Docker
```powershell
docker-compose up -d              # Start all services
docker-compose down               # Stop all services
docker-compose logs -f            # View logs
docker-compose ps                 # List running services
docker exec -it redis redis-cli   # Access Redis CLI
```

### Database
```powershell
# Connect to PostgreSQL
psql -U chatsphere_user -d chatsphere

# Backup database
pg_dump -U chatsphere_user chatsphere > backup.sql

# Restore database
psql -U chatsphere_user chatsphere < backup.sql
```

---

## Next Steps

1. ✅ **Phase 1 Complete**: UI components created, app runs without crashes
2. ⏳ **Phase 2**: Implement authentication backend
3. ⏳ **Phase 3**: Add real-time messaging with Socket.IO
4. ⏳ **Phase 4**: Implement media upload and processing
5. ⏳ **Phase 5**: Add WebRTC calling
6. ⏳ **Phase 6**: Implement E2EE
7. ⏳ **Phase 7**: Polish UX and add remaining features
8. ⏳ **Phase 8**: Add push notifications
9. ⏳ **Phase 9**: Setup CI/CD and deploy

---

## Support

For issues or questions:
1. Check `PHASE1_AUDIT.md` for known issues
2. Review `design_guidelines.md` for UI/UX specifications
3. Check server logs: `server/logs/`
4. Check Expo logs: `npx expo start` output

---

**Last Updated**: 2025-11-27  
**Version**: Phase 1 - UI Foundation
