const fs = require('fs');
let code = fs.readFileSync('app/page.tsx', 'utf8');

// Add aria-label to buttons missing it
code = code.replace(/<button([^>]*)>/gi, (match, p1) => {
  if (!p1.includes('aria-label') && !p1.includes('aria-labelledby') && !p1.includes('aria-hidden')) {
    // try to extract text or default to something
    let ariaLabel = 'Button';
    if (p1.includes('QuickActionBtn')) {
        return match; // QuickActionBtn will be handled inside its definition
    }
    // We can just add a generic aria-label="interactive element" if we don't know, 
    // but better to leave it if it has text inside.
    // If it only has an icon, it needs an aria-label.
    return match; // Actually, maybe I shouldn't blindly regex buttons.
  }
  return match;
});

// For QuickActionBtn
code = code.replace(/function QuickActionBtn\(\{ icon, label, onClick \}: \{ icon: React.ReactNode, label: string, onClick: \(\) => void \}\) \{/, 
  'function QuickActionBtn({ icon, label, onClick }: { icon: React.ReactNode, label: string, onClick: () => void }) {');
code = code.replace(/<button \n      onClick=\{onClick\}/, '<button aria-label={label} \n      onClick={onClick}');

// Input fields
code = code.replace(/<input \n                  type="text" \n                  value=\{chatInput\}/, 
  '<input \n                  aria-label="Chat input field"\n                  type="text" \n                  value={chatInput}');

fs.writeFileSync('app/page.tsx', code);
console.log('Fixed a11y.');
