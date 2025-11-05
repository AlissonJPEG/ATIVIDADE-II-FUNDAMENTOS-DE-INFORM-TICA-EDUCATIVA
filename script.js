// Espera o documento HTML ser completamente carregado
document.addEventListener('DOMContentLoaded', function() {

    // Seleciona todos os elementos com a classe '.flashcard'
    const flashcards = document.querySelectorAll('.flashcard');

    // Para cada flashcard encontrado...
    flashcards.forEach(card => {
        
        // Função para "virar" o card
        function flipCard() {
            card.classList.toggle('is-flipped');
        }

        // Adiciona um "ouvinte" de clique
        card.addEventListener('click', flipCard);

        // Adiciona um "ouvinte" de teclado para acessibilidade
        card.addEventListener('keydown', (event) => {
            // Verifica se a tecla pressionada foi "Enter" ou "Espaço"
            if (event.key === 'Enter' || event.key === ' ') {
                // Previne o comportamento padrão (como rolar a página com a barra de espaço)
                event.preventDefault();
                flipCard();
            }
        });
    });

});