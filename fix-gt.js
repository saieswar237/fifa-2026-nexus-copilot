const fs = require('fs');
let code = fs.readFileSync('app/page.tsx', 'utf8');
code = code.replace("Est. Depletion: >2h", "Est. Depletion: &gt;2h");
fs.writeFileSync('app/page.tsx', code);
console.log('Fixed');
