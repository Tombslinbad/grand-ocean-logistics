import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  MapPin, 
  Calculator, 
  Search, 
  CreditCard, 
  User, 
  Plus, 
  MessageSquare, 
  Bell, 
  Menu,
  ChevronRight,
  Globe,
  Ship,
  Plane,
  Truck,
  Settings,
  Database,
  ArrowRight,
  BarChart3,
  ShieldCheck,
  Scan,
  FileText
} from 'lucide-react';

// Types
type Screen = 'ONBOARDING' | 'DASHBOARD' | 'CALCULATOR' | 'TRACKER' | 'PAYMENT' | 'ADMIN';

// Shared Components
const GlassCard = ({ children, className = "", onClick }: { children: React.ReactNode, className?: string, onClick?: () => void, [key: string]: any }) => (
  <div 
    onClick={onClick}
    className={`glass rounded-xl p-4 ${className} transition-all duration-300 hover:border-white/20`}
  >
    {children}
  </div>
);

const Button = ({ children, onClick, variant = 'primary', className = "", icon: Icon }: any) => {
  const base = "flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-semibold text-[11px] uppercase tracking-wider transition-all active:scale-95";
  const variants: any = {
    primary: "bg-brand-accent text-white shadow-[0_4px_12px_rgba(99,102,241,0.3)] hover:brightness-110",
    secondary: "bg-white/5 text-white backdrop-blur-xl border border-white/10 hover:bg-white/10",
    ghost: "bg-transparent text-white hover:bg-white/5"
  };
  return (
    <button onClick={onClick} className={`${base} ${variants[variant]} ${className}`}>
      {children}
      {Icon && <Icon size={14} />}
    </button>
  );
};

// --- SCREENS ---

// 1. ONBOARDING
const Onboarding = ({ onComplete }: { onComplete: () => void }) => {
  const [activeStep, setActiveStep] = useState(0);
  const steps = [
    {
      title: "The Future of Global Logistics",
      desc: "AI-powered autonomous supply chain tracking and predictive analytics for elite enterprises.",
      icon: Ship
    },
    {
      title: "Real-time Intelligence",
      desc: "Live visibility into every container, flight, and truck across 240+ global transit regions.",
      icon: Plane
    },
    {
      title: "Autonomous Control",
      desc: "End-to-end supply chain orchestration with neural predictive arrival modeling.",
      icon: Globe
    }
  ];

  return (
    <div className="relative h-screen flex flex-col p-8 overflow-hidden bg-[#050505]">
      {/* Animated Background Atmosphere */}
      <div className="absolute top-[-10%] left-[-20%] w-[100%] h-[100%] bg-brand-accent/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-20%] w-[80%] h-[80%] bg-brand-success/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="flex justify-between items-center z-20 pt-4">
        <div className="flex gap-2">
           {steps.map((_, i) => (
             <div 
              key={i} 
              className={`h-1 rounded-full transition-all duration-500 ${activeStep === i ? 'w-8 bg-brand-accent shadow-[0_0_8px_#6366f1]' : 'w-2 bg-white/20'}`} 
             />
           ))}
        </div>
        <button onClick={onComplete} className="text-[10px] font-bold uppercase tracking-widest text-gray-500 hover:text-white transition-colors">Skip</button>
      </div>

      <div className="flex-1 flex flex-col justify-center gap-12 z-10">
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.5 }}
            className="space-y-12"
          >
            <div className="relative">
              <div className="relative aspect-square w-full max-w-[280px] mx-auto flex items-center justify-center">
                <div className="absolute inset-0 border border-white/5 rounded-full animate-[spin_20s_linear_infinite]" />
                <div className="absolute inset-8 border border-white/10 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
                
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="z-20 relative"
                >
                  <div className="p-8 glass rounded-[40px] shadow-2xl relative overflow-hidden">
                     {React.createElement(steps[activeStep].icon, { size: 100, className: "text-white brightness-125" })}
                     <div className="absolute inset-0 bg-gradient-to-tr from-brand-accent/20 to-transparent opacity-50" />
                  </div>
                </motion.div>
              </div>
            </div>

            <div className="space-y-4">
               <h1 className="text-4xl font-bold leading-[1.1] tracking-tight">
                 {activeStep === 0 ? "The Future of" : ""} <br />
                 <span className="text-brand-accent">{steps[activeStep].title}</span>
               </h1>
               <p className="text-gray-400 text-base leading-relaxed font-medium max-w-[90%]">
                 {steps[activeStep].desc}
               </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="pb-12 z-10 flex flex-col gap-4">
        {activeStep < steps.length - 1 ? (
          <Button onClick={() => setActiveStep(prev => prev + 1)} className="w-full py-5 text-sm group">
            Continue <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </Button>
        ) : (
          <Button onClick={onComplete} className="w-full py-5 text-sm group bg-brand-accent shadow-[0_0_20px_rgba(99,102,241,0.5)]">
            Get Started <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </Button>
        )}
      </div>
    </div>
  );
};

