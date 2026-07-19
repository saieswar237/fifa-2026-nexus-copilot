const fs = require('fs');
let code = fs.readFileSync('app/page.tsx', 'utf8');

code = code.replace(/onClick=\{\(\) = suppressHydrationWarning> /g, 'onClick={() => ');
code = code.replace(/onClick=\{\(\) = suppressHydrationWarning>/g, 'onClick={() =>');
code = code.replace(/onClick=\{\(e\) = suppressHydrationWarning> /g, 'onClick={(e) => ');
code = code.replace(/onClick=\{\(e\) = suppressHydrationWarning>/g, 'onClick={(e) =>');
code = code.replace(/onChange=\{\(e\) = suppressHydrationWarning> /g, 'onChange={(e) => ');
code = code.replace(/onChange=\{\(e\) = suppressHydrationWarning>/g, 'onChange={(e) =>');
code = code.replace(/onClick=\{\(alert\) = suppressHydrationWarning>/g, 'onClick={(alert) =>');
code = code.replace(/onClick=\{\(\) => suppressHydrationWarning> /g, 'onClick={() => ');

fs.writeFileSync('app/page.tsx', code);
