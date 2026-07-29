import React, { useState } from 'react';
import { X, LogIn, ShieldCheck, User, Building, Landmark } from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectRole: (role: string) => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onSelectRole }) => {
  if (!isOpen) return null;

  const [cpfOrCnpj, setCpfOrCnpj] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSelectRole('Servidor LICES');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
      <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden border border-gray-100 p-6 space-y-6">
        <div className="flex justify-between items-center border-b border-gray-100 pb-4">
          <div className="flex items-center space-x-2">
            <span className="text-xl font-black text-[#0071e7]">conecta</span>
            <span className="text-xl font-black text-[#005cbd]">Recife</span>
          </div>
          <button onClick={onClose} className="p-1 text-gray-400 hover:text-gray-700">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="text-center space-y-1">
          <h2 className="text-xl font-extrabold text-gray-900">Acessar Conta LICES</h2>
          <p className="text-xs text-gray-500">Entre com sua credencial municipal ou de gerador comercial</p>
        </div>

        {/* Quick Profiles Selection */}
        <div className="grid grid-cols-3 gap-2 text-center text-xs font-bold">
          <button
            onClick={() => { onSelectRole('Servidor LICES'); onClose(); }}
            className="p-3 bg-blue-50 hover:bg-blue-100 text-[#0071e7] rounded-2xl border border-blue-200 transition-all flex flex-col items-center space-y-1 cursor-pointer"
          >
            <Landmark className="w-5 h-5" />
            <span>Servidor</span>
          </button>

          <button
            onClick={() => { onSelectRole('Gerador Comercial'); onClose(); }}
            className="p-3 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-2xl border border-emerald-200 transition-all flex flex-col items-center space-y-1 cursor-pointer"
          >
            <Building className="w-5 h-5" />
            <span>Empresa</span>
          </button>

          <button
            onClick={() => { onSelectRole('Catador Credenciado'); onClose(); }}
            className="p-3 bg-amber-50 hover:bg-amber-100 text-amber-800 rounded-2xl border border-amber-200 transition-all flex flex-col items-center space-y-1 cursor-pointer"
          >
            <User className="w-5 h-5" />
            <span>Catador</span>
          </button>
        </div>

        <div className="relative flex py-1 items-center">
          <div className="flex-grow border-t border-gray-200"></div>
          <span className="flex-shrink mx-4 text-xs font-bold text-gray-400 uppercase">ou informe seus dados</span>
          <div className="flex-grow border-t border-gray-200"></div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-600 mb-1">CPF, CNPJ ou Matrícula</label>
            <input
              type="text"
              value={cpfOrCnpj}
              onChange={(e) => setCpfOrCnpj(e.target.value)}
              placeholder="000.000.000-00"
              required
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#0071e7]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-600 mb-1">Senha de Acesso</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#0071e7]"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#0071e7] hover:bg-blue-700 text-white font-extrabold text-sm py-3.5 rounded-xl shadow-md transition-all cursor-pointer flex items-center justify-center space-x-2"
          >
            <LogIn className="w-4 h-4" />
            <span>Entrar no Portal Conecta Recife</span>
          </button>
        </form>
      </div>
    </div>
  );
};