// 2. DASHBOARD
const Dashboard = ({ onTrack, onCalc, onPay }: any) => (
  <div className="p-6 space-y-8 pb-32 pt-12">
    <header className="flex justify-between items-center">
      <div className="space-y-1">
        <div className="flex items-center gap-2">
           <div className="w-2 h-2 bg-brand-success rounded-full animate-pulse" />
           <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Network Live</span>
        </div>
        <h1 className="text-2xl font-bold">Elena V.</h1>
      </div>
      <div className="flex gap-3">
         <div className="glass p-3 rounded-2xl relative">
            <Bell size={20} className="text-gray-300" />
            <div className="absolute top-2.5 right-2.5 w-2 h-2 bg-brand-accent rounded-full border border-[#050505]" />
         </div>
      </div>
    </header>

    {/* Smart Predictive Hero */}
    <motion.div whileHover={{ y: -5, scale: 1.01 }} transition={{ type: 'spring', damping: 15 }}>
       <GlassCard className="bg-gradient-to-br from-brand-primary/40 to-transparent border-brand-accent/20 overflow-hidden relative">
          <div className="absolute -right-8 -top-8 w-40 h-40 bg-brand-accent/10 rounded-full blur-3xl" />
          <div className="relative z-10 space-y-6">
             <div className="flex items-center gap-2 text-brand-accent">
                <BarChart3 size={16} />
                <span className="text-[10px] font-bold uppercase tracking-widest">Predictive Health Index</span>
             </div>
             
             <div className="flex items-end justify-between">
                <div className="space-y-1">
                   <div className="text-5xl font-mono font-bold">98.4<span className="text-xl text-gray-500 font-sans">%</span></div>
                   <div className="text-xs font-medium text-gray-400">System-wide Reliability</div>
                </div>
                <div className="text-right space-y-1">
                   <div className="px-2 py-1 bg-emerald-500/10 text-emerald-500 text-[10px] font-bold rounded uppercase border border-emerald-500/20 tracking-tighter">Optimal Performance</div>
                   <div className="text-[10px] text-gray-500">Updated 12s ago</div>
                </div>
             </div>

             <div className="flex gap-1 h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="w-3/4 bg-brand-accent glow-accent h-full" />
                <div className="w-1/4 bg-emerald-400 h-full opacity-50" />
             </div>
          </div>
       </GlassCard>
    </motion.div>

    {/* Quick Stats Grid */}
    <div className="grid grid-cols-2 gap-4">
       <GlassCard className="p-4 space-y-2 border-white/5">
          <div className="text-[10px] font-bold text-gray-500 uppercase">Air Volume</div>
          <div className="text-xl font-bold font-mono">1,240<span className="text-sm font-sans ml-1 text-gray-500">kg</span></div>
          <div className="text-[10px] text-brand-accent font-bold tracking-tight">Trending +14%</div>
       </GlassCard>
       <GlassCard className="p-4 space-y-2 border-white/5">
          <div className="text-[10px] font-bold text-gray-500 uppercase">Sea Capacity</div>
          <div className="text-xl font-bold font-mono">24.5<span className="text-sm font-sans ml-1 text-gray-500">TEU</span></div>
          <div className="text-[10px] text-brand-success font-bold tracking-tight">All Ports Clear</div>
       </GlassCard>
    </div>

    {/* Critical Shipments */}
    <div className="space-y-4">
       <div className="flex justify-between items-center">
          <h3 className="font-bold text-lg">Active Command</h3>
          <button className="text-[10px] font-bold text-brand-accent uppercase border-b border-brand-accent/20 pb-0.5" onClick={() => onTrack()}>Real-time Hub</button>
       </div>
       
       <div className="space-y-3">
          {[
            { id: 'T-842-UK', status: 'In Transit', type: 'AIR', eta: 'Tomorrow', route: 'LAX → LHR', critical: true },
            { id: 'T-221-CH', status: 'Processing', type: 'SEA', eta: '12 May', route: 'SHG → LOS', critical: false },
          ].map((s, i) => (
             <GlassCard key={i} onClick={onTrack} className="hover:bg-white/5 cursor-pointer group">
                <div className="flex justify-between items-center mb-3">
                   <div className="flex items-center gap-2">
                       <div className={`p-2 rounded-xl glass ${s.type === 'AIR' ? 'text-brand-accent' : 'text-emerald-400'}`}>
                          {s.type === 'AIR' ? <Plane size={14} /> : <Ship size={14} />}
                       </div>
                       <span className="text-xs font-mono font-bold tracking-tighter text-gray-400">{s.id}</span>
                   </div>
                   {s.critical && (
                      <span className="px-2 py-0.5 bg-brand-warning/10 text-brand-warning text-[8px] font-black uppercase rounded animate-pulse">Critical</span>
                   )}
                </div>
                <div className="flex justify-between items-end">
                   <div className="space-y-1">
                      <div className="text-sm font-black uppercase tracking-wide group-hover:text-brand-accent transition-colors">{s.route}</div>
                      <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{s.status}</div>
                   </div>
                   <div className="text-right">
                      <div className="text-[10px] text-gray-500 font-bold uppercase mb-1">ETA</div>
                      <div className="text-sm font-bold">{s.eta}</div>
                   </div>
                </div>
             </GlassCard>
          ))}
       </div>
    </div>

    {/* Mini World Route Map */}
    <div className="space-y-4">
       <h3 className="font-bold text-lg">Live Visualizer</h3>
       <div className="h-44 rounded-[32px] glass overflow-hidden relative flex items-center justify-center p-4">
          <Globe size={180} className="text-white/5" />
          <div className="absolute inset-0 pointer-events-none opacity-30">
             <div className="absolute top-1/4 left-1/4 w-12 h-12 bg-brand-accent rounded-full blur-2xl" />
             <div className="absolute bottom-1/3 right-1/4 w-16 h-16 bg-emerald-500 rounded-full blur-2xl" />
          </div>
          
          {/* Mock Connection Lines */}
          <svg className="absolute inset-0 w-full h-full stroke-brand-accent/20 fill-none" viewBox="0 0 400 200">
             <path d="M50 100 Q 200 20 350 120" strokeWidth="1" strokeDasharray="4 2" />
             <path d="M80 150 Q 200 80 320 50" strokeWidth="1" strokeDasharray="4 2" />
          </svg>

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-2">
             <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center glow-accent">
                <Truck size={24} className="text-brand-accent" />
             </div>
          </div>
       </div>
    </div>
  </div>
);

