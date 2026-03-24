// =============================================================================
// COMPONENTE: CardConsulta
// =============================================================================
// Representa um card individual de consulta na lista.
// Este componente é responsável por:
//   1. Exibir os dados da consulta (paciente, médico, data, etc.)
//   2. Mostrar o status com uma badge colorida
//   3. Chamar as funções onConcluir/onCancelar quando o usuário clica nos botões
//
// FLUXO DE DADOS (importante entender):
//   App.tsx (estado) → ListaConsultas → CardConsulta → botão clicado
//                                                      → chama onConcluir(id)
//                                                      → volta para App.tsx
//                                                      → setConsultas atualiza
//                                                      → React re-renderiza tudo
//                                                      → Dashboard atualiza
// =============================================================================

import type { ICardConsultaProps } from '../../types'
import type { StatusConsulta } from '../../types'

// ---
// Função auxiliar: retorna a classe Bootstrap da badge conforme o status
// Manter lógica auxiliar FORA do componente principal é uma boa prática.
// ---
function getBadgeClass(status: StatusConsulta): string {
  // Objeto de mapeamento: status → classe CSS
  const mapa: Record<StatusConsulta, string> = {
    agendada:  'bg-warning text-dark',  // amarelo
    concluida: 'bg-success',            // verde
    cancelada: 'bg-danger',             // vermelho
  }
  return mapa[status]
}

// Função auxiliar: retorna o texto em português para exibir na badge
function getStatusLabel(status: StatusConsulta): string {
  const mapa: Record<StatusConsulta, string> = {
    agendada:  'Agendada',
    concluida: 'Concluída',
    cancelada: 'Cancelada',
  }
  return mapa[status]
}

// ---
// Componente principal
// ---
function CardConsulta({ consulta, onConcluir, onCancelar }: ICardConsultaProps) {
  // Verificamos se a consulta ainda permite ações (só se estiver 'agendada')
  const podeAgir = consulta.status === 'agendada'

  return (
    /*
      Bootstrap Card com borda lateral colorida conforme o status:
      - agendada  → borda amarela (warning)
      - concluida → borda verde (success)
      - cancelada → borda vermelha (danger)

      Usamos um objeto de mapeamento + acesso direto ao status atual.
    */
    <div className={`card mb-3 shadow-sm border-start border-4 ${
      consulta.status === 'agendada'  ? 'border-warning'  :
      consulta.status === 'concluida' ? 'border-success' :
      'border-danger'
    }`}>
      <div className="card-body">

        {/* Linha superior: nome do paciente + badge de status */}
        <div className="d-flex justify-content-between align-items-start mb-2">

          {/* Nome do paciente em destaque */}
          <h6 className="card-title mb-0 fw-semibold">
            <span className="me-2">👤</span>
            {consulta.paciente}
          </h6>

          {/*
            Badge de status — a classe muda dinamicamente via função getBadgeClass()
            badge → estiliza como etiqueta pequena e arredondada (Bootstrap)
          */}
          <span className={`badge ${getBadgeClass(consulta.status)}`}>
            {getStatusLabel(consulta.status)}
          </span>

        </div>

        {/*
          Informações secundárias em grid Bootstrap:
          row-cols-2 → 2 colunas (médico+especialidade | data+horário)
          Em mobile (< sm) vira uma coluna só (col-12 implícito)
        */}
        <div className="row row-cols-1 row-cols-sm-2 g-1 mb-3">

          <div className="col">
            {/* text-muted → cinza claro para o label */}
            <small className="text-muted d-block">Médico</small>
            <span className="fw-medium">{consulta.medico}</span>
          </div>

          <div className="col">
            <small className="text-muted d-block">Especialidade</small>
            <span className="fw-medium">{consulta.especialidade}</span>
          </div>

          <div className="col">
            <small className="text-muted d-block">Data</small>
            <span className="fw-medium">
              <span className="me-1">📅</span>{consulta.data}
            </span>
          </div>

          <div className="col">
            <small className="text-muted d-block">Horário</small>
            <span className="fw-medium">
              <span className="me-1">🕐</span>{consulta.horario}
            </span>
          </div>

        </div>

        {/*
          Botões de ação — só aparecem se o status for 'agendada' (podeAgir === true)
          Usamos renderização condicional: {condição && <JSX>}
          Se condição for false, o JSX não é renderizado.
        */}
        {podeAgir && (
          <div className="d-flex gap-2 flex-wrap">

            {/*
              Botão "Concluir":
              - btn btn-sm btn-success → botão verde pequeno Bootstrap
              - onClick → função executada ao clicar
              - () => onConcluir(consulta.id) → arrow function que chama a função
                passada pelo pai com o ID desta consulta específica

              Por que arrow function? Se escrevêssemos onClick={onConcluir(consulta.id)},
              a função seria chamada IMEDIATAMENTE ao renderizar (não ao clicar).
              Com () => ..., ela só é chamada quando o botão for clicado.
            */}
            <button
              className="btn btn-sm btn-success"
              onClick={() => onConcluir(consulta.id)}
            >
              ✅ Concluir
            </button>

            {/* Botão "Cancelar": btn-outline-danger → vermelho com borda */}
            <button
              className="btn btn-sm btn-outline-danger"
              onClick={() => onCancelar(consulta.id)}
            >
              ❌ Cancelar
            </button>

          </div>
        )}

      </div>
    </div>
  )
}

export default CardConsulta
