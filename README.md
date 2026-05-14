# AgriSense WSN Dashboard 🌿📊

A single-page interactive dashboard for a **Smart Agriculture Wireless Sensor Network (WSN)** with a Cluster-Tree topology. Designed for precision farming monitoring, deployed on Vercel, and built with modern web technologies.

---

## 📸 Cuplikan Antarmuka (Screenshots)

### 1. Header, Tampilan Utama & Summary Cards
![Header & Summary Cards](./public/screenshots/dashboard_full.png)

### 2. Status Lahan & Tren Telemetri 24 Jam
![Status Lahan & Tren Telemetri](./public/screenshots/dashboard_middle.png)

### 3. Tabel Detail Sensor Node & Indikator Baterai
![Tabel Detail Node](./public/screenshots/dashboard_bottom.png)

---

## 👥 Tim Pengembang (Authors)

| Nama | NIM |
| :--- | :--- |
| **Rayya Rabbani** | `123140018` |
| **Choirunnisa Syawaldina** | `123140136` |

---

## 🚀 Fitur Utama (Key Features)

1. **Splash Loading Animation Premium**: Animasi logo daun interaktif dengan indikator sirkuler, partikel melayang, dan pesan status sinkronisasi.
2. **Top Header & Live Clock**: Indikator **"Sistem Online"** berdenyut (ping animation) dan waktu sistem waktu nyata (real-time).
3. **Summary Cards**:
   - Rata-rata Kelembaban Tanah 💧
   - Rata-rata Suhu Lahan 🌡️
   - Rasio Node Aktif / Terhubung 📡
   - Peringatan Irigasi Kritis & Perhatian ⚠️
4. **Field Status View (Grid Lahan)**: Representasi spasial distribusi 6 node sensor di berbagai blok (Jagung, Padi, Kedelai, Cabai, Tomat, Sayuran) dengan border warna sesuai status (Optimal, Perlu Irigasi, Kritis).
5. **Tren Telemetri 24 Jam**: Grafik area halus (Recharts) dengan gradien warna ganda membandingkan Kelembaban vs Suhu.
6. **Tabel Detail Node**: Tabel bersih dengan visualisasi *progress bar* persentase baterai dinamis.

---

## 🛠️ Teknologi (Tech Stack)

- **Frontend Framework**: React + TypeScript (Vite)
- **Styling**: Tailwind CSS v4
- **Visualisasi Data**: Recharts
- **Ikonografi**: Lucide React
- **Tipografi**: Inter (Google Fonts)

---

## 💻 Cara Menjalankan Secara Lokal (Local Development)

### 1. Instalasi Dependensi
Pastikan Anda telah menginstal Node.js, kemudian jalankan:
```bash
npm install
```

### 2. Menjalankan Server Pengembangan (Dev Server)
```bash
npm run dev
```
Aplikasi akan dapat diakses melalui browser di alamat: `http://localhost:5173/`

### 3. Membangun untuk Produksi (Build for Production)
```bash
npm run build
```

---

## 📄 Lisensi (License)
Hak Cipta © 2026. AgriSense WSN Dashboard.