// 3. SHIPPING CALCULATOR
const CalculatorScreen = () => {
  const [type, setType] = useState<'AIR' | 'SEA'>('AIR');
  const [step, setStep] = useState(0);

  return (
    <div className="p-6 space-y-8 pb-32 pt-12">
      <h1 className="text-3xl font-bold">Freight Engine</h1>
      
      {/* Mode Select */}
      <div className="glass p-1.5 rounded-[40px] flex gap-1 bg-[#0A1628]/40 border-white/5">
        <button 
          onClick={() => setType('AIR')}
          className={`flex-1 py-4 rounded-[30px] flex items-center justify-center gap-3 transition-all duration-500 ${type === 'AIR' ? 'bg-brand-accent text-white shadow-xl scale-[1.02]' : 'text-gray-500'}`}
        >
          <Plane size={18} className={type === 'AIR' ? 'text-white' : 'text-gray-600'} />
          <span className="text-sm font-bold tracking-tight">Fast Air</span>
        </button>
        <button 
          onClick={() => setType('SEA')}
          className={`flex-1 py-4 rounded-[30px] flex items-center justify-center gap-3 transition-all duration-500 ${type === 'SEA' ? 'bg-brand-accent text-white shadow-xl scale-[1.02]' : 'text-gray-500'}`}
        >
          <Ship size={18} className={type === 'SEA' ? 'text-white' : 'text-gray-600'} />
          <span className="text-sm font-bold tracking-tight">Bulk Sea</span>
        </button>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
           <span className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] ml-2">Shipment Nodes</span>
           <div className="space-y-3">
              <div className="glass h-20 rounded-3xl p-4 flex items-center gap-4 group hover:border-brand-accent/40 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-brand-accent/10 flex items-center justify-center text-brand-accent glow-accent shrink-0">
                  <MapPin size={20} />
                </div>
                <div className="flex-1">
                   <div className="text-[8px] font-bold text-gray-600 uppercase tracking-widest">Origin Terminal</div>
                   <input type="text" placeholder="Berlin, Germany (BER)" className="bg-transparent border-none outline-none text-white w-full text-base font-bold placeholder:text-gray-700 mt-0.5" />
                </div>
              </div>
              <div className="glass h-20 rounded-3xl p-4 flex items-center gap-4 group hover:border-emerald-500/40 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 shrink-0">
                  <MapPin size={20} />
                </div>
                <div className="flex-1">
                   <div className="text-[8px] font-bold text-gray-600 uppercase tracking-widest">Destination Terminal</div>
                   <input type="text" placeholder="Dubai, UAE (DXB)" className="bg-transparent border-none outline-none text-white w-full text-base font-bold placeholder:text-gray-700 mt-0.5" />
                </div>
              </div>
           </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
           <div className="glass p-5 rounded-3xl space-y-1">
              <span className="text-[8px] font-bold text-gray-600 uppercase tracking-widest leading-none">Net Weight</span>
              <div className="flex items-baseline gap-2">
                 <input type="number" placeholder="00" className="bg-transparent border-none outline-none text-2xl font-mono font-bold text-white w-full" />
                 <span className="text-xs font-bold text-gray-500">KG</span>
              </div>
           </div>
           <div className="glass p-5 rounded-3xl space-y-1">
              <span className="text-[8px] font-bold text-gray-600 uppercase tracking-widest leading-none">
                {type === 'AIR' ? 'Chargeable' : 'CBM Volume'}
              </span>
              <div className="flex items-baseline gap-2">
                 <input type="number" placeholder="0.0" className="bg-transparent border-none outline-none text-2xl font-mono font-bold text-white w-full" />
                 <span className="text-xs font-bold text-gray-500">{type === 'AIR' ? 'V-KG' : 'M³'}</span>
              </div>
           </div>
        </div>
      </div>

      <GlassCard className="bg-brand-accent/10 border-brand-accent/20 mt-6 relative overflow-hidden">
         <div className="absolute top-0 right-0 p-4">
            <BarChart3 size={40} className="text-brand-accent/20" />
         </div>
         <div className="space-y-5">
              <div className="relative">
                <div className="text-4xl font-mono font-bold">$3,180.00</div>
              </div>
            
            <div className="h-px bg-brand-accent/10" />
            
            <div className="flex justify-between items-center">
               <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-brand-accent rounded-full animate-pulse shadow-[0_0_8px_#6366f1]" />
                  <span className="text-[10px] font-bold text-gray-400">ETA: 4 business days</span>
               </div>
               <button className="text-[10px] font-bold text-brand-accent uppercase underline underline-offset-4">Details</button>
            </div>

            <Button className="w-full py-5 rounded-[24px]">Generate Booking</Button>
         </div>
      </GlassCard>
    </div>
  );
};

