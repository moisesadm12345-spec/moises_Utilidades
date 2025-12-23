
import React, { useState } from 'react';
import { Sparkles, ShoppingCart, Heart, Share2, Info, CheckCircle2, Star, CreditCard, Wallet, Banknote, X } from 'lucide-react';

const PROMOTIONS = [
  {
    id: 'promo-diorama-printer',
    title: "Diorama: Oficina de Impressão 3D",
    description: "Uma miniatura ultra-detalhada que celebra a nossa paixão. Este diorama contém uma impressora 3D em escala, carretéis de filamento e ferramentas, tudo impresso em PLA de alta resolução.",
    image: "https://images.unsplash.com/photo-1631515437889-4e007823521d?auto=format&fit=crop&q=80&w=800",
    price: 150.00,
    priceLabel: "R$ 150,00",
    tag: "Novidade Exclusiva"
  },
  {
    id: 'promo-dragon',
    title: "Dragão de Cristal Articulado",
    description: "Uma obra-prima da engenharia 3D. Este dragão é totalmente articulado, impresso em uma única peça, sem montagens. Perfeito para decoração de setup.",
    image: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=800",
    price: 120.00,
    priceLabel: "R$ 120,00",
    tag: "Mais Vendido"
  },
  {
    id: 'promo-vase',
    title: "Vaso Geométrico 'Voronoi Edition'",
    description: "Design algorítmico exclusivo. Este vaso utiliza padrões complexos que só podem ser alcançados através da impressão 3D.",
    image: "https://images.unsplash.com/photo-1581783898377-1c85bf937427?auto=format&fit=crop&q=80&w=800",
    price: 95.00,
    priceLabel: "R$ 95,00",
    tag: "Design"
  },
  {
    id: 'promo-helmet',
    title: "Capacete Samurai Cyberpunk",
    description: "Réplica em tamanho real com detalhes incríveis. Ideal para decoração de parede ou entusiastas de cosplay.",
    image: "https://images.unsplash.com/photo-1542332213-31f87348057f?auto=format&fit=crop&q=80&w=800",
    price: 450.00,
    priceLabel: "Consulte Cores Chrome",
    tag: "Premium"
  }
];

interface PromotionFeedProps {
  onOrderRequest: (projectName: string, price: number, paymentMethod: string) => void;
}

const PromotionFeed: React.FC<PromotionFeedProps> = ({ onOrderRequest }) => {
  const [requestedId, setRequestedId] = useState<string | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState<typeof PROMOTIONS[0] | null>(null);

  const handleSelectPayment = (method: string) => {
    if (showPaymentModal) {
      onOrderRequest(showPaymentModal.title, showPaymentModal.price, method);
      setRequestedId(showPaymentModal.id);
      setShowPaymentModal(null);
      setTimeout(() => setRequestedId(null), 4000);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-12 pb-20">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm font-bold animate-pulse">
          <Star size={16} fill="currentColor" />
          Moises Utilidades Premium
        </div>
        <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">Excelência em cada <span className="text-indigo-600 underline decoration-indigo-200 underline-offset-8">Camada</span></h2>
        <p className="text-slate-500 text-lg">Descubra nossa coleção exclusiva impressa em PLA premium.</p>
      </div>

      <div className="space-y-12">
        {PROMOTIONS.map((promo) => (
          <div key={promo.id} className="bg-white rounded-[2.5rem] shadow-2xl shadow-indigo-100/50 overflow-hidden border border-slate-100 group transition-all hover:translate-y-[-4px]">
            <div className="relative h-80 overflow-hidden">
              <img 
                src={promo.image} 
                alt={promo.title} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute top-6 left-6 bg-indigo-600 px-4 py-1.5 rounded-full text-xs font-black text-white uppercase tracking-widest shadow-lg">
                {promo.tag}
              </div>
            </div>
            
            <div className="p-10">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-3xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{promo.title}</h3>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-emerald-600 font-black text-xl">{promo.priceLabel}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="p-3 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all">
                    <Heart size={24} />
                  </button>
                  <button className="p-3 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-2xl transition-all">
                    <Share2 size={24} />
                  </button>
                </div>
              </div>
              
              <p className="text-slate-600 leading-relaxed text-lg mb-10">{promo.description}</p>
              
              <div className="flex gap-4">
                <button 
                  onClick={() => setShowPaymentModal(promo)}
                  disabled={requestedId === promo.id}
                  className={`flex-1 font-black py-5 rounded-[1.5rem] shadow-2xl transition-all flex items-center justify-center gap-3 text-lg ${
                    requestedId === promo.id 
                    ? 'bg-emerald-500 text-white cursor-default' 
                    : 'bg-slate-900 text-white hover:bg-indigo-600 shadow-indigo-200'
                  }`}
                >
                  {requestedId === promo.id ? (
                    <>
                      <CheckCircle2 size={24} />
                      Pedido em Análise!
                    </>
                  ) : (
                    <>
                      <ShoppingCart size={24} />
                      Solicitar Compra
                    </>
                  )}
                </button>
              </div>
              
              {requestedId === promo.id && (
                <div className="mt-6 p-4 bg-emerald-50 rounded-2xl border border-emerald-100 animate-in slide-in-from-top-2">
                  <p className="text-center text-sm text-emerald-700 font-bold uppercase tracking-widest">
                    Solicitação Enviada! Aguarde nosso contato para finalizar o pagamento.
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Modal de Pagamento */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-md flex items-center justify-center z-[100] p-4">
          <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-300">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div>
                <h3 className="text-xl font-black text-slate-900 uppercase">Pagamento</h3>
                <p className="text-sm text-slate-500 font-medium">Escolha como deseja pagar</p>
              </div>
              <button onClick={() => setShowPaymentModal(null)} className="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-400">
                <X size={24} />
              </button>
            </div>
            
            <div className="p-8 space-y-4">
              <PaymentOption 
                icon={<Wallet className="text-emerald-500" />} 
                label="Pix" 
                onClick={() => handleSelectPayment('Pix')}
              />
              <PaymentOption 
                icon={<CreditCard className="text-indigo-500" />} 
                label="Cartão de Crédito" 
                onClick={() => handleSelectPayment('Cartão de Crédito')}
              />
              <PaymentOption 
                icon={<Banknote className="text-amber-500" />} 
                label="Boleto Bancário" 
                onClick={() => handleSelectPayment('Boleto')}
              />
              <PaymentOption 
                icon={<Info className="text-slate-500" />} 
                label="A combinar com o Vendedor" 
                onClick={() => handleSelectPayment('A Combinar')}
              />
            </div>
            
            <div className="p-8 bg-indigo-600 text-white flex items-center justify-between">
              <div className="text-xs uppercase font-black tracking-widest opacity-80">Total do Pedido</div>
              <div className="text-2xl font-black">R$ {showPaymentModal.price.toFixed(2)}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const PaymentOption: React.FC<{ icon: React.ReactNode, label: string, onClick: () => void }> = ({ icon, label, onClick }) => (
  <button 
    onClick={onClick}
    className="w-full flex items-center gap-4 p-5 rounded-2xl border-2 border-slate-100 hover:border-indigo-600 hover:bg-indigo-50 transition-all group"
  >
    <div className="p-3 bg-white rounded-xl shadow-sm border border-slate-100 group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <span className="font-bold text-slate-700 group-hover:text-indigo-900">{label}</span>
  </button>
);

export default PromotionFeed;
