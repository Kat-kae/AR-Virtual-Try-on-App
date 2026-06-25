# Armoire – Virtual Try‑On (Expo + React Native)

Armoire is a mobile app that lets users discover garments and virtually try them on. It features a chat assistant for garment recommendations, a personal wardrobe where users can save their own clothing from online shops, and a guided flow for live capture and try‑on mockups.

This project is built with Expo Router, Firebase (Firestore + Storage), and Google Gemini.

## Features

- **Dynamic Categories & Products (Firebase)**
  - `categories` and `products` collections with real‑time subscriptions
  - Screens: `app/products/category.tsx`, `app/products/[category].tsx`

- **Personal Wardrobe**
  - Save personal items with photo, AI‑generated name, optional link
  - Real‑time updates and secure deletion with Storage cleanup
  - Screen: `app/products/personal.tsx`
  - Firebase helpers: `lib/firebase-products.ts`

- **Chat Assistant**
  - Image attachment and preview
  - Mock recommendations that deep link to product screens
  - Restored base64 image utility for Gemini
  - Files: `lib/gemini.ts`, `app/chat.tsx`

- **Virtual Try‑On Flow (VTO)**
  - Landing, model selection, and live capture screens
  - Files: `app/vto/landing.tsx`, `app/vto/model-selection.tsx`, `app/vto/live-capture.tsx`

- **Great UX Details**
  - Auto‑scroll chat, loading states, disabled/enabled send button
  - Empty state visuals fixed across lists
  - Haptics and custom icons in `components/`

## Tech Stack

- React Native 0.81 (Expo SDK 54)
- Expo Router 6
- Firebase (Firestore, Storage, Auth)
- Google Gemini (image understanding + naming)

## Project Structure

```
app/
  auth/                 # Sign‑in/up screens
  products/             # Categories, category detail, personal wardrobe
  vto/                  # Virtual try‑on flow
components/             # UI components
constants/              # Theme and colors
context/                # React contexts (e.g., selected image)
hooks/                  # Theming and platform hooks
lib/                    # Firebase and Gemini integrations
assets/                 # Images, fonts
scripts/                # Project utilities
```

## Prerequisites

- Node.js 18+
- Expo CLI: `npm i -g expo`
- Android Studio (Android emulator) or Xcode (iOS simulator)
- Java 17 if building Android locally

## Setup

1) Install dependencies

```bash
npm install
```

2) Configure environment (Firebase & Gemini)

Set the following environment variables (the code reads `process.env.EXPO_PUBLIC_*`):

- `EXPO_PUBLIC_FIREBASE_API_KEY`
- `EXPO_PUBLIC_FIREBASE_APP_ID`
- `EXPO_PUBLIC_FIREBASE_PROJECT_ID`
- `EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `EXPO_PUBLIC_GEMINI_API_KEY`

Local development (example):

```bash
export EXPO_PUBLIC_FIREBASE_API_KEY=...
export EXPO_PUBLIC_FIREBASE_APP_ID=...
export EXPO_PUBLIC_FIREBASE_PROJECT_ID=...
export EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=...
export EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=...
export EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
export EXPO_PUBLIC_GEMINI_API_KEY=...
```

EAS (recommended): set these as Environment Variables in the EAS Dashboard or via CLI secrets:

```bash
eas secret:create --scope project --name EXPO_PUBLIC_FIREBASE_API_KEY --value "..."
eas secret:create --scope project --name EXPO_PUBLIC_FIREBASE_APP_ID --value "..."
eas secret:create --scope project --name EXPO_PUBLIC_FIREBASE_PROJECT_ID --value "..."
eas secret:create --scope project --name EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN --value "..."
eas secret:create --scope project --name EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET --value "..."
eas secret:create --scope project --name EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID --value "..."
eas secret:create --scope project --name EXPO_PUBLIC_GEMINI_API_KEY --value "..."
```

Note: `EXPO_PUBLIC_*` variables are embedded in the client. Firebase web config is fine to expose; for paid AI keys consider routing through a backend.

3) Start the Metro bundler

```bash
npx expo start
```

You can open the app in:

- Android emulator
- iOS simulator
- A development build (recommended) – see below

## Development Build (recommended)

This project uses native modules like `expo-camera` and `expo-image-picker`, so a development build provides the best experience. If you see
“No development build (...) is installed” you need to build and install one:

```bash
# Android
npx eas build --profile development --platform android

# iOS
npx eas build --profile development --platform ios
```

Install the resulting app on your device/emulator, then run `npx expo start` and choose “Open in development build”.

## Running

Common scripts from `package.json`:

```bash
npm run start    # Start Metro bundler
npm run android  # Start and open Android emulator
npm run ios      # Start and open iOS simulator
npm run web      # Start web
npm run lint     # Lint the project
```

## Firebase Data Model

- `categories`: id, name, slug, imageUrl, order, isActive
- `products`: id, name, description, categoryId, categorySlug, imageUrl, order, isActive
- `userProducts` (Personal): id, name, imageUrl, productUrl?, userId, createdAt, order, storagePath?

Helpers in `lib/firebase-products.ts`:

- `getUserProducts()`
- `subscribeToUserProducts()`
- `addUserProduct()` – uploads personal images to Firebase Storage and saves the download URL
- `deleteUserProduct()` – deletes the Firestore doc and associated Storage object

## Gemini Integration

- `lib/gemini.ts` provides base64 conversion utilities and `generateClothingName()` to name personal items.
- `app/chat.tsx` uses Gemini to analyze images and provide recommendations.

Set your Gemini API key in `app.json -> expo.extra.geminiApiKey` or via EAS Secrets for production.

## Building a Production APK (Android)

You can use EAS for cloud builds, or build locally for faster iteration.

### Local Android APK (release)

```bash
# 1) Generate native projects
npx expo prebuild

# 2) Build release APK
./android/gradlew -p android app:assembleRelease

# 3) Find APK at:
android/app/build/outputs/apk/release/app-release.apk
```

### EAS Production Build

```bash
npx eas build --platform android
npx eas build --platform ios
```

## Troubleshooting

- “No development build is installed”
  - Build and install a dev build (`eas build --profile development`) then open from `expo start`.

- Empty states not visible in lists
  - We fixed this by adding `minHeight` to list containers and removing `flex: 1` from empty states in product/category screens.

- Personal image uploads not appearing
  - Ensure Firebase Storage rules and configuration are correct. Verify `storagePath` and download URL are set in the Firestore document.

## Useful Paths

- Firebase init: `lib/firebase.ts`
- Firebase product helpers: `lib/firebase-products.ts`
- Gemini integration: `lib/gemini.ts`
- Categories grid: `app/products/category.tsx`
- Category detail: `app/products/[category].tsx`
- Personal wardrobe: `app/products/personal.tsx`
- Chat assistant: `app/chat.tsx`
- VTO: `app/vto/*`

## License

This project is for educational and portfolio purposes. Update with your preferred license.
