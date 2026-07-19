const fs = require('fs');
let code = fs.readFileSync('app/page.tsx', 'utf8');

const toReplace = [
  /setIsEnergyActive\(false\); \}/g,
  /setIsEnergyActive\(false\); setIsDeploymentActive\(false\); \}/g // just in case
];

code = code.replace(/setIsEnergyActive\(false\); \}/g, 'setIsEnergyActive(false); setIsDeploymentActive(false); }');

// Add the new button
const energyButtonRegex = /<button[\s\S]*?\{isEnergyActive \? "Hide Energy" : "Energy Ops"\}[\s\S]*?<\/button>/;
const match = code.match(energyButtonRegex);

if (match) {
  const deploymentButton = `                      <button 
                        onClick={() => { setIsDeploymentActive(!isDeploymentActive); setIsEnergyActive(false); setIsSecurityActive(false); setIsEvacuationActive(false); setIsAccessibilityActive(false); setIsLostFoundActive(false); setIsConcourseActive(false); setIsVipHeatmapActive(false); setSelectedAmenity(null); }}
                        className={\`px-3 py-1.5 rounded text-[10px] uppercase tracking-widest transition-colors flex items-center gap-1.5 border font-bold \${isDeploymentActive ? "bg-indigo-500/20 text-indigo-400 border-indigo-500/50" : "bg-white/5 text-white/60 border-white/10 hover:bg-white/10"}\`}
                        suppressHydrationWarning
                      >
                        <Zap className="w-3 h-3" />
                        {isDeploymentActive ? "Hide Timelines" : "Deployment ETA"}
                      </button>`;
  
  code = code.replace(match[0], match[0] + '\n' + deploymentButton);
  fs.writeFileSync('app/page.tsx', code);
  console.log('Successfully patched deployment buttons');
} else {
  console.log('Failed to find energy button');
}
