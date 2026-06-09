// Seleciona o botão de alternância
const botoesAlternar = document.getElementById('theme-toggle');

// Verifica se o usuário já tinha uma preferência salva anteriormente
const temaSalvo = localStorage.getItem('theme');

// Se o tema salvo for escuro, aplica a classe logo ao carregar a página
if (temaSalvo === 'dark') {
    document.body.classList.add('dark-mode');
}

// Adiciona o evento de clique ao botão
botoesAlternar.addEventListener('click', () => {
    // Alterna a classe .dark-mode no body
    document.body.classList.toggle('dark-mode');
    
    // Verifica se o modo escuro está ativo para salvar a preferência
    if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
    } else {
        localStorage.setItem('theme', 'light');
    }
});