const fs = require('fs');
let code = fs.readFileSync('app/page.tsx', 'utf8');

// Match buttons
code = code.replace(/<button([^>]+)>/g, (match, p1) => {
  if (!p1.includes('suppressHydrationWarning')) {
    return `<button${p1} suppressHydrationWarning>`;
  }
  return match;
});
code = code.replace(/<button>/g, '<button suppressHydrationWarning>');

// Match inputs
code = code.replace(/<input([^>]+)>/g, (match, p1) => {
  if (!p1.includes('suppressHydrationWarning')) {
    return `<input${p1} suppressHydrationWarning>`;
  }
  return match;
});
code = code.replace(/<input>/g, '<input suppressHydrationWarning>');

fs.writeFileSync('app/page.tsx', code);
console.log('Hydration warnings suppressed on all interactive elements.');
