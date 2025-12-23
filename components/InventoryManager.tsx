
import React, { useState } from 'react';
import { Filament } from '../types';
import { Plus, Trash2, Droplets, Palette, Search } from 'lucide-react';

interface InventoryManagerProps {
  filaments: Filament[];
  setFilaments: React.Dispatch<React.SetStateAction<Filament[]>>;
}

// Mapeador de cores em português para Hexadecimal para manter a interface bonita
const getColorHex = (name: string): string => {
  const colors: Record<string, string> = {
    'azul': '#3b82f6',
    'vermelho': '#ef4444',
    'verde': '#22c55e',
    'amarelo': '#eab308',
    'preto': '#1e293b',
    'branco': '#f8fafc',
    'cinza': '#94a3b8',
    'dourado': '#fbbf24',
    'ouro': '#fbbf24',
    'prata': '#cbd5e1',
    'cobre': '#b45309',
    'rosa': '#ec4899',
    'roxo': '#a855f7',
    'laranja': '#f97316',
    'marrom': '#78350f',
    'vinho': '#991b1b',
    'ciano': '#06b6d4',
    'lima': '#84cc16',
    'seda': '#e2e8f0',
    'transparente': '#e2e8f1',
    'cristal': '#e2e8f1',
  };

  const search = name.toLowerCase().trim();
  // Busca por palavra-chave contida no nome (ex: "Azul Silk" vira azul)
  for (const [key, value] of Object.entries(colors)) {
    if (search.includes(key)) return value;
  }
  
  return '#6366f1'; // Cor padrão (Indigo) se não encontrar
};

