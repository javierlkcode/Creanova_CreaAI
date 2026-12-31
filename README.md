# CreaNova — CreaAI Prototype

**CreaNova** adalah startup teknologi kreatif yang berfokus pada AI untuk UMKM.  
**CreaAI** adalah platform AI Agent Orchestration sebagai produk utamanya.

---

## 🚀 Cara Menjalankan

Tidak diperlukan build process atau instalasi. Cukup:

1. **Buka folder `CreaNova`** di file explorer.
2. **Double-click `index.html`** untuk membuka website publik di browser.
3. Klik **"Explore CreaAI"** atau **"Mulai Gunakan CreaAI"** untuk masuk ke dashboard.

> **Catatan**: Tailwind CSS diload via CDN, sehingga membutuhkan koneksi internet untuk tampilan penuh.

---

## 📁 Struktur File

```
CreaNova/
├── index.html              → Website publik CreaNova
├── style.css               → Global styles & CSS variables
├── script.js               → Shared utilities, mock data, AI simulation
│
├── dashboard.html          → Main dashboard CreaAI
├── agent-workspace.html    → AI Orchestrator workspace (chat)
│
├── business-understanding.html  → Business Understanding Agent
├── marketing-strategy.html      → Marketing Strategy Agent
├── content-creation.html        → Content Creation Agent
├── content-planning.html        → Content Planning Agent (calendar)
├── sales-agent.html             → Sales Assistant Agent
├── business-analyst.html        → Business Analyst Agent
│
├── business-profile.html   → Business Profile (Javier Garden)
├── credit-usage.html       → Credit & Usage + Pricing Plans
├── academy.html            → CreaNova Academy (Free Class + Bootcamp)
│
└── assets/
    └── logo.svg            → Logo CreaNova (SVG)
```

---

## 🎯 Skenario Demo

### Demo Lengkap (Javier Garden — Anthurium Jemanii)

1. Buka **`index.html`** → Lihat website publik CreaNova
2. Klik **"Mulai Gunakan CreaAI"** → Masuk ke dashboard
3. Di dashboard, klik **"🌿 Lihat Profil Bisnis"** → Business Profile Javier Garden
4. Kembali ke dashboard → Klik **"Business Understanding"** agent
   - Klik **"Isi dengan Data Javier Garden"**
   - Klik **"Analisis Bisnis Saya"**
5. Klik **"Marketing Strategy Agent"**
   - Klik **"Isi Data Demo: Anthurium Jemanii"**
   - Klik **"Generate Marketing Strategy"**
6. Klik **"Content Creation Agent"**
   - Pilih tipe: "Caption Instagram"
   - Pilih produk: Anthurium Jemanii
   - Klik **"Generate Konten"**
   - Klik **"Ke Planner"** → Tambah ke kalender
7. Lihat **Content Planning** → Lihat jadwal konten di kalender
8. Coba **AI Agent Workspace** → Ketik instruksi natural language

### Demo Kredit
- Buka **`credit-usage.html`**
- Klik **"Top Up +500 Credits"** (simulasi)
- Lihat transaction history

### Demo Academy
- Buka **`academy.html`**
- Isi form dan klik **"Daftar Gratis Sekarang"**
- Lihat progress belajar

---

## ⚙️ Teknologi

- **HTML5** — Semantic markup
- **Tailwind CSS** (via CDN) — Utility-first styling
- **CSS3** — Custom variables, animations, component styles
- **Vanilla JavaScript** — No frameworks, modular functions
- **localStorage** — Persisting demo data (credits, content, calendar)

---

## ⚠️ Disclaimer Prototype

- Semua AI responses adalah **mock data / simulasi**
- Tidak ada koneksi ke AI API eksternal
- Tidak ada transaksi atau pembayaran nyata
- Status "Published" pada konten hanya simulasi
- Harga kredit dan paket adalah **contoh ilustratif, belum harga resmi**
- Data bisnis Javier Garden adalah **studi kasus demo, bukan data aktual**
- Sertifikat Academy adalah dari CreaNova, bukan sertifikasi nasional terakreditasi

---

## 🎨 Design System

| Elemen | Nilai |
|--------|-------|
| Primary | Deep Purple `#3d2b8a` |
| Accent | Violet `#7c5cd8` |
| Background | White `#ffffff` / Soft Lavender `#f8f5ff` |
| Text | Navy `#0f172a` / Charcoal `#1e293b` |
| Radius | Card: 16px, Modal: 24px, Button: 12px |
| Font | `-apple-system, "Segoe UI", system-ui` |

---

## 📌 Catatan Pengembangan

- Untuk mengintegrasikan AI nyata: ganti fungsi `AI_RESPONSES.*` di `script.js` dengan API calls
- Untuk backend: ganti localStorage dengan REST API calls
- Untuk auto-posting: diperlukan integrasi dengan Social Media API

---

*CreaNova Prototype v1.0 — Untuk keperluan demonstrasi dan pengembangan produk.*
