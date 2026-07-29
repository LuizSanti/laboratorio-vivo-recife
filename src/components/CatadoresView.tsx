import React, { useState } from 'react';
import { Users, UserPlus, Phone, ShieldCheck, MapPin, Search, Check, RefreshCw } from 'lucide-react';
import { Catador } from '../types';

interface CatadoresViewProps {
  catadores: Catador[];
  onAddCatador: (catador: Omit<Catador, 'id' | 'totalColetas'>) => void;
}

export const CatadoresView: React.FC<CatadoresViewProps> = ({ catadores, onAddCatador }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);

  const [nome, setNome] = useState('');
  const [cpf, setCpf] = useState('');
  const [telefone, setTelefone] = useState('');
  const [rpa, setRpa] = useState('RPA 1');
  const [cooperativa, setCooperativa] = useState('CoopRecicle Centro');

  const filteredCatadores = catadores.filter(c => {
    if (!searchTerm) return true;
    const q = searchTerm.toLowerCase();
    return c.nome.toLowerCase().includes(q) || c.cpf.includes(q) || c.rpaAtuacao.toLowerCase().includes(q);
  });

  const handleCreateCatador = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nome || !cpf || !telefone) return;
    onAddCatador({
      nome,
      cpf,
      telefone,
      status: 'Ativo',
      rpaAtuacao: rpa,
      cooperativa
    });
    setNome('');
    setCpf('');
    setTelefone('');
    setShowModal(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-white rounded-3xl p-6 border border-gray-200/90 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-3 text-[#0071e7]">
            <Users className="w-6 h-6" />
            <h1 className="text-2xl font-black text-gray-900 tracking-tight">Catadores e Cooperativas</h1>
          </div>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Rede de catadores autônomos e cooperativados credenciados pela Prefeitura do Recife.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="bg-[#0071e7] hover:bg-blue-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md transition-all flex items-center space-x-2 cursor-pointer"
        >
          <UserPlus className="w-4 h-4" />
          <span>Cadastrar Novo Catador</span>
        </button>
      </div>

      {/* Search Input */}
      <div className="bg-white rounded-2xl p-4 border border-gray-200/90 shadow-xs">
        <div className="relative">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por nome do catador, CPF ou RPA..."
            className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-sm font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#0071e7]"
          />
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Catadores Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredCatadores.map((catador) => (
          <div key={catador.id} className="bg-white rounded-2xl border border-gray-200/90 p-5 shadow-xs space-y-4 hover:border-blue-300 transition-all">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-blue-100 text-[#0071e7] font-black flex items-center justify-center text-sm">
                  {catador.nome.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <h3 className="font-extrabold text-gray-900 text-base">{catador.nome}</h3>
                  <p className="text-xs text-gray-400 font-mono">{catador.cpf}</p>
                </div>
              </div>

              <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                catador.status === 'Ativo' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
              }`}>
                {catador.status}
              </span>
            </div>

            <div className="space-y-1.5 text-xs text-gray-600 font-semibold border-t border-gray-100 pt-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-400">RPA Atuação:</span>
                <span className="text-gray-900 font-bold">{catador.rpaAtuacao}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Cooperativa:</span>
                <span className="text-gray-900 font-bold">{catador.cooperativa || 'Autônomo'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Total Coletas:</span>
                <span className="text-[#0071e7] font-extrabold">{catador.totalColetas} realizadas</span>
              </div>
            </div>

            <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-gray-700">
              <span className="flex items-center space-x-1">
                <Phone className="w-3.5 h-3.5 text-gray-400" />
                <span>{catador.telefone}</span>
              </span>

              <button
                onClick={() => alert(`Ligando para ${catador.nome}: ${catador.telefone}`)}
                className="text-[#0071e7] hover:underline cursor-pointer"
              >
                Contatar
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal New Catador */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl space-y-4">
            <h2 className="text-xl font-extrabold text-gray-900">Cadastrar Novo Catador</h2>

            <form onSubmit={handleCreateCatador} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1">Nome Completo</label>
                <input
                  type="text"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Ex: Carlos Andrade"
                  required
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2 text-sm font-semibold text-gray-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1">CPF</label>
                <input
                  type="text"
                  value={cpf}
                  onChange={(e) => setCpf(e.target.value)}
                  placeholder="000.000.000-00"
                  required
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2 text-sm font-semibold text-gray-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1">Telefone</label>
                <input
                  type="text"
                  value={telefone}
                  onChange={(e) => setTelefone(e.target.value)}
                  placeholder="(81) 90000-0000"
                  required
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2 text-sm font-semibold text-gray-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1">RPA de Atuação</label>
                <select
                  value={rpa}
                  onChange={(e) => setRpa(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2 text-sm font-semibold text-gray-800"
                >
                  <option value="RPA 1">RPA 1 - Centro</option>
                  <option value="RPA 2">RPA 2 - Norte</option>
                  <option value="RPA 3">RPA 3 - Noroeste</option>
                  <option value="RPA 4">RPA 4 - Oeste</option>
                  <option value="RPA 5">RPA 5 - Sudoeste</option>
                  <option value="RPA 6">RPA 6 - Sul</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1">Cooperativa</label>
                <input
                  type="text"
                  value={cooperativa}
                  onChange={(e) => setCooperativa(e.target.value)}
                  placeholder="Ex: CoopRecicle Centro"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2 text-sm font-semibold text-gray-800"
                />
              </div>

              <div className="flex space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-2.5 rounded-xl text-xs"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-[#0071e7] hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl text-xs"
                >
                  Salvar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
