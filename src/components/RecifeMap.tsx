import React, { useState } from 'react';
import { MapPin, AlertTriangle, Layers, Navigation, Info, Eye, CheckCircle2 } from 'lucide-react';
import { PontoCritico, Coleta } from '../types';

interface RecifeMapProps {
  coletas: Coleta[];
  pontosCriticos: PontoCritico[];
  onSelectColeta?: (coleta: Coleta) => void;
  onExpandMap?: () => void;
  isExpanded?: boolean;
}

export const RecifeMap: React.FC<RecifeMapProps> = ({
  coletas,
  pontosCriticos,
  onSelectColeta,
  onExpandMap,
  isExpanded = false
}) => {
  const [selectedRpaFilter, setSelectedRpaFilter] = useState<string>('Todas');
  const [activeLayer, setActiveLayer] = useState<'all' | 'coletas' | 'criticos'>('all');
  const [hoveredPoint, setHoveredPoint] = useState<string | null>(null);

  // Map coordinates representation for Recife neighborhoods
  const mapLocations = [
    { name: 'Recife Antigo', rpa: 'RPA 1', x: 72, y: 38, type: 'critico', title: 'Ponto Crítico - Acúmulo de Resíduos' },
    { name: 'Santo Amaro', rpa: 'RPA 1', x: 62, y: 32, type: 'coleta', title: 'Restaurante Rio Branco (12kg Plástico)' },
    { name: 'Boa Vista', rpa: 'RPA 1', x: 55, y: 40, type: 'coleta', title: 'La Ursa - Café (10kg Papelão)' },
    { name: 'Casa Amarela', rpa: 'RPA 3', x: 42, y: 22, type: 'ponto_reciclagem', title: 'PEV - Ponto de Entrega Voluntária' },
    { name: 'Espinheiro', rpa: 'RPA 3', x: 48, y: 30, type: 'coleta', title: 'Pizzaria Casa Amarela' },
    { name: 'Boa Viagem', rpa: 'RPA 6', x: 68, y: 75, type: 'coleta', title: 'Hotel Boa Viagem Soft (60kg Plástico/Papel)' },
    { name: 'Pina', rpa: 'RPA 6', x: 70, y: 58, type: 'ponto_reciclagem', title: 'Ecoponto Pina' },
    { name: 'Várzea', rpa: 'RPA 4', x: 22, y: 48, type: 'ponto_reciclagem', title: 'Cooperativa Recicle Várzea' }
  ];

  const filteredLocations = mapLocations.filter(loc => {
    if (selectedRpaFilter !== 'Todas' && loc.rpa !== selectedRpaFilter) return false;
    if (activeLayer === 'coletas' && loc.type !== 'coleta') return false;
    if (activeLayer === 'criticos' && loc.type !== 'critico') return false;
    return true;
  });

  return (
    <div className={`bg-white rounded-2xl border border-gray-200/90 shadow-sm overflow-hidden flex flex-col ${isExpanded ? 'h-[80vh]' : 'h-auto'}`}>
      {/* Map Header Controls */}
      <div className="p-4 border-b border-gray-100 flex flex-wrap items-center justify-between gap-3 bg-gray-50/50">
        <div className="flex items-center space-x-2">
          <div className="p-2 bg-blue-100 rounded-lg text-[#0071e7]">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 text-base">Mapa Operacional de Coletas e RPAs</h3>
            <p className="text-xs text-gray-500">Monitoramento georreferenciado em tempo real - Recife/PE</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Layer toggle */}
          <div className="flex bg-gray-200/80 p-0.5 rounded-lg text-xs font-semibold text-gray-700">
            <button
              onClick={() => setActiveLayer('all')}
              className={`px-2.5 py-1 rounded-md transition-all ${activeLayer === 'all' ? 'bg-white text-[#0071e7] shadow-xs' : 'hover:text-gray-900'}`}
            >
              Todos
            </button>
            <button
              onClick={() => setActiveLayer('coletas')}
              className={`px-2.5 py-1 rounded-md transition-all ${activeLayer === 'coletas' ? 'bg-white text-[#0071e7] shadow-xs' : 'hover:text-gray-900'}`}
            >
              Coletas
            </button>
            <button
              onClick={() => setActiveLayer('criticos')}
              className={`px-2.5 py-1 rounded-md transition-all ${activeLayer === 'criticos' ? 'bg-white text-[#0071e7] shadow-xs' : 'hover:text-gray-900'}`}
            >
              Alertas Críticos
            </button>
          </div>

          {onExpandMap && !isExpanded && (
            <button
              onClick={onExpandMap}
              className="px-3 py-1.5 bg-[#0071e7] hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Expandir Mapa</span>
            </button>
          )}
        </div>
      </div>

      {/* Map Graphic Canvas */}
      <div className="relative w-full h-80 sm:h-96 bg-[#dbeafe] overflow-hidden group select-none">
        {/* Stylized Recife Map Graphic Background */}
        <svg className="w-full h-full bg-[#e0f2fe]" viewBox="0 0 100 100" preserveAspectRatio="none">
          {/* River / Ocean Capibaribe SVG Curves */}
          <path
            d="M 0,20 Q 25,35 45,30 T 70,42 T 100,35 L 100,100 L 0,100 Z"
            fill="#7dd3fc"
            opacity="0.4"
          />
          <path
            d="M 10,0 Q 30,25 50,28 T 80,38 T 100,50 L 100,0 Z"
            fill="#bae6fd"
            opacity="0.6"
          />
          {/* Capibaribe River Stream */}
          <path
            d="M 0,45 C 30,50 40,30 65,38 C 75,41 85,38 100,42"
            fill="none"
            stroke="#0284c7"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M 50,28 C 55,35 60,36 70,38"
            fill="none"
            stroke="#0284c7"
            strokeWidth="2"
          />

          {/* RPA Region Polygon outlines */}
          <g opacity="0.35" stroke="#005cbd" strokeWidth="0.5" strokeDasharray="1,1">
            {/* RPA 1 Centro */}
            <polygon points="50,25 78,25 85,50 60,50" fill="#0071e7" />
            {/* RPA 2 Norte */}
            <polygon points="30,10 60,10 50,28 30,25" fill="#3b82f6" />
            {/* RPA 3 Noroeste */}
            <polygon points="10,10 30,10 30,35 10,35" fill="#60a5fa" />
            {/* RPA 6 Sul */}
            <polygon points="55,50 90,50 90,95 55,95" fill="#0284c7" />
          </g>

          {/* RPA Labels */}
          <text x="65" y="32" fontSize="3" fontWeight="bold" fill="#004080" opacity="0.7">RPA 1 (Centro)</text>
          <text x="35" y="18" fontSize="3" fontWeight="bold" fill="#004080" opacity="0.7">RPA 2 (Norte)</text>
          <text x="18" y="22" fontSize="3" fontWeight="bold" fill="#004080" opacity="0.7">RPA 3</text>
          <text x="68" y="70" fontSize="3" fontWeight="bold" fill="#004080" opacity="0.7">RPA 6 (Boa Viagem)</text>
        </svg>

        {/* Map Legend Overlay Card */}
        <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md p-2.5 rounded-xl border border-gray-200/80 shadow-md text-xs space-y-1.5 max-w-[180px] z-10">
          <div className="font-bold text-gray-800 text-[11px] uppercase tracking-wide border-b border-gray-100 pb-1">
            Legenda do Mapa
          </div>
          <div className="flex items-center space-x-2 text-gray-700">
            <span className="w-3 h-3 rounded-full bg-amber-500 border border-white shadow-xs"></span>
            <span className="text-[11px]">Pontos de Coleta</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-700">
            <span className="w-3 h-3 rounded-full bg-emerald-500 border border-white shadow-xs"></span>
            <span className="text-[11px]">Ecopontos / PEVs</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-700">
            <span className="w-3 h-3 rounded-full bg-red-500 border border-white shadow-xs animate-pulse"></span>
            <span className="text-[11px]">Alertas Críticos</span>
          </div>
        </div>

        {/* Efficiency Metric Side Overlay Card */}
        <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl border border-gray-200/80 shadow-lg text-center space-y-2 min-w-[140px] z-10">
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Eficiência de Coleta</span>
          <div className="text-2xl font-black text-[#0071e7] tracking-tight">83.3%</div>
          <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
            <div className="bg-[#0071e7] h-full rounded-full" style={{ width: '83.3%' }}></div>
          </div>
          <div className="pt-1 text-[11px] font-semibold text-gray-600 flex justify-between">
            <span>Resíduos: 2.32t</span>
            <span className="text-emerald-600">1.60t Reciclável</span>
          </div>
        </div>

        {/* Map Markers */}
        {filteredLocations.map((loc, idx) => {
          const isCritical = loc.type === 'critico';
          const isRecycling = loc.type === 'ponto_reciclagem';
          
          return (
            <div
              key={idx}
              style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-20 group/marker"
              onMouseEnter={() => setHoveredPoint(loc.title)}
              onMouseLeave={() => setHoveredPoint(null)}
            >
              {/* Pulse animation for critical or active */}
              <span
                className={`absolute inset-0 rounded-full animate-ping opacity-75 ${
                  isCritical ? 'bg-red-400' : isRecycling ? 'bg-emerald-400' : 'bg-amber-400'
                }`}
              ></span>

              {/* Marker Icon Pin */}
              <div
                className={`relative w-7 h-7 rounded-full flex items-center justify-center text-white shadow-md border-2 border-white transition-transform group-hover/marker:scale-125 ${
                  isCritical ? 'bg-red-600' : isRecycling ? 'bg-emerald-600' : 'bg-amber-500'
                }`}
              >
                {isCritical ? (
                  <AlertTriangle className="w-4 h-4" />
                ) : isRecycling ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  <MapPin className="w-4 h-4" />
                )}
              </div>

              {/* Tooltip on Hover */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover/marker:flex flex-col bg-gray-900 text-white text-xs font-semibold px-2.5 py-1.5 rounded-lg shadow-xl whitespace-nowrap z-30 pointer-events-none">
                <span>{loc.name} ({loc.rpa})</span>
                <span className="text-[10px] text-gray-300 font-normal">{loc.title}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Info Strip */}
      <div className="p-3 bg-gray-50 border-t border-gray-100 text-xs font-semibold text-gray-600 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Navigation className="w-4 h-4 text-[#0071e7]" />
          <span>Frotas monitoradas em 6 RPAs</span>
        </div>
        <span className="text-gray-400 text-[11px]">Última atualização do satélite: Há 2 min</span>
      </div>
    </div>
  );
};
