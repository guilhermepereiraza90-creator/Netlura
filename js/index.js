document.addEventListener('DOMContentLoaded', () => {
    const profileLinks = document.querySelectorAll('.profile a');

    profileLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const img = link.querySelector('img');
            const name = link.querySelector('p').textContent;

            localStorage.setItem('perfilAtivoNome', name);
            localStorage.setItem('perfilAtivoImagem', img.src);
        });
    });
});