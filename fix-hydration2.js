const fs = require('fs');
let code = fs.readFileSync('app/page.tsx', 'utf8');

// Match buttons across multiple lines
code = code.replace(/<button([\s\S]*?)>/g, (match, p1) => {
  if (!p1.includes('suppressHydrationWarning')) {
    return `<button${p1} suppressHydrationWarning>`;
  }
  return match;
});

code = code.replace(/<input([\s\S]*?)>/g, (match, p1) => {
  if (!p1.includes('suppressHydrationWarning')) {
    return `<input${p1} suppressHydrationWarning>`;
  }
  return match;
});

fs.writeFileSync('app/page.tsx', code);
console.log('Hydration warnings suppressed on all interactive elements.');
