
import React from 'react';
import { Order, Filament, OrderStatus } from '../types';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell
} from 'recharts';
import { TrendingUp, Clock, CheckCircle2, Package } from 'lucide-react';

interface DashboardProps {
  orders: Order[];
  filaments: Filament[];
}

const Dashboard: React.FC<DashboardProps> = ({ orders, filaments }) => {
  const pendingCount = orders.filter(o => o.status === OrderStatus.PENDING).length;
  const printingCount = orders.filter(o => o.status === OrderStatus.PRINTING).length;
  const completedCount = orders.filter(o => o.status === OrderStatus.COMPLETED).length;
  
  const totalRevenue = orders.reduce((acc, curr) => acc + curr.price, 0);
  const totalWeightUsed = orders.reduce((acc, curr) => acc + curr.estimatedGrams, 0);

  const statusData = [
    { name: 'Pendente', value: pendingCount, color: '#fbbf24' },
    { name: 'Imprimindo', value: printingCount, color: '#6366f1' },
    { name: 'Concluído', value: completedCount, color: '#22c55e' },
  ];

  const recentOrders = [...orders].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Faturamento Total" 
          value={`R$ ${totalRevenue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`} 
          icon={<TrendingUp className="text-green-600" />} 
          color="bg-green-100" 
        />
        <StatCard 
          title="Fila de Espera" 
          value={pendingCount.toString()} 
          icon={<Clock className="text-amber-600" />} 
          color="bg-amber-100" 
        />
        <StatCard 
          title="Impressões Ativas" 
          value={printingCount.toString()} 
          icon={<Package className="text-indigo-600" />} 
          color="bg-indigo-100" 
        />
        <StatCard 
          title="Total Consumido" 
          value={`${(totalWeightUsed / 1000).toFixed(2)} kg`} 
          icon={<CheckCircle2 className="text-blue-600" />} 
          color="bg-blue-100" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-semibold mb-6">Status dos Pedidos</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statusData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-semibold mb-6">Filamentos Acabando (Crítico)</h3>
          <div className="space-y-4">
            {filaments.length === 0 ? (
              <p className="text-slate-400 italic">Nenhum filamento cadastrado.</p>
            ) : (
              filaments
                .filter(f => (f.remainingGrams / f.weightGrams) < 0.2)
                .map(f => (
                  <div key={f.id} className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-100">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded-full border border-slate-300 shadow-sm" style={{ backgroundColor: f.colorHex }}></div>
                      <div>
                        <p className="font-medium text-slate-800 leading-tight">{f.brand} - {f.type}</p>
                        <p className="text-xs text-indigo-600 font-semibold">{f.color}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-red-600">{f.remainingGrams}g restando</p>
                      <p className="text-xs text-red-500 font-bold uppercase tracking-tighter">Crítico</p>
                    </div>
                  </div>
                ))
            )}
            {filaments.length > 0 && filaments.filter(f => (f.remainingGrams / f.weightGrams) < 0.2).length === 0 && (
              <div className="flex items-center gap-2 text-green-600 bg-green-50 p-4 rounded-lg">
                <CheckCircle2 size={18} />
                <span>Todo o material está com níveis adequados.</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-200">
          <h3 className="text-lg font-semibold">Pedidos Recentes</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                <th className="px-6 py-4 font-semibold">Projeto</th>
                <th className="px-6 py-4 font-semibold">Cliente</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">Prazo de Entrega</th>
                <th className="px-6 py-4 font-semibold text-right">Valor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recentOrders.map(order => (
                <tr key={order.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-900">{order.projectName}</td>
                  <td className="px-6 py-4 text-slate-600">{order.customerName}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      order.status === OrderStatus.COMPLETED ? 'bg-green-100 text-green-700' :
                      order.status === OrderStatus.PRINTING ? 'bg-indigo-100 text-indigo-700' :
                      order.status === OrderStatus.PENDING ? 'bg-amber-100 text-amber-700' :
                      'bg-slate-100 text-slate-700'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-500 text-sm">
                    {new Date(order.deadline).toLocaleDateString('pt-BR')}
                  </td>
                  <td className="px-6 py-4 text-right font-bold text-slate-900">
                    R$ {order.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ title: string, value: string, icon: React.ReactNode, color: string }> = ({ title, value, icon, color }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex items-center justify-between">
    <div>
      <p className="text-sm font-medium text-slate-500">{title}</p>
      <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
    </div>
    <div className={`p-3 rounded-lg ${color}`}>
      {icon}
    </div>
  </div>
);

export default Dashboard;
