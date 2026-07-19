const fs = require('fs');
let code = fs.readFileSync('app/page.tsx', 'utf8');

const taskingComponent = `
            {/* On-Field Tasking */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28 }}
              className="bg-[#111] p-6 rounded-lg border border-white/10"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-sm font-medium uppercase tracking-widest flex items-center gap-2 text-white">
                  <Badge className="w-4 h-4 text-[#D4AF37]" />
                  On-Field Tasking
                </h2>
                <button 
                  onClick={() => handleQuickAction("Assign security team to clear debris in North sector and medical to standby at Gate A.")}
                  className="text-[10px] text-black bg-[#D4AF37] px-3 py-1 rounded hover:bg-[#b5952f] transition-colors uppercase tracking-widest font-bold"
                  suppressHydrationWarning
                >
                  Auto-Dispatch
                </button>
              </div>

              <div className="space-y-4">
                {/* Task 1 */}
                <div className="p-4 bg-white/5 border border-white/10 rounded flex flex-col sm:flex-row justify-between gap-4 group hover:border-[#D4AF37]/30 transition-colors">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[9px] font-bold uppercase tracking-widest text-[#D4AF37] border border-[#D4AF37]/30 px-2 py-0.5 rounded bg-[#D4AF37]/10">Priority: High</span>
                      <span className="text-[9px] font-mono text-white/40 uppercase tracking-widest">Zone: North Sector</span>
                    </div>
                    <h3 className="text-sm font-medium text-white mb-1">Clear Debris & Barrier Setup</h3>
                    <p className="text-xs text-white/60 font-serif italic">Redirecting flow to Gate A. Await further instructions.</p>
                  </div>
                  <div className="flex sm:flex-col items-end justify-between gap-2">
                     <div className="flex items-center gap-2">
                       <div className="w-6 h-6 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-[8px] text-white/80 font-mono">U1</div>
                       <div className="w-6 h-6 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-[8px] -ml-4 text-white/80 font-mono">U2</div>
                     </div>
                     <button className="text-[9px] uppercase tracking-widest font-bold text-[#D4AF37] hover:text-white transition-colors flex items-center gap-1 opacity-50 group-hover:opacity-100">
                       <Send className="w-3 h-3" /> Push Update
                     </button>
                  </div>
                </div>

                {/* Task 2 */}
                <div className="p-4 bg-white/5 border border-white/10 rounded flex flex-col sm:flex-row justify-between gap-4 group hover:border-red-500/30 transition-colors">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[9px] font-bold uppercase tracking-widest text-red-400 border border-red-500/30 px-2 py-0.5 rounded bg-red-500/10 animate-pulse">Priority: Critical</span>
                      <span className="text-[9px] font-mono text-white/40 uppercase tracking-widest">Zone: East Gate</span>
                    </div>
                    <h3 className="text-sm font-medium text-white mb-1">Crowd Control & Redirect</h3>
                    <p className="text-xs text-white/60 font-serif italic">Severe congestion. Direct fans to North Metro.</p>
                  </div>
                  <div className="flex sm:flex-col items-end justify-between gap-2">
                     <div className="flex items-center gap-2">
                       <div className="w-6 h-6 rounded-full bg-red-500/20 border border-red-500/30 flex items-center justify-center text-[8px] text-red-400 font-mono">S1</div>
                       <div className="w-6 h-6 rounded-full bg-red-500/20 border border-red-500/30 flex items-center justify-center text-[8px] -ml-4 text-red-400 font-mono">S2</div>
                       <div className="w-6 h-6 rounded-full bg-red-500/20 border border-red-500/30 flex items-center justify-center text-[8px] -ml-4 text-red-400 font-mono">S3</div>
                     </div>
                     <button className="text-[9px] uppercase tracking-widest font-bold text-red-400 hover:text-red-300 transition-colors flex items-center gap-1 opacity-50 group-hover:opacity-100">
                       <Send className="w-3 h-3" /> Push Update
                     </button>
                  </div>
                </div>
              </div>
            </motion.div>
`;

const targetRegex = /\{\/\* Transit Logistics \& Outflow Plan \*\/\}/;

if (targetRegex.test(code)) {
  code = code.replace(targetRegex, taskingComponent + '\n\n            {/* Transit Logistics & Outflow Plan */}');
  fs.writeFileSync('app/page.tsx', code);
  console.log('Success');
} else {
  console.log('Regex Target not found');
}
