import React, { useState } from 'react';
import { 
  TrendingUp, Truck, CheckCircle2, Package, Filter, Download, RotateCcw, 
  UserPlus, Phone, Eye, AlertTriangle, Radio, Users, Check, MapPin, Search 
} from 'lucide-react';
import { Coleta, Catador, PontoCritico, StatusColeta, TipoResiduo } from '../types';
import { RPAS_RECIFE } from '../data/initialData';
import { RecifeMap } from './RecifeMap';

interface DashboardViewProps {
  coletas: Coleta[];
  catadores: Catador[];
  pontosCriticos: PontoCritico[];
  onSelectColeta: (coleta: Coleta) => void;
  onAddCatador: (catador: Omit<Catador, 'id' | 'totalColetas'>) => void;
  onOpenMapModal: () => void;
  searchFilter: string;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  coletas,
  catadores,
  pontosCriticos,
  onSelectColeta,
  onAddCatador,
  onOpenMapModal,
  searchFilter
}) => {
  // Filter states
  const [selectedRpa, setSelectedRpa] = useState<string>('Todas');
  const [selectedStatus, setSelectedStatus] = useState<string>('Todos');
  const [selectedMaterial, setSelectedMaterial] = useState<string>('Todos');

  // New Catador Form states
  const [nomeCatador, setNomeCatador] = useState('');
  const [cpfCatador, setCpfCatador] = useState('');
  const [telefoneCatador, setTelefoneCatador] = useState('');
  const [rpaCatador, setRpaCatador] = useState('RPA 1');
  const [cadastroSuccess, setCadastroSuccess] = useState(false);

  // Pagination state for coletas table
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  const handleRegisterCatador = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nomeCatador || !cpfCatador || !telefoneCatador) {
      alert('Por favor, preencha todos os campos do catador.');
      return;
    }

    onAddCatador({
      nome: nomeCatador,
      cpf: cpfCatador,
      telefone: telefoneCatador,
      status: 'Ativo',
      rpaAtuacao: rpaCatador,
      cooperativa: 'Cooperativa Recife Sustentável'
    });

    setNomeCatador('');
    setCpfCatador('');
    setTelefoneCatador('');
    setCadastroSuccess(true);
    setTimeout(() => setCadastroSuccess(false), 3000);
  };

  // Filter coletas list
  const filteredColetas = coletas.filter(item => {
    // Search bar filter
    if (searchFilter) {
      const q = searchFilter.toLowerCase();
      const matchSearch =
        item.local.toLowerCase().includes(q) ||
        item.material.toLowerCase().includes(q) ||
        item.endereco.toLowerCase().includes(q) ||
        item.rpa.toLowerCase().includes(q) ||
        item.status.toLowerCase().includes(q);
      if (!matchSearch) return false;
    }

    if (selectedRpa !== 'Todas' && item.rpa !== selectedRpa) return false;
    if (selectedStatus !== 'Todos' && item.status !== selectedStatus) return false;
    if (selectedMaterial !== 'Todos' && !item.material.toLowerCase().includes(selectedMaterial.toLowerCase())) return false;

    return true;
  });

  const totalPages = Math.ceil(filteredColetas.length / itemsPerPage) || 1;
  const paginatedColetas = filteredColetas.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* KPI Stat Cards Row (4 cards matching Image 1) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Stat 1: Pendentes */}
        <div className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-xs flex items-center justify-between hover:border-blue-300 transition-all">
          <div>
            <div className="flex items-center space-x-2 text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
              <span>Pendentes</span>
            </div>
            <div className="text-3xl font-extrabold text-gray-900 tracking-tight">142</div>
            <div className="text-xs text-gray-500 mt-1 font-medium">Coletas a processar</div>
          </div>
          <div className="flex flex-col items-end space-y-2">
            <div className="flex items-center space-x-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full border border-emerald-100">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+12%</span>
            </div>
            <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              📦
            </div>
          </div>
        </div>

        {/* Stat 2: Frotas Ativas */}
        <div className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-xs flex items-center justify-between hover:border-blue-300 transition-all">
          <div>
            <div className="flex items-center space-x-2 text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
              <span>Frotas Ativas</span>
            </div>
            <div className="text-3xl font-extrabold text-gray-900 tracking-tight">58</div>
            <div className="text-xs text-gray-500 mt-1 font-medium">Veículos em rota</div>
          </div>
          <div className="flex flex-col items-end space-y-2">
            <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2 py-1 rounded-full border border-blue-100">
              RPA 1-6
            </span>
            <div className="w-10 h-10 rounded-2xl bg-blue-50 text-[#0071e7] flex items-center justify-center">
              <Truck className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Stat 3: Concluídas */}
        <div className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-xs flex items-center justify-between hover:border-blue-300 transition-all">
          <div>
            <div className="flex items-center space-x-2 text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
              <span>Concluídas</span>
            </div>
            <div className="text-3xl font-extrabold text-gray-900 tracking-tight">312</div>
            <div className="text-xs text-gray-500 mt-1 font-medium">Coletas no mês</div>
          </div>
          <div className="flex flex-col items-end space-y-2">
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-full border border-emerald-100">
              Meta 85%
            </span>
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Stat 4: Volume Total */}
        <div className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-xs flex items-center justify-between hover:border-blue-300 transition-all">
          <div>
            <div className="flex items-center space-x-2 text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
              <span>Volume Total</span>
            </div>
            <div className="text-3xl font-extrabold text-gray-900 tracking-tight">
              4.2 <span className="text-lg font-bold text-gray-600">ton</span>
            </div>
            <div className="text-xs text-gray-500 mt-1 font-medium">Resíduos reciclados</div>
          </div>
          <div className="flex flex-col items-end space-y-2">
            <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2 py-1 rounded-full border border-indigo-100">
              65% Cap.
            </span>
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Package className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>

      {/* Filter Toolbar Card (Matching Image 1) */}
      <div className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-xs space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Filter 1: REGIÃO / RPA */}
          <div>
            <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">
              REGIÃO / RPA
            </label>
            <select
              value={selectedRpa}
              onChange={(e) => setSelectedRpa(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#0071e7] transition-all cursor-pointer"
            >
              {RPAS_RECIFE.map((rpa) => (
                <option key={rpa.id} value={rpa.id}>
                  {rpa.nome}
                </option>
              ))}
            </select>
          </div>

          {/* Filter 2: STATUS */}
          <div>
            <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">
              STATUS
            </label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#0071e7] transition-all cursor-pointer"
            >
              <option value="Todos">Todos os Status</option>
              <option value="Aguardando">Aguardando</option>
              <option value="Em Coleta">Em Coleta</option>
              <option value="Em Rota">Em Rota</option>
              <option value="Concluída">Concluída</option>
            </select>
          </div>

          {/* Filter 3: RESÍDUO */}
          <div>
            <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">
              RESÍDUO
            </label>
            <select
              value={selectedMaterial}
              onChange={(e) => setSelectedMaterial(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#0071e7] transition-all cursor-pointer"
            >
              <option value="Todos">Todos os Materiais</option>
              <option value="Papelão">Papelão</option>
              <option value="Plástico">Plástico</option>
              <option value="Vidro">Vidro</option>
              <option value="Papel">Papel</option>
              <option value="Metal">Metal / Alumínio</option>
              <option value="Orgânico">Orgânico</option>
            </select>
          </div>
        </div>

        {/* Apply Filters Button */}
        <div className="flex justify-end pt-1">
          <button
            type="button"
            onClick={() => {
              // Filters already auto-apply, reset to page 1
              setCurrentPage(1);
            }}
            className="w-full sm:w-auto bg-[#0071e7] hover:bg-blue-700 text-white font-bold text-sm px-6 py-2.5 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center space-x-2 cursor-pointer"
          >
            <Filter className="w-4 h-4" />
            <span>Aplicar Filtros</span>
          </button>
        </div>
      </div>

      {/* Gestão de Coletas Table Card (Matching Image 1) */}
      <div className="bg-white rounded-2xl border border-gray-200/80 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <h2 className="text-lg font-extrabold text-gray-900 tracking-tight">Gestão de Coletas</h2>
            <span className="bg-blue-50 text-[#0071e7] text-xs font-bold px-2.5 py-1 rounded-full border border-blue-100">
              {filteredColetas.length} registros
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => alert("Relatório em CSV exportado com sucesso!")}
              className="p-2 text-gray-500 hover:text-[#0071e7] hover:bg-gray-100 rounded-xl transition-colors"
              title="Baixar Relatório"
            >
              <Download className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                setSelectedRpa('Todas');
                setSelectedStatus('Todos');
                setSelectedMaterial('Todos');
              }}
              className="p-2 text-gray-500 hover:text-[#0071e7] hover:bg-gray-100 rounded-xl transition-colors"
              title="Atualizar Tabela"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-500 uppercase text-[11px] font-bold tracking-wider border-b border-gray-100">
              <tr>
                <th className="py-3.5 px-6">LOCAL</th>
                <th className="py-3.5 px-6">MATERIAL</th>
                <th className="py-3.5 px-6">STATUS</th>
                <th className="py-3.5 px-6 text-right">AÇÃO</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 font-medium">
              {paginatedColetas.length > 0 ? (
                paginatedColetas.map((item) => {
                  return (
                    <tr key={item.id} className="hover:bg-blue-50/30 transition-colors">
                      <td className="py-4 px-6">
                        <div className="font-bold text-gray-900 text-sm">{item.local}</div>
                        <div className="text-xs text-gray-500 flex items-center space-x-1 mt-0.5">
                          <MapPin className="w-3 h-3 text-gray-400 shrink-0" />
                          <span className="truncate max-w-xs">{item.endereco}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="font-bold text-gray-900">{item.material}</div>
                        <div className="text-xs font-semibold text-gray-600">{item.pesoKg}kg</div>
                      </td>
                      <td className="py-4 px-6">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
                            item.status === 'Aguardando'
                              ? 'bg-amber-100 text-amber-800 border border-amber-200'
                              : item.status === 'Em Coleta'
                              ? 'bg-blue-100 text-blue-800 border border-blue-200'
                              : item.status === 'Em Rota'
                              ? 'bg-cyan-100 text-cyan-800 border border-cyan-200'
                              : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <button
                          onClick={() => onSelectColeta(item)}
                          className="inline-flex items-center space-x-1 text-[#0071e7] hover:text-blue-800 font-bold hover:underline cursor-pointer"
                        >
                          <span>Ver</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-gray-500 font-medium">
                    Nenhuma coleta encontrada com os filtros selecionados.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Table Pagination */}
        <div className="p-4 bg-gray-50/70 border-t border-gray-100 flex items-center justify-between text-xs text-gray-600 font-semibold">
          <div>
            Exibindo {paginatedColetas.length} de {filteredColetas.length} solicitações
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-3 py-1.5 rounded-lg border border-gray-300 bg-white hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Ant.
            </button>
            <span className="px-2 font-bold text-gray-800">
              {currentPage} / {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-1.5 rounded-lg border border-gray-300 bg-white hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Próx.
            </button>
          </div>
        </div>
      </div>

      {/* Cadastro de Catador Form Card (Matching Image 1) */}
      <div className="bg-white rounded-2xl border border-gray-200/80 shadow-xs p-6 space-y-4">
        <div className="flex items-center space-x-3 text-[#0071e7]">
          <UserPlus className="w-6 h-6" />
          <h2 className="text-xl font-extrabold text-gray-900 tracking-tight">Cadastro de Catador</h2>
        </div>

        {cadastroSuccess && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3.5 rounded-xl text-sm font-semibold flex items-center space-x-2">
            <Check className="w-5 h-5 text-emerald-600" />
            <span>Catador cadastrado e integrado com sucesso ao sistema da Prefeitura!</span>
          </div>
        )}

        <form onSubmit={handleRegisterCatador} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1">
              NOME COMPLETO
            </label>
            <input
              type="text"
              value={nomeCatador}
              onChange={(e) => setNomeCatador(e.target.value)}
              placeholder="Ex: João da Silva"
              required
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0071e7] transition-all"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1">
                CPF
              </label>
              <input
                type="text"
                value={cpfCatador}
                onChange={(e) => setCpfCatador(e.target.value)}
                placeholder="000.000.000-00"
                required
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0071e7] transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1">
                TELEFONE
              </label>
              <input
                type="text"
                value={telefoneCatador}
                onChange={(e) => setTelefoneCatador(e.target.value)}
                placeholder="(81) 90000-0000"
                required
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0071e7] transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1">
              RPA DE ATUAÇÃO
            </label>
            <select
              value={rpaCatador}
              onChange={(e) => setRpaCatador(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#0071e7] transition-all cursor-pointer"
            >
              {RPAS_RECIFE.filter(r => r.id !== 'Todas').map((r) => (
                <option key={r.id} value={r.id}>{r.nome}</option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-[#0071e7] hover:bg-blue-700 text-white font-bold text-sm py-3.5 px-6 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center space-x-2 cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            <span>Confirmar Cadastro</span>
          </button>
        </form>
      </div>

      {/* Catadores Cadastrados List Card (Matching Image 1) */}
      <div className="bg-white rounded-2xl border border-gray-200/80 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-gray-900 tracking-tight">Catadores Cadastrados</h2>
          <span className="bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full border border-emerald-100">
            {catadores.filter(c => c.status === 'Ativo' || c.status === 'Rota').length} Ativos
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-500 uppercase text-[11px] font-bold tracking-wider border-b border-gray-100">
              <tr>
                <th className="py-3.5 px-6">NOME</th>
                <th className="py-3.5 px-6">STATUS</th>
                <th className="py-3.5 px-6">TOTAL COLETAS</th>
                <th className="py-3.5 px-6 text-right">TELEFONE</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 font-medium">
              {catadores.map((catador) => (
                <tr key={catador.id} className="hover:bg-gray-50/60 transition-colors">
                  <td className="py-4 px-6">
                    <div className="font-bold text-gray-900">{catador.nome}</div>
                    <div className="text-xs text-gray-500">{catador.rpaAtuacao} • {catador.cooperativa}</div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center space-x-1.5 font-bold text-xs">
                      <span
                        className={`w-2 h-2 rounded-full ${
                          catador.status === 'Ativo'
                            ? 'bg-emerald-500'
                            : catador.status === 'Rota'
                            ? 'bg-amber-500'
                            : 'bg-gray-400'
                        }`}
                      ></span>
                      <span className={catador.status === 'Ativo' ? 'text-emerald-700' : 'text-amber-700'}>
                        {catador.status}
                      </span>
                    </span>
                  </td>
                  <td className="py-4 px-6 font-bold text-gray-800">
                    {catador.totalColetas}
                  </td>
                  <td className="py-4 px-6 text-right font-semibold text-gray-600">
                    {catador.telefone}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Operational Map Section */}
      <RecifeMap
        coletas={coletas}
        pontosCriticos={pontosCriticos}
        onSelectColeta={onSelectColeta}
        onExpandMap={onOpenMapModal}
      />

      {/* Two Bottom Row Cards: Pontos Críticos & Operação (Matching Image 1) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Pontos Críticos Card */}
        <div className="bg-white rounded-2xl border border-gray-200/80 shadow-xs p-5 space-y-3">
          <div className="flex items-center space-x-2 text-gray-900 font-extrabold text-base border-b border-gray-100 pb-2">
            <AlertTriangle className="w-5 h-5 text-red-500" />
            <span>Pontos Críticos</span>
          </div>

          <div className="relative rounded-xl overflow-hidden border border-red-200 bg-red-50/50 p-4 space-y-2">
            <div className="flex items-center space-x-2 text-red-700 font-black text-xs uppercase tracking-wide">
              <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-ping"></span>
              <span>RECIFE ANTIGO</span>
            </div>
            <p className="text-xs font-semibold text-gray-700">
              Acúmulo crítico detectado. Equipes de remoção e triagem emergencial acionadas para a RPA 1.
            </p>
            <button
              onClick={() => alert("Equipe emergencial de catadores notificada para o Recife Antigo.")}
              className="mt-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs px-3.5 py-1.5 rounded-lg shadow-xs transition-colors cursor-pointer"
            >
              Despachar Equipe
            </button>
          </div>
        </div>

        {/* Operação Stats Card */}
        <div className="bg-white rounded-2xl border border-gray-200/80 shadow-xs p-5 space-y-3">
          <div className="flex items-center justify-between border-b border-gray-100 pb-2">
            <div className="flex items-center space-x-2 text-gray-900 font-extrabold text-base">
              <Radio className="w-5 h-5 text-[#0071e7]" />
              <span>Operação</span>
            </div>
            <span className="text-xs font-semibold text-gray-400">Atualizado há 2 min</span>
          </div>

          <div className="space-y-3 pt-1">
            <div className="flex justify-between items-center text-sm">
              <span className="font-semibold text-gray-600">Equipes Online</span>
              <span className="font-extrabold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100">
                12/15
              </span>
            </div>

            <div className="flex justify-between items-center text-sm">
              <span className="font-semibold text-gray-600">Ocorrências</span>
              <span className="font-extrabold text-gray-800 bg-gray-100 px-2.5 py-0.5 rounded-full">
                03
              </span>
            </div>

            <div className="pt-2 border-t border-gray-100 text-xs text-gray-500 font-medium flex items-center justify-between">
              <span>Status dos Ecopontos: 100% Operacionais</span>
              <span className="text-[#0071e7] font-bold">LICES v2.4</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
