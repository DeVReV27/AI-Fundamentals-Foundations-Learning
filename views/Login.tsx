
import React, { useState } from 'react';

interface LoginProps {
  onLogin: (email: string, name: string) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && name) {
      onLogin(email, name);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row" style={{ backgroundColor: '#efeae3' }}>
      {/* Left side: Hero */}
      <div className="flex-1 flex flex-col justify-center px-10 md:px-24 py-24 text-white relative overflow-hidden" style={{ backgroundColor: '#104914' }}>
        <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-white/5 rounded-full blur-[120px] -mr-40 -mt-40"></div>
        <div className="absolute bottom-0 left-0 w-[40rem] h-[40rem] bg-emerald-400/10 rounded-full blur-[120px] -ml-40 -mb-40"></div>
        
        <div className="relative z-10">
          <span className="inline-block px-5 py-2 bg-white/10 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] mb-10 border border-white/20 backdrop-blur-md">
            FUTURE OF INTELLIGENCE
          </span>
          <h1 className="text-6xl md:text-8xl font-black leading-[1.05] mb-10 tracking-tighter">
            Build with <br/>
            <span className="opacity-40 italic">the Vibe</span>
          </h1>
          <p className="text-2xl opacity-80 max-w-xl mb-14 leading-relaxed font-bold">
            The world's first AI masterclass designed for the creator economy. Learn to build software using only your natural language.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-xl">
            {[
              { label: 'CURATED PATH', icon: '🛣️' },
              { label: 'GEMINI TUTOR', icon: '🤖' },
              { label: 'VIBE CODING', icon: '🚀' },
              { label: 'PRO CERTIFIED', icon: '🏆' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center space-x-5 bg-white/5 p-6 rounded-[2rem] border border-white/10 backdrop-blur-xl group hover:bg-white/10 transition-colors">
                <span className="text-3xl group-hover:scale-125 transition-transform duration-500">{item.icon}</span>
                <span className="font-black text-xs tracking-widest">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right side: Login Form */}
      <div className="flex-1 flex flex-col justify-center items-center px-10 py-24">
        <div className="w-full max-w-md bg-white/95 backdrop-blur-2xl p-12 md:p-16 rounded-[4rem] shadow-[0_40px_100px_rgba(16,73,20,0.1)] border border-white">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-black mb-4 text-slate-900 tracking-tight">Access Course</h2>
            <p className="text-slate-500 font-bold text-lg">Continue your learning path to AGI.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="YOUR NAME"
                className="w-full px-6 py-5 bg-slate-50 border-2 border-slate-100 rounded-[2rem] focus:border-emerald-800 outline-none transition-all font-black text-sm tracking-widest placeholder:text-slate-300"
              />
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Google Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="EMAIL@EXAMPLE.COM"
                className="w-full px-6 py-5 bg-slate-50 border-2 border-slate-100 rounded-[2rem] focus:border-emerald-800 outline-none transition-all font-black text-sm tracking-widest placeholder:text-slate-300"
              />
            </div>

            <button
              type="submit"
              className="w-full py-6 text-white rounded-[2rem] font-black text-sm uppercase tracking-[0.3em] shadow-2xl shadow-emerald-900/20 hover:scale-[1.03] active:scale-95 transition-all mt-6"
              style={{ backgroundColor: '#104914' }}
            >
              AUTHENTICATE
            </button>

            <div className="flex items-center justify-center space-x-4 text-[10px] text-slate-300 py-4 font-black tracking-widest">
              <div className="h-px flex-grow bg-slate-100"></div>
              <span>OR</span>
              <div className="h-px flex-grow bg-slate-100"></div>
            </div>

            <button
              type="button"
              className="w-full py-5 border-2 border-slate-100 text-slate-800 rounded-[2rem] font-black text-[11px] uppercase tracking-[0.15em] hover:bg-slate-50 transition-all flex items-center justify-center space-x-4"
            >
              <img src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" alt="Google" className="w-5 h-5" />
              <span>Sign in with Google</span>
            </button>
          </form>

          <p className="mt-12 text-center text-[9px] text-slate-400 font-black uppercase tracking-[0.2em]">
            By continuing, you agree to our terms.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
