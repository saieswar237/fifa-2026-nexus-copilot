'use client';

import React, { useState, useRef, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Cell, Legend 
} from 'recharts';
import { 
  Users, AlertTriangle, TramFront, Zap, Send, Bot, ShieldAlert, 
  Globe, Megaphone, Map as MapIcon, Loader2, Info, Droplet, Shield, Activity, Navigation, BarChart3, Bus, Train, Route, Accessibility, Leaf, Recycle, Factory, CloudRain, ThermometerSun, Umbrella, Search, Archive, PackageSearch, Badge, Utensils, Smartphone, Coffee, Navigation2, Video, Cctv, X, Maximize, Play
} from 'lucide-react';
import { motion } from 'motion/react';
import ReactMarkdown from 'react-markdown';

// Mock Data
const crowdData = [
  { sector: 'North', density: 85, capacity: 100 },
  { sector: 'South', density: 45, capacity: 100 },
  { sector: 'East', density: 92, capacity: 100 },
  { sector: 'West', density: 60, capacity: 100 },
  { sector: 'VIP', density: 30, capacity: 100 },
];

const resourceData = [
  { sector: 'North', medical: 2, water: 4, security: 12 },
  { sector: 'South', medical: 1, water: 3, security: 8 },
  { sector: 'East', medical: 3, water: 5, security: 15 },
  { sector: 'West', medical: 1, water: 4, security: 10 },
  { sector: 'VIP', medical: 1, water: 2, security: 6 },
];

const activeAlerts = [
  { id: 4, type: 'weather', message: 'Squall line approaching. Updating crowd plans: suggesting indoor refuge at Concourses B and C.', time: 'LIVE METEOROLOGY', hasVideo: false },
  { id: 3, type: 'predictive', message: 'Predictive Surge: East Concourse expected to reach 98% density in 15 mins based on historical half-time flow.', time: 'PREDICTIVE (+15m)', hasVideo: false },
  { id: 1, type: 'warning', message: 'High congestion detected at East Gate. Recommend redirecting foot traffic to North Gate.', time: '2 mins ago', hasVideo: true, videoLocation: 'East Gate - Cam 04' },
  { id: 2, type: 'info', message: 'Shuttle Bus Route B experiencing 10-minute delays.', time: '5 mins ago', hasVideo: true, videoLocation: 'Transit Hub - Cam 12' },
];

const transitData = {
  shuttles: [
    { route: 'A (Downtown)', wait: 5, load: 45, status: 'nominal', coords: '19.301, -99.148' },
    { route: 'B (Airport)', wait: 15, load: 92, status: 'warning', coords: '19.305, -99.155' },
    { route: 'C (Park & Ride)', wait: 2, load: 15, status: 'nominal', coords: '19.298, -99.151' },
  ],
  subways: [
    { station: 'Stadium North Metro', wait: 12, status: 'nominal' },
    { station: 'Stadium South Metro', wait: 4, status: 'nominal' },
  ]
};

