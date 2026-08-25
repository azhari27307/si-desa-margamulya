# Design System: SI-DESA MARGAMULYA

Dokumen ini adalah panduan gaya (Style Guide) dan Sistem Desain (Design System) yang akan digunakan di seluruh halaman website Sistem Informasi Desa Margamulya. Dengan mematuhi standar ini, kita menjamin konsistensi visual, aksesibilitas, dan kesan profesional yang rapi.

## 1. Warna (Color Palette)
Warna menggunakan kombinasi yang menggambarkan alam, kedamaian, dan profesionalisme instansi pemerintahan.

- **Primary:** `#2E7D32` (Hijau Tua) - *Digunakan untuk tombol utama, teks sorotan, navbar.*
- **Secondary:** `#66BB6A` (Hijau Muda) - *Digunakan untuk gradien, aksen visual sekunder.*
- **Accent:** `#FFC107` (Kuning/Emas) - *Digunakan untuk lencana peringatan, ikon bintang, tombol aksi sekunder khusus.*
- **Background:** `#F8FAFC` (Slate 50) - *Warna latar belakang utama website agar tidak terlalu menyilaukan mata (bukan putih murni).*
- **Card/Surface:** `#FFFFFF` (Putih) - *Warna latar untuk Card dan Navbar.*
- **Text Primary:** `#1E293B` (Slate 800) - *Untuk Heading dan judul.*
- **Text Secondary:** `#64748B` (Slate 500) - *Untuk teks paragraf dan deskripsi.*

## 2. Font (Tipografi)
Sistem ini menggunakan satu jenis font untuk tampilan yang bersih dan modern.
- **Font Utama:** `Poppins` (Google Fonts)
- **Fallback:** `sans-serif`

## 3. Ukuran Heading (Heading Sizes)
Menggunakan kelas Tailwind CSS untuk mendukung responsivitas otomatis (ukurannya membesar di layar lebar).

- **H1 (Hero Title):** `text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-800 leading-tight`
- **H2 (Section Title):** `text-3xl md:text-4xl font-bold text-slate-800`
- **H3 (Card/Article Title):** `text-2xl md:text-3xl font-bold text-slate-800`
- **H4 (Sub-title):** `text-xl md:text-2xl font-semibold text-slate-700`

## 4. Ukuran Paragraf (Paragraph Sizes)
- **Normal/Body Text:** `text-base text-slate-600 leading-relaxed`
- **Large/Lead Text (Sub-hero):** `text-lg md:text-xl text-slate-600 leading-relaxed`
- **Small/Caption:** `text-sm text-slate-500`

## 5. Komponen: Button (Tombol)
- **Primary Button (Aksi Utama):** 
  `bg-primary text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-green-800 transition-all shadow-lg shadow-primary/30 transform hover:-translate-y-0.5`
- **Outline Button (Aksi Sekunder):** 
  `bg-white text-slate-700 border-2 border-slate-200 px-6 py-2.5 rounded-xl font-semibold hover:border-primary hover:text-primary transition-all`
- **Text Button (Link Bebas):**
  `text-primary font-medium hover:text-green-800 transition-colors`

## 6. Komponen: Card
- **Standard Card (Pasif):** 
  `bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-6 border border-slate-100`
- **Interactive Card (Dapat di-klik/Hover):** 
  `bg-white rounded-2xl p-6 border border-slate-100 shadow-md hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 hover:-translate-y-1 cursor-pointer`

## 7. Komponen: Icon
- **Jenis Ikon:** SVG berbasis garis (line art) seperti *Heroicons* atau SVG khusus pemerintahan (bebas royalti).
- **Ukuran Standar (Inline):** `w-6 h-6`
- **Wadah Ikon (Icon Wrapper) pada Card Layanan:** 
  `h-12 w-12 rounded-xl bg-green-50 text-primary flex items-center justify-center`

## 8. Shadow (Bayangan)
Bayangan dibuat lembut dengan rona sedikit biru/slate (tidak hitam pekat) untuk efek modern *glassy/soft*.
- **Card Shadow:** `shadow-xl shadow-slate-200/50`
- **Primary Button Shadow:** `shadow-lg shadow-primary/30`
- **Navbar/Sticky Header:** `shadow-md`

## 9. Border Radius (Kelengkungan Sudut)
Desain ini berfokus pada kelengkungan membulat (rounded) yang memberikan kesan bersahabat dan modern.
- **Radius Tombol/Input (Kecil):** `rounded-xl` (12px)
- **Radius Card/Modal (Menengah):** `rounded-2xl` (16px)
- **Radius Hero/Gambar Besar (Besar):** `rounded-[2rem]` (32px) atau `rounded-[3rem]` (48px)

## 10. Jarak Antar Section (Section Spacing & Layout)
- **Spasi Vertikal antar Section (Y-Padding):** `py-20 lg:py-32`
- **Jarak dalam Grid/Flex (Gap):** `gap-6` atau `gap-8` (24px - 32px)
- **Wadah Utama (Container Max-Width):** 
  `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8` (Memusatkan konten di tengah layar)

## 11. Responsive Breakpoint
Standar Breakpoint Tailwind CSS akan dipertahankan untuk menjamin sistem "Mobile First":
- **Default (< 640px):** Untuk tampilan HP biasa.
- **sm (>= 640px):** Layar HP lanskap / tablet kecil.
- **md (>= 768px):** Layar Tablet / iPad Portrait. (Titik di mana menu burger berubah menjadi menu desktop).
- **lg (>= 1024px):** Layar Laptop / Desktop kecil.
- **xl (>= 1280px):** Layar Monitor Desktop / Smart TV.
