export type StatusColeta = 'Aguardando' | 'Em Coleta' | 'Em Rota' | 'Concluída' | 'Cancelada';

export type TipoResiduo = 'Papelão' | 'Plástico' | 'Vidro' | 'Papel' | 'Metal/Alumínio' | 'Orgânico' | 'Eletrônico';

export type StatusCatador = 'Ativo' | 'Rota' | 'Inativo';

export interface Coleta {
  id: string;
  local: string;
  endereco: string;
  material: string;
  pesoKg: number;
  sacos?: number;
  status: StatusColeta;
  rpa: string; // e.g. "RPA 1", "RPA 2"
  dataHora: string;
  catadorId?: string;
  catadorNome?: string;
  previsaoChegada?: string;
  observacoes?: string;
}

export interface Catador {
  id: string;
  nome: string;
  cpf: string;
  telefone: string;
  status: StatusCatador;
  totalColetas: number;
  rpaAtuacao: string;
  cooperativa?: string;
}

export interface Estabelecimento {
  nome: string;
  cnpj: string;
  responsavel: string;
  telefone: string;
  endereco: string;
  rpa: string;
  tipoNegocio: string;
}

export interface PontoCritico {
  id: string;
  bairro: string;
  rpa: string;
  nivelGravidade: 'Baixo' | 'Médio' | 'Crítico';
  descricao: string;
  coordenadas: { x: number; y: number };
  equipeAtribuida?: string;
}

export interface ImpactoAmbientalStats {
  aguaEconomizadaLitros: number;
  arvoresPreservadas: number;
  co2EvitadoKg: number;
  metaReciclagemPercent: number;
}
