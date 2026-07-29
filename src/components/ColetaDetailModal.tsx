import React, { useState } from 'react';
import { X, MapPin, Recycle, Truck, CheckCircle2, UserCheck, Printer, FileCheck } from 'lucide-react';
import { Coleta, StatusColeta, Catador } from '../types';

interface ColetaDetailModalProps {
  coleta: Coleta | null;
  catadores: Catador[];
  onClose: () => void;
  onUpdateStatus: (id: string, newStatus: StatusColeta) => void;
  onAssignCatador: (coletaId: string, catadorId: string, catadorNome: string) => void;
}

export const ColetaDetailModal: React.FC<ColetaDetailModalProps> = ({
  coleta,
  catadores,
  onClose,
  onUpdateStatus,
  onAssignCatador,
}) => {
  if (!coleta) return null;

  const [selectedCatadorId, setSelectedCatadorId] = useState(coleta.catadorId || '');

  const handleAssign = (e: React.FormEvent) => {
    e.preventDefault();
    const c = catadores.find((item) => item.id === selectedCatadorId);
    if (c) {
      onAssignCatador(coleta.id, c.id, c.nome);
      alert(`Catador ${c.nome} designado para esta coleta!`);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
      <div className="bg-white rounded-3xl w-full max-w-xl shadow-2xl overflow-hidden border border-gray-100 space-y-0">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-[#0071e7] to-[#005cbd] p-6 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-white/20 rounded-2xl backdrop-blur-md">
              <Recycle className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-blue-100">
                LICES • {coleta.rpa} • {coleta.id}
              </span>
              <h2 className="text-xl font-black">{coleta.local}</h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-white/80 hover:text-white hover:bg-white/20 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto text-sm">
          {/* Status Badge & Address */}
          <div className="bg-gray-50 rounded-2xl p-4 border border-gray-200/80 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-gray-500 uppercase">Status Atual</span>
              <span className="bg-blue-100 text-[#0071e7] font-black text-xs px-3 py-1 rounded-full border border-blue-200">
                {coleta.status}
              </span>
            </div>

            <div className="flex items-start space-x-2 text-gray-800 font-semibold pt-2 border-t border-gray-200/60">
              <MapPin className="w-4 h-4 text-[#0071e7] shrink-0 mt-0.5" />
              <span>{coleta.endereco}</span>
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
              <span className="text-[10px] font-bold text-gray-400 uppercase block">Material</span>
              <span className="font-extrabold text-gray-900">{coleta.material}</span>
            </div>

            <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
              <span className="text-[10px] font-bold text-gray-400 uppercase block">Peso Estimado</span>
              <span className="font-extrabold text-gray-900">{coleta.pesoKg} kg</span>
            </div>

            <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 col-span-2 sm:col-span-1">
              <span className="text-[10px] font-bold text-gray-400 uppercase block">Data/Hora</span>
              <span className="font-bold text-gray-800">{coleta.dataHora}</span>
            </div>
          </div>

          {/* Catador Assignment */}
          <div className="border-t border-gray-100 pt-4 space-y-3">
            <h3 className="font-extrabold text-gray-900 text-sm flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-[#0071e7]" />
              <span>Catador Responsável</span>
            </h3>

            <form onSubmit={handleAssign} className="flex gap-2">
              <select
                value={selectedCatadorId}
                onChange={(e) => setSelectedCatadorId(e.target.value)}
                className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs font-bold text-gray-800"
              >
                <option value="">Selecione um catador credenciado...</option>
                {catadores.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nome} ({c.status}) - {c.rpaAtuacao}
                  </option>
                ))}
              </select>

              <button
                type="submit"
                className="bg-[#0071e7] hover:bg-blue-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl cursor-pointer"
              >
                Designar
              </button>
            </form>
          </div>

          {/* Status Quick Action Buttons */}
          <div className="border-t border-gray-100 pt-4 space-y-2">
            <span className="text-xs font-bold text-gray-500 uppercase block">Atualizar Status Rápido</span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <button
                onClick={() => onUpdateStatus(coleta.id, 'Aguardando')}
                className={`py-2 px-2 text-xs font-bold rounded-xl border ${
                  coleta.status === 'Aguardando' ? 'bg-amber-100 border-amber-300 text-amber-900' : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                }`}
              >
                Aguardando
              </button>
              <button
                onClick={() => onUpdateStatus(coleta.id, 'Em Coleta')}
                className={`py-2 px-2 text-xs font-bold rounded-xl border ${
                  coleta.status === 'Em Coleta' ? 'bg-blue-100 border-blue-300 text-blue-900' : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                }`}
              >
                Em Coleta
              </button>
              <button
                onClick={() => onUpdateStatus(coleta.id, 'Em Rota')}
                className={`py-2 px-2 text-xs font-bold rounded-xl border ${
                  coleta.status === 'Em Rota' ? 'bg-cyan-100 border-cyan-300 text-cyan-900' : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                }`}
              >
                Em Rota
              </button>
              <button
                onClick={() => onUpdateStatus(coleta.id, 'Concluída')}
                className={`py-2 px-2 text-xs font-bold rounded-xl border ${
                  coleta.status === 'Concluída' ? 'bg-emerald-100 border-emerald-300 text-emerald-900' : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                }`}
              >
                Concluída
              </button>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-gray-50 p-4 border-t border-gray-100 flex items-center justify-between">
          <button
            onClick={() => alert(`Manifesto de Transporte de Resíduos (MTR - LICES) impresso para ${coleta.id}`)}
            className="text-gray-700 hover:text-[#0071e7] font-bold text-xs flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Imprimir Manifesto MTR</span>
          </button>

          <button
            onClick={onClose}
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold text-xs px-5 py-2.5 rounded-xl transition-all cursor-pointer"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};
