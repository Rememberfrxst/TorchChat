# ChatSphere - WhatsApp-Equivalent Messaging App

**Status**: 🚧 In Development - Phase 1 Complete ✅  
**Platform**: React Native (Expo) + Node.js Backend  
**Target**: Production-ready messaging app with real-time chat, calling, and E2EE

---

## 🎯 Project Overview

ChatSphere is a production-ready, WhatsApp-equivalent mobile application featuring:

- ✅ **Real-time 1:1 & Group Chat** - Socket.IO with message persistence
- ✅ **Voice & Video Calling** - WebRTC with mediasoup SFU or Agora
- ✅ **End-to-End Encryption** - Signal Protocol for 1:1 chats
- ✅ **Media Sharing** - Images, videos, documents, voice notes
- ✅ **Push Notifications** - FCM/APNs with VoIP support
- ✅ **Status Updates** - 24-hour ephemeral stories
- ✅ **Contact Sync** - Phone number-based contact matching
- ✅ **Cross-Platform** - iOS & Android with single codebase

---

## 📋 Current Status

### Phase 1: Repository Audit + Fixes ✅ **COMPLETE**

- ✅ Comprehensive audit document (`PHASE1_AUDIT.md`)
- ✅ Fixed missing components (`Avatar.tsx`, `MessageBubble.tsx`)
- ✅ Created project structure (server, docs, tests, infrastructure)
- ✅ Development setup guide (`docs/setup-dev.md`)
- ✅ Dependency upgrade plan (`docs/dependency-upgrade-plan.md`)
- ✅ Environment templates (`.env.example`)
- ✅ App runs without crashes

### Phase 2-9: Backend & Features ⏳ **IN PROGRESS**

See [`deliverables.md`](./deliverables.md) for complete roadmap.

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ or 20+
- npm or yarn
- Expo CLI
- (Phase 2+) PostgreSQL 15+, Redis 7+

### Installation

```powershell
# Clone repository
cd C:\Users\Moin\Downloads\ChatSphere\ChatSphere

# Install dependencies
npm install

# Start development server
npm run dev

# Or
npx expo start
```

### Running on Device

1. Install Expo Go app on your phone
2. Scan QR code from terminal
3. App should load without crashes

**Note**: For WebRTC calling (Phase 5+), you'll need a custom development build with EAS.

---

## 📁 Project Structure

```
ChatSphere/
├── components/          # Reusable UI components
│   ├── Avatar.tsx       # User avatars with initials fallback
│   ├── MessageBubble.tsx # WhatsApp-style message bubbles
│   ├── ChatListItem.tsx # Chat preview in list
│   └── ...
├── screens/             # App screens
│   ├── ChatsScreen.tsx  # Main chat list
│   ├── ChatScreen.tsx   # Individual conversation
│   ├── CallsScreen.tsx  # Call history
│   └── ...
├── navigation/          # React Navigation setup
├── hooks/               # Custom React hooks
├── constants/           # Theme, colors, spacing
├── utils/               # Utility functions
├── server/              # Backend Node.js server (Phase 2+)
│   ├── src/             # TypeScript source
│   ├── prisma/          # Database schema & migrations
│   └── tests/           # Backend tests
├── infrastructure/      # Docker, K8s, Terraform (Phase 9)
├── docs/                # Documentation
│   ├── setup-dev.md     # Development setup guide
│   ├── dependency-upgrade-plan.md
│   └── ...
├── tests/               # E2E and integration tests
├── PHASE1_AUDIT.md      # Repository audit findings
├── deliverables.md      # Project checklist
└── design_guidelines.md # UI/UX specifications
```

---

## 📖 Documentation

- **[Setup Guide](./docs/setup-dev.md)** - Complete development environment setup
- **[Dependency Plan](./docs/dependency-upgrade-plan.md)** - Phase-by-phase dependency installation
- **[Audit Report](./PHASE1_AUDIT.md)** - Current state analysis and issues
- **[Deliverables](./deliverables.md)** - Project roadmap and acceptance criteria
- **[Design Guidelines](./design_guidelines.md)** - UI/UX specifications

---

## 🏗️ Architecture

### Mobile App (React Native + Expo)

