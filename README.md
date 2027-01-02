# SK150 PRO/C BENCH

Kontrol dan monitoring PSU CNC Buck-Boost ZK-SK150 Pro / SK150C lewat Web Serial (Modbus-RTU, 115200 8N1). Aplikasinya ada di `index.html`.

## Laptop (Chrome / Edge)
CH340C atau JDY-31 yang sudah dipasangkan. Semua fitur, termasuk Mode Charger.

**Trickle pra-cas paksa** (sel terlalu kosong atau BMS memutus): tekan MULAI CHARGE 3 kali saat tegangan di bawah batas minimal, lalu setujui peringatannya. Baterai diisi arus kecil (sekitar 50 mA), dicek berkala dengan output OFF, lalu charge normal berjalan setelah tegangan pulih. Paling lama 30 menit. Tidak tersedia untuk pilihan Custom. Awasi baterai selama proses.

**Koreksi baca arus**: bila arus yang terbaca berbeda dari alat ukur, isi selisihnya di ⚙ Pengaturan → Koreksi (mA) = angka alat ukur − angka modul. Default 0. Berlaku untuk tampilan, grafik, export, dan Mode Charger; setelan arus (I-SET) serta Output Ah/Wh dari modul tidak diubah.

**Arus cut off minimal 35 mA**: di sekitar 30 mA modul tidak bisa mengukur arus dengan stabil (terbaca bergantian dengan 0). Karena itu cut off tidak pernah lebih rendah dari 35 mA (arus charge paling kecil 0,06 A), dan bila arus yang sudah serendah itu berubah jadi 0, dianggap baterai penuh (bukan baterai lepas).

**Tahap charger di export**: bila data direkam selama Mode Charger, file XLSX mendapat kolom Tahap Charger (Siap, Mulai, Trickle, Trickle (cek tegangan), Pra-cas, Charge normal, Cut off, Dihentikan).

## HP Android (Chrome 138 atau lebih baru)
JDY-31 yang sudah dipasangkan di setelan Bluetooth. Untuk kontrol dan monitoring; Mode Charger tersembunyi (lihat di bawah). Halaman harus dibuka dari alamat https (GitHub Pages).

Di HP, aplikasi terbuka dalam Mode Ringkas (portrait dan landscape): panel BASIS INFO + LIVE V & I dan panel KONTROL. Tombol Detail menampilkan info lengkap, Grafik menampilkan setelan grafik, M0–M10 menampilkan SHORTCUT ARRAY. Menu lainnya ada di Mode Penuh.

**Mode Charger di HP (darurat, bila laptop tidak bisa dipakai)**: sambungkan dulu, lalu pada tombol V-SET tekan +0.1 kemudian −0.1, diulang tiga kali (+ − + − + −), jeda antar tekanan maksimal 2 detik. Jangan tekan SET. Layar harus tetap menyala dan aplikasi tetap di depan: bila diminimize, layar dikunci, atau Bluetooth terputus, auto cut off bisa tidak berjalan. Keluar lewat tombol Keluar Charger.

## Pasang sebagai aplikasi
Buka alamat GitHub Pages di Chrome, lalu menu ⋮ → Instal aplikasi (atau Tambahkan ke layar utama). Setelah dibuka sekali dengan internet, aplikasi bisa dibuka tanpa internet. Layar tetap menyala selama tersambung.

Izin yang diperlukan di Android: Setelan → Aplikasi → Chrome → Izin → Perangkat di sekitar.

## Catatan
Proyek pribadi. Kontrol dan monitoring sudah dicoba di SK150 Pro; mode charger baru diuji di simulasi. Pakai dengan risiko sendiri, terutama untuk mengecas baterai.
