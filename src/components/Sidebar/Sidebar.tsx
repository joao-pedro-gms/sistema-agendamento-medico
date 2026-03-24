// =============================================================================
// COMPONENTE: Sidebar
// =============================================================================
// Representa a coluna lateral da página com a lista de médicos disponíveis.
//
// HTML5: usa a tag semântica <aside> — indica conteúdo complementar ao
// conteúdo principal (não é a parte central da página, mas é relacionado).
//
// Bootstrap: usa o sistema de grid para definir a largura.
// A largura deste componente é controlada pelo componente pai (App.tsx):
//   col-12 col-lg-3 → ocupa 12 colunas (tela inteira) no mobile
//                      e 3 colunas em telas grandes (≥992px)
// =============================================================================

// Importamos a interface ISidebarProps do arquivo de tipos que criamos
import type { ISidebarProps } from '../../types'
import './Sidebar.css'

// O componente recebe Props tipadas pela interface ISidebarProps
// Desestruturamos diretamente: { medicos } em vez de props.medicos
function Sidebar({ medicos }: ISidebarProps) {
  return (
    // <aside> é a tag HTML5 semântica para conteúdo lateral/complementar
    // col-12     → 100% da largura no mobile (empilhado)
    // col-lg-3   → 3/12 colunas (~25%) em telas ≥992px (ao lado do conteúdo)
    <aside className="col-12 col-lg-3 sidebar">

      {/* Título da seção lateral */}
      <div className="sidebar-header">
        <h5 className="sidebar-title">
          <span className="me-2">👨‍⚕️</span>
          Médicos
        </h5>
      </div>

      {/* Lista de médicos */}
      <ul className="list-unstyled sidebar-list">
        {/*
          .map() percorre cada médico do array e retorna um elemento JSX.
          A prop "key" é OBRIGATÓRIA em listas React: ela ajuda o React a
          identificar qual item mudou, foi adicionado ou removido.
          Sempre use um identificador único (id) como key, nunca o índice.
        */}
        {medicos.map((medico) => (
          <li key={medico.id} className="sidebar-item">
            {/* Ícone e nome */}
            <div className="sidebar-item-header">
              <span className="sidebar-avatar">
                {/* Pega a primeira letra do nome como avatar */}
                {medico.nome.charAt(0)}
              </span>
              <div>
                {/* Nome do médico */}
                <p className="sidebar-nome">{medico.nome}</p>
                {/* Especialidade — badge Bootstrap */}
                <span className="badge bg-primary-subtle text-primary-emphasis sidebar-badge">
                  {medico.especialidade}
                </span>
              </div>
            </div>
            {/* CRM — em menor destaque */}
            <p className="sidebar-crm">{medico.crm}</p>
          </li>
        ))}
      </ul>

      {/* Rodapé da sidebar com total de médicos */}
      <div className="sidebar-footer">
        <small className="text-muted">
          {/* Template literal do JavaScript: `${variavel}` dentro de backticks */}
          {medicos.length} médico{medicos.length !== 1 ? 's' : ''} cadastrado{medicos.length !== 1 ? 's' : ''}
        </small>
      </div>

    </aside>
  )
}

export default Sidebar
