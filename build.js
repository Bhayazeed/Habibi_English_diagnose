const fs = require('fs');
const html = fs.readFileSync('src/app.html', 'utf8')
  .replace('/*__QUESTIONS__*/', () => fs.readFileSync('src/questions.js', 'utf8'))
  .replace('/*__QUESTIONS2__*/', () => fs.readFileSync('src/questions2.js', 'utf8'))
  .replace('/*__QUESTIONS3__*/', () => fs.readFileSync('src/questions3.js', 'utf8'))
  .replace('/*__QUESTIONS4__*/', () => fs.readFileSync('src/questions4.js', 'utf8'))
  .replace('/*__QUESTIONS5__*/', () => fs.readFileSync('src/questions5.js', 'utf8'))
  .replace('/*__QUESTIONS6__*/', () => fs.readFileSync('src/questions6.js', 'utf8'))
  .replace('/*__QUESTIONS7__*/', () => fs.readFileSync('src/questions7.js', 'utf8'))
  .replace('/*__LOGIC__*/', () => fs.readFileSync('src/logic.js', 'utf8'))
  .replace('/*__PDF__*/', () => fs.readFileSync('src/pdf.js', 'utf8'));
fs.mkdirSync('dist', { recursive: true });
fs.writeFileSync('dist/index.html', html);
fs.copyFileSync('vendor/jspdf.umd.min.js', 'dist/jspdf.umd.min.js');
console.log('dist/index.html', html.length, 'bytes');
