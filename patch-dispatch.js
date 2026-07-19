const fs = require('fs');
let code = fs.readFileSync('app/page.tsx', 'utf8');

code = code.replace(
  '<button className="text-[9px] uppercase tracking-widest font-bold text-red-400 hover:text-red-300 transition-colors border border-red-500/30 bg-red-500/10 px-2 py-1 rounded">',
  '<button onClick={() => handleQuickAction("Dispatch runner to East Concourse Kiosk 4 with 2 pallets of Bottled Water.")} className="text-[9px] uppercase tracking-widest font-bold text-red-400 hover:text-red-300 transition-colors border border-red-500/30 bg-red-500/10 px-2 py-1 rounded">'
);

code = code.replace(
  '<button className="text-[9px] uppercase tracking-widest font-bold text-[#D4AF37] hover:text-[#eab308] transition-colors border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-2 py-1 rounded">',
  '<button onClick={() => handleQuickAction("Dispatch runner to VIP Lounge West with backup stock of Premium Canapés.")} className="text-[9px] uppercase tracking-widest font-bold text-[#D4AF37] hover:text-[#eab308] transition-colors border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-2 py-1 rounded">'
);

fs.writeFileSync('app/page.tsx', code);
console.log('Fixed');
