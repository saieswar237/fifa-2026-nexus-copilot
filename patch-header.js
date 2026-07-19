const fs = require('fs');
let code = fs.readFileSync('app/page.tsx', 'utf8');

const targetHeader = `            <div className="p-4 border-b border-white/10 flex items-center justify-between bg-transparent gap-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded flex items-center justify-center shrink-0 bg-[#D4AF37]">
                  <Bot className="w-5 h-5 text-black" />
                </div>
                <div>
                  <h3 className="text-[11px] font-bold uppercase tracking-widest text-white">Nexus Copilot</h3>
                  <p className="text-[9px] text-white/40 font-mono mt-0.5">GEN-AI OPERATIONAL SUPPORT</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setIsGlobalSupportActive(!isGlobalSupportActive)}
                  className={\`flex items-center gap-1.5 px-3 py-1 rounded border text-[10px] uppercase tracking-widest font-bold transition-colors \${isGlobalSupportActive ? 'bg-blue-500/20 text-blue-400 border-blue-500/50' : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10'}\`}
                  suppressHydrationWarning
                >
                  <Globe className="w-3 h-3" />
                  {isGlobalSupportActive ? 'Global: ON' : 'Global: OFF'}
                </button>
                <span className="text-[9px] px-2 py-0.5 bg-white/10 rounded text-white/60 font-mono hidden sm:block">SYSTEM: ONLINE</span>
              </div>
            </div>`;

const newHeader = targetHeader + `
            <div className="px-4 py-2 border-b border-white/10 flex items-center gap-2 flex-wrap bg-black/40">
                <button 
                  onClick={toggleLiveAPI}
                  className={\`flex items-center gap-1.5 px-2 py-1 rounded border text-[9px] uppercase tracking-widest font-bold transition-colors \${isLiveActive ? 'bg-red-500/20 text-red-400 border-red-500/50 animate-pulse' : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10'}\`}
                  suppressHydrationWarning
                >
                  <Mic className="w-3 h-3" />
                  {isLiveActive ? 'Live Active' : 'Live Voice'}
                </button>
                <button 
                  onClick={() => setUseSearch(!useSearch)}
                  className={\`flex items-center gap-1.5 px-2 py-1 rounded border text-[9px] uppercase tracking-widest font-bold transition-colors \${useSearch ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/50' : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10'}\`}
                  suppressHydrationWarning
                >
                  <Search className="w-3 h-3" />
                  {useSearch ? 'Search ON' : 'Web Search'}
                </button>
                <button 
                  onClick={() => setUseMaps(!useMaps)}
                  className={\`flex items-center gap-1.5 px-2 py-1 rounded border text-[9px] uppercase tracking-widest font-bold transition-colors \${useMaps ? 'bg-indigo-500/20 text-indigo-400 border-indigo-500/50' : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10'}\`}
                  suppressHydrationWarning
                >
                  <MapPin className="w-3 h-3" />
                  {useMaps ? 'Maps ON' : 'Google Maps'}
                </button>
                <button 
                  onClick={() => setUseFastMode(!useFastMode)}
                  className={\`flex items-center gap-1.5 px-2 py-1 rounded border text-[9px] uppercase tracking-widest font-bold transition-colors \${useFastMode ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50' : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10'}\`}
                  suppressHydrationWarning
                >
                  <Zap className="w-3 h-3" />
                  {useFastMode ? 'Fast Mode' : 'Standard'}
                </button>
                <button 
                  onClick={() => setUseThinking(!useThinking)}
                  className={\`flex items-center gap-1.5 px-2 py-1 rounded border text-[9px] uppercase tracking-widest font-bold transition-colors \${useThinking ? 'bg-purple-500/20 text-purple-400 border-purple-500/50' : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10'}\`}
                  suppressHydrationWarning
                >
                  <Brain className="w-3 h-3" />
                  {useThinking ? 'High Thinking' : 'Normal'}
                </button>
            </div>`;

if (code.includes(targetHeader)) {
  code = code.replace(targetHeader, newHeader);
  fs.writeFileSync('app/page.tsx', code);
  console.log('Fixed');
} else {
  console.log('Target not found');
}
