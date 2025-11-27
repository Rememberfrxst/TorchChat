# Dependency Upgrade & Installation Plan

**Project**: ChatSphere WhatsApp-Equivalent App  
**Current Phase**: Phase 1 (UI Foundation)  
**Target**: Production-Ready Messaging App

---

## Current Dependencies (Phase 1 - ✅ Installed)

### Mobile App (package.json)
```json
{
  "dependencies": {
    "@expo/vector-icons": "^15.0.2",
    "@react-native-async-storage/async-storage": "^2.2.0",
    "@react-navigation/bottom-tabs": "^7.4.0",
    "@react-navigation/elements": "^2.6.3",
    "@react-navigation/native": "^7.1.8",
    "@react-navigation/native-stack": "^7.3.16",
    "expo": "^54.0.23",
    "expo-blur": "^15.0.7",
    "expo-constants": "~18.0.9",
    "expo-font": "~14.0.9",
    "expo-glass-effect": "~0.1.6",
    "expo-haptics": "~15.0.7",
    "expo-image": "~3.0.10",
    "expo-linking": "~8.0.8",
    "expo-splash-screen": "~31.0.10",
    "expo-status-bar": "~3.0.8",
    "expo-symbols": "~1.0.7",
    "expo-system-ui": "~6.0.8",
    "expo-web-browser": "~15.0.9",
    "react": "19.1.0",
    "react-dom": "19.1.0",
    "react-native": "0.81.5",
    "react-native-gesture-handler": "~2.28.0",
    "react-native-keyboard-controller": "1.18.5",
    "react-native-reanimated": "~4.1.1",
    "react-native-safe-area-context": "~5.6.0",
    "react-native-screens": "~4.16.0",
    "react-native-web": "~0.21.0",
    "react-native-worklets": "0.5.1"
  }
}
```

**Status**: ✅ All installed and working

---

## Phase 2: Authentication & Database (Backend Setup)

### Backend Dependencies to Install

```powershell
cd server
npm init -y
npm install express@^4.18.2 \
  socket.io@^4.6.1 \
  pg@^8.11.3 \
  @prisma/client@^5.8.1 \
  redis@^4.6.12 \
  ioredis@^5.3.2 \
  jsonwebtoken@^9.0.2 \
  bcrypt@^5.1.1 \
  dotenv@^16.3.1 \
  helmet@^7.1.0 \
  cors@^2.8.5 \
  express-rate-limit@^7.1.5 \
  joi@^17.11.0 \
  twilio@^4.20.0 \
  nodemailer@^6.9.8

npm install -D typescript@^5.3.3 \
  @types/node@^20.10.6 \
  @types/express@^4.17.21 \
  @types/bcrypt@^5.0.2 \
  @types/jsonwebtoken@^9.0.5 \
  @types/cors@^2.8.17 \
  @types/nodemailer@^6.4.14 \
  ts-node@^10.9.2 \
  nodemon@^3.0.2 \
  prisma@^5.8.1
```

### Mobile Dependencies to Add

```powershell
# In project root
npx expo install expo-secure-store
npm install axios@^1.6.5
```

**Installation Command**:
```powershell
cd C:\Users\Moin\Downloads\ChatSphere\ChatSphere\server
# Run the npm install commands above
```

---

## Phase 3: Real-time Messaging

### Backend Dependencies
```powershell
cd server
npm install socket.io-redis@^6.1.1 \
  @socket.io/redis-adapter@^8.2.1
```

### Mobile Dependencies
```powershell
npx expo install @react-native-community/netinfo
npm install socket.io-client@^4.6.1 \
  realm@^12.5.1
```

**Why Realm?**: Offline message persistence and sync

---

## Phase 4: Media Upload & Processing

### Backend Dependencies
```powershell
cd server
npm install @aws-sdk/client-s3@^3.478.0 \
  @aws-sdk/s3-request-presigner@^3.478.0 \
  multer@^1.4.5-lts.1 \
  sharp@^0.33.1 \
  fluent-ffmpeg@^2.1.2 \
  bull@^4.12.0
```

### Mobile Dependencies
```powershell
npx expo install expo-image-picker \
  expo-document-picker \
  expo-file-system \
  expo-av \
  expo-media-library

npm install react-native-fs@^2.20.0 \
  react-native-image-resizer@^3.0.7 \
  react-native-compressor@^1.8.24
```

---

## Phase 5: WebRTC Calling (⚠️ Requires EAS Build)

### Backend Dependencies
```powershell
cd server
npm install mediasoup@^3.13.0 \
  mediasoup-client@^3.7.0 \
  agora-access-token@^2.0.4
```

### Mobile Dependencies (⚠️ CRITICAL: Requires Custom Dev Client)

