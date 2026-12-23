# RateCard Suara.com

RateCard Suara merupakan aplikasi berbasis web untuk menampilkan katalog/inventory iklan, sosmed, dan creative Design (quiz, polling, game) Suara.com. Project menggunakan HTML, CSS, dan JavaScript pada sisi frontend, Tailwind CSS v4 untuk utility styling, serta Node.js dan Express.js sebagai web server sekaligus API proxy untuk mengambil data performance dari AWS S3 Datalake.

_Aplikasi harus dijalankan melalui Node.js. **Jangan membuka `index.html` langsung melalui browser atau menggunakan Live Server** karena endpoint API (`/api/...`) disediakan oleh Express.js._

## Technology Stack

| Komponen             | Teknologi                            |
| -------------------- | ------------------------------------ |
| Frontend             | HTML, CSS, JavaScript                |
| CSS framework        | Tailwind CSS 4                       |
| Tailwind CLI         | `@tailwindcss/cli` 4                 |
| Backend / web server | Node.js dan Express.js 5             |
| Data performance     | AWS S3 Datalake (JSON melalui HTTPS) |
| Package manager      | npm                                  |

## Requirements

Sebelum instalasi, pastikan perangkat sudah memiliki:

1. **Node.js 18 atau lebih baru.** Disarankan menggunakan Node.js 20 LTS atau versi LTS yang lebih baru dan kompatibel.
2. **npm**, biasanya sudah terpasang bersama Node.js.
3. **Git** (opsional), jika source code diambil menggunakan repository Git.
4. **Code editor**, disarankan Visual Studio Code atau editor sejenis.
5. **Web browser modern**, seperti Google Chrome, Microsoft Edge, atau Mozilla Firefox.

### Pemeriksaan versi

Buka Terminal, Command Prompt, atau terminal Visual Studio Code, kemudian jalankan:

```bash
node -v
npm -v
```

## Persiapan Source Code

1. Dapatkan source code project Inventory Iklan Suara dari repository atau file distribusi resmi.
2. Jika source code berbentuk ZIP, ekstrak terlebih dahulu.
3. Buka folder utama project `Inventory-Iklan-Suara-V2`.
4. Pastikan folder tersebut berisi file `package.json`, `package-lock.json`, `server.js`, folder `css`, `js`, `data`, `images`, dan folder pendukung lainnya.
5. Buka folder utama tersebut di Visual Studio Code atau terminal.

> **Penting:** Seluruh perintah npm pada dokumen ini dijalankan dari direktori utama project, yaitu direktori yang berisi `package.json` dan `server.js`.

## Prosedur Instalasi Dependency

Lakukan instalasi dependency pada saat pertama kali menyiapkan project atau ketika dependency berubah.

1. Buka terminal pada direktori utama project.
2. Jalankan perintah berikut:

   ```bash
   npm install
   ```

3. Tunggu sampai proses instalasi selesai.
4. Pastikan folder `node_modules` terbentuk dan tidak terdapat pesan error yang menyebabkan instalasi gagal.

Project menyediakan `package-lock.json`. Gunakan `npm ci` sebagai alternatif instalasi yang lebih konsisten apabila ingin memasang dependency persis berdasarkan lockfile (misalnya pada environment deployment/CI) dan lockfile tersedia dalam source code:

```bash
npm ci
```

Gunakan salah satu perintah instalasi tersebut, bukan keduanya secara berurutan tanpa kebutuhan.

## Setup dan Build Tailwind CSS

Project menggunakan Tailwind CSS v4. File sumber konfigurasi/style Tailwind berada di `css/input.css`, sedangkan file hasil build yang digunakan halaman adalah `css/output.css`.

### 1. Build satu kali

Setelah dependency terpasang, jalankan:

```bash
npx @tailwindcss/cli -i ./css/input.css -o ./css/output.css
```

Perintah tersebut membaca `css/input.css` dan menghasilkan atau memperbarui `css/output.css`.

### 2. Mode development (watch)

Agar perubahan class/style terdeteksi dan CSS dibangun ulang secara otomatis selama pengembangan, jalankan:

```bash
npx @tailwindcss/cli -i ./css/input.css -o ./css/output.css --watch
```

