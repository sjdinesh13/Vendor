import React, { useState, useEffect, useMemo, useRef } from 'react';
import ReactDOM from 'react-dom';
import { Chart, registerables } from 'chart.js';
Chart.register(...registerables);
import { createClient } from '@supabase/supabase-js';
    // --- ICONS (Lucide Style SVGs) ---
    const Icons = {
      Home: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
      Package: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m16.5 9.4-9-5.19"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>,
      Wallet: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/></svg>,
      Grid: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>,
      BarChart: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" x2="12" y1="20" y2="10"/><line x1="18" x2="18" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="16"/></svg>,
      Receipt: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17V7"/></svg>,
      Settings: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.1a2 2 0 0 1-1-1.74v-.47a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.35a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>,
      Bell: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>,
      Plus: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>,
      Truck: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="16" height="13" x="1" y="3" rx="2"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/><path d="M17 3h4a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-2"/></svg>,
      Box: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M12 12l8-4.5"/><path d="M12 12v9"/><path d="M12 12L4 7.5"/></svg>,
      BoxOpen: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 7L4 12v9l8 4.5L20 21v-9l-8-4.5z"/><path d="M12 7v9"/><path d="M12 16l8-4.5"/><path d="M12 16L4 11.5"/><path d="m16 7 4-2.5"/><path d="m8 7-4-2.5"/></svg>,
      Alert: () => <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>,
      Award: () => <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>,
      Tool: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>,
      CheckCircle: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>,
      AlertTriangle: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
      Info: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>,
      Pencil: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></svg>,
      Tag: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></svg>,
      Trash: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
    };

    // --- BIGGER MOCK DATABASE OF TOOLS ---
    // --- UPDATED BIGGER MOCK DATABASE WITH IMAGE DATA ---
const HARDWARE_DB = [
  { name: 'Cement (all types)', hsn: '2523', category: 'Construction', gst: 18 },
  { name: 'Sand/Gravel', hsn: '2505', category: 'Construction', gst: 5 },
  { name: 'Bricks (building/fly ash)', hsn: '6901', category: 'Construction', gst: 5 },
  { name: 'TMT Bars/Steel', hsn: '7214', category: 'Construction', gst: 18 },
  { name: 'Marble/Granite (cut)', hsn: '6802', category: 'Flooring', gst: 18 },
  { name: 'Door hinges (base metal)', hsn: '83024110', category: 'Fittings', gst: 18 },
  { name: 'Door locks/padlocks', hsn: '8301', category: 'Fittings', gst: 18 },
  { name: 'Door handles/fittings', hsn: '8302', category: 'Fittings', gst: 18 },
  { name: 'Hardware (screws, nails)', hsn: '8302', category: 'Hardware', gst: 18 },
  { name: 'Door stoppers (base metal)', hsn: '8302', category: 'Fittings', gst: 18 },
  { name: 'Paints/Varnishes', hsn: '3208', category: 'Painting', gst: 18 },
  { name: 'Wallpapers/Wall coverings', hsn: '4814', category: 'Interior', gst: 18 },
  { name: 'Ceramic/Vitrified Tiles', hsn: '6907', category: 'Flooring', gst: 18 },
  { name: 'Bamboo/Plastic Flooring', hsn: 'Various', category: 'Flooring', gst: 18 },
  { name: 'Plywood/Veneer Sheets', hsn: '4408', category: 'Carpentry', gst: 18 },
  { name: 'Laminates (plastic/man-made)', hsn: '3921', category: 'Interior', gst: 18 },
  { name: 'Electrical wires/cables', hsn: '8544', category: 'Electrical', gst: 18 },
  { name: 'Plumbing (pipes, fittings)', hsn: '7304', category: 'Plumbing', gst: 18 },
  { name: 'Lighting fixtures/LEDs', hsn: '9405', category: 'Electrical', gst: 18 },
  { name: 'AAC Panels/Blocks', hsn: '6811', category: 'Construction', gst: 18 },
  { name: 'Hollow Concrete Blocks', hsn: '6810', category: 'Construction', gst: 18 },
  { name: 'Interior Wall Putty', hsn: '3212', category: 'Painting', gst: 18 },
  { name: 'Electrical Switches', hsn: '8536', category: 'Electrical', gst: 18 },
  { name: 'UPVC Doors/Windows', hsn: '3925', category: 'Fittings', gst: 18 },
  { name: 'Water Tanks (plastic)', hsn: '3922', category: 'Plumbing', gst: 18 },
  { name: 'Wash Basins (ceramic)', hsn: '6910', category: 'Sanitary', gst: 18 },
  { name: 'Roofing Sheets (GI/Aluminium)', hsn: '7308', category: 'Construction', gst: 18 },
  { name: 'Adhesives/Sealants', hsn: '3506', category: 'Hardware', gst: 18 },
  { name: 'PVC Pipes/Fittings', hsn: '3917', category: 'Plumbing', gst: 18 },
  { name: 'Sanitary Fittings (faucets/CIP)', hsn: '7412', category: 'Sanitary', gst: 18 }
];

// --- UPDATED selectSuggestion function inside ProductForm ---
const selectSuggestion = (item) => {
  setForm((f) => ({
    ...f,
    name: item.name,
    hsn: item.hsn,
    category: item.category,
    gstPercent: item.gst // Automatically populates GST percentage
  }));
  setSuggestions([]);
};

    ;

   // --- UPDATED HELPER LOGIC (Weight-Based Vehicle Selection) ---
// --- UPDATED HELPER LOGIC (Optimized for Construction Logistics) ---
    const calculateVehicle = (l, w, h, weight) => {
      const wt = Number(weight);
      const length = Number(l);
      const width = Number(w);
      const height = Number(h);
      
      // 1. Two Wheeler (Bike) - For very light items/tools under 50kg
      if (wt < 50 && length < 100) return 'Two Wheeler (Bike)';

      // 2. 3-Wheeler Cargo Auto (500kg - 800kg)
      // Best for: Small cement loads, tiles, small hardware
      if (wt <= 800 && length <= 200 && width <= 150) {
          return '3-Wheeler Cargo Auto';
      }

      // 3. Small Lorry (2,000kg - 4,000kg)
      // Best for: Bricks, small sand quantities, steel rods
      if (wt <= 4000 && length <= 430 && width <= 210) {
          return 'Small Lorry (4-Wheel)';
      }

      // 4. Medium Lorry (7,000kg - 16,000kg)
      // Best for: Large cement orders, bulk gravel
      if (wt <= 16000 && length <= 700 && width <= 250) {
          return 'Medium Lorry (6-Wheel)';
      }

      // 5. Heavy Duty Truck / 20-Ton (20,000kg+)
      // Best for: Major construction projects
      return 'Heavy Duty Truck (Multi-Axle)';
    };

