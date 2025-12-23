
import React, { useState } from 'react';
import { Order, Filament } from '../types';
import { Sparkles, Megaphone, Copy, Check, Loader2, Share2, Eye, ShoppingBag, ExternalLink } from 'lucide-react';
import { generateProductAd } from '../services/geminiService';

interface MarketingManagerProps {
  orders: Order[];
  filaments: Filament[];
}

const MarketingManager: React.FC<MarketingManagerProps> = ({ orders, filaments }) => {
  const [selectedOrderId, setSelectedOrderId] = useState('');
  const [adContent, setAdContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const selectedOrder = orders.find(o => o.id === selectedOrderId);
  const selectedFilament = filaments.find(f => f.id === selectedOrder?.filamentId);

  const handleGenerateAd = async () => {
    if (!selectedOrder) return;

    setLoading(true);
    setAdContent('');

    try {
      const result = await generateProductAd(
        selectedOrder.projectName,
        selectedFilament ? `PLA ${selectedFilament.color}` : 'PLA Premium',
        selectedOrder.price
      );
      setAdContent(result || '');
    } catch (error) {
      console.error(error);
      setAdContent('Erro ao gerar anúncio. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(adContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="bg-gradient-to-r from-indigo-700 to-indigo-900 rounded-[2rem] p-8 text-white shadow-2xl relative overflow-hidden">
        <div className="relative z-10">
          <h3 className="text-3xl font-black flex items-center gap-3 italic">
            <Sparkles className="text-yellow-400" />
            Social Media IA
          </h3>
          <p className="mt-2 text-indigo-100 max-w-lg font-medium">
            Transforme seus projetos em vendas reais. Nossa IA cria o texto perfeito enquanto você visualiza a prévia do produto.
          </p>
        </div>
        <Megaphone size={200} className="absolute -right-20 -bottom-20 text-white/5 rotate-12" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Coluna de Seleção */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h4 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Share2 size={18} className="text-indigo-600" />
              Configurar Campanha
            </h4>
            <div className="space-y-4">
              <label className="block">
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Projeto Finalizado</span>
                <select 
                  className="mt-2 block w-full rounded-xl border border-slate-200 px-4 py-3 bg-slate-50 focus:ring-2 focus:ring-indigo-500 transition-all font-bold text-slate-700"
                  value={selectedOrderId}
                  onChange={(e) => {
                    setSelectedOrderId(e.target.value);
                    setAdContent('');
                  }}
                >
                  <option value="">Selecione um pedido...</option>
                  {orders.map(o => (
                    <option key={o.id} value={o.id}>{o.projectName} ({o.customerName})</option>
                  ))}
                </select>
              </label>

              {selectedOrder && (
                <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-100 space-y-3 animate-in fade-in slide-in-from-top-2">
                  <div className="flex items-center gap-2 text-indigo-900 font-bold text-sm">
                    <Eye size={16} /> Prévia dos Dados:
                  </div>
                  <div className="text-xs space-y-1.5 text-indigo-700 font-medium">
                    <p className="flex justify-between"><span>Produto:</span> <span className="font-bold">{selectedOrder.projectName}</span></p>
                    <p className="flex justify-between"><span>Material:</span> <span className="font-bold">{selectedFilament?.color || 'PLA Premium'}</span></p>
                    <p className="flex justify-between"><span>Valor Base:</span> <span className="font-bold text-emerald-600">R$ {selectedOrder.price.toFixed(2)}</span></p>
                  </div>
                </div>
              )}
              
              <button 
                onClick={handleGenerateAd}
                disabled={!selectedOrderId || loading}
                className="w-full bg-slate-900 text-white font-black py-4 rounded-xl hover:bg-indigo-600 disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-xl shadow-indigo-200 flex items-center justify-center gap-2 mt-4"
              >
                {loading ? <Loader2 className="animate-spin" /> : <Sparkles size={18} />}
                {loading ? 'Redigindo Copy...' : 'Gerar Criativos IA'}
              </button>
            </div>
          </div>
        </div>

        {/* Coluna de Preview e Resultado */}
        <div className="lg:col-span-8 space-y-8">
          {adContent ? (
            <div className="grid grid-cols-1 gap-8 animate-in fade-in slide-in-from-right-4 duration-500">
              {/* Card de Preview Visual (Simulação de Post) */}
              <div className="bg-white rounded-[2rem] shadow-2xl overflow-hidden border border-slate-100 flex flex-col md:flex-row">
                <div className="md:w-1/2 bg-slate-100 relative">
                  <div className="absolute inset-0 flex items-center justify-center text-slate-300">
                     <ShoppingBag size={80} strokeWidth={1} />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 p-6 text-white">
                    <h5 className="text-2xl font-black leading-tight uppercase tracking-tighter">{selectedOrder?.projectName}</h5>
                    <p className="text-indigo-300 font-bold">Moises Utilidades 3D</p>
                  </div>
                </div>
                <div className="md:w-1/2 p-8 flex flex-col">
                  <div className="flex justify-between items-center mb-6">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-400"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
                    </div>
                    <button 
                      onClick={copyToClipboard}
                      className="text-xs font-black uppercase tracking-widest text-indigo-600 hover:text-indigo-800 transition-colors"
                    >
                      {copied ? 'Copiado!' : 'Copiar Texto'}
                    </button>
                  </div>
                  <div className="flex-1 overflow-y-auto max-h-[300px] pr-2 scrollbar-thin">
                    <pre className="whitespace-pre-wrap font-sans text-sm text-slate-600 leading-relaxed italic">
                      {adContent}
                    </pre>
                  </div>
                  <div className="mt-6 pt-6 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xl font-black text-slate-900">R$ {selectedOrder?.price.toFixed(2)}</span>
                    <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                      Ver no Site <ExternalLink size={14} />
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-amber-50 rounded-2xl p-6 border border-amber-200 flex gap-4">
                <div className="bg-amber-100 p-3 rounded-xl h-fit">
                  <Megaphone className="text-amber-600" size={24} />
                </div>
                <div>
                  <h6 className="font-black text-amber-900 uppercase text-xs tracking-widest mb-1">Dica do Especialista</h6>
                  <p className="text-amber-800 text-sm font-medium">Use fotos do produto sendo impresso (timelapse) junto com esta legenda para aumentar o engajamento em 3x.</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[500px] flex flex-col items-center justify-center border-4 border-dashed border-slate-100 rounded-[3rem] bg-white p-12 text-center group transition-all hover:border-indigo-100">
              <div className="bg-slate-50 p-8 rounded-full shadow-inner mb-6 transition-transform group-hover:scale-110">
                <Megaphone size={60} className="text-slate-200" />
              </div>
              <h4 className="text-2xl font-black text-slate-300 uppercase tracking-tighter">Aguardando Projeto</h4>
              <p className="text-slate-400 max-w-sm mt-3 font-medium">
                Selecione um dos pedidos de Moises Utilidades ao lado para gerar criativos de alto impacto visual.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MarketingManager;
