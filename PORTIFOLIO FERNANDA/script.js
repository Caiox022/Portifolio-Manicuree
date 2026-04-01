// Menu Mobile
document.addEventListener('DOMContentLoaded', function() {
    const menuBtn = document.querySelector('.menu-mobile');
    const navMenu = document.querySelector('nav ul');
    
    if(menuBtn) {
        menuBtn.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
    
    // Fechar menu ao clicar em link
    document.querySelectorAll('nav ul li a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
    
    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});

// Galeria com filtros (você adiciona suas fotos aqui)
const fotos = [
    // Substitua pelos seus links de imagem reais
    // Exemplo:
    // { categoria: 'gel', url: 'caminho/para/sua-foto1.jpg', descricao: 'Alongamento em gel rosê' },
    // { categoria: 'arte', url: 'caminho/para/sua-foto2.jpg', descricao: 'Nail art floral' },
];

// Se não houver fotos, mostrar mensagem
function carregarGaleria() {
    const grid = document.getElementById('galeriaGrid');
    if(!grid) return;
    
    if(fotos.length === 0) {
        grid.innerHTML = `
            <div class="galeria-item" style="grid-column: 1/-1; text-align: center; padding: 40px;">
                <div class="placeholder-img">
                    <i class="fas fa-images"></i>
                    <p>Em breve mais fotos!<br>Enquanto isso, veja tudo no <a href="https://www.instagram.com/fernandacristina.studio" target="_blank">Instagram</a></p>
                </div>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = '';
    fotos.forEach(foto => {
        const item = document.createElement('div');
        item.className = `galeria-item ${foto.categoria}`;
        item.innerHTML = `<img src="${foto.url}" alt="${foto.descricao}">`;
        grid.appendChild(item);
    });
}

// Filtro da galeria
function initFiltros() {
    const botoes = document.querySelectorAll('.filtro-btn');
    if(!botoes.length) return;
    
    botoes.forEach(btn => {
        btn.addEventListener('click', () => {
            // Atualizar botão ativo
            botoes.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filtro = btn.dataset.filter;
            const itens = document.querySelectorAll('.galeria-item');
            
            itens.forEach(item => {
                if(filtro === 'all' || item.classList.contains(filtro)) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

carregarGaleria();
initFiltros();