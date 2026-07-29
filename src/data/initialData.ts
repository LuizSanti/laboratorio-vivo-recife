import { Coleta, Catador, Estabelecimento, PontoCritico, ImpactoAmbientalStats } from '../types';

export const INITIAL_COLETAS: Coleta[] = [
  {
    id: 'COL-101',
    local: 'La Ursa - Café',
    endereco: 'Rua Alfândega, 35 - Recife Antigo',
    material: 'Papelão',
    pesoKg: 10,
    sacos: 3,
    status: 'Aguardando',
    rpa: 'RPA 1',
    dataHora: '2026-07-29 08:30',
    catadorNome: 'Aguardando Atribuição',
    observacoes: 'Material prensado e limpo em frente ao estabelecimento.'
  },
  {
    id: 'COL-102',
    local: 'Restaurante Rio Branco',
    endereco: 'Av. Rio Branco, 155 - Recife Antigo',
    material: 'Plástico',
    pesoKg: 12,
    sacos: 4,
    status: 'Em Coleta',
    rpa: 'RPA 1',
    dataHora: '2026-07-29 09:15',
    catadorId: 'CAT-01',
    catadorNome: 'João Silva',
    previsaoChegada: '10:00',
    observacoes: 'Garrafas PET e embalagens plásticas descartáveis.'
  },
  {
    id: 'COL-103',
    local: 'Mercado de São José',
    endereco: 'Praça Dom Vital, s/n - São José',
    material: 'Vidro',
    pesoKg: 45,
    sacos: 8,
    status: 'Em Rota',
    rpa: 'RPA 1',
    dataHora: '2026-07-29 07:45',
    catadorId: 'CAT-03',
    catadorNome: 'Carlos Santos',
    previsaoChegada: '10:30',
    observacoes: 'Garrafas de vidro acondicionadas em caixas de papelão.'
  },
  {
    id: 'COL-104',
    local: 'Pizzaria Casa Amarela',
    endereco: 'Rua Arraial, 210 - Casa Amarela',
    material: 'Papelão e Vidro',
    pesoKg: 28,
    sacos: 5,
    status: 'Concluída',
    rpa: 'RPA 3',
    dataHora: '2026-07-29 08:00',
    catadorId: 'CAT-02',
    catadorNome: 'Maria Oliveira',
    observacoes: 'Coleta finalizada com sucesso. Recibo emitido.'
  },
  {
    id: 'COL-105',
    local: 'Hotel Boa Viagem Soft',
    endereco: 'Av. Conselheiro Aguiar, 1200 - Boa Viagem',
    material: 'Plástico e Papel',
    pesoKg: 60,
    sacos: 10,
    status: 'Em Coleta',
    rpa: 'RPA 6',
    dataHora: '2026-07-29 09:00',
    catadorId: 'CAT-01',
    catadorNome: 'João Silva',
    previsaoChegada: '11:15'
  },
  {
    id: 'COL-106',
    local: 'Empório Derby',
    endereco: 'Praça do Derby, 45 - Derby',
    material: 'Metal/Alumínio',
    pesoKg: 18,
    sacos: 3,
    status: 'Aguardando',
    rpa: 'RPA 2',
    dataHora: '2026-07-29 09:30'
  },
  {
    id: 'COL-107',
    local: 'Bistrô Poço da Panela',
    endereco: 'Rua do Chacon, 88 - Poço da Panela',
    material: 'Orgânico',
    pesoKg: 35,
    sacos: 4,
    status: 'Em Rota',
    rpa: 'RPA 3',
    dataHora: '2026-07-29 09:10',
    catadorId: 'CAT-03',
    catadorNome: 'Carlos Santos'
  }
];

