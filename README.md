# Bot WhatsApp – Post Gambar ke Status Tak Pecah

## Kenapa gambar status pecah?
Bila post status dari telefon, app WhatsApp **mampatkan** gambar (kecilkan resolusi & kualiti).
Bot ni sediakan gambar sendiri (saiz maksimum 2560px, JPEG kualiti 95) lepas tu hantar
terus ke status melalui [Baileys](https://github.com/WhiskeySockets/Baileys), jadi tak lalu
proses mampatan app telefon.

## Keperluan
- Node.js 20 ke atas (https://nodejs.org)
- Akaun WhatsApp (sebaiknya nombor kedua, lihat amaran di bawah)

## Cara guna
```bash
npm install
# letak gambar dalam folder gambar/
# tambah nombor yang boleh nampak status dalam kenalan.txt (contoh: 60123456789)
node index.js gambar/foto.jpg "Caption saya"
```
Kali pertama, QR code akan keluar di terminal. Di telefon: **WhatsApp > Peranti dipautkan >
Pautkan peranti**, imbas QR tu. Sesi disimpan dalam folder `auth/`, jadi lepas ni tak perlu imbas lagi.

## Nota penting
- **Senarai penonton**: WhatsApp perlukan senarai nombor yang boleh nampak status. Masukkan
  nombor kenalan anda dalam `kenalan.txt`. Kalau kosong, hanya anda yang nampak.
- **Gambar asal mesti jelas**: bot tak boleh "baiki" gambar yang memang dah kabur.
- **Amaran**: Baileys ialah API tak rasmi. Penggunaan bot boleh melanggar terma WhatsApp dan
  ada risiko akaun disekat. Guna dengan berhati-hati, jangan spam.

## Cara tanpa bot (petua pantas)
Kalau tak nak guna bot, kebanyakan telefon sekarang ada butang **HD** semasa nak post
status/gambar di WhatsApp — tekan butang HD tu sebelum hantar.
