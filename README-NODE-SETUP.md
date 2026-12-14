# Menjalankan Inventory Iklan Suara dengan Node.js

## Persyaratan

- Node.js 18 atau lebih baru (disarankan Node.js 20 LTS atau 22 LTS).
- Koneksi internet dari server ke endpoint AWS S3 Datalake.

## Instalasi pertama kali

1. Ekstrak folder proyek.
2. Buka terminal/Command Prompt di folder yang berisi `package.json` dan `server.js`.
3. Jalankan:

   ```bash
   npm install
   ```

4. Setelah instalasi selesai, jalankan:

   ```bash
   npm start
   ```

5. Buka dashboard melalui `http://localhost:3000`.

Jangan membuka `index.html` lewat Live Server (`127.0.0.1:5500`) karena API proxy berjalan melalui server Node.js.

## Tes endpoint

Buka URL berikut setelah server aktif:

- `http://localhost:3000/api/health`
- `http://localhost:3000/api/performance/ratecard`
- `http://localhost:3000/api/performance/social`

Dua endpoint performance seharusnya menampilkan JSON. Endpoint health seharusnya menampilkan status API aktif.

## Catatan hosting

Untuk produksi, server hosting harus mendukung Node.js dan menjalankan perintah `npm start` (atau perintah start yang ditentukan oleh panel hosting). Jika hosting hanya mendukung file statis/PHP, versi ini tidak bisa dijalankan di sana tanpa layanan backend terpisah.

Server menyimpan cache data selama 5 menit untuk mengurangi permintaan berulang ke S3. Jika pengambilan data terbaru gagal tetapi cache sebelumnya tersedia, API mengirimkan cache terakhir.
