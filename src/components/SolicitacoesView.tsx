import React, { useState } from 'react';
import { ClipboardList, Search, Filter, CheckCircle2, Clock, Truck, MapPin, Eye, FileSpreadsheet } from 'lucide-react';
import { Coleta, StatusColeta } from '../types';

interface SolicitacoesViewProps {
  coletas: Coleta[];
  onSelectColeta: (coleta: Coleta) => void;
  onUpdateStatus: (id: string, newStatus: StatusColeta) => void;
}

export const SolicitacoesView: React.FC<SolicitacoesViewProps> = ({
  coletas,
  onSelectColeta,
  onUpdateStatus
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('Todos');

  const filtered = coletas.filter(c => {
    if (statusFilter !== 'Todos' && c.status !== statusFilter) return false;
    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      return (
        c.local.toLowerCase().includes(q) ||
        c.material.toLowerCase().includes(q) ||
        c.endereco.toLowerCase().includes(q) ||
        c.rpa.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-white rounded-3xl p-6 border border-gray-200/90 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-3 text-[#0071e7]">
            <ClipboardList className="w-6 h-6" />
            <h1 className="text-2xl font-black text-gray-900 tracking-tight">Solicitações de Coleta</h1>
          </div>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Gerenciamento completo das solicitações enviadas por cidadãos e geradores comerciais no Recife.
          </p>
        </div>

        <button
          onClick={() => alert("Relatório consolidado de solicitações gerado em Excel/CSV!")}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-xs transition-all flex items-center space-x-2 cursor-pointer"
        >
          <FileSpreadsheet className="w-4 h-4" />
          <span>Exportar Planilha LICES</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl p-4 border border-gray-200/90 shadow-xs flex flex-wrap items-center gap-4">
        <div className="flex-1 min-w-[240px] relative">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por local, bairro, material ou RPA..."
            className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-sm font-semibold text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0071e7]"
          />
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        </div>

        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-gray-400" />
          <span className="text-xs font-bold text-gray-600 uppercase">Status:</span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs font-bold text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#0071e7]"
          >
            <option value="Todos">Todos os Status</option>
            <option value="Aguardando">Aguardando</option>
            <option value="Em Coleta">Em Coleta</option>
            <option value="Em Rota">Em Rota</option>
            <option value="Concluída">Concluída</option>
          </select>
        </div>
      </div>

      {/* Cards List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl border border-gray-200/90 p-5 shadow-xs space-y-4 hover:border-blue-300 transition-all">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-black text-[#0071e7] bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100 uppercase">
                  {item.rpa} • {item.id}
                </span>
                <h3 className="font-extrabold text-gray-900 text-base mt-1">{item.local}</h3>
                <p className="text-xs text-gray-500 flex items-center space-x-1 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-gray-400" />
                  <span>{item.endereco}</span>
                </p>
              </div>

              <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                item.status === 'Aguardando' ? 'bg-amber-100 text-amber-800' :
                item.status === 'Em Coleta' ? 'bg-blue-100 text-blue-800' :
                item.status === 'Em Rota' ? 'bg-cyan-100 text-cyan-800' :
                'bg-emerald-100 text-emerald-800'
              }`}>
                {item.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 bg-gray-50 p-3 rounded-xl text-xs font-semibold">
              <div>
                <span className="text-gray-400 block text-[10px] uppercase font-bold">Resíduo / Peso</span>
                <span className="text-gray-900 font-bold">{item.material} ({item.pesoKg}kg)</span>
              </div>
              <div>
                <span className="text-gray-400 block text-[10px] uppercase font-bold">Catador</span>
                <span className="text-gray-900 font-bold">{item.catadorNome || 'Não Atribuído'}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-gray-100 text-xs">
              <span className="text-gray-400 font-medium">{item.dataHora}</span>
              <div className="flex items-center space-x-2">
                {item.status !== 'Concluída' && (
                  <button
                    onClick={() => onUpdateStatus(item.id, 'Concluída')}
                    className="bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold px-2.5 py-1 rounded-lg transition-colors text-[11px]"
                  >
                    Concluir
                  </button>
                )}
                <button
                  onClick={() => onSelectColeta(item)}
                  className="bg-[#0071e7] text-white font-bold px-3 py-1 rounded-lg hover:bg-blue-700 transition-colors text-xs flex items-center gap-1"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Detalhes</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
