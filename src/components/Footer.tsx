import React from 'react';
import { Accessibility, HelpCircle, MessageSquare } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer id="footer-section" className="w-full bg-[#f8f9fa] border-t border-gray-200/80 mt-12 py-8 px-4 sm:px-8 text-gray-600 text-xs">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Logo and Copyright */}
        <div className="flex flex-col sm:flex-row items-center space-y-1 sm:space-y-0 sm:space-x-3 text-center sm:text-left">
          <div className="flex items-baseline space-x-1 font-black">
            <span className="text-base text-[#0071e7]">conecta</span>
            <span className="text-base text-[#005ebd]">Recife</span>
          </div>
          <span className="hidden sm:inline text-gray-300">|</span>
          <span className="font-medium text-gray-500">
            © 2026 Prefeitura do Recife - Todos os direitos reservados.
          </span>
        </div>

        {/* Links */}
        <div className="flex items-center space-x-6 font-bold text-gray-600">
          <a href="#privacidade" className="hover:text-[#0071e7] transition-colors">
            Privacidade
          </a>
          <a href="#contato" className="hover:text-[#0071e7] transition-colors">
            Contato
          </a>
          <a href="#acessibilidade" className="hover:text-[#0071e7] transition-colors">
            Acessibilidade
          </a>
        </div>
      </div>

      {/* Floating Action Button at Bottom Right */}
      <div className="fixed bottom-5 right-5 flex flex-col space-y-2.5 z-40">
        <button
          onClick={() => alert("Central de Atendimento 156 do Recife - Atendimento 24h acionado.")}
          className="w-12 h-12 bg-[#00e676] hover:bg-emerald-500 text-white rounded-full shadow-xl flex items-center justify-center transition-all hover:scale-110 cursor-pointer"
          title="Atendimento Central 156 / WhatsApp Recife"
        >
          <MessageSquare className="w-6 h-6 fill-current" />
        </button>
        <button
          onClick={() => alert("Menu de Acessibilidade VLibras e Leitor de Tela")}
          className="w-12 h-12 bg-[#0071e7] hover:bg-blue-700 text-white rounded-full shadow-xl flex items-center justify-center transition-all hover:scale-110 cursor-pointer"
          title="Acessibilidade VLibras"
        >
          <Accessibility className="w-6 h-6" />
        </button>
      </div>
    </footer>
  );
};
