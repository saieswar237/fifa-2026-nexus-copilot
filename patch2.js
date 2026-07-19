const fs = require('fs');
let code = fs.readFileSync('app/page.tsx', 'utf8');

const modalCode = `
      {/* Video Incident Modal */}
      {selectedVideoIncident && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full max-w-4xl bg-[#0a0a0a] rounded-lg border border-white/10 shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Modal Header */}
            <div className="flex justify-between items-center p-4 border-b border-white/10 bg-black/50">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-red-500/10 flex items-center justify-center border border-red-500/20">
                  <Video className="w-4 h-4 text-red-500" />
                </div>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-widest text-white flex items-center gap-2">
                    Live Security Feed
                    <span className="flex h-2 w-2 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                    </span>
                  </h3>
                  <p className="text-[10px] text-white/50 font-mono mt-0.5">{selectedVideoIncident.videoLocation || "Unknown Location"}</p>
                </div>
              </div>
              <button 
                onClick={() => setSelectedVideoIncident(null)}
                className="p-2 text-white/50 hover:text-white bg-white/5 hover:bg-white/10 rounded transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            {/* Simulated Video Feed Area */}
            <div className="relative aspect-video bg-[#050505] overflow-hidden flex items-center justify-center border-b border-white/10 group">
              {/* Static Noise Overlay */}
              <div className="absolute inset-0 opacity-[0.03] mix-blend-screen pointer-events-none" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')" }}></div>
              
              {/* Scanlines Overlay */}
              <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))", backgroundSize: "100% 4px, 3px 100%" }}></div>
              
              {/* Fake Video Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-[url('https://picsum.photos/seed/stadium/1280/720')] bg-cover bg-center grayscale opacity-60">
                 <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
                 
                 {/* Crosshairs & Target Boxes */}
                 <div className="absolute top-1/4 left-1/4 w-32 h-32 border border-red-500/50 bg-red-500/10 pointer-events-none" />
                 <div className="absolute top-1/4 left-1/4 -mt-6 ml-2 text-[10px] text-red-400 font-mono">CONGESTION ZONE [92%]</div>
                 
                 <div className="absolute bottom-1/4 right-1/3 w-24 h-24 border border-emerald-500/50 bg-emerald-500/10 pointer-events-none" />
                 <div className="absolute bottom-1/4 right-1/3 -mt-6 ml-2 text-[10px] text-emerald-400 font-mono">FLOW RATE [NOMINAL]</div>
              </div>
              
              {/* HUD Elements */}
              <div className="absolute top-4 left-4 flex flex-col gap-1 pointer-events-none">
                <span className="text-[10px] font-mono text-white/80 drop-shadow-md">REC [1080p 60FPS]</span>
                <span className="text-[10px] font-mono text-white/80 drop-shadow-md">CAM_ID: {selectedVideoIncident.id}-NEXUS</span>
              </div>
              
              <div className="absolute bottom-4 left-4 flex flex-col gap-1 pointer-events-none">
                <span className="text-[10px] font-mono text-white/80 drop-shadow-md">N 32° 44' 52.8"</span>
                <span className="text-[10px] font-mono text-white/80 drop-shadow-md">W 97° 5' 34.3"</span>
              </div>
              
              <div className="absolute bottom-4 right-4 pointer-events-none">
                <span className="text-[12px] font-mono text-white drop-shadow-md">2026-07-19 19:42:05 UTC</span>
              </div>
              
              {/* Controls Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                <button className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white backdrop-blur-md transition-all">
                  <Play className="w-5 h-5 ml-1" />
                </button>
              </div>
            </div>
            
            {/* Modal Footer / Details */}
            <div className="p-5 bg-[#0a0a0a]">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="sm:col-span-2 space-y-2">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37] flex items-center gap-1.5">
                    <Info className="w-3 h-3" /> Incident Details
                  </h4>
                  <p className="text-sm text-white/80 leading-relaxed font-serif">
                    {selectedVideoIncident.message}
                  </p>
                </div>
                <div className="space-y-4">
                   <div>
                     <h4 className="text-[9px] uppercase tracking-widest text-white/40 mb-1">Detected At</h4>
                     <p className="text-xs text-white font-mono">{selectedVideoIncident.time}</p>
                   </div>
                   <div>
                     <h4 className="text-[9px] uppercase tracking-widest text-white/40 mb-1">Status</h4>
                     <span className="text-[10px] px-2 py-0.5 bg-red-500/20 text-red-400 rounded border border-red-500/20 font-mono">
                       ACTION REQUIRED
                     </span>
                   </div>
                </div>
              </div>
              <div className="mt-5 pt-4 border-t border-white/10 flex justify-end gap-3">
                <button 
                  onClick={() => handleQuickAction(\`Analyze camera feed for \${selectedVideoIncident.videoLocation} and suggest immediate routing actions.\`)}
                  className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded text-xs font-medium text-white transition-colors flex items-center gap-2"
                >
                  <Bot className="w-4 h-4" />
                  Analyze with AI
                </button>
                <button 
                  onClick={() => setSelectedVideoIncident(null)}
                  className="px-4 py-2 bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 border border-[#D4AF37]/30 rounded text-xs font-bold uppercase tracking-widest text-[#D4AF37] transition-colors"
                >
                  Acknowledge
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
`;

const targetRegex = /(<\/div>\s*<\/div>\s*<\/div>\s*<\/div>\s*<\/div>\s*\);)/;

const match = code.match(targetRegex);
if (match) {
  code = code.replace(match[0], modalCode + match[0]);
  fs.writeFileSync('app/page.tsx', code);
  console.log('Success');
} else {
  // Let's try to match from line 978 to 982 manually
  const alternativeRegex = /(<\/form>\s*<\/div>\s*<\/motion.div>\s*<\/div>\s*<\/div>\s*<\/div>\s*\);)/;
  const match2 = code.match(alternativeRegex);
  if (match2) {
    code = code.replace(match2[0], modalCode + match2[0]);
    fs.writeFileSync('app/page.tsx', code);
    console.log('Success with Alternative');
  } else {
    console.log('Regex Target not found');
  }
}
