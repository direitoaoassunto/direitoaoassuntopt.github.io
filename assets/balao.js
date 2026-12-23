// Encolhe o balão até à largura da linha mais comprida do texto
const balao = document.querySelector('.balao');

function ajustarBalao() {
    balao.style.width = '';
    const texto = document.createRange();
    texto.selectNodeContents(balao);
    const linhas = [...texto.getClientRects()];
    const largura = Math.max(...linhas.map(l => l.right)) - Math.min(...linhas.map(l => l.left));
    const estilo = getComputedStyle(balao);
    const margens = parseFloat(estilo.paddingLeft) + parseFloat(estilo.paddingRight)
                  + parseFloat(estilo.borderLeftWidth) + parseFloat(estilo.borderRightWidth);
    balao.style.width = Math.ceil(largura + margens) + 'px';
}

ajustarBalao();
document.fonts.ready.then(ajustarBalao);  // outra vez, já com o tipo de letra certo
addEventListener('resize', ajustarBalao);
