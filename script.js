/*
 * Scroll Animation
 * As caixas começam fora da tela (definido no CSS) e deslizam para o
 * centro quando o topo delas passa de 80% da altura da janela.
 * Ao rolar de volta para cima, elas saem de novo.
 */

const boxes = document.querySelectorAll('.box')

// Confere as caixas a cada rolagem e uma vez ao carregar a página
window.addEventListener('scroll', checkBoxes)

checkBoxes()

function checkBoxes() {
    // Linha de disparo: 4/5 (80%) da altura visível da janela
    const triggerBottom = window.innerHeight / 5 * 4

    boxes.forEach(box => {
        // Distância do topo da caixa até o topo da janela
        const boxTop = box.getBoundingClientRect().top

        // Passou da linha: mostra; senão, esconde
        if(boxTop < triggerBottom) {
            box.classList.add('show')
        } else {
            box.classList.remove('show')
        }
    })
}
