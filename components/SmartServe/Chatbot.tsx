
import React, { useState, useRef, useEffect } from 'react';
import { Send, MessageCircle, X, Mic, CreditCard, Ticket } from 'lucide-react';
import { getSmartResponse } from '../../services/geminiService';
import { ChatMessage } from '../../types';

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', role: 'assistant', content: "Hello Esther! Welcome back. I'm your Crane AI concierge. How can I assist your flight from Entebbe today?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    const response = await getSmartResponse(input);
    const aiMsg: ChatMessage = { id: (Date.now() + 1).toString(), role: 'assistant', content: response };
    setMessages(prev => [...prev, aiMsg]);
    setIsTyping(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-[#C8102E] text-white p-4 rounded-full shadow-2xl hover:scale-105 transition-transform flex items-center justify-center border-4 border-[#FFB81C]"
        >
          <MessageCircle size={28} />
        </button>
      )}

      {isOpen && (
        <div className="w-[350px] sm:w-[400px] h-[550px] bg-white rounded-2xl shadow-2xl flex flex-col border border-gray-100 overflow-hidden animate-in slide-in-from-bottom-10">
          {/* Header */}
          <div className="bg-[#C8102E] p-4 text-white flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center p-1 overflow-hidden">
                <img src="https://picsum.photos/seed/crane/100/100" alt="Crested Crane" className="rounded-full" />
              </div>
              <div>
                <h3 className="font-bold text-sm">Crane AI Concierge</h3>
                <p className="text-[10px] opacity-80 uppercase tracking-widest">Uganda Airlines</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1 rounded-full">
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar" ref={scrollRef}>
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                  m.role === 'user' 
                  ? 'bg-[#C8102E] text-white rounded-tr-none' 
                  : 'bg-gray-100 text-gray-800 rounded-tl-none border border-gray-200 shadow-sm'
                }`}>
                  {m.content}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-100 p-3 rounded-2xl rounded-tl-none animate-pulse text-xs text-gray-500">
                  Crane is thinking...
                </div>
              </div>
            )}
            
            {/* Quick Replies Mock */}
            {messages.length < 3 && !isTyping && (
              <div className="flex flex-wrap gap-2 mt-2">
                <button onClick={() => setInput("Check my flight status")} className="text-[10px] px-3 py-1.5 border border-[#C8102E] text-[#C8102E] rounded-full hover:bg-red-50 transition-colors">
                  Flight Status
                </button>
                <button onClick={() => setInput("Can I upgrade?")} className="text-[10px] px-3 py-1.5 border border-[#C8102E] text-[#C8102E] rounded-full hover:bg-red-50 transition-colors">
                  Check Upgrades
                </button>
                <button onClick={() => setInput("Need help with baggage")} className="text-[10px] px-3 py-1.5 border border-[#C8102E] text-[#C8102E] rounded-full hover:bg-red-50 transition-colors">
                  Baggage Info
                </button>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-3 border-t bg-gray-50">
            <div className="flex items-center bg-white rounded-full border border-gray-200 px-3 py-1 shadow-inner">
              <button className="text-gray-400 hover:text-[#C8102E] p-1">
                <Mic size={18} />
              </button>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type your request..."
                className="flex-1 bg-transparent border-none focus:ring-0 text-sm py-2 px-2"
              />
              <button 
                onClick={handleSend}
                disabled={!input.trim()}
                className="bg-[#C8102E] text-white p-2 rounded-full disabled:opacity-50"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chatbot;
