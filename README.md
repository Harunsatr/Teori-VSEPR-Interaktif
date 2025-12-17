# VSEPR Learning Module

Modul pembelajaran interaktif untuk memahami bentuk-bentuk molekul dan teori VSEPR (Valence Shell Electron Pair Repulsion).

## Fitur

- 🔬 Visualisasi 3D molekul interaktif menggunakan Three.js
- 📚 12 bentuk geometri molekul yang berbeda
- 🎮 Kontrol interaktif untuk mempelajari teori VSEPR
- 💡 Fakta menarik yang berganti otomatis
- 📱 Responsif untuk berbagai ukuran layar

## Cara Menjalankan Secara Lokal

### Prasyarat

- Node.js versi 18 atau lebih baru
- npm atau yarn

### Langkah-langkah

1. Install dependencies:
   ```bash
   npm install
   ```

2. Jalankan development server:
   ```bash
   npm run dev
   ```

3. Buka browser dan akses `http://localhost:5173`

## Deploy ke Netlify

### Cara 1: Deploy via Git (Recommended)

1. Push kode ke repository GitHub/GitLab/Bitbucket
2. Login ke [Netlify](https://app.netlify.com)
3. Klik "Add new site" → "Import an existing project"
4. Pilih repository kamu
5. Netlify akan otomatis mendeteksi konfigurasi dari `netlify.toml`
6. Klik "Deploy site"

### Cara 2: Deploy Manual (Drag & Drop)

1. Build project terlebih dahulu:
   ```bash
   npm install
   npm run build
   ```

2. Buka [Netlify Drop](https://app.netlify.com/drop)
3. Drag folder `dist` ke halaman Netlify Drop
4. Tunggu proses upload selesai
5. Website kamu sudah live!

### Cara 3: Deploy via Netlify CLI

1. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```

2. Login ke Netlify:
   ```bash
   netlify login
   ```

3. Build dan deploy:
   ```bash
   npm run build
   netlify deploy --prod --dir=dist
   ```

## Struktur Folder

```
baru/
├── public/
│   └── vite.svg
├── src/
│   ├── App.tsx          # Komponen utama aplikasi
│   ├── main.tsx         # Entry point
│   ├── index.css        # Styling global
│   └── vite-env.d.ts    # TypeScript declarations
├── index.html           # HTML template
├── package.json         # Dependencies
├── netlify.toml         # Konfigurasi Netlify
├── tailwind.config.js   # Konfigurasi Tailwind CSS
├── postcss.config.js    # Konfigurasi PostCSS
├── tsconfig.json        # Konfigurasi TypeScript
└── vite.config.ts       # Konfigurasi Vite
```

## Teknologi yang Digunakan

- ⚛️ React 18
- 🎨 Tailwind CSS
- 🌐 Three.js (visualisasi 3D)
- ⚡ Vite (build tool)
- 📝 TypeScript
- 🎯 Lucide React (icons)

## Lisensi

MIT
