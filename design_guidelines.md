# WhatsApp-Equivalent Mobile App - Design Guidelines

## Architecture Decisions

### Authentication
**Auth Required** - Phone-based authentication with OTP verification
- **Primary Flow**: Phone number input → SMS OTP verification → Account creation/login
- **Implementation**:
  - Onboarding: Welcome screen → Phone number entry → OTP verification → Profile setup (name + optional photo)
  - No SSO needed; WhatsApp-style phone-based auth only
  - Include privacy policy & terms links on welcome screen
  - Profile screen includes: Display name, phone number (read-only), profile photo, About text
  - Settings > Account > Delete Account (with double confirmation: warning alert + final "Delete My Account" button)

### Navigation
**Primary Structure**: Tab Navigation (4 tabs) + Floating Action Button

**Tab Bar** (bottom):
1. **Status** - View friends' status updates
2. **Calls** - Call history and initiate calls
3. **Chats** - Main conversation list
4. **Settings** - App settings and profile

**Floating Action Button** (FAB):
- Position: Bottom-right, overlaying the active tab content
- Action: Create new chat/message (primary action)
- Elevation: 8dp shadow for prominence

**Additional Navigation**:
- Modal screens: Contact picker, Camera, Image picker, Call screens (incoming/active)
- Stack-based: Individual chat screens, Contact info, Group info, Status viewer

## Screen Specifications

### 1. Chats Screen (Primary Tab)
**Purpose**: Display all active conversations with latest message preview

**Layout**:
- **Header**: Transparent, height 56dp
  - Title: "Chats" (left-aligned, bold)
  - Right buttons: Search icon, Three-dot menu (Archive, Starred, Settings)
  - Search bar: Expandable from search icon, full-width overlay when active
- **Content**: Scrollable FlatList with virtualization
  - Safe area insets: top = headerHeight + 16dp, bottom = tabBarHeight + 80dp (for FAB clearance)
- **List Items**: Chat preview cards
  - Avatar (48dp circle, left)
  - Name + last message preview (center)
  - Timestamp + unread badge (right)
  - Swipe actions: Archive (left), Mute (right)

**Components**: Avatar, Badge (unread count), Timestamp, Long-press context menu (Delete, Archive, Pin, Mute)

### 2. Chat Screen (Individual Conversation)
**Purpose**: Display message thread and compose new messages

**Layout**:
- **Header**: Solid background (not transparent)
  - Left: Back button
  - Center: Contact avatar (32dp) + name + "online/last seen" status
  - Right: Voice call, Video call, Three-dot menu icons
- **Content**: Inverted FlatList (messages load from bottom)
  - Safe area insets: top = 16dp, bottom = composerHeight + 16dp
  - Message grouping: Same sender within 1 minute = grouped (no avatar repeat)
  - Date separators: Sticky headers for each day
- **Composer**: Fixed bottom bar
  - Emoji button, Text input (expanding), Attachment button, Voice record/Send button
  - Safe area insets: bottom = insets.bottom + 8dp

**Components**: 
- Message bubble (sender vs receiver styling), Media preview (image/video/document), Voice message waveform, Reply preview, Reaction picker, Typing indicator (animated dots), Message status icons (sent ✓, delivered ✓✓, read ✓✓ blue)

### 3. Calls Screen (Tab)
**Purpose**: Display call history and quick access to contacts for calls

**Layout**:
- **Header**: Transparent, height 56dp
  - Title: "Calls" (left-aligned, bold)
  - Right button: Three-dot menu (Clear call log, Settings)
- **Content**: Scrollable FlatList
  - Safe area insets: top = headerHeight + 16dp, bottom = tabBarHeight + 16dp
- **List Items**: Call history entries
  - Avatar + name (left)
  - Call type icon (incoming/outgoing/missed) + timestamp
  - Info button (right) → Call details screen
  - Tap entry: Initiate call with same type

**Components**: Call type icons (phone, video, missed in red), Duration label

### 4. Status Screen (Tab)
**Purpose**: View and create ephemeral status updates (24-hour stories)

**Layout**:
- **Header**: Transparent
  - Title: "Status" (left-aligned, bold)
  - Right: Privacy settings, Three-dot menu
- **Content**: Scrollable list with two sections
  - "My Status" section: User's own status + "Add Status" button
  - "Recent updates" section: Contacts' status rings (viewed = gray ring, unviewed = green ring)
  - Safe area insets: top = headerHeight + 16dp, bottom = tabBarHeight + 16dp

**Components**: Status ring (circular progress indicator), "Add Status" floating button, Camera button

### 5. Settings Screen (Tab)
**Purpose**: App configuration and user profile

**Layout**:
- **Header**: Transparent
  - Title: "Settings" (left-aligned, bold)
- **Content**: Scrollable form/list
  - Safe area insets: top = headerHeight + 16dp, bottom = tabBarHeight + 16dp
- **Sections**:
  1. Profile card (avatar + name + phone + about) → Edit profile
  2. Account (Privacy, Security, Two-step verification, Change number, Request account info, Delete account)
  3. Chats (Theme, Wallpaper, Chat backup, Chat history, Export chat)
  4. Notifications (Message notifications, Group notifications, Call notifications)
  5. Storage and data (Network usage, Storage usage, Auto-download)
  6. Help (FAQ, Contact us, Terms and Privacy Policy)

**Components**: List items with right chevron, Toggle switches, Nested navigation