Biarkan terminal proses watch tetap berjalan. Jalankan server Node.js pada terminal lain.

> Jangan mengedit `css/output.css` secara manual karena file tersebut merupakan hasil build. Lakukan perubahan pada file sumber yang relevan, termasuk `css/input.css` atau file CSS komponen, kemudian build ulang bila diperlukan.

## Menjalankan Aplikasi

Pastikan dependency sudah terpasang dan file CSS hasil build tersedia.

1. Buka terminal pada direktori utama project.
2. Jalankan server:

   ```bash
   npm start
   ```

3. Tunggu sampai terminal menampilkan pesan bahwa Inventory Iklan Suara berjalan pada alamat `http://localhost:3000`.
4. Buka browser dan akses:

   **http://localhost:3000**

Server menggunakan port `3000` secara default. Jika environment menyediakan variabel `PORT`, server akan menggunakan nilai tersebut.

Untuk menghentikan server, fokuskan terminal yang menjalankan server kemudian tekan `Ctrl + C`.

## Verifikasi dan Testing

Setelah server aktif, lakukan pemeriksaan berikut.

### 1. Pemeriksaan halaman utama

Buka `http://localhost:3000` dan pastikan halaman Inventory Iklan Suara dapat dimuat. Periksa juga apakah tampilan, gambar, navigasi, dan fitur pada halaman tampil dengan benar.

### 2. Pemeriksaan health API

Buka endpoint berikut:

```text
http://localhost:3000/api/health
```

Endpoint seharusnya mengembalikan respons JSON dengan status sukses dan pesan `Performance API aktif`.

### 3. Pemeriksaan data performance

Buka kedua endpoint berikut:

```text
http://localhost:3000/api/performance/ratecard
http://localhost:3000/api/performance/social
```

Kedua endpoint mengambil data JSON dari sumber AWS S3 Datalake. Jika berhasil, respons berupa data JSON. Jika sumber data tidak dapat dijangkau dan belum ada cache, server dapat mengembalikan HTTP 502.

## Ringkasan Endpoint Backend

| Method | Endpoint                    | Fungsi                                             |
| ------ | --------------------------- | -------------------------------------------------- |
| GET    | `/api/health`               | Memeriksa apakah API server aktif.                 |
| GET    | `/api/performance/ratecard` | Mengambil data performance ratecard dari Datalake. |
| GET    | `/api/performance/social`   | Mengambil data social monitoring dari Datalake.    |

Caching data performance:

- Browser menyimpan data di `localStorage` dan baru bertanya ke server setelah **30 menit**. Jika data belum berubah, server membalas `304` tanpa isi data.
- Server menyimpan data di memori dan mengecek S3 paling cepat setiap **30 menit** memakai ETag, sehingga file hanya diunduh ulang jika sudah diperbarui.
- Data baru dapat terlambat tampil hingga sekitar **60 menit**. Interval diatur lewat `CHECK_INTERVAL_MS` di `server.js` dan `js/performance/specs.js`.

## SOP Deployment / Hosting

Aplikasi ini membutuhkan hosting yang mendukung **Node.js** karena `server.js` menjalankan Express server dan API proxy. Hosting yang hanya menyediakan static hosting atau PHP tanpa layanan Node.js tidak dapat menjalankan backend project ini secara langsung.

Langkah umum deployment:

1. Siapkan layanan hosting yang mendukung versi Node.js sesuai requirement project.
2. Upload atau clone source code ke server hosting.
3. Masuk ke direktori project yang berisi `package.json`.
4. Instal dependency menggunakan:

   ```bash
   npm ci
   ```

   Jika lockfile tidak tersedia, gunakan `npm install`.

5. Atur environment variable `PORT` sesuai ketentuan platform hosting. Jika tidak diatur, aplikasi menggunakan port default `3000`.
6. Jalankan aplikasi menggunakan perintah start:

   ```bash
   npm start
   ```

7. Pastikan domain atau reverse proxy hosting diarahkan ke port aplikasi yang berjalan.
8. Lakukan verifikasi halaman utama dan endpoint `/api/health` serta endpoint performance.

Detail konfigurasi domain, SSL, process manager, dan reverse proxy mengikuti dokumentasi penyedia hosting yang digunakan.

---