export default function Dashboard() {
  const [isMounted, setIsMounted] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatHistory, setChatHistory] = useState([
    { role: 'assistant', content: 'System online. I am your FIFA 2026 Nexus Copilot. How can I assist with stadium operations, crowd management, or multilingual support today?' }
  ]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeView, setActiveView] = useState<'chart' | 'map'>('chart');
  const [isEvacuationActive, setIsEvacuationActive] = useState(false);
  const [isAccessibilityActive, setIsAccessibilityActive] = useState(false);
  const [isLostFoundActive, setIsLostFoundActive] = useState(false);
  const [isConcourseActive, setIsConcourseActive] = useState(false);
  const [isVipHeatmapActive, setIsVipHeatmapActive] = useState(false);
  const [isSecurityActive, setIsSecurityActive] = useState(false);
  const [isEnergyActive, setIsEnergyActive] = useState(false);
  const [isDeploymentActive, setIsDeploymentActive] = useState(false);
  const [isGlobalSupportActive, setIsGlobalSupportActive] = useState(false);
  const [selectedAmenity, setSelectedAmenity] = useState<{name: string, occ: string, wait: string, type: string} | null>(null);
  const [selectedVideoIncident, setSelectedVideoIncident] = useState<any>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMounted(true);
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, isGenerating]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!chatInput.trim() || isGenerating) return;

    let userMessage = chatInput.trim();
    if (isGlobalSupportActive) {
      userMessage += "\n\n[SYSTEM: GLOBAL SUPPORT ACTIVE] Please ensure all PA announcements and staff tasking directions generated in your response are dynamically translated and provided in English, Spanish, and French.";
    }
    setChatInput('');
    setChatHistory(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsGenerating(true);

    try {
      const res = await fetch('/api/gemini/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: userMessage })
      });
      
      const data = await res.json();
      
      if (data.error) {
        throw new Error(data.error);
      }
      
      setChatHistory(prev => [...prev, { role: 'assistant', content: data.text }]);
    } catch (error) {
      console.error(error);
      setChatHistory(prev => [...prev, { role: 'assistant', content: 'Error connecting to operations AI. Please try again.' }]);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleQuickAction = (prompt: string) => {
    setChatInput(prompt);
  };

  if (!isMounted) {
    return <div className="min-h-screen bg-[#050505]" />;
  }

  return (
    <div className="min-h-screen bg-[#050505] text-[#e0e0e0] font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-[#0a0a0a] p-6 rounded-lg border border-white/10"
        >
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-white flex items-center gap-2">
              <ShieldAlert className="w-6 h-6 text-[#D4AF37]" />
              FIFA 2026 Nexus
            </h1>
            <p className="text-[10px] uppercase tracking-widest text-[#D4AF37] mt-1 font-medium">Intelligent Stadium Operations & Crowd Management</p>
          </div>
          <div className="mt-4 sm:mt-0 flex items-center gap-3">
            <span className="flex items-center gap-1.5 px-3 py-1 bg-white/5 text-white/80 rounded border border-white/10 text-[10px] uppercase tracking-widest font-bold">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
              AI Copilot Active
            </span>
          </div>
        </motion.header>

        {/* KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          <KpiCard title="Current Attendance" value="68,452" icon={<Users className="w-5 h-5 text-white/60" />} trend="85% Capacity" />
          <KpiCard title="Active Incidents" value="2" icon={<AlertTriangle className="w-5 h-5 text-[#D4AF37]" />} trend="Requires attention" />
          <KpiCard title="Transit Load" value="High" icon={<TramFront className="w-5 h-5 text-white/60" />} trend="Peak arriving" />
          <KpiCard title="Energy Efficiency" value="420kW" icon={<Zap className="w-5 h-5 text-amber-500" />} trend="-15% usage" />
          <KpiCard title="Carbon Offset" value="1.2t" icon={<Leaf className="w-5 h-5 text-emerald-500" />} trend="On track" />
          <KpiCard title="Local Weather" value="28°C" icon={<CloudRain className="w-5 h-5 text-blue-400" />} trend="Rain approaching" />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Column: Visuals & Alerts */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Crowd Density & Evacuation Map */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-[#111] p-6 rounded-lg border border-white/10"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-sm font-medium uppercase tracking-widest flex items-center gap-2 text-white">
                  <MapIcon className="w-4 h-4 text-[#D4AF37]" />
                  Crowd Density & Evacuation
                </h2>
                <div className="flex items-center gap-2">
                  <div className="flex bg-white/5 border border-white/10 rounded p-0.5">
                    <button 
                      onClick={() => setActiveView('chart')}
                      className={`px-3 py-1 rounded text-[10px] uppercase tracking-widest transition-colors flex items-center gap-1.5 ${activeView === 'chart' ? 'bg-[#D4AF37] text-black font-bold' : 'text-white/60 hover:text-white'}`}
                      suppressHydrationWarning
                    >
                      <BarChart3 className="w-3 h-3" /> Chart
                    </button>
                    <button 
                      onClick={() => setActiveView('map')}
                      className={`px-3 py-1 rounded text-[10px] uppercase tracking-widest transition-colors flex items-center gap-1.5 ${activeView === 'map' ? 'bg-[#D4AF37] text-black font-bold' : 'text-white/60 hover:text-white'}`}
                      suppressHydrationWarning
                    >
                      <MapIcon className="w-3 h-3" /> Map
                    </button>
                  </div>
                  {activeView === 'map' && (
                    <div className="flex items-center gap-2 flex-wrap">
                      <button 
                        onClick={() => { setIsVipHeatmapActive(!isVipHeatmapActive); setIsConcourseActive(false); setIsLostFoundActive(false); setIsAccessibilityActive(false); setIsEvacuationActive(false); setSelectedAmenity(null); setIsSecurityActive(false); setIsEnergyActive(false); setIsDeploymentActive(false); }}
                        className={`px-3 py-1.5 rounded text-[10px] uppercase tracking-widest transition-colors flex items-center gap-1.5 border font-bold ${isVipHeatmapActive ? 'bg-amber-500/20 text-amber-500 border-amber-500/50' : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10'}`}
                        suppressHydrationWarning
                      >
                        <Users className="w-3 h-3" />
                        {isVipHeatmapActive ? 'Hide Heatmap' : 'VIP Heatmap'}
                      </button>
                      <button 
                        onClick={() => { setIsConcourseActive(!isConcourseActive); setIsLostFoundActive(false); setIsAccessibilityActive(false); setIsEvacuationActive(false); setSelectedAmenity(null); setIsSecurityActive(false); setIsEnergyActive(false); setIsDeploymentActive(false); }}
                        className={`px-3 py-1.5 rounded text-[10px] uppercase tracking-widest transition-colors flex items-center gap-1.5 border font-bold ${isConcourseActive ? 'bg-orange-500/20 text-orange-400 border-orange-500/50' : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10'}`}
                        suppressHydrationWarning
                      >
                        <MapIcon className="w-3 h-3" />
                        {isConcourseActive ? 'Stadium' : 'Zoom East'}
                      </button>
                      <button 
                        onClick={() => { setIsLostFoundActive(!isLostFoundActive); setIsAccessibilityActive(false); setIsEvacuationActive(false); setIsConcourseActive(false); setIsSecurityActive(false); setIsEnergyActive(false); setIsDeploymentActive(false); }}
                        className={`px-3 py-1.5 rounded text-[10px] uppercase tracking-widest transition-colors flex items-center gap-1.5 border font-bold ${isLostFoundActive ? 'bg-purple-500/20 text-purple-400 border-purple-500/50' : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10'}`}
                        suppressHydrationWarning
                      >
                        <Search className="w-3 h-3" />
                        {isLostFoundActive ? 'Hide Items' : 'Lost & Found'}
                      </button>
                      <button 
                        onClick={() => { setIsAccessibilityActive(!isAccessibilityActive); setIsEvacuationActive(false); setIsLostFoundActive(false); setIsConcourseActive(false); setIsSecurityActive(false); setIsEnergyActive(false); setIsDeploymentActive(false); }}
                        className={`px-3 py-1.5 rounded text-[10px] uppercase tracking-widest transition-colors flex items-center gap-1.5 border font-bold ${isAccessibilityActive ? 'bg-blue-500/20 text-blue-400 border-blue-500/50' : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10'}`}
                        suppressHydrationWarning
                      >
                        <Accessibility className="w-3 h-3" />
                        {isAccessibilityActive ? 'Hide Access' : 'Accessibility'}
                      </button>
                      <button 
                        onClick={() => { setIsEvacuationActive(!isEvacuationActive); setIsAccessibilityActive(false); setIsLostFoundActive(false); setIsConcourseActive(false); setIsSecurityActive(false); setIsEnergyActive(false); setIsDeploymentActive(false); }}
                        className={`px-3 py-1.5 rounded text-[10px] uppercase tracking-widest transition-colors flex items-center gap-1.5 border font-bold ${isEvacuationActive ? 'bg-red-500/20 text-red-500 border-red-500/50' : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10'}`}
                        suppressHydrationWarning
                      >
                        <AlertTriangle className="w-3 h-3" />
                        {isEvacuationActive ? 'Clear Evac' : 'Simulate Evac'}
                      </button>
                      <button 
                        onClick={() => { setIsSecurityActive(!isSecurityActive); setIsEvacuationActive(false); setIsAccessibilityActive(false); setIsLostFoundActive(false); setIsConcourseActive(false); setIsVipHeatmapActive(false); setSelectedAmenity(null); setIsEnergyActive(false); setIsDeploymentActive(false); }}
                        className={`px-3 py-1.5 rounded text-[10px] uppercase tracking-widest transition-colors flex items-center gap-1.5 border font-bold ${isSecurityActive ? "bg-cyan-500/20 text-cyan-400 border-cyan-500/50" : "bg-white/5 text-white/60 border-white/10 hover:bg-white/10"}`}
                        suppressHydrationWarning
                      >
                        <Shield className="w-3 h-3" />
                        {isSecurityActive ? "Hide Security" : "AI Security"}
                      </button>
                      <button 
                        onClick={() => { setIsEnergyActive(!isEnergyActive); setIsSecurityActive(false); setIsEvacuationActive(false); setIsAccessibilityActive(false); setIsLostFoundActive(false); setIsConcourseActive(false); setIsVipHeatmapActive(false); setSelectedAmenity(null); }}
                        className={`px-3 py-1.5 rounded text-[10px] uppercase tracking-widest transition-colors flex items-center gap-1.5 border font-bold ${isEnergyActive ? "bg-green-500/20 text-green-400 border-green-500/50" : "bg-white/5 text-white/60 border-white/10 hover:bg-white/10"}`}
                        suppressHydrationWarning
                      >
                        <Zap className="w-3 h-3" />
                        {isEnergyActive ? "Hide Energy" : "Energy Ops"}
                      </button>
                      <button 
                        onClick={() => { setIsDeploymentActive(!isDeploymentActive); setIsEnergyActive(false); setIsSecurityActive(false); setIsEvacuationActive(false); setIsAccessibilityActive(false); setIsLostFoundActive(false); setIsConcourseActive(false); setIsVipHeatmapActive(false); setSelectedAmenity(null); }}
                        className={`px-3 py-1.5 rounded text-[10px] uppercase tracking-widest transition-colors flex items-center gap-1.5 border font-bold ${isDeploymentActive ? "bg-indigo-500/20 text-indigo-400 border-indigo-500/50" : "bg-white/5 text-white/60 border-white/10 hover:bg-white/10"}`}
                        suppressHydrationWarning
                      >
                        <Zap className="w-3 h-3" />
                        {isDeploymentActive ? "Hide Timelines" : "Deployment ETA"}
                      </button>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="h-[320px] w-full relative overflow-hidden rounded-lg">
                {activeView === 'chart' ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={crowdData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff10" />
                      <XAxis dataKey="sector" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#ffffff40' }} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#ffffff40' }} />
                      <RechartsTooltip 
                        cursor={{ fill: '#ffffff05' }}
                        contentStyle={{ borderRadius: '4px', border: '1px solid rgba(255,255,255,0.1)', backgroundColor: '#111', color: '#fff' }}
                      />
                      <Bar dataKey="density" radius={[4, 4, 0, 0]}>
                        {crowdData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.density > 90 ? '#ef4444' : entry.density > 70 ? '#D4AF37' : '#ffffff20'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="absolute inset-0 bg-[#050505] rounded-lg border border-white/5 flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:20px_20px]" />
                    <svg width="400" height="260" viewBox="0 0 400 260" className="relative z-10 w-full max-w-[500px]">
                      <motion.g 
                        initial={false}
                        animate={{ 
                          scale: isConcourseActive ? 2 : 1, 
                          x: isConcourseActive ? -250 : 0, 
                          y: isConcourseActive ? -60 : 0 
                        }}
                        transition={{ type: "spring", stiffness: 100, damping: 20 }}
                      >
                      {/* Stadium Outer Shell */}
                      <ellipse cx="200" cy="130" rx="180" ry="110" fill="transparent" stroke="rgba(255,255,255,0.05)" strokeWidth="2" />
                      <ellipse cx="200" cy="130" rx="160" ry="90" fill="transparent" stroke="rgba(255,255,255,0.1)" strokeWidth="4" />
                      
                      {/* Field */}
                      <rect x="130" y="80" width="140" height="100" rx="20" fill="rgba(16, 185, 129, 0.05)" stroke="rgba(16, 185, 129, 0.2)" strokeWidth="2" />
                      <line x1="200" y1="80" x2="200" y2="180" stroke="rgba(16, 185, 129, 0.2)" strokeWidth="2" />
                      <circle cx="200" cy="130" r="15" fill="none" stroke="rgba(16, 185, 129, 0.2)" strokeWidth="2" />
                      
                      {/* Sectors */}
                      {/* North */}
                      <path d="M 60,70 Q 200,10 340,70 L 290,90 Q 200,50 110,90 Z" fill="rgba(239, 68, 68, 0.2)" />
                      <text x="200" y="45" fill="rgba(255,255,255,0.6)" fontSize="10" textAnchor="middle" className="font-mono">NORTH (85%)</text>
                      
                      {/* East */}
                      <path d="M 345,75 Q 390,130 345,185 L 295,160 Q 325,130 295,100 Z" fill="rgba(239, 68, 68, 0.4)" />
                      <text x="350" y="135" fill="rgba(255,255,255,0.6)" fontSize="10" textAnchor="middle" className="font-mono">EAST (92%)</text>

                      {/* South */}
                      <path d="M 60,190 Q 200,250 340,190 L 290,170 Q 200,210 110,170 Z" fill="rgba(212, 175, 55, 0.2)" />
                      <text x="200" y="220" fill="rgba(255,255,255,0.6)" fontSize="10" textAnchor="middle" className="font-mono">SOUTH (45%)</text>

                      {/* West */}
                      <path d="M 55,75 Q 10,130 55,185 L 105,160 Q 75,130 105,100 Z" fill="rgba(255, 255, 255, 0.05)" />
                      <text x="50" y="135" fill="rgba(255,255,255,0.6)" fontSize="10" textAnchor="middle" className="font-mono">WEST (60%)</text>

                      {/* VIP */}
                      <text x="200" y="133" fill="rgba(255,255,255,0.3)" fontSize="10" textAnchor="middle" className="font-mono">VIP</text>

                      {/* Evacuation Vectors */}
                      {isEvacuationActive && (
                        <g>
                          <defs>
                            <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                              <path d="M 0 0 L 10 5 L 0 10 z" fill="#D4AF37" />
                            </marker>
                            <marker id="arrow-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                              <path d="M 0 0 L 10 5 L 0 10 z" fill="#10b981" />
                            </marker>
                          </defs>

                          {/* East evacuating to South */}
                          <path d="M 330,150 Q 320,180 290,190" stroke="#D4AF37" strokeWidth="2" fill="none" markerEnd="url(#arrow)" strokeDasharray="4" className="animate-pulse" />
                          {/* East evacuating to North */}
                          <path d="M 330,110 Q 320,80 290,70" stroke="#D4AF37" strokeWidth="2" fill="none" markerEnd="url(#arrow)" strokeDasharray="4" className="animate-pulse" />
                          
                          {/* North evacuating to West */}
                          <path d="M 180,60 Q 140,50 100,70" stroke="#D4AF37" strokeWidth="2" fill="none" markerEnd="url(#arrow)" strokeDasharray="4" className="animate-pulse" />
                          
                          {/* West evacuating outwards */}
                          <path d="M 60,130 L 10,130" stroke="#10b981" strokeWidth="2" fill="none" markerEnd="url(#arrow-green)" strokeDasharray="4" className="animate-pulse" />
                          {/* South evacuating outwards */}
                          <path d="M 200,200 L 200,245" stroke="#10b981" strokeWidth="2" fill="none" markerEnd="url(#arrow-green)" strokeDasharray="4" className="animate-pulse" />
                        </g>
                      )}

                      {/* Accessibility Layer */}
                      {isAccessibilityActive && (
                        <g>
                           {/* Accessible Routes */}
                           <path d="M 20,130 L 110,130 L 110,100" stroke="#60a5fa" strokeWidth="2" strokeDasharray="4 4" fill="none" className="animate-pulse" />
                           <path d="M 380,130 L 290,130 L 290,160" stroke="#60a5fa" strokeWidth="2" strokeDasharray="4 4" fill="none" className="animate-pulse" />
                           
                           {/* Specialized Entry Points */}
                           <circle cx="20" cy="130" r="10" fill="rgba(59, 130, 246, 0.2)" stroke="#3b82f6" strokeWidth="2" />
                           <circle cx="20" cy="130" r="4" fill="#60a5fa" />
                           <text x="20" y="115" fill="#60a5fa" fontSize="8" textAnchor="middle" className="font-mono">GATE A</text>
                           
                           <circle cx="380" cy="130" r="10" fill="rgba(59, 130, 246, 0.2)" stroke="#3b82f6" strokeWidth="2" />
                           <circle cx="380" cy="130" r="4" fill="#60a5fa" />
                           <text x="380" y="115" fill="#60a5fa" fontSize="8" textAnchor="middle" className="font-mono">GATE B</text>

                           {/* Dedicated Viewing Areas */}
                           <rect x="100" y="90" width="20" height="15" fill="rgba(59, 130, 246, 0.3)" stroke="#60a5fa" strokeWidth="1" rx="2" />
                           <text x="110" y="100" fill="#fff" fontSize="6" textAnchor="middle" className="font-mono">WCA 1</text>
                           
                           <rect x="280" y="155" width="20" height="15" fill="rgba(59, 130, 246, 0.3)" stroke="#60a5fa" strokeWidth="1" rx="2" />
                           <text x="290" y="165" fill="#fff" fontSize="6" textAnchor="middle" className="font-mono">WCA 2</text>
                        </g>
                      )}

                      {/* Lost & Found Layer */}
                      {isLostFoundActive && (
                        <g>
                           {/* Lost Item 1 */}
                           <circle cx="160" cy="50" r="8" fill="rgba(168, 85, 247, 0.2)" stroke="#a855f7" strokeWidth="1.5" className="animate-[ping_2s_ease-in-out_infinite]" />
                           <circle cx="160" cy="50" r="4" fill="#a855f7" />
                           <text x="160" y="35" fill="#a855f7" fontSize="8" textAnchor="middle" className="font-mono">LF-01 (Keys)</text>
                           
                           {/* Lost Item 2 */}
                           <circle cx="310" cy="190" r="8" fill="rgba(168, 85, 247, 0.2)" stroke="#a855f7" strokeWidth="1.5" className="animate-[ping_2s_ease-in-out_infinite]" />
                           <circle cx="310" cy="190" r="4" fill="#a855f7" />
                           <text x="310" y="175" fill="#a855f7" fontSize="8" textAnchor="middle" className="font-mono">LF-02 (Wallet)</text>

                           {/* Lost Item 3 */}
                           <circle cx="70" cy="150" r="8" fill="rgba(168, 85, 247, 0.2)" stroke="#a855f7" strokeWidth="1.5" className="animate-[ping_2s_ease-in-out_infinite]" />
                           <circle cx="70" cy="150" r="4" fill="#a855f7" />
                           <text x="70" y="135" fill="#a855f7" fontSize="8" textAnchor="middle" className="font-mono">LF-03 (Phone)</text>
                        </g>
                      )}

                      {/* Detailed Concourse View Layer */}
                      {isConcourseActive && (
                        <g>
                          <g onClick={() => setSelectedAmenity({name: "East Concessions", occ: "85%", wait: "12m", type: "Food"})} className="cursor-pointer group">
                            <rect x="330" y="105" width="20" height="15" rx="2" fill="rgba(212, 175, 55, 0.4)" stroke="#D4AF37" strokeWidth="1" className="transition-all" />
                            <text x="340" y="115" fill="white" fontSize="4" textAnchor="middle" className="font-mono bg-black/50">🍔 Food</text>
                          </g>
                          <g onClick={() => setSelectedAmenity({name: "Restrooms (East)", occ: "40%", wait: "2m", type: "Restroom"})} className="cursor-pointer group">
                            <rect x="330" y="130" width="20" height="15" rx="2" fill="rgba(59, 130, 246, 0.4)" stroke="#3b82f6" strokeWidth="1" className="transition-all" />
                            <text x="340" y="140" fill="white" fontSize="4" textAnchor="middle" className="font-mono bg-black/50">🚻 WC</text>
                          </g>
                          <g onClick={() => setSelectedAmenity({name: "Merch Kiosk E", occ: "92%", wait: "22m", type: "Merch"})} className="cursor-pointer group">
                            <rect x="330" y="155" width="20" height="15" rx="2" fill="rgba(239, 68, 68, 0.4)" stroke="#ef4444" strokeWidth="1" className="transition-all" />
                            <text x="340" y="165" fill="white" fontSize="4" textAnchor="middle" className="font-mono bg-black/50">👕 Merch</text>
                          </g>
                        </g>
                      )}
                      {/* VIP Heatmap Layer */}
                      
                      {/* Security Bots Layer */}
                      {isSecurityActive && (
                        <g>
                          {/* Bot Routes */}
                          <path d="M 60,60 L 140,60 L 140,200 L 60,200 Z" stroke="rgba(6, 182, 212, 0.3)" strokeWidth="1" fill="none" strokeDasharray="4" />
                          <path d="M 260,60 L 340,60 L 340,200 L 260,200 Z" stroke="rgba(6, 182, 212, 0.3)" strokeWidth="1" fill="none" strokeDasharray="4" />
                          
                          {/* Bot 1 */}
                          <circle cx="100" cy="60" r="4" fill="#06b6d4" className="animate-[ping_3s_ease-in-out_infinite]" />
                          <circle cx="100" cy="60" r="2" fill="#fff" />
                          <text x="100" y="52" fill="#06b6d4" fontSize="5" textAnchor="middle" className="font-mono">BOT-ALPHA [94%]</text>

                          {/* Bot 2 */}
                          <circle cx="300" cy="200" r="4" fill="#06b6d4" className="animate-[ping_3s_ease-in-out_infinite_1s]" />
                          <circle cx="300" cy="200" r="2" fill="#fff" />
                          <text x="300" y="192" fill="#06b6d4" fontSize="5" textAnchor="middle" className="font-mono">BOT-BRAVO [78%]</text>

                          {/* Incident Detection */}
                          <circle cx="340" cy="120" r="8" fill="rgba(239, 68, 68, 0.2)" stroke="#ef4444" strokeWidth="1" className="animate-pulse" />
                          <circle cx="340" cy="120" r="3" fill="#ef4444" />
                          <text x="340" y="105" fill="#ef4444" fontSize="5" textAnchor="middle" className="font-mono">UNAUTHORIZED ACCESS</text>
                        </g>
                      )}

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

                      {/* Deployment Timeline Layer */}
                      {isDeploymentActive && (
                        <g>
                          {/* Incident Marker */}
                          <circle cx="200" cy="180" r="10" fill="rgba(239, 68, 68, 0.2)" stroke="#ef4444" strokeWidth="1" className="animate-pulse" />
                          <circle cx="200" cy="180" r="3" fill="#ef4444" />
                          <text x="200" y="165" fill="#ef4444" fontSize="5" textAnchor="middle" className="font-mono bg-black/50">MEDICAL EMERGENCY</text>
                          
                          {/* Medical Team ETA Path */}
                          <path d="M 60,180 Q 130,160 190,180" fill="none" stroke="#f87171" strokeWidth="1.5" strokeDasharray="3" className="animate-[dash_2s_linear_infinite]" />
                          <circle cx="60" cy="180" r="4" fill="#f87171" />
                          <text x="60" y="172" fill="#f87171" fontSize="4" textAnchor="middle" className="font-mono font-bold bg-black/50">MED-01</text>
                          <rect x="110" y="163" width="24" height="8" rx="2" fill="#f87171" />
                          <text x="122" y="169" fill="black" fontSize="4" textAnchor="middle" className="font-mono font-bold">ETA: 45s</text>

                          {/* Security Team ETA Path */}
                          <path d="M 310,120 Q 280,140 210,175" fill="none" stroke="#06b6d4" strokeWidth="1.5" strokeDasharray="3" className="animate-[dash_2s_linear_infinite]" />
                          <circle cx="310" cy="120" r="4" fill="#06b6d4" />
                          <text x="310" y="112" fill="#06b6d4" fontSize="4" textAnchor="middle" className="font-mono font-bold bg-black/50">SEC-04</text>
                          <rect x="250" y="142" width="24" height="8" rx="2" fill="#06b6d4" />
                          <text x="262" y="148" fill="black" fontSize="4" textAnchor="middle" className="font-mono font-bold">ETA: 1m 20s</text>

                          {/* Topography Obstacles / Delays */}
                          <text x="122" y="176" fill="#f87171" fontSize="3" textAnchor="middle" className="font-mono italic bg-black/50">Clear Path</text>
                          <text x="262" y="155" fill="#06b6d4" fontSize="3" textAnchor="middle" className="font-mono italic bg-black/50">Stairwell Delay</text>
                        </g>
                      )}

                      {isVipHeatmapActive && (
                        <g>
                          <defs>
                            <radialGradient id="heat-high" cx="50%" cy="50%" r="50%">
                              <stop offset="0%" stopColor="rgba(245, 158, 11, 0.8)" />
                              <stop offset="50%" stopColor="rgba(245, 158, 11, 0.4)" />
                              <stop offset="100%" stopColor="rgba(245, 158, 11, 0)" />
                            </radialGradient>
                            <radialGradient id="heat-extreme" cx="50%" cy="50%" r="50%">
                              <stop offset="0%" stopColor="rgba(239, 68, 68, 0.9)" />
                              <stop offset="50%" stopColor="rgba(239, 68, 68, 0.5)" />
                              <stop offset="100%" stopColor="rgba(239, 68, 68, 0)" />
                            </radialGradient>
                          </defs>

                          {/* West VIP Suite */}
                          <circle cx="115" cy="130" r="25" fill="url(#heat-extreme)" className="animate-pulse" />
                          <circle cx="115" cy="110" r="20" fill="url(#heat-high)" />
                          <circle cx="115" cy="150" r="20" fill="url(#heat-high)" />
                          
                          {/* East VIP Suite */}
                          <circle cx="285" cy="130" r="30" fill="url(#heat-extreme)" className="animate-pulse" />
                          <circle cx="285" cy="100" r="25" fill="url(#heat-high)" />
                          <circle cx="285" cy="160" r="25" fill="url(#heat-high)" />
                          
                          <text x="115" y="133" fill="white" fontSize="6" textAnchor="middle" className="font-mono bg-black/50">VIP-W</text>
                          <text x="285" y="133" fill="white" fontSize="6" textAnchor="middle" className="font-mono bg-black/50">VIP-E</text>
                        </g>
                      )}
                      
                      </motion.g>
                    </svg>

                    {selectedAmenity && (
                      <div className="absolute top-4 left-4 bg-black/90 border border-orange-500/30 p-3 rounded text-[10px] font-mono min-w-[150px] shadow-lg shadow-black">
                        <div className="flex items-center gap-2 text-orange-400 mb-2 font-bold uppercase tracking-widest">
                          <Info className="w-3 h-3" />
                          {selectedAmenity.name}
                        </div>
                        <div className="flex justify-between mb-1">
                          <span className="text-white/60">Occupancy:</span>
                          <span className={parseInt(selectedAmenity.occ) > 80 ? 'text-red-400 font-bold' : 'text-emerald-400 font-bold'}>{selectedAmenity.occ}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-white/60">Wait Time:</span>
                          <span className="text-white">{selectedAmenity.wait}</span>
                        </div>
                        <button 
                          onClick={() => setSelectedAmenity(null)}
                          className="mt-3 w-full bg-white/10 hover:bg-white/20 text-white/60 py-1 rounded transition-colors"
                        >
                          Close
                        </button>
                      </div>
                    )}

                    {isEvacuationActive && (
                      <div className="absolute bottom-4 right-4 bg-black/80 border border-red-500/30 p-3 rounded text-[10px] font-mono">
                        <div className="flex items-center gap-2 text-red-400 mb-1 font-bold">
                          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                          EVACUATION PROTOCOL
                        </div>
                        <div className="text-white/70">Routing East/North &rarr; South/West gates.</div>
                      </div>
                    )}
                    
                    {isAccessibilityActive && (
                      <div className="absolute bottom-4 right-4 bg-black/80 border border-blue-500/30 p-3 rounded text-[10px] font-mono">
                        <div className="flex items-center gap-2 text-blue-400 mb-1 font-bold">
                          <Accessibility className="w-3 h-3" />
                          ACCESSIBILITY ROUTES
                        </div>
                        <div className="text-white/70">WCA 1 & 2 available via specialized Gates A & B.</div>
                      </div>
                    )}

                    {isLostFoundActive && (
                      <div className="absolute bottom-4 right-4 bg-black/80 border border-purple-500/30 p-3 rounded text-[10px] font-mono">
                        <div className="flex items-center gap-2 text-purple-400 mb-1 font-bold">
                          <Search className="w-3 h-3" />
                          LOST & FOUND PING
                        </div>
                        <div className="text-white/70">3 unresolved high-priority items cross-referenced.</div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </motion.div>

            {/* Operational Alerts */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-[#111] p-6 rounded-lg border border-white/10"
            >
              <h2 className="text-sm font-medium uppercase tracking-widest mb-4 flex items-center gap-2 text-white">
                <AlertTriangle className="w-4 h-4 text-[#D4AF37]" />
                Live Operational Intelligence
              </h2>
              <div className="space-y-3">
                {activeAlerts.map(alert => (
                  <div key={alert.id} className={`p-4 rounded border-l-2 flex gap-3 relative overflow-hidden group ${
                    alert.type === "weather"
                      ? "bg-blue-500/5 border-l-blue-400 border-y-transparent border-r-transparent"
                      : alert.type === "predictive" 
                      ? "bg-purple-500/5 border-l-purple-500 border-y-transparent border-r-transparent"
                      : alert.type === "warning" 
                      ? "bg-[#D4AF37]/5 border-l-[#D4AF37] border-y-transparent border-r-transparent"
                      : "bg-white/5 border-l-white/20 border-y-transparent border-r-transparent"
                  }`}>
                    <div className="shrink-0 mt-0.5 z-10 relative">
                      {alert.type === "weather" ? <CloudRain className="w-4 h-4 text-blue-400" /> : alert.type === "predictive" ? <Bot className="w-4 h-4 text-purple-500" /> : alert.type === "warning" ? <AlertTriangle className="w-4 h-4 text-[#D4AF37]" /> : <Info className="w-4 h-4 text-white/40" />}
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
                ))}
              </div>
            </motion.div>

            {/* Resource Allocation Visualization */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="bg-[#111] p-6 rounded-lg border border-white/10"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-sm font-medium uppercase tracking-widest flex items-center gap-2 text-white">
                  <Activity className="w-4 h-4 text-[#D4AF37]" />
                  Resource Allocation
                </h2>
                <div className="flex gap-4">
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-white/60">
                    <Activity className="w-3 h-3 text-red-500" /> Medical
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-white/60">
                    <Droplet className="w-3 h-3 text-blue-500" /> Water
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-white/60">
                    <Shield className="w-3 h-3 text-emerald-500" /> Security
                  </div>
                </div>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={resourceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff10" />
                    <XAxis dataKey="sector" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#ffffff40' }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#ffffff40' }} />
                    <RechartsTooltip 
                      cursor={{ fill: '#ffffff05' }}
                      contentStyle={{ borderRadius: '4px', border: '1px solid rgba(255,255,255,0.1)', backgroundColor: '#111', color: '#fff' }}
                    />
                    <Bar dataKey="medical" name="Medical Stations" stackId="a" fill="#ef4444" radius={[0, 0, 4, 4]} />
                    <Bar dataKey="water" name="Water Refills" stackId="a" fill="#3b82f6" />
                    <Bar dataKey="security" name="Security Personnel" stackId="a" fill="#10b981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            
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
                     <button className="text-[9px] uppercase tracking-widest font-bold text-[#D4AF37] hover:text-white transition-colors flex items-center gap-1 opacity-50 group-hover:opacity-100" suppressHydrationWarning>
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
                     <button className="text-[9px] uppercase tracking-widest font-bold text-red-400 hover:text-red-300 transition-colors flex items-center gap-1 opacity-50 group-hover:opacity-100" suppressHydrationWarning>
                       <Send className="w-3 h-3" /> Push Update
                     </button>
                  </div>
                </div>
              </div>
            </motion.div>


            {/* Transit Logistics & Outflow Plan */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-[#111] p-6 rounded-lg border border-white/10"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-sm font-medium uppercase tracking-widest flex items-center gap-2 text-white">
                  <TramFront className="w-4 h-4 text-[#D4AF37]" />
                  Transit Logistics & Outflow
                </h2>
                <button 
                  onClick={() => handleQuickAction("Generate an optimized post-match crowd outflow transit plan based on current shuttle delays and subway capacities.")}
                  className="text-[10px] text-black bg-[#D4AF37] px-3 py-1 rounded hover:bg-[#b5952f] transition-colors uppercase tracking-widest font-bold"
                  suppressHydrationWarning
                >
                  Optimize Outflow
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-[10px] uppercase tracking-widest text-white/40 mb-3 font-mono">Shuttle Network</h3>
                  <div className="space-y-3">
                    {transitData.shuttles.map((shuttle, idx) => (
                      <div key={idx} className="p-3 bg-white/5 border border-white/10 rounded flex justify-between items-center">
                        <div>
                          <div className="flex items-center gap-2 text-xs text-white font-medium">
                            <Bus className="w-3 h-3 text-[#D4AF37]" />
                            {shuttle.route}
                          </div>
                          <div className="text-[9px] text-white/40 font-mono mt-1 uppercase tracking-widest">GPS: {shuttle.coords}</div>
                        </div>
                        <div className="text-right">
                          <div className={`text-xs font-mono ${shuttle.status === 'warning' ? 'text-red-400' : 'text-emerald-400'}`}>
                            {shuttle.wait}m wait
                          </div>
                          <div className="text-[9px] text-white/40 mt-1 uppercase tracking-widest">Load: {shuttle.load}%</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-[10px] uppercase tracking-widest text-white/40 mb-3 font-mono">Metro Stations</h3>
                  <div className="space-y-3">
                    {transitData.subways.map((subway, idx) => (
                      <div key={idx} className="p-3 bg-white/5 border border-white/10 rounded flex justify-between items-center">
                        <div className="flex items-center gap-2 text-xs text-white font-medium">
                          <Train className="w-3 h-3 text-[#D4AF37]" />
                          {subway.station}
                        </div>
                        <div className="text-xs font-mono text-emerald-400">
                          {subway.wait}m wait
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-4 p-3 bg-[#D4AF37]/5 border-l-2 border-[#D4AF37] rounded">
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37] mb-1 flex items-center gap-1.5">
                      <Route className="w-3 h-3" /> AI Outflow Directive
                    </h4>
                    <p className="text-xs text-white/80 italic font-serif leading-relaxed">
                      &quot;Due to high load on Route B, redirect fans exiting East Gate to Metro Station North. Dispatch 3 reserve shuttles to Route B pickup zone.&quot;
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            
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
                    <button onClick={() => handleQuickAction("Dispatch runner to East Concourse Kiosk 4 with 2 pallets of Bottled Water.")} className="text-[9px] uppercase tracking-widest font-bold text-red-400 hover:text-red-300 transition-colors border border-red-500/30 bg-red-500/10 px-2 py-1 rounded">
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
                    <button onClick={() => handleQuickAction("Dispatch runner to VIP Lounge West with backup stock of Premium Canapés.")} className="text-[9px] uppercase tracking-widest font-bold text-[#D4AF37] hover:text-[#eab308] transition-colors border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-2 py-1 rounded">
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
                    <span className="text-[10px] text-white/60 font-mono">Est. Depletion: &gt;2h</span>
                  </div>
                </div>
              </div>
            </motion.div>


            {/* Eco-Sustainability & Carbon Tracking */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="bg-[#111] p-6 rounded-lg border border-emerald-500/20"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-sm font-medium uppercase tracking-widest flex items-center gap-2 text-emerald-400">
                  <Leaf className="w-4 h-4" />
                  Eco-Sustainability Pulse
                </h2>
                <div className="flex gap-2">
                  <span className="text-[9px] uppercase tracking-widest text-emerald-500/70 border border-emerald-500/20 px-2 py-1 rounded">Net-Zero Target</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white/5 border border-white/10 rounded p-4 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/5 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110" />
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-white/60 mb-2">
                    <Factory className="w-3 h-3 text-emerald-500" /> Carbon Reduction
                  </div>
                  <div className="text-2xl font-mono text-white mb-1">1.2<span className="text-sm text-white/40">t</span></div>
                  <div className="w-full bg-white/10 rounded-full h-1 mt-3">
                    <div className="bg-emerald-500 h-1 rounded-full" style={{ width: '65%' }} />
                  </div>
                  <div className="text-[9px] text-emerald-400 mt-1.5 text-right font-mono">+12% vs last match</div>
                </div>

                <div className="bg-white/5 border border-white/10 rounded p-4 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-blue-500/5 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110" />
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-white/60 mb-2">
                    <Recycle className="w-3 h-3 text-blue-500" /> Recycling Rate
                  </div>
                  <div className="text-2xl font-mono text-white mb-1">78<span className="text-sm text-white/40">%</span></div>
                  <div className="w-full bg-white/10 rounded-full h-1 mt-3">
                    <div className="bg-blue-500 h-1 rounded-full" style={{ width: '78%' }} />
                  </div>
                  <div className="text-[9px] text-blue-400 mt-1.5 text-right font-mono">Target: 85%</div>
                </div>

                <div className="bg-white/5 border border-white/10 rounded p-4 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-amber-500/5 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110" />
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-white/60 mb-2">
                    <Zap className="w-3 h-3 text-amber-500" /> Energy Saved
                  </div>
                  <div className="text-2xl font-mono text-white mb-1">420<span className="text-sm text-white/40">kWh</span></div>
                  <div className="w-full bg-white/10 rounded-full h-1 mt-3">
                    <div className="bg-amber-500 h-1 rounded-full" style={{ width: '45%' }} />
                  </div>
                  <div className="text-[9px] text-amber-400 mt-1.5 text-right font-mono">Solar active</div>
                </div>
              </div>
            </motion.div>

            {/* Meteorological Intelligence */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-[#111] p-6 rounded-lg border border-blue-500/20"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-sm font-medium uppercase tracking-widest flex items-center gap-2 text-blue-400">
                  <CloudRain className="w-4 h-4" />
                  Meteorological Intelligence
                </h2>
                <div className="flex gap-2">
                  <span className="text-[9px] uppercase tracking-widest text-blue-500/70 border border-blue-500/20 px-2 py-1 rounded flex items-center gap-1">
                    <Umbrella className="w-3 h-3" />
                    Refuge Protocol Active
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white/5 border border-white/10 rounded p-4 flex flex-col justify-center">
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-3">
                      <ThermometerSun className="w-6 h-6 text-[#D4AF37]" />
                      <div>
                        <div className="text-xl font-mono text-white">28.5°C</div>
                        <div className="text-[9px] text-white/40 uppercase tracking-widest">Feels like 31°C</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <CloudRain className="w-6 h-6 text-blue-400" />
                      <div>
                        <div className="text-xl font-mono text-white">65%</div>
                        <div className="text-[9px] text-white/40 uppercase tracking-widest">Humidity</div>
                      </div>
                    </div>
                  </div>
                  <div className="h-px bg-white/10 w-full mb-4" />
                  <div className="flex items-center justify-between">
                    <div className="text-[10px] text-white/60 uppercase tracking-widest">Precipitation Alert:</div>
                    <div className="text-[10px] font-bold text-red-400 font-mono">15mm/h in 20m</div>
                  </div>
                </div>

                <div className="p-3 bg-blue-500/5 border-l-2 border-blue-500 rounded flex flex-col justify-center">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-blue-400 mb-2 flex items-center gap-1.5">
                    <Umbrella className="w-3 h-3" /> Crowd Refuge Directive
                  </h4>
                  <p className="text-xs text-white/80 italic font-serif leading-relaxed mb-3">
                    &quot;Heavy rain detected approaching from South-West. Redirecting outdoor tailgating zones to Concourses B and C. Preparing covered seating protocols.&quot;
                  </p>
                  <button 
                    onClick={() => handleQuickAction("Notify staff in Sectors West and South to open all access doors to Concourse B for incoming rain refuge.")}
                    className="text-[10px] text-black bg-blue-400 px-3 py-1.5 rounded hover:bg-blue-300 transition-colors uppercase tracking-widest font-bold self-start"
                    suppressHydrationWarning
                  >
                    Execute Refuge Protocol
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Lost & Found Intelligence */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="bg-[#111] p-6 rounded-lg border border-purple-500/20"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-sm font-medium uppercase tracking-widest flex items-center gap-2 text-purple-400">
                  <Archive className="w-4 h-4" />
                  Lost & Found Intelligence
                </h2>
                <button 
                  onClick={() => setIsLostFoundActive(true)}
                  className="text-[10px] text-white/60 bg-white/5 px-3 py-1 rounded hover:bg-white/10 transition-colors uppercase tracking-widest border border-white/10 flex items-center gap-1.5"
                  suppressHydrationWarning
                >
                  <MapIcon className="w-3 h-3" /> Show on Map
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-white/40 font-mono mb-2">Reported Missing</h3>
                  
                  <div className="bg-white/5 border border-white/10 rounded p-3 flex gap-3">
                    <div className="w-10 h-10 rounded bg-purple-500/10 border border-purple-500/30 flex items-center justify-center shrink-0">
                      <Search className="w-4 h-4 text-purple-400" />
                    </div>
                    <div>
                      <div className="text-xs text-white font-medium mb-1">Set of Keys with Lanyard</div>
                      <div className="text-[10px] text-white/60 font-mono uppercase tracking-widest leading-relaxed">
                        Descr: Black lanyard, 3 keys, red carabiner<br />
                        Last seen: North Gate Entrance
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-white/5 border border-white/10 rounded p-3 flex gap-3">
                    <div className="w-10 h-10 rounded bg-purple-500/10 border border-purple-500/30 flex items-center justify-center shrink-0">
                      <Search className="w-4 h-4 text-purple-400" />
                    </div>
                    <div>
                      <div className="text-xs text-white font-medium mb-1">Leather Wallet</div>
                      <div className="text-[10px] text-white/60 font-mono uppercase tracking-widest leading-relaxed">
                        Descr: Brown, bi-fold, ID visible<br />
                        Last seen: VIP Lounge Area
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-white/40 font-mono mb-2">Security Turn-ins (AI Matched)</h3>
                  
                  <div className="bg-purple-500/10 border border-purple-500/30 rounded p-3 flex gap-3 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 px-2 py-0.5 bg-purple-500/20 text-purple-400 text-[8px] font-bold uppercase tracking-widest rounded-bl">98% Match</div>
                    <div className="w-10 h-10 rounded bg-black/50 border border-purple-500/30 flex items-center justify-center shrink-0">
                      <PackageSearch className="w-4 h-4 text-purple-400" />
                    </div>
                    <div>
                      <div className="text-xs text-white font-medium mb-1 flex items-center gap-2">
                        Recovered Item <span className="text-[9px] text-purple-400 font-mono">#LF-01</span>
                      </div>
                      <div className="text-[10px] text-white/60 font-mono uppercase tracking-widest leading-relaxed">
                        Found at: Concourse A Restrooms<br />
                        Action: Awaiting claimant verification
                      </div>
                    </div>
                  </div>

                  <div className="bg-purple-500/10 border border-purple-500/30 rounded p-3 flex gap-3 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 px-2 py-0.5 bg-purple-500/20 text-purple-400 text-[8px] font-bold uppercase tracking-widest rounded-bl">85% Match</div>
                    <div className="w-10 h-10 rounded bg-black/50 border border-purple-500/30 flex items-center justify-center shrink-0">
                      <PackageSearch className="w-4 h-4 text-purple-400" />
                    </div>
                    <div>
                      <div className="text-xs text-white font-medium mb-1 flex items-center gap-2">
                        Recovered Item <span className="text-[9px] text-purple-400 font-mono">#LF-02</span>
                      </div>
                      <div className="text-[10px] text-white/60 font-mono uppercase tracking-widest leading-relaxed">
                        Found at: Sector East, Row 12<br />
                        Action: Logged at Security Desk South
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Fan Engagement & Smart Activitys */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-[#111] p-6 rounded-lg border border-pink-500/20"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-sm font-medium uppercase tracking-widest flex items-center gap-2 text-pink-400">
                  <Badge className="w-4 h-4" />
                  Fan Engagement & Smart Activitys
                </h2>
                <div className="flex gap-2">
                  <span className="text-[9px] uppercase tracking-widest text-pink-500/70 border border-pink-500/20 px-2 py-1 rounded flex items-center gap-1">
                    <Smartphone className="w-3 h-3" />
                    24,105 Activitys Active
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white/5 border border-white/10 rounded p-4">
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-white/40 font-mono mb-4 flex items-center gap-2">
                    <Navigation2 className="w-4 h-4 text-pink-400" />
                    Personalized Navigation
                  </h3>
                  <div className="space-y-4">
                    <div className="flex flex-col gap-2">
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-white/80">Rerouting from East Gate (Congested)</span>
                        <span className="text-[10px] text-pink-400 font-mono">1,402 Fans</span>
                      </div>
                      <div className="w-full bg-white/10 rounded-full h-1">
                        <div className="bg-pink-500 h-1 rounded-full" style={{ width: '65%' }} />
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-white/80">Pushing offers to Concourse B</span>
                        <span className="text-[10px] text-pink-400 font-mono">850 Fans</span>
                      </div>
                      <div className="w-full bg-white/10 rounded-full h-1">
                        <div className="bg-pink-500 h-1 rounded-full" style={{ width: '40%' }} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white/5 border border-white/10 rounded p-4">
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-white/40 font-mono mb-4 flex items-center gap-2">
                    <Utensils className="w-4 h-4 text-pink-400" />
                    In-Seat & Express F&B
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col items-center justify-center bg-black/50 border border-white/5 rounded p-3 text-center">
                      <Coffee className="w-5 h-5 text-pink-400 mb-2" />
                      <div className="text-xl font-mono text-white mb-1">842</div>
                      <div className="text-[9px] uppercase tracking-widest text-white/40">Express Pickup</div>
                    </div>
                    <div className="flex flex-col items-center justify-center bg-black/50 border border-white/5 rounded p-3 text-center">
                      <Smartphone className="w-5 h-5 text-pink-400 mb-2" />
                      <div className="text-xl font-mono text-white mb-1">1,205</div>
                      <div className="text-[9px] uppercase tracking-widest text-white/40">In-Seat Delivery</div>
                    </div>
                  </div>
                  <div className="mt-3 text-[10px] text-center text-white/60 font-mono">
                    Reduces concourse congestion by ~12%
                  </div>
                </div>
              </div>
            </motion.div>

          </div>

          {/* Right Column: AI Assistant */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-[#111] rounded-lg border border-white/10 flex flex-col h-[calc(100vh-14rem)] lg:h-auto overflow-hidden"
          >
            <div className="p-4 border-b border-white/10 flex items-center justify-between bg-transparent gap-4">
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
                  className={`flex items-center gap-1.5 px-3 py-1 rounded border text-[10px] uppercase tracking-widest font-bold transition-colors ${isGlobalSupportActive ? 'bg-blue-500/20 text-blue-400 border-blue-500/50' : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10'}`}
                  suppressHydrationWarning
                >
                  <Globe className="w-3 h-3" />
                  {isGlobalSupportActive ? 'Global: ON' : 'Global: OFF'}
                </button>
                <span className="text-[9px] px-2 py-0.5 bg-white/10 rounded text-white/60 font-mono hidden sm:block">SYSTEM: ONLINE</span>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {chatHistory.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] rounded px-4 py-3 text-sm ${msg.role === 'user' ? 'bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 font-serif italic' : 'bg-white/5 border border-white/10 text-white/80'}`}>
                    {msg.role === 'assistant' ? (
                      <div className="markdown-body text-xs prose prose-sm prose-invert max-w-none">
                         <ReactMarkdown>{msg.content}</ReactMarkdown>
                      </div>
                    ) : (
                      msg.content
                    )}
                  </div>
                </div>
              ))}
              {isGenerating && (
                <div className="flex justify-start">
                  <div className="max-w-[85%] rounded px-4 py-3 bg-white/5 border border-white/10 text-white/40 flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span className="text-[10px] uppercase tracking-widest font-mono">Processing context...</span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            <div className="p-4 border-t border-white/10 bg-black/20">
              <div className="flex gap-2 mb-3 overflow-x-auto pb-1 scrollbar-hide">
                <QuickActionBtn icon={<Globe className="w-3 h-3" />} label="Multilingual PA" onClick={() => handleQuickAction("Draft a multilingual PA announcement (English, Spanish, French) instructing fans at East Gate to move to North Gate due to heavy congestion.")} />
                <QuickActionBtn icon={<Megaphone className="w-3 h-3" />} label="Crowd Routing" onClick={() => handleQuickAction("What is the optimal routing strategy to relieve 92% density at the East sector?")} />
              </div>
              <form onSubmit={handleSendMessage} className="relative flex gap-2" suppressHydrationWarning>
                <input 
                  aria-label="Chat input field"
                  type="text" 
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Query Operational Intelligence..." 
                  className="flex-1 bg-white/5 border border-white/10 rounded px-3 py-3 text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37]/50 transition-colors font-mono"
                  disabled={isGenerating}
                  suppressHydrationWarning
                />
                <button 
                  type="submit"
                  disabled={isGenerating || !chatInput.trim()}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 disabled:opacity-50 text-[#D4AF37] rounded text-[10px] font-bold tracking-widest transition-colors flex items-center justify-center"
                  suppressHydrationWarning
                >
                  <Send className="w-4 h-4" />
                </button>
              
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
                type="button"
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
                <span className="text-[10px] font-mono text-white/80 drop-shadow-md">N 32° 44&apos; 52.8&quot;</span>
                <span className="text-[10px] font-mono text-white/80 drop-shadow-md">W 97° 5&apos; 34.3&quot;</span>
              </div>
              
              <div className="absolute bottom-4 right-4 pointer-events-none">
                <span className="text-[12px] font-mono text-white drop-shadow-md">2026-07-19 19:42:05 UTC</span>
              </div>
              
              {/* Controls Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                <button className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white backdrop-blur-md transition-all" suppressHydrationWarning type="button">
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
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    handleQuickAction(`Analyze camera feed for ${selectedVideoIncident.videoLocation} and suggest immediate routing actions.`);
                    setSelectedVideoIncident(null);
                  }}
                  className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded text-xs font-medium text-white transition-colors flex items-center gap-2"
                >
                  <Bot className="w-4 h-4" />
                  Analyze with AI
                </button>
                <button 
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    setSelectedVideoIncident(null);
                  }}
                  className="px-4 py-2 bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 border border-[#D4AF37]/30 rounded text-xs font-bold uppercase tracking-widest text-[#D4AF37] transition-colors"
                >
                  Acknowledge
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
</form>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}

function KpiCard({ title, value, icon, trend }: { title: string, value: string, icon: React.ReactNode, trend: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-[#111] p-5 rounded-lg border border-white/10 flex flex-col"
    >
      <div className="flex justify-between items-start mb-2">
        <span className="text-[10px] text-white/40 font-bold uppercase tracking-widest">{title}</span>
        <div className="p-2 bg-white/5 border border-white/10 rounded">{icon}</div>
      </div>
      <div className="mt-auto">
        <span className="text-2xl font-light font-serif text-white">{value}</span>
        <p className="text-[10px] text-white/40 mt-1 font-mono uppercase tracking-widest">{trend}</p>
      </div>
    </motion.div>
  );
}

function QuickActionBtn({ icon, label, onClick }: { icon: React.ReactNode, label: string, onClick: () => void }) {
  return (
    <button aria-label={label} 
      onClick={onClick}
      type="button"
      className="whitespace-nowrap flex items-center gap-1.5 px-3 py-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded text-[10px] font-medium text-white/60 transition-colors uppercase tracking-widest"
      suppressHydrationWarning
    >
      {icon}
      {label}
    </button>
  );
}