// =============================================================================
// TIPOS E INTERFACES — Sistema de Agendamento Médico
// =============================================================================
// TypeScript usa "interfaces" para descrever o formato/contrato de um objeto.
// Isso evita erros em tempo de execução: se você tentar passar um dado errado,
// o TypeScript reclama na hora que você está escrevendo o código.
// =============================================================================

// -----------------------------------------------------------------------------
// TIPO LITERAL — StatusConsulta
// -----------------------------------------------------------------------------
// "type" define um apelido para um tipo. Aqui usamos UNION TYPE (|), que significa
// "pode ser UM desses valores". Se você tentar usar outro valor, como 'pendente',
// o TypeScript vai mostrar um erro imediatamente.
export type StatusConsulta = 'agendada' | 'concluida' | 'cancelada'

// -----------------------------------------------------------------------------
// INTERFACE — IConsulta
// -----------------------------------------------------------------------------
// Representa os dados completos de uma consulta médica no sistema.
// Por convenção, interfaces em TypeScript são prefixadas com "I" (de Interface).
// Cada propriedade tem um nome e um tipo definido depois dos dois pontos (:).
export interface IConsulta {
  id: number           // identificador único de cada consulta
  paciente: string     // nome do paciente
  medico: string       // nome do médico responsável
  especialidade: string // ex: Cardiologia, Pediatria
  data: string         // formato: 'DD/MM/AAAA'
  horario: string      // formato: 'HH:MM'
  status: StatusConsulta // usa o tipo que definimos acima (agendada | concluida | cancelada)
}

// -----------------------------------------------------------------------------
// INTERFACE — IMedico
// -----------------------------------------------------------------------------
// Representa os dados de um médico exibidos na Sidebar (coluna lateral).
export interface IMedico {
  id: number
  nome: string
  especialidade: string
  crm: string // registro profissional do médico
}

// -----------------------------------------------------------------------------
// INTERFACE — IEstatisticas
// -----------------------------------------------------------------------------
// Guarda os números calculados para os cards do Dashboard.
// Esses valores são DERIVADOS do array de consultas (calculados via .filter()),
// não são armazenados em um useState separado.
export interface IEstatisticas {
  totalConsultas: number
  agendadas: number
  concluidas: number
  canceladas: number
}

// =============================================================================
// INTERFACES DE PROPS — Contrato dos Componentes
// =============================================================================
// "Props" são os dados que um componente pai passa para um componente filho.
// Definir interfaces para Props garante que o componente receba exatamente
// o que ele precisa — nem mais, nem menos.
// =============================================================================

// Props do componente CardContador (card reutilizável do dashboard)
export interface ICardContadorProps {
  titulo: string  // ex: 'Total de Consultas'
  valor: number   // ex: 10
  cor: string     // classe Bootstrap: 'primary', 'success', 'danger', 'warning'
  icone: string   // emoji usado como ícone visual: ex: '📅'
}

// Props do componente Dashboard (recebe as estatísticas já calculadas)
export interface IDashboardProps {
  estatisticas: IEstatisticas
}

// Props do componente CardConsulta (um card individual da lista)
// Recebe a consulta para exibir E as funções de ação (onConcluir, onCancelar).
// As funções são passadas do App.tsx (que tem o estado) até o card.
// Isso se chama "prop drilling" — passar funções de cima para baixo.
export interface ICardConsultaProps {
  consulta: IConsulta
  onConcluir: (id: number) => void  // função que recebe o id e não retorna nada (void)
  onCancelar: (id: number) => void
}

// Props do componente ListaConsultas (recebe a lista + as funções de ação)
export interface IListaConsultasProps {
  consultas: IConsulta[]            // array de consultas (IConsulta[])
  onConcluir: (id: number) => void
  onCancelar: (id: number) => void
}

// Props do componente Sidebar (recebe a lista de médicos para exibir)
export interface ISidebarProps {
  medicos: IMedico[]
}
