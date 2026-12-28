# samitaGo — Mitha’s World

Landing page mandiri dengan Next.js dan TypeScript. Halaman ini mencakup demo percakapan, pratinjau fitur, kuis interaktif, dan FAQ.

## Menjalankan proyek

Gunakan Node.js 22 dan jalankan `npm ci`, lalu `npm run dev`. Buka http://localhost:3000.

## Integrasi aplikasi

Atur `NEXT_PUBLIC_APP_URL` di `.env.local` atau di lingkungan build ke alamat dasar aplikasi samitaGo. Untuk Docker, gunakan build argument dengan nama yang sama. Tombol masuk dan daftar mengarah ke `/login` dan `/register` di alamat tersebut. Jika kosong, kedua rute harus dilayani aplikasi utama di domain yang sama.

## Demo suara

Secara default browser membacakan dialog tanpa memanggil API ElevenLabs. Untuk memakai rekaman statis berlisensi, letakkan file di `public/landing/meeting.mp3` sebelum build. Sesuaikan waktu pergantian dialog di `src/components/landing/use-demo.ts` jika durasi rekaman berubah.

## Produksi

Jalankan `npm run lint`, `npm run build`, lalu `npm start`.
