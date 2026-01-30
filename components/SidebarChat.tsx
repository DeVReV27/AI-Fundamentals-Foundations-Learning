
import React, { useState, useRef, useEffect } from 'react';
import { sendMessageToGemini } from '../services/gemini';
import { ChatMessage } from '../types';

const SidebarChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMessage: ChatMessage = { role: 'user', parts: [{ text: input }] };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    const response = await sendMessageToGemini(messages, input);
    
    const botMessage: ChatMessage = { role: 'model', parts: [{ text: response }] };
    setMessages(prev => [...prev, botMessage]);
    setIsTyping(false);
  };

  return (
    <div className="fixed bottom-10 right-10 z-[100]">
      {isOpen ? (
        <div className="w-[400px] sm:w-[450px] h-[650px] bg-white rounded-[3.5rem] shadow-[0_40px_100px_rgba(16,73,20,0.2)] flex flex-col border border-slate-100 overflow-hidden transform transition-all animate-in slide-in-from-bottom-10 fade-in duration-500">
          {/* Header */}
          <div className="p-8 text-white flex justify-between items-center" style={{ backgroundColor: '#104914' }}>
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-[1.25rem] bg-white/10 flex items-center justify-center text-2xl shadow-inner border border-white/20">
                🤖
              </div>
              <div>
                <span className="font-black text-xl block leading-none tracking-tight">AI TUTOR</span>
                <span className="text-[10px] text-emerald-400 font-black uppercase tracking-[0.2em] mt-2 inline-block">SYSTEM ACTIVE</span>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="p-3 hover:bg-white/10 rounded-2xl transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Messages */}
          <div 
            ref={scrollRef}
            className="flex-grow overflow-y-auto p-8 space-y-8 bg-[#efeae3]/20"
          >
            {messages.length === 0 && (
              <div className="text-center py-10 px-6">
                <div className="text-6xl mb-8">👨‍🏫</div>
                <h4 className="font-black text-slate-900 text-2xl mb-4 tracking-tight">Need assistance?</h4>
                <p className="text-slate-600 text-lg leading-relaxed font-bold italic">I'm trained on the course material and vibe coding workflows.</p>
                <div className="mt-12 grid gap-3">
                   {["Explain 'Attention' mechanisms", "How do I build on Loveable?", "What is an LLM token?"].map(hint => (
                     <button key={hint} onClick={() => setInput(hint)} className="text-[11px] font-black text-emerald-900 bg-white px-6 py-4 rounded-2xl hover:bg-emerald-50 transition-all text-left border border-slate-100 shadow-sm uppercase tracking-widest">{hint}</button>
                   ))}
                </div>
              </div>
            )}
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-5 rounded-[2rem] text-sm leading-relaxed ${
                  msg.role === 'user' 
                    ? 'text-white rounded-tr-none shadow-xl font-black tracking-wide uppercase text-[11px]' 
                    : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none shadow-lg font-bold text-base'
                }`}
                style={msg.role === 'user' ? { backgroundColor: '#104914' } : {}}
                >
                  {msg.parts[0].text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-200 p-5 rounded-[2rem] rounded-tl-none shadow-sm flex space-x-2">
                  <div className="w-2.5 h-2.5 rounded-full animate-bounce" style={{ backgroundColor: '#104914' }}></div>
                  <div className="w-2.5 h-2.5 rounded-full animate-bounce [animation-delay:-.3s]" style={{ backgroundColor: '#104914' }}></div>
                  <div className="w-2.5 h-2.5 rounded-full animate-bounce [animation-delay:-.5s]" style={{ backgroundColor: '#104914' }}></div>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-8 border-t border-slate-100 bg-white">
            <div className="relative flex items-center">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask me anything..."
                className="w-full pl-8 pr-16 py-5 bg-slate-50 border-none rounded-[2rem] focus:outline-none focus:ring-4 focus:ring-emerald-900/5 text-sm font-black tracking-widest transition-all placeholder:text-slate-300 uppercase"
              />
              <button
                onClick={handleSend}
                disabled={isTyping || !input.trim()}
                className="absolute right-2.5 p-4 text-white rounded-2xl hover:scale-110 active:scale-95 transition-all shadow-xl"
                style={{ backgroundColor: '#104914' }}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="group relative"
        >
          <div className="absolute -inset-4 rounded-full blur-2xl opacity-10 group-hover:opacity-30 transition-opacity" style={{ backgroundColor: '#104914' }}></div>
          <div className="w-24 h-24 rounded-[2.5rem] flex items-center justify-center text-white shadow-2xl hover:scale-110 hover:-rotate-12 transition-all relative z-10 border-[6px] border-white" style={{ backgroundColor: '#104914' }}>
            <div className="relative">
              <svg className="w-11 h-11" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-emerald-400 rounded-full border-4 border-emerald-900 animate-pulse"></div>
            </div>
          </div>
        </button>
      )}
    </div>
  );
};

export default SidebarChat;
