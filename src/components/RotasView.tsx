import React from 'react';
import { MapPin, Truck, Navigation, ShieldAlert, CheckCircle2, RefreshCw } from 'lucide-react';

export const RotasView: React.FC = () => {
  const rotas = [
    { id: 'ROTA-01', rpa: 'RPA 1', nome: 'Rota Centro Histórico / Recife Antigo', frota: 'Caminhão Elétrico E-01', catadores: 'João Silva, Carlos Santos', status: 'Em Andamento', progresso: 65, inicio: '07:30' },
    { id: 'ROTA-02', rpa: 'RPA 3', nome: 'Rota Casa Amarela & Tamarineira', frota: 'Caminhão Compactador C-04', catadores: 'Maria Oliveira', status: 'Agendada', progresso: 20, inicio: '10:00' },
    { id: 'ROTA-03', rpa: 'RPA 6', nome: 'Rota Boa Viagem & Pina / Orla', frota: 'Triciclo Elétrico T-02', catadores: 'Ana Souza', status: 'Concluída', progresso: 100, inicio: '06:00' },
    { id: 'ROTA-04', rpa: 'RPA 2', nome: 'Rota Arruda & Encruzilhada', frota: 'Caminhão Compactador C-02', catadores: 'Equipe Cooperativa Norte', status: 'Em Andamento', progresso: 45, inicio: '08:15' }
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-white rounded-3xl p-6 border border-gray-200/90 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-3 text-[#0071e7]">
            <Navigation className="w-6 h-6" />
            <h1 className="text-2xl font-black text-gray-900 tracking-tight">Rotas Operacionais LICES</h1>
          </div>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Mapeamento e otimização logísticas das frotas de coleta seletiva nas 6 RPAs do Recife.
          </p>
        </div>

        <button
          onClick={() => alert("Rotas reotimizadas via algoritmo de menor distância!")}
          className="bg-[#0071e7] hover:bg-blue-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md transition-all flex items-center space-x-2 cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Reotimizar Rotas Inteligentes</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {rotas.map((rota) => (
          <div key={rota.id} className="bg-white rounded-2xl border border-gray-200/90 p-5 shadow-xs space-y-4 hover:border-blue-300 transition-all">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-black text-[#0071e7] bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-100 uppercase">
                  {rota.rpa} • {rota.id}
                </span>
                <h3 className="font-extrabold text-gray-900 text-base mt-1">{rota.nome}</h3>
              </div>

              <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                rota.status === 'Concluída' ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-blue-800'
              }`}>
                {rota.status}
              </span>
            </div>

            <div className="space-y-2 bg-gray-50 p-3.5 rounded-xl text-xs font-semibold">
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Frota / Veículo:</span>
                <span className="text-gray-900 font-bold flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5 text-[#0071e7]" />
                  {rota.frota}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-gray-400">Catadores Designados:</span>
                <span className="text-gray-900 font-bold">{rota.catadores}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-gray-400">Início da Coleta:</span>
                <span className="text-gray-900 font-bold">{rota.inicio}</span>
              </div>
            </div>

            {/* Progress bar */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-gray-500">Progresso da Rota</span>
                <span className="text-[#0071e7]">{rota.progresso}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                <div className="bg-[#0071e7] h-full rounded-full transition-all" style={{ width: `${rota.progresso}%` }}></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
