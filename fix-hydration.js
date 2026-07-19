const fs = require('fs');
let code = fs.readFileSync('app/page.tsx', 'utf8');

// Find all buttons that don't have suppressHydrationWarning and add it
code = code.replace(/<button([^>]*?)>/g, (match, p1) => {
  if (!p1.includes('suppressHydrationWarning')) {
    return `<button${p1} suppressHydrationWarning>`;
  }
  return match;
});

// Also add to inputs
code = code.replace(/<input([^>]*?)>/g, (match, p1) => {
  if (!p1.includes('suppressHydrationWarning')) {
    return `<input${p1} suppressHydrationWarning>`;
  }
  return match;
});

fs.writeFileSync('app/page.tsx', code);
console.log('Hydration warnings suppressed on interactive elements.');
