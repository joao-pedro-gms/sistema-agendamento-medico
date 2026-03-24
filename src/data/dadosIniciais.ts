// =============================================================================
// DADOS INICIAIS — Mock Data
// =============================================================================
// Em um sistema real, esses dados viriam de uma API (banco de dados).
// Por enquanto, usamos dados "mockados" (inventados) para simular o sistema.
// Esses dados são o estado inicial do App.tsx quando a aplicação carrega.
// =============================================================================

import type { IConsulta, IMedico } from '../types'

// -----------------------------------------------------------------------------
// Lista de Médicos — exibida na Sidebar
// -----------------------------------------------------------------------------
export const medicosIniciais: IMedico[] = [
  {
    id: 1,
    nome: 'Dr. Ricardo Mendes',
    especialidade: 'Cardiologia',
    crm: 'CRM/SP 54321',
  },
  {
    id: 2,
    nome: 'Dra. Ana Lima',
    especialidade: 'Pediatria',
    crm: 'CRM/SP 67890',
  },
  {
    id: 3,
    nome: 'Dr. Carlos Souza',
    especialidade: 'Ortopedia',
    crm: 'CRM/SP 11223',
  },
  {
    id: 4,
    nome: 'Dra. Patrícia Oliveira',
    especialidade: 'Dermatologia',
    crm: 'CRM/SP 44556',
  },
]

// -----------------------------------------------------------------------------
// Lista de Consultas — estado inicial do App.tsx
// -----------------------------------------------------------------------------
// Distribuição: 5 agendadas, 3 concluídas, 2 canceladas
// Isso permite ver todos os estados funcionando na dashboard desde o início.
export const consultasIniciais: IConsulta[] = [
  // --- Consultas Agendadas (status: 'agendada') ---
  {
    id: 1,
    paciente: 'João da Silva',
    medico: 'Dr. Ricardo Mendes',
    especialidade: 'Cardiologia',
    data: '25/03/2025',
    horario: '08:00',
    status: 'agendada',
  },
  {
    id: 2,
    paciente: 'Maria Souza',
    medico: 'Dra. Ana Lima',
    especialidade: 'Pediatria',
    data: '25/03/2025',
    horario: '09:30',
    status: 'agendada',
  },
  {
    id: 3,
    paciente: 'Pedro Costa',
    medico: 'Dr. Carlos Souza',
    especialidade: 'Ortopedia',
    data: '26/03/2025',
    horario: '10:00',
    status: 'agendada',
  },
  {
    id: 4,
    paciente: 'Fernanda Rocha',
    medico: 'Dra. Patrícia Oliveira',
    especialidade: 'Dermatologia',
    data: '26/03/2025',
    horario: '14:00',
    status: 'agendada',
  },
  {
    id: 5,
    paciente: 'Lucas Martins',
    medico: 'Dr. Ricardo Mendes',
    especialidade: 'Cardiologia',
    data: '27/03/2025',
    horario: '15:30',
    status: 'agendada',
  },

  // --- Consultas Concluídas (status: 'concluida') ---
  {
    id: 6,
    paciente: 'Ana Paula Ferreira',
    medico: 'Dra. Ana Lima',
    especialidade: 'Pediatria',
    data: '20/03/2025',
    horario: '08:30',
    status: 'concluida',
  },
  {
    id: 7,
    paciente: 'Roberto Lima',
    medico: 'Dr. Carlos Souza',
    especialidade: 'Ortopedia',
    data: '21/03/2025',
    horario: '11:00',
    status: 'concluida',
  },
  {
    id: 8,
    paciente: 'Juliana Pereira',
    medico: 'Dra. Patrícia Oliveira',
    especialidade: 'Dermatologia',
    data: '22/03/2025',
    horario: '13:00',
    status: 'concluida',
  },

  // --- Consultas Canceladas (status: 'cancelada') ---
  {
    id: 9,
    paciente: 'Carlos Eduardo',
    medico: 'Dr. Ricardo Mendes',
    especialidade: 'Cardiologia',
    data: '18/03/2025',
    horario: '16:00',
    status: 'cancelada',
  },
  {
    id: 10,
    paciente: 'Beatriz Santos',
    medico: 'Dra. Ana Lima',
    especialidade: 'Pediatria',
    data: '19/03/2025',
    horario: '09:00',
    status: 'cancelada',
  },
]
