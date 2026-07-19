const fs = require('fs');
let code = fs.readFileSync('app/page.tsx', 'utf8');

code = code.replace(/onClick=\{\(\) = suppressHydrationWarning> /g, 'onClick={() => ');
code = code.replace(/onClick=\{\(\) = suppressHydrationWarning>/g, 'onClick={() =>');
code = code.replace(/onClick=\{\(e\) = suppressHydrationWarning> /g, 'onClick={(e) => ');
code = code.replace(/onChange=\{\(e\) = suppressHydrationWarning> /g, 'onChange={(e) => ');
code = code.replace(/onClick=\{\(\) => suppressHydrationWarning> /g, 'onClick={() => ');
code = code.replace(/onClick=\{\(\) => suppressHydrationWarning>/g, 'onClick={() =>');

// Also, the regex replace in fix-hydration2.js might have added suppressHydrationWarning to closing tags? No, it matched <button...> not </button>.
// But just in case, let's fix it manually.
fs.writeFileSync('app/page.tsx', code);
