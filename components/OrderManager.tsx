
import React, { useState } from 'react';
import { Order, OrderStatus, Filament } from '../types';
import { Plus, Search, Trash2, CheckCircle, Play, ThumbsUp, XCircle, Clock, CreditCard } from 'lucide-react';

interface OrderManagerProps {
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
  filaments: Filament[];
}

const OrderManager: React.FC<OrderManagerProps> = ({ orders, setOrders, filaments }) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [filter, setFilter] = useState<string>('');
  
  const [newOrder, setNewOrder] = useState<Partial<Order>>({
    status: OrderStatus.PENDING,
    createdAt: new Date().toISOString()
  });

  const handleAddOrder = () => {
    if (!newOrder.customerName || !newOrder.projectName || !newOrder.price) {
      alert('Por favor, preencha o Cliente, o Projeto e o Valor.');
      return;
    }
    
    const order: Order = {
      id: Math.random().toString(36).substr(2, 9),
      customerName: newOrder.customerName || '',
      projectName: newOrder.projectName || '',
      status: newOrder.status || OrderStatus.PENDING,
      filamentId: newOrder.filamentId || '',
      estimatedGrams: Number(newOrder.estimatedGrams) || 0,
      estimatedHours: Number(newOrder.estimatedHours) || 0,
      price: Number(newOrder.price) || 0,
      paymentMethod: 'Manual/Balcão',
      deadline: newOrder.deadline || new Date().toISOString(),
      createdAt: new Date().toISOString()
    };

    setOrders([order, ...orders]);
    setShowAddModal(false);
    setNewOrder({ status: OrderStatus.PENDING });
  };

  const updateStatus = (id: string, newStatus: OrderStatus) => {
    setOrders(orders.map(o => o.id === id ? { ...o, status: newStatus } : o));
  };

  const deleteOrder = (id: string) => {
    if (confirm('Deseja realmente remover este registro?')) {
      setOrders(orders.filter(o => o.id !== id));
    }
  };

  const filteredOrders = orders.filter(o => 
    o.projectName.toLowerCase().includes(filter.toLowerCase()) || 
    o.customerName.toLowerCase().includes(filter.toLowerCase())
  );

  const requestsCount = orders.filter(o => o.status === OrderStatus.REQUESTED).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Buscar por projeto ou cliente..."
            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-all shadow-md"
        >
          <Plus size={20} />
          Novo Pedido Manual
        </button>
      </div>

      {requestsCount > 0 && (
        <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-amber-500 p-2 rounded-lg text-white">
              <Clock size={20} />
            </div>
            <div>
              <p className="font-bold text-amber-900">Existem {requestsCount} solicitações aguardando análise.</p>
              <p className="text-sm text-amber-700">Revise os detalhes e métodos de pagamento abaixo.</p>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                <th className="px-6 py-4 font-semibold">Projeto / Cliente</th>
                <th className="px-6 py-4 font-semibold">Status / Pagamento</th>
                <th className="px-6 py-4 font-semibold">Valor</th>
                <th className="px-6 py-4 font-semibold text-right">Ações de Gestão</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredOrders.map(order => {
                const isRequested = order.status === OrderStatus.REQUESTED;
                return (
                  <tr key={order.id} className={`hover:bg-slate-50 transition-colors ${isRequested ? 'bg-amber-50/30' : ''}`}>
                    <td className="px-6 py-4">
                      <p className="font-bold text-slate-900">{order.projectName}</p>
                      <p className="text-sm text-slate-500">{order.customerName}</p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold w-fit ${
                          order.status === OrderStatus.REQUESTED ? 'bg-amber-100 text-amber-700' :
                          order.status === OrderStatus.COMPLETED ? 'bg-green-100 text-green-700' :
                          'bg-slate-100 text-slate-700'
                        }`}>
                          {order.status}
                        </span>
                        <span className="text-[10px] text-slate-400 font-bold flex items-center gap-1">
                          <CreditCard size={10} /> {order.paymentMethod || 'Não definido'}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-bold text-slate-900">
                      R$ {order.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {isRequested ? (
                          <>
                            <button 
                              title="Aceitar Solicitação"
                              onClick={() => updateStatus(order.id, OrderStatus.PENDING)}
                              className="flex items-center gap-1 px-3 py-1 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors text-xs font-bold"
                            >
                              <ThumbsUp size={14} /> Aceitar
                            </button>
                            <button 
                              title="Recusar Solicitação"
                              onClick={() => deleteOrder(order.id)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            >
                              <XCircle size={18} />
                            </button>
                          </>
                        ) : (
                          <>
                            {order.status === OrderStatus.PENDING && (
                              <button 
                                title="Iniciar Impressão"
                                onClick={() => updateStatus(order.id, OrderStatus.PRINTING)}
                                className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                              >
                                <Play size={18} fill="currentColor" />
                              </button>
                            )}
                            {order.status === OrderStatus.PRINTING && (
                              <button 
                                title="Marcar como Concluído"
                                onClick={() => updateStatus(order.id, OrderStatus.COMPLETED)}
                                className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                              >
                                <CheckCircle size={18} />
                              </button>
                            )}
                            <button 
                              onClick={() => deleteOrder(order.id)}
                              title="Excluir"
                              className="p-2 text-slate-300 hover:text-red-600 rounded-lg transition-colors"
                            >
                              <Trash2 size={18} />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-indigo-50">
              <h3 className="text-xl font-bold text-indigo-900">Novo Pedido Manual</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">
                <Plus size={24} className="rotate-45" />
              </button>
            </div>
            <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <label className="block">
                  <span className="text-sm font-semibold text-slate-700">Projeto</span>
                  <input type="text" className="mt-1 block w-full rounded-lg border border-slate-300 px-4 py-2" onChange={(e) => setNewOrder({...newOrder, projectName: e.target.value})} />
                </label>
                <label className="block">
                  <span className="text-sm font-semibold text-slate-700">Cliente</span>
                  <input type="text" className="mt-1 block w-full rounded-lg border border-slate-300 px-4 py-2" onChange={(e) => setNewOrder({...newOrder, customerName: e.target.value})} />
                </label>
              </div>
              <div className="space-y-4">
                <label className="block">
                  <span className="text-sm font-semibold text-slate-700">Valor (R$)</span>
                  <input type="number" className="mt-1 block w-full rounded-lg border border-slate-300 px-4 py-2" onChange={(e) => setNewOrder({...newOrder, price: Number(e.target.value)})} />
                </label>
              </div>
            </div>
            <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
              <button onClick={() => setShowAddModal(false)} className="px-6 py-2 text-slate-600">Cancelar</button>
              <button onClick={handleAddOrder} className="px-8 py-2 bg-indigo-600 text-white font-bold rounded-lg shadow-lg">Salvar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderManager;
