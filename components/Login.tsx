
import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { Layers, ShieldCheck, User as UserIcon, Mail, Lock, ArrowRight, Loader2, ChevronLeft } from 'lucide-react';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [isCompany, setIsCompany] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    login: '',
    password: '',
    name: '',
    email: ''
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      if (isCompany) {
        if (formData.login.toLowerCase().trim() === 'moisesimp' && formData.password === '1511') {
          onLogin({
            name: 'Moises Admin',
            email: 'contato@moisesutilidades.com',
            role: UserRole.ADMIN
          });
        } else {
          alert('Acesso Administrativo Negado: Credenciais incorretas.');
        }
      } else {
        const name = formData.name.trim();
        const email = formData.email.toLowerCase().trim();

        if (name.length >= 3 && email.includes('@')) {
          onLogin({
            name: name,
            email: email,
            role: UserRole.CLIENT
          });
        } else {
          alert('Por favor, insira seu nome completo e um e-mail válido.');
        }
      }
      setLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600 rounded-full blur-[120px] animate-pulse shadow-indigo-500/50"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center p-3 bg-indigo-600 rounded-2xl shadow-xl shadow-indigo-500/30 mb-4 scale-110">
            <Layers size={40} className="text-white" />
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight">Moises <span className="text-indigo-400">Utilidades</span></h1>
          <p className="text-slate-400 mt-2 font-medium">Plataforma de Impressão 3D Premium</p>
        </div>

        <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-200">
          <div className="flex border-b border-slate-100 bg-slate-50/50">
            <button 
              type="button"
              onClick={() => setIsCompany(false)}
              className={`flex-1 py-5 text-sm font-black transition-all flex items-center justify-center gap-2 ${!isCompany ? 'text-indigo-600 border-b-4 border-indigo-600 bg-white' : 'text-slate-400 hover:text-slate-600'}`}
            >
              <UserIcon size={18} />
              Área do Cliente
            </button>
            <button 
              type="button"
              onClick={() => setIsCompany(true)}
              className={`flex-1 py-5 text-sm font-black transition-all flex items-center justify-center gap-2 ${isCompany ? 'text-indigo-600 border-b-4 border-indigo-600 bg-white' : 'text-slate-400 hover:text-slate-600'}`}
            >
              <ShieldCheck size={18} />
              Administração
            </button>
          </div>

          <form onSubmit={handleLogin} className="p-8 space-y-6">
            {isCompany && (
              <button 
                type="button"
                onClick={() => setIsCompany(false)}
                className="flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors mb-2"
              >
                <ChevronLeft size={14} /> Voltar para Área do Cliente
              </button>
            )}

            {!isCompany ? (
              <>
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-[0.15em] ml-1">Como devemos te chamar?</label>
                  <div className="relative group">
                    <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={18} />
                    <input 
                      type="text" 
                      required
                      autoComplete="name"
                      placeholder="Seu nome completo"
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none transition-all font-medium text-slate-700"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-[0.15em] ml-1">Seu melhor E-mail</label>
                  <div className="relative group">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={18} />
                    <input 
                      type="email" 
                      required
                      autoComplete="email"
                      placeholder="exemplo@email.com"
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none transition-all font-medium text-slate-700"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-[0.15em] ml-1">Usuário Master</label>
                  <div className="relative group">
                    <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={18} />
                    <input 
                      type="text" 
                      required
                      placeholder="Identificação Administrativa"
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none transition-all font-medium text-slate-700"
                      value={formData.login}
                      onChange={(e) => setFormData({...formData, login: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-[0.15em] ml-1">Chave de Acesso</label>
                  <div className="relative group">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={18} />
                    <input 
                      type="password" 
                      required
                      placeholder="••••••••"
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none transition-all font-medium text-slate-700"
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                    />
                  </div>
                </div>
              </>
            )}

            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 text-white font-black py-5 rounded-2xl hover:bg-indigo-700 active:scale-[0.98] shadow-xl shadow-indigo-600/25 transition-all flex items-center justify-center gap-3 group mt-4 relative overflow-hidden"
            >
              {loading ? (
                <Loader2 className="animate-spin" size={24} />
              ) : (
                <>
                  <span className="relative z-10">Entrar na Moises Utilidades</span>
                  <ArrowRight size={22} className="relative z-10 group-hover:translate-x-2 transition-transform" />
                </>
              )}
            </button>
          </form>
        </div>
        
        <div className="mt-8 flex flex-col items-center gap-2">
          {!isCompany && (
            <button 
              onClick={() => setIsCompany(true)}
              className="text-[10px] text-slate-500 hover:text-indigo-400 font-bold uppercase tracking-widest transition-colors mb-2"
            >
              Sou Administrador
            </button>
          )}
          <p className="text-center text-[11px] text-slate-500 uppercase tracking-[0.3em] font-black">
            Qualidade • Precisão • Excelência
          </p>
          <p className="text-slate-600 text-[10px] font-bold">Moises Utilidades 3D &copy; 2024</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