```powershell
# These require native modules - cannot use Expo Go
npx expo install expo-av \
  react-native-webrtc@^118.0.0 \
  react-native-incall-manager@^4.2.0 \
  react-native-callkeep@^4.3.12

npm install @react-native-voice/voice@^3.2.4
```

**⚠️ IMPORTANT**: After installing WebRTC dependencies, you MUST create a custom development build:

```powershell
# Install EAS CLI
npm install -g eas-cli

# Configure EAS
eas build:configure

# Create development build
eas build --profile development --platform android
eas build --profile development --platform ios
```

---

## Phase 6: End-to-End Encryption

### Backend Dependencies
```powershell
cd server
npm install crypto \
  node-forge@^1.3.1
```

### Mobile Dependencies
```powershell
npm install @privacyresearch/libsignal-protocol-typescript@^0.0.12 \
  react-native-encrypted-storage@^4.0.3
```

---

## Phase 7: Additional Features

### Mobile Dependencies
```powershell
npx expo install expo-contacts \
  expo-permissions \
  react-native-permissions@^4.0.3

npm install react-native-audio-recorder-player@^3.6.4 \
  react-native-background-timer@^2.4.1
```

---

## Phase 8: Push Notifications

### Backend Dependencies
```powershell
cd server
npm install firebase-admin@^12.0.0
```

### Mobile Dependencies
```powershell
npx expo install expo-notifications \
  expo-device

npm install @react-native-firebase/app@^19.0.1 \
  @react-native-firebase/messaging@^19.0.1 \
  @notifee/react-native@^7.8.2
```

**⚠️ Note**: Requires Firebase project setup and google-services.json / GoogleService-Info.plist

---

## Phase 9: Testing & CI/CD

### Testing Dependencies
```powershell
# Backend tests
cd server
npm install -D jest@^29.7.0 \
  @types/jest@^29.5.11 \
  supertest@^6.3.3 \
  @types/supertest@^6.0.2

# Mobile tests
cd ..
npm install -D @testing-library/react-native@^12.4.3 \
  @testing-library/jest-native@^5.4.3 \
  jest-expo@^50.0.1 \
  detox@^20.16.2
```

---

## EAS Build Configuration

### 1. Create eas.json

```json
{
  "cli": {
    "version": ">= 5.9.1"
  },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal",
      "android": {
        "buildType": "apk"
      },
      "ios": {
        "simulator": true
      }
    },
    "preview": {
      "distribution": "internal",
      "android": {
        "buildType": "apk"
      }
    },
    "production": {
      "android": {
        "buildType": "app-bundle"
      },
      "ios": {
        "simulator": false
      }
    }
  },
  "submit": {
    "production": {
      "android": {
        "serviceAccountKeyPath": "./google-play-service-account.json"
      },
      "ios": {
        "appleId": "your-apple-id@example.com",
        "ascAppId": "1234567890",
        "appleTeamId": "ABCDE12345"
      }
    }
  }
}
```

### 2. Update app.json for Native Modules

```json
{
  "expo": {
    "plugins": [
      [
        "expo-build-properties",
        {
          "android": {
            "minSdkVersion": 24,
            "compileSdkVersion": 34,
            "targetSdkVersion": 34,
            "buildToolsVersion": "34.0.0"
          },
          "ios": {
            "deploymentTarget": "13.4"
          }
        }
      ],
      [
        "expo-notifications",
        {
          "icon": "./assets/images/notification-icon.png",
          "color": "#25D366",
          "sounds": ["./assets/sounds/notification.wav"]
        }
      ],
      [
        "react-native-webrtc",
        {
          "cameraPermission": "Allow ChatSphere to access your camera for video calls",
          "microphonePermission": "Allow ChatSphere to access your microphone for calls"
        }
      ],
      [
        "expo-contacts",
        {
          "contactsPermission": "Allow ChatSphere to access your contacts to find friends"
        }
      ],
      "@react-native-firebase/app",
      "@react-native-firebase/messaging"
    ],
    "ios": {
      "supportsTablet": true,
      "bundleIdentifier": "com.chatsphere.app",
      "infoPlist": {
        "NSCameraUsageDescription": "ChatSphere needs camera access for video calls and photo sharing",
        "NSMicrophoneUsageDescription": "ChatSphere needs microphone access for voice and video calls",
        "NSPhotoLibraryUsageDescription": "ChatSphere needs photo library access to share images",
        "NSContactsUsageDescription": "ChatSphere needs contacts access to find friends"
      },
      "config": {
        "googleSignIn": {
          "reservedClientId": "com.googleusercontent.apps.YOUR_CLIENT_ID"
        }
      }
    },
    "android": {
      "package": "com.chatsphere.app",
      "permissions": [
        "CAMERA",
        "RECORD_AUDIO",
        "READ_EXTERNAL_STORAGE",
        "WRITE_EXTERNAL_STORAGE",
        "READ_CONTACTS",
        "INTERNET",
        "ACCESS_NETWORK_STATE",
        "VIBRATE",
        "WAKE_LOCK",
        "RECEIVE_BOOT_COMPLETED"
      ],
      "googleServicesFile": "./google-services.json"
    }
  }
}
```

