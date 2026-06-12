// 1. Efeito Matrix Rain (Chuva de Dados no fundo)
const canvas = document.getElementById('matrix-rain');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

const chars = '01ECHOTECAGRINHO播种收获土地$%^&*()_+={}[]|;:<>,?/~`';
const charArray = chars.split('');
const fontSize = 12;
const columns = canvas.width / fontSize;
const drops = Array.from({ length: Math.floor(columns) }, () => Math.random() * canvas.height / fontSize);

function drawMatrix() {
    ctx.fillStyle = 'rgba(2, 5, 2, 0.1)'; // Fade out suave
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#22c55e30'; // Verde eco semi-transparente
    ctx.font = fontSize + 'px JetBrains Mono';

    for (let i = 0; i < drops.length; i++) {
        const text = charArray[Math.floor(Math.random() * charArray.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
}
setInterval(drawMatrix, 50);


// 2. Barra de Progresso do Scroll
window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    document.getElementById('progress-bar').style.width = progress + '%';
});


// 3. Navbar Efeito Scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('bg-cyber-950/90', 'backdrop-blur-xl', 'border-neutral-800/50');
    } else {
        navbar.classList.remove('bg-cyber-950/90', 'backdrop-blur-xl', 'border-neutral-800/50');
    }
});


// 4. Menu Mobile
const mobileBtn = document.getElementById('mobile-btn');
const mobileMenu = document.getElementById('mobile-menu');
const menuIcon = document.getElementById('menu-icon');

mobileBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    menuIcon.setAttribute('icon', mobileMenu.classList.contains('hidden') ? 'lucide:menu' : 'lucide:x');
});

document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        menuIcon.setAttribute('icon', 'lucide:menu');
    });
});


// 5. Reveal on Scroll (Aparecer ao rolar)
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


// 6. Contadores Animados
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.counted) {
            entry.target.dataset.counted = 'true';
            const target = parseInt(entry.target.dataset.target);
            const suffix = entry.target.querySelector('span') ? entry.target.querySelector('span').outerHTML : '';
            let current = 0;
            const increment = target / 60;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                entry.target.innerHTML = Math.floor(current) + suffix;
            }, 25);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));


// 7. Animação das Barras de Dados
const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const width = entry.target.dataset.width;
            setTimeout(() => { entry.target.style.width = width; }, 500);
        }
    });
}, { threshold: 0.3 });

document.querySelectorAll('.bar-fill').forEach(bar => barObserver.observe(bar));


// 8. Abas Interativas (Tabs)
function openTab(tabId) {
    // Esconde todos os conteúdos
    document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
    // Remove classe ativa de todos os botões
    document.querySelectorAll('.tab-btn').forEach(el => {
        el.classList.remove('active');
        el.classList.add('text-neutral-500');
    });
    // Mostra o conteúdo selecionado
    document.getElementById(tabId).classList.add('active');
    // Ativa o botão clicado
    const btnId = 'btn-' + tabId.split('-')[1];
    document.getElementById(btnId).classList.add('active');
    document.getElementById(btnId).classList.remove('text-neutral-500');
}

// Expõe a função globalmente para poder ser usada no onclick do HTML
window.openTab = openTab;


// 9. Toast Notification
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-msg');
    toastMsg.textContent = message;
    toast.classList.remove('translate-y-20', 'opacity-0', 'pointer-events-none');
    toast.classList.add('translate-y-0', 'opacity-100');
    
    setTimeout(() => {
        toast.classList.add('translate-y-20', 'opacity-0', 'pointer-events-none');
        toast.classList.remove('translate-y-0', 'opacity-100');
    }, 4000);
}

// Expõe a função globalmente
window.showToast = showToast;


// 10. Efeito de Digitação no Hero (Simulação de terminal)
const typingText = document.getElementById('typing-text');
const commands = [
    '$ iniciar --sintese futuro mst agricultura',
    '> Compilando dados do solo paranaense...',
    '> Módulos de reforma agrária carregados.',
    '> Produção familiar: ONLINE.',
    '> Sistema ECHOTECH pronto. ☘️'
];
let cmdIndex = 0;
let charIndex = 0;

function typeCommand() {
    const currentCmd = commands[cmdIndex];
    if (charIndex < currentCmd.length) {
        typingText.textContent += currentCmd.charAt(charIndex);
        charIndex++;
        setTimeout(typeCommand, 30 + Math.random() * 30);
    } else {
        cmdIndex++;
        charIndex = 0;
        if (cmdIndex < commands.length) {
            typingText.textContent += '\n';
            setTimeout(typeCommand, 500);
        }
    }
}

// Inicia a digitação após 1.5 segundos
setTimeout(typeCommand, 1500);