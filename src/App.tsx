import React, { useState } from 'react';
import { TopBar } from './components/TopBar';
import { Sidebar, ActiveTab } from './components/Sidebar';
import { DashboardView } from './components/DashboardView';
import { RestauranteView } from './components/RestauranteView';
import { SolicitacoesView } from './components/SolicitacoesView';
import { CatadoresView } from './components/CatadoresView';
import { RotasView } from './components/RotasView';
import { RelatoriosView } from './components/RelatoriosView';
import { Footer } from './components/Footer';
import { ColetaDetailModal } from './components/ColetaDetailModal';
import { LoginModal } from './components/LoginModal';
import { RecifeMap } from './components/RecifeMap';
import { 
  INITIAL_COLETAS, 
  INITIAL_CATADORES, 
  INITIAL_ESTABELECIMENTO, 
  INITIAL_IMPACTO, 
  INITIAL_PONTOS_CRITICOS 
} from './data/initialData';
import { Coleta, Catador, Estabelecimento, StatusColeta, ImpactoAmbientalStats } from './types';
import { X } from 'lucide-react';

export default function App() {
  // Application Data States
  const [coletas, setColetas] = useState<Coleta[]>(INITIAL_COLETAS);
  const [catadores, setCatadores] = useState<Catador[]>(INITIAL_CATADORES);
  const [estabelecimento, setEstabelecimento] = useState<Estabelecimento>(INITIAL_ESTABELECIMENTO);
  const [impactoStats, setImpactoStats] = useState<ImpactoAmbientalStats>(INITIAL_IMPACTO);
  const [pontosCriticos] = useState(INITIAL_PONTOS_CRITICOS);

  // Layout & UI Navigation States
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [fontScale, setFontScale] = useState<'sm' | 'md' | 'lg' | 'xl'>('md');
  const [isHighContrast, setIsHighContrast] = useState<boolean>(false);

  // Modal States
  const [selectedColeta, setSelectedColeta] = useState<Coleta | null>(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState<boolean>(false);
  const [isMapExpandedModalOpen, setIsMapExpandedModalOpen] = useState<boolean>(false);
  const [userRole, setUserRole] = useState<string>('Servidor LICES');

  // Handler: Update Coleta Status
  const handleUpdateColetaStatus = (id: string, newStatus: StatusColeta) => {
    setColetas((prev) =>
      prev.map((c) => {
        if (c.id === id) {
          return { ...c, status: newStatus };
        }
        return c;
      })
    );

    // If status updated to Concluída, update impact stats
    if (newStatus === 'Concluída') {
      setImpactoStats((prev) => ({
        ...prev,
        aguaEconomizadaLitros: prev.aguaEconomizadaLitros + 250,
        arvoresPreservadas: prev.arvoresPreservadas + 1,
        metaReciclagemPercent: Math.min(100, prev.metaReciclagemPercent + 5),
      }));
    }

    if (selectedColeta && selectedColeta.id === id) {
      setSelectedColeta((prev) => (prev ? { ...prev, status: newStatus } : null));
    }
  };

  // Handler: Assign Catador to Coleta
  const handleAssignCatador = (coletaId: string, catadorId: string, catadorNome: string) => {
    setColetas((prev) =>
      prev.map((c) => {
        if (c.id === coletaId) {
          return { ...c, catadorId, catadorNome, status: 'Em Coleta', previsaoChegada: '14:30' };
        }
        return c;
      })
    );

    if (selectedColeta && selectedColeta.id === coletaId) {
      setSelectedColeta((prev) =>
        prev
          ? {
              ...prev,
              catadorId,
              catadorNome,
              status: 'Em Coleta',
              previsaoChegada: '14:30',
            }
          : null
      );
    }
  };

  // Handler: Add Catador
  const handleAddCatador = (newCatadorData: Omit<Catador, 'id' | 'totalColetas'>) => {
    const newId = `CAT-0${catadores.length + 1}`;
    const newCatador: Catador = {
      ...newCatadorData,
      id: newId,
      totalColetas: 0,
    };
    setCatadores((prev) => [newCatador, ...prev]);
  };

  // Handler: Request New Collection from Restaurant/Establishment
  const handleRequestColeta = (data: {
    material: string;
    pesoKg: number;
    sacos: number;
    capacidadeLitros: number;
  }) => {
    const newColeta: Coleta = {
      id: `COL-${100 + coletas.length + 1}`,
      local: estabelecimento.nome,
      endereco: estabelecimento.endereco,
      material: data.material,
      pesoKg: data.pesoKg,
      sacos: data.sacos,
      status: 'Em Rota',
      rpa: estabelecimento.rpa,
      dataHora: new Date().toISOString().replace('T', ' ').substring(0, 16),
      catadorNome: 'João Silva',
      previsaoChegada: '14:30',
      observacoes: 'Solicitação direta do Portal do Gerador Comercial LICES.',
    };

    setColetas((prev) => [newColeta, ...prev]);
  };

  // Handler: Confirm Collection
  const handleConfirmColeta = (id: string) => {
    handleUpdateColetaStatus(id, 'Concluída');
    alert(`Coleta ${id} confirmada como concluída! Recibo digital MTR gerado.`);
  };

  const unreadCount = coletas.filter((c) => c.status === 'Aguardando').length;

  return (
    <div
      className={`min-h-screen bg-[#f8f9fa] text-[#191c1d] flex flex-col font-sans transition-all duration-200 ${
        isHighContrast ? 'high-contrast' : ''
      } font-scale-${fontScale}`}
    >
      {/* Top Bar with Accessibility Controls & Global Search */}
      <TopBar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        fontScale={fontScale}
        setFontScale={setFontScale}
        isHighContrast={isHighContrast}
        setIsHighContrast={setIsHighContrast}
        onOpenLoginModal={() => setIsLoginModalOpen(true)}
      />

      {/* Main Layout Body */}
      <div className="flex-1 w-full max-w-[1400px] mx-auto flex flex-col lg:flex-row">
        {/* Left Sidebar Menu */}
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          unreadCount={unreadCount}
        />

        {/* View Content Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0">
          {activeTab === 'dashboard' && (
            <DashboardView
              coletas={coletas}
              catadores={catadores}
              pontosCriticos={pontosCriticos}
              onSelectColeta={(c) => setSelectedColeta(c)}
              onAddCatador={handleAddCatador}
              onOpenMapModal={() => setIsMapExpandedModalOpen(true)}
              searchFilter={searchQuery}
            />
          )}

          {activeTab === 'restaurante' && (
            <RestauranteView
              estabelecimento={estabelecimento}
              onUpdateEstabelecimento={(est) => setEstabelecimento(est)}
              onRequestColeta={handleRequestColeta}
              impactoStats={impactoStats}
              todayColetas={coletas.filter(c => c.local === estabelecimento.nome)}
              onConfirmColeta={handleConfirmColeta}
            />
          )}

          {activeTab === 'solicitacoes' && (
            <SolicitacoesView
              coletas={coletas}
              onSelectColeta={(c) => setSelectedColeta(c)}
              onUpdateStatus={handleUpdateColetaStatus}
            />
          )}

          {activeTab === 'catadores' && (
            <CatadoresView
              catadores={catadores}
              onAddCatador={handleAddCatador}
            />
          )}

          {activeTab === 'rotas' && <RotasView />}

          {activeTab === 'relatorios' && <RelatoriosView />}
        </main>
      </div>

      {/* Footer */}
      <Footer />

      {/* Detail Modal */}
      <ColetaDetailModal
        coleta={selectedColeta}
        catadores={catadores}
        onClose={() => setSelectedColeta(null)}
        onUpdateStatus={handleUpdateColetaStatus}
        onAssignCatador={handleAssignCatador}
      />

      {/* Login Modal */}
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onSelectRole={(role) => setUserRole(role)}
      />

      {/* Fullscreen Map Modal */}
      {isMapExpandedModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-3xl w-full max-w-5xl h-[85vh] shadow-2xl flex flex-col overflow-hidden">
            <div className="p-4 bg-gray-900 text-white flex justify-between items-center">
              <span className="font-bold text-sm">Mapa Operacional Georreferenciado - Prefeitura do Recife</span>
              <button
                onClick={() => setIsMapExpandedModalOpen(false)}
                className="p-1 text-gray-300 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="flex-1 p-2 bg-gray-100">
              <RecifeMap
                coletas={coletas}
                pontosCriticos={pontosCriticos}
                onSelectColeta={(c) => {
                  setIsMapExpandedModalOpen(false);
                  setSelectedColeta(c);
                }}
                isExpanded={true}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
