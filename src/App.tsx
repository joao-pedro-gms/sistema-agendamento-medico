// =============================================================================
// App.tsx — Componente Raiz da Aplicação
// =============================================================================
// Este é o componente mais importante do projeto. Ele:
//
//   1. Mantém o ESTADO GLOBAL da aplicação (o array de consultas)
//   2. CALCULA as estatísticas derivadas desse estado
//   3. Define as FUNÇÕES DE AÇÃO (concluir, cancelar)
//   4. Monta o LAYOUT com o grid responsivo do Bootstrap
//   5. DISTRIBUI dados e funções para os componentes filhos via Props
//
// Analogia: o App.tsx é como um "gerente" que tem todas as informações
// e distribui tarefas para cada departamento (componente).
// =============================================================================

// useState é um "hook" do React — uma função especial que cria um estado reativo.
// Quando o estado muda com setConsultas(), o React re-renderiza o componente
// e todos os seus filhos automaticamente.
import { useState } from 'react'

// Importamos os tipos TypeScript que criamos
import type { IConsulta, IEstatisticas } from './types'

// Importamos os dados iniciais (mock data)
import { consultasIniciais, medicosIniciais } from './data/dadosIniciais'

// Importamos todos os componentes filhos
import Header from './components/Header/Header'
import Sidebar from './components/Sidebar/Sidebar'
import Dashboard from './components/Dashboard/Dashboard'
import ListaConsultas from './components/ListaConsultas/ListaConsultas'
import Footer from './components/Footer/Footer'

// CSS personalizados
import './App.css'

// =============================================================================
// Componente principal
// =============================================================================
function App() {

  // ---------------------------------------------------------------------------
  // ESTADO — useState<IConsulta[]>
  // ---------------------------------------------------------------------------
  // useState recebe o valor inicial e retorna um array com 2 itens:
  //   [valorAtual, funçãoParaAtualizar]
  //
  // Usamos desestruturação: const [a, b] = [1, 2] → a=1, b=2
  //
  // O tipo <IConsulta[]> diz ao TypeScript que este estado é um array de IConsulta.
  // Se tentarmos fazer setConsultas("texto"), o TypeScript vai mostrar um erro.
  const [consultas, setConsultas] = useState<IConsulta[]>(consultasIniciais)

  // ---------------------------------------------------------------------------
  // ESTATÍSTICAS DERIVADAS — calculadas a partir do estado
  // ---------------------------------------------------------------------------
  // NÃO usamos um useState separado para as estatísticas.
  // Elas são recalculadas a cada render a partir do array 'consultas'.
  //
  // Por que isso é melhor do que ter um estado separado?
  //   → Sem risco de inconsistência (os dois estados ficarem dessincronizados)
  //   → Mais simples e legível
  //   → O React re-renderiza sempre que 'consultas' muda, então os cálculos
  //     já rodam automaticamente com os dados mais recentes.
  //
  // .filter() retorna um novo array com os itens que passam no teste da função.
  // .length  retorna o número de itens desse array filtrado.
  const estatisticas: IEstatisticas = {
    totalConsultas: consultas.length,
    agendadas:      consultas.filter((c) => c.status === 'agendada').length,
    concluidas:     consultas.filter((c) => c.status === 'concluida').length,
    canceladas:     consultas.filter((c) => c.status === 'cancelada').length,
  }

  // ---------------------------------------------------------------------------
  // FUNÇÃO: handleConcluir
  // ---------------------------------------------------------------------------
  // Atualiza o status de uma consulta para 'concluida'.
  //
  // setConsultas recebe uma função (prev => ...) em vez do valor diretamente.
  // Isso garante que usamos SEMPRE a versão mais recente do estado,
  // evitando bugs em atualizações rápidas/concorrentes.
  //
  // .map() percorre cada item e retorna um NOVO array:
  //   - Se o id bate → retorna uma cópia com o status alterado: { ...c, status: '...' }
  //   - Caso contrário → retorna o item sem modificação: c
  //
  // O operador spread { ...c } cria uma cópia do objeto c.
  // Nunca modificamos o objeto original (imutabilidade — princípio do React).
  const handleConcluir = (id: number) => {
    setConsultas((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, status: 'concluida' } : c
      )
    )
  }

  // ---------------------------------------------------------------------------
  // FUNÇÃO: handleCancelar
  // ---------------------------------------------------------------------------
  // Mesma lógica do handleConcluir, mas atualiza para 'cancelada'.
  const handleCancelar = (id: number) => {
    setConsultas((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, status: 'cancelada' } : c
      )
    )
  }

  // ---------------------------------------------------------------------------
  // RENDERIZAÇÃO (JSX)
  // ---------------------------------------------------------------------------
  // O componente retorna JSX — uma mistura de HTML e JavaScript.
  // As chaves {} permitem inserir expressões JavaScript dentro do HTML.
  return (
    // Fragment (<>) → envolve múltiplos elementos sem criar um elemento extra no DOM
    <>
      {/* Navbar no topo — não recebe Props */}
      <Header />

      {/*
        Container do Bootstrap:
        container-fluid → ocupa toda a largura com padding lateral padrão
        flex-grow-1     → ocupa o espaço vertical disponível (empurra footer para baixo)
        p-0             → remove o padding do container (a sidebar e o main têm seus próprios)
      */}
      <div className="container-fluid flex-grow-1 p-0">

        {/*
          Bootstrap Grid — Layout assimétrico
          row   → inicia uma linha do grid (obrigatório para usar col-*)
          g-0   → sem gap entre sidebar e conteúdo (eles têm seus próprios paddings)
          min-h → garante que a linha ocupe toda a altura disponível
        */}
        <div className="row g-0 min-vh-content">

          {/*
            SIDEBAR — as classes col-12 col-lg-3 estão no próprio componente Sidebar.
            col-12   → ocupa 12/12 colunas (100%) no mobile (empilha)
            col-lg-3 → ocupa 3/12 colunas (~25%) em telas ≥992px (lado a lado)
          */}
          <Sidebar medicos={medicosIniciais} />

          {/*
            CONTEÚDO PRINCIPAL — col-12 col-lg-9
            col-12  → 12/12 no mobile
            col-lg-9 → 9/12 (~75%) no desktop
          */}
          <main className="col-12 col-lg-9">

            {/*
              Dashboard recebe as estatísticas calculadas.
              Toda vez que handleConcluir ou handleCancelar for chamado,
              o estado muda → React re-renderiza → estatisticas são recalculadas
              → Dashboard recebe os novos números → contadores atualizam.
            */}
            <Dashboard estatisticas={estatisticas} />

            {/*
              ListaConsultas recebe:
              - consultas: o array completo (para exibir e filtrar)
              - onConcluir/onCancelar: as funções deste componente (prop drilling)
            */}
            <ListaConsultas
              consultas={consultas}
              onConcluir={handleConcluir}
              onCancelar={handleCancelar}
            />

          </main>
        </div>
      </div>

      {/* Rodapé com identificação do aluno */}
      <Footer />
    </>
  )
}

export default App
