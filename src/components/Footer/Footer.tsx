// =============================================================================
// COMPONENTE: Footer
// =============================================================================
// Rodapé da aplicação com identificação do aluno e da disciplina.
//
// HTML5: usa a tag semântica <address> — especificamente indicada pelo HTML5
// para informações de contato ou identificação do autor de um documento/seção.
// O trabalho exige que o rodapé use <address> com nome, data e disciplina.
// =============================================================================

import './Footer.css'

function Footer() {
  // Obtemos o ano atual dinamicamente com JavaScript
  // new Date() cria um objeto de data com a data/hora atual
  // .getFullYear() retorna o ano (ex: 2025)
  const anoAtual = new Date().getFullYear()

  return (
    <footer className="footer">
      {/*
        <address> é a tag HTML5 semântica para informações de identificação/contato.
        Requerida pelo enunciado do trabalho.
      */}
      <address className="footer-address">

        {/* Linha central com as informações obrigatórias */}
        <div className="footer-info">

          {/* Ícone decorativo */}
          <span className="footer-icon">🏥</span>

          {/* Bloco de texto com todas as informações */}
          <div className="footer-text">

            {/* Nome completo do aluno — obrigatório pelo trabalho */}
            <p className="footer-nome">
              <strong>João Pedro Guimarães de Morais e Silva</strong>
            </p>

            {/* Nome do projeto */}
            <p className="footer-projeto">
              Sistema de Agendamento Médico — Trabalho 2
            </p>

            {/* Disciplina e professor — obrigatório pelo trabalho */}
            <p className="footer-disciplina">
              Desenvolvimento de Software WEB &mdash; Prof. Alexandre Almeida
              &nbsp;|&nbsp; ADS1241 &mdash; {anoAtual}
            </p>

          </div>
        </div>

      </address>
    </footer>
  )
}

export default Footer
