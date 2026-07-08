const fs = require('fs');
const path = require('path');

const srcIcon = 'C:/Users/panka/.gemini/antigravity/brain/65a2426a-9c4b-4566-bf7a-b63bf53d3e7e/glassmorphic_lotus_icon_1782190417505.png';
const srcSplash = 'C:/Users/panka/.gemini/antigravity/brain/65a2426a-9c4b-4566-bf7a-b63bf53d3e7e/glassmorphic_lotus_splash_1782190497437.png';

const destDir = path.join(__dirname, 'assets');

if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

fs.copyFileSync(srcIcon, path.join(destDir, 'icon.png'));
fs.copyFileSync(srcIcon, path.join(destDir, 'icon-only.png'));
fs.copyFileSync(srcSplash, path.join(destDir, 'splash.png'));

console.log('Successfully copied assets!');
