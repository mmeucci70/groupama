// Groupama Area Clienti - JavaScript Interactions

// Smooth scroll per i link interni
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Animazione cards al scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Osserva tutte le service cards
document.querySelectorAll('.service-card, .info-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Gestione mobile menu (se necessario)
const createMobileMenu = () => {
    const header = document.querySelector('.header');
    const nav = document.querySelector('.main-nav');
    
    if (window.innerWidth <= 768) {
        if (!document.querySelector('.mobile-menu-toggle')) {
            const toggle = document.createElement('button');
            toggle.className = 'mobile-menu-toggle';
            toggle.innerHTML = '☰';
            toggle.style.cssText = `
                display: block;
                background: none;
                border: none;
                font-size: 2rem;
                color: var(--groupama-blue);
                cursor: pointer;
                padding: 0.5rem;
            `;
            
            toggle.addEventListener('click', () => {
                nav.classList.toggle('mobile-nav-open');
            });
            
            header.querySelector('.header-content').insertBefore(toggle, nav);
        }
    }
};

// Event listeners per interazioni UI
document.addEventListener('DOMContentLoaded', () => {
    console.log('Groupama Area Clienti caricata');
    
    // Crea mobile menu se necessario
    createMobileMenu();
    window.addEventListener('resize', createMobileMenu);
    
    // Gestione click sui service cards
    document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('click', (e) => {
            // Se il click è sul bottone chat, non fare nulla (gestito da openChat())
            if (e.target.classList.contains('btn-chat')) {
                return;
            }
            
            // Altrimenti, gestisci il click sulla card
            const link = card.querySelector('.service-link');
            if (link && !e.target.classList.contains('service-link')) {
                e.preventDefault();
                console.log('Navigazione a:', link.href);
                // In produzione, qui ci sarebbe la navigazione vera
            }
        });
    });
    
    // Aggiungi effetto hover alle cards
    document.querySelectorAll('.service-card, .info-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});

// Funzione per aprire il webchat (chiamata dal bottone)
function openChat() {
    console.log('Apertura webchat...');
    if (window.wxoLoader && typeof window.wxoLoader.openChat === 'function') {
        window.wxoLoader.openChat();
    } else {
        console.warn('Webchat non ancora caricato. Riprova tra qualche secondo.');
        // Mostra un messaggio all'utente
        showNotification('Il chat sta caricando, riprova tra un momento...', 'info');
    }
}

// Funzione per mostrare notifiche
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'error' ? '#f44336' : type === 'success' ? '#4CAF50' : '#2196F3'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Aggiungi animazioni CSS per le notifiche
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
    
    .mobile-nav-open {
        display: block !important;
    }
`;
document.head.appendChild(style);

// Log quando il webchat è pronto
window.addEventListener('load', () => {
    // Attendi che il webchat sia caricato
    const checkWebchat = setInterval(() => {
        if (window.wxoLoader) {
            console.log('✅ WatsonX Orchestrate Webchat pronto');
            clearInterval(checkWebchat);
            
            // Opzionale: mostra una notifica
            // showNotification('Assistente virtuale pronto!', 'success');
        }
    }, 500);
    
    // Timeout dopo 10 secondi
    setTimeout(() => {
        clearInterval(checkWebchat);
        if (!window.wxoLoader) {
            console.error('❌ Timeout caricamento webchat');
            showNotification('Errore nel caricamento dell\'assistente virtuale', 'error');
        }
    }, 10000);
});

// Gestione errori globali
window.addEventListener('error', (e) => {
    console.error('Errore:', e.message);
});

// Analytics (placeholder)
const trackEvent = (category, action, label) => {
    console.log('Analytics:', { category, action, label });
    // In produzione, qui ci sarebbe l'integrazione con Google Analytics o simili
};

// Track clicks sui bottoni principali
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-primary')) {
        trackEvent('Button', 'Click', e.target.textContent);
    }
});

console.log('🚀 Groupama Area Clienti - Script caricato');

// Made with Bob
