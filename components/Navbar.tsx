
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Linkedin } from 'lucide-react';
import { NavItem, TabId } from '../types';

const navItems: NavItem[] = [
  { id: 'Home', label: 'Home' },
  { id: 'About', label: 'About' },
  { id: 'Resume', label: 'Resume' },
];

export const Navbar: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>('Home');
  const [hoveredTab, setHoveredTab] = useState<TabId | null>(null);

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] p-6 flex justify-center pointer-events-none">
      {/* 
        Glass Surface Container 
        Effect inspired by: https://reactbits.dev/components/glass-surface 
      */}
      <div 
        className="pointer-events-auto flex items-center justify-between w-full max-w-7xl px-4 py-2 rounded-[24px] 
                   bg-white/10 backdrop-blur-[20px] border border-white/20 
                   shadow-[0_8px_32px_0_rgba(0,0,0,0.08),inset_0_0_0_1px_rgba(255,255,255,0.2)]"
      >
        
        {/* LEFT: Logo Area */}
        <div className="flex items-center gap-3 pl-2">
          <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center shadow-2xl transform hover:rotate-6 transition-transform cursor-pointer">
            <span className="text-white font-black text-xl italic select-none">C</span>
          </div>
          <span className="font-extrabold text-gray-900 tracking-tighter text-lg hidden md:block">
            portfolio.
          </span>
        </div>

        {/* CENTER: Fluid Glass Tabs 
            Effect inspired by: https://reactbits.dev/components/fluid-glass 
        */}
        <div className="flex bg-black/5 rounded-2xl p-1.5 gap-1 relative overflow-hidden">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              onMouseEnter={() => setHoveredTab(item.id)}
              onMouseLeave={() => setHoveredTab(null)}
              className={`relative px-6 py-2 text-sm font-bold transition-colors duration-300 rounded-xl z-10 outline-none
                ${activeTab === item.id ? 'text-black' : 'text-gray-500 hover:text-gray-800'}
              `}
            >
              {/* Active Pill (The "Fluid" part) */}
              {activeTab === item.id && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute inset-0 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.08)] rounded-xl"
                  transition={{ 
                    type: "spring", 
                    stiffness: 380, 
                    damping: 30,
                    mass: 1
                  }}
                />
              )}

              {/* Hover Pill - Subtle feedback */}
              <AnimatePresence>
                {hoveredTab === item.id && activeTab !== item.id && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="absolute inset-0 bg-white/40 rounded-xl -z-10"
                  />
                )}
              </AnimatePresence>

              <span className="relative z-20">{item.label}</span>
            </button>
          ))}
        </div>

        {/* RIGHT: Action Buttons */}
        <div className="flex items-center gap-2 pr-2">
          <button className="flex items-center gap-2 px-5 py-2.5 bg-white/40 hover:bg-white/60 text-gray-800 text-sm font-bold rounded-xl border border-white/40 backdrop-blur-md transition-all active:scale-95 shadow-sm group">
            <Download size={16} className="group-hover:-translate-y-0.5 transition-transform" />
            <span className="hidden lg:inline">下载CV</span>
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-black hover:bg-gray-900 text-white text-sm font-bold rounded-xl transition-all active:scale-95 shadow-xl shadow-black/10 group">
            <Linkedin size={16} className="group-hover:scale-110 transition-transform" />
            <span className="hidden lg:inline">LinkedIn</span>
          </button>
        </div>
      </div>
    </nav>
  );
};
