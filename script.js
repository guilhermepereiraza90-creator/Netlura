// Script para alternar entre dark e light mode
document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Verifica se há um tema salvo no localStorage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        body.classList.add('light-mode');
        themeToggle.innerHTML = '☀️'; // Ícone para light mode
    } else {
        themeToggle.innerHTML = '🌙'; // Ícone para dark mode
    }

    // Evento de clique no botão
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('light-mode');

        // Atualiza o ícone do botão e salva no localStorage
        if (body.classList.contains('light-mode')) {
            themeToggle.innerHTML = '☀️'; // Ícone para light mode
            localStorage.setItem('theme', 'light');
        } else {
            themeToggle.innerHTML = '🌙'; // Ícone para dark mode
            localStorage.setItem('theme', 'dark');
        }
    });
});