// 4. TRACKER DETAIL
const TrackerScreen = () => (
  <div className="p-6 space-y-8 pb-32 pt-12">
    <div className="flex items-center gap-4">
       <div className="glass p-3 rounded-2xl cursor-pointer hover:bg-white/5">
          <ArrowRight className="rotate-180" size={20} />
       </div>
       <h1 className="text-3xl font-bold italic">Node Tracking</h1>
    </div>

    <GlassCard className="bg-[#0A1628]/40 border-brand-accent/20">
       <div className="flex justify-between items-start mb-8">
          <div className="space-y-1">
             <div className="text-[10px] font-black uppercase text-gray-500 tracking-[0.2em]">Transaction ID</div>
             <div className="text-2xl font-mono font-bold tracking-tight">TRK-24-LON-DXB-981</div>
          </div>
          <div className="text-right">
             <div className="px-3 py-1 bg-brand-accent glow-accent rounded-full text-[10px] font-black uppercase tracking-widest inline-block shadow-lg">In Transit</div>
          </div>
       </div>

       {/* Ultra Modern Route Path */}
       <div className="relative pt-12 pb-8">
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-white/5 -translate-y-1/2 rounded-full overflow-hidden">
             <div className="absolute left-0 top-0 bottom-0 w-3/4 bg-brand-accent glow-accent rounded-full">
                <div className="w-full h-full bg-[linear-gradient(90deg,transparent_0%,white_50%,transparent_100%)] bg-[length:50px_100%] absolute animate-[shine_2s_linear_infinite]" />
             </div>
          </div>
          
          <div className="relative flex justify-between">
             <div className="flex flex-col items-center gap-4 -mt-10">
                <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center text-brand-accent glow-accent border-brand-accent relative z-10">
                   <MapPin size={24} />
                </div>
                <div className="text-center">
                   <div className="text-[10px] font-black uppercase text-brand-accent tracking-widest">Berlin</div>
                   <div className="text-[8px] font-bold text-gray-500 mt-0.5 font-mono">14.04.24</div>
                </div>
             </div>
             <div className="flex flex-col items-center gap-4 -mt-10">
                <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center text-brand-accent glow-accent border-brand-accent scale-110 relative z-10 shadow-2xl">
                   <Plane size={24} className="animate-pulse" />
                </div>
                <div className="text-center">
                   <div className="text-[10px] font-black uppercase text-white tracking-widest">In Transit</div>
                   <div className="text-[8px] font-bold text-brand-accent mt-0.5 font-mono uppercase">Predictive</div>
                </div>
             </div>
             <div className="flex flex-col items-center gap-4 -mt-10 opacity-40">
                <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center text-gray-400 relative z-10">
                   <MapPin size={24} />
                </div>
                <div className="text-center">
                   <div className="text-[10px] font-black uppercase text-gray-500 tracking-widest">Dubai</div>
                   <div className="text-[8px] font-bold text-gray-600 mt-0.5 font-mono">18.04.24</div>
                </div>
             </div>
          </div>
       </div>
    </GlassCard>

    <div className="space-y-6">
       <h3 className="font-bold text-lg border-l-4 border-brand-accent pl-4 tracking-tight">Timeline Ledger</h3>
       <div className="space-y-8 relative ml-4">
          <div className="absolute left-[-1.5px] top-4 bottom-4 w-[1px] bg-white/5" />
          
          {[
            { label: 'Origin Received', loc: 'Terminal A-1, Berlin', time: '14.04.24 • 08:32', checked: true },
            { label: 'X-Ray Cleared', loc: 'Berlin Security Node', time: '14.04.24 • 14:20', checked: true },
            { label: 'Airborne', loc: 'Flight QA-421', time: '15.04.24 • 02:15', current: true },
            { label: 'Arrival (DXB)', loc: 'Port Node 24', time: 'Est. 18.04.24', checked: false },
            { label: 'Asset Delivered', loc: 'Final Hub', time: 'Est. 19.04.24', checked: false },
          ].map((t, i) => (
             <div key={i} className={`relative pl-8 transition-opacity duration-500 ${t.checked || t.current ? 'opacity-100' : 'opacity-30'}`}>
                <div className={`absolute left-[-6.5px] top-1.5 w-3 h-3 rounded-full border-2 border-[#050505] ${t.current ? 'bg-brand-accent glow-accent scale-150 animate-pulse' : (t.checked ? 'bg-emerald-500' : 'bg-gray-800')}`} />
                <div className="space-y-1">
                   <div className={`text-sm font-black uppercase tracking-wide ${t.current ? 'text-brand-accent' : 'text-white'}`}>{t.label}</div>
                   <div className="text-xs font-bold text-gray-500">{t.loc}</div>
                   <div className="text-[9px] font-mono font-bold text-gray-600 uppercase mt-1">{t.time}</div>
                </div>
             </div>
          ))}
       </div>
    </div>
  </div>
);

