const fs = require('fs');
const html = fs.readFileSync('src/app.html', 'utf8')
  .replace('/*__QUESTIONS__*/', () => fs.readFileSync('src/questions.js', 'utf8'))
  .replace('/*__QUESTIONS2__*/', () => fs.readFileSync('src/questions2.js', 'utf8'))
  .replace('/*__LOGIC__*/', () => fs.readFileSync('src/logic.js', 'utf8'));
fs.mkdirSync('dist', { recursive: true });
fs.writeFileSync('dist/index.html', html);
console.log('dist/index.html', html.length, 'bytes');
