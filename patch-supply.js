const fs = require('fs');
let code = fs.readFileSync('app/page.tsx', 'utf8');

const supplyComponent = `
            {/* Predictive Supply Chain */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32 }}
              className="bg-[#111] p-6 rounded-lg border border-white/10"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-sm font-medium uppercase tracking-widest flex items-center gap-2 text-white">
                  <PackageSearch className="w-4 h-4 text-[#D4AF37]" />
                  Predictive Supply Chain
                </h2>
                <button 
                  onClick={() => handleQuickAction("Automatically dispatch restocking team to East Concourse Kiosk 4 and VIP Lounge West.")}
                  className="text-[10px] text-black bg-[#D4AF37] px-3 py-1 rounded hover:bg-[#b5952f] transition-colors uppercase tracking-widest font-bold flex items-center gap-1.5"
                  suppressHydrationWarning
                >
                  <Send className="w-3 h-3" /> Auto-Restock
                </button>
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-white/5 border border-white/10 rounded flex justify-between items-center">
                  <div>
                    <div className="flex items-center gap-2">
                      <Coffee className="w-4 h-4 text-orange-400" />
                      <h3 className="text-sm font-medium text-white">East Concourse Kiosk 4</h3>
                    </div>
                    <div className="flex items-center gap-3 mt-1.5">
                      <span className="text-[10px] text-white/40 uppercase tracking-widest font-mono">Item: Bottled Water</span>
                      <span className="text-[10px] font-bold text-red-400 uppercase tracking-widest animate-pulse">Critical: 5% Stock</span>
                    </div>
                  </div>
                  <div className="text-right flex flex-col items-end gap-2">
                    <span className="text-[10px] text-white/60 font-mono">Est. Depletion: 12m</span>
                    <button className="text-[9px] uppercase tracking-widest font-bold text-red-400 hover:text-red-300 transition-colors border border-red-500/30 bg-red-500/10 px-2 py-1 rounded">
                      Dispatch Runner
                    </button>
                  </div>
                </div>

                <div className="p-4 bg-white/5 border border-white/10 rounded flex justify-between items-center">
                  <div>
                    <div className="flex items-center gap-2">
                      <Utensils className="w-4 h-4 text-[#D4AF37]" />
                      <h3 className="text-sm font-medium text-white">VIP Lounge West</h3>
                    </div>
                    <div className="flex items-center gap-3 mt-1.5">
                      <span className="text-[10px] text-white/40 uppercase tracking-widest font-mono">Item: Premium Canapés</span>
                      <span className="text-[10px] font-bold text-yellow-400 uppercase tracking-widest">Warning: 18% Stock</span>
                    </div>
                  </div>
                  <div className="text-right flex flex-col items-end gap-2">
                    <span className="text-[10px] text-white/60 font-mono">Est. Depletion: 35m</span>
                    <button className="text-[9px] uppercase tracking-widest font-bold text-[#D4AF37] hover:text-[#eab308] transition-colors border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-2 py-1 rounded">
                      Dispatch Runner
                    </button>
                  </div>
                </div>

                <div className="p-4 bg-white/5 border border-white/10 rounded flex justify-between items-center">
                  <div>
                    <div className="flex items-center gap-2">
                      <PackageSearch className="w-4 h-4 text-blue-400" />
                      <h3 className="text-sm font-medium text-white">North Gate Merchandise</h3>
                    </div>
                    <div className="flex items-center gap-3 mt-1.5">
                      <span className="text-[10px] text-white/40 uppercase tracking-widest font-mono">Item: Home Jerseys (L)</span>
                      <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Nominal: 62% Stock</span>
                    </div>
                  </div>
                  <div className="text-right flex flex-col items-end gap-2">
                    <span className="text-[10px] text-white/60 font-mono">Est. Depletion: >2h</span>
                  </div>
                </div>
              </div>
            </motion.div>
`;

const targetRegex = /\{\/\* Eco-Sustainability \& Carbon Tracking \*\/\}/;

if (targetRegex.test(code)) {
  code = code.replace(targetRegex, supplyComponent + '\\n\\n            {/* Eco-Sustainability & Carbon Tracking */}');
  fs.writeFileSync('app/page.tsx', code);
  console.log('Successfully patched supply chain');
} else {
  console.log('Failed to find Eco-Sustainability marker');
}