const InventoryManager: React.FC<InventoryManagerProps> = ({ filaments, setFilaments }) => {
  const [showModal, setShowModal] = useState(false);
  const [colorInput, setColorInput] = useState('Azul');
  const [newFilament, setNewFilament] = useState<Partial<Filament>>({ 
    type: 'PLA',
    colorHex: '#3b82f6'
  });

  const handleAdd = () => {
    if (!newFilament.brand || !newFilament.color || !newFilament.weightGrams) {
      alert('Por favor, preencha Marca, Nome da Cor e Peso.');
      return;
    }

    const filament: Filament = {
      id: Math.random().toString(36).substr(2, 9),
      brand: newFilament.brand || '',
      type: 'PLA', // Forçado como PLA
      color: newFilament.color || '',
      colorHex: getColorHex(colorInput),
      weightGrams: Number(newFilament.weightGrams) || 1000,
      remainingGrams: Number(newFilament.remainingGrams) || Number(newFilament.weightGrams) || 1000,
      pricePerSpool: Number(newFilament.pricePerSpool) || 0,
    };

    setFilaments([...filaments, filament]);
    setShowModal(false);
    setNewFilament({ type: 'PLA' });
    setColorInput('Azul');
  };

  const removeFilament = (id: string) => {
    if (confirm('Deseja realmente remover este filamento do estoque?')) {
      setFilaments(filaments.filter(f => f.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-xl font-bold text-slate-800">Estoque de PLA</h3>
          <p className="text-slate-500">Monitore o consumo e controle seus carretéis de PLA.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-all shadow-md"
        >
          <Plus size={20} />
          Cadastrar PLA
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filaments.map(filament => {
          const percentage = (filament.remainingGrams / filament.weightGrams) * 100;
          const isCritical = percentage < 20;

          return (
            <div key={filament.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden group">
              <div className="h-2 w-full" style={{ backgroundColor: filament.colorHex }}></div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex gap-3">
                    <div 
                      className="w-10 h-10 rounded-lg shadow-inner border border-slate-100 flex-shrink-0" 
                      style={{ backgroundColor: filament.colorHex }}
                    ></div>
                    <div>
                      <h4 className="font-bold text-lg text-slate-800 leading-tight">{filament.brand}</h4>
                      <p className="text-slate-500 text-sm font-medium uppercase tracking-tight">
                        {filament.type} • <span className="text-indigo-600">{filament.color}</span>
                      </p>
                    </div>
                  </div>
                  <button 
                    onClick={() => removeFilament(filament.id)}
                    className="p-2 text-slate-300 hover:text-red-500 transition-colors"
                    title="Remover Material"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span className={isCritical ? 'text-red-600' : 'text-slate-600 uppercase'}>Nível Restante</span>
                      <span className={isCritical ? 'text-red-600' : 'text-slate-900'}>{percentage.toFixed(0)}%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full transition-all duration-500 ${isCritical ? 'bg-red-500' : 'bg-indigo-500'}`}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                    <p className="text-right text-[10px] text-slate-400 mt-1">{filament.remainingGrams}g restando de {filament.weightGrams}g</p>
                  </div>

                  <div className="flex items-center justify-between text-sm py-2 border-t border-slate-50">
                    <span className="text-slate-500">Custo do Carretel</span>
                    <span className="font-bold text-slate-900">R$ {filament.pricePerSpool.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {filaments.length === 0 && (
          <div className="col-span-full py-20 bg-slate-100 rounded-2xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400">
            <Droplets size={48} className="mb-4 opacity-20" />
            <p className="text-lg font-bold">Estoque vazio</p>
            <p className="text-sm">Clique em "Cadastrar PLA" para começar.</p>
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b border-slate-100 bg-indigo-50">
              <h3 className="text-xl font-bold text-indigo-900">Cadastrar Novo PLA</h3>
            </div>
            <div className="p-6 space-y-4">
              <label className="block">
                <span className="text-sm font-semibold text-slate-700">Marca / Fabricante</span>
                <input 
                  type="text" 
                  className="mt-1 block w-full rounded-lg border border-slate-300 px-4 py-2"
                  placeholder="Ex: 3D Prime, GTMax, Creality"
                  onChange={(e) => setNewFilament({...newFilament, brand: e.target.value})}
                />
              </label>
              
              <div className="grid grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-sm font-semibold text-slate-700">Tipo de Plástico</span>
                  <input 
                    type="text" 
                    className="mt-1 block w-full rounded-lg border border-slate-200 bg-slate-100 px-4 py-2 text-slate-500 cursor-not-allowed"
                    value="PLA"
                    readOnly
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-semibold text-slate-700">Cor para o Ícone</span>
                  <div className="mt-1 flex gap-2">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                      <input 
                        type="text" 
                        className="w-full pl-8 pr-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 capitalize"
                        placeholder="Ex: Dourado, Azul, Verde"
                        value={colorInput}
                        onChange={(e) => setColorInput(e.target.value)}
                      />
                    </div>
                    <div 
                      className="w-10 h-10 rounded-lg border border-slate-200 shadow-sm shrink-0 transition-colors duration-300"
                      style={{ backgroundColor: getColorHex(colorInput) }}
                      title="Preview da cor"
                    ></div>
                  </div>
                </label>
              </div>

              <label className="block">
                <span className="text-sm font-semibold text-slate-700 flex items-center gap-1">
                  <Palette size={14} /> Nome da Cor / Descrição
                </span>
                <input 
                  type="text" 
                  className="mt-1 block w-full rounded-lg border border-slate-300 px-4 py-2"
                  placeholder="Ex: Azul Silk Premium, Verde Militar"
                  onChange={(e) => setNewFilament({...newFilament, color: e.target.value})}
                />
              </label>

              <div className="grid grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-sm font-semibold text-slate-700">Peso Total (g)</span>
                  <input 
                    type="number" 
                    className="mt-1 block w-full rounded-lg border border-slate-300 px-4 py-2"
                    defaultValue="1000"
                    onChange={(e) => setNewFilament({...newFilament, weightGrams: Number(e.target.value)})}
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-semibold text-slate-700">Preço Pago (R$)</span>
                  <input 
                    type="number" 
                    className="mt-1 block w-full rounded-lg border border-slate-300 px-4 py-2"
                    placeholder="0,00"
                    onChange={(e) => setNewFilament({...newFilament, pricePerSpool: Number(e.target.value)})}
                  />
                </label>
              </div>
            </div>
            <div className="p-6 border-t border-slate-100 bg-slate-50 flex justify-end gap-3 rounded-b-2xl">
              <button 
                onClick={() => setShowModal(false)}
                className="px-4 py-2 text-slate-600 hover:bg-slate-200 rounded-lg transition-colors"
              >
                Cancelar
              </button>
              <button 
                onClick={handleAdd}
                className="px-6 py-2 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition-all shadow-lg"
              >
                Adicionar PLA
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InventoryManager;
