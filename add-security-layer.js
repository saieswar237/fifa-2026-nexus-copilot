const fs = require('fs');
let code = fs.readFileSync('app/page.tsx', 'utf8');

const layerCode = `
                      {/* Security Bots Layer */}
                      {isSecurityActive && (
                        <g>
                          {/* Bot Routes */}
                          <path d="M 60,60 L 140,60 L 140,200 L 60,200 Z" stroke="rgba(6, 182, 212, 0.3)" strokeWidth="1" fill="none" strokeDasharray="4" />
                          <path d="M 260,60 L 340,60 L 340,200 L 260,200 Z" stroke="rgba(6, 182, 212, 0.3)" strokeWidth="1" fill="none" strokeDasharray="4" />
                          
                          {/* Bot 1 */}
                          <circle cx="100" cy="60" r="4" fill="#06b6d4" className="animate-[ping_3s_ease-in-out_infinite]" />
                          <circle cx="100" cy="60" r="2" fill="#fff" />
                          <text x="100" y="52" fill="#06b6d4" fontSize="5" textAnchor="middle" className="font-mono">BOT-ALPHA [94%]</text>

                          {/* Bot 2 */}
                          <circle cx="300" cy="200" r="4" fill="#06b6d4" className="animate-[ping_3s_ease-in-out_infinite_1s]" />
                          <circle cx="300" cy="200" r="2" fill="#fff" />
                          <text x="300" y="192" fill="#06b6d4" fontSize="5" textAnchor="middle" className="font-mono">BOT-BRAVO [78%]</text>

                          {/* Incident Detection */}
                          <circle cx="340" cy="120" r="8" fill="rgba(239, 68, 68, 0.2)" stroke="#ef4444" strokeWidth="1" className="animate-pulse" />
                          <circle cx="340" cy="120" r="3" fill="#ef4444" />
                          <text x="340" y="105" fill="#ef4444" fontSize="5" textAnchor="middle" className="font-mono">UNAUTHORIZED ACCESS</text>
                        </g>
                      )}
`;

const target = `{isVipHeatmapActive && (`;
if (code.includes(target)) {
  code = code.replace(target, layerCode + '\n' + '                      ' + target);
  fs.writeFileSync('app/page.tsx', code);
  console.log('Success');
} else {
  console.log('Target not found');
}
