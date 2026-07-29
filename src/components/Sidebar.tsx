import React from 'react';
import { LayoutDashboard, ClipboardList, Users, MapPin, BarChart3, Utensils, Activity, Sparkles, Building2 } from 'lucide-react';

export type ActiveTab = 'dashboard' | 'solicitacoes' | 'catadores' | 'rotas' | 'relatorios' | 'restaurante';

interface SidebarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  unreadCount?: number;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, unreadCount = 0 }) => {
  const isGeneratorMode = activeTab === 'restaurante';

  return (
    <aside className="w-full lg:w-64 bg-[#f8f9fa] border-r border-gray-200/80 p-4 sm:p-5 flex flex-col justify-between shrink-0 min-h-[calc(100vh-180px)]">
      <div className="space-y-6">
        {/* Brand Header */}
        <div className="px-1">
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-black text-[#005cbd] tracking-wider uppercase">LICES</span>
            <span className="bg-blue-100 text-[#005cbd] text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
              {isGeneratorMode ? 'Licenciamento' : 'Resíduos'}
            </span>
          </div>
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mt-0.5">
            {isGeneratorMode ? 'LICENCIAMENTO E SERVIÇOS' : 'GESTÃO DE RESÍDUOS'}
          </p>
        </div>

        {/* View Mode Toggle Switch */}
        <div className="bg-gray-200/70 p-1 rounded-xl flex text-xs font-bold text-gray-600">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex-1 py-2 px-2 rounded-lg text-center transition-all ${
              !isGeneratorMode
                ? 'bg-white text-[#005cbd] shadow-xs'
                : 'hover:text-gray-900'
            }`}
          >
            Gestão Pública
          </button>
          <button
            onClick={() => setActiveTab('restaurante')}
            className={`flex-1 py-2 px-2 rounded-lg text-center transition-all ${
              isGeneratorMode
                ? 'bg-white text-[#005cbd] shadow-xs'
                : 'hover:text-gray-900'
            }`}
          >
            Gerador / Comercial
          </button>
        </div>

        {/* Main Navigation Menu */}
        <nav className="space-y-1.5 font-medium text-sm">
          {!isGeneratorMode ? (
            <>
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`w-[#100%] flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-all font-semibold ${
                  activeTab === 'dashboard'
                    ? 'bg-[#0071e7] text-white shadow-md shadow-blue-500/20'
                    : 'text-gray-700 hover:bg-gray-200/60'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Dashboard</span>
                </div>
              </button>

              <button
                onClick={() => setActiveTab('solicitacoes')}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-all font-semibold ${
                  activeTab === 'solicitacoes'
                    ? 'bg-[#0071e7] text-white shadow-md shadow-blue-500/20'
                    : 'text-gray-700 hover:bg-gray-200/60'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <ClipboardList className="w-4 h-4" />
                  <span>Solicitações</span>
                </div>
                {unreadCount > 0 && (
                  <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                    activeTab === 'solicitacoes' ? 'bg-white text-[#0071e7]' : 'bg-blue-100 text-[#0071e7]'
                  }`}>
                    {unreadCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => setActiveTab('catadores')}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-all font-semibold ${
                  activeTab === 'catadores'
                    ? 'bg-[#0071e7] text-white shadow-md shadow-blue-500/20'
                    : 'text-gray-700 hover:bg-gray-200/60'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Users className="w-4 h-4" />
                  <span>Catadores</span>
                </div>
              </button>

              <button
                onClick={() => setActiveTab('rotas')}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-all font-semibold ${
                  activeTab === 'rotas'
                    ? 'bg-[#0071e7] text-white shadow-md shadow-blue-500/20'
                    : 'text-gray-700 hover:bg-gray-200/60'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <MapPin className="w-4 h-4" />
                  <span>Rotas</span>
                </div>
              </button>

              <button
                onClick={() => setActiveTab('relatorios')}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-all font-semibold ${
                  activeTab === 'relatorios'
                    ? 'bg-[#0071e7] text-white shadow-md shadow-blue-500/20'
                    : 'text-gray-700 hover:bg-gray-200/60'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <BarChart3 className="w-4 h-4" />
                  <span>Relatórios</span>
                </div>
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setActiveTab('restaurante')}
                className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl transition-all font-semibold ${
                  activeTab === 'restaurante'
                    ? 'bg-[#0071e7] text-white shadow-md shadow-blue-500/20'
                    : 'text-gray-700 hover:bg-gray-200/60'
                }`}
              >
                <Utensils className="w-4 h-4" />
                <span>Restaurante / Estabelecimento</span>
              </button>

              <button
                onClick={() => setActiveTab('dashboard')}
                className="w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-gray-600 hover:bg-gray-200/60 transition-all font-medium mt-4 border border-gray-200"
              >
                <Building2 className="w-4 h-4 text-[#0071e7]" />
                <span>Painel Operacional LICES</span>
              </button>
            </>
          )}
        </nav>

        {/* Tip Box for Generator Mode */}
        {isGeneratorMode && (
          <div className="bg-gradient-to-br from-blue-50 to-emerald-50 border border-blue-100 rounded-2xl p-4 space-y-2">
            <div className="flex items-center space-x-2 text-[#006a62] font-bold text-xs uppercase tracking-wide">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span>Sustentabilidade</span>
            </div>
            <p className="text-xs text-gray-600 leading-relaxed font-medium">
              Ajude Recife a ser mais sustentável. Registre seus resíduos recicláveis e acompanhe as metas mensais do seu estabelecimento!
            </p>
          </div>
        )}
      </div>

      {/* Operational Status Box at bottom */}
      <div className="pt-6 border-t border-gray-200/80">
        <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">
          STATUS OPERACIONAL
        </div>
        <div className="flex items-center space-x-2 text-xs font-bold text-gray-700">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span>Central 156 Online</span>
        </div>
      </div>
    </aside>
  );
};
