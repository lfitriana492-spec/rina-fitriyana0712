# Website Penerimaan Peserta Didik Baru MTS Raudlatul Huda

Website sederhana dan profesional untuk sistem penerimaan peserta didik baru (PPDB) MTS Raudlatul Huda.

## 📋 Fitur Utama

✅ **Halaman Informasi**
- Informasi tentang sekolah
- Kualitas pendidikan dan fasilitas
- Tentang guru dan pengembangan hobi

✅ **Persyaratan Pendaftaran**
- Daftar lengkap persyaratan umum
- Dokumen tambahan yang diperlukan

✅ **Formulir Pendaftaran**
- Form lengkap data pribadi peserta didik
- Data tempat lahir dan tanggal lahir
- Data alamat lengkap dengan desa/kelurahan, kecamatan, kabupaten, provinsi
- Data kontak (telepon dan email)
- Data sekolah asal
- Data orang tua/wali
- Validasi form otomatis
- Penyimpanan data ke browser storage

✅ **Informasi Kontak**
- Alamat sekolah
- Nomor telepon dan WhatsApp
- Email resmi

✅ **Design Responsif**
- Tampilan sempurna di desktop, tablet, dan mobile
- Navigasi yang mudah dan intuitif
- User interface yang modern dan profesional

## 🛠️ Struktur File

```
rina-fitriyana0712/
├── index.html      # File HTML utama (halaman website)
├── style.css       # File CSS untuk styling
├── script.js       # File JavaScript untuk interaktivitas
└── README.md       # File dokumentasi ini
```

## 🚀 Cara Menggunakan

### 1. Membuka Website
- Buka file `index.html` di browser web Anda (Google Chrome, Firefox, Safari, atau browser lainnya)
- Atau gunakan server lokal:
  ```bash
  # Jika menggunakan Python 3
  python -m http.server 8000
  
  # Jika menggunakan Python 2
  python -m SimpleHTTPServer 8000
  
  # Kemudian buka di browser: http://localhost:8000
  ```

### 2. Navigasi Website
- Gunakan menu navigasi di bagian atas untuk berpindah antar bagian
- Klik tombol "Daftar Sekarang" untuk langsung ke formulir pendaftaran
- Scroll halaman untuk melihat semua informasi

### 3. Mengisi Formulir Pendaftaran
- Isi semua kolom yang ditandai dengan tanda bintang (*)
- Pastikan nomor telepon dan email valid
- Centang kotak persetujuan syarat & ketentuan
- Klik tombol "Daftar" untuk mengirimkan data
- Pesan sukses akan muncul setelah pendaftaran berhasil

### 4. Data Pendaftaran
- Data pendaftaran disimpan secara lokal di browser (local storage)
- Data akan tersimpan meski browser ditutup
- Untuk melihat data pendaftaran, buka browser console (F12) dan jalankan:
  ```javascript
  JSON.parse(localStorage.getItem('registrations'))
  ```

## 🎨 Customization

### Mengubah Informasi Sekolah
Edit bagian berikut di file `index.html`:

**Header (Baris 11-12)**
```html
<h1>MTS Raudlatul Huda</h1>
<p class="tagline">Penerimaan Peserta Didik Baru</p>
```

**Bagian Kontak (Baris 271-285)**
```html
<h3>📍 Alamat</h3>
<p>Jl. Pendidikan No. 123<br>Kabupaten, Jawa Timur<br>Kode Pos: 12345</p>
```

### Mengubah Warna
Edit variabel warna di file `style.css` (Baris 7-15):
```css
:root {
    --primary-color: #2c5f7f;        /* Warna utama (biru) */
    --secondary-color: #45a29e;      /* Warna sekunder (hijau) */
    --accent-color: #f39c12;         /* Warna aksen (oranye) */
    ...
}
```

**Contoh kombinasi warna:**
- Profesional: `#1e3a5f` (primary), `#2c5f7f` (secondary), `#f39c12` (accent)
- Modern: `#667eea` (primary), `#764ba2` (secondary), `#f093fb` (accent)
- Natural: `#27ae60` (primary), `#16a085` (secondary), `#e67e22` (accent)

### Menambah Persyaratan
Edit bagian Persyaratan (Baris 134-159) untuk menambah atau mengubah persyaratan pendaftaran.

## 📱 Browser Support

Website ini kompatibel dengan:
- ✅ Chrome/Chromium (v90+)
- ✅ Firefox (v88+)
- ✅ Safari (v14+)
- ✅ Edge (v90+)
- ✅ Opera (v76+)

## 🔒 Keamanan & Privacy

- **Data Local:** Semua data pendaftaran disimpan di local storage browser dan tidak dikirim ke server apapun
- **Tanpa Cookie Tracking:** Website ini tidak menggunakan cookie pelacakan
- **HTTPS Ready:** Website siap untuk di-deploy di server dengan SSL/HTTPS
- **Validasi Client-side:** Semua validasi dilakukan di sisi browser untuk keamanan maksimal

## 🌐 Deploy ke Server

### Menggunakan GitHub Pages
1. Push semua file ke GitHub repository Anda
2. Buka Settings → Pages
3. Pilih branch yang akan di-deploy
4. Website akan tersedia di: `https://username.github.io/repository-name`

### Menggunakan Web Server Biasa
1. Upload semua file (index.html, style.css, script.js) ke server Anda
2. Pastikan server mendukung HTML statis
3. Akses melalui domain Anda

### Catatan untuk Production
Jika ingin menyimpan data ke database:
1. Hubungkan formulir dengan backend API
2. Edit file `script.js` bagian form submission
3. Ganti local storage dengan fetch API ke server Anda:
```javascript
const response = await fetch('/api/pendaftaran', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
    },
    body: JSON.stringify(formData)
});
```

## 📞 Support & Bantuan

Untuk menyesuaikan website sesuai kebutuhan:
- Ubah teks, warna, dan layout sesuai identitas sekolah
- Tambahkan logo sekolah di bagian header
- Integrasikan dengan sistem manajemen siswa yang ada
- Hubungkan dengan email notification untuk setiap pendaftaran baru

## 📄 Lisensi

Website ini gratis digunakan untuk keperluan pendidikan non-komersial.

---

**Dibuat dengan ❤️ untuk MTS Raudlatul Huda**

Tahun Ajaran 2024/2025 - Penerimaan Peserta Didik Baru
