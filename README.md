# Nook Widget

A Locket-style photo-sharing app built with **React Native (Expo) + Expo Router**, recreating the Nook mockups: onboarding, auth (register/login/OTP/password reset), a home feed with a large "hero" friend photo and shutter-style capture button, a chat list + thread view, a comment bottom sheet, and profile/edit-profile screens.

All backend calls (auth, Firestore-style reads/writes, Cloudinary uploads) are **mocked** in `src/data/mockApi.ts` against seed data in `src/data/seed.ts`, so the app runs fully offline with realistic loading states and no real backend required. The mock layer is shaped to match what the real SDKs return, so swapping in real Firebase/Cloudinary later shouldn't require touching any screen.

## Getting started

This project was hand-authored in an offline sandbox without npm registry access, so dependencies have **not** been installed yet. To run it:

```bash
cd nook-widget
npm install
npx expo start
```

Then press `i` for iOS simulator, `a` for Android emulator, or scan the QR code with Expo Go on a physical device.

### Demo login

The app auto-restores a signed-in demo session (`Hoang Thanh`, the admin account from the mockups) on first launch, so you'll land straight in the feed. To see the auth flow from scratch:

1. From Home, open the overflow menu (top-left) → Settings → **Đăng xuất** (sign out)
2. You'll land on Welcome. Tap **Bắt đầu** to register, or **Đăng nhập** to log in
3. For login, username `hoangthanh` with any password ≥4 characters signs in as the seeded admin
4. Register flow: any username (≥3 chars) + valid email + password (≥6 chars) → OTP screen accepts **any 6-digit code**

## Project structure

```
app/                      Expo Router file-based routes
  _layout.tsx              Root: font loading, providers, Stack config
  index.tsx                Auth-gated redirect (Welcome vs Home)
  (auth)/                  Onboarding + auth stack
    welcome.tsx
    register.tsx            Step 1/2
    verify-email.tsx         Step 2/2 (OTP)
    login.tsx
    forgot-password.tsx
    reset-otp.tsx
    new-password.tsx         (not in original mockups; closes the reset loop)
  (tabs)/                  Bottom-tab area with custom pill nav
    _layout.tsx
    home.tsx                Hero photo, friend strip, capture button
    chat.tsx                Thread list
  chat/[id].tsx            Chat thread detail
  post/[id].tsx            Full photo + like/comment/share
  profile/[id].tsx         Own profile or another user's, by id
  edit-profile.tsx         Modal edit form
  settings.tsx             Account/appearance/legal

src/
  components/              Shared UI: Button, TextField, Avatar, PhotoTile,
                            OtpInput, CommentSheet, ScreenHeader, Logo, icons
  constants/theme.ts       Design tokens: palette, type scale, spacing, radii
  context/AuthContext.tsx  Session state, wraps mockApi auth calls
  data/
    seed.ts                 Mock users/posts/comments/chat, named to match
                             the reference screens (Thazh, Sếp Tổng, Đức Nam,
                             Hoang Thanh)
    mockApi.ts               Mock Auth + Firestore + Cloudinary; every
                             function is async with artificial latency
  types/index.ts           Domain types shaped like real Firebase/
                            Cloudinary payloads
```

## Design tokens

Colors, fonts, spacing, and radii live in one file: `src/constants/theme.ts`. The palette was extracted directly from the reference screens — sage/moss greens on a warm parchment background — plus a bold serif (Fraunces, via `@expo-google-fonts/fraunces`) for headlines and a rounded sans (Nunito) for everything else. Change a value there and it propagates to every screen.

## Swapping mocks for real services

Everything in `src/data/mockApi.ts` is written to mirror what real Firebase Auth / Firestore / Cloudinary calls return — same function signatures, same `{ ok, data, error }` result shape. To go live:

1. Replace the body of each function in `mockApi.ts` with real `firebase/auth`, `firebase/firestore`, and a Cloudinary upload request
2. Keep the exported function names and return shapes the same
3. No screen or component should need to change

## Known gaps / next steps

- **Assets**: `assets/images/*` are solid-color placeholders generated so `app.json` resolves cleanly. Swap in real app icon, splash, and the Nook logo mark before shipping.
- **Fonts**: Fraunces was chosen as a close match to the reference's bold serif headlines; if you have the original brand font files, drop them in via `expo-font`'s `useFonts` instead of the Google Fonts package.
- **`new-password.tsx`** isn't in the original mockup set — it was added to give the "Đặt lại mật khẩu" OTP screen somewhere to go after a successful code, and follows the same visual language as the rest of the auth flow.
- **Push notifications** (Firebase Cloud Messaging, mentioned as part of the intended stack) aren't wired up — the mock layer doesn't have anything to push notifications about yet.
- No automated tests. Given the mock layer's `{ ok, error }` shape, it's set up well for unit-testing validation logic (e.g. `registerUser`'s email/password checks) if that's useful next.
