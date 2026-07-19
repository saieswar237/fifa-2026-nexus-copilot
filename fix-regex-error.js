const fs = require('fs');
let code = fs.readFileSync('app/page.tsx', 'utf8');

// Fix broken arrow functions
code = code.replace(/onClick=\{\(\) = suppressHydrationWarning>/g, 'onClick={() =>');

fs.writeFileSync('app/page.tsx', code);
console.log('Fixed arrow functions.');
