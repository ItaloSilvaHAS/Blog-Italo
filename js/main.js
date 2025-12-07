/* ============================================
   BLOG ACADÊMICO - ÍTALO SILVA DOS SANTOS
   JavaScript Principal
   ============================================ */

   /* ============================================
   MANIPULAÇÃO DA NAVEGAÇÃO
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    // Marca o link ativo na navegação
    marcarLinkAtivo();
});

/**
 * Marca o link de navegação correspondente à página atual
 */
function marcarLinkAtivo() {
    const paginaAtual = window.location.pathname.split('/').pop() || 'index.html';
    const links = document.querySelectorAll('nav a');
    
    links.forEach(link => {
        const href = link.getAttribute('href');
        if (href === paginaAtual || (paginaAtual === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}

/* ============================================
   FUNÇÕES AUXILIARES
   ============================================ */

/**
 * Formata uma data para o padrão brasileiro
 * @param {string} dataISO - Data no formato ISO (YYYY-MM-DD)
 * @returns {string} Data formatada (DD de Mês de YYYY)
 */
function formatarData(dataISO) {
    const meses = [
        'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
        'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
    ];
    
    const data = new Date(dataISO);
    const dia = data.getDate();
    const mes = meses[data.getMonth()];
    const ano = data.getFullYear();
    
    return `${dia} de ${mes} de ${ano}`;
}
