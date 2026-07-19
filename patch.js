const fs = require('fs');
let code = fs.readFileSync('app/page.tsx', 'utf8');

const targetRegex = /\{activeAlerts\.map\(alert => \([\s\S]*?\}\)\)/;

const replacement = `                {activeAlerts.map(alert => (
                  <div key={alert.id} className={\`p-4 rounded border-l-2 flex gap-3 relative overflow-hidden group \${
                    alert.type === 'weather'
                      ? 'bg-blue-500/5 border-l-blue-400 border-y-transparent border-r-transparent'
                      : alert.type === 'predictive' 
                      ? 'bg-purple-500/5 border-l-purple-500 border-y-transparent border-r-transparent'
                      : alert.type === 'warning' 
                      ? 'bg-[#D4AF37]/5 border-l-[#D4AF37] border-y-transparent border-r-transparent'
                      : 'bg-white/5 border-l-white/20 border-y-transparent border-r-transparent'
                  }\`}>
                    <div className="shrink-0 mt-0.5 z-10 relative">
                      {alert.type === 'weather' ? <CloudRain className="w-4 h-4 text-blue-400" /> : alert.type === 'predictive' ? <Bot className="w-4 h-4 text-purple-500" /> : alert.type === 'warning' ? <AlertTriangle className="w-4 h-4 text-[#D4AF37]" /> : <Info className="w-4 h-4 text-white/40" />}
                    </div>
                    <div className="z-10 relative flex-1">
                      <p className="text-xs text-white/80 leading-relaxed font-serif italic">
                        {alert.message}
                      </p>
                      <div className="flex justify-between items-center mt-2">
                        <span className="text-[10px] text-white/40 font-mono block">{alert.time}</span>
                        {alert.hasVideo && (
                          <button 
                            onClick={() => setSelectedVideoIncident(alert)}
                            className="text-[9px] uppercase tracking-widest flex items-center gap-1.5 px-2 py-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded text-white/80 transition-colors"
                          >
                            <Cctv className="w-3 h-3 text-red-400 animate-pulse" />
                            View Footage
                          </button>
                        )}
                      </div>
                    </div>
                    {alert.hasVideo && (
                      <div className="absolute inset-0 bg-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                    )}
                  </div>
                ))}`;

if (targetRegex.test(code)) {
  code = code.replace(targetRegex, replacement);
  fs.writeFileSync('app/page.tsx', code);
  console.log('Success');
} else {
  console.log('Regex Target not found');
}
