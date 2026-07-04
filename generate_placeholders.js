const fs = require('fs');
const path = require('path');
const https = require('https');

const dirs = ['songs', 'covers', 'assets'];
dirs.forEach(dir => {
  const dirPath = path.join(__dirname, dir);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log(`Created directory: ${dir}`);
  }
});

// A tiny valid silent MP3 base buffer
const mp3BaseHex = '49443303000000000023544954320000000a000003536f6e6720546573745450453100000009000003417274697374fffb50c400000003c00001a400000000000000000000000000000000';
const mp3Buffer = Buffer.from(mp3BaseHex, 'hex');

// Write 100 binary-unique mock audio files by modifying ID3 tags
console.log('Writing 100 unique audio track files...');
for (let i = 1; i <= 100; i++) {
  const trackBuffer = Buffer.from(mp3Buffer);
  // Modify a byte in the ID3 tag to make each file binary-unique
  trackBuffer[19] = i; 
  fs.writeFileSync(path.join(__dirname, 'songs', `song${i}.mp3`), trackBuffer);
}
console.log('Unique audio files setup complete.');

// A stunning modern abstract SVG cover generator (fallback if Picsum is offline)
function generateSVGCover(index) {
  const hues = [0, 45, 120, 180, 240, 280, 320];
  const h1 = hues[index % hues.length];
  const h2 = (h1 + 120) % 360;
  
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="100%" height="100%">
    <defs>
      <linearGradient id="g_${index}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="hsl(${h1}, 80%, 40%)" />
        <stop offset="100%" stop-color="hsl(${h2}, 80%, 15%)" />
      </linearGradient>
      <filter id="blur_${index}">
        <feGaussianBlur stdDeviation="30" />
      </filter>
    </defs>
    <rect width="400" height="400" fill="url(#g_${index})" />
    <circle cx="200" cy="200" r="120" fill="hsl(${h2}, 90%, 50%)" opacity="0.3" filter="url(#blur_${index})" />
    <g stroke="rgba(255,255,255,0.08)" stroke-width="2" fill="none">
      <circle cx="200" cy="200" r="100" />
      <circle cx="200" cy="200" r="140" />
      <line x1="50" y1="50" x2="350" y2="350" />
    </g>
    <text x="30" y="360" fill="white" font-family="'Outfit', sans-serif" font-weight="800" font-size="28" opacity="0.8">NISHI ECHO</text>
    <text x="30" y="320" fill="rgba(255,255,255,0.5)" font-family="sans-serif" font-size="16" letter-spacing="4">VOLUME ${index}</text>
  </svg>`;
}

// Download cover files from Picsum, fall back to SVG if error
function downloadCover(index, callback) {
  const filePath = path.join(__dirname, 'covers', `cover${index}.jpg`);
  const url = `https://picsum.photos/400/400?random=${index}`;
  
  const req = https.get(url, (res) => {
    if (res.statusCode === 200 || res.statusCode === 302) {
      // Handle redirects if Picsum sends a 302
      if (res.headers.location) {
        https.get(res.headers.location, (redRes) => {
          const file = fs.createWriteStream(filePath);
          redRes.pipe(file);
          file.on('finish', () => {
            file.close();
            console.log(`[Picsum] Downloaded cover ${index}/100`);
            callback();
          });
        }).on('error', () => writeFallback(index, filePath, callback));
      } else {
        const file = fs.createWriteStream(filePath);
        res.pipe(file);
        file.on('finish', () => {
          file.close();
          console.log(`[Picsum] Downloaded cover ${index}/100`);
          callback();
        });
      }
    } else {
      writeFallback(index, filePath, callback);
    }
  });
  
  req.on('error', () => {
    writeFallback(index, filePath, callback);
  });
}

function writeFallback(index, filePath, callback) {
  // If Picsum fails or network is offline, write the beautiful SVG vector cover instead!
  // Browsers decode SVG flawlessly inside img tags if written cleanly.
  fs.writeFileSync(filePath, generateSVGCover(index));
  console.log(`[Fallback] Generated premium SVG vector cover ${index}/100`);
  callback();
}

// Download assets
function downloadAssets() {
  const logoPath = path.join(__dirname, 'assets', 'logo.png');
  const bgPath = path.join(__dirname, 'assets', 'background.jpg');
  
  // Custom high-quality logo SVG saved as PNG name for absolute compatibility
  const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
    <circle cx="50" cy="50" r="45" fill="none" stroke="#1DB954" stroke-width="6" />
    <path d="M35,35 L35,65 M50,25 L50,75 M65,40 L65,60" stroke="#1DB954" stroke-width="8" stroke-linecap="round" />
  </svg>`;
  fs.writeFileSync(logoPath, logoSvg);
  
  // Custom dark gradient background
  const bgSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080">
    <rect width="1920" height="1080" fill="#090909" />
  </svg>`;
  fs.writeFileSync(bgPath, bgSvg);
  console.log('Setup assets and branding files.');
}

downloadAssets();

// Sequential download runner
let currentDownload = 1;
function runDownloads() {
  if (currentDownload <= 100) {
    downloadCover(currentDownload, () => {
      currentDownload++;
      runDownloads();
    });
  } else {
    console.log('Placeholder and covers asset download process finished successfully!');
  }
}

runDownloads();
