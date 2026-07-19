const fs = require('fs');
let code = fs.readFileSync('app/page.tsx', 'utf8');

// Replace onClick functions to include setIsEnergyActive(false)
code = code.replace(/setIsConcourseActive\(false\); setIsLostFoundActive\(false\); setIsAccessibilityActive\(false\); setIsEvacuationActive\(false\); setSelectedAmenity\(null\); setIsSecurityActive\(false\); \}/g, 'setIsConcourseActive(false); setIsLostFoundActive(false); setIsAccessibilityActive(false); setIsEvacuationActive(false); setSelectedAmenity(null); setIsSecurityActive(false); setIsEnergyActive(false); }');
code = code.replace(/setIsLostFoundActive\(false\); setIsAccessibilityActive\(false\); setIsEvacuationActive\(false\); setSelectedAmenity\(null\); setIsSecurityActive\(false\); \}/g, 'setIsLostFoundActive(false); setIsAccessibilityActive(false); setIsEvacuationActive(false); setSelectedAmenity(null); setIsSecurityActive(false); setIsEnergyActive(false); }');
code = code.replace(/setIsAccessibilityActive\(false\); setIsEvacuationActive\(false\); setIsConcourseActive\(false\); setIsSecurityActive\(false\); \}/g, 'setIsAccessibilityActive(false); setIsEvacuationActive(false); setIsConcourseActive(false); setIsSecurityActive(false); setIsEnergyActive(false); }');
code = code.replace(/setIsEvacuationActive\(false\); setIsLostFoundActive\(false\); setIsConcourseActive\(false\); setIsSecurityActive\(false\); \}/g, 'setIsEvacuationActive(false); setIsLostFoundActive(false); setIsConcourseActive(false); setIsSecurityActive(false); setIsEnergyActive(false); }');
code = code.replace(/setIsAccessibilityActive\(false\); setIsLostFoundActive\(false\); setIsConcourseActive\(false\); setIsSecurityActive\(false\); \}/g, 'setIsAccessibilityActive(false); setIsLostFoundActive(false); setIsConcourseActive(false); setIsSecurityActive(false); setIsEnergyActive(false); }');
code = code.replace(/setIsEvacuationActive\(false\); setIsAccessibilityActive\(false\); setIsLostFoundActive\(false\); setIsConcourseActive\(false\); setIsVipHeatmapActive\(false\); setSelectedAmenity\(null\); \}/g, 'setIsEvacuationActive(false); setIsAccessibilityActive(false); setIsLostFoundActive(false); setIsConcourseActive(false); setIsVipHeatmapActive(false); setSelectedAmenity(null); setIsEnergyActive(false); }');


// Find the end of the button group
const securityButtonRegex = /<button[\s\S]*?\{isSecurityActive \? "Hide Security" : "AI Security"\}[\s\S]*?<\/button>/;
const match = code.match(securityButtonRegex);

if (match) {
  const energyButton = `                      <button 
                        onClick={() => { setIsEnergyActive(!isEnergyActive); setIsSecurityActive(false); setIsEvacuationActive(false); setIsAccessibilityActive(false); setIsLostFoundActive(false); setIsConcourseActive(false); setIsVipHeatmapActive(false); setSelectedAmenity(null); }}
                        className={\`px-3 py-1.5 rounded text-[10px] uppercase tracking-widest transition-colors flex items-center gap-1.5 border font-bold \${isEnergyActive ? "bg-green-500/20 text-green-400 border-green-500/50" : "bg-white/5 text-white/60 border-white/10 hover:bg-white/10"}\`}
                        suppressHydrationWarning
                      >
                        <Zap className="w-3 h-3" />
                        {isEnergyActive ? "Hide Energy" : "Energy Ops"}
                      </button>`;
  
  code = code.replace(match[0], match[0] + '\\n' + energyButton);
  fs.writeFileSync('app/page.tsx', code);
  console.log('Successfully patched buttons');
} else {
  console.log('Failed to find security button');
}