### 6. Contact Picker (Modal)
**Purpose**: Select contacts to start new chat

**Layout**:
- **Header**: Solid background with close button (left)
  - Title: "Select contact"
  - Search bar below title
- **Content**: Scrollable contact list with alphabet index
  - Safe area insets: top = 16dp, bottom = insets.bottom + 16dp
- **Action**: Tap contact → Navigate to chat screen

### 7. Incoming Call Screen (Full-screen Modal)
**Purpose**: Alert user of incoming call with accept/decline options

**Layout**:
- **Full-screen overlay** with blur background
- **Content** (vertically centered):
  - Caller avatar (120dp)
  - Caller name (large font)
  - "Incoming video call..." or "Incoming voice call..."
  - Accept button (green, circular, bottom-left)
  - Decline button (red, circular, bottom-right)
  - Reminder notification banner (if call while in another app)

### 8. Active Call Screen (Full-screen)
**Purpose**: In-call controls and video display

**Layout**:
- **Video calls**: Remote video (full-screen), Local video (floating PIP, top-right corner)
- **Voice calls**: Caller avatar (centered), call duration (below avatar)
- **Controls** (bottom bar):
  - Mute, Speaker, Video toggle, Flip camera (video only), End call (red)
  - Safe area insets: bottom = insets.bottom + 24dp
- **Status indicators**: Network quality, "Connecting...", "Ringing..."

## Design System

### Color Palette
**Primary Colors**:
- WhatsApp Green: `#25D366` (primary actions, outgoing messages)
- Teal: `#075E54` (header backgrounds, primary UI elements)
- Light Green: `#DCF8C6` (outgoing message bubbles)

**Neutral Colors**:
- White: `#FFFFFF` (incoming message bubbles, backgrounds)
- Light Gray: `#F0F0F0` (screen backgrounds)
- Gray: `#8E8E93` (secondary text, placeholders)
- Dark Gray: `#303030` (primary text)
- Black: `#000000` (emphasis text)

**Semantic Colors**:
- Blue: `#34B7F1` (read receipts, links, sender name in groups)
- Red: `#FF3B30` (delete, decline, missed calls)
- Yellow: `#FFC107` (starred messages)

### Typography
**Font Family**: System default (San Francisco on iOS, Roboto on Android)

**Scales**:
- Title (Screen headers): 20pt, bold
- Headline (Contact names): 17pt, semibold
- Body (Message text): 16pt, regular
- Subheadline (Timestamps, status): 14pt, regular
- Caption (Message info): 12pt, regular

### Visual Design
**Icons**: Feather icons from `@expo/vector-icons` for all UI controls (no emojis for UI)

**Message Bubbles**:
- Outgoing: Light green background, rounded corners (16dp), tail on right
- Incoming: White background, rounded corners (16dp), tail on left
- Shadow: None (flat design)
- Padding: 8dp vertical, 12dp horizontal
- Max width: 75% of screen width

**Floating Action Button**:
- Size: 56dp diameter
- Background: WhatsApp Green
- Icon: Message/pencil icon (white)
- Shadow: shadowOffset (0, 2), shadowOpacity 0.10, shadowRadius 4

**Tab Bar**:
- Height: 50dp + safe area bottom
- Active tab: Primary green color
- Inactive tab: Gray
- Icon size: 24dp
- Label: 10pt, under icon

**Touchable Feedback**:
- List items: Light gray background on press (no shadow)
- Buttons: Slight scale transform (0.95) on press
- FAB: Scale + subtle shadow increase on press
- No blur shadows for standard touchables

**Avatars**:
- Sizes: 120dp (call screens), 48dp (chat list), 32dp (chat header), 24dp (message groups)
- Default: Solid color background with initials (white text)
- Border: None for standard display, white border (2dp) for status rings

### Interaction Design
**Gestures**:
- Swipe right on message: Reply to message
- Swipe left/right on chat: Archive actions
- Long-press message: Context menu (Copy, Forward, Delete, Star, Reply, React)
- Pull-down on chat screen: Load older messages
- Tap on media: Full-screen viewer

**Animations**:
- Screen transitions: Slide from right (iOS) / Material shared-element (Android)
- Message send: Fade-in + slide-up
- Typing indicator: Pulsing dots
- Call ringing: Pulsing avatar + vibration pattern
- Status ring: Circular progress fill (green)

**Loading States**:
- Message sending: Gray checkmark (pending)
- Image loading: Blurred thumbnail → Full resolution
- Infinite scroll: Spinner at top of chat list

### Accessibility
- All touchable elements minimum 44pt × 44pt
- Color contrast ratio 4.5:1 for text
- VoiceOver labels for all icons and actions
- Dynamic type support for text scaling
- Reduced motion: Disable parallax and complex animations
- Haptic feedback for important actions (send message, call accept/decline)

### Critical Assets
1. **Default avatar backgrounds**: 10 preset colors for contact initials
2. **Call icons**: Phone, video camera, missed call indicator
3. **Status icons**: Single check, double check, double check blue, clock (pending)
4. **Media placeholders**: Image loading blur, video play overlay, document icon
5. **Emoji keyboard**: System emoji picker (no custom assets)
6. **Voice message waveform**: Dynamic SVG generated from audio levels (no static asset)

**Note**: All assets use vector icons from `@expo/vector-icons` where possible. No custom emoji or decorative illustrations in core UI.