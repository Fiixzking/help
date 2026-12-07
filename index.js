// Bot WhatsApp: post gambar ke status tanpa pecah
// Guna: node index.js gambar/foto.jpg "caption pilihan"
import makeWASocket, {
  useMultiFileAuthState,
  DisconnectReason,
  fetchLatestBaileysVersion,
  jidNormalizedUser,
} from 'baileys'
import pino from 'pino'
import qrcode from 'qrcode-terminal'
import sharp from 'sharp'
import fs from 'node:fs'

const [, , fail, caption = ''] = process.argv
if (!fail || !fs.existsSync(fail)) {
  console.log('Guna: node index.js <fail-gambar> ["caption"]')
  process.exit(1)
}

// --- Sediakan gambar supaya WhatsApp tak perlu mampat semula ---
// WhatsApp pecahkan gambar bila saiznya terlalu besar. Kita sendiri kecilkan
// ke saiz yang WhatsApp terima (sisi panjang 2560px) dengan kualiti JPEG tinggi.
async function sediakanGambar(path) {
  return sharp(path)
    .rotate() // ikut orientasi EXIF
    .resize({ width: 2560, height: 2560, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 95, chromaSubsampling: '4:4:4', mozjpeg: true })
    .toBuffer()
}

function bacaKenalan() {
  if (!fs.existsSync('kenalan.txt')) return []
  return fs.readFileSync('kenalan.txt', 'utf8')
    .split('\n')
    .map((l) => l.trim().replace(/\D/g, ''))
    .filter((n) => n.length > 5)
    .map((n) => `${n}@s.whatsapp.net`)
}

async function mula() {
  const { state, saveCreds } = await useMultiFileAuthState('auth')
  const { version } = await fetchLatestBaileysVersion()
  const sock = makeWASocket({ version, auth: state, logger: pino({ level: 'silent' }) })

  sock.ev.on('creds.update', saveCreds)

  sock.ev.on('connection.update', async ({ connection, lastDisconnect, qr }) => {
    if (qr) {
      console.log('Imbas QR ni dengan WhatsApp > Peranti dipautkan > Pautkan peranti:')
      qrcode.generate(qr, { small: true })
    }
    if (connection === 'close') {
      const kod = lastDisconnect?.error?.output?.statusCode
      if (kod === DisconnectReason.loggedOut) {
        console.log('Dah log keluar. Padam folder "auth" dan jalankan semula.')
        process.exit(1)
      }
      console.log('Sambungan terputus, cuba semula...')
      mula()
    }
    if (connection === 'open') {
      try {
        const gambar = await sediakanGambar(fail)
        const diriSendiri = jidNormalizedUser(sock.user.id)
        const penonton = [diriSendiri, ...bacaKenalan()]
        if (penonton.length === 1) {
          console.log('Amaran: kenalan.txt kosong, hanya anda yang akan nampak status ini.')
        }
        await sock.sendMessage(
          'status@broadcast',
          { image: gambar, caption },
          { statusJidList: penonton, broadcast: true }
        )
        console.log(`Status berjaya dipost (${(gambar.length / 1024).toFixed(0)} KB) kepada ${penonton.length} orang.`)
      } catch (e) {
        console.error('Gagal post status:', e)
      }
      setTimeout(() => process.exit(0), 3000)
    }
  })
}

mula()
