// web/bible-365.html 을 읽어 앱이 쓰는 html.js 로 변환합니다. (웹앱을 고친 뒤 다시 실행)
const fs = require('fs'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, '../web/bible-365.html'), 'utf8');
fs.writeFileSync(path.join(__dirname, '../html.js'), 'export default ' + JSON.stringify(src) + ';\n');
console.log('html.js 생성 완료 (' + (src.length / 1024).toFixed(0) + ' KB)');
