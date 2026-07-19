const fs = require('fs');
let code = fs.readFileSync('app/page.tsx', 'utf8');

code = code.replace(
  /body: JSON.stringify\(\{ prompt: userMessage \}\)/g,
  `body: JSON.stringify({ 
          prompt: userMessage, 
          model: useFastMode ? 'gemini-3.1-flash-lite' : (useThinking ? 'gemini-3.1-pro-preview' : 'gemini-3.5-flash'), 
          useSearch, 
          useMaps, 
          useThinking 
        })`
);

fs.writeFileSync('app/page.tsx', code);
console.log('Fixed send message');
