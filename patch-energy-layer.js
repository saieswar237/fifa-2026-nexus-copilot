const fs = require('fs');
let code = fs.readFileSync('app/page.tsx', 'utf8');

const layerCode = `
                      {/* Energy Optimization Layer */}
                      {isEnergyActive && (
                        <g>
                          {/* High Energy Zone 1 (Lighting) */}
                          <circle cx="90" cy="80" r="30" fill="rgba(234, 179, 8, 0.2)" stroke="#eab308" strokeWidth="1" strokeDasharray="4" className="animate-[spin_10s_linear_infinite]" />
                          <circle cx="90" cy="80" r="15" fill="rgba(234, 179, 8, 0.3)" />
                          <text x="90" y="70" fill="#eab308" fontSize="5" textAnchor="middle" className="font-mono bg-black/50">NORTH-WEST CONCOURSE</text>
                          <text x="90" y="77" fill="#eab308" fontSize="6" textAnchor="middle" className="font-mono font-bold">120 kW</text>
                          <g onClick={() => handleQuickAction("Optimize lighting levels and HVAC in North-West Concourse.")} className="cursor-pointer group">
                            <rect x="70" y="82" width="40" height="12" rx="2" fill="#eab308" className="group-hover:fill-yellow-400 transition-colors" />
                            <text x="90" y="90" fill="#000" fontSize="4" textAnchor="middle" className="font-mono font-bold uppercase tracking-widest">Optimize ⚡</text>
                          </g>

                          {/* High Energy Zone 2 (Cooling) */}
                          <circle cx="310" cy="180" r="35" fill="rgba(234, 179, 8, 0.2)" stroke="#eab308" strokeWidth="1" strokeDasharray="4" className="animate-[spin_12s_linear_infinite]" />
                          <circle cx="310" cy="180" r="20" fill="rgba(234, 179, 8, 0.3)" />
                          <text x="310" y="168" fill="#eab308" fontSize="5" textAnchor="middle" className="font-mono bg-black/50">SOUTH-EAST PLAZA</text>
                          <text x="310" y="175" fill="#eab308" fontSize="6" textAnchor="middle" className="font-mono font-bold">185 kW</text>
                          <g onClick={() => handleQuickAction("Dim non-essential lighting and adjust cooling in South-East Plaza.")} className="cursor-pointer group">
                            <rect x="290" y="182" width="40" height="12" rx="2" fill="#eab308" className="group-hover:fill-yellow-400 transition-colors" />
                            <text x="310" y="190" fill="#000" fontSize="4" textAnchor="middle" className="font-mono font-bold uppercase tracking-widest">Optimize ⚡</text>
                          </g>
                        </g>
                      )}
`;

const securityLayerEndRegex = /\{\/\* Security Bots Layer \*\/\}[\s\S]*?UNAUTHORIZED ACCESS<\/text>[\s\S]*?<\/g>[\s\S]*?\)\}/;
const match = code.match(securityLayerEndRegex);

if (match) {
  code = code.replace(match[0], match[0] + '\\n' + layerCode);
  fs.writeFileSync('app/page.tsx', code);
  console.log('Successfully patched energy layer');
} else {
  console.log('Failed to find security layer');
}
