# Game-in-the-Park
# 🌳 Game in the Park

A real-time, location-based Progressive Web App (PWA) and React Native application for discovering and hosting spontaneous outdoor games, pickup sports, and community gatherings in public parks.

---

## 🚀 Key Features

* **Real-time Map & Supercluster Aggregation:** Visualizes active pins across public park hubs in SF, San Mateo, and Santa Clara counties.
* **Deterministic Spatial Jitter:** Applies a Phyllotaxis Golden Spiral offsetting algorithm to pins sharing identical park coordinates, eliminating marker stacking.
* **Auto-Purging TTLs:** Pins automatically expire after 2 hours via a background `pg_cron` worker in Supabase.
* **Cross-Platform:** Runs as a PWA on mobile/desktop browsers and builds natively for iOS and Android using Expo.
* **Privacy First:** Bounded to designated public park hubs—no residential tracking or persistent location history.

---

## 🛠️ Tech Stack

* **Frontend:** React Native Web, Expo, TypeScript, `react-native-maps`, Supercluster
* **Backend:** Supabase (PostgreSQL, Realtime Subscriptions, Row-Level Security, `pg_cron`)
* **Styling & Layout:** Responsive Flexbox / CSS for PWA + Native
* **CI/CD:** GitHub Actions + Vercel / Firebase Hosting

---

## 📁 Repository Structure

```text
├── .github/
│   └── workflows/
│       ├── ci.yml               # Automated test & typecheck pipeline
│       └── deploy.yml           # Automated web build & deploy pipeline
├── assets/
│   └── legal/
│       ├── privacy-policy.md     # Verbatim Markdown Privacy Policy
│       └── terms-of-service.md  # Verbatim Markdown Terms of Service
├── scripts/
│   └── seedMockData.ts          # Database seed script (41 hubs, 58 pins)
├── src/
│   ├── components/
│   │   ├── ClusteredParkMap.tsx # Supercluster map engine
│   │   ├── MultiActivityBottomSheet.tsx # Animated activity drawer
│   │   └── Footer.tsx           # Responsive landing footer
│   ├── hooks/
│   │   └── useActiveMapPins.ts  # Supabase Realtime synchronization hook
│   ├── pages/
│   │   ├── LandingPagePreview.tsx # Desktop split-view landing page
│   │   ├── AboutUs.tsx          # About page component
│   │   ├── ContactUs.tsx        # Contact form component
│   │   └── PrivacyPolicyScreen.tsx # Markdown renderer component
│   ├── services/
│   │   ├── mapPinService.ts     # Data transformation & query service
│   │   └── analyticsService.ts  # Telemetry & event tracking
│   └── utils/
│       └── spatialJitter.ts     # FNV-1a + Golden Spiral jitter engine
├── supabase/
│   ├── purge_expired_pins.sql   # Auto-purge routine & pg_cron schedule
│   └── metrics.sql              # Analytics views & event tracking table
├── App.tsx                      # Application root router
├── metro.config.js              # Metro bundler config (.md loader)
└── package.json