- **Framework**: Expo SDK 54, React 19, React Native 0.81
- **Navigation**: React Navigation 7
- **State Management**: React Context + Hooks
- **Offline Storage**: Realm (Phase 3+)
- **Real-time**: Socket.IO Client (Phase 3+)
- **Calling**: react-native-webrtc (Phase 5+)
- **Encryption**: libsignal-protocol-typescript (Phase 6+)

### Backend (Node.js + TypeScript)

- **Framework**: Express.js
- **Database**: PostgreSQL with Prisma ORM
- **Cache**: Redis
- **Real-time**: Socket.IO with Redis adapter
- **Media**: AWS S3 or Cloudflare R2
- **Push**: Firebase Cloud Messaging
- **Calling**: mediasoup SFU or Agora

### Infrastructure

- **Containerization**: Docker + Docker Compose
- **Orchestration**: Kubernetes (optional)
- **CI/CD**: GitHub Actions + EAS Build
- **Monitoring**: Sentry, Prometheus, Grafana

---

## 🔧 Development Workflow

### Phase 1 (Current) - UI Foundation ✅

```powershell
npm run dev  # Start Expo dev server
```

### Phase 2+ - With Backend

```powershell
# Terminal 1: Backend
cd server
npm run dev

# Terminal 2: Mobile
npm run dev
```

See [`docs/setup-dev.md`](./docs/setup-dev.md) for detailed instructions.

---

## 🧪 Testing

### Current (Phase 1)

```powershell
npm run lint      # ESLint
npm run format    # Prettier
```

### Future Phases

```powershell
# Backend tests
cd server
npm test

# Mobile tests
npm test

# E2E tests
npm run test:e2e
```

---

## 🚢 Deployment

### Mobile App (EAS Build)

```powershell
# Development build
eas build --profile development --platform android

# Production build
eas build --profile production --platform all

# Submit to stores
eas submit --platform all
```

### Backend

See [`docs/deploy.md`](./docs/deploy.md) (Phase 9) for deployment guide.

---

## 📝 Roadmap

| Phase | Description | Status |
|-------|-------------|--------|
| **Phase 1** | Repo Audit + Fixes | ✅ Complete |
| **Phase 2** | Auth, Users, Contacts, DB Schema | ⏳ Next |
| **Phase 3** | Real-time Chat (Socket.IO) | ⏳ Planned |
| **Phase 4** | Media Upload & Processing | ⏳ Planned |
| **Phase 5** | WebRTC Calling | ⏳ Planned |
| **Phase 6** | End-to-End Encryption | ⏳ Planned |
| **Phase 7** | UX Polish & Features | ⏳ Planned |
| **Phase 8** | Push Notifications | ⏳ Planned |
| **Phase 9** | CI/CD & Production Deploy | ⏳ Planned |

See [`deliverables.md`](./deliverables.md) for detailed breakdown.

---

## 🔐 Security

- **Transport**: TLS/HTTPS for all API calls
- **Authentication**: JWT with refresh tokens
- **Authorization**: Role-based access control
- **Encryption**: E2EE for 1:1 chats using Signal Protocol
- **Input Validation**: Joi schemas for all endpoints
- **Rate Limiting**: Express rate limiter
- **Secrets**: Environment variables only, no hardcoded keys

---

## 🤝 Contributing

This is a private project. For development:

1. Create feature branch: `git checkout -b feature/your-feature`
2. Make changes and test
3. Commit: `git commit -m "Description"`
4. Push: `git push origin feature/your-feature`
5. Create pull request

---

## 📄 License

Private project - All rights reserved

---

## 🆘 Support

- **Documentation**: See `docs/` directory
- **Issues**: Check `PHASE1_AUDIT.md` for known issues
- **Setup Help**: See `docs/setup-dev.md`

---

## 🎯 Acceptance Criteria

The project will be considered complete when:

1. ✅ Two real devices can exchange messages (text + media) within 2s
2. ✅ Voice & video calls work with TURN fallback
3. ✅ Server cannot read plaintext of E2EE messages
4. ✅ Push notifications deliver and open correct chat
5. ✅ Every UI control is functional (no mock data)
6. ✅ App passes App Store and Play Store review

See [`deliverables.md`](./deliverables.md) for complete checklist.

---

**Last Updated**: 2025-11-27  
**Version**: Phase 1 Complete  
**Next Milestone**: Phase 2 - Authentication Backend
#   T o r c h C h a t  
 