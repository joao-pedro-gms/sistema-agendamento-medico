// =============================================================================
// COMPONENTE: ListaConsultas
// =============================================================================
// Renderiza a lista completa de consultas, agrupadas por status.
//
// HTML5: usa a tag semântica <section> — seção da página com título próprio.
//
// Este componente:
//   1. Recebe o array de consultas e as funções de ação via Props
//   2. Delega a renderização de cada consulta para o CardConsulta
//   3. Exibe um filtro de status no topo
// =============================================================================

import { useState } from 'react'
import type { IListaConsultasProps, StatusConsulta } from '../../types'
import CardConsulta from './CardConsulta'
import './ListaConsultas.css'

// Tipo para o filtro (inclui 'todas' além dos status)
type FiltroStatus = StatusConsulta | 'todas'

function ListaConsultas({ consultas, onConcluir, onCancelar }: IListaConsultasProps) {
  // ---
  // Estado local do filtro — pertence APENAS a este componente.
  // Nem o App.tsx, nem outros componentes precisam saber qual filtro está ativo.
  // Por isso não sobe para o App.tsx (boa prática: estado local quando possível).
  // ---
  const [filtro, setFiltro] = useState<FiltroStatus>('todas')

  // Filtra as consultas conforme o filtro selecionado
  // .filter() retorna um NOVO array (não modifica o original)
  const consultasFiltradas = filtro === 'todas'
    ? consultas
    : consultas.filter((c) => c.status === filtro)

  return (
    // <section> com aria-labelledby aponta para o título da seção
    <section className="lista-section" aria-labelledby="lista-titulo">

      {/* Cabeçalho com título e total de resultados */}
      <div className="lista-header">
        <div>
          <h4 id="lista-titulo" className="lista-titulo">
            <span className="me-2">📋</span>
            Lista de Consultas
          </h4>
          {/* Exibe quantas consultas estão visíveis com o filtro atual */}
          <small className="text-muted">
            {consultasFiltradas.length} de {consultas.length} consultas
          </small>
        </div>
      </div>

      {/*
        Botões de filtro usando o componente de botão-grupo do Bootstrap.
        btn-group → agrupa botões visualmente.
        Cada botão chama setFiltro() ao ser clicado, atualizando o estado local.
        O botão ativo recebe classe adicional dependendo do filtro selecionado.
      */}
      <div className="lista-filtros">
        <div className="btn-group btn-group-sm flex-wrap" role="group" aria-label="Filtro de status">

          {/* Botão "Todas" */}
          <button
            type="button"
            // Classe condicional: se filtro === 'todas', adiciona 'active'
            className={`btn ${filtro === 'todas' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setFiltro('todas')}
          >
            Todas ({consultas.length})
          </button>

          {/* Botão "Agendadas" */}
          <button
            type="button"
            className={`btn ${filtro === 'agendada' ? 'btn-warning' : 'btn-outline-warning'}`}
            onClick={() => setFiltro('agendada')}
          >
            ⏳ Agendadas ({consultas.filter(c => c.status === 'agendada').length})
          </button>

          {/* Botão "Concluídas" */}
          <button
            type="button"
            className={`btn ${filtro === 'concluida' ? 'btn-success' : 'btn-outline-success'}`}
            onClick={() => setFiltro('concluida')}
          >
            ✅ Concluídas ({consultas.filter(c => c.status === 'concluida').length})
          </button>

          {/* Botão "Canceladas" */}
          <button
            type="button"
            className={`btn ${filtro === 'cancelada' ? 'btn-danger' : 'btn-outline-danger'}`}
            onClick={() => setFiltro('cancelada')}
          >
            ❌ Canceladas ({consultas.filter(c => c.status === 'cancelada').length})
          </button>

        </div>
      </div>

      {/* Lista de cards de consultas */}
      <div className="lista-cards">
        {/*
          Renderização condicional com operador ternário:
          Se não há consultas filtradas, mostra uma mensagem.
          Caso contrário, mapeia cada consulta para um CardConsulta.
        */}
        {consultasFiltradas.length === 0 ? (
          // Mensagem de lista vazia
          <div className="lista-vazia text-center text-muted py-5">
            <p className="fs-1">🗂️</p>
            <p>Nenhuma consulta encontrada para este filtro.</p>
          </div>
        ) : (
          // .map() transforma cada consulta em um componente CardConsulta
          consultasFiltradas.map((consulta) => (
            <CardConsulta
              key={consulta.id}         // chave única obrigatória em listas React
              consulta={consulta}       // passa os dados da consulta
              onConcluir={onConcluir}   // passa a função do App.tsx para baixo
              onCancelar={onCancelar}   // idem
            />
          ))
        )}
      </div>

    </section>
  )
}

export default ListaConsultas
