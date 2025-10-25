const fs = require('fs');
const path = require('path');

console.log('🚀 بناء تطبيق Anime World...');

const appDir = 'anime-world-app';
if (!fs.existsSync(appDir)) fs.mkdirSync(appDir);

const publicDir = path.join(appDir, 'public');
if (!fs.existsSync(publicDir)) fs.mkdirSync(publicDir);

// نسخ الملفات
const files = {
    'public/index.html': fs.readFileSync('index.html', 'utf8'),
    'server.js': fs.readFileSync('server.js', 'utf8'),
    'package.json': fs.readFileSync('package.json', 'utf8')
};

Object.entries(files).forEach(([filePath, content]) => {
    fs.writeFileSync(path.join(appDir, filePath), content);
});

console.log('✅ تم البناء في مجلد: ' + appDir);