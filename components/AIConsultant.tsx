
import React, { useState, useRef } from 'react';
import { Bot, Send, User, Sparkles, Camera, Image as ImageIcon, Loader2 } from 'lucide-react';
import { getPrintingAdvice, analyzePrintFailure } from '../services/geminiService';

interface Message {
  role: 'user' | 'ai';
  content: string;
  image?: string;
}

const AIConsultant: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'ai', content: 'Olá! Sou seu assistente especializado em impressão 3D com foco total em PLA. Posso te ajudar com dúvidas técnicas, configurações de temperatura para seu PLA, ou analisar fotos de falhas na sua impressão. Como posso ajudar hoje?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSend = async (imgBase64?: string) => {
    if (!input.trim() && !imgBase64) return;

    const userMessage: Message = { 
      role: 'user', 
      content: input,
      image: imgBase64
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);
    scrollToBottom();

    try {
      let aiResponse: string;
      if (imgBase64) {
        aiResponse = await analyzePrintFailure(imgBase64.split(',')[1], input || 'O que deu errado aqui nesta peça de PLA?');
      } else {
        aiResponse = await getPrintingAdvice(input);
      }

      setMessages(prev => [...prev, { role: 'ai', content: aiResponse }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'ai', content: 'Desculpe, tive um problema ao processar sua solicitação. Verifique sua conexão ou tente novamente mais tarde.' }]);
    } finally {
      setLoading(false);
      setTimeout(scrollToBottom, 100);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        handleSend(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-160px)] flex flex-col bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
      {/* Header */}
      <div className="p-4 bg-indigo-600 text-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white/20 rounded-lg">
            <Bot size={24} />
          </div>
          <div>
            <h3 className="font-bold">Especialista PLA IA</h3>
            <p className="text-xs text-indigo-100 flex items-center gap-1">
              <Sparkles size={10} /> Online e pronto para fatiar seu PLA
            </p>
          </div>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex gap-3 max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                msg.role === 'user' ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-100 text-slate-600'
              }`}>
                {msg.role === 'user' ? <User size={18} /> : <Bot size={18} />}
              </div>
              <div className={`space-y-2 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                <div className={`p-4 rounded-2xl shadow-sm text-sm leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-indigo-600 text-white rounded-tr-none' 
                    : 'bg-slate-50 text-slate-800 border border-slate-100 rounded-tl-none'
                }`}>
                  {msg.image && (
                    <img src={msg.image} alt="Upload" className="mb-3 rounded-lg max-h-48 w-full object-cover border border-indigo-400" />
                  )}
                  {msg.content}
                </div>
              </div>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="flex gap-3 items-center text-slate-400">
              <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
                <Bot size={18} />
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center gap-2">
                <Loader2 size={16} className="animate-spin" />
                <span className="text-sm italic">Analisando sua dúvida sobre PLA...</span>
              </div>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-slate-50 border-t border-slate-200">
        <div className="flex items-center gap-2 bg-white p-2 rounded-xl border border-slate-300 focus-within:ring-2 focus-within:ring-indigo-500 transition-all">
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
            title="Anexar foto da falha no PLA"
          >
            <Camera size={22} />
          </button>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileUpload} 
            className="hidden" 
            accept="image/*" 
          />
          <input 
            type="text" 
            className="flex-1 bg-transparent border-none focus:outline-none px-2 text-slate-800 placeholder:text-slate-400"
            placeholder="Pergunte sobre temperaturas, adesão ou falhas em PLA..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          />
          <button 
            onClick={() => handleSend()}
            disabled={loading || (!input.trim() && !loading)}
            className="bg-indigo-600 text-white p-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md"
          >
            <Send size={20} />
          </button>
        </div>
        <p className="text-[10px] text-slate-400 mt-2 text-center uppercase tracking-widest font-bold">
          Powered by Gemini AI • Especialista em PLA & FDM
        </p>
      </div>
    </div>
  );
};

export default AIConsultant;
