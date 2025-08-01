// Efectos de partículas de corazones
function createHeartParticles() {
    const heartsContainer = document.createElement('div');
    heartsContainer.id = 'hearts-container';
    heartsContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1000;
    `;
    document.body.appendChild(heartsContainer);

    function createHeart() {
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.style.cssText = `
            position: absolute;
            font-size: ${Math.random() * 20 + 10}px;
            left: ${Math.random() * 100}%;
            animation: floatUp ${Math.random() * 3 + 2}s linear forwards;
            pointer-events: none;
        `;
        
        heartsContainer.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 5000);
    }

    // Crear corazones cada 3 segundos
    setInterval(createHeart, 3000);
}

// CSS para la animación de corazones
const heartStyles = document.createElement('style');
heartStyles.textContent = `
    @keyframes floatUp {
        0% {
            transform: translateY(100vh) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(-100px) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(heartStyles);

// Inicializar efectos cuando la página carga
document.addEventListener('DOMContentLoaded', function() {
    createHeartParticles();
    
    // Efecto de escritura para títulos
    const titles = document.querySelectorAll('h1, h2');
    titles.forEach(title => {
        const text = title.textContent;
        title.textContent = '';
        let i = 0;
        
        const typeWriter = () => {
            if (i < text.length) {
                title.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        };
        
        setTimeout(typeWriter, 500);
    });
    
    // Efecto de aparición gradual para párrafos
    const paragraphs = document.querySelectorAll('p');
    paragraphs.forEach((p, index) => {
        p.style.opacity = '0';
        p.style.transform = 'translateY(20px)';
        p.style.transition = 'all 0.6s ease';
        
        setTimeout(() => {
            p.style.opacity = '1';
            p.style.transform = 'translateY(0)';
        }, 1000 + (index * 200));
    });
});

// Función mejorada para la calculadora de amor
function calculateLove() {
    const name1 = document.getElementById('name1').value;
    const name2 = document.getElementById('name2').value;
    const loveResult = document.getElementById('love-result');

    if (name1 && name2) {
        loveResult.innerHTML = 'Calculando... 💕';
        
        // Simulación de cálculo con barra de progreso
        let progress = 0;
        const interval = setInterval(() => {
            progress += 10;
            loveResult.innerHTML = `Calculando... ${progress}% 💕`;
            
            if (progress >= 100) {
                clearInterval(interval);
                loveResult.innerHTML = '¡Nuestro amor es 100% compatible! ❤️✨<br><small>¡Somos el uno para el otro!</small>';
                
                // Crear explosión de corazones
                for (let i = 0; i < 20; i++) {
                    setTimeout(() => {
                        createSpecialHeart();
                    }, i * 100);
                }
            }
        }, 200);
    } else {
        loveResult.innerHTML = 'Por favor, ingresa ambos nombres. 💔';
    }
}

function createSpecialHeart() {
    const heart = document.createElement('div');
    heart.innerHTML = '💖';
    heart.style.cssText = `
        position: fixed;
        font-size: 30px;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        animation: explodeHeart 2s ease-out forwards;
        pointer-events: none;
        z-index: 1001;
    `;
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 2000);
}

// CSS para la explosión de corazones
const explodeStyles = document.createElement('style');
explodeStyles.textContent = `
    @keyframes explodeHeart {
        0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 1;
        }
        50% {
            transform: translate(-50%, -50%) scale(1.5);
            opacity: 1;
        }
        100% {
            transform: translate(${Math.random() * 400 - 200}px, ${Math.random() * 400 - 200}px) scale(0);
            opacity: 0;
        }
    }
`;
document.head.appendChild(explodeStyles);

// Efecto de cursor con corazones
document.addEventListener('mousemove', function(e) {
    if (Math.random() > 0.95) { // Solo ocasionalmente
        const heart = document.createElement('div');
        heart.innerHTML = '💕';
        heart.style.cssText = `
            position: fixed;
            left: ${e.clientX}px;
            top: ${e.clientY}px;
            font-size: 12px;
            pointer-events: none;
            animation: fadeOut 1s ease-out forwards;
            z-index: 999;
        `;
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 1000);
    }
});

// CSS para el efecto de cursor
const cursorStyles = document.createElement('style');
cursorStyles.textContent = `
    @keyframes fadeOut {
        0% {
            opacity: 1;
            transform: translateY(0);
        }
        100% {
            opacity: 0;
            transform: translateY(-20px);
        }
    }
`;
document.head.appendChild(cursorStyles);

