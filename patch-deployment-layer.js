const fs = require('fs');
let code = fs.readFileSync('app/page.tsx', 'utf8');

const layerCode = `
                      {/* Deployment Timeline Layer */}
                      {isDeploymentActive && (
                        <g>
                          {/* Incident Marker */}
                          <circle cx="200" cy="180" r="10" fill="rgba(239, 68, 68, 0.2)" stroke="#ef4444" strokeWidth="1" className="animate-pulse" />
                          <circle cx="200" cy="180" r="3" fill="#ef4444" />
                          <text x="200" y="165" fill="#ef4444" fontSize="5" textAnchor="middle" className="font-mono bg-black/50">MEDICAL EMERGENCY</text>
                          
                          {/* Medical Team ETA Path */}
                          <path d="M 60,180 Q 130,160 190,180" fill="none" stroke="#f87171" strokeWidth="1.5" strokeDasharray="3" className="animate-[dash_2s_linear_infinite]" />
                          <circle cx="60" cy="180" r="4" fill="#f87171" />
                          <text x="60" y="172" fill="#f87171" fontSize="4" textAnchor="middle" className="font-mono font-bold bg-black/50">MED-01</text>
                          <rect x="110" y="163" width="24" height="8" rx="2" fill="#f87171" />
                          <text x="122" y="169" fill="black" fontSize="4" textAnchor="middle" className="font-mono font-bold">ETA: 45s</text>

                          {/* Security Team ETA Path */}
                          <path d="M 310,120 Q 280,140 210,175" fill="none" stroke="#06b6d4" strokeWidth="1.5" strokeDasharray="3" className="animate-[dash_2s_linear_infinite]" />
                          <circle cx="310" cy="120" r="4" fill="#06b6d4" />
                          <text x="310" y="112" fill="#06b6d4" fontSize="4" textAnchor="middle" className="font-mono font-bold bg-black/50">SEC-04</text>
                          <rect x="250" y="142" width="24" height="8" rx="2" fill="#06b6d4" />
                          <text x="262" y="148" fill="black" fontSize="4" textAnchor="middle" className="font-mono font-bold">ETA: 1m 20s</text>

                          {/* Topography Obstacles / Delays */}
                          <text x="122" y="176" fill="#f87171" fontSize="3" textAnchor="middle" className="font-mono italic bg-black/50">Clear Path</text>
                          <text x="262" y="155" fill="#06b6d4" fontSize="3" textAnchor="middle" className="font-mono italic bg-black/50">Stairwell Delay</text>
                        </g>
                      )}
`;

const energyLayerEndRegex = /\{\/\* Energy Optimization Layer \*\/\}[\s\S]*?Optimize ⚡<\/text>[\s\S]*?<\/g>[\s\S]*?<\/g>[\s\S]*?\)\}/;
const match = code.match(energyLayerEndRegex);

if (match) {
  code = code.replace(match[0], match[0] + '\n' + layerCode);
  fs.writeFileSync('app/page.tsx', code);
  console.log('Successfully patched deployment layer');
} else {
  console.log('Failed to find energy layer');
}
