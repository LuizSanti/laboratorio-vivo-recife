import React from 'react';
import { Search, Mic, LogIn, Sun, Moon, Accessibility, ArrowRight } from 'lucide-react';

interface TopBarProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  fontScale: 'sm' | 'md' | 'lg' | 'xl';
  setFontScale: (scale: 'sm' | 'md' | 'lg' | 'xl') => void;
  isHighContrast: boolean;
  setIsHighContrast: (hc: boolean) => void;
  onOpenLoginModal: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  searchQuery,
  setSearchQuery,
  fontScale,
  setFontScale,
  isHighContrast,
  setIsHighContrast,
  onOpenLoginModal,
}) => {

  const cycleFontScale = (direction: 'up' | 'down' | 'reset') => {
    if (direction === 'reset') {
      setFontScale('md');
      return;
    }
    const scales: ('sm' | 'md' | 'lg' | 'xl')[] = ['sm', 'md', 'lg', 'xl'];
    const currentIndex = scales.indexOf(fontScale);
    if (direction === 'up' && currentIndex < scales.length - 1) {
      setFontScale(scales[currentIndex + 1]);
    } else if (direction === 'down' && currentIndex > 0) {
      setFontScale(scales[currentIndex - 1]);
    }
  };

  return (
    <header className="w-full bg-[#0071e7] text-white shadow-sm transition-all duration-200">
      {/* Top Accessibility Bar */}
      <div className="bg-[#005cbd] text-xs font-medium px-4 py-1.5 flex flex-wrap items-center justify-between border-b border-blue-400/30">
        <div className="flex items-center space-x-3 text-blue-100 overflow-x-auto py-0.5">
          <a href="#main-nav" className="hover:text-white transition-colors whitespace-nowrap flex items-center gap-1">
            <span className="bg-white/20 text-white rounded px-1 text-[10px]">1</span> Ir para Menu
          </a>
          <a href="#search-input" className="hover:text-white transition-colors whitespace-nowrap flex items-center gap-1">
            <span className="bg-white/20 text-white rounded px-1 text-[10px]">2</span> Ir para Buscador
          </a>
          <a href="#footer-section" className="hover:text-white transition-colors whitespace-nowrap flex items-center gap-1">
            <span className="bg-white/20 text-white rounded px-1 text-[10px]">3</span> Ir para Rodapé
          </a>
          <a href="#mapa-operacional" className="hover:text-white transition-colors whitespace-nowrap flex items-center gap-1">
            <span className="bg-white/20 text-white rounded px-1 text-[10px]">4</span> Ir para o Mapa do Site
          </a>
        </div>

        <div className="flex items-center space-x-3 ml-auto text-blue-100 pt-1 sm:pt-0">
          <button
            onClick={() => setIsHighContrast(!isHighContrast)}
            className="hover:text-white p-1 rounded transition-colors flex items-center gap-1"
            title="Alternar Alto Contraste"
            aria-label="Alto Contraste"
          >
            {isHighContrast ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>
          
          <div className="flex items-center space-x-1 border-x border-blue-400/30 px-2">
            <button
              onClick={() => cycleFontScale('up')}
              className={`hover:text-white px-1 font-bold ${fontScale === 'xl' ? 'text-white underline' : ''}`}
              title="Aumentar Fonte"
            >
              A+
            </button>
            <button
              onClick={() => cycleFontScale('reset')}
              className={`hover:text-white px-1 ${fontScale === 'md' ? 'text-white font-bold' : ''}`}
              title="Tamanho Normal"
            >
              A
            </button>
            <button
              onClick={() => cycleFontScale('down')}
              className={`hover:text-white px-1 ${fontScale === 'sm' ? 'text-white font-bold' : ''}`}
              title="Diminuir Fonte"
            >
              A-
            </button>
          </div>

          <button
            onClick={() => alert("Acessibilidade: Suporte a leitores de tela ativado. Atalhos numéricos 1-4 disponíveis.")}
            className="hover:text-white p-1 rounded transition-colors flex items-center"
            title="Acessibilidade VLibras / Leitor de Tela"
          >
            <Accessibility className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Conecta Recife Navbar */}
      <nav id="main-nav" className="bg-white text-gray-800 px-4 sm:px-8 py-3.5 flex flex-wrap items-center justify-between border-b border-gray-100 shadow-xs">
        {/* Brand Logo */}
        <div className="flex items-center space-x-2">
          <a href="#" className="flex items-baseline space-x-1 group">
            <span className="text-xl sm:text-2xl font-extrabold text-[#0071e7] tracking-tight group-hover:text-blue-700 transition-colors">
              conecta
            </span>
            <span className="text-xl sm:text-2xl font-extrabold text-[#005ebd] tracking-tight">
              Recife
            </span>
          </a>
        </div>

        {/* Links */}
        <div className="hidden lg:flex items-center space-x-6 text-sm font-semibold text-gray-700">
          <a href="#institucional" className="hover:text-[#0071e7] transition-colors py-1 border-b-2 border-transparent hover:border-[#0071e7]">
            Institucional
          </a>
          <a href="#ouvidoria" className="hover:text-[#0071e7] transition-colors py-1 border-b-2 border-transparent hover:border-[#0071e7]">
            Ouvidoria
          </a>
          <a href="#transparencia" className="hover:text-[#0071e7] transition-colors py-1 border-b-2 border-transparent hover:border-[#0071e7]">
            Portal da Transparência
          </a>
          <a href="#eventos" className="hover:text-[#0071e7] transition-colors py-1 border-b-2 border-transparent hover:border-[#0071e7]">
            Eventos
          </a>
          <a href="#mapa-operacional" className="hover:text-[#0071e7] transition-colors py-1 border-b-2 border-transparent hover:border-[#0071e7]">
            Mapa
          </a>
        </div>

        {/* Login Button */}
        <button
          onClick={onOpenLoginModal}
          className="flex items-center space-x-2 text-sm font-bold text-gray-800 hover:text-[#0071e7] px-3 py-1.5 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50/50 transition-all cursor-pointer"
        >
          <LogIn className="w-4 h-4 text-[#0071e7]" />
          <span>Entrar</span>
        </button>
      </nav>

      {/* Global Search Header Section */}
      <div className="bg-gradient-to-r from-[#0080ff] via-[#006bd6] to-[#0050aa] py-6 px-4 flex justify-center items-center shadow-inner">
        <div className="w-full max-w-2xl relative flex items-center">
          <input
            id="search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="O que você procura? (ex: Coletas, Catadores, Licenciamento, RPAs...)"
            className="w-full bg-white text-gray-800 placeholder-gray-400 pl-6 pr-24 py-3.5 rounded-full text-sm sm:text-base shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-300/50 transition-all"
          />
          <div className="absolute right-2 flex items-center space-x-1.5">
            <button
              type="button"
              onClick={() => {
                const terms = ['La Ursa', 'Rio Branco', 'João Silva', 'RPA 1', 'Papelão'];
                const randomTerm = terms[Math.floor(Math.random() * terms.length)];
                setSearchQuery(randomTerm);
              }}
              className="p-2 text-gray-400 hover:text-[#0071e7] transition-colors rounded-full hover:bg-gray-100"
              title="Pesquisa por voz / Sugestão rápida"
            >
              <Mic className="w-5 h-5" />
            </button>
            <button
              type="button"
              className="bg-[#0071e7] hover:bg-blue-700 text-white p-2.5 rounded-full shadow-md hover:shadow-lg transition-all flex items-center justify-center cursor-pointer"
              title="Pesquisar"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
