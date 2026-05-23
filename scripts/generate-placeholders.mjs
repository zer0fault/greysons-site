/**
 * Generates colored placeholder PNG files for all sprites.
 * Run once with: node scripts/generate-placeholders.mjs
 * Replace files in public/sprites/ and public/sounds/ with real assets later.
 */

import { writeFileSync, mkdirSync } from 'fs'
import { deflateSync } from 'zlib'

// ── PNG generation ──────────────────────────────────────────────────────────

function crc32(buf) {
  const table = []
  for (let n = 0; n < 256; n++) {
    let c = n
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1)
    table[n] = c
  }
  let crc = 0xFFFFFFFF
  for (let i = 0; i < buf.length; i++) crc = table[(crc ^ buf[i]) & 0xFF] ^ (crc >>> 8)
  return (crc ^ 0xFFFFFFFF) >>> 0
}

function pngChunk(type, data) {
  const typeBytes = Buffer.from(type, 'ascii')
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length)
  const all = Buffer.concat([typeBytes, data])
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(all))
  return Buffer.concat([len, all, crc])
}

function createColorPNG(width, height, [r, g, b]) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])

  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(width, 0)
  ihdr.writeUInt32BE(height, 4)
  ihdr[8] = 8   // bit depth
  ihdr[9] = 2   // truecolor RGB
  ihdr[10] = 0
  ihdr[11] = 0
  ihdr[12] = 0

  // One filter byte per row + width*3 RGB bytes
  const raw = Buffer.alloc(height * (1 + width * 3))
  for (let y = 0; y < height; y++) {
    const off = y * (1 + width * 3)
    raw[off] = 0  // No filter
    for (let x = 0; x < width; x++) {
      raw[off + 1 + x * 3 + 0] = r
      raw[off + 1 + x * 3 + 1] = g
      raw[off + 1 + x * 3 + 2] = b
    }
  }

  const idat = deflateSync(raw, { level: 6 })

  return Buffer.concat([
    sig,
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', idat),
    pngChunk('IEND', Buffer.alloc(0)),
  ])
}

// ── Silent WAV generation ────────────────────────────────────────────────────

function createSilentWav(durationSeconds = 0.1) {
  const sampleRate   = 22050
  const numChannels  = 1
  const bitsPerSample = 16
  const numSamples   = Math.floor(sampleRate * durationSeconds)
  const dataSize     = numSamples * numChannels * (bitsPerSample / 8)
  const buf          = Buffer.alloc(44 + dataSize, 0)

  buf.write('RIFF',  0, 'ascii')
  buf.writeUInt32LE(36 + dataSize, 4)
  buf.write('WAVE',  8, 'ascii')
  buf.write('fmt ',  12, 'ascii')
  buf.writeUInt32LE(16,            16)   // chunk size
  buf.writeUInt16LE(1,             20)   // PCM
  buf.writeUInt16LE(numChannels,   22)
  buf.writeUInt32LE(sampleRate,    24)
  buf.writeUInt32LE(sampleRate * numChannels * bitsPerSample / 8, 28) // byte rate
  buf.writeUInt16LE(numChannels * bitsPerSample / 8, 32) // block align
  buf.writeUInt16LE(bitsPerSample, 34)
  buf.write('data',  36, 'ascii')
  buf.writeUInt32LE(dataSize,      40)
  // remaining bytes already 0 = silence

  return buf
}

// ── Sprite definitions ───────────────────────────────────────────────────────

const SPRITES = [
  { file: 'baldi-idle.png',    color: [255, 215,   0] },  // gold
  { file: 'baldi-happy.png',   color: [255, 240,  80] },  // bright yellow
  { file: 'baldi-angry.png',   color: [200,  50,  50] },  // red
  { file: 'baldi-caught.png',  color: [160,   0,   0] },  // dark red
  { file: 'principal.png',     color: [ 70, 130, 180] },  // steel blue
  { file: 'bully.png',         color: [100, 100, 200] },  // purple-blue
  { file: 'playtime.png',      color: [200, 100, 180] },  // pink
  { file: '1st-prize.png',     color: [180, 180,  20] },  // olive-yellow
  { file: 'arts-crafters.png', color: [ 30, 160, 140] },  // teal
  { file: 'end-screen.png',   color: [ 80,  80,  80] },  // grey
]

const SOUNDS = [
  'baldi-happy.wav',
  'baldi-angry.wav',
  'ruler-slap.wav',
]

// ── Write files ──────────────────────────────────────────────────────────────

mkdirSync('public/sprites', { recursive: true })
mkdirSync('public/sounds',  { recursive: true })

for (const { file, color } of SPRITES) {
  const png = createColorPNG(200, 300, color)
  writeFileSync(`public/sprites/${file}`, png)
  console.log(`  sprites/${file}  (${png.length} bytes)`)
}

const silence = createSilentWav(0.1)
for (const file of SOUNDS) {
  writeFileSync(`public/sounds/${file}`, silence)
  console.log(`  sounds/${file}   (${silence.length} bytes, silent WAV)`)
}

console.log('\nPlaceholders ready. Replace with real assets from:')
console.log('  Sprites: https://www.spriters-resource.com/pc_computer/baldisbasicsineducationandlearning/')
console.log('  Sounds:  https://sounds.spriters-resource.com/pc_computer/baldisbasicsineducationandlearning/')
