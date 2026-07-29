import React from 'react';
import { BarChart3, Download, TrendingUp, ShieldCheck, Scale, Leaf, Droplets, Trees } from 'lucide-react';

export const RelatoriosView: React.FC = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-white rounded-3xl p-6 border border-gray-200/90 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-3 text-[#0071e7]">
            <BarChart3 className="w-6 h-6" />
            <h1 className="text-2xl font-black text-gray-900 tracking-tight">Relatórios e Indicadores LICES</h1>
          </div>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Métricas oficiais de sustentabilidade, desvio de aterros sanitários e volume reciclado por bairro.
          </p>
        </div>

        <button
          onClick={() => alert("Relatório oficial em PDF baixado com sucesso!")}
          className="bg-[#0071e7] hover:bg-blue-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md transition-all flex items-center space-x-2 cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Baixar PDF Oficial</span>
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-gray-200/90 shadow-xs space-y-2">
          <span className="text-xs font-bold text-gray-400 uppercase">Total Reciclado (Mês)</span>
          <div className="text-3xl font-black text-[#0071e7]">128.4 <span className="text-lg text-gray-500">ton</span></div>
          <div className="text-xs text-emerald-600 font-bold flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" /> +18.5% em relação ao mês anterior
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-gray-200/90 shadow-xs space-y-2">
          <span className="text-xs font-bold text-gray-400 uppercase">Economia de Água</span>
          <div className="text-3xl font-black text-cyan-600">38.5k <span className="text-lg text-gray-500">litros</span></div>
          <div className="text-xs text-gray-500 font-semibold">Equivalente a 150 caixas d'água</div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-gray-200/90 shadow-xs space-y-2">
          <span className="text-xs font-bold text-gray-400 uppercase">Árvores Salvas</span>
          <div className="text-3xl font-black text-emerald-600">242 <span className="text-lg text-gray-500">árvores</span></div>
          <div className="text-xs text-gray-500 font-semibold">Através do programa Papelão Limpo LICES</div>
        </div>
      </div>

      {/* Material Breakdown */}
      <div className="bg-white rounded-3xl p-6 border border-gray-200/90 shadow-xs space-y-4">
        <h3 className="text-lg font-extrabold text-gray-900">Distribuição por Tipo de Resíduo</h3>

        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs font-bold mb-1">
              <span className="text-gray-700">Papelão e Papel (42%)</span>
              <span className="text-gray-900">53.9 ton</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
              <div className="bg-[#0071e7] h-full rounded-full" style={{ width: '42%' }}></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-bold mb-1">
              <span className="text-gray-700">Plásticos Diversos (28%)</span>
              <span className="text-gray-900">35.9 ton</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
              <div className="bg-cyan-500 h-full rounded-full" style={{ width: '28%' }}></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-bold mb-1">
              <span className="text-gray-700">Vidros (18%)</span>
              <span className="text-gray-900">23.1 ton</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
              <div className="bg-emerald-500 h-full rounded-full" style={{ width: '18%' }}></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-bold mb-1">
              <span className="text-gray-700">Metais & Outros (12%)</span>
              <span className="text-gray-900">15.5 ton</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
              <div className="bg-amber-500 h-full rounded-full" style={{ width: '12%' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
