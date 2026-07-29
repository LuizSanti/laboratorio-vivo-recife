import React, { useState } from 'react';
import { 
  Building2, Recycle, Save, Droplets, Trees, CheckCircle, 
  Clock, Truck, User, ArrowRight, ShieldCheck, Sparkles, Check, ChevronRight, FileText
} from 'lucide-react';
import { Estabelecimento, Coleta, ImpactoAmbientalStats } from '../types';

interface RestauranteViewProps {
  estabelecimento: Estabelecimento;
  onUpdateEstabelecimento: (est: Estabelecimento) => void;
  onRequestColeta: (coletaData: {
    material: string;
    pesoKg: number;
    sacos: number;
    capacidadeLitros: number;
  }) => void;
  impactoStats: ImpactoAmbientalStats;
  todayColetas: Coleta[];
  onConfirmColeta: (id: string) => void;
}

export const RestauranteView: React.FC<RestauranteViewProps> = ({
  estabelecimento,
  onUpdateEstabelecimento,
  onRequestColeta,
  impactoStats,
  todayColetas,
  onConfirmColeta,
}) => {
  // Form states for Establishment Registration
  const [nomeEst, setNomeEst] = useState(estabelecimento.nome);
  const [cnpjEst, setCnpjEst] = useState(estabelecimento.cnpj);
  const [responsavelEst, setResponsavelEst] = useState(estabelecimento.responsavel);
  const [estSavedSuccess, setEstSavedSuccess] = useState(false);

  // Form states for Requesting Collection
  const [sacosCount, setSacosCount] = useState<number>(5);
  const [capacidadeLitros, setCapacidadeLitros] = useState<number>(50);
  const [tipoMaterialSelect, setTipoMaterialSelect] = useState<string>('Papelão e Vidro');
  const [coletaSuccessMsg, setColetaSuccessMsg] = useState(false);

  const handleSaveEstablishment = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateEstabelecimento({
      ...estabelecimento,
      nome: nomeEst,
      cnpj: cnpjEst,
      responsavel: responsavelEst
    });
    setEstSavedSuccess(true);
    setTimeout(() => setEstSavedSuccess(false), 3000);
  };

  const handleCreateRequest = (e: React.FormEvent) => {
    e.preventDefault();
    onRequestColeta({
      material: tipoMaterialSelect,
      pesoKg: sacosCount * 4, // estimate 4kg per bag
      sacos: Number(sacosCount),
      capacidadeLitros: Number(capacidadeLitros)
    });
    setColetaSuccessMsg(true);
    setTimeout(() => setColetaSuccessMsg(false), 3000);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Top Hero Banner (Matching Image 2) */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#0080ff] via-[#006cbd] to-[#006a62] p-8 text-white shadow-xl">
        <div className="relative z-10 space-y-2 max-w-2xl">
          <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>LICES • Licenciamento Comercial</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
            A Prefeitura do Recife está mais conectada com você
          </h1>
          <p className="text-sm sm:text-base text-blue-50 font-medium leading-relaxed opacity-95">
            Cadastre seu estabelecimento, solicite coletas seletivas e acompanhe o impacto ambiental do seu negócio no Recife.
          </p>
        </div>

        {/* Decorative background shape */}
        <div className="absolute -right-10 -bottom-10 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Column (Left - 2 Cols) */}
        <div className="lg:col-span-2 space-y-8">
          {/* Cadastro do Estabelecimento Card (Matching Image 2) */}
          <div className="bg-white rounded-3xl border border-gray-200/90 p-6 sm:p-8 shadow-xs space-y-6">
            <div>
              <div className="flex items-center space-x-2 text-[#0071e7] font-bold text-xs uppercase tracking-widest mb-1">
                <Building2 className="w-4 h-4" />
                <span>INFORMAÇÕES RESTAURANTES</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight">
                Cadastro do Estabelecimento
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                Identifique o seu negócio para o sistema de coleta pública e emissão de alvará sustentável.
              </p>
            </div>

            {estSavedSuccess && (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3.5 rounded-xl text-sm font-semibold flex items-center space-x-2">
                <Check className="w-5 h-5 text-emerald-600" />
                <span>Dados do estabelecimento atualizados com sucesso!</span>
              </div>
            )}

            <form onSubmit={handleSaveEstablishment} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1">
                  NOME DO ESTABELECIMENTO
                </label>
                <input
                  type="text"
                  value={nomeEst}
                  onChange={(e) => setNomeEst(e.target.value)}
                  placeholder="Armazém Rio Branco"
                  required
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3.5 text-sm font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#0071e7] transition-all"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1">
                    CNPJ
                  </label>
                  <input
                    type="text"
                    value={cnpjEst}
                    onChange={(e) => setCnpjEst(e.target.value)}
                    placeholder="00.000.000/0000-00"
                    required
                    className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3.5 text-sm font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#0071e7] transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1">
                    RESPONSÁVEL
                  </label>
                  <input
                    type="text"
                    value={responsavelEst}
                    onChange={(e) => setResponsavelEst(e.target.value)}
                    placeholder="Nome do gestor"
                    required
                    className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3.5 text-sm font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#0071e7] transition-all"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-xs px-5 py-2.5 rounded-xl transition-all cursor-pointer"
              >
                Atualizar Dados do Cadastro
              </button>
            </form>
          </div>

          {/* Solicitar Coleta de Resíduos Recicláveis Card (Matching Image 2) */}
          <div className="bg-white rounded-3xl border border-gray-200/90 p-6 sm:p-8 shadow-xs space-y-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight">
                Solicitar Coleta de Resíduos Recicláveis
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                Gerencie o impacto ambiental do seu estabelecimento e solicite o recolhimento imediato.
              </p>
            </div>

            {coletaSuccessMsg && (
              <div className="bg-blue-50 border border-blue-200 text-blue-800 p-3.5 rounded-xl text-sm font-semibold flex items-center space-x-2">
                <Check className="w-5 h-5 text-[#0071e7]" />
                <span>Nova solicitação de coleta registrada! Um catador parceiro será designado em breve.</span>
              </div>
            )}

            <form onSubmit={handleCreateRequest} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1">
                    QUANTIDADE DE SACOS
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={sacosCount}
                    onChange={(e) => setSacosCount(Number(e.target.value))}
                    placeholder="Ex: 5"
                    required
                    className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3.5 text-sm font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#0071e7] transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1">
                    CAPACIDADE (LITROS)
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      min={10}
                      value={capacidadeLitros}
                      onChange={(e) => setCapacidadeLitros(Number(e.target.value))}
                      placeholder="Ex: 50"
                      required
                      className="w-full bg-gray-50 border border-gray-200 rounded-2xl pl-4 pr-10 py-3.5 text-sm font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#0071e7] transition-all"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 font-bold text-gray-400 text-sm">
                      L
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1">
                  TIPO DE MATERIAL PRINCIPAL
                </label>
                <select
                  value={tipoMaterialSelect}
                  onChange={(e) => setTipoMaterialSelect(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3.5 text-sm font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#0071e7] transition-all cursor-pointer"
                >
                  <option value="Papelão e Vidro">Papelão e Vidro</option>
                  <option value="Plásticos e Papéis">Plásticos e Papéis</option>
                  <option value="Metal / Alumínio">Metal / Alumínio</option>
                  <option value="Orgânico Compostável">Orgânico Compostável</option>
                </select>
              </div>

              {/* Photo / Inspection Box Area */}
              <div className="border-2 border-dashed border-gray-200 rounded-2xl p-8 text-center bg-gray-50/50 hover:bg-gray-100/50 transition-colors cursor-pointer">
                <div className="w-12 h-12 rounded-2xl bg-gray-200/80 text-gray-500 flex items-center justify-center mx-auto mb-3">
                  <Recycle className="w-6 h-6" />
                </div>
                <div className="text-sm font-bold text-gray-700">Sem lixo reciclável pendente de envio</div>
                <p className="text-xs text-gray-400 mt-1">
                  Arraste imagens dos sacos recicláveis para verificação prévia pela equipe de triagem (opcional).
                </p>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-[#0071e7] hover:bg-blue-700 text-white font-extrabold text-sm py-4 px-6 rounded-2xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Salvar Informações & Solicitar Coleta</span>
              </button>
            </form>
          </div>

          {/* Coletas de Hoje Section (Matching Image 2) */}
          <div className="bg-white rounded-3xl border border-gray-200/90 p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <div>
                <h3 className="text-xl font-extrabold text-gray-900 tracking-tight">Coletas de Hoje</h3>
                <p className="text-xs text-gray-500">Agendamentos ativos para o seu endereço</p>
              </div>
              <span className="text-xs font-black text-blue-700 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                25 DE OUTUBRO
              </span>
            </div>

            {todayColetas.length > 0 ? (
              todayColetas.map((coleta) => (
                <div
                  key={coleta.id}
                  className="bg-gray-50/80 rounded-2xl p-6 border border-gray-200/80 space-y-4 hover:border-blue-300 transition-all"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex items-center space-x-3">
                      <div className="p-3 bg-blue-100 text-[#0071e7] rounded-2xl">
                        <Recycle className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-extrabold text-gray-900 text-lg">{coleta.material}</h4>
                        <p className="text-xs font-semibold text-gray-500">
                          {coleta.sacos || 3} sacos • {coleta.pesoKg * 5 || 150} Litros
                        </p>
                      </div>
                    </div>

                    <span className="bg-cyan-100 text-cyan-800 text-xs font-black px-3 py-1 rounded-full uppercase border border-cyan-200">
                      {coleta.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-gray-200/60 text-xs font-semibold">
                    <div className="flex items-center space-x-2 text-gray-700">
                      <User className="w-4 h-4 text-gray-400" />
                      <div>
                        <span className="text-gray-400 block text-[10px] uppercase font-bold">Catador Designado</span>
                        <span className="text-gray-900 font-bold">{coleta.catadorNome || 'João Silva'}</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 text-gray-700">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <div>
                        <span className="text-gray-400 block text-[10px] uppercase font-bold">Chegada Prevista</span>
                        <span className="text-gray-900 font-bold">{coleta.previsaoChegada || '14:30 SAIDA'}</span>
                      </div>
                    </div>
                  </div>

                  {coleta.status !== 'Concluída' && (
                    <div className="pt-2 flex justify-between items-center">
                      <button
                        onClick={() => onConfirmColeta(coleta.id)}
                        className="bg-white hover:bg-emerald-50 text-emerald-700 border border-emerald-300 font-bold text-xs px-4 py-2 rounded-xl transition-all flex items-center space-x-1.5 cursor-pointer shadow-2xs"
                      >
                        <CheckCircle className="w-4 h-4" />
                        <span>Confirmar Coleta Concluída</span>
                      </button>
                      <span className="text-[11px] font-bold text-gray-400 uppercase">Confirmar Status</span>
                    </div>
                  )}
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-500 font-medium text-center py-4">
                Nenhuma coleta agendada para hoje. Utilize o formulário acima para solicitar.
              </p>
            )}
          </div>

          {/* Histórico de Solicitações Timeline (Matching Image 2) */}
          <div className="bg-white rounded-3xl border border-gray-200/90 p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-extrabold text-gray-900 tracking-tight">Histórico de Solicitações</h3>
              <a href="#solicitacoes" className="text-xs font-bold text-[#0071e7] hover:underline uppercase tracking-wider">
                VER TUDO
              </a>
            </div>

            <div className="bg-gray-50/80 rounded-2xl p-6 border border-gray-200/80 space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 bg-blue-100 text-[#0071e7] rounded-xl">
                    <Recycle className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-gray-900 text-base">Plásticos e Papéis</h4>
                    <p className="text-xs text-gray-500 font-medium">24 de Outubro, 2023 • 250 Litros</p>
                  </div>
                </div>

                <span className="bg-cyan-100 text-cyan-800 text-xs font-extrabold px-3 py-1 rounded-full uppercase">
                  EM COLETA
                </span>
              </div>

              {/* Steps Progress Tracker */}
              <div className="pt-4 border-t border-gray-200/60">
                <div className="grid grid-cols-4 gap-2 text-center text-[10px] font-black uppercase text-gray-400">
                  <div className="text-gray-400">AGUARDANDO</div>
                  <div className="text-gray-400">AGENDADA</div>
                  <div className="text-[#0071e7] font-bold">EM COLETA</div>
                  <div className="text-gray-400">CONCLUÍDA</div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2 relative overflow-hidden">
                  <div className="bg-[#0071e7] h-full rounded-full" style={{ width: '75%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar Column (Impact Widget & Image Banner - Matching Image 2) */}
        <div className="space-y-6">
          {/* Impacto Ambiental Widget Card (Vibrant Cyan-Blue Gradient) */}
          <div className="bg-gradient-to-br from-[#0080ff] via-[#006ebd] to-[#006a62] rounded-3xl p-6 text-white shadow-xl space-y-6">
            <h3 className="text-xl font-extrabold tracking-tight">Impacto Ambiental</h3>

            <div className="space-y-4">
              {/* Stat 1: ÁGUA ECONOMIZADA */}
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 flex items-center space-x-3">
                <div className="p-2.5 bg-cyan-400/20 text-cyan-200 rounded-xl">
                  <Droplets className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-200 block">
                    ÁGUA ECONOMIZADA
                  </span>
                  <div className="text-2xl font-black">{impactoStats.aguaEconomizadaLitros / 1000}k Litros</div>
                </div>
              </div>

              {/* Stat 2: ÁRVO RES PRESERVADAS */}
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 flex items-center space-x-3">
                <div className="p-2.5 bg-emerald-400/20 text-emerald-200 rounded-xl">
                  <Trees className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-200 block">
                    ÁRVO RES PRESERVADAS
                  </span>
                  <div className="text-2xl font-black">{impactoStats.arvoresPreservadas} Unidades</div>
                </div>
              </div>
            </div>

            {/* Monthly Goal Progress Box */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 space-y-3">
              <div className="flex justify-between items-center text-xs font-bold">
                <span className="uppercase text-cyan-100">STATUS DA COLETA</span>
                <span className="text-xl font-black text-cyan-300">{impactoStats.metaReciclagemPercent}%</span>
              </div>

              <div className="w-full bg-black/20 rounded-full h-3 overflow-hidden p-0.5 border border-white/20">
                <div
                  className="bg-gradient-to-r from-cyan-300 to-emerald-400 h-full rounded-full transition-all duration-500"
                  style={{ width: `${impactoStats.metaReciclagemPercent}%` }}
                ></div>
              </div>

              <p className="text-xs text-blue-100 font-medium">
                Faltam {100 - impactoStats.metaReciclagemPercent}% para atingir sua meta de reciclagem mensal.
              </p>
            </div>
          </div>

          {/* Banner Card "Construindo uma Recife Resiliente" (Matching Image 2) */}
          <div className="relative rounded-3xl overflow-hidden shadow-lg border border-gray-200 bg-gray-900 group">
            <img
              src="https://images.unsplash.com/photo-1519999482648-25049ddd37b1?auto=format&fit=crop&w=800&q=80"
              alt="Recife Skyline e Ponte Capibaribe"
              className="w-full h-64 object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/40 to-transparent p-6 flex flex-col justify-end">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest mb-1">
                PREFEITURA DO RECIFE
              </span>
              <h4 className="text-lg font-black text-white leading-tight">
                Construindo uma Recife Resiliente
              </h4>
              <p className="text-xs text-gray-300 mt-1">
                Apoie as cooperativas locais de catadores e fortaleça a sustentabilidade urbana.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
