// =============================================================================
// COMPONENTE: CardContador
// =============================================================================
// Este é um componente REUTILIZÁVEL — o mesmo componente é usado 4 vezes no
// Dashboard, cada vez com Props diferentes (título, valor, cor, ícone).
//
// Reutilização é um dos princípios fundamentais do React: em vez de copiar
// e colar 4 cards iguais, criamos um componente genérico e passamos dados
// diferentes via Props.
// =============================================================================

import type { ICardContadorProps } from '../../types'

// O componente recebe as 4 Props definidas em ICardContadorProps
function CardContador({ titulo, valor, cor, icone }: ICardContadorProps) {
  return (
    /*
      Bootstrap Cards: estrutura de card com sombra e bordas arredondadas.

      h-100         → card ocupa 100% da altura da coluna (alinha cards diferentes)
      border-0      → remove a borda padrão do card Bootstrap
      shadow-sm     → sombra suave para dar profundidade
      border-start  → adiciona borda colorida na lateral esquerda do card
      border-4      → espessura da borda lateral
      border-${cor} → cor dinâmica: a variável `cor` vira parte da classe CSS.
                      Ex: cor='primary' → classe 'border-primary'
                      Isso é uma TEMPLATE LITERAL do JavaScript: `texto ${variavel}`
    */
    <div className={`card h-100 border-0 shadow-sm border-start border-4 border-${cor}`}>
      <div className="card-body d-flex align-items-center gap-3">

        {/*
          Ícone em círculo colorido
          bg-${cor}-subtle → fundo suave na cor escolhida (ex: bg-primary-subtle)
          text-${cor}      → texto na cor escolhida
        */}
        <div className={`card-icone rounded-circle bg-${cor}-subtle text-${cor}`}>
          <span role="img" aria-label={titulo}>{icone}</span>
        </div>

        {/* Texto: título e número */}
        <div>
          {/* Título do contador — ex: "Total de Consultas" */}
          <p className="card-titulo text-muted mb-1">{titulo}</p>

          {/*
            Valor numérico — ex: 10
            Esse número é passado via Props e foi CALCULADO no App.tsx.
            Toda vez que uma consulta mudar de status, o React re-renderiza
            e esse número atualiza automaticamente.
          */}
          <h2 className={`card-valor text-${cor} mb-0`}>{valor}</h2>
        </div>

      </div>
    </div>
  )
}

export default CardContador
