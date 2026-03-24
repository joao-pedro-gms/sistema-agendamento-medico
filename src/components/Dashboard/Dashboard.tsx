// =============================================================================
// COMPONENTE: Dashboard
// =============================================================================
// Exibe os 4 cards de contadores dinâmicos do sistema.
//
// HTML5: usa a tag semântica <section> — indica uma seção temática da página
// com um título próprio (neste caso, "Visão Geral").
//
// Bootstrap Grid: os 4 cards ficam em linha no desktop e empilhados no mobile.
//   row-cols-1        → 1 card por linha (padrão mobile)
//   row-cols-sm-2     → 2 cards por linha a partir de 576px (tablet pequeno)
//   row-cols-xl-4     → 4 cards por linha a partir de 1200px (desktop largo)
// =============================================================================

import type { IDashboardProps } from '../../types'
import CardContador from './CardContador'
import './Dashboard.css'

// Recebe as estatísticas já calculadas pelo App.tsx via Props
function Dashboard({ estatisticas }: IDashboardProps) {
  return (
    // <section> com aria-labelledby aponta para o título da seção (acessibilidade)
    <section className="dashboard-section" aria-labelledby="dashboard-titulo">

      {/* Título da seção */}
      <div className="dashboard-header">
        <h4 id="dashboard-titulo" className="dashboard-titulo">
          <span className="me-2">📊</span>
          Visão Geral
        </h4>
        <small className="text-muted">Atualizado em tempo real</small>
      </div>

      {/*
        Bootstrap Grid para os 4 cards:

        row           → inicia uma linha do grid
        g-3           → gap (espaçamento) entre as colunas e linhas = 3 (16px)
        row-cols-1    → 1 card por linha no mobile
        row-cols-sm-2 → 2 cards por linha no tablet (≥576px)
        row-cols-xl-4 → 4 cards por linha no desktop largo (≥1200px)
      */}
      <div className="row g-3 row-cols-1 row-cols-sm-2 row-cols-xl-4">

        {/*
          Cada coluna usa col → Bootstrap define a largura automaticamente
          baseado no row-cols-* definido no pai.

          Cada CardContador recebe suas Props:
          - titulo: texto descritivo
          - valor:  número das estatísticas (vem do App.tsx)
          - cor:    classe Bootstrap de cor
          - icone:  emoji
        */}
        <div className="col">
          <CardContador
            titulo="Total de Consultas"
            valor={estatisticas.totalConsultas}
            cor="primary"
            icone="📅"
          />
        </div>

        <div className="col">
          <CardContador
            titulo="Agendadas"
            valor={estatisticas.agendadas}
            cor="warning"
            icone="⏳"
          />
        </div>

        <div className="col">
          <CardContador
            titulo="Concluídas"
            valor={estatisticas.concluidas}
            cor="success"
            icone="✅"
          />
        </div>

        <div className="col">
          <CardContador
            titulo="Canceladas"
            valor={estatisticas.canceladas}
            cor="danger"
            icone="❌"
          />
        </div>

      </div>
    </section>
  )
}

export default Dashboard
