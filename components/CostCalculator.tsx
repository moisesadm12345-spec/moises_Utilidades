
import React, { useState, useEffect } from 'react';
import { PrintSettings, Filament } from '../types';
import { Info, Calculator, Settings as SettingsIcon } from 'lucide-react';

interface CostCalculatorProps {
  settings: PrintSettings;
  filaments: Filament[];
  setSettings: React.Dispatch<React.SetStateAction<PrintSettings>>;
}

const CostCalculator: React.FC<CostCalculatorProps> = ({ settings, filaments, setSettings }) => {
  const [calcData, setCalcData] = useState({
    weight: 0,
    time: 0,
    filamentId: ''
  });

  const [result, setResult] = useState<{
    materialCost: number;
    energyCost: number;
    laborCost: number;
    totalCost: number;
    suggestedPrice: number;
  } | null>(null);

  const calculate = () => {
    const filament = filaments.find(f => f.id === calcData.filamentId);
    if (!filament) return;

    const materialCost = (calcData.weight / filament.weightGrams) * filament.pricePerSpool;
    const energyCost = (settings.printerWattage / 1000) * calcData.time * settings.electricityPriceKwh;
    const laborCost = calcData.time * settings.hourlyRate;
    
    const totalCost = materialCost + energyCost + laborCost;
    const suggestedPrice = totalCost * (1 + settings.profitMargin / 100);

    setResult({
      materialCost,
      energyCost,
      laborCost,
      totalCost,
      suggestedPrice
    });
  };

  useEffect(() => {
    if (calcData.weight > 0 && calcData.time > 0 && calcData.filamentId) {
      calculate();
    } else {
      setResult(null);
    }
  }, [calcData, settings, filaments]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Configurações Base */}
      <div className="lg:col-span-1 space-y-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-2 mb-6">
            <SettingsIcon size={20} className="text-indigo-600" />
            <h3 className="text-lg font-bold">Parâmetros de Custo</h3>
          </div>
          <div className="space-y-4">
            <label className="block">
              <span className="text-sm font-semibold text-slate-700">Tarifa de Energia (R$/kWh)</span>
              <input 
                type="number" 
                step="0.01"
                className="mt-1 block w-full rounded-lg border border-slate-300 px-4 py-2"
                value={settings.electricityPriceKwh}
                onChange={(e) => setSettings({...settings, electricityPriceKwh: Number(e.target.value)})}
              />
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-slate-700">Consumo da Impressora (W)</span>
              <input 
                type="number" 
                className="mt-1 block w-full rounded-lg border border-slate-300 px-4 py-2"
                value={settings.printerWattage}
                onChange={(e) => setSettings({...settings, printerWattage: Number(e.target.value)})}
              />
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-slate-700">Valor Hora-Máquina (R$)</span>
              <input 
                type="number" 
                className="mt-1 block w-full rounded-lg border border-slate-300 px-4 py-2"
                value={settings.hourlyRate}
                onChange={(e) => setSettings({...settings, hourlyRate: Number(e.target.value)})}
              />
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-slate-700">Margem de Lucro Desejada (%)</span>
              <input 
                type="number" 
                className="mt-1 block w-full rounded-lg border border-slate-300 px-4 py-2"
                value={settings.profitMargin}
                onChange={(e) => setSettings({...settings, profitMargin: Number(e.target.value)})}
              />
            </label>
          </div>
        </div>
        <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100 flex gap-3 text-indigo-700 text-sm">
          <Info size={20} className="shrink-0" />
          <p>O <strong>Valor Hora-Máquina</strong> deve incluir manutenção, depreciação e custo do seu tempo de trabalho.</p>
        </div>
      </div>

      {/* Calculadora em si */}
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-2 mb-8">
            <Calculator size={24} className="text-indigo-600" />
            <h3 className="text-xl font-bold">Novo Orçamento</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <label className="block">
              <span className="text-sm font-semibold text-slate-700">Material</span>
              <select 
                className="mt-1 block w-full rounded-lg border border-slate-300 px-4 py-2 h-11 cursor-pointer"
                onChange={(e) => setCalcData({...calcData, filamentId: e.target.value})}
              >
                <option value="">Escolha...</option>
                {filaments.map(f => (
                  <option key={f.id} value={f.id}>{f.brand} {f.type} ({f.color})</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-slate-700">Peso da Peça (gramas)</span>
              <input 
                type="number" 
                className="mt-1 block w-full rounded-lg border border-slate-300 px-4 py-2 h-11"
                placeholder="Ex: 120"
                onChange={(e) => setCalcData({...calcData, weight: Number(e.target.value)})}
              />
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-slate-700">Tempo Total (horas)</span>
              <input 
                type="number" 
                step="0.1"
                className="mt-1 block w-full rounded-lg border border-slate-300 px-4 py-2 h-11"
                placeholder="Ex: 8.5"
                onChange={(e) => setCalcData({...calcData, time: Number(e.target.value)})}
              />
            </label>
          </div>

          {result ? (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-300">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="text-sm font-bold uppercase text-slate-400 tracking-wider">Detalhamento dos Custos</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-slate-600">
                      <span>Custo de Material</span>
                      <span className="font-medium text-slate-900">R$ {result.materialCost.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                    </div>
                    <div className="flex justify-between items-center text-slate-600">
                      <span>Energia Elétrica</span>
                      <span className="font-medium text-slate-900">R$ {result.energyCost.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                    </div>
                    <div className="flex justify-between items-center text-slate-600">
                      <span>Hora-Máquina / Labore</span>
                      <span className="font-medium text-slate-900">R$ {result.laborCost.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                    </div>
                    <div className="pt-3 border-t border-slate-100 flex justify-between items-center font-bold text-slate-900">
                      <span>Custo Mínimo de Produção</span>
                      <span className="text-lg">R$ {result.totalCost.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-indigo-600 rounded-2xl p-8 text-white flex flex-col justify-center items-center shadow-xl">
                  <span className="text-indigo-200 text-sm font-medium mb-1 uppercase tracking-widest">Preço Sugerido</span>
                  <span className="text-4xl font-extrabold">R$ {result.suggestedPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                  <div className="mt-4 px-4 py-1 bg-indigo-500/50 rounded-full text-xs font-bold uppercase tracking-widest">
                    Margem de {settings.profitMargin}% Inclusa
                  </div>
                </div>
              </div>

              <div className="flex justify-center pt-4">
                <p className="text-xs text-slate-400 max-w-sm text-center italic">
                  * Este cálculo é uma estimativa. Lembre-se de adicionar custos de frete e embalagem ao valor final enviado ao cliente.
                </p>
              </div>
            </div>
          ) : (
            <div className="py-20 flex flex-col items-center justify-center border-2 border-dashed border-slate-100 rounded-xl">
              <p className="text-slate-400 font-medium">Preencha os dados da peça para calcular</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CostCalculator;
