// Seleciona o botão e o corpo da página
const botao = document.getElementById('btn-interativo');
const corpo = document.body;

// Adiciona um evento de clique
botao.addEventListener('click', () => {
    // Alterna uma classe no CSS para mudar as cores
    corpo.classList.toggle('dark-mode');
    
    // Altera o texto do botão para avisar o usuário
    if (corpo.classList.contains('dark-mode')) {
        botao.innerText = "Modo Claro";
        corpo.style.backgroundColor = "#222";
        corpo.style.color = "#fff";
    } else {
        botao.innerText = "Modo Noturno";
        corpo.style.backgroundColor = "#f4f4f4";
        corpo.style.color = "#333";
    }
});

// Comentário: Esse script permite que o usuário escolha 
// como prefere ler o seu trabalho, tornando o site interativo!