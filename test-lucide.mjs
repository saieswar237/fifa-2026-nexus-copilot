import * as lucide from 'lucide-react';
const icons = ['Users', 'AlertTriangle', 'TramFront', 'Zap', 'Send', 'Bot', 'ShieldAlert', 'Globe', 'Megaphone', 'Map', 'Loader2', 'Info', 'Droplet', 'Shield', 'Activity', 'Navigation', 'BarChart3', 'Bus', 'Train', 'Route', 'Accessibility', 'Leaf', 'Recycle', 'Factory', 'CloudRain', 'ThermometerSun', 'Umbrella', 'Search', 'Archive', 'PackageSearch', 'Badge', 'Utensils', 'Smartphone', 'Coffee', 'Navigation2'];
for (const icon of icons) {
  if (!lucide[icon]) {
    console.log("MISSING:", icon);
  }
}
console.log("Done checking.");