---

## Installation Sequence

### Phase 1 ✅ (Complete)
```powershell
npm install  # Already done
```

### Phase 2 (Next)
```powershell
# Backend
cd server
npm init -y
# Copy package.json from Phase 2 section above
npm install

# Mobile
cd ..
npx expo install expo-secure-store
npm install axios
```

### Phase 3
```powershell
# Backend
cd server
npm install socket.io-redis @socket.io/redis-adapter

# Mobile
cd ..
npx expo install @react-native-community/netinfo
npm install socket.io-client realm
```

### Phase 4
```powershell
# Backend
cd server
npm install @aws-sdk/client-s3 @aws-sdk/s3-request-presigner multer sharp fluent-ffmpeg bull

# Mobile
cd ..
npx expo install expo-image-picker expo-document-picker expo-file-system expo-av expo-media-library
npm install react-native-fs react-native-image-resizer react-native-compressor
```

### Phase 5 (⚠️ Requires EAS Build)
```powershell
# Backend
cd server
npm install mediasoup mediasoup-client agora-access-token

# Mobile - STOP USING EXPO GO AFTER THIS
cd ..
npx expo install expo-av
npm install react-native-webrtc react-native-incall-manager react-native-callkeep @react-native-voice/voice

# Create custom dev client
npm install -g eas-cli
eas build:configure
eas build --profile development --platform android
# Install the built APK on your device
```

### Phase 6-9
Follow the dependency lists above for each phase.

---

## Breaking Changes & Migration Notes

### Phase 5: WebRTC Installation

**⚠️ CRITICAL BREAKING CHANGE**

After installing `react-native-webrtc`, you **CANNOT** use Expo Go anymore. You must:

1. Build a custom development client with EAS
2. Install that custom client on your device
3. Use that client instead of Expo Go

**Migration Steps**:
```powershell
# 1. Install EAS CLI
npm install -g eas-cli

# 2. Login to Expo
eas login

# 3. Configure EAS
eas build:configure

# 4. Build development client
eas build --profile development --platform android

# 5. Download and install the APK on your device

# 6. Start Expo dev server
npx expo start --dev-client

# 7. Scan QR code with your CUSTOM dev client (not Expo Go)
```

---

## Dependency Conflicts & Resolutions

### Known Conflicts

1. **react-native-webrtc + Expo Go**: Incompatible - requires custom dev client
2. **realm + Hermes**: May require Hermes disabled on Android
3. **@react-native-firebase + Expo**: Requires custom dev client

### Resolution Strategy

```json
// package.json - Add resolutions if needed
{
  "resolutions": {
    "react-native-webrtc": "118.0.0"
  }
}
```

---

## Verification Checklist

After each phase, verify installations:

### Phase 2
```powershell
cd server
npx prisma --version
node -e "console.log(require('express'))"
```

### Phase 3
```powershell
node -e "console.log(require('socket.io-client'))"
```

### Phase 5
```powershell
# After EAS build
# Install custom dev client on device
# Run: npx expo start --dev-client
# Verify WebRTC import doesn't crash
```

---

## Rollback Plan

If a dependency causes issues:

```powershell
# 1. Remove the problematic package
npm uninstall package-name

# 2. Clear cache
npm cache clean --force
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json

# 3. Reinstall
npm install

# 4. For Expo
npx expo start -c
```

---

## Total Dependency Count

- **Phase 1**: 24 mobile dependencies ✅
- **Phase 2**: +15 backend, +2 mobile
- **Phase 3**: +2 backend, +2 mobile
- **Phase 4**: +6 backend, +8 mobile
- **Phase 5**: +3 backend, +5 mobile ⚠️ EAS required
- **Phase 6**: +2 backend, +2 mobile
- **Phase 7**: +0 backend, +4 mobile
- **Phase 8**: +1 backend, +4 mobile
- **Phase 9**: +4 backend, +4 mobile (dev dependencies)

**Total**: ~80 dependencies across mobile + backend

---

## Next Steps

1. ✅ Phase 1 complete - UI foundation working
2. ⏳ Phase 2 - Install backend dependencies and setup Prisma
3. ⏳ Phase 3 - Add Socket.IO dependencies
4. ⏳ Continue through phases sequentially

**Important**: Do NOT install all dependencies at once. Install phase by phase to avoid conflicts and ensure each layer works before adding the next.
