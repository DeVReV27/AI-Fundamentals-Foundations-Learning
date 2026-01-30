
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Module } from '../types';
import Quiz from '../components/Quiz';

interface ModuleContentProps {
  modules: Module[];
  onModuleComplete: (moduleId: string) => void;
}

const ModuleContent: React.FC<ModuleContentProps> = ({ modules, onModuleComplete }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const module = modules.find(m => m.id === id);
  const [showQuiz, setShowQuiz] = useState(false);
  const [activeTab, setActiveTab] = useState<'content' | 'notes' | 'resources'>('content');

  useEffect(() => {
    setShowQuiz(false);
    window.scrollTo(0, 0);
  }, [id]);

  if (!module) return <div>Module not found</div>;

  const handlePass = () => {
    onModuleComplete(module.id);
  };

  return (
    <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-10 animate-in slide-in-from-right-10 duration-700">
      {/* Sidebar navigation for module content */}
      <aside className="w-full lg:w-80 flex-shrink-0 order-2 lg:order-1">
        <div className="bg-white/95 backdrop-blur-xl rounded-[2.5rem] border border-slate-200 shadow-xl shadow-slate-200/50 sticky top-28 overflow-hidden">
          <div className="p-8 bg-slate-50/50 border-b border-slate-200">
            <h3 className="font-black text-slate-900 text-lg uppercase tracking-widest">CURRICULUM</h3>
            <p className="text-[10px] text-emerald-800 mt-2 uppercase tracking-[0.2em] font-black">PROGRESS: {modules.filter(m => localStorage.getItem(`passed_${m.id}`) === 'true').length}/{modules.length}</p>
          </div>
          <div className="p-3 space-y-2">
            {modules.map((m, idx) => {
              const isPassed = localStorage.getItem(`passed_${m.id}`) === 'true';
              const isActive = m.id === id;
              
              return (
                <button
                  key={m.id}
                  disabled={m.isLocked && !isPassed && !isActive}
                  onClick={() => navigate(`/module/${m.id}`)}
                  className={`w-full flex items-center p-5 rounded-[2rem] transition-all text-left group relative overflow-hidden ${
                    isActive 
                    ? 'shadow-xl shadow-emerald-900/10' 
                    : m.isLocked ? 'opacity-30 grayscale cursor-not-allowed' : 'hover:bg-slate-50 text-slate-700'
                  }`}
                  style={isActive ? { backgroundColor: '#104914', color: 'white' } : {}}
                >
                  <div className={`w-9 h-9 rounded-2xl flex items-center justify-center text-xs font-black mr-4 ${
                    isActive ? 'bg-white/10 border border-white/20' : 'bg-slate-100 group-hover:bg-white transition-colors'
                  }`}>
                    {idx + 1}
                  </div>
                  <div className="flex-grow">
                    <p className={`text-sm font-black leading-tight ${isActive ? 'text-white' : 'text-slate-900'}`}>{m.title.toUpperCase()}</p>
                    <p className={`text-[9px] uppercase font-black tracking-widest mt-1.5 ${isActive ? 'opacity-60' : 'text-slate-400'}`}>
                      {m.duration} • {isPassed ? 'COMPLETED' : 'UPCOMING'}
                    </p>
                  </div>
                  {isPassed && !isActive && (
                    <svg className="w-5 h-5 text-emerald-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      {/* Main Reading Area */}
      <div className="flex-grow order-1 lg:order-2 space-y-10">
        <div className="bg-white/95 backdrop-blur-xl rounded-[3.5rem] p-10 md:p-16 shadow-2xl shadow-slate-200/50 border border-white">
          <nav className="flex space-x-12 border-b border-slate-100 mb-12">
            {['content', 'notes', 'resources'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`pb-5 px-1 text-xs font-black uppercase tracking-[0.2em] transition-all relative ${
                  activeTab === tab ? 'text-emerald-900' : 'text-slate-300 hover:text-slate-500'
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <div className="absolute bottom-0 left-0 w-full h-1.5 rounded-full" style={{ backgroundColor: '#104914' }}></div>
                )}
              </button>
            ))}
          </nav>

          {activeTab === 'content' && (
            <div className="prose prose-slate prose-xl max-w-none">
              <header className="mb-16">
                <div className="flex items-center space-x-4 mb-6" style={{ color: '#104914' }}>
                   <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center font-black text-2xl shadow-sm border border-emerald-100">
                     {module.icon}
                   </div>
                   <span className="font-black tracking-[0.2em] uppercase text-xs">{module.category}</span>
                </div>
                <h1 className="text-5xl md:text-6xl font-black text-slate-900 leading-[1.15] mb-8">{module.title}</h1>
                <p className="text-2xl text-slate-600 mt-8 leading-relaxed border-l-[6px] pl-10 font-semibold" style={{ borderColor: '#104914' }}>{module.description}</p>
              </header>

              <div className="space-y-10 text-slate-800 leading-relaxed font-medium text-lg">
                {module.content.split('\n').map((line, i) => {
                  if (line.startsWith('# ')) return null; 
                  if (line.startsWith('### ')) return <h3 key={i} className="text-3xl font-black text-slate-900 mt-16 mb-8 pt-6">{line.substring(4)}</h3>;
                  if (line.startsWith('**')) return (
                    <div key={i} className="p-10 rounded-[3rem] border-l-[8px] my-14 shadow-lg shadow-emerald-900/5 bg-slate-50/50" style={{ borderLeftColor: '#104914' }}>
                       <p className="font-black text-2xl mb-0 italic" style={{ color: '#104914' }}>{line.replace(/\*\*/g, '')}</p>
                    </div>
                  );
                  if (line.trim() === '') return null;
                  if (line.startsWith('- ')) return (
                    <div key={i} className="flex items-start space-x-6 mb-5">
                       <div className="w-2.5 h-2.5 rounded-full mt-3.5 flex-shrink-0" style={{ backgroundColor: '#104914' }}></div>
                       <span className="text-slate-800 font-bold text-xl">{line.substring(2)}</span>
                    </div>
                  );
                  if (line.startsWith('1. ') || line.startsWith('2. ') || line.startsWith('3. ') || line.startsWith('4. ')) {
                    return (
                      <div key={i} className="bg-slate-50/50 p-8 rounded-[2.5rem] border-2 border-slate-100 flex items-start space-x-8 mb-8 group hover:border-emerald-100 transition-all hover:-translate-y-1">
                         <div className="w-10 h-10 rounded-2xl bg-white border-2 border-slate-200 flex items-center justify-center font-black text-slate-400 group-hover:text-emerald-900 group-hover:border-emerald-900 transition-colors shadow-sm">{line[0]}</div>
                         <p className="flex-grow font-black m-0 text-slate-800 text-xl leading-snug">{line.substring(3)}</p>
                      </div>
                    );
                  }
                  return <p key={i} className="m-0 mb-8 text-xl font-semibold text-slate-700 leading-loose">{line}</p>;
                })}
              </div>

              {!showQuiz && (
                <div className="mt-24 pt-16 border-t-2 border-slate-100 flex flex-col items-center">
                   <div className="w-24 h-24 bg-emerald-50 rounded-[2rem] flex items-center justify-center text-emerald-800 mb-8 shadow-inner shadow-emerald-900/5">
                      <svg className="w-12 h-12 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
                   </div>
                   <h4 className="text-3xl font-black text-slate-900 mb-4 uppercase tracking-widest">Mastery Check</h4>
                   <p className="text-slate-500 text-center mb-12 max-w-md font-bold text-lg">Finish the assessment to prove your comprehension and unlock the next frontier.</p>
                   <button
                    onClick={() => setShowQuiz(true)}
                    className="px-16 py-6 text-white rounded-[2.5rem] font-black text-sm uppercase tracking-[0.2em] shadow-2xl shadow-emerald-900/20 hover:scale-105 transition-all"
                    style={{ backgroundColor: '#104914' }}
                  >
                    CONTINUE TO QUIZ
                  </button>
                </div>
              )}

              {showQuiz && (
                <div className="mt-16 animate-in fade-in zoom-in duration-700">
                  <Quiz questions={module.quiz} onPass={handlePass} />
                </div>
              )}
            </div>
          )}

          {activeTab === 'notes' && (
            <div className="min-h-[500px] flex flex-col items-center justify-center text-center space-y-10">
               <div className="w-28 h-28 bg-emerald-50 rounded-[2.5rem] flex items-center justify-center text-emerald-800 shadow-inner">
                  <svg className="w-14 h-14" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
               </div>
               <div>
                 <h3 className="text-3xl font-black text-slate-900 uppercase tracking-widest mb-4">DIGITAL JOURNAL</h3>
                 <p className="text-slate-600 max-w-md font-bold text-lg">Your personal workspace for storing insights and takeaways from this module.</p>
               </div>
               <textarea className="w-full h-80 p-8 bg-slate-50 rounded-[3rem] border-2 border-slate-200 outline-none focus:border-emerald-800 transition-all font-body text-slate-800 text-lg font-semibold shadow-inner" placeholder="Log your thoughts here..."></textarea>
               <button className="text-white px-12 py-5 rounded-[2rem] font-black text-xs uppercase tracking-widest shadow-xl shadow-emerald-900/20" style={{ backgroundColor: '#104914' }}>SAVE JOURNAL ENTRY</button>
            </div>
          )}

          {activeTab === 'resources' && (
             <div className="min-h-[500px] space-y-8">
                <h3 className="text-3xl font-black mb-10 text-slate-900 uppercase tracking-widest">Library & Assets</h3>
                <div className="grid gap-6">
                   {[
                     { name: 'Attention Is All You Need (Paper)', link: 'https://arxiv.org/abs/1706.03762', type: 'CORE RESEARCH' },
                     { name: 'The Illustrated Transformer', link: 'https://jalammar.github.io/illustrated-transformer/', type: 'VISUAL EXPLORER' },
                     { name: 'Gemini Technical Documentation', link: 'https://ai.google.dev/', type: 'ENGINEER DOCS' }
                   ].map(res => (
                     <a key={res.name} href={res.link} target="_blank" rel="noreferrer" className="flex items-center justify-between p-8 bg-slate-50 rounded-[2.5rem] border-2 border-slate-100 hover:bg-white hover:border-emerald-800 hover:shadow-2xl transition-all group">
                        <div className="flex items-center space-x-6">
                           <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-md text-slate-300 group-hover:text-emerald-900 transition-colors">
                              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                           </div>
                           <div>
                              <p className="font-black text-xl text-slate-900 group-hover:translate-x-1 transition-transform">{res.name}</p>
                              <p className="text-[10px] text-emerald-800 font-black tracking-[0.2em] mt-2">{res.type}</p>
                           </div>
                        </div>
                        <svg className="w-6 h-6 text-slate-200 group-hover:text-emerald-900 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}><path d="M9 5l7 7-7 7"/></svg>
                     </a>
                   ))}
                </div>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ModuleContent;
