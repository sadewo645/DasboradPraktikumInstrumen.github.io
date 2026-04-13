# Dashboard Monitoring Kelembaban Tanah (Next.js 14)

Dashboard monitoring kelembaban tanah untuk data ESP32 dengan tampilan modern, santai, dan siap presentasi demo IoT kampus maupun prototype profesional.

## Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Recharts
- lucide-react

## Fitur Utama

- Hero section modern dengan ilustrasi SVG bertema tanaman, tanah, sensor, dan tetesan air
- KPI cards (kelembaban, ADC, status, update terakhir)
- Chart kelembaban vs waktu + chart ADC vs waktu (20 data terakhir)
- Badge status visual (KERING, LEMBAB, BASAH)
- Tabel histori data modern (20 data terbaru)
- Auto refresh tiap 30 detik
- Loading skeleton, error fallback, empty state
- Last sync indicator
- Toggle dark mode (opsional)
- Insight mini berdasarkan kelembaban terakhir

## Struktur Folder

```bash
.
├── app
│   ├── api
│   │   └── mock-sensor
│   │       └── route.ts
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components
│   ├── ChartsSection.tsx
│   ├── DataTable.tsx
│   ├── ErrorState.tsx
│   ├── HeroSection.tsx
│   ├── KpiCards.tsx
│   ├── LoadingState.tsx
│   ├── MoistureHeroGraphic.tsx
│   └── StatusBadge.tsx
├── lib
│   ├── format.ts
│   └── mockData.ts
├── types
│   └── sensor.ts
├── .env.example
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Buat file `.env` dari `.env.example` lalu isi URL endpoint Google Apps Script/Sheets:

```bash
cp .env.example .env
```

Contoh:

```env
NEXT_PUBLIC_SHEET_API_URL=https://script.google.com/macros/s/your-script-id/exec
```

> Jika endpoint belum siap, aplikasi otomatis fallback ke mock API lokal: `/api/mock-sensor`.

3. Jalankan development server:

```bash
npm run dev
```

4. Buka:

```bash
http://localhost:3000
```

## Format Data JSON

```json
[
  {
    "waktu": "2026-04-13 10:00:00",
    "adc": 2150,
    "kelembaban": 48,
    "status": "LEMBAB"
  }
]
```

## Catatan

- Tidak menggunakan database tambahan.
- Data diambil langsung dari endpoint API publik.
- Desain dibuat responsif untuk desktop, tablet, dan mobile.
