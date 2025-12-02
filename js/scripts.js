// ===========================
// SCRIPT PRINCIPAL
// ===========================

console.log('✅ Gulp - Automatização de Tarefas');
console.log('Tarefas executadas:');
console.log('1. Compilação SASS');
console.log('2. Compressão de Imagens');
console.log('3. Minificação de JavaScript');

// Função para exibir mensagem de carregamento
function showLoadingMessage() {
    const gallery = document.querySelector('.gallery');
    if (gallery) {
        console.log('Galeria carregada com sucesso!');
    }
}

// Função para animar itens
function animateItems() {
    const items = document.querySelectorAll('.gallery-item');
    items.forEach((item, index) => {
        setTimeout(() => {
            item.style.opacity = '1';
        }, index * 100);
    });
}

// Event listener para quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM carregado');
    showLoadingMessage();
    animateItems();
});

// Função para validação
function validateGallery() {
    const images = document.querySelectorAll('.gallery-item img');
    console.log(`Total de imagens carregadas: ${images.length}`);
    return images.length > 0;
}

// Executar validação
window.addEventListener('load', function() {
    console.log('Página completamente carregada');
    const isValid = validateGallery();
    if (isValid) {
        console.log('✅ Galeria validada com sucesso!');
    }
});