// 5. PAYMENT
const PaymentScreen = () => (
  <div className="p-6 space-y-8 pb-32 pt-12">
    <h1 className="text-3xl font-bold">Ledger Settlement</h1>
     
     <GlassCard className="bg-brand-primary/40 border-white/5 space-y-8 p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-accent/5 rounded-full blur-3xl" />
        
        <div className="space-y-6">
           <div className="flex justify-between items-center">
              <span className="text-[10px] font-black uppercase text-gray-500 tracking-[0.2em]">Shipment Invoice</span>
              <span className="font-mono text-xs font-bold text-brand-accent">#INV-9812-XA</span>
           </div>
           
           <div className="space-y-3">
              {[
                { l: 'Base Logistics', v: '$2,850.00' },
                { l: 'Regulatory Node Duty', v: '$240.00' },
                { l: 'Asset Vault Insurance', v: '$90.00' },
              ].map((item, i) => (
                 <div key={i} className="flex justify-between items-center text-sm">
                    <span className="text-gray-400 font-medium">{item.l}</span>
                    <span className="font-mono font-bold text-white">{item.v}</span>
                 </div>
              ))}
           </div>
        </div>

        <div className="h-[2px] bg-white/5 rounded-full" />

        <div className="flex justify-between items-center">
           <span className="text-lg font-bold">Settlement Total</span>
                   <div className="text-3xl font-mono font-bold text-white shadow-[0_0_15px_rgba(99,102,241,0.5)]">$3,180.00</div>
        </div>
     </GlassCard>

     <div className="space-y-4">
        <span className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] ml-2">Channel Routing</span>
        <div className="space-y-3">
           {[
             { n: 'Secure Digital Vault (AMEX)', icon: CreditCard, active: true },
             { n: 'Smart Contract Transfer', icon: ShieldCheck, active: false },
             { n: 'On-Arrival Settlement', icon: MapPin, active: false },
           ].map((m, i) => (
              <GlassCard key={i} className={`flex items-center justify-between group transition-all ${m.active ? 'bg-brand-accent/10 border-brand-accent/40' : 'hover:bg-white/5 opacity-60'}`}>
                 <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-xl glass ${m.active ? 'text-brand-accent glow-accent' : 'text-gray-500'}`}>
                       <m.icon size={20} />
                    </div>
                    <span className={`text-sm font-black uppercase tracking-tight ${m.active ? 'text-white' : 'text-gray-500'}`}>{m.n}</span>
                 </div>
                 {m.active && <div className="w-2 h-2 bg-brand-accent rounded-full glow-accent" />}
              </GlassCard>
           ))}
        </div>
     </div>

     <Button className="w-full py-6 text-lg tracking-widest uppercase italic bg-brand-accent glow-accent">
        Authorize Settlement Node
     </Button>
  </div>
);

// 6. ADMIN
const AdminPanel = () => (
  <div className="p-6 space-y-8 pb-32 pt-12">
     <div className="flex justify-between items-end">
        <div className="space-y-1">
           <div className="text-[10px] font-black text-brand-success uppercase tracking-[0.2em]">Administrator Level</div>
           <h1 className="text-3xl font-bold">Global View</h1>
        </div>
        <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center border-brand-success/20 text-brand-success glow-emerald">
           <BarChart3 size={24} />
        </div>
     </div>

     <div className="grid grid-cols-2 gap-4">
        <GlassCard className="p-6 space-y-4 bg-emerald-500/5 border-emerald-500/20">
           <div className="w-10 h-10 glass rounded-xl flex items-center justify-center text-brand-success">
              <Database size={20} />
           </div>
           <div>
              <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Active nodes</div>
              <div className="text-3xl font-mono font-bold">1,842</div>
           </div>
        </GlassCard>
        <GlassCard className="p-6 space-y-4 bg-brand-accent/5 border-brand-accent/20">
           <div className="w-10 h-10 glass rounded-xl flex items-center justify-center text-brand-accent">
              <Calculator size={20} />
           </div>
           <div>
              <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Daily Revenue</div>
              <div className="text-3xl font-mono font-bold">$124.2k</div>
           </div>
        </GlassCard>
     </div>

     <div className="space-y-4">
        <h3 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] ml-2">Quick Command</h3>
        <div className="grid grid-cols-2 gap-3">
           <button className="glass p-5 rounded-3xl flex flex-col items-center gap-3 hover:bg-brand-accent/10 transition-all group">
              <User size={24} className="text-brand-accent group-hover:scale-110 transition-transform" />
              <span className="text-[10px] font-bold uppercase">Users</span>
           </button>
           <button className="glass p-5 rounded-3xl flex flex-col items-center gap-3 hover:bg-brand-accent/10 transition-all group">
              <Settings size={24} className="text-brand-accent group-hover:scale-110 transition-transform" />
              <span className="text-[10px] font-bold uppercase">Pricing</span>
           </button>
           <button className="glass p-5 rounded-3xl flex flex-col items-center gap-3 hover:bg-brand-accent/10 transition-all group">
              <ShieldCheck size={24} className="text-brand-accent group-hover:scale-110 transition-transform" />
              <span className="text-[10px] font-bold uppercase">Privacy</span>
           </button>
           <button className="glass p-5 rounded-3xl flex flex-col items-center gap-3 hover:bg-brand-accent/10 transition-all group">
              <FileText size={24} className="text-brand-accent group-hover:scale-110 transition-transform" />
              <span className="text-[10px] font-bold uppercase">Reports</span>
           </button>
        </div>
     </div>

     <GlassCard className="p-0 border-white/5 overflow-hidden">
        <div className="p-4 border-b border-white/5 flex justify-between items-center bg-white/5">
           <span className="text-[10px] font-black uppercase tracking-widest">Live Terminal Log</span>
           <div className="flex gap-1">
              <div className="w-1 h-1 bg-brand-success rounded-full" />
              <div className="w-1 h-1 bg-brand-success rounded-full" />
              <div className="w-1 h-1 bg-brand-success rounded-full" />
           </div>
        </div>
        <div className="p-4 space-y-3 font-mono text-[9px]">
           <div className="flex gap-3 text-emerald-500/80">
              <span className="font-bold opacity-50">14:32:11</span>
              <span>SUCC: TRK-981-DXB node acknowledged</span>
           </div>
           <div className="flex gap-3 text-gray-500">
              <span className="font-bold opacity-50">14:32:08</span>
              <span>INFO: API handshake with Node Cluster-4</span>
           </div>
           <div className="flex gap-3 text-brand-accent/80">
              <span className="font-bold opacity-50">14:32:01</span>
              <span>AUTH: Sterling admin session renewed</span>
           </div>
        </div>
     </GlassCard>
  </div>
);

// --- MAIN APP COMPONENT ---

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('ONBOARDING');
  const [showPlusMenu, setShowPlusMenu] = useState(false);
  const [showAI, setShowAI] = useState(false);

  const renderScreen = () => {
    switch (currentScreen) {
      case 'ONBOARDING': return <Onboarding onComplete={() => setCurrentScreen('DASHBOARD')} />;
      case 'DASHBOARD': return <Dashboard onTrack={() => setCurrentScreen('TRACKER')} onCalc={() => setCurrentScreen('CALCULATOR')} onPay={() => setCurrentScreen('PAYMENT')} />;
      case 'CALCULATOR': return <CalculatorScreen />;
      case 'TRACKER': return <TrackerScreen />;
      case 'PAYMENT': return <PaymentScreen />;
      case 'ADMIN': return <AdminPanel />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="relative min-h-screen bg-[#050505] text-white overflow-hidden flex flex-col font-sans">
      
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-0 left-0 w-full h-[50vh] bg-gradient-to-b from-brand-accent/5 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(99,102,241,0.05)_0%,transparent_50%)]" />
      </div>

      <main className="flex-1 overflow-y-auto scrollbar-hide z-10 relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScreen}
            initial={{ opacity: 0, filter: 'blur(10px)', y: 10 }}
            animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            exit={{ opacity: 0, filter: 'blur(10px)', y: -10 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-md mx-auto"
          >
            {renderScreen()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Modern Bottom Tab Bar */}
      <AnimatePresence>
        {currentScreen !== 'ONBOARDING' && (
          <motion.nav 
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-0 left-0 right-0 z-40 p-0 max-w-md mx-auto"
          >
            <div className="glass-navy h-16 flex justify-between items-center relative shadow-2xl">
              <button 
                onClick={() => setCurrentScreen('DASHBOARD')}
                className={`flex-1 flex flex-col items-center gap-1 p-2 transition-all duration-300 ${currentScreen === 'DASHBOARD' ? 'text-brand-accent' : 'text-gray-500'}`}
              >
                <Home size={18} />
                <span className="text-[7px] font-bold uppercase tracking-widest">Hub</span>
              </button>
              <button 
                onClick={() => setCurrentScreen('CALCULATOR')}
                className={`flex-1 flex flex-col items-center gap-1 p-2 transition-all duration-300 ${currentScreen === 'CALCULATOR' ? 'text-brand-accent' : 'text-gray-500'}`}
              >
                <BarChart3 size={18} />
                <span className="text-[7px] font-bold uppercase tracking-widest">Flow</span>
              </button>

              <div className="relative px-3 flex items-center justify-center">
                 <motion.button 
                   whileTap={{ scale: 0.9 }}
                   onClick={() => setShowPlusMenu(true)}
                   className="w-12 h-12 rounded-full bg-brand-accent flex items-center justify-center shadow-[0_0_20px_rgba(99,102,241,0.6)] transform -translate-y-4"
                 >
                   <Plus size={24} className="text-white" />
                 </motion.button>
              </div>

              <button 
                onClick={() => setCurrentScreen('PAYMENT')}
                className={`flex-1 flex flex-col items-center gap-1 p-2 transition-all duration-300 ${currentScreen === 'PAYMENT' ? 'text-brand-accent' : 'text-gray-500'}`}
              >
                <CreditCard size={18} />
                <span className="text-[7px] font-bold uppercase tracking-widest">Vault</span>
              </button>
              <button 
                onClick={() => setCurrentScreen('ADMIN')}
                className={`flex-1 flex flex-col items-center gap-1 p-2 transition-all duration-300 ${currentScreen === 'ADMIN' ? 'text-brand-accent' : 'text-gray-500'}`}
              >
                <Database size={18} />
                <span className="text-[7px] font-bold uppercase tracking-widest">Ops</span>
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Plus Menu Overlay */}
      <AnimatePresence>
        {showPlusMenu && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-8 bg-black/60 backdrop-blur-2xl"
            onClick={() => setShowPlusMenu(false)}
          >
            <div className="grid grid-cols-2 gap-6 w-full max-w-xs">
              {[
                { icon: Plane, label: 'Create Shipment', color: 'text-brand-accent', delay: 0.05 },
                { icon: Scan, label: 'Scan & Track', color: 'text-emerald-400', delay: 0.1 },
                { icon: Calculator, label: 'Instant Quote', color: 'text-brand-warning', delay: 0.15 },
                { icon: MessageSquare, label: 'AI Copilot', color: 'text-white', delay: 0.2, bg: 'bg-brand-accent glow-accent', action: () => setShowAI(true) },
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, scale: 0.8, y: 30 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ delay: item.delay, type: 'spring', damping: 12 }}
                  className="space-y-3 text-center cursor-pointer group"
                  onClick={(e) => {
                    e.stopPropagation();
                    if(item.action) item.action();
                    setShowPlusMenu(false);
                  }}
                >
                  <div className={`w-20 h-20 rounded-[32px] glass flex items-center justify-center mx-auto group-hover:scale-110 transition-transform ${item.bg || ''}`}>
                    <item.icon size={28} className={item.color} />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-[0.2em]">{item.label}</span>
                </motion.div>
              ))}
            </div>
            
            <motion.button 
              initial={{ rotate: -45, scale: 0.5 }}
              animate={{ rotate: 0, scale: 1 }}
              className="absolute bottom-16 w-16 h-16 glass rounded-full flex items-center justify-center text-white"
            >
               <Plus size={32} className="rotate-45" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* AI Bot Sheet */}
      <AnimatePresence>
        {showAI && (
          <motion.div 
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 20, stiffness: 100 }}
            className="fixed inset-x-0 bottom-0 z-[60] bg-black/80 backdrop-blur-3xl rounded-t-[50px] border-t border-white/5 h-[85vh] flex flex-col max-w-md mx-auto"
          >
             <div className="w-16 h-1.5 bg-white/10 rounded-full mx-auto my-6 shrink-0 cursor-pointer" onClick={() => setShowAI(false)} />
             
             <header className="px-8 pb-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                   <div className="w-14 h-14 bg-brand-accent rounded-[22px] flex items-center justify-center glow-accent shadow-2xl">
                      <MessageSquare size={28} className="text-white" />
                   </div>
                   <div>
                      <h3 className="text-xl font-bold italic tracking-tight">LogiNova Copilot</h3>
                      <div className="flex items-center gap-1.5">
                         <div className="w-1.5 h-1.5 bg-brand-success rounded-full animate-pulse" />
                         <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">Neural Live</span>
                      </div>
                   </div>
                </div>
                <button className="glass p-3 rounded-2xl" onClick={() => setShowAI(false)}>
                   <ChevronRight className="rotate-90" size={20} />
                </button>
             </header>

             <div className="flex-1 overflow-y-auto px-8 py-4 space-y-8 scrollbar-hide">
                <div className="flex gap-4 max-w-[85%]">
                   <div className="w-10 h-10 glass rounded-2xl flex items-center justify-center shrink-0 border-brand-accent/20">
                      <Database size={20} className="text-brand-accent" />
                   </div>
                   <div className="glass p-6 rounded-[30px] rounded-tl-none space-y-3 bg-white/5">
                      <p className="text-sm leading-relaxed font-medium">Monitoring cluster nodes... Good morning Sterling. TRK-981 is crossing the Mediterranean. Predicted arrival at DXB Port is 4.2 hours ahead of schedule.</p>
                      <div className="flex gap-2">
                         <button className="px-3 py-1.5 glass rounded-full text-[9px] font-bold uppercase tracking-wider text-brand-accent">View Route</button>
                         <button className="px-3 py-1.5 glass rounded-full text-[9px] font-bold uppercase tracking-wider text-emerald-400">Gen Docs</button>
                      </div>
                   </div>
                </div>

                <div className="flex gap-4 max-w-[85%] ml-auto flex-row-reverse">
                   <div className="w-10 h-10 glass rounded-2xl flex items-center justify-center shrink-0">
                      <User size={20} />
                   </div>
                   <div className="bg-brand-accent/20 border border-brand-accent/20 p-6 rounded-[30px] rounded-tr-none">
                      <p className="text-sm font-medium">Analyze terminal fees for Dubai last month.</p>
                   </div>
                </div>
             </div>

             <div className="p-8 bg-black/40 border-t border-white/5">
                <div className="glass rounded-[28px] p-2 flex items-center gap-2 group focus-within:border-brand-accent/50 transition-all">
                   <input 
                    type="text" 
                    placeholder="Command AI..." 
                    className="flex-1 bg-transparent px-5 outline-none text-sm font-medium placeholder:text-gray-600" 
                  />
                   <button className="w-12 h-12 bg-brand-accent rounded-full flex items-center justify-center glow-accent shadow-lg active:scale-90 transition-transform">
                      <ArrowRight size={22} />
                   </button>
                </div>
             </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes shine {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(400%); }
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
