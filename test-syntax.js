const parser = require('@babel/parser');
const fs = require('fs');

const code = fs.readFileSync('app/page.tsx', 'utf8');
try {
  parser.parse(code, {
    sourceType: 'module',
    plugins: ['jsx', 'typescript']
  });
  console.log('No syntax errors.');
} catch (e) {
  console.log('Syntax error:', e.message, e.loc);
}
