# 📸 Gallery Grid Responsive

[![Vite](https://img.shields.io/badge/Vite-7.2.2-646CFF?logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.18-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

> **Tugas Frontend Node.js - Pemrograman Web**  
> **NIM:** 21060123140160  
> **Nama:** Banar Pambudi

## 🎯 Deskripsi

Gallery foto responsif dengan efek hover interaktif yang dibangun menggunakan **Vite**, **Tailwind CSS**, dan **ES Modules**. Project ini menampilkan minimal 12 foto dengan grid yang responsif (1/2/3 kolom) dan efek hover yang menarik.

## ✨ Fitur Utama

### 1️⃣ Grid Responsif
- **Mobile (< 640px)**: 1 kolom
- **Tablet (640px - 1024px)**: 2 kolom
- **Desktop (> 1024px)**: 3 kolom

### 2️⃣ Hover Effects (Pure Tailwind CSS)
- ✅ **Brightness Effect** - `hover:brightness-110`
- ✅ **Scale Effect** - `hover:scale-105`
- ✅ **Shadow Effect** - `hover:shadow-2xl` dengan warna purple

### 3️⃣ Fitur Tambahan
- 🎨 Gradient background (gray-purple)
- 🖼️ Overlay informasi saat hover
- ⚡ Smooth transitions
- 📱 Fully responsive design
- 🔄 Lazy loading images
- 📦 12 foto berkualitas tinggi

## 🛠️ Tech Stack

- **Vite** - Build tool & dev server
- **Tailwind CSS** - Utility-first CSS framework
- **ES Modules** - Modern JavaScript modules
- **PostCSS** - CSS processing
- **Autoprefixer** - Auto vendor prefixes

## 📁 Struktur Project

```
Tugas 3/
├── index.html              # Entry point HTML
├── package.json            # Dependencies & scripts
├── tailwind.config.js      # Tailwind configuration
├── postcss.config.js       # PostCSS configuration
├── src/
│   ├── main.js            # Main JavaScript entry
│   ├── style.css          # Tailwind imports
│   ├── components/
│   │   └── Gallery.js     # Gallery component logic
│   ├── data/
│   │   └── galleryData.js # Gallery data (12 items)
│   └── assets/
│       └── images/        # Image assets folder
└── README.md              # Dokumentasi
```

## 🚀 Cara Menjalankan Project

### 1️⃣ Install Dependencies

```bash
npm install
```

Dependencies yang akan terinstall:
- `vite` - Dev server & build tool
- `tailwindcss` - CSS framework
- `postcss` - CSS processor
- `autoprefixer` - Auto vendor prefixes

### 2️⃣ Jalankan Development Server

```bash
npm run dev
```

Output akan menampilkan:
```
  VITE v7.2.2  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### 3️⃣ Buka di Browser

Akses `http://localhost:5173/` di browser Anda.

### 4️⃣ Build untuk Production (Opsional)

```bash
npm run build
```

Hasil build akan tersimpan di folder `dist/`.

## 📸 Screenshot

### Desktop View (3 Kolom)
![Desktop View](screenshots/desktop.png)

### Tablet View (2 Kolom)
![Tablet View](screenshots/tablet.png)

### Mobile View (1 Kolom)
![Mobile View](screenshots/mobile.png)

### Terminal Output
![Terminal](screenshots/terminal.png)

## 💻 Kode Penting

### Hover Effects dengan Tailwind CSS

```html
<div class="
  hover:brightness-110    <!-- Brightness effect -->
  hover:scale-105         <!-- Scale effect -->
  hover:shadow-2xl        <!-- Shadow effect -->
  hover:shadow-purple-500/50
  transition-all
  duration-300
">
  <!-- Gallery Item -->
</div>
```

### Grid Responsif

```html
<div class="
  grid
  grid-cols-1           <!-- 1 kolom di mobile -->
  sm:grid-cols-2        <!-- 2 kolom di tablet -->
  lg:grid-cols-3        <!-- 3 kolom di desktop -->
  gap-6
">
  <!-- Gallery Items -->
</div>
```

### ES Module Import/Export

```javascript
// Export dari galleryData.js
export const galleryData = [ /* data */ ];

// Import di main.js
import { galleryData } from './data/galleryData.js';
import { renderGallery } from './components/Gallery.js';
```

## 🎨 Tailwind Classes yang Digunakan

| Class | Fungsi |
|-------|--------|
| `hover:brightness-110` | Meningkatkan brightness 110% saat hover |
| `hover:scale-105` | Scale up 105% saat hover |
| `hover:shadow-2xl` | Shadow besar saat hover |
| `transition-all` | Smooth transition semua properti |
| `duration-300` | Durasi animasi 300ms |
| `grid-cols-{n}` | Jumlah kolom grid |
| `sm:`, `lg:` | Responsive breakpoints |

## 🔧 Kustomisasi

### Mengubah Jumlah Kolom

Edit `index.html`:
```html
<!-- 4 kolom di desktop -->
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
```

### Menambah Foto

Edit `src/data/galleryData.js`:
```javascript
export const galleryData = [
  // ...existing data
  {
    id: 13,
    title: "New Photo",
    description: "Description here",
    imageUrl: "https://example.com/photo.jpg",
    category: "Category"
  }
];
```

### Mengubah Warna Theme

Edit `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      'custom-purple': '#8B5CF6',
      // add more colors
    }
  }
}
```

## 🐛 Troubleshooting

### Port 5173 sudah digunakan?

```bash
# Gunakan port lain
npm run dev -- --port 3000
```

### Tailwind tidak ter-apply?

1. Pastikan `tailwind.config.js` dan `postcss.config.js` ada
2. Restart dev server: `Ctrl + C` lalu `npm run dev`
3. Hard refresh browser: `Ctrl + Shift + R`

### Images tidak muncul?

- Cek koneksi internet (menggunakan Unsplash CDN)
- Cek Console browser untuk error
- Pastikan URL di `galleryData.js` valid

## 📊 Performa

- ✅ Lazy loading images
- ✅ Optimized Tailwind (production build)
- ✅ Fast dev server dengan Vite HMR
- ✅ Minified CSS & JS di production

## 📚 Referensi

- [Vite Documentation](https://vitejs.dev/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [ES Modules Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)
- [CSS Grid Guide](https://css-tricks.com/snippets/css/complete-guide-grid/)

## 👨‍💻 Author

**Banar Pambudi**  
NIM: 21060123140160

- GitHub: [@bnrpmbd](https://github.com/bnrpmbd)
- Email: banarpambudi.ti@gmail.com
- LinkedIn: [banarpambudi](https://www.linkedin.com/in/banarpambudi/)

## 📝 License

MIT License - Dibuat untuk keperluan tugas Pemrograman Web

---

<p align="center">
  Made with ❤️ using Vite + Tailwind CSS
</p>

<p align="center">
  ⭐ Star jika bermanfaat!
</p>