// --- UPDATED VEHICLE RENDERER (Dynamic Wheel & Axle Design) ---
const renderVehicleAnimation = () => {
    if (!vehicleSuggestion) return null;
    
    let icon = null;
    let animClass = '';
    let color = '';

    // --- 1. 3-WHEELER CARGO AUTO (Small wheels, thin tires, simple rim) ---
    if (vehicleSuggestion.includes('3-Wheeler')) {
         icon = (
          <svg viewBox="0 0 100 60" className="w-24 h-24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="25" cy="50" r="7" className="fill-gray-800/20 stroke-2" /> {/* Small thin wheel */}
              <circle cx="75" cy="50" r="7" className="fill-gray-800/20 stroke-2" />
              <path d="M15 50 L85 50" className="stroke-2" /> {/* Light Chassis */}
              <path d="M15 50 L15 25 L40 25 L40 50" className="fill-yellow-500/10" />
              <path d="M40 50 L40 15 L70 15 L85 30 L85 50" />
              <path d="M25 50 L25 45 M75 50 L75 45" className="stroke-1" /> {/* Lightweight suspension */}
          </svg>
        );
        animClass = 'vehicle-anim-auto';
        color = 'text-yellow-600';
    }

    // --- 2. SMALL LORRY (4 Wheels, Medium Comm. tires, Heavy duty rim) ---
    else if (vehicleSuggestion.includes('Small Lorry')) {
         icon = (
          <svg viewBox="0 0 120 60" className="w-32 h-24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="30" cy="50" r="9" className="fill-gray-800/30 stroke-[2.5]" /> {/* Thicker tires */}
              <circle cx="90" cy="50" r="9" className="fill-gray-800/30 stroke-[2.5]" />
              <circle cx="30" cy="50" r="3" className="fill-current opacity-50" /> {/* Heavy rim center */}
              <circle cx="90" cy="50" r="3" className="fill-current opacity-50" />
              <path d="M10 50 L110 50" className="stroke-[3]" /> {/* Stronger chassis */}
              <rect x="10" y="15" width="70" height="35" rx="2" className="fill-blue-500/10" />
              <path d="M30 50 L30 42 M26 42 L34 42" className="stroke-2" /> {/* Stronger suspension leaf */}
          </svg>
        );
        animClass = 'vehicle-anim-truck';
        color = 'text-blue-600';
    }

    // --- 3. MEDIUM LORRY (6 Wheels, Dual Rear Axle, Industrial suspension) ---
    else if (vehicleSuggestion.includes('Medium Lorry')) {
         icon = (
          <svg viewBox="0 0 140 60" className="w-40 h-28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="110" cy="50" r="10" className="fill-gray-800/40 stroke-[3]" /> {/* Front Axle */}
              <circle cx="30" cy="50" r="10" className="fill-gray-800/40 stroke-[3]" /> {/* Dual Rear Axle 1 */}
              <circle cx="55" cy="50" r="10" className="fill-gray-800/40 stroke-[3]" /> {/* Dual Rear Axle 2 */}
              <path d="M10 50 L130 50" className="stroke-[4]" /> {/* Heavy Chassis */}
              <rect x="10" y="10" width="90" height="40" className="fill-green-500/10" />
              <path d="M30 40 L55 40 M42 40 L42 50" className="stroke-2" /> {/* Industrial leaf spring */}
          </svg>
        );
        animClass = 'vehicle-anim-truck';
        color = 'text-green-600';
    }

    // --- 4. LARGE LORRY (Multi-Axle, Extra-thick tires, Reinforced chassis) ---
    else if (vehicleSuggestion.includes('Heavy Duty')) {
         icon = (
          <svg viewBox="0 0 160 60" className="w-48 h-32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="130" cy="52" r="10" className="fill-black/50 stroke-[3.5]" /> {/* Front */}
              <circle cx="25" cy="52" r="10" className="fill-black/50 stroke-[3.5]" /> {/* Triple Rear Axles */}
              <circle cx="50" cy="52" r="10" className="fill-black/50 stroke-[3.5]" />
              <circle cx="75" cy="52" r="10" className="fill-black/50 stroke-[3.5]" />
              <rect x="10" y="48" width="140" height="5" className="fill-current" /> {/* Reinforced Chassis */}
              <rect x="10" y="10" width="110" height="38" className="fill-gray-500/20" />
              <path d="M25 42 L75 42" className="stroke-[3]" /> {/* Heavy Heavy Suspension */}
          </svg>
        );
        animClass = 'vehicle-anim-truck';
        color = 'text-purple-600';
    }
    // ... logic for Bike (Two Wheeler) remains as default
};

    const getGreeting = () => {
      const hour = new Date().getHours();
      if (hour < 12) return 'Good Morning';
      if (hour < 18) return 'Good Afternoon';
      return 'Good Evening';
    };
    // --- SUPABASE CONFIGURATION ---
    const SUPABASE_URL = 'https://dmrrycyzgekxuklxmlei.supabase.co';
    const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRtcnJ5Y3l6Z2VreHVrbHhtbGVpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjkxMTg2MzUsImV4cCI6MjA4NDY5NDYzNX0.z_wFfLa0xwJH1WXMucmJD6xd7X7wPw1rY_bMmNTkN6M';
    const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

    // --- UPDATED SPLASH SCREEN COMPONENT WITH TOOLS ANIMATION ---
   const SplashScreen = () => {
      return (
        <div className="splash-container">
            <div className="relative flex items-center justify-center w-64 h-64">
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
                    <div className="splash-hammer absolute text-gray-400">
                        <svg width="120" height="120" viewBox="0 0 24 24" fill="currentColor"><path d="M22.6 6.7c-.5-.5-1.3-.5-1.8 0l-2.4 2.4c-.4.4-.4 1.1 0 1.5.2.2.5.3.7.3.3 0 .5-.1.7-.3l2.4-2.4c.5-.5.5-1.3 0-1.8zM4.6 20.3L9.3 25l6.4-6.4-4.7-4.7L4.6 20.3z"/><rect x="2" y="16" width="12" height="4" rx="1" transform="rotate(45 8 18)" fill="#5A5A5A"/></svg>
                    </div>
                    <div className="splash-spanner absolute text-brandYellow">
                        <svg width="120" height="120" viewBox="0 0 24 24" fill="currentColor"><path d="M22.7 19.3l-6.6-6.6c.8-1.7.6-3.7-.7-5.1-1.7-1.7-4.4-2-6.2-.6l3.3 3.3c.2.2.2.5 0 .7-.2.2-.5.2-.7 0l-3.3-3.3c-1.4 1.8-1.1 4.5.6 6.2 1.3 1.3 3.3 1.5 5.1.7l6.6 6.6c.4.4 1 .4 1.4 0 .4-.4.4-1 .4-1.4z"/></svg>
                    </div>
                    <div className="splash-spark absolute text-white">
                        <svg width="140" height="140" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15 8 21 9 17 14 18 20 12 17 6 20 7 14 3 9 9 8 12 2" /></svg>
                    </div>
                </div>

                <div className="splash-logo-reveal flex flex-col items-center gap-4 z-10">
                    <div className="w-24 h-24 rounded-2xl bg-brandYellow flex items-center justify-center shadow-glow">
                        <span className="text-5xl font-black text-black">D</span>
                    </div>
                    <div className="text-center">
                        <h1 className="text-3xl font-bold text-white tracking-wide">DECHTA</h1>
                        <p className="text-gray-400 text-sm uppercase tracking-widest mt-1">Premium Seller Hub</p>
                    </div>
                </div>
            </div>
        </div>
      );
    };

    // --- UI COMPONENTS ---
    const Toast = ({ message, type, onClose }) => {
      useEffect(() => {
        const timer = setTimeout(onClose, 3000);
        return () => clearTimeout(timer);
      }, []);
      const colors =
        type === 'success'
          ? 'bg-green-500'
          : type === 'error'
          ? 'bg-red-500'
          : 'bg-blue-500';
      
      const Icon = type === 'success' ? Icons.CheckCircle : type === 'error' ? Icons.AlertTriangle : Icons.Info;

      return (
        <div className={`fixed bottom-5 right-5 ${colors} text-white px-6 py-3 rounded-xl shadow-2xl flex items-center gap-3 slide-in z-50 no-print`}>
          <Icon />
          <span className="font-medium text-sm">{message}</span>
        </div>
      );
    };

    // -------------------------------------------------------------------
    // 1. UPDATED MODAL COMPONENT WITH PORTAL (FIXED OVERLAY ISSUE)
    // -------------------------------------------------------------------
    const BoostPaymentModal = ({ product, onClose, onConfirm }) => {
        const [plan, setPlan] = useState('30days'); // '30days' or '15days'
        const [processing, setProcessing] = useState(false);
        const [completed, setCompleted] = useState(false);

        const handlePay = () => {
            setProcessing(true);
            setTimeout(() => {
                setProcessing(false);
                setCompleted(true);
                setTimeout(() => {
                    onConfirm(product.id);
                }, 1500);
            }, 2000);
        };

        const totalPayable = plan === '30days' ? 399 : 249;

        // Use React Portal to render at body level
        return ReactDOM.createPortal(
            <div className="fixed inset-0 z-[9999] flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm p-0 sm:p-4 fade-in">
                {/* Success View */}
                {completed ? (
                    <div className="bg-white dark:bg-slate-900 w-full max-w-sm rounded-3xl p-8 flex flex-col items-center justify-center text-center shadow-2xl modal-slide-up border border-green-500/50 relative overflow-hidden">
                        <div className="absolute inset-0 bg-green-500/10 animate-pulse"></div>
                        <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center text-white mb-4 shadow-lg scale-110">
                            <Icons.CheckCircle />
                        </div>
                        <h3 className="text-2xl font-black text-gray-900 dark:text-white relative z-10">Boost Active!</h3>
                        <p className="text-gray-500 mt-2 text-sm relative z-10">"{product.name}" is now being promoted.</p>
                    </div>
                ) : (
                    // Selection View
                    <div className="bg-white dark:bg-slate-950 w-full max-w-md sm:rounded-3xl rounded-t-3xl overflow-hidden shadow-2xl modal-slide-up relative flex flex-col max-h-[90vh]">
                        {/* Header Area */}
                        <div className="bg-[#FFF9C4] p-6 text-center pb-8 relative">
                            <button onClick={onClose} className="absolute top-4 left-4 text-black hover:bg-black/10 rounded-full p-2 transition">
                                ✕
                            </button>
                            <div className="flex justify-end absolute top-4 right-4">
                                <span className="text-blue-600 font-bold text-xs uppercase cursor-pointer">Help</span>
                            </div>
                            <div className="flex justify-center mb-3">
                                {/* Yellow Tag Icon */}
                                <div className="w-16 h-16 bg-brandYellow rounded-2xl rotate-12 flex items-center justify-center shadow-lg text-black transform hover:scale-110 transition">
                                    <span className="text-3xl font-bold">%</span>
                                </div>
                            </div>
                            <h2 className="text-xl font-bold text-gray-900 leading-tight">Reach more buyers and sell faster</h2>
                            <p className="text-gray-600 text-sm mt-1">Buy any package and call buyers instantly</p>
                        </div>

                        {/* Content Area */}
                        <div className="p-6 bg-white dark:bg-slate-900 flex-1 overflow-y-auto rounded-t-3xl -mt-4 relative z-10">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="font-bold text-lg dark:text-white">Feature Ad</h3>
                                <span className="text-xs underline text-gray-500 cursor-pointer">See Example</span>
                            </div>

                            <div className="flex items-center gap-2 mb-6 text-sm text-gray-600 dark:text-gray-400">
                                <Icons.CheckCircle /> <span>Get noticed with "FEATURED" tag in a top position</span>
                            </div>

                            {/* Plan Selection */}
                            <div className="space-y-4">
                                {/* Plan 1: 30 Days */}
                                <div 
                                    onClick={() => setPlan('30days')}
                                    className={`border rounded-xl p-4 relative cursor-pointer transition-all ${
                                    plan === '30days' 
                                        ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20 dark:border-blue-500 shadow-md ring-1 ring-blue-600' 
                                        : 'border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-800'
                                    }`}
                                >
                                    <div className="absolute top-0 right-0 bg-brandYellow text-black text-[10px] font-bold px-2 py-1 rounded-bl-lg rounded-tr-lg">
                                        -40%
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className={`mt-1 w-5 h-5 rounded-full border-2 flex items-center justify-center ${plan === '30days' ? 'border-blue-600' : 'border-gray-400'}`}>
                                            {plan === '30days' && <div className="w-2.5 h-2.5 bg-blue-600 rounded-full"></div>}
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <div className="font-bold text-gray-900 dark:text-white">Featured Ad 30 days:</div>
                                                    <div className="font-bold text-gray-900 dark:text-white">Guaranteed Sale*</div>
                                                </div>
                                                <div className="text-right">
                                                    <div className="font-bold text-blue-600 text-lg">₹399.00</div>
                                                    <div className="text-gray-400 line-through text-xs">₹665.00</div>
                                                </div>
                                            </div>
                                            <div className="mt-3 flex items-start gap-2 text-xs text-gray-500 dark:text-gray-400">
                                                <Icons.CheckCircle />
                                                <span>Sale means 15 Buyers Guaranteed or Money back*</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Plan 2: 15 Days */}
                                <div 
                                    onClick={() => setPlan('15days')}
                                    className={`border rounded-xl p-4 relative cursor-pointer transition-all ${
                                    plan === '15days' 
                                        ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20 dark:border-blue-500 shadow-md ring-1 ring-blue-600' 
                                        : 'border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-800'
                                    }`}
                                >
                                    <div className="absolute top-0 right-0 bg-brandYellow text-black text-[10px] font-bold px-2 py-1 rounded-bl-lg rounded-tr-lg">
                                        -40%
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className={`mt-1 w-5 h-5 rounded-full border-2 flex items-center justify-center ${plan === '15days' ? 'border-blue-600' : 'border-gray-400'}`}>
                                            {plan === '15days' && <div className="w-2.5 h-2.5 bg-blue-600 rounded-full"></div>}
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex justify-between items-start">
                                                <div className="font-bold text-gray-900 dark:text-white">
                                                    Featured Ad for 15 Days
                                                    <span className="block text-[10px] bg-blue-600 text-white w-max px-1.5 rounded mt-1">Best Value</span>
                                                </div>
                                                <div className="text-right">
                                                    <div className="font-bold text-blue-600 text-lg">₹249.00</div>
                                                    <div className="text-gray-400 line-through text-xs">₹415.00</div>
                                                </div>
                                            </div>
                                            <div className="mt-2 flex items-start gap-2 text-xs text-gray-500 dark:text-gray-400">
                                                <Icons.CheckCircle />
                                                <span>Reach up to 6 times more buyers</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Banner */}
                            <div className="mt-6 bg-blue-50 dark:bg-blue-900/10 p-4 rounded-xl flex items-center gap-4">
                                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-300">
                                    <Icons.Tag />
                                </div>
                                <div>
                                    <div className="font-bold text-gray-900 dark:text-white text-sm">Want to sell more?</div>
                                    <div className="text-xs text-gray-500 dark:text-gray-400">Post more Ads for less. Packages that help you save money.</div>
                                </div>
                            </div>
                        </div>

                        {/* Footer / Pay Button */}
                        <div className="p-4 bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-slate-800">
                            <button 
                                onClick={handlePay}
                                disabled={processing}
                                className="w-full bg-[#0056b3] hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg transition transform active:scale-95 flex items-center justify-center text-lg"
                            >
                                {processing ? 'Processing...' : `Pay ₹ ${totalPayable}`}
                            </button>
                        </div>
                    </div>
                )}
            </div>,
            document.body
        );
    };

   const Logo = () => {
  const [spinning, setSpinning] = useState(false);

  const handleClick = () => {
    setSpinning(true);
    setTimeout(() => setSpinning(false), 1000);
  };

  return (
    <div
      className={`flex items-center gap-3 cursor-pointer select-none logo-glitch ${spinning ? 'logo-spin' : ''}`}
      onClick={handleClick}
      title="DECHTA"
    >
      <div className="w-10 h-10 rounded-xl bg-brandYellow flex items-center justify-center shadow-glow">
        <span className="text-base font-black text-black">D</span>
      </div>
      {/* UPDATE APPLIED BELOW */}
      <div className="leading-tight hidden dark:block"> 
        <div className="logo-text-main text-sm font-bold tracking-wide text-gray-900 dark:text-brandYellow">
          DECHTA
        </div>
        <div className="text-[10px] uppercase tracking-wider text-gray-500 dark:text-gray-400 font-semibold">
          Premium Seller Hub
        </div>
      </div>
    </div>
  );
};
    const Input = ({ label, type = 'text', value, onChange, placeholder, readOnly, className }) => (
      <div className={`space-y-1.5 ${className || ''}`}>
        <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
          {label}
        </label>
        <input
          type={type}
          value={value}
          onChange={onChange}
          readOnly={readOnly}
          placeholder={placeholder}
          className={
            'w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition-all focus:border-brandYellow focus:ring-2 focus:ring-brandYellow/20 dark:border-slate-800 dark:bg-slate-900 dark:text-white ' +
            (readOnly ? 'opacity-60 cursor-not-allowed bg-gray-100 dark:bg-slate-800/50' : '')
          }
        />
      </div>
    );

    const Card = ({ children, className = "" }) => (
      <div className={`rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all hover:shadow-md dark:border-slate-800 dark:bg-slate-950 ${className}`}>
        {children}
      </div>
    );

    const ToggleSwitch = ({ checked, onChange }) => (
      <div className="relative inline-block w-11 h-6 align-middle select-none transition duration-200 ease-in">
        <input
          type="checkbox"
          name="toggle"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 appearance-none cursor-pointer border-gray-300 transition-all duration-300 ease-in-out top-0.5"
          style={{ right: checked ? '2px' : 'calc(100% - 22px)', borderColor: checked ? '#10B981' : '#E5E7EB' }}
        />
        <label
          className={`toggle-label block overflow-hidden h-6 rounded-full cursor-pointer transition-colors duration-300 ${
            checked ? 'bg-green-500' : 'bg-gray-200 dark:bg-slate-700'
          }`}
        ></label>
      </div>
    );

    // --- CHART COMPONENT ---
    const ChartComponent = ({ type, data, options, id }) => {
      const chartRef = useRef(null);
      const canvasRef = useRef(null);

      useEffect(() => {
        if (canvasRef.current) {
          if (chartRef.current) chartRef.current.destroy();
          const ctx = canvasRef.current.getContext('2d');
          chartRef.current = new Chart(ctx, {
            type,
            data,
            options: {
              ...options,
              responsive: true,
              maintainAspectRatio: false,
              animation: { duration: 1000, easing: 'easeOutQuart' },
            },
          });
        }
        return () => {
          if (chartRef.current) chartRef.current.destroy();
        };
      }, [data, type, options]);

      return (
        <div className="relative h-full w-full">
          <canvas ref={canvasRef} id={id}></canvas>
        </div>
      );
    };

    // --- UPDATED INVOICE COMPONENT (Size Corrected & PAN Masked) ---
    const InvoiceComponent = ({ order, vendor, products, onClose }) => {
      const product = products.find((p) => p.name === order.productName) || {};
      const hsn = product.hsn || '8205';
      
      const totalAmount = order.totalAmount;
      const quantity = order.quantity;
      const taxRate = 18; 
      
      const taxableValue = totalAmount / (1 + (taxRate / 100));
      const totalTax = totalAmount - taxableValue;
      const netUnitCost = taxableValue / quantity;

      // --- PAN MASKING LOGIC ---
      // GST is usually: 2 chars (State) + 10 chars (PAN) + 3 chars (Check)
      const rawPan = vendor.gst ? vendor.gst.substring(2, 12) : 'XXXXXXXXXX';
      const maskedPan = rawPan.substring(0, 5) + '****' + rawPan.substring(9, 10);

      const numberToWords = (num) => {
        const a = ['','One ','Two ','Three ','Four ','Five ','Six ','Seven ','Eight ','Nine ','Ten ','Eleven ','Twelve ','Thirteen ','Fourteen ','Fifteen ','Sixteen ','Seventeen ','Eighteen ','Nineteen '];
        const b = ['', '', 'Twenty','Thirty','Forty','Fifty','Sixty','Seventy','Eighty','Ninety'];
        const n = ('000000000' + num).substr(-9).match(/^(\d{2})(\d{2})(\d{2})(\d{1})(\d{2})$/);
        if (!n) return ''; 
        let str = '';
        str += (n[1] != 0) ? (a[Number(n[1])] || b[n[1][0]] + ' ' + a[n[1][1]]) + 'Crore ' : '';
        str += (n[2] != 0) ? (a[Number(n[2])] || b[n[2][0]] + ' ' + a[n[2][1]]) + 'Lakh ' : '';
        str += (n[3] != 0) ? (a[Number(n[3])] || b[n[3][0]] + ' ' + a[n[3][1]]) + 'Thousand ' : '';
        str += (n[4] != 0) ? (a[Number(n[4])] || b[n[4][0]] + ' ' + a[n[4][1]]) + 'Hundred ' : '';
        str += (n[5] != 0) ? ((str != '') ? 'and ' : '') + (a[Number(n[5])] || b[n[5][0]] + ' ' + a[n[5][1]]) : '';
        return str + 'Only';
      };

      return ReactDOM.createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-sm p-2 sm:p-4 overflow-y-auto">
          <div className="bg-white w-full max-w-[800px] min-h-fit rounded-lg shadow-2xl flex flex-col relative my-auto">
            
            {/* Toolbar */}
            <div className="sticky top-0 bg-slate-800 text-white p-3 flex justify-between items-center z-50 rounded-t-lg no-print">
              <span className="font-bold text-sm">Invoice Preview</span>
              <div className="flex gap-2">
                <button onClick={() => window.print()} className="bg-brandYellow text-black px-4 py-1.5 rounded font-bold hover:bg-yellow-400 text-xs">
                  Print Invoice
                </button>
                <button onClick={onClose} className="bg-slate-600 px-4 py-1.5 rounded font-bold hover:bg-slate-500 text-xs text-white">
                  Close
                </button>
              </div>
            </div>

            {/* --- INVOICE CONTENT --- */}
            <div id="invoice-print-area" className="p-10 bg-white text-black font-sans text-[11px] leading-snug">
              
              <div className="flex justify-between items-start mb-8 border-b-2 border-black pb-4">
                <div className="flex items-center gap-1">
                  <span className="text-2xl font-black italic">DECHTA</span>
                  <span className="text-2xl text-cyan-500 font-black italic">HUB</span>
                </div>
                <div className="text-right">
                  <h1 className="font-bold text-base uppercase">Tax Invoice</h1>
                  <p className="text-[10px] text-gray-600">Original for Recipient</p>
                </div>
              </div>

              <div className="flex justify-between mb-8 gap-10">
                 <div className="flex-1">
                    <div className="font-bold text-gray-500 uppercase text-[10px] mb-1">Sold By</div>
                    <div className="uppercase font-bold text-sm mb-1">{vendor.shopName}</div>
                    <div className="text-gray-700 leading-relaxed">
                        {vendor.location}, {vendor.area}<br />India
                    </div>
                    <div className="mt-3 space-y-0.5">
                        <div className="font-bold">PAN No: <span className="font-mono font-normal uppercase">{maskedPan}</span></div>
                        <div className="font-bold">GSTIN: <span className="font-mono font-normal uppercase">{vendor.gst || 'NA'}</span></div>
                    </div>
                 </div>

                 <div className="flex-1 text-right">
                    <div className="font-bold text-gray-500 uppercase text-[10px] mb-1">Billing Address</div>
                    <div className="font-bold text-sm mb-1">{order.customerName || 'Walk-in Customer'}</div>
                    <div className="text-gray-700 leading-relaxed">
                        {order.customerPhone ? `Ph: ${order.customerPhone}` : ''}
                        <br />{vendor.location} Market Area<br />33-Tamil Nadu, IN
                    </div>
                    <div className="mt-3">
                        <div className="font-bold">Place of Supply: <span className="font-normal uppercase">{vendor.location}</span></div>
                    </div>
                 </div>
              </div>

              <div className="grid grid-cols-2 bg-gray-50 p-3 rounded mb-6 border border-gray-200">
                 <div>
                    <div className="font-bold">Order ID: <span className="font-mono font-normal">#{order.id}</span></div>
                    <div className="font-bold">Order Date: <span className="font-normal">{order.date}</span></div>
                 </div>
                 <div className="text-right">
                    <div className="font-bold">Invoice No: <span className="font-mono font-normal text-blue-600">QC-{order.id}</span></div>
                    <div className="font-bold">Invoice Date: <span className="font-normal">{new Date().toLocaleDateString()}</span></div>
                 </div>
              </div>

              <table className="w-full mb-6 text-left border border-gray-300">
                <thead>
                  <tr className="bg-slate-100 text-gray-700 border-b border-gray-300">
                    <th className="p-2 border-r border-gray-300 w-10 text-center">#</th>
                    <th className="p-2 border-r border-gray-300">Item Description</th>
                    <th className="p-2 border-r border-gray-300 text-right">Unit Price</th>
                    <th className="p-2 border-r border-gray-300 text-center">Qty</th>
                    <th className="p-2 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr className="h-20">
                    <td className="p-2 border-r border-gray-300 text-center align-top">1</td>
                    <td className="p-2 border-r border-gray-300 align-top">
                      <div className="font-bold text-sm mb-1">{order.productName}</div>
                      <div className="text-[10px] text-gray-500">HSN: {hsn} | GST {taxRate}% Included</div>
                    </td>
                    <td className="p-2 border-r border-gray-300 text-right align-top">₹{netUnitCost.toFixed(2)}</td>
                    <td className="p-2 border-r border-gray-300 text-center align-top">{quantity}</td>
                    <td className="p-2 text-right align-top font-bold">₹{taxableValue.toFixed(2)}</td>
                  </tr>
                </tbody>
                <tfoot>
                  <tr className="border-t-2 border-black font-bold bg-gray-50">
                    <td colSpan="4" className="p-2 text-right border-r border-gray-300 uppercase text-[10px]">Net Amount</td>
                    <td className="p-2 text-right">₹{taxableValue.toFixed(2)}</td>
                  </tr>
                  <tr className="font-bold bg-gray-50">
                    <td colSpan="4" className="p-2 text-right border-r border-gray-300 uppercase text-[10px]">Total Tax (GST 18%)</td>
                    <td className="p-2 text-right">₹{totalTax.toFixed(2)}</td>
                  </tr>
                  <tr className="border-t-2 border-black bg-slate-900 text-white font-bold text-sm">
                    <td colSpan="4" className="p-3 text-right border-r border-slate-700 uppercase">Grand Total</td>
                    <td className="p-3 text-right text-brandYellow">₹{totalAmount.toFixed(2)}</td>
                  </tr>
                </tfoot>
              </table>

              <div className="mb-10">
                 <div className="text-[10px] font-bold text-gray-500 mb-1">Amount in Words:</div>
                 <div className="font-bold text-xs uppercase">{numberToWords(Math.floor(totalAmount))}</div>
              </div>

              <div className="flex justify-between items-end">
                 <div className="text-[9px] text-gray-400 w-2/3">
                    * This is a computer generated invoice and does not require a physical signature.
                    <br />* Goods once sold are subject to terms of service.
                 </div>
                 <div className="text-right">
                    <div className="text-[10px] font-bold mb-10">Authorized Signatory for {vendor.shopName}</div>
                    <div className="border-t border-black w-40 pt-1"></div>
                 </div>
              </div>
            </div>
          </div>
        </div>,
        document.body
      );
    };

    // --- UPDATED OFFLINE BILLING MODAL (A-Z SEARCH + PRICE INPUT) ---
    const OfflineBillModal = ({ products, onClose, onGenerate }) => {
      const [cart, setCart] = useState([]);
      
      // Selection States
      const [searchTerm, setSearchTerm] = useState('');
      const [selectedProductObj, setSelectedProductObj] = useState(null);
      const [showDropdown, setShowDropdown] = useState(false);
      
      // Input States
      const [qty, setQty] = useState(1);
      const [unitPrice, setUnitPrice] = useState(''); // New: Allow price editing
      const [gstRate, setGstRate] = useState(''); // New state for GST %
      const [customerName, setCustomerName] = useState('');
      const [customerPhone, setCustomerPhone] = useState('');

      // --- ADVANCED SEARCH: INVENTORY + GLOBAL DB ---
      const filteredProducts = useMemo(() => {
         const term = searchTerm.toLowerCase().trim();
         if (!term) return [];

         // 1. Search your existing Inventory
         const inventoryMatches = products.filter(p => 
             p.active && p.name.toLowerCase().includes(term)
         );
         
         // 2. Search Global Hardware DB (A-Z)
         // Exclude items that are already in inventory to avoid duplicates
         const invNames = new Set(inventoryMatches.map(p => p.name.toLowerCase()));
         const globalMatches = HARDWARE_DB.filter(h => 
             h.name.toLowerCase().includes(term) && !invNames.has(h.name.toLowerCase())
         ).map(h => ({
             ...h,
             id: `global_${Date.now()}_${h.name}`, // Temp ID
             price: '', // Global items have no set price
             stock: 'N/A', // No stock tracking for generic items
             isGlobal: true,
             category: h.category || 'General'
         }));

         // Combine: Inventory first, then Global suggestions
         return [...inventoryMatches, ...globalMatches];
      }, [searchTerm, products]);

      const handleSelect = (product) => {
          setSelectedProductObj(product);
          setSearchTerm(product.name);
          // If inventory item, pre-fill price. If global, leave blank for user to type.
          setUnitPrice(product.price || ''); 
          setGstRate(product.gstPercent || ''); // Pre-fill GST from DB if available
          setShowDropdown(false);
      };

      const addToCart = () => {
        if(!selectedProductObj) {
            alert("Please select a product from the list.");
            return;
        }
        if(!unitPrice || Number(unitPrice) <= 0) {
            alert("Please enter a valid Unit Price.");
            return;
        }

        const newItem = {
          productName: selectedProductObj.name,
          price: Number(unitPrice), // Use the manually entered/confirmed price
          quantity: Number(qty),
          gst: Number(gstRate || 0),
          total: Number(unitPrice) * Number(qty)
        };
        
        setCart([...cart, newItem]);
        
        // Reset Inputs for next item
        setSelectedProductObj(null);
        setSearchTerm('');
        setQty(1);
        setUnitPrice('');
        setGstRate('');
      };

      const removeFromCart = (idx) => {
        const newCart = [...cart];
        newCart.splice(idx, 1);
        setCart(newCart);
      };

      const totalAmount = cart.reduce((acc, item) => acc + item.total, 0);

      const handleGenerate = () => {
  if(cart.length === 0) return alert("Cart is empty");
  
  cart.forEach(item => {
     const orderData = {
        // REMOVE THIS LINE: id: Date.now() + Math.floor(Math.random() * 1000),
        productName: item.productName,
        quantity: item.quantity,
        totalAmount: item.total,
        customerName: customerName || 'Walk-in Customer',
        customerPhone: customerPhone,
        date: new Date().toISOString().slice(0, 10),
        status: 'Completed',
        type: 'Offline',
        isBulk: false
     };
     onGenerate(orderData);
  });
  onClose();
};

      return ReactDOM.createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
           <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-2xl p-6 shadow-2xl modal-slide-up border border-gray-100 dark:border-slate-800">
              <div className="flex justify-between items-center mb-6 border-b border-gray-100 dark:border-slate-800 pb-4">
                <h2 className="text-xl font-bold dark:text-white">New Offline Bill</h2>
                <button onClick={onClose} className="text-gray-500 hover:text-red-500 transition px-2">✕</button>
              </div>

              {/* --- PRODUCT INPUT ROW --- */}
              <div className="grid md:grid-cols-2 gap-4 mb-6 relative">
                 {/* 1. SEARCH FIELD */}
                 <div className="relative">
                    <label className="text-xs font-bold text-gray-500 block mb-1 uppercase tracking-wide">Select Product</label>
                    <div className="relative">
                        <input 
                            type="text"
                            placeholder="Type 'Drill', 'Sand'..."
                            value={searchTerm}
                            onChange={(e) => {
                                setSearchTerm(e.target.value);
                                setShowDropdown(true);
                                setSelectedProductObj(null); 
                            }}
                            onFocus={() => setShowDropdown(true)}
                            className="w-full p-3 pl-10 rounded-xl border bg-gray-50 dark:bg-slate-800 dark:border-slate-700 dark:text-white focus:ring-2 focus:ring-brandYellow/50 outline-none transition"
                        />
                        <span className="absolute left-3 top-3.5 text-gray-400">🔍</span>
                        {selectedProductObj && (
                            <span className="absolute right-3 top-3.5 text-green-500 font-bold text-xs">✓</span>
                        )}
                    </div>

                    {/* DROPDOWN LIST */}
                    {showDropdown && searchTerm && (
                        <div className="absolute z-50 w-full mt-1 bg-white dark:bg-slate-800 border dark:border-slate-700 rounded-xl shadow-xl max-h-60 overflow-y-auto no-scrollbar animate-in fade-in zoom-in duration-200">
                            {filteredProducts.length === 0 ? (
                                <div className="p-3 text-sm text-gray-500 text-center">No matching products.</div>
                            ) : (
                                filteredProducts.map((p, idx) => (
                                    <div 
                                        key={p.id || idx}
                                        onClick={() => handleSelect(p)}
                                        className="p-3 hover:bg-brandYellow/10 hover:border-l-4 hover:border-brandYellow cursor-pointer border-b border-gray-50 dark:border-slate-700 last:border-0 transition-all"
                                    >
                                        <div className="flex justify-between items-center">
                                            <span className="font-bold text-gray-800 dark:text-white">{p.name}</span>
                                            {p.isGlobal && <span className="text-[10px] bg-blue-100 text-blue-600 px-1.5 rounded uppercase font-bold">Global</span>}
                                        </div>
                                        <div className="flex justify-between text-xs mt-1">
                                            <span className="text-gray-500">{p.category}</span>
                                            {/* Show Stock for Inventory items, nothing for Global */}
                                            {!p.isGlobal ? (
                                                <span className={`${p.stock < 5 ? 'text-red-500' : 'text-green-500'} font-bold`}>
                                                    Stock: {p.stock}
                                                </span>
                                            ) : (
                                                <span className="text-gray-400 italic">Set Price manually</span>
                                            )}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    )}
                    
                    {showDropdown && (
                        <div className="fixed inset-0 z-40" onClick={() => setShowDropdown(false)}></div>
                    )}
                 </div>

                 {/* 2. PRICE & QUANTITY INPUTS */}
                 <div className="flex gap-2 items-end">
                     <div className="flex-1">
                        <label className="text-xs font-bold text-gray-500 block mb-1 uppercase tracking-wide">Price (₹)</label>
                        <input 
                          type="number" 
                          placeholder="0.00"
                          value={unitPrice} 
                          onChange={e => setUnitPrice(e.target.value)}
                          className="w-full p-3 rounded-xl border bg-gray-50 dark:bg-slate-800 dark:border-slate-700 dark:text-white focus:ring-2 focus:ring-brandYellow/50 outline-none font-bold"
                        />
                     </div>
                     <div className="w-20">
                        <label className="text-xs font-bold text-gray-500 block mb-1 uppercase tracking-wide">Qty</label>
                        <input 
                          type="number" 
                          min="1" 
                          value={qty} 
                          onChange={e => setQty(parseInt(e.target.value))}
                          className="w-full p-3 rounded-xl border bg-gray-50 dark:bg-slate-800 dark:border-slate-700 dark:text-white focus:ring-2 focus:ring-brandYellow/50 outline-none text-center"
                        />
                     </div>
                     <button 
                        onClick={addToCart}
                        disabled={!selectedProductObj}
                        className={`mb-[1px] px-4 py-3 rounded-xl font-bold shadow-lg transition transform active:scale-95 ${
                            selectedProductObj 
                            ? 'bg-brandYellow text-black hover:bg-yellow-400' 
                            : 'bg-gray-200 text-gray-400 cursor-not-allowed dark:bg-slate-700'
                        }`}
                     >
                        Add
                     </button>
                 </div>
              </div>

              {/* --- CART LIST (Unchanged) --- */}
              <div className="bg-gray-50 dark:bg-slate-800/50 rounded-xl border border-gray-100 dark:border-slate-800 p-0 mb-6 max-h-48 overflow-y-auto overflow-hidden">
                 <div className="p-3 bg-gray-100 dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 flex justify-between text-xs font-bold uppercase text-gray-500 tracking-wider sticky top-0">
                    <span>Item Details</span>
                    <span>Total</span>
                 </div>
                 {cart.length === 0 ? (
                    <div className="p-8 text-center flex flex-col items-center justify-center text-gray-400">
                        <span className="text-2xl mb-2">🛒</span>
                        <p className="text-sm">No items added yet.</p>
                    </div>
                 ) : (
                    <table className="w-full text-sm text-left">
                       <tbody>
                          {cart.map((item, idx) => (
                             <tr key={idx} className="border-b border-gray-100 dark:border-slate-700 last:border-0 hover:bg-white dark:hover:bg-slate-800 transition">
                                <td className="p-3">
                                    <div className="font-bold dark:text-white">{item.productName}</div>
                                    <div className="text-xs text-gray-500">Qty: {item.quantity} x ₹{item.price}</div>
                                </td>
                                <td className="p-3 text-right">
                                   <div className="font-bold dark:text-white">₹{item.total}</div>
                                   <button onClick={() => removeFromCart(idx)} className="text-[10px] text-red-500 hover:underline mt-1">Remove</button>
                                </td>
                             </tr>
                          ))}
                       </tbody>
                    </table>
                 )}
              </div>

              {/* --- CUSTOMER INFO & TOTAL --- */}
<div className="grid md:grid-cols-2 gap-4 mb-6">
  <div className="space-y-4">
    <input 
      placeholder="Customer Name" 
      value={customerName}
      onChange={e => setCustomerName(e.target.value)}
      className="w-full p-3 border rounded-xl bg-gray-50 dark:bg-slate-800 dark:border-slate-700 dark:text-white text-sm focus:ring-2 focus:ring-brandYellow/20 outline-none"
    />
    <input 
      type="text"
      placeholder="Customer GST (Optional)" 
      className="w-full p-3 border rounded-xl bg-gray-50 dark:bg-slate-800 dark:border-slate-700 dark:text-white text-sm focus:ring-2 focus:ring-brandYellow/20 outline-none"
    />
  </div>

  <div className="space-y-4">
    <input 
      placeholder="Phone Number" 
      value={customerPhone}
      onChange={e => setCustomerPhone(e.target.value)}
      className="w-full p-3 border rounded-xl bg-gray-50 dark:bg-slate-800 dark:border-slate-700 dark:text-white text-sm focus:ring-2 focus:ring-brandYellow/20 outline-none"
    />
    <input 
      type="text"
      placeholder="Address (Optional)" 
      className="w-full p-3 border rounded-xl bg-gray-50 dark:bg-slate-800 dark:border-slate-700 dark:text-white text-sm focus:ring-2 focus:ring-brandYellow/20 outline-none"
    />
  </div>
</div>

              <div className="flex justify-between items-center border-t border-gray-100 dark:border-slate-800 pt-6 mt-2">
                 <div>
                    <span className="text-xs text-gray-500 uppercase font-bold">Total Payable</span>
                    <div className="text-3xl font-black text-gray-900 dark:text-white">₹ {totalAmount}</div>
                 </div>
                 <button 
                    onClick={handleGenerate}
                    className="bg-green-600 hover:bg-green-500 text-white font-bold px-8 py-3 rounded-xl shadow-lg shadow-green-500/30 transition transform active:scale-95"
                 >
                    Generate Invoice
                 </button>
              </div>
           </div>
        </div>,
        
        document.body
      );
    };

    // --- BILLING PAGE ---
   // --- CORRECTED BILLING PAGE COMPONENT ---
    const BillingPage = ({ orders, products, vendor, onGenerateOfflineBill }) => {
      const [selectedInvoice, setSelectedInvoice] = useState(null);
      const [showOfflineModal, setShowOfflineModal] = useState(false);
      
      // Filter out pending orders; only show Live or Completed for billing
      const billableOrders = orders.filter((o) => o.status !== 'Pending');

      return (
        <div className="p-6 space-y-6 fade-in">
          {showOfflineModal && (
             <OfflineBillModal 
                products={products}
                onClose={() => setShowOfflineModal(false)}
                onGenerate={(orderData) => {
                   // This calls handleGenerateOfflineBill in App
                   onGenerateOfflineBill(orderData);
                }}
             />
          )}

          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Invoices & Billing
            </h2>
            <button 
               onClick={() => setShowOfflineModal(true)}
               className="bg-brandYellow text-black px-4 py-2 rounded-lg font-bold text-sm shadow hover:bg-yellow-400 transition flex items-center gap-2"
            >
               <Icons.Plus /> New Offline Bill
            </button>
          </div>

          <Card className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 dark:bg-slate-900 text-gray-500 uppercase text-[10px] font-bold">
                <tr>
                  <th className="px-6 py-4">Invoice ID</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Type</th>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4 text-right">Amount</th>
                  <th className="px-6 py-4 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-slate-800">
                {billableOrders.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="p-10 text-center text-gray-500">
                      <div className="flex flex-col items-center gap-2">
                        <span className="text-3xl">📄</span>
                        <p>No invoices generated yet.</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  billableOrders.map((order) => (
                    <tr
                      key={order.id}
                      className="hover:bg-gray-50 dark:hover:bg-slate-900/50 transition"
                    >
                      <td className="px-6 py-4 font-mono text-xs">INV-{order.id.toString().slice(-6)}</td>
                      <td className="px-6 py-4">{order.date}</td>
                      <td className="px-6 py-4">
                         <span className={`text-[9px] font-bold px-2 py-1 rounded uppercase ${order.type === 'Offline' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                            {order.type || 'Online'}
                         </span>
                      </td>
                      <td className="px-6 py-4 font-medium">{order.customerName || 'Standard Customer'}</td>
                      <td className="px-6 py-4 text-right font-bold text-brandYellow">₹ {Number(order.totalAmount).toLocaleString()}</td>
                      <td className="px-6 py-4 text-center">
                        <button
                          onClick={() => setSelectedInvoice(order)}
                          className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-lg text-[10px] font-bold hover:bg-gray-50 transition"
                        >
                          View Invoice
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </Card>

          {selectedInvoice && (
            <InvoiceComponent
              order={selectedInvoice}
              vendor={vendor}
              products={products}
              onClose={() => setSelectedInvoice(null)}
            />
          )}
        </div>
      );
    };

    // --- LOGIN PAGE ---
    // --- LOGIN PAGE (Mobile Only Version) ---
    const LoginPage = ({ onLoginSuccess, toggleTheme, isDark, notify }) => {
      const [isSignUp, setIsSignUp] = useState(false);
      
      // Removed 'method' state since we only use mobile now
      const [mobile, setMobile] = useState('');
      const [otpSent, setOtpSent] = useState(false);
      const [otp, setOtp] = useState('');
      
      // Registration States
      const [gstNo, setGstNo] = useState('');
      const [shopLoc, setShopLoc] = useState('');
      const [shopArea, setShopArea] = useState('');
      const [shopName, setShopName] = useState('');
      const [ownerName, setOwnerName] = useState('');
      const [bankAccount, setBankAccount] = useState('');
      const [ifsc, setIfsc] = useState('');
      const [bankName, setBankName] = useState('');
      const [selfDelivery, setSelfDelivery] = useState(false);
      // File States
      const [bankStatement, setBankStatement] = useState(null);
      const [cancelledCheque, setCancelledCheque] = useState(null);

      const [loading, setLoading] = useState(false);

      const handleSendOTP = () => {
        if (mobile.length < 10) return notify('Please enter valid mobile number', 'error');
        setLoading(true);
        setTimeout(() => {
          setLoading(false);
          setOtpSent(true);
          notify('OTP Sent: 1234', 'info');
        }, 1200);
      };

      const handleVerify = async () => {
        // 1. Verify Mock OTP
        if (otp !== '1234') {
          return notify('Invalid OTP (Use 1234)', 'error');
        }

        setLoading(true);

        // CLEAN THE MOBILE NUMBER
        const cleanMobile = mobile.replace(/\D/g, ''); 
        
        if (cleanMobile.length < 10) {
            setLoading(false);
            return notify('Please enter a valid 10-digit number', 'error');
        }

        const dummyEmail = `${cleanMobile}@quickconstruct.com`;
        const dummyPassword = 'password123';

        try {
          if (isSignUp) {
            // --- REGISTRATION LOGIC ---
            if (!shopName || !ownerName) {
              setLoading(false);
              return notify('Please fill all Shop & Owner details', 'error');
            }

            // A. Create User in Supabase Auth
            const { data: authData, error: authError } = await supabase.auth.signUp({
                email: dummyEmail,
                password: dummyPassword,
                options: {
                    data: {
                        phone: cleanMobile,
                    }
                }
            });

            if (authError) {
                console.error('Auth Error:', authError);
                notify('Registration failed: ' + authError.message, 'error');
                setLoading(false);
                return;
            }

            if (!authData.user) {
                notify('Registration failed - no user created', 'error');
                setLoading(false);
                return;
            }

            // B. Save Shop Details to 'vendors' Table
            const { error: dbError } = await supabase.from('vendors').insert([{
                id: authData.user.id,
                owner_name: ownerName,
                shop_name: shopName,
                email: dummyEmail,
                phone: cleanMobile,
                gst_number: gstNo,
                location: shopLoc,
                area: shopArea,
                bank_account_no: bankAccount,
                ifsc_code: ifsc,
                bank_name: bankName,
                is_active: true
            }]);

            if (dbError) {
                console.error('Database Error:', dbError);
                notify('Failed to save shop details: ' + dbError.message, 'error');
                setLoading(false);
                return;
            }

            notify('Account Created Successfully!', 'success');

          } else {
            // --- LOGIN LOGIC ---
            const { error } = await supabase.auth.signInWithPassword({
                email: dummyEmail,
                password: dummyPassword,
            });

            if (error) {
                if(error.message.includes("Invalid login credentials")) {
                    throw new Error("Number not registered or wrong password");
                }
                throw error;
            }
            notify('Login Successful!', 'success');
          }

        } catch (err) {
            console.error('Registration/Login Error:', err);
            notify('ERROR: ' + (err?.message || 'Unknown error occurred'), 'error');
        } finally {
            setLoading(false);
        }
      };

      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-slate-950 p-4 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
            <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-brandYellow/10 rounded-full blur-[100px]"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px]"></div>
          </div>
          <div className="absolute top-6 right-6 z-20">
            <button
              onClick={toggleTheme}
              className="p-3 rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur shadow-sm hover:shadow-md transition"
            >
              {isDark ? '☀️' : '🌙'}
            </button>
          </div>
          <Card className="w-full max-w-lg shadow-2xl z-10 fade-in border-t-4 border-t-brandYellow relative soft-hover my-8">
            <div className="flex justify-center mb-8 transform hover:scale-105 transition duration-300">
              <Logo />
            </div>
            <h2 className="text-2xl font-bold text-center mb-2 dark:text-white">
              {isSignUp ? 'Partner Registration' : 'Partner Login'}
            </h2>
            <p className="text-center text-xs text-gray-500 mb-8">
              {isSignUp ? 'Enter complete business details to verify.' : 'Access your shop dashboard using Mobile & OTP.'}
            </p>

            {/* REMOVED: Method Toggle Buttons */}

            <div className="space-y-4">
                  <Input
                    label="Mobile Number"
                    placeholder="+91 98765 43210"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                  />

                  {isSignUp && (
                    <div className="fade-in space-y-3 p-4 bg-gray-50 dark:bg-slate-900/50 rounded-xl border border-gray-100 dark:border-slate-800 h-80 overflow-y-auto no-scrollbar">
                        <h3 className="text-sm font-bold border-b pb-2 mb-2 dark:border-slate-700">Essential Shop Details</h3>
                      <Input
                        label="Shop Name"
                        placeholder="Quick Construct & Hardware"
                        value={shopName}
                        onChange={(e) => setShopName(e.target.value)}
                      />
                      <Input
                        label="Owner Full Name"
                        placeholder="John Doe"
                        value={ownerName}
                        onChange={(e) => setOwnerName(e.target.value)}
                      />
                      <Input
                        label="GST Number"
                        placeholder="22AAAAA0000A1Z5"
                        value={gstNo}
                        onChange={(e) => setGstNo(e.target.value)}
                      />
                      <div className="grid grid-cols-2 gap-3">
                        <Input
                          label="Location (City)"
                          placeholder="Chennai"
                          value={shopLoc}
                          onChange={(e) => setShopLoc(e.target.value)}
                        />
                        <Input
                          label="Area"
                          placeholder="T-Nagar"
                          value={shopArea}
                          onChange={(e) => setShopArea(e.target.value)}
                        />
                      </div>

                      <h3 className="text-sm font-bold border-b pb-2 pt-2 mb-2 dark:border-slate-700">Bank Details & Verification</h3>
                      <Input
                        label="Bank Account Number"
                        placeholder="000000000000"
                        value={bankAccount}
                        onChange={(e) => setBankAccount(e.target.value)}
                        type="password"
                      />
                      <div className="grid grid-cols-2 gap-3">
                          <Input
                           label="IFSC Code"
                           placeholder="HDFC0001234"
                           value={ifsc}
                           onChange={(e) => setIfsc(e.target.value)}
                         />
                         <Input
                           label="Bank Name"
                           placeholder="HDFC Bank"
                           value={bankName}
                           onChange={(e) => setBankName(e.target.value)}
                         />
                      </div>
                      {/* --- ENABLE SELF DELIVERY TOGGLE --- */}
<div className="flex items-center justify-between p-4 mt-2 rounded-xl bg-blue-500/5 border border-blue-500/20">
  <div className="flex flex-col">
    <span className="text-xs font-bold text-gray-700 dark:text-gray-200 uppercase tracking-wide">
      Enable Self Delivery
    </span>
    <span className="text-[10px] text-gray-500 lowercase">
      I will handle shipping for my own products
    </span>
  </div>
  <ToggleSwitch 
    checked={selfDelivery} 
    onChange={(val) => setSelfDelivery(val)} 
  />
</div>
                      <div className="space-y-2 pt-2">
                        <div className="flex flex-col gap-1">
                          <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                            Bank Statement (6 Months - PDF)
                          </label>
                          <input 
                             type="file" 
                             accept="application/pdf"
                             onChange={(e) => setBankStatement(e.target.files[0])}
                             className="block w-full text-xs text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-brandYellow/10 file:text-brandDark hover:file:bg-brandYellow/20 cursor-pointer"
                          />
                        </div>
                        <div className="flex flex-col gap-1 pt-2">
                          <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                            Empty Cheque Leaf (PDF)
                          </label>
                          <input 
                             type="file" 
                             accept="application/pdf"
                             onChange={(e) => setCancelledCheque(e.target.files[0])}
                             className="block w-full text-xs text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-blue-500/10 file:text-blue-600 hover:file:bg-blue-500/20 cursor-pointer"
                          />
                        </div>
                      </div>

                    </div>
                  )}

                  {otpSent && (
                    <div className="fade-in">
                      <Input
                        label="Enter OTP"
                        placeholder="1234"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                      />
                    </div>
                  )}

                  {!otpSent ? (
                    <button
                      onClick={handleSendOTP}
                      disabled={loading}
                      className="w-full bg-brandYellow hover:bg-yellow-400 text-black font-bold py-3.5 rounded-xl shadow-lg shadow-yellow-500/20 transition transform active:scale-95"
                    >
                      {loading ? 'Sending OTP...' : 'Send OTP'}
                    </button>
                  ) : (
                    <button
                      onClick={handleVerify}
                      className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-green-500/20 transition transform active:scale-95"
                    >
                      Verify & {isSignUp ? 'Register' : 'Login'}
                    </button>
                  )}
            </div>

            <div className="mt-8 text-center text-xs text-gray-500">
              {isSignUp ? 'Already a partner?' : 'New to Quick Construct?'}
              <button
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-brandYellow font-bold hover:underline ml-1"
              >
                {isSignUp ? 'Sign In' : 'Register Shop'}
              </button>
            </div>
          </Card>
        </div>
      );
    };
    // --- DASHBOARD ---
    const Dashboard = ({ products, orders, setView }) => {
      const pending = orders.filter((o) => o.status === 'Pending').length;
      // --- UPDATED BEST PERFORMER LOGIC ---
const topProduct = useMemo(() => {
  if (products.length === 0 || orders.length === 0) return null;

  // 1. Create a frequency map of product names from the orders list
  const orderCounts = orders.reduce((acc, order) => {
    acc[order.productName] = (acc[order.productName] || 0) + 1;
    return acc;
  }, {});

  // 2. Find the product name with the highest count
  const bestSellingName = Object.keys(orderCounts).reduce((a, b) => 
    orderCounts[a] > orderCounts[b] ? a : b
  );

  // 3. Return the full product object from the inventory that matches this name
  return products.find(p => p.name === bestSellingName) || products[0];
}, [products, orders]);

      // Calculate Today's Revenue
      const today = new Date().toISOString().slice(0, 10);
      const todaysRevenue = orders
        .filter(o => o.date === today)
        .reduce((acc, o) => acc + o.totalAmount, 0);

      // Get Recent 5 Orders (Sorted by ID desc)
      const recentOrders = [...orders].sort((a, b) => b.id - a.id).slice(0, 5);

      return (
        <div className="p-6 space-y-8 fade-in">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                {getGreeting()}, Partner! 👋
              </h1>
              <p className="text-gray-500 text-sm mt-1">
                Live view of your tools, orders & earnings.
              </p>
            </div>
            <button
              onClick={() => setView('add-product')}
              className="bg-black dark:bg-white dark:text-black text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:shadow-lg transition flex items-center gap-2 soft-hover"
            >
              <Icons.Plus /> Add Product
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div
              onClick={() => setView('orders')}
              className="bg-brandYellow p-6 rounded-2xl shadow-glow transform hover:-translate-y-1 transition cursor-pointer relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 text-white">
                <Icons.Alert />
              </div>
              <div className="text-black/70 text-xs font-bold uppercase tracking-wider">
                Action Required
              </div>
              <div className="text-4xl font-black text-black mt-2">{pending}</div>
              <div className="mt-4 text-xs font-bold text-black flex items-center gap-1 group-hover:gap-2 transition-all">
                Pending Orders <span>→</span>
              </div>
            </div>
            <Card className="hover:border-blue-200 dark:hover:border-blue-900 soft-hover">
              <div className="text-gray-500 text-xs font-bold uppercase">Total Inventory</div>
              <div className="text-3xl font-bold dark:text-white mt-1">{products.length}</div>
              <div className="text-xs text-green-500 mt-2">items listed</div>
            </Card>
            <Card className="hover:border-green-200 dark:hover:border-green-900 soft-hover">
              <div className="text-gray-500 text-xs font-bold uppercase">Today's Orders</div>
              <div className="text-3xl font-bold dark:text-white mt-1">
                {orders.filter((o) => o.date === new Date().toISOString().slice(0, 10)).length}
              </div>
              <div className="text-xs text-gray-400 mt-2">New volume</div>
            </Card>
            <Card className="hover:border-purple-200 dark:hover:border-purple-900 soft-hover">
              {/* UPDATED: Today's Revenue */}
              <div className="text-gray-500 text-xs font-bold uppercase">Today's Revenue</div>
              <div className="text-3xl font-bold text-green-600 mt-1">
                ₹ {todaysRevenue.toLocaleString()}
              </div>
              <div className="text-xs text-gray-400 mt-2">Daily earnings</div>
            </Card>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <Card className="h-full">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-gray-800 dark:text-white">Quick Actions</h3>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <button
                    onClick={() => setView('add-product')}
                    className="quick-action-card flex flex-col items-center justify-center p-4 bg-gray-50 dark:bg-slate-900 rounded-xl hover:bg-brandYellow/10 hover:border-brandYellow border border-transparent transition group text-gray-600 dark:text-gray-300"
                  >
                    <span className="text-brandYellow mb-2 quick-box-icon"><Icons.Box /></span>
                    <span className="text-xs font-bold">Add Item</span>
                  </button>
                  <button
                    onClick={() => setView('orders')}
                    className="quick-action-card flex flex-col items-center justify-center p-4 bg-gray-50 dark:bg-slate-900 rounded-xl hover:bg-blue-500/10 hover:border-blue-500 border border-transparent transition group text-gray-600 dark:text-gray-300"
                  >
                    <span className="text-blue-500 mb-2 quick-truck-icon"><Icons.Truck /></span>
                    <span className="text-xs font-bold">Orders</span>
                  </button>
                  <button
                    onClick={() => setView('wallet')}
                    className="quick-action-card flex flex-col items-center justify-center p-4 bg-gray-50 dark:bg-slate-900 rounded-xl hover:bg-green-500/10 hover:border-green-500 border border-transparent transition group text-gray-600 dark:text-gray-300"
                  >
                    <span className="text-green-500 mb-2 quick-wallet-icon"><Icons.Wallet /></span>
                    <span className="text-xs font-bold">Wallet</span>
                  </button>
                  <button
                    onClick={() => setView('sales')}
                    className="quick-action-card flex flex-col items-center justify-center p-4 bg-gray-50 dark:bg-slate-900 rounded-xl hover:bg-purple-500/10 hover:border-purple-500 border border-transparent transition group text-gray-600 dark:text-gray-300"
                  >
                    <span className="text-purple-500 mb-2 quick-analytics-icon"><Icons.BarChart /></span>
                    <span className="text-xs font-bold">Analytics</span>
                  </button>
                </div>
              </Card>
            </div>

            <Card className="bg-gradient-to-br from-slate-800 to-black text-white border-none relative overflow-hidden">
              <div className="absolute top-0 right-0 p-10 bg-brandYellow/20 blur-3xl rounded-full"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 text-xs text-brandYellow uppercase font-bold mb-2">
                  <span className="animate-pulse"><Icons.Award /></span> Best Performer
                </div>
                <div className="text-2xl font-bold mb-1">
                  {topProduct?.name || 'No products yet'}
                </div>
                <div className="text-sm text-gray-300 mb-4">
                  {topProduct?.category || 'Add items to see performance'}
                </div>
                {topProduct && (
                  <div className="inline-block bg-white/10 backdrop-blur px-3 py-1 rounded-lg text-xs">
                    {topProduct.stock < 5 ? 'Low Stock' : `${topProduct.stock} in stock`}
                  </div>
                )}
              </div>
            </Card>
          </div>

          {/* UPDATED: Recent Orders Section */}
          <div className="mt-8">
            <h3 className="font-bold text-gray-800 dark:text-white mb-4">Recent Orders</h3>
            <div className="overflow-x-auto">
              <Card className="p-0 overflow-hidden">
                <table className="w-full text-sm text-left">
                  <thead className="bg-gray-50 dark:bg-slate-900 text-gray-500 uppercase text-xs font-semibold">
                    <tr>
                      <th className="px-6 py-3">Order ID</th>
                      <th className="px-6 py-3">Product</th>
                      <th className="px-6 py-3 text-right">Amount</th>
                      <th className="px-6 py-3 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-slate-800">
                    {recentOrders.length === 0 ? (
                      <tr>
                        <td colSpan="4" className="p-6 text-center text-gray-500">No orders yet.</td>
                      </tr>
                    ) : (
                      recentOrders.map(order => (
                        <tr key={order.id} className="hover:bg-gray-50 dark:hover:bg-slate-900/50">
                          <td className="px-6 py-3 font-mono text-xs">#{order.id}</td>
                          <td className="px-6 py-3">{order.productName}</td>
                          <td className="px-6 py-3 text-right font-bold">₹ {order.totalAmount}</td>
                          <td className="px-6 py-3 text-center">
                            <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
                              order.status === 'Completed' ? 'bg-green-100 text-green-700' : 
                              order.status === 'Live' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'
                            }`}>
                              {order.status}
                            </span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </Card>
            </div>
          </div>
        </div>
      );
    };

  // --- ORDER JOURNEY ANIMATION COMPONENT ---
    const OrderJourneyAnimation = ({ currentStage }) => {
      // Logic for position based on stage
      let position = '10%'; // Pending
      let animClass = '';
      let dust = false;
      let label = 'Waiting...';
      let transform = 'translate(-50%, -20%)';

      if (currentStage === 'Live') {
        position = '50%';
        animClass = 'animate-truck-bounce'; // Truck bounce animation
        dust = true;
        label = 'On the way!';
      } else if (currentStage === 'Completed') {
        position = '90%';
        label = 'Delivered!';
        animClass = '';
      }

      return (
        <div className="w-full h-32 bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm relative overflow-hidden mb-6 flex items-center px-8">
            {/* Background Road */}
            <div className="absolute w-full h-1 bg-gray-200 dark:bg-slate-700 top-2/3 left-0"></div>
            
            {/* Milestones */}
            <div className="absolute top-2/3 left-[10%] w-3 h-3 bg-gray-400 rounded-full -translate-y-1 text-center">
              <span className="absolute top-4 left-1/2 -translate-x-1/2 text-[10px] text-gray-400 font-bold uppercase">Pending</span>
            </div>
            <div className="absolute top-2/3 left-[50%] w-3 h-3 bg-gray-400 rounded-full -translate-y-1 text-center">
              <span className="absolute top-4 left-1/2 -translate-x-1/2 text-[10px] text-gray-400 font-bold uppercase">Live</span>
            </div>
            <div className="absolute top-2/3 left-[90%] w-3 h-3 bg-gray-400 rounded-full -translate-y-1 text-center">
              <span className="absolute top-4 left-1/2 -translate-x-1/2 text-[10px] text-gray-400 font-bold uppercase">Done</span>
            </div>

            {/* The Truck Character */}
            <div 
              className="absolute top-1/2 transition-all duration-1000 ease-in-out z-10 flex flex-col items-center"
              style={{ left: position, transform: transform }}
            >
              {/* Speech Bubble */}
              <div 
                  className="mb-2 bg-brandYellow text-black text-[10px] font-bold px-2 py-1 rounded-lg shadow-sm whitespace-nowrap opacity-0 animate-[fadeIn_0.5s_ease-out_forwards_0.5s]"
              >
                {label}
              </div>

              {/* Truck Icon SVG */}
              <div className={`text-blue-600 dark:text-blue-400 ${animClass}`}>
                <svg viewBox="0 0 100 60" className="w-16 h-12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="25" cy="52" r="7" className="fill-gray-800/20" />
                  <circle cx="40" cy="52" r="7" className="fill-gray-800/20" />
                  <circle cx="80" cy="52" r="7" className="fill-gray-800/20" />
                  <rect x="5" y="15" width="50" height="30" rx="2" className="fill-current opacity-20" />
                  <path d="M5 15 L55 15 L55 45 L5 45 Z" />
                  <path d="M25 15 L25 45" className="stroke-1 opacity-50" />
                  <path d="M45 15 L45 45" className="stroke-1 opacity-50" />
                  <path d="M55 45 L90 45 L90 25 L75 15 L55 15" />
                  <path d="M75 15 L75 45" />
                  <path d="M75 18 L88 25 L75 25 Z" className="fill-current opacity-20" />
                  <path d="M85 45 L92 45 L92 40" />
                </svg>
              </div>

              {/* Dust Effect for Running */}
              {dust && (
                <div className="absolute bottom-0 -left-4 text-lg text-gray-400 dust-cloud">💨</div>
              )}
            </div>
        </div>
      );
    };

// --- ORDERS PAGE (UPDATED: RECENT ACTIVITY AT THE BOTTOM) ---
    const OrdersPage = ({ orders = [], onUpdateStatus, notify, products, vendor }) => {
      const [filter, setFilter] = useState('Pending');
      const [viewInvoice, setViewInvoice] = useState(null);

      const steps = ['Pending', 'Live', 'Completed'];
      const safeOrders = Array.isArray(orders) ? orders : [];

      // 1. Logic for "Recent Activity" (Last 5 regardless of status)
      const recentOrders = [...safeOrders].sort((a, b) => b.id - a.id).slice(0, 5);

      // 2. Logic for Filtered List
      const filtered = safeOrders.filter((o) => {
        if (filter === 'Pending') return o.status === 'Pending';
        if (filter === 'Live') return o.status === 'Live';
        if (filter === 'Completed') return o.status === 'Completed';
        return true;
      });

      const handleExport = () => {
        notify('Downloading CSV...', 'info');
        setTimeout(() => notify('Orders Exported Successfully', 'success'), 1500);
      };

      const handleStatusFlow = (order) => {
        if (order.status === 'Pending') {
          onUpdateStatus(order.id, 'Live');
          notify('Order moved to Live', 'success');
        } else if (order.status === 'Live') {
          onUpdateStatus(order.id, 'Completed');
          notify('Order Completed', 'success');
        }
      };

      const getNextLabel = (status) => {
        if (status === 'Pending') return 'Accept → Live';
        if (status === 'Live') return 'Delivered → Completed';
        return 'Completed';
      };

      return (
        <div className="p-6 space-y-6 fade-in">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Orders</h2>
            <button
              onClick={handleExport}
              className="px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-xs font-bold hover:bg-gray-50 transition flex items-center gap-2"
            >
              ⬇ Export CSV
            </button>
          </div>
            
          {/* Journey Animation */}
          <div className="relative z-10">
             <OrderJourneyAnimation currentStage={filter} />
          </div>

          {/* Interactive Tabs */}
          <div className="flex justify-center md:justify-start">
              <div className="relative z-20 bg-gray-100 dark:bg-slate-900 rounded-full px-2 py-2 flex items-center gap-1 inline-flex w-full md:w-auto overflow-x-auto">
                {steps.map((step) => {
                  const isActive = filter === step;
                  return (
                    <button
                      key={step}
                      onClick={() => setFilter(step)}
                      className={`flex-1 md:flex-none relative z-20 px-6 py-2 text-xs font-bold rounded-full flex items-center justify-center gap-2 transition-all duration-300 ${
                        isActive
                          ? 'bg-black text-white dark:bg-white dark:text-black shadow-lg scale-105'
                          : 'text-gray-500 hover:bg-gray-200 dark:hover:bg-slate-800'
                      }`}
                    >
                      {step}
                    </button>
                  );
                })}
              </div>
          </div>

          {/* --- TOP SECTION: FILTERED ACTION LIST --- */}
          <div className="space-y-4">
            {filtered.length === 0 ? (
              <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-2xl border border-dashed border-gray-200 dark:border-slate-800">
                <p className="text-gray-500 font-medium">No {filter.toLowerCase()} orders.</p>
              </div>
            ) : (
              filtered.map((order) => (
                <Card key={order.id} className="group hover:border-brandYellow/50 transition duration-300 soft-hover">
                  <div className="flex flex-col md:flex-row gap-6 justify-between">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gray-100 dark:bg-slate-800 flex items-center justify-center text-gray-500">
                        {order.isBulk ? <Icons.Box /> : <Icons.Package />}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-bold text-gray-900 dark:text-white">{order.productName}</h3>
                          {order.type === 'Offline' && <span className="text-[9px] bg-purple-100 text-purple-700 px-2 py-0.5 rounded font-bold uppercase">Offline</span>}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          Qty: <span className="font-bold text-gray-900 dark:text-white">{order.quantity}</span> • {order.date}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      <div className="text-xl font-bold text-brandYellow">₹ {(order.totalAmount || 0).toLocaleString()}</div>
                      <div className="flex items-center gap-2">
                        {(order.status === 'Live' || order.status === 'Completed') && (
                          <button onClick={() => setViewInvoice(order)} className="bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 px-3 py-1.5 rounded-lg text-[10px] font-bold flex items-center gap-1">
                            <Icons.Receipt /> Invoice
                          </button>
                        )}
                        {order.status !== 'Completed' && (
                          <button onClick={() => handleStatusFlow(order)} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded-lg text-[10px] font-bold shadow-lg shadow-blue-500/20">
                            {getNextLabel(order.status)}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>

          <hr className="border-gray-100 dark:border-slate-800 my-8" />

          {/* --- BOTTOM SECTION: RECENT ACTIVITY (DASHBOARD STYLE) --- */}
          <div className="pb-10">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
               <span className="w-2 h-2 bg-brandYellow rounded-full"></span>
               Recent Activity Log
            </h3>
            <Card className="p-0 overflow-hidden border-brandYellow/10">
              <table className="w-full text-sm text-left">
                <thead className="bg-gray-50 dark:bg-slate-900 text-gray-500 uppercase text-[10px] font-bold">
                  <tr>
                    <th className="px-6 py-3">ID</th>
                    <th className="px-6 py-3">Product</th>
                    <th className="px-6 py-3 text-right">Amount</th>
                    <th className="px-6 py-3 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-slate-800">
                  {recentOrders.length === 0 ? (
                    <tr><td colSpan="4" className="p-6 text-center text-gray-500">No recent activity.</td></tr>
                  ) : (
                    recentOrders.map(order => (
                      <tr key={order.id} className="hover:bg-gray-50 dark:hover:bg-slate-900/50 transition">
                        <td className="px-6 py-3 font-mono text-[10px] text-gray-400">#{order.id}</td>
                        <td className="px-6 py-3 font-semibold dark:text-gray-200">{order.productName}</td>
                        <td className="px-6 py-3 text-right font-bold text-brandYellow">₹{(order.totalAmount || 0).toLocaleString()}</td>
                        <td className="px-6 py-3 text-center">
                          <span className={`px-2 py-0.5 rounded-[4px] text-[9px] font-black uppercase ${
                            order.status === 'Completed' ? 'bg-green-100 text-green-700' : 
                            order.status === 'Live' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </Card>
          </div>

          {viewInvoice && (
            <InvoiceComponent
              order={viewInvoice}
              vendor={vendor}
              products={products}
              onClose={() => setViewInvoice(null)}
            />
          )}
        </div>
      );
    };

    // --- WALLET PAGE ---
    const WalletPage = ({ orders, settlements, onSettle }) => {
      const totalSales = orders.reduce((acc, o) => acc + o.totalAmount, 0);
      const commissionRate = 0.05;
      const totalCommissionDue = totalSales * commissionRate;
      const totalSettled = settlements.reduce((acc, s) => acc + s.amount, 0);
      const currentDue = totalCommissionDue - totalSettled;
      const vendorProfit = totalSales - totalCommissionDue;

      return (
        <div className="p-6 space-y-8 fade-in">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Financials</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-700 text-white shadow-lg relative overflow-hidden">
              <div className="relative z-10">
                <div className="text-emerald-100 text-xs font-bold uppercase tracking-wider mb-2">
                  Total Revenue
                </div>
                <div className="text-4xl font-bold">₹ {totalSales.toLocaleString()}</div>
              </div>
              <div className="absolute -right-5 -bottom-10 text-9xl text-white opacity-10">₹</div>
            </div>

            <Card className="border-l-4 border-green-500 soft-hover">
              <div className="text-gray-500 text-xs font-bold uppercase mb-2">
                Your Profit (After Commission)
              </div>
              <div className="text-3xl font-bold text-green-500">
                ₹ {vendorProfit.toLocaleString()}
              </div>
              <div className="text-xs text-gray-400 mt-2">
                You keep <span className="font-bold">95%</span> of every sale.
              </div>
            </Card>

            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-red-100 dark:border-red-900/30 shadow-lg relative soft-hover">
              <div className="text-red-500 text-xs font-bold uppercase mb-2">
                Commission Due
              </div>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                ₹ {currentDue > 0 ? currentDue.toLocaleString() : '0'}
              </div>
              <div className="text-xs text-gray-500 mb-4">
                Platform fee @ {commissionRate * 100}% of total revenue.
              </div>
              <button
                onClick={() => onSettle(currentDue)}
                disabled={currentDue <= 0}
                className={`w-full py-3 rounded-xl font-bold text-xs transition ${
                  currentDue > 0
                    ? 'bg-brandYellow text-black hover:shadow-lg'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
              >
                {currentDue > 0 ? 'Pay Now & Settle' : 'All Dues Cleared ✅'}
              </button>
            </div>
          </div>

          <div className="mt-8">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-lg text-gray-800 dark:text-white">
                Settlement History
              </h3>
            </div>
            <Card className="overflow-hidden p-0">
              {settlements.length === 0 ? (
                <div className="p-8 text-center text-sm text-gray-500">
                  No transactions recorded yet.
                </div>
              ) : (
                <table className="w-full text-sm text-left">
                  <thead className="bg-gray-50 dark:bg-slate-900 text-gray-500 uppercase text-xs font-semibold">
                    <tr>
                      <th className="px-6 py-4">Date</th>
                      <th className="px-6 py-4">Transaction ID</th>
                      <th className="px-6 py-4 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-slate-800">
                    {settlements.map((s, i) => (
                      <tr
                        key={i}
                        className="hover:bg-gray-50 dark:hover:bg-slate-900/50 transition"
                      >
                        <td className="px-6 py-4 font-medium">{s.date}</td>
                        <td className="px-6 py-4 font-mono text-xs text-gray-500">{s.id}</td>
                        <td className="px-6 py-4 text-right text-green-600 font-bold">
                          ₹ {s.amount.toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </Card>
          </div>
        </div>
      );
    };
    // --- SALES ANALYTICS (WITH RANGE FILTERS) ---
    const SalesSummary = ({ orders, products, notify }) => {
      const [analyticsRange, setAnalyticsRange] = useState('today');

      const filteredOrders = useMemo(() => {
        const now = new Date();
        return orders.filter((o) => {
          const d = new Date(o.date);
          const diff = now - d;
          const oneDay = 86400000;
          switch (analyticsRange) {
            case 'today':
              return d.toDateString() === now.toDateString();
            case 'week':
              return diff <= 7 * oneDay;
            case 'month':
              return diff <= 30 * oneDay;
            case 'year':
              return diff <= 365 * oneDay;
            case '2year':
              return diff <= 2 * 365 * oneDay;
            case '5year':
              return diff <= 5 * 365 * oneDay;
            default:
              return true;
          }
        });
      }, [orders, analyticsRange]);

      const categoryData = useMemo(() => {
        const counts = {};
        filteredOrders.forEach((o) => {
          const prod = products.find((p) => p.name === o.productName);
          const cat = prod ? prod.category : 'Others';
          counts[cat] = (counts[cat] || 0) + o.totalAmount;
        });
        return {
          labels: Object.keys(counts),
          datasets: [
            {
              data: Object.values(counts),
              backgroundColor: ['#FFC107', '#3B82F6', '#10B981', '#F43F5E', '#8B5CF6'],
              borderWidth: 0,
              hoverOffset: 10,
            },
          ],
        };
      }, [filteredOrders, products]);

      const salesTrendData = useMemo(() => {
        const data = {};
        filteredOrders.forEach((o) => {
          data[o.date] = (data[o.date] || 0) + o.totalAmount;
        });
        return {
          labels: Object.keys(data),
          datasets: [
            {
              label: 'Revenue',
              data: Object.values(data),
              backgroundColor: '#FFC107',
              borderRadius: 6,
              barThickness: 30,
            },
          ],
        };
      }, [filteredOrders]);

      return (
        <div className="p-6 space-y-6 fade-in">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Analytics</h2>
              <p className="text-xs text-gray-500 mt-1">
                Understand your sales by time period & category.
              </p>
            </div>
            <button
              onClick={() => {
                notify('Report downloaded', 'success');
              }}
              className="text-xs font-bold text-blue-500 hover:underline"
            >
              Download Report
            </button>
          </div>

          <div className="flex flex-wrap gap-2 mb-3">
            {[
              ['today', 'Today'],
              ['week', 'This Week'],
              ['month', 'This Month'],
              ['year', 'This Year'],
              ['2year', '2 Years'],
              ['5year', '5 Years'],
            ].map(([key, label]) => (
              <button
                key={key}
                onClick={() => setAnalyticsRange(key)}
                className={`px-3 py-1 text-xs rounded-full font-bold ${
                  analyticsRange === key
                    ? 'bg-brandYellow text-black'
                    : 'bg-gray-800 text-gray-300'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <h3 className="text-sm font-bold mb-6 text-gray-700 dark:text-gray-300">
                Revenue by Category
              </h3>
              <div className="h-64 flex justify-center items-center">
                <ChartComponent
                  key={JSON.stringify(categoryData)}
                  type="doughnut"
                  data={categoryData}
                  options={{ plugins: { legend: { position: 'bottom' } } }}
                  id="pieChart"
                />
              </div>
            </Card>
            <Card>
              <h3 className="text-sm font-bold mb-6 text-gray-700 dark:text-gray-300">
                Sales Trend
              </h3>
              <div className="h-64">
                <ChartComponent
                  key={JSON.stringify(salesTrendData)}
                  type="bar"
                  data={salesTrendData}
                  options={{ scales: { y: { beginAtZero: true, grid: { display: false } } } }}
                  id="barChart"
                />
              </div>
            </Card>
          </div>
        </div>
      );
    };

    // --- ADD PRODUCT ---
    const ProductForm = ({ onSave, editingProduct, onCancel, notify }) => {
      const initialForm = editingProduct || {
        name: '',
        category: '',
        mrp: '',
        price: '',
        stock: '',
        length: '',
        width: '',
        height: '',
        weight: '',
        hsn: '',
        gstPercent:'',
        isBulk: false,
        bulkDiscount: '',
        selfDelivery: false,
        active: true,
        images: [] // Changed from single imageUrl to array
      };

      const [form, setForm] = useState(initialForm);
      const [vehicleSuggestion, setVehicleSuggestion] = useState('');
      const [suggestions, setSuggestions] = useState([]);
      const [previewImage, setPreviewImage] = useState(null); // For Modal

      useEffect(() => {
        setVehicleSuggestion(
          calculateVehicle(form.length || 0, form.width || 0, form.height || 0, form.weight || 0)
        );
      }, [form.length, form.width, form.height, form.weight]);

      const update = (k, v) => {
        setForm((f) => ({ ...f, [k]: v }));
        if (k === 'name') {
          const value = v.toLowerCase();
          if (value.length > 0) {
            const matched = HARDWARE_DB.filter((item) =>
              item.name.toLowerCase().startsWith(value)
            );
            setSuggestions(matched.slice(0, 20)); // show first 20
          } else {
            setSuggestions([]);
          }
        }
      };

      const selectSuggestion = (item) => {
        setForm((f) => ({
          ...f,
          name: item.name,
          hsn: item.hsn,
          category: item.category,
          gstPercent: item.gst
        }));
        setSuggestions([]);
      };

      const handleImageChange = (e) => {
        const files = Array.from(e.target.files);
        if (!files.length) return;

        // Limit check
        if ((form.images?.length || 0) + files.length > 3) {
            notify("Maximum 3 images allowed per product", "error");
            return;
        }

        files.forEach(file => {
             const reader = new FileReader();
             reader.onloadend = () => {
                setForm((prev) => ({ 
                    ...prev, 
                    images: [...(prev.images || []), reader.result] 
                }));
             };
             reader.readAsDataURL(file);
        });
      };

      const handleSubmit = (e) => {
        e.preventDefault();

        // Convert values to numbers for accurate comparison
        const mrpVal = Number(form.mrp);
        const sellingPriceVal = Number(form.price);

        // STRICTOR CONDITION: Selling Price cannot exceed MRP
        if (sellingPriceVal > mrpVal) {
          notify(`Selling Price (₹${sellingPriceVal}) cannot be higher than MRP (₹${mrpVal})`, 'error');
          return; // Stop the submission
        }

        const finalProduct = {
          ...form,
          vehicleType: vehicleSuggestion,
        };
        onSave(finalProduct);
        notify(editingProduct ? 'Product Updated!' : 'Product Saved!', 'success');
      };

      // --- HELPER TO RENDER ANIMATED VEHICLE ---
      const renderVehicleAnimation = () => {
        if (!vehicleSuggestion) return null;
        
        let icon = null;
        let animClass = '';
        let color = '';

        if (vehicleSuggestion.includes('Two Wheeler')) {
            // DETAILED REALISTIC BIKE
            icon = (
              <svg viewBox="0 0 100 60" className="w-24 h-24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                {/* Wheels */}
                <circle cx="20" cy="45" r="12" className="stroke-2 fill-gray-800/20" />
                <circle cx="80" cy="45" r="12" className="stroke-2 fill-gray-800/20" />
                <circle cx="20" cy="45" r="4" fill="currentColor" />
                <circle cx="80" cy="45" r="4" fill="currentColor" />
                
                {/* Chassis/Body */}
                <path d="M20 45 L45 45 L60 25 L80 45" />
                <path d="M45 45 L40 25 L25 25 L35 15" /> 
                <path d="M60 25 L75 15" />
                
                {/* Handlebars */}
                <path d="M35 15 L30 15" />
                
                {/* Seat */}
                <path d="M45 25 L65 25" className="stroke-[3]" />
                
                {/* Exhaust */}
                <path d="M50 48 L75 42" className="stroke-2" />
              </svg>
            );
            animClass = 'vehicle-anim-bike';
            color = 'text-orange-600 dark:text-orange-500';

        } else if (vehicleSuggestion.includes('3-Wheeler') || vehicleSuggestion.includes('Three Wheeler')) {
     icon = (
      <svg viewBox="0 0 100 60" className="w-24 h-24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {/* Main Chassis Frame */}
          <path d="M15 50 L85 50" className="stroke-2 opacity-50" />
          
          {/* Front Cabin (Driver Area) */}
          <path d="M60 50 L60 20 L75 20 L88 35 L88 50 Z" />
          <path d="M60 28 L88 28" className="opacity-40" /> {/* Window Line */}
          <path d="M78 20 L78 28" className="opacity-40" /> {/* Window Pillar */}
          
          {/* Construction Cargo Box (Rear) */}
          <rect x="12" y="25" width="48" height="25" rx="1" className="fill-yellow-500/10" />
          <line x1="12" y1="35" x2="60" y2="35" className="opacity-30" /> {/* Side Panel Detail */}
          
          {/* Heavy Duty Wheels */}
          <circle cx="25" cy="50" r="7" className="fill-gray-800/40 stroke-[2.5]" />
          <circle cx="75" cy="50" r="7" className="fill-gray-800/40 stroke-[2.5]" />
          
          {/* Front Steering Fork Detail */}
          <path d="M88 40 L94 40 L94 50" className="stroke-1" />
      </svg>
    );
    animClass = 'vehicle-anim-auto';
    color = 'text-yellow-600 dark:text-yellow-500';
} else {
             // DETAILED REALISTIC TRUCK
             icon = (
              <svg viewBox="0 0 100 60" className="w-32 h-24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {/* Wheels */}
                  <circle cx="25" cy="52" r="7" className="fill-gray-800/20" />
                  <circle cx="40" cy="52" r="7" className="fill-gray-800/20" />
                  <circle cx="80" cy="52" r="7" className="fill-gray-800/20" />
                  
                  {/* Cargo Box */}
                  <rect x="5" y="15" width="50" height="30" rx="2" className="fill-blue-500/10" />
                  <path d="M5 15 L55 15 L55 45 L5 45 Z" />
                  <path d="M25 15 L25 45" className="stroke-1 opacity-50" />
                  <path d="M45 15 L45 45" className="stroke-1 opacity-50" />

                  {/* Cab */}
                  <path d="M55 45 L90 45 L90 25 L75 15 L55 15" />
                  <path d="M75 15 L75 45" />
                  
                  {/* Window */}
                  <path d="M75 18 L88 25 L75 25 Z" className="fill-blue-200/20" />
                  
                  {/* Bumper */}
                  <path d="M85 45 L92 45 L92 40" />
              </svg>
            );
            animClass = 'vehicle-anim-truck';
            color = 'text-blue-600 dark:text-blue-500';
        }

        return (
            <div className={`mt-4 flex flex-col justify-center items-center h-40 overflow-hidden bg-white dark:bg-slate-950 rounded-2xl border-2 border-dashed border-gray-200 dark:border-slate-800 ${color} relative shadow-inner`}>
                 <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/graphy.png')] opacity-10"></div>
                 <div className={`scale-150 transform origin-center ${animClass}`}>
                    {icon}
                 </div>
                 <div className="mt-4 text-xs font-bold uppercase tracking-widest opacity-60">
                   {vehicleSuggestion}
                 </div>
            </div>
        );
      };

      return (
        <div className="p-6 max-w-4xl mx-auto fade-in">
          {/* IMAGE PREVIEW MODAL */}
          {previewImage && (
             <div 
                className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 cursor-zoom-out fade-in"
                onClick={() => setPreviewImage(null)}
             >
                <div className="relative max-w-4xl max-h-screen">
                    <img src={previewImage} alt="Full Preview" className="max-w-full max-h-[90vh] rounded-lg shadow-2xl" />
                    <button 
                        className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white rounded-full p-2 backdrop-blur transition"
                        onClick={() => setPreviewImage(null)}
                    >
                        ✕
                    </button>
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/50 text-xs">Click anywhere to close</div>
                </div>
             </div>
          )}

          <Card>
            <div className="flex justify-between items-center mb-8 border-b border-gray-100 dark:border-slate-800 pb-4">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                 {editingProduct ? 'Edit Product' : 'Add New Inventory'}
              </h2>
              <button
                onClick={onCancel}
                className="text-xs text-gray-500 hover:text-red-500 transition"
              >
                Cancel
              </button>
            </div>
            <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-8 relative">
              <div className="space-y-5">
                <div className="relative">
                  <Input
                    label="Product Name"
                    value={form.name}
                    onChange={(e) => update('name', e.target.value)}
                    placeholder="Start typing: Sand, Cement, Drill..."
                  />
                  {suggestions.length > 0 && (
                    <div className="absolute z-50 w-full bg-white dark:bg-slate-800 border dark:border-slate-700 rounded-xl shadow-xl mt-1 max-height-48 max-h-56 overflow-y-auto">
                      {suggestions.map((item, idx) => (
                        <div
                          key={idx}
                          onClick={() => selectSuggestion(item)}
                          className="px-4 py-3 hover:bg-gray-50 dark:hover:bg-slate-700 cursor-pointer text-sm border-b border-gray-50 dark:border-slate-700 last:border-0"
                        >
                          <span className="font-bold">{item.name}</span>
                          <span className="text-xs text-gray-500 ml-2">
                            ({item.category})
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                    Product Images (Max 3)
                  </label>
                  
                  {/* UPDATED IMAGE LAYOUT: GRID FOR SINGLE LINE WITHOUT SCROLL */}
                  <div className="grid grid-cols-4 gap-3 w-full">
                    {/* Add Button */}
                    <label className="aspect-square cursor-pointer flex flex-col items-center justify-center rounded-xl bg-gray-50 dark:bg-slate-900 border-2 border-dashed border-gray-300 dark:border-slate-700 hover:bg-gray-100 dark:hover:bg-slate-800 transition text-gray-400 hover:text-brandYellow hover:border-brandYellow w-full h-auto">
                      <span className="text-2xl"><Icons.Plus /></span>
                      <span className="text-[8px] sm:text-[10px] font-bold mt-1 text-center">Add Img</span>
                      <input
                        type="file"
                        accept="Image/*"
                        onChange={handleImageChange}
                        className="hidden"
                        multiple
                      />
                    </label>
                    
                    {/* Render Thumbnails in Grid Slots */}
                    {form.images && form.images.map((img, index) => (
                      <div 
                        key={index} 
                        className="aspect-square rounded-xl overflow-hidden border border-gray-200 dark:border-slate-700 shadow-sm relative group cursor-zoom-in bg-white w-full h-auto"
                        onClick={() => setPreviewImage(img)}
                      >
                        <img
                          src={img}
                          alt={`Preview ${index + 1}`}
                          className="w-full h-full object-cover transition transform group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition"></div>
                        {/* Remove Image Button */}
                        <div 
                           className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-[10px] opacity-0 group-hover:opacity-100 cursor-pointer transition"
                           onClick={(e) => {
                               e.stopPropagation();
                               setForm(prev => ({...prev, images: prev.images.filter((_, i) => i !== index)}))
                           }}
                        >✕</div>
                      </div>
                    ))}
                  </div>
                  <div className="text-[10px] text-gray-400">
                    {form.images?.length || 0} / 3 images uploaded. Click to view full size.
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="Category"
                    value={form.category}
                    onChange={(e) => update('category', e.target.value)}
                  />
                  <Input
                    label="HSN Code"
                    value={form.hsn}
                    onChange={(e) => update('hsn', e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                      Stock Quantity
                    </label>
                    <div className="quantity-input-wrapper">
                      <div id="quantitySelector" className="quantity-selector">
                        <div className="text-xs font-bold text-gray-600 dark:text-gray-300 mb-2">Quick Select</div>
                        <div className="flex flex-wrap justify-center">
                          <button type="button" className="quantity-btn" onMouseDown={(e) => { e.preventDefault(); update('stock', '5'); const sel = document.getElementById('quantitySelector'); if(sel) sel.classList.remove('active'); document.getElementById('stockQuantityInput').blur(); }}>5</button>
                          <button type="button" className="quantity-btn" onMouseDown={(e) => { e.preventDefault(); update('stock', '10'); const sel = document.getElementById('quantitySelector'); if(sel) sel.classList.remove('active'); document.getElementById('stockQuantityInput').blur(); }}>10</button>
                          <button type="button" className="quantity-btn" onMouseDown={(e) => { e.preventDefault(); update('stock', '20'); const sel = document.getElementById('quantitySelector'); if(sel) sel.classList.remove('active'); document.getElementById('stockQuantityInput').blur(); }}>20</button>
                          <button type="button" className="quantity-btn" onMouseDown={(e) => { e.preventDefault(); update('stock', '50'); const sel = document.getElementById('quantitySelector'); if(sel) sel.classList.remove('active'); document.getElementById('stockQuantityInput').blur(); }}>50</button>
                          <button type="button" className="quantity-btn" onMouseDown={(e) => { e.preventDefault(); update('stock', '100'); const sel = document.getElementById('quantitySelector'); if(sel) sel.classList.remove('active'); document.getElementById('stockQuantityInput').blur(); }}>100</button>
                          <button type="button" className="quantity-btn" onMouseDown={(e) => { e.preventDefault(); update('stock', '200'); const sel = document.getElementById('quantitySelector'); if(sel) sel.classList.remove('active'); document.getElementById('stockQuantityInput').blur(); }}>200</button>
                          <button type="button" className="quantity-btn" onMouseDown={(e) => { e.preventDefault(); update('stock', '500'); const sel = document.getElementById('quantitySelector'); if(sel) sel.classList.remove('active'); document.getElementById('stockQuantityInput').blur(); }}>500</button>
                          <button type="button" className="quantity-btn" onMouseDown={(e) => { e.preventDefault(); update('stock', '1000'); const sel = document.getElementById('quantitySelector'); if(sel) sel.classList.remove('active'); document.getElementById('stockQuantityInput').blur(); }}>1000</button>
                        </div>
                      </div>
                      <input
                        id="stockQuantityInput"
                        type="number"
                        value={form.stock}
                        onChange={(e) => update('stock', e.target.value)}
                        onFocus={(e) => {
                          const selector = document.getElementById('quantitySelector');
                          if (selector) selector.classList.add('active');
                        }}
                        onBlur={(e) => {
                          setTimeout(() => {
                            const selector = document.getElementById('quantitySelector');
                            if (selector) selector.classList.remove('active');
                          }, 200);
                        }}
                        className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition-all focus:border-brandYellow focus:ring-2 focus:ring-brandYellow/20 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                      />
                    </div>
                  </div>
                  


                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Unit Type</label>
                    <select
                        value={form.unit}
                        onChange={(e) => update('unit', e.target.value)}
                        className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition-all focus:border-brandYellow focus:ring-2 focus:ring-brandYellow/20 dark:border-slate-800 dark:bg-slate-900 dark:text-white unit-select-custom"
                    >
                        {UNIT_OPTIONS.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                    </select>
                  </div>


                
                  {/* --- GST PERCENTAGE BOX ADDED HERE --- */}
<div className="md:col-span-2">
  <Input
    label="GST Percentage (%)"
    type="number"
    placeholder="e.g. 18"
    value={form.gstPercent || ''}
    onChange={(e) => update('gstPercent', e.target.value)}
  />
</div>
<div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-gray-600 dark:text-gray-300">
                      Enable Bulk Order
                    </span>
                    <ToggleSwitch
                      checked={form.isBulk}
                      onChange={(val) => update('isBulk', val)}
                    />
                  </div>
                  
{form.isBulk && (
                    <div className="fade-in">
                      <Input
                        label="Bulk Discount (%)"
                        type="number"
                        value={form.bulkDiscount}
                        onChange={(e) => update('bulkDiscount', e.target.value)}
                      />
                    </div>
                  
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="MRP (₹)"
                    type="number"
                    value={form.mrp}
                    onChange={(e) => update('mrp', e.target.value)}
                  />
                  <Input
                    label="Selling Price (₹)"
                    type="number"
                    value={form.price}
                    onChange={(e) => update('price', e.target.value)}
                  />
                </div>
              </div>

  
<div className="space-y-5 border-l border-gray-100 dark:border-slate-800 pl-0 md:pl-8">
  <h3 className="text-xs font-bold text-brandYellow uppercase tracking-wider">
    Logistics
  </h3>
  <div className="grid grid-cols-3 gap-3">
    <Input
      label="L (cm)"
      type="number"
      value={form.length}
      onChange={(e) => update('length', e.target.value)}
    />
    <Input
      label="W (cm)"
      type="number"
      value={form.width}
      onChange={(e) => update('width', e.target.value)}
    />
    <Input
      label="H (cm)"
      type="number"
      value={form.height}
      onChange={(e) => update('height', e.target.value)}
    />
  </div>
  <Input
    label="Weight (kg)"
    type="number"
    value={form.weight}
    onChange={(e) => update('weight', e.target.value)}
  />

  {/* --- NEW SELF DELIVERY TOGGLE ADDED HERE --- */}
  <div className="flex items-center justify-between p-4 rounded-xl bg-blue-500/5 border border-blue-500/20">
    <div className="flex flex-col">
      <span className="text-xs font-bold text-gray-700 dark:text-gray-200 uppercase tracking-wide">
        Enable Self Delivery
      </span>
      <span className="text-[10px] text-gray-500 lowercase">
        i will handle shipping for my own products
      </span>
    </div>
    <ToggleSwitch 
      checked={form.selfDelivery} 
      onChange={(val) => update('selfDelivery', val)} 
    />
  </div>
  
  {/* --- VEHICLE SUGGESTION AND ANIMATION AREA --- */}
  <div className="mt-4">
     <h4 className="text-[10px] text-gray-500 uppercase font-bold text-center mb-2">
      Predicted Vehicle Type
    </h4>
    {renderVehicleAnimation()}
  </div>
</div>

              <div className="md:col-span-2 pt-4">
                <button
                  type="submit"
                  className="w-40 bg-brandYellow hover:bg-yellow-400 text-black font-bold py-2.5 rounded-xl shadow-lg transition transform active:scale-95 text-sm"
                >
                  {editingProduct ? 'Update Product' : 'Save Product'}
                </button>
              </div>
            </form>
          </Card>
        </div>
      );
    };
    

   const ProductList = ({ products, setView, toggleActive, onBoost, onEdit }) => {
        const [boostModalData, setBoostModalData] = React.useState(null);
        
        // --- UPDATED: Default Pending to TRUE so you see new items immediately ---
        const [showPending, setShowPending] = React.useState(true);
        const [showRejected, setShowRejected] = React.useState(false);

        // --- UPDATED: Robust Filter Logic (Case Insensitive) ---
        // Helper to safely get status
        const getStatus = (p) => (p.status ? p.status.toLowerCase() : 'pending');

        const approvedProducts = products.filter(p => getStatus(p) === 'approved');
        // Treat undefined/null status as 'pending' for safety
        const pendingProducts = products.filter(p => getStatus(p) === 'pending');
        const rejectedProducts = products.filter(p => getStatus(p) === 'rejected');

        // 1. User clicks "Boost" button
        const handleBoostClick = (product) => {
            if(product.isBoosted) return; // Prevent if already active
            setBoostModalData(product); // Open Modal
        };

        // 2. Modal confirms payment success
        const confirmBoost = (id) => {
            onBoost(id); // Call parent function to update data
            setBoostModalData(null); // Close Modal
        };

        // --- UPDATED HELPER TO RENDER A LIST OF CARDS ---
        const renderGrid = (items, emptyMsg) => (
            <div className="grid gap-4">
                {items.length === 0 ? (
                  <div className="text-center py-8 text-gray-400 text-xs italic border border-dashed border-gray-200 dark:border-slate-800 rounded-xl">
                    {emptyMsg}
                  </div>
                ) : (
                  items.map((p) => (
                    <div
                    key={p.id}
                    className={`flex items-center justify-between p-5 rounded-2xl border transition duration-300 relative overflow-hidden ${
                        p.active
                        ? 'bg-white dark:bg-slate-900 border-gray-100 dark:border-slate-800'
                        : 'bg-gray-50 dark:bg-slate-900/50 border-gray-100 dark:border-slate-800 opacity-60 grayscale'
                    } ${p.isBoosted ? 'border-brandYellow dark:border-brandYellow ring-1 ring-brandYellow/20' : ''}`}
                    >
                    {p.isBoosted && <div className="absolute top-0 right-0 p-12 bg-brandYellow/5 rounded-bl-full blur-xl pointer-events-none"></div>}

                    <div className="flex items-center gap-4 relative z-10">
                        <div className="w-14 h-14 rounded-xl overflow-hidden bg-gray-100 dark:bg-slate-800 flex items-center justify-center text-2xl text-gray-500">
                        {p.images && p.images.length > 0 ? (
                            <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
                        ) : (
                            <Icons.Tool />
                        )}
                        </div>
                        <div>
                        <div className="flex items-center gap-3">
                            <div className="font-bold text-lg text-gray-800 dark:text-white">
                            {p.name}
                            </div>
                            {p.isBoosted && <span className="text-[10px] bg-brandYellow text-black px-2 py-0.5 rounded font-bold uppercase shadow-sm">Boosted 🚀</span>}
                            {p.isBulk && (
                            <span className="text-[10px] bg-purple-100 text-purple-700 px-2 py-0.5 rounded font-bold uppercase">
                                Bulk {p.bulkDiscount}%
                            </span>
                            )}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                            HSN: {p.hsn} • {p.category}
                        </div>
                        <div className="text-xs text-yellow-500 mt-1 flex gap-1">
                            {Array(p.rating || 5).fill('★').join('')}
                            <span className="text-gray-300">
                            {Array(5 - (p.rating || 5)).fill('★').join('')}
                            </span>
                        </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 sm:gap-6 relative z-10">
                        <div className="text-right hidden sm:block">
                        <div className="font-bold text-brandYellow text-lg">₹ {p.price}</div>
                        <div
                            className={`text-[10px] font-bold ${
                            p.stock < 5 ? 'text-red-500' : 'text-green-500'
                            }`}
                        >
                            {p.stock} in stock
                        </div>
                        </div>

                        {/* REASON ICON (!) - Text removed, tooltip only */}
{getStatus(p) === 'rejected' && (
  <div className="relative group">
    <button 
      onClick={() => alert(`Rejection Reason: ${p.admin_rejection_reason || p.rejection_reason || 'Reason not found in database.'}`)}
      className="w-10 h-10 rounded-full bg-red-100 text-red-600 flex items-center justify-center transition shadow-sm mx-2 hover:bg-red-200"
    >
      <Icons.AlertTriangle />
    </button>
    
    {/* Clean Tooltip without "was rejected" text */}
    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block z-50">
      <div className="bg-white text-gray-800 text-[10px] font-bold py-1 px-2 rounded shadow-lg border border-gray-200 whitespace-nowrap">
        View Rejection Reason
      </div>
    </div>
  </div>
)}
                        <button 
                            onClick={() => onEdit(p)}
                            className="bg-gray-100 text-gray-600 dark:bg-slate-800 dark:text-gray-300 hover:bg-gray-200 p-2 rounded-lg transition"
                            title="Edit Product"
                        >
                            <Icons.Pencil />
                        </button>

                        <button 
                            onClick={() => handleBoostClick(p)}
                            disabled={p.isBoosted}
                            className={`text-xs font-bold px-3 py-1.5 rounded-lg border transition ${
                                p.isBoosted 
                                ? 'bg-transparent border-transparent text-gray-400 cursor-default' 
                                : 'bg-black text-white border-black hover:bg-gray-800 dark:bg-white dark:text-black dark:border-white'
                            }`}
                        >
                            {p.isBoosted ? 'Active ✅' : 'Boost 🚀'}
                        </button>

                        <ToggleSwitch checked={p.active} onChange={() => toggleActive(p.id)} />
                    </div>
                    </div>
                  ))
                )}
            </div>
        );

         return (
    <div className="p-6 fade-in h-full flex flex-col">
        {boostModalData && (
            <BoostPaymentModal 
                product={boostModalData} 
                onClose={() => setBoostModalData(null)} 
                onConfirm={confirmBoost} 
            />
        )}

        <div className="flex justify-between items-center mb-6 shrink-0">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Catalog</h2>
            <button
                onClick={() => setView('add-product')}
                className="bg-brandYellow text-black px-5 py-2 rounded-xl text-sm font-bold shadow hover:bg-yellow-400 transition"
            >
                Add Item
            </button>
        </div>

        {/* Start 70/30 Flex Layout */}
        <div className="flex flex-col gap-6 h-full overflow-hidden">
            
            {/* --- DIVISION 1: APPROVED PRODUCTS (70% ALLOCATION) --- */}
            <div className="flex-[8] overflow-y-auto no-scrollbar">
                <div className="flex items-center gap-2 mb-4 sticky top-0 bg-gray-50 dark:bg-slate-950 z-10 py-2">
                    <Icons.CheckCircle />
                    <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest">Approved Products</h3>
                </div>
                {renderGrid(approvedProducts, "No approved products found.")}
            </div>

            {/* --- DIVISION 2: REVIEW STATUS (30% ALLOCATION) --- */}
            <div className="flex-[2] border-t border-gray-100 dark:border-slate-800 pt-4 overflow-y-auto no-scrollbar">
                <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4">Review Status</h3>
                <div className="space-y-4">
                    {/* Pending Dropdown */}
                    <div className="border border-yellow-200 dark:border-yellow-900/30 rounded-2xl overflow-hidden">
                        <button 
                            onClick={() => setShowPending(!showPending)}
                            className="w-full flex justify-between items-center p-4 bg-yellow-50 dark:bg-yellow-900/10 hover:bg-yellow-100 dark:hover:bg-yellow-900/20 transition cursor-pointer"
                        >
                            <div className="flex items-center gap-3">
                                <span className="text-xl">⚠️</span>
                                <div className="text-left">
                                    <div className="font-bold text-yellow-800 dark:text-yellow-500">Pending Approval</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="bg-white dark:bg-slate-800 text-yellow-700 dark:text-yellow-500 font-bold text-xs px-2 py-1 rounded-lg border border-yellow-100 dark:border-yellow-900/50">
                                    {pendingProducts.length}
                                </span>
                                <span className={`transform transition-transform duration-300 ${showPending ? 'rotate-180' : ''}`}>▼</span>
                            </div>
                        </button>
                        {showPending && <div className="p-4 bg-white dark:bg-slate-950 border-t border-yellow-100 dark:border-yellow-900/20">{renderGrid(pendingProducts, "No pending items.")}</div>}
                    </div>

                    {/* Rejected Dropdown */}
                    <div className="border border-red-200 dark:border-red-900/30 rounded-2xl overflow-hidden">
                        <button 
                            onClick={() => setShowRejected(!showRejected)}
                            className="w-full flex justify-between items-center p-4 bg-red-50 dark:bg-red-900/10 hover:bg-red-100 dark:hover:bg-red-900/20 transition cursor-pointer"
                        >
                            <div className="flex items-center gap-3">
                                <span className="text-xl">❌</span>
                                <div className="text-left">
                                    <div className="font-bold text-red-800 dark:text-red-500">Rejected Products</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="bg-white dark:bg-slate-800 text-red-700 dark:text-red-500 font-bold text-xs px-2 py-1 rounded-lg border border-red-100 dark:border-red-900/50">
                                    {rejectedProducts.length}
                                </span>
                                <span className={`transform transition-transform duration-300 ${showRejected ? 'rotate-180' : ''}`}>▼</span>
                            </div>
                        </button>
                        {showRejected && <div className="p-4 bg-white dark:bg-slate-950 border-t border-red-100 dark:border-red-900/20">{renderGrid(rejectedProducts, "No rejected items.")}</div>}
                    </div>
                </div>
            </div>
        </div>
    </div>
);

    };
    const UNIT_OPTIONS = [
        { value: 'pcs', label: 'Pieces (pcs)' },
        { value: 'kg', label: 'Kilogram (kg)' },
        { value: 'L', label: 'Litre (L)' },
        { value: 'bags', label: 'Bags' },
        { value: 'sq.ft', label: 'Sq. Feet' },
        { value: 'tons', label: 'Tons' },
      ];

const SettingsPage = ({ vendor, updateVendor, notify }) => {
      // Initialize form with vendor data
      const [editForm, setEditForm] = useState(vendor || {});
      const [isEditing, setIsEditing] = useState(false);
      
      // Preferences (Local only for this demo)
      const [preferences, setPreferences] = useState({ email: true, sms: false });

      // Sync local form if vendor data updates from parent
      useEffect(() => {
        if (!isEditing && vendor) {
            setEditForm(vendor);
        }
      }, [vendor, isEditing]);

      const handlePref = (key) => {
        setPreferences({ ...preferences, [key]: !preferences[key] });
        notify('Preferences Updated', 'info');
      };

      const handleSave = () => {
        // Triggers the DB update in App component
        updateVendor(editForm);
        setIsEditing(false);
      };

      const handleChange = (key, val) => {
        setEditForm(prev => ({ ...prev, [key]: val }));
      };

      // Handle Account Status Toggle Immediately
      const handleToggleStatus = (newStatus) => {
         const updatedData = { ...vendor, isActive: newStatus };
         // Update form to match
         setEditForm(prev => ({ ...prev, isActive: newStatus }));
         // Save to DB immediately
         updateVendor(updatedData);
      };

      return (
        <div className="p-6 fade-in">
          <Card className="max-w-2xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Settings</h2>
                <button
                    onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                    className={`px-4 py-2 rounded-lg text-xs font-bold transition ${
                        isEditing 
                        ? 'bg-green-500 text-white hover:bg-green-600'
                        : 'bg-brandYellow text-black hover:bg-yellow-400'
                    }`}
                >
                    {isEditing ? 'Save Changes' : 'Edit Profile'}
                </button>
            </div>
            
            <div className="space-y-6 mb-8">
              <Input
                label="Shop Name"
                value={editForm?.shopName || ''}
                onChange={(e) => handleChange('shopName', e.target.value)}
                readOnly={!isEditing}
                className={!isEditing ? "opacity-70" : ""}
              />
              <Input
                label="Owner Name"
                value={editForm?.ownerName || ''}
                onChange={(e) => handleChange('ownerName', e.target.value)}
                readOnly={!isEditing}
                className={!isEditing ? "opacity-70" : ""}
              />
              <Input
                label="GST Number"
                value={editForm?.gst || ''}
                onChange={(e) => handleChange('gst', e.target.value)}
                readOnly={!isEditing}
                className={!isEditing ? "opacity-70" : ""}
              />
              <div className="grid grid-cols-2 gap-4">
                <Input 
                    label="Location" 
                    value={editForm?.location || ''} 
                    onChange={(e) => handleChange('location', e.target.value)}
                    readOnly={!isEditing} 
                />
                <Input 
                    label="Area" 
                    value={editForm?.area || ''} 
                    onChange={(e) => handleChange('area', e.target.value)}
                    readOnly={!isEditing} 
                />
              </div>
              
              <div className="border-t border-gray-100 dark:border-slate-800 pt-6">
                <h3 className="font-bold text-sm text-gray-500 dark:text-gray-400 uppercase mb-4">Bank Information</h3>
                  <Input 
                    label="Bank Name" 
                    value={editForm?.bankName || ''} 
                    onChange={(e) => handleChange('bankName', e.target.value)}
                    readOnly={!isEditing} 
                  />
                  <div className="grid grid-cols-2 gap-4 mt-4">
                    <Input 
                        label="Account No" 
                        value={isEditing ? (editForm?.bankAccount || '') : (editForm?.bankAccount ? 'XXXX' + String(editForm.bankAccount || '').slice(-4) : '')} 
                        onChange={(e) => handleChange('bankAccount', e.target.value)}
                        readOnly={!isEditing} 
                    />
                    <Input 
                        label="IFSC Code" 
                        value={editForm?.ifsc || ''} 
                        onChange={(e) => handleChange('ifsc', e.target.value)}
                        readOnly={!isEditing} 
                    />
                  </div>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-800 mt-6">
                <div>
                  <div className="text-xs font-bold text-gray-600 dark:text-gray-300 uppercase">
                    Seller Account Status
                  </div>
                  <div className="text-sm text-gray-500 mt-1">
                    Toggle your shop visibility on Quick Construct marketplace.
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`text-xs font-bold ${
                      vendor.isActive ? 'text-green-500' : 'text-red-500'
                    }`}
                  >
                    {vendor.isActive ? 'Active' : 'Inactive'}
                  </span>
                  <ToggleSwitch checked={!!vendor.isActive} onChange={handleToggleStatus} />
                </div>
              </div>
            </div>

            <h3 className="font-bold text-gray-800 dark:text-gray-200 mb-4 border-b dark:border-slate-700 pb-2">
              Notifications & Logistics
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center bg-gray-50 dark:bg-slate-900 p-4 rounded-xl">
                <span className="text-sm font-bold text-gray-700 dark:text-gray-300">
                  Email Notifications
                </span>
                <ToggleSwitch
                  checked={preferences.email}
                  onChange={() => handlePref('email')}
                />
              </div>
              <div className="flex justify-between items-center bg-gray-50 dark:bg-slate-900 p-4 rounded-xl">
                <span className="text-sm font-bold text-gray-700 dark:text-gray-300">
                  SMS Alerts
                </span>
                <ToggleSwitch checked={preferences.sms} onChange={() => handlePref('sms')} />
              </div>
              
            </div>

            <button
              onClick={() => notify('Support Ticket Created', 'info')}
              className="mt-8 w-full border border-gray-200 dark:border-slate-700 py-3 rounded-xl text-sm font-bold hover:bg-gray-50 dark:hover:bg-slate-800 transition"
            >
              Contact Support
            </button>
          </Card>
        </div>
      );
    };
    // --- MAIN APP ---
    // --- MAIN APP (Supabase Integrated) ---
    // --- Inside the App component states ---

  const App = () => {
  // --- INTEGRATED SUPPORT STATES ---
  const [showSupport, setShowSupport] = useState(false);
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketMessage, setTicketMessage] = useState('');
  const [isSubmittingTicket, setIsSubmittingTicket] = useState(false);

  // --- SUPPORT TICKET SUBMISSION ---
  const handleSubmitTicket = async (e) => {
    e.preventDefault();
    if (!ticketMessage.trim()) return notify("Please enter a message", "error");

    setIsSubmittingTicket(true);
    try {
      const { error } = await supabase
        .from('tickets') 
        .insert([{
          vendor_id: session.user.id,
          shop_name: vendor.shopName,
          subject: ticketSubject || "General Support",
          message: ticketMessage,
          status: 'Open'
        }]);

      if (error) throw error;

      notify("Ticket Raised Successfully!", "success");
      setShowSupport(false);
      setTicketMessage('');
      setTicketSubject('');
    } catch (err) {
      console.error(err);
      notify("Failed to raise ticket", "error");
    } finally {
      setIsSubmittingTicket(false);
    }
  };

  // ... rest of your existing App states (session, view, etc.)
      // 1. Authentication & UI State
      const [session, setSession] = useState(null);
      const [isAuthenticated, setIsAuthenticated] = useState(false);
      const [loading, setLoading] = useState(true);
      const [view, setView] = useState('home');
      const [isDark, setIsDark] = useState(true);
      
      // 2. Data State
      const [vendor, setVendor] = useState({
        shopName: '', email: '', isActive: true, gst: '', location: '', 
        area: '', ownerName: '', bankAccount: '', ifsc: '', bankName: ''
      });
      const [products, setProducts] = useState([]);
      const [orders, setOrders] = useState([]);
      const [settlements, setSettlements] = useState([]);
      
      // 3. Helper States
      const [toasts, setToasts] = useState([]);
      
      const [editingProduct, setEditingProduct] = useState(null);

      // --- NOTIFICATION HELPER ---
      const notify = (msg, type = 'info') => {
        const id = Date.now() + Math.random();
        setToasts((prev) => [...prev, { id, msg, type }]);
        setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3000);
      };

      // --- INITIALIZATION & AUTH LISTENER ---
      useEffect(() => {
        // A. Handle Dark Mode
        const root = window.document.documentElement;
        if (isDark) root.classList.add('dark');
        else root.classList.remove('dark');

        // B. Check Supabase Session
        supabase.auth.getSession().then(({ data: { session } }) => {
          setSession(session);
          if (session) {
             setIsAuthenticated(true);
             fetchUserData(session.user.id);
          }
          setLoading(false);
        });

        // C. Listen for Login/Logout events
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
          setSession(session);
          if (session) {
             setIsAuthenticated(true);
             fetchUserData(session.user.id);
          } else {
             setIsAuthenticated(false);
             setVendor({});
             setProducts([]);
          }
        });

        return () => subscription.unsubscribe();
      }, [isDark]);

      // --- DATA FETCHING FUNCTION ---
      const fetchUserData = async (userId) => {
        try {
            // 1. Fetch Vendor Profile & Map to State
            let { data: vData } = await supabase.from('vendors').select('*').eq('id', userId).single();
            if (vData) {
                setVendor({
                    ...vData,
                    shopName: vData.shop_name,
                    ownerName: vData.owner_name,
                    bankAccount: vData.bank_account_no,
                    gst: vData.gst_number,
                    bankName: vData.bank_name,
                    ifsc: vData.ifsc_code
                });
            }

            // 2. Fetch Products & Map DB Columns to Frontend CamelCase
            let { data: pData } = await supabase.from('products').select('*').eq('vendor_id', userId).order('created_at', { ascending: false });
            if (pData) {
               const mappedProducts = pData.map(p => {
    // robust parsing in case DB returns a string representation of the array
    let parsedImages = [];
    if (Array.isArray(p.images)) {
        parsedImages = p.images;
    } else if (typeof p.images === 'string') {
        try {
            parsedImages = JSON.parse(p.images);
        } catch (e) {
            // fallback if it's a raw comma-separated string
            parsedImages = [p.images];
        }
    }
    {/* --- SUPPORT MODAL (Overlay) --- */}


    /* Inside fetchUserData -> mappedProducts logic */
return {
    ...p,
    images: parsedImages, 
    price: p.selling_price,
    stock: p.stock_quantity,
    hsn: p.hsn_code,
    isBulk: p.is_bulk,
    bulkDiscount: p.bulk_discount_percent,
    length: p.length_cm,
    width: p.width_cm,
    height: p.height_cm,
    weight: p.weight_kg,
    vehicleType: p.predicted_vehicle_type,
    active: p.is_active,
    isBoosted: p.is_boosted, // <--- ADD THIS COMMA
    admin_rejection_reason: p.reject_reason || p.admin_rejection_reason, // Now correctly mapped
    status: p.status, // Necessary for the rejection UI logic
};
});
                setProducts(mappedProducts);
            }

           // 3. Fetch Orders
            let { data: oData } = await supabase.from('orders').select('*').eq('vendor_id', userId).order('created_at', { ascending: false });
            if (oData) {
                const mappedOrders = oData.map(o => ({
                    ...o,
                    totalAmount: o.total_amount,
                    date: o.order_date,
                    type: o.order_type,
                    productName: o.product_name || 'Hardware Item',
                    quantity: o.quantity || 1,
                    // ADD THIS LINE: Map the database column 'customer_name' to the UI property 'customerName'
                    customerName: o.customer_name 
                }));
                setOrders(mappedOrders);
            }
        } catch (error) {
            console.error("Error fetching data:", error);
            notify("Error loading data", "error");
        }
      };

      const handleLoginSuccess = (userData) => {
        setVendor((prev) => ({ ...prev, ...userData }));
        setIsAuthenticated(true);
      };

     // --- HELPER: Convert Base64 to Blob for Upload ---
      const base64ToBlob = (base64) => {
        const arr = base64.split(',');
        const mime = arr[0].match(/:(.*?);/)[1];
        const bstr = atob(arr[1]);
        let n = bstr.length;
        const u8arr = new Uint8Array(n);
        while (n--) {
          u8arr[n] = bstr.charCodeAt(n);
        }
        return new Blob([u8arr], { type: mime });
      };

      const handleSaveProduct = async (prod) => {
        try {
          // 1. Handle Image Uploads
          let finalImageUrls = [];

          if (prod.images && prod.images.length > 0) {
            notify('Uploading images...', 'info');
            
            for (const img of prod.images) {
              if (img.startsWith('data:')) {
                // It's a new Base64 image -> Upload it
                const fileBlob = base64ToBlob(img);
                const fileName = `${session.user.id}/${Date.now()}-${Math.random().toString(36).substring(7)}.jpg`;
                
                // --- CHANGED HERE: Updated bucket name from 'products' to 'Image' ---
                const { data: uploadData, error: uploadError } = await supabase
                  .storage
                  .from('Image') // <--- This must match your Supabase bucket name exactly
                  .upload(fileName, fileBlob, {
                     contentType: 'image/jpeg'
                  });

                if (uploadError) throw uploadError;

                // --- CHANGED HERE: Updated bucket name here as well ---
                const { data: urlData } = supabase
                  .storage
                  .from('Image') // <--- Get URL from the 'Image' bucket
                  .getPublicUrl(fileName);
                  
                finalImageUrls.push(urlData.publicUrl);
                
              } else {
                // It's already a URL (existing image) -> Keep it
                finalImageUrls.push(img);
              }
            }
          }

          // ... (keep the image upload part above this same) ...

          // 2. Prepare Data for DB
          
          // Helper: Converts empty strings to NULL so the database doesn't complain
          const toNum = (val) => (val === '' || val === null || val === undefined ? null : Number(val));

          const productData = {
            vendor_id: session.user.id,
            name: prod.name,
            category: prod.category,
            // Convert these to numbers safely:
            mrp: toNum(prod.mrp),
            selling_price: toNum(prod.price), 
            stock_quantity: toNum(prod.stock),
            
            images: finalImageUrls, 
            hsn_code: prod.hsn,
            
            is_bulk: prod.isBulk,
            bulk_discount_percent: toNum(prod.bulkDiscount) || 0, // Default to 0 if empty
            
            // Handle dimensions which might be empty
            length_cm: toNum(prod.length),
            width_cm: toNum(prod.width),
            height_cm: toNum(prod.height),
            weight_kg: toNum(prod.weight),
            
            predicted_vehicle_type: prod.vehicleType
          };

          // ... (keep the rest of the insert/update logic same) ...

          let error;
          if (prod.id) {
            // UPDATE existing product
            const { error: err } = await supabase
              .from('products') // <--- CHANGE THIS from 'Image' to 'products'
              .update(productData)
              .eq('id', prod.id);
            error = err;
          } else {
            // INSERT new product
            const { error: err } = await supabase
              .from('products') // <--- CHANGE THIS from 'Image' to 'products'
              .insert([productData]);
            error = err;
          }

          if (error) throw error;
          
          notify(prod.id ? 'Product Updated Successfully!' : 'Product Saved Successfully!', 'success');
          fetchUserData(session.user.id); // Refresh data
          setEditingProduct(null);
          setView('products');
          
        } catch (err) {
          console.error(err);
          notify('Error saving: ' + err.message, 'error');
        }
      };
      // --- MISSING FUNCTION: TOGGLE ACTIVE STATUS ---
      const toggleProductActive = async (productId) => {
          // 1. Find the product
          const product = products.find(p => p.id === productId);
          if (!product) return;

          const newStatus = !product.active; // Toggle status

          // 2. Optimistic Update (Update screen immediately for speed)
          setProducts(prev => prev.map(p => p.id === productId ? { ...p, active: newStatus } : p));

          try {
              // 3. Update Supabase Database
              const { error } = await supabase
                  .from('products')
                  .update({ is_active: newStatus }) // Column name in DB is 'is_active'
                  .eq('id', productId);

              if (error) throw error;
              
              notify(newStatus ? 'Product Activated' : 'Product Deactivated', 'success');
          } catch (err) {
              console.error(err);
              // Revert change if database update fails
              setProducts(prev => prev.map(p => p.id === productId ? { ...p, active: !newStatus } : p));
              notify('Failed to update status', 'error');
          }
      };

      // --- HANDLE BOOST LOGIC ---
      const handleBoost = (id) => {
          setProducts(prevProducts => 
            prevProducts.map(product => 
                product.id === id ? { ...product, isBoosted: true } : product
            )
          );
          notify('Product Boosted Successfully!', 'success');
      };
      // --- MISSING FUNCTIONS FIX ---

      // 1. Fix for "handleEditProduct is not defined"
      const handleEditProduct = (product) => {
          setEditingProduct(product); // Set the form data
          setView('add-product');     // Switch to the form view
      };

      // 2. Fix for "handleUpdateOrderStatus is not defined"
      const handleUpdateOrderStatus = async (orderId, newStatus) => {
          // Optimistic update
          setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
          
          try {
              const { error } = await supabase
                  .from('orders')
                  .update({ status: newStatus }) 
                  .eq('id', orderId);
              
              if (error) throw error;
              notify(`Order marked as ${newStatus}`, 'success');
          } catch (err) {
              console.error(err);
              notify('Failed to update status', 'error');
          }
      };

      // 3. Fix for "handleGenerateOfflineBill is not defined"
      // --- CORRECTED OFFLINE BILLING HANDLER (Inside App Component) ---

// 2. Inside App Component (Corrected handleGenerateOfflineBill)
const handleGenerateOfflineBill = async (orderData) => {
    if (!session || !session.user) {
        notify('Session expired. Please login again.', 'error');
        return;
    }

    try {
        const { error } = await supabase
            .from('orders')
            .insert([{
                vendor_id: session.user.id,
                product_name: orderData.productName,
                quantity: Number(orderData.quantity),
                total_amount: Number(orderData.totalAmount),
                customer_name: orderData.customerName, 
                customer_phone: orderData.customerPhone || '',
                order_date: new Date().toISOString().slice(0, 10),
                status: 'Completed',
                order_type: 'Offline',
                is_bulk: false
            }]);

        if (error) throw error;

        notify('Offline Bill Generated Successfully', 'success');
        fetchUserData(session.user.id); // Refresh your dashboard
    } catch (err) {
        console.error('Billing Error:' , err);
        notify('Error generating bill: ' + err.message, 'error');
    }
};

      const handleSettle = (amount) => {
        if (amount <= 0) return;
        if (confirm(`Confirm payment of ₹${amount.toFixed(2)}?`)) {
          const newTxn = {
            date: new Date().toLocaleDateString(),
            id: 'TXN' + Date.now().toString().slice(-6),
            amount: amount,
          };
          setSettlements((prev) => [newTxn, ...prev]);
          notify(`Payment of ₹${amount} successful`, 'success');
        }
      };
      // --- NEW FUNCTION: Update Vendor Profile in DB ---
      const handleUpdateVendor = async (updatedData) => {
          try {
              // 1. Prepare Data for Database (Map CamelCase -> snake_case)
              const dbPayload = {
                  shop_name: updatedData.shopName,
                  owner_name: updatedData.ownerName,
                  gst_number: updatedData.gst,
                  location: updatedData.location,
                  area: updatedData.area,
                  bank_name: updatedData.bankName,
                  bank_account_no: updatedData.bankAccount,
                  ifsc_code: updatedData.ifsc,
                  is_active: updatedData.isActive // Save the active status
              };

              // 2. Update Supabase
              const { error } = await supabase
                  .from('vendors')
                  .update(dbPayload)
                  .eq('id', session.user.id);

              if (error) throw error;

              // 3. Update Local State to reflect changes immediately
              setVendor(prev => ({ ...prev, ...updatedData }));
              notify('Settings saved successfully', 'success');

          } catch (err) {
              console.error(err);
              notify('Failed to save settings: ' + err.message, 'error');
          }
      };

      const lowStockCount = products.filter((p) => p.stock < 5).length;
      const [showNotif, setShowNotif] = useState(false);

      if (!isAuthenticated)
        return (
          <>
            <SplashScreen /> {/* Add SplashScreen here for initial load */}
            <LoginPage
              onLoginSuccess={handleLoginSuccess}
              isDark={isDark}
              toggleTheme={() => setIsDark(!isDark)}
              notify={notify}
            />
            {toasts.map((t) => (
              <Toast
                key={t.id}
                message={t.msg}
                type={t.type}
                onClose={() =>
                  setToasts((prev) => prev.filter((toast) => toast.id !== t.id))
              }
            />
          ))}
        </>
      );

    // --- AUTHENTICATED DASHBOARD LAYOUT ---
    const navItems = [
      { id: 'home', label: 'Dashboard', icon: <Icons.Home /> },
      { id: 'products', label: 'Catalog', icon: <Icons.Grid /> },
      { id: 'orders', label: 'Orders', icon: <Icons.Truck /> },
      { id: 'wallet', label: 'Wallet', icon: <Icons.Wallet /> },
      { id: 'sales', label: 'Analytics', icon: <Icons.BarChart /> },
      { id: 'billing', label: 'Billing', icon: <Icons.Receipt /> },
      { id: 'settings', label: 'Settings', icon: <Icons.Settings /> },
    ];

    return (
      <div className="flex h-screen bg-gray-50 dark:bg-slate-950 transition-colors duration-300 overflow-hidden font-sans text-gray-900 dark:text-white">
        
        {/* --- SIDEBAR (Desktop) --- */}
        {/* UPDATED: Sidebar now has a consistent dark background to support bright white navigation text */}
        <aside className="hidden md:flex flex-col w-64 bg-slate-900 border-r border-slate-800 z-30 shadow-2xl">
          <div className="p-6">
            <Logo />
          </div>
          
          <nav className="flex-1 px-4 space-y-2 overflow-y-auto no-scrollbar py-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setView(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-extrabold tracking-wide uppercase transition-all duration-300 ${
                  view === item.id
                    ? 'bg-brandYellow text-black shadow-lg shadow-yellow-500/20 transform scale-105'
                    : 'text-white hover:bg-white/10 hover:pl-6'
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-slate-800 mt-auto">
            <div className="bg-slate-800/50 p-3 rounded-xl flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-brandYellow flex items-center justify-center font-bold text-black text-sm shadow-sm">
                {vendor.shopName ? vendor.shopName.substring(0, 1).toUpperCase() : 'V'}
              </div>
              <div className="flex-1 overflow-hidden">
                <div className="text-xs font-bold text-white truncate">
                  {vendor.shopName || 'Vendor Hub'}
                </div>
                <div className="text-[10px] text-gray-400 truncate">
                  {vendor.ownerName || 'User'}
                </div>
              </div>
              <button
                onClick={() => setIsAuthenticated(false)}
                className="text-gray-400 hover:text-red-500 transition p-2"
                title="Logout"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
              </button>
            </div>
          </div>
        </aside>

        {/* --- MAIN CONTENT AREA --- */}
        <main className="flex-1 flex flex-col h-full overflow-hidden relative">
          {/* Header */}
          <header className="h-16 bg-white dark:bg-slate-900 border-b border-gray-100 dark:border-slate-800 flex items-center justify-between px-4 md:px-6 shrink-0 z-20">
            <div className="md:hidden">
              <Logo />
            </div>
            <div className="hidden md:block text-xs font-bold text-gray-400 uppercase tracking-widest">
              {view.replace('-', ' ')}
            </div>

            <div className="flex items-center gap-4">
              <button
    onClick={() => setShowSupport(true)}
    className="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:hover:bg-slate-800 transition relative group"
    title="Support Logs"
  >
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
      <line x1="12" y1="2" x2="12" y2="8" />
      <line x1="9" y1="5" x2="15" y2="5" />
    </svg>
    <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition">Help Desk</span>
  </button>
              <button
                onClick={() => setIsDark(!isDark)}
                className="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:hover:bg-slate-800 transition"
              >
                {isDark ? '☀️' : '🌙'}
              </button>
              
              <div className="relative">
                <button
                  onClick={() => setShowNotif(!showNotif)}
                  className="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:hover:bg-slate-800 transition relative"
                >
                  <Icons.Bell />
                  {lowStockCount > 0 && (
                    <span className="absolute top-1.5 right-2 w-2 h-2 bg-red-500 rounded-full border border-white dark:border-slate-900"></span>
                  )}
                </button>
                
                {/* Notification Dropdown */}
                {showNotif && (
                  <div className="absolute right-0 top-full mt-2 w-64 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-xl shadow-xl z-50 fade-in overflow-hidden">
                    <div className="p-3 border-b border-gray-100 dark:border-slate-800 font-bold text-xs bg-gray-50 dark:bg-slate-950">
                      Notifications
                    </div>
                    <div className="max-h-60 overflow-y-auto">
                      {lowStockCount > 0 ? (
                        <div className="p-3 hover:bg-gray-50 dark:hover:bg-slate-800 transition cursor-pointer border-l-4 border-red-500">
                          <div className="text-xs font-bold text-red-500">Low Stock Alert</div>
                          <div className="text-[10px] text-gray-500 mt-1">
                            {lowStockCount} items are running low.
                          </div>
                        </div>
                      ) : (
                        <div className="p-4 text-center text-xs text-gray-400">
                          No new notifications.
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </header>

          {/* Page Content */}
          <div className="flex-1 overflow-y-auto no-scrollbar relative bg-gray-50 dark:bg-slate-950 pb-20 md:pb-0">
            {view === 'home' && (
              <Dashboard products={products} orders={orders} setView={setView} />
            )}
            {view === 'products' && (
              <ProductList
                products={products}
                setView={setView}
                toggleActive={toggleProductActive}
                onBoost={handleBoost}
                onEdit={handleEditProduct}
              />
            )}
            {view === 'add-product' && (
              <ProductForm
                onSave={handleSaveProduct}
                onCancel={() => {
                   setEditingProduct(null);
                   setView('products');
                }}
                notify={notify}
                editingProduct={editingProduct}
              />
            )}
            {view === 'orders' && (
              <OrdersPage
                orders={orders}
                onUpdateStatus={handleUpdateOrderStatus}
                notify={notify}
                products={products}
                vendor={vendor}
              />
            )}
            {view === 'wallet' && (
              <WalletPage
                orders={orders}
                settlements={settlements}
                onSettle={handleSettle}
              />
            )}
            {view === 'sales' && (
              <SalesSummary
                orders={orders}
                products={products}
                notify={notify}
              />
            )}
            {view === 'billing' && (
               <BillingPage 
                  orders={orders} 
                  products={products} 
                  vendor={vendor}
                  onGenerateOfflineBill={handleGenerateOfflineBill}
               />
            )}
            {view === 'settings' && (
              <SettingsPage
                vendor={vendor}
                updateVendor={handleUpdateVendor} // <--- NEW FUNCTION CONNECTED HERE
                notify={notify}
              />
            )}
          </div>

          {/* --- MOBILE NAVIGATION (Bottom Bar) --- */}
          {/* UPDATED: Bottom navigation now has a consistent dark background and bright white text */}
          <div className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 flex justify-around p-2 z-40 pb-safe shadow-[0_-4px_10px_rgba(0,0,0,0.3)]">
            {navItems.slice(0, 5).map((item) => (
              <button
                key={item.id}
                onClick={() => setView(item.id)}
                className={`flex flex-col items-center justify-center p-2 rounded-xl transition w-full ${
                  view === item.id
                    ? 'text-brandYellow bg-brandYellow/10'
                    : 'text-white'
                }`}
              >
                {item.icon}
                <span className="text-[9px] font-extrabold mt-1 uppercase tracking-tight">{item.label}</span>
              </button>
            ))}
             <button
                onClick={() => setView('settings')}
                className={`flex flex-col items-center justify-center p-2 rounded-xl transition w-full ${
                  view === 'settings'
                    ? 'text-brandYellow bg-brandYellow/10'
                    : 'text-white'
                }`}
              >
                <Icons.Settings />
                <span className="text-[9px] font-extrabold mt-1 uppercase tracking-tight">Settings</span>
              </button>
          </div>
        </main>

        {/* --- GLOBAL TOASTS --- */}
        {toasts.map((t) => (
          <Toast
            key={t.id}
            message={t.msg}
            type={t.type}
            onClose={() => setToasts((prev) => prev.filter((toast) => toast.id !== t.id))}
          />
        ))}
        {/* --- SUPPORT CHAT BOX --- */}
{showSupport && (
  <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 fade-in">
    <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden border border-gray-100 dark:border-slate-800 modal-slide-up">
      <div className="bg-brandYellow p-4 flex justify-between items-center shadow-md">
        <div className="flex items-center gap-2 text-black">
          <div className="bg-black text-white p-1 rounded-lg">
            <Icons.Tool />
          </div>
          <span className="font-black text-sm uppercase tracking-tighter">Support Desk</span>
        </div>
        <button onClick={() => setShowSupport(false)} className="text-black hover:rotate-90 transition p-1">✕</button>
      </div>
      
      <div className="p-4 bg-gray-50 dark:bg-slate-800/50 text-[10px] text-gray-500 font-bold uppercase tracking-widest border-b dark:border-slate-700">
        Raise a Ticket to Admin
      </div>

      <form onSubmit={handleSubmitTicket} className="p-6 space-y-5">
        <div>
          <label className="text-[10px] font-bold text-gray-400 uppercase mb-1 block">Subject</label>
          <input 
            type="text"
            placeholder="e.g., Payment issue, Dashboard bug"
            value={ticketSubject}
            onChange={(e) => setTicketSubject(e.target.value)}
            className="w-full p-3 rounded-xl bg-gray-50 dark:bg-slate-800 border border-transparent focus:border-brandYellow outline-none transition text-sm dark:text-white"
          />
        </div>
        <div>
          <label className="text-[10px] font-bold text-gray-400 uppercase mb-1 block">Complain / Message</label>
          <textarea 
            rows="4"
            placeholder="Describe your issue in detail..."
            value={ticketMessage}
            onChange={(e) => setTicketMessage(e.target.value)}
            className="w-full p-3 rounded-xl bg-gray-50 dark:bg-slate-800 border border-transparent focus:border-brandYellow outline-none transition text-sm dark:text-white resize-none"
          ></textarea>
        </div>
        
        <button 
          type="submit"
          disabled={isSubmittingTicket}
          className="w-full bg-black dark:bg-white dark:text-black text-white font-bold py-3.5 rounded-xl shadow-lg hover:scale-[1.02] active:scale-95 transition flex items-center justify-center gap-2"
        >
          {isSubmittingTicket ? 'Sending...' : 'Send to Admin'}
        </button>
      </form>
    </div>
  </div>
)}
      </div>
    );
  };

  export default App;