// =============================================================================
// COMPONENTE: Header
// =============================================================================
// Representa a barra de navegação no topo da página.
//
// HTML5: usa a tag semântica <header> — indica ao navegador e leitores de tela
// que esse bloco é o cabeçalho da página.
//
// Bootstrap: usa a classe "navbar" para criar uma barra de navegação responsiva.
// A classe "navbar-expand-lg" faz o menu colapsar em telas menores que lg (992px).
// =============================================================================

import './Header.css'

// Um componente React é uma função que retorna JSX (HTML "dentro" do JavaScript).
// Este componente não recebe Props (não precisa de dados externos).
function Header() {
  return (
    // <header> é a tag HTML5 semântica para o cabeçalho da página
    <header>
      {/*
        navbar          → cria a barra de navegação Bootstrap
        navbar-expand-lg → em telas grandes (≥992px) os itens ficam na horizontal
        navbar-dark     → texto e ícones brancos (para fundo escuro)
        bg-primary      → fundo na cor primária do Bootstrap (azul)
        shadow-sm       → sombra suave embaixo da navbar
      */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
        {/*
          container-fluid → o conteúdo ocupa toda a largura da tela,
          respeitando um padding interno padrão
        */}
        <div className="container-fluid">

          {/* Logo / Nome do sistema */}
          <a className="navbar-brand fw-bold fs-4" href="#">
            {/* d-flex align-items-center → alinha o ícone e o texto na horizontal */}
            <span className="d-flex align-items-center gap-2">
              <span>🏥</span>
              <span>MedAgenda</span>
            </span>
          </a>

          {/*
            navbar-toggler → botão hambúrguer que aparece em telas pequenas
            data-bs-toggle="collapse" → instrui o Bootstrap a colapsar/expandir
            data-bs-target="#navbarMenu" → aponta para o ID do menu a ser colapsado
          */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarMenu"
            aria-controls="navbarMenu"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/*
            collapse navbar-collapse → este bloco fica oculto em telas pequenas
            e aparece quando o botão hambúrguer é clicado
            O id="navbarMenu" precisa bater com o data-bs-target do botão acima
          */}
          <div className="collapse navbar-collapse" id="navbarMenu">
            {/* ms-auto → margin-start: auto → empurra os itens para a direita */}
            <ul className="navbar-nav ms-auto gap-2">
              <li className="nav-item">
                {/* active → indica a página atual; aria-current → acessibilidade */}
                <a className="nav-link active" aria-current="page" href="#">
                  Dashboard
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">Consultas</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">Médicos</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">Pacientes</a>
              </li>
            </ul>
          </div>

        </div>
      </nav>
    </header>
  )
}

export default Header