export const INITIAL_CATADORES: Catador[] = [
  {
    id: 'CAT-01',
    nome: 'João Silva',
    cpf: '000.000.000-01',
    telefone: '(81) 98888-0001',
    status: 'Ativo',
    totalColetas: 42,
    rpaAtuacao: 'RPA 1, RPA 6',
    cooperativa: 'CoopRecicle Centro'
  },
  {
    id: 'CAT-02',
    nome: 'Maria Oliveira',
    cpf: '000.000.000-02',
    telefone: '(81) 98888-0002',
    status: 'Ativo',
    totalColetas: 38,
    rpaAtuacao: 'RPA 3, RPA 2',
    cooperativa: 'CoopCatadores Zona Norte'
  },
  {
    id: 'CAT-03',
    nome: 'Carlos Santos',
    cpf: '000.000.000-03',
    telefone: '(81) 98888-0003',
    status: 'Rota',
    totalColetas: 25,
    rpaAtuacao: 'RPA 1, RPA 4',
    cooperativa: 'CoopRecicle Centro'
  },
  {
    id: 'CAT-04',
    nome: 'Ana Souza',
    cpf: '000.000.000-04',
    telefone: '(81) 98888-0004',
    status: 'Ativo',
    totalColetas: 51,
    rpaAtuacao: 'RPA 5, RPA 6',
    cooperativa: 'EcoRecife Sul'
  }
];

export const INITIAL_ESTABELECIMENTO: Estabelecimento = {
  nome: 'Armazém Rio Branco',
  cnpj: '00.000.000/0000-00',
  responsavel: 'Nome do gestor',
  telefone: '(81) 99777-1234',
  endereco: 'Av. Rio Branco, 155 - Recife Antigo',
  rpa: 'RPA 1',
  tipoNegocio: 'Restaurante / Alimentos'
};

export const INITIAL_IMPACTO: ImpactoAmbientalStats = {
  aguaEconomizadaLitros: 1200,
  arvoresPreservadas: 4,
  co2EvitadoKg: 185,
  metaReciclagemPercent: 66
};

export const INITIAL_PONTOS_CRITICOS: PontoCritico[] = [
  {
    id: 'PC-01',
    bairro: 'Recife Antigo',
    rpa: 'RPA 1',
    nivelGravidade: 'Crítico',
    descricao: 'Acúmulo crítico detectado próximo à Av. Alfredo Lisboa. Equipe de triagem emergencial acionada.',
    coordenadas: { x: 35, y: 42 },
    equipeAtribuida: 'Equipe Alfa (Catadores RPA 1)'
  },
  {
    id: 'PC-02',
    bairro: 'Santo Amaro',
    rpa: 'RPA 1',
    nivelGravidade: 'Médio',
    descricao: 'Concentração de resíduos recicláveis pós-feira gastronômica.',
    coordenadas: { x: 45, y: 38 }
  },
  {
    id: 'PC-03',
    bairro: 'Boa Viagem',
    rpa: 'RPA 6',
    nivelGravidade: 'Baixo',
    descricao: 'Ponto voluntário de entrega com 80% da capacidade preenchida.',
    coordenadas: { x: 50, y: 70 }
  }
];

export const RPAS_RECIFE = [
  { id: 'Todas', nome: 'Todas as RPAs' },
  { id: 'RPA 1', nome: 'RPA 1 - Centro (Recife Antigo, Santo Amaro, Boa Vista)' },
  { id: 'RPA 2', nome: 'RPA 2 - Norte (Arruda, Campo Grande, Encruzilhada)' },
  { id: 'RPA 3', nome: 'RPA 3 - Noroeste (Casa Amarela, Tamarineira, Poço da Panela)' },
  { id: 'RPA 4', nome: 'RPA 4 - Oeste (Caxangá, Várzea, Iputinga)' },
  { id: 'RPA 5', nome: 'RPA 5 - Sudoeste (Afogados, Areias, Tejipió)' },
  { id: 'RPA 6', nome: 'RPA 6 - Sul (Boa Viagem, Pina, Imbiribeira)' }
];
