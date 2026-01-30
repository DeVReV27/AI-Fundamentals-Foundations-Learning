
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Module } from '../types';

interface DashboardProps {
  modules: Module[];
}

const Dashboard: React.FC<DashboardProps> = ({ modules }) => {
  const navigate = useNavigate();
  
  const completedCount = modules.filter(m => !m.isLocked && localStorage.getItem(`passed_${m.id}`) === 'true').length;
  const progressPercent = Math.round((completedCount / modules.length) * 100);

  const categories = Array.from(new Set(modules.map(m => m.category)));

  const gradients = [
    'mod-grad-1',
    'mod-grad-2',
    'mod-grad-3',
    'mod-grad-4',
    'mod-grad-5'
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-16 animate-in fade-in duration-1000">
      <section className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
        <div className="max-w-2xl">
          <span className="text-emerald-800 font-black text-xs tracking-widest uppercase mb-4 block">Personalized Syllabus</span>
          <h1 className="text-5xl font-black text-slate-900 leading-tight">Master the AI Vibe.</h1>
          <p className="text-slate-600 mt-6 text-xl font-medium leading-relaxed">Your journey through the foundations and frontiers of intelligence. Finish the path to become a builder.</p>
        </div>
        <div className="flex space-x-6">
           <div className="bg-white/90 backdrop-blur-xl p-6 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-white flex items-center space-x-5">
              <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center font-black text-2xl" style={{ color: '#104914' }}>
                {completedCount}
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Completed</p>
                <p className="text-slate-900 font-black text-lg">MODULES</p>
              </div>
           </div>
           <div className="bg-white/90 backdrop-blur-xl p-6 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-white flex items-center space-x-5">
              <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-800 font-black text-2xl">
                {progressPercent}%
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Total</p>
                <p className="text-slate-900 font-black text-lg">PROGRESS</p>
              </div>
           </div>
        </div>
      </section>

      {/* Grid of Modules */}
      <section className="space-y-12">
        <div className="flex flex-col sm:flex-row items-center justify-between border-b-2 border-slate-200 pb-6">
           <h2 className="text-3xl font-black text-slate-900">Your Learning Plan</h2>
           <div className="flex space-x-3 mt-4 sm:mt-0">
             {categories.map(cat => (
               <span key={cat} className="px-5 py-2 bg-white text-slate-600 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-slate-200 shadow-sm">{cat}</span>
             ))}
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {modules.map((module, idx) => {
            const isPassed = localStorage.getItem(`passed_${module.id}`) === 'true';
            const gradientClass = gradients[idx % gradients.length];
            
            return (
              <div 
                key={module.id}
                onClick={() => !module.isLocked && navigate(`/module/${module.id}`)}
                className={`lesson-card relative group p-10 rounded-[3rem] border-2 transition-all overflow-hidden ${
                  module.isLocked 
                    ? 'bg-slate-200/40 border-slate-200 cursor-not-allowed' 
                    : `border-white shadow-lg cursor-pointer ${gradientClass}`
                }`}
              >
                {!module.isLocked && (
                  <div className="absolute inset-0 bg-white/20 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                )}

                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-10">
                     <div className={`w-16 h-16 rounded-3xl flex items-center justify-center text-3xl shadow-md ${
                       module.isLocked ? 'bg-slate-300 text-slate-500' : 'bg-white shadow-emerald-900/5'
                     }`}>
                       {module.icon}
                     </div>
                     {module.isLocked ? (
                       <div className="bg-slate-300 p-2.5 rounded-2xl">
                          <svg className="w-5 h-5 text-slate-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" /></svg>
                       </div>
                     ) : isPassed ? (
                       <div className="bg-emerald-800 p-2.5 rounded-2xl text-white shadow-lg shadow-emerald-800/20">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                       </div>
                     ) : (
                       <div className="text-[10px] font-black uppercase tracking-[0.2em] px-4 py-1.5 rounded-2xl border-2 border-emerald-900/10 bg-white/50 text-emerald-900">ACTIVE</div>
                     )}
                  </div>

                  <div className="space-y-4">
                    <p className="text-[11px] font-black text-emerald-900/60 uppercase tracking-[0.15em]">{module.category} • {module.duration}</p>
                    <h3 className="text-2xl font-black text-slate-900 leading-tight group-hover:translate-x-1 transition-transform">{module.title}</h3>
                    <p className="text-slate-800/70 text-base line-clamp-2 leading-relaxed font-semibold">{module.description}</p>
                  </div>

                  <div className="mt-10 pt-8 border-t border-black/5 flex items-center justify-between">
                     <div className="flex -space-x-3">
                        {[1, 2, 3].map(i => (
                          <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden shadow-sm">
                             <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=user${i+idx}`} alt="user" />
                          </div>
                        ))}
                        <div className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center text-xs text-white font-black" style={{ backgroundColor: '#104914' }}>+12</div>
                     </div>
                     <div className="flex items-center font-black text-xs uppercase tracking-widest text-emerald-900 group-hover:scale-110 transition-transform">
                        START <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}><path d="M9 5l7 7-7 7"/></svg>
                     </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured Card - Refined to match theme */}
      <section className="mt-24 pb-12">
         <div className="rounded-[4rem] p-16 text-white flex flex-col lg:flex-row items-center justify-between overflow-hidden relative shadow-2xl shadow-emerald-900/20" style={{ backgroundColor: '#104914' }}>
            <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-12 translate-x-1/2 opacity-20 pointer-events-none"></div>
            <div className="max-w-2xl relative z-10">
               <span className="bg-white/10 px-5 py-2 rounded-2xl text-[10px] font-black border border-white/20 uppercase tracking-[0.2em]">PRACTICE WORKSHOP</span>
               <h2 className="text-5xl font-black mt-10 mb-8 leading-tight">Ready to vibe code your first application?</h2>
               <p className="opacity-70 text-xl mb-12 leading-relaxed font-medium">No syntax. No semicolons. Just your ideas turned into functional software in minutes. Complete Module 4 to unlock the builder portal.</p>
               <div className="flex flex-wrap items-center gap-8">
                  <button className="bg-white px-10 py-5 rounded-[2rem] font-black text-sm uppercase tracking-widest shadow-xl hover:scale-105 transition-all" style={{ color: '#104914' }}>LEARN THE VIBE</button>
                  <p className="text-white font-black text-sm uppercase tracking-widest flex items-center cursor-pointer group">
                    <svg className="w-6 h-6 mr-3 group-hover:scale-125 transition-transform" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"/></svg>
                    Watch Tutorial
                  </p>
               </div>
            </div>
            <div className="mt-16 lg:mt-0 flex-shrink-0 relative">
               <div className="w-80 h-80 bg-white/10 rounded-[5rem] flex items-center justify-center shadow-2xl rotate-6 relative z-10 border-4 border-white/10 backdrop-blur-sm">
                  <div className="w-64 h-64 bg-white/5 backdrop-blur-2xl rounded-[4rem] flex items-center justify-center border border-white/20">
                    <svg className="w-32 h-32 text-white opacity-90" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
                  </div>
               </div>
               <div className="absolute -top-12 -left-12 w-48 h-48 bg-emerald-400/20 blur-3xl rounded-full"></div>
            </div>
         </div>
      </section>
    </div>
  );
};

export default Dashboard;
