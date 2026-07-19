const fs = require('fs');
let code = fs.readFileSync('app/page.tsx', 'utf8');

code = code.replace(/onChange=\{\(e\) = suppressHydrationWarning> /g, 'onChange={(e) => ');
code = code.replace(/onChange=\{\(e\) = suppressHydrationWarning>/g, 'onChange={(e) =>');
code = code.replace(/onClick=\{\(e\) = suppressHydrationWarning>/g, 'onClick={(e) =>');

fs.writeFileSync('app/page.tsx', code);
console.log('Fixed arrow functions.');
