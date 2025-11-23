// ========================================
// AKEL SERVICE - SCRIPT.JS
// ========================================

// Toggle Menu Mobile
function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('active');
}

// Fermer le menu mobile lors du clic sur un lien
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            const navLinksContainer = document.getElementById('navLinks');
            if (navLinksContainer.classList.contains('active')) {
                navLinksContainer.classList.remove('active');
            }
        });
    });
});

// ========================================
// FILTRES PRODUITS (produits.html)
// ========================================

function filterProducts(category) {
    // Mettre à jour les boutons actifs
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    // Filtrer les catégories
    const categories = document.querySelectorAll('.product-category');
    
    categories.forEach(cat => {
        if (category === 'all') {
            cat.style.display = 'block';
        } else {
            if (cat.getAttribute('data-category') === category) {
                cat.style.display = 'block';
            } else {
                cat.style.display = 'none';
            }
        }
    });

    // Smooth scroll vers les produits
    const productsSection = document.querySelector('.products-catalog');
    if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// ========================================
// FORMULAIRE DE CONTACT (contact.html)
// ========================================

// Gérer la soumission du formulaire
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Récupérer les valeurs du formulaire
        const nom = document.getElementById('nom').value;
        const telephone = document.getElementById('telephone').value;
        const email = document.getElementById('email').value;
        const sujet = document.getElementById('sujet').value;
        const message = document.getElementById('message').value;

        // Message WhatsApp formaté
        const whatsappMessage = `*Nouveau message depuis le site Akel Service*%0A%0A` +
            `*Nom:* ${nom}%0A` +
            `*Téléphone:* ${telephone}%0A` +
            `*Email:* ${email || 'Non fourni'}%0A` +
            `*Sujet:* ${sujet}%0A%0A` +
            `*Message:*%0A${message}`;

        // Ouvrir WhatsApp avec le message
        window.open(`https://wa.me/22962803008?text=${whatsappMessage}`, '_blank');

        // Afficher le message de succès
        const formMessage = document.getElementById('formMessage');
        formMessage.className = 'form-message success';
        formMessage.textContent = 'Merci ! Votre message va être envoyé via WhatsApp.';
        formMessage.style.display = 'block';

        // Réinitialiser le formulaire après 2 secondes
        setTimeout(() => {
            contactForm.reset();
            formMessage.style.display = 'none';
        }, 3000);
    });
}

// ========================================
// SMOOTH SCROLLING
// ========================================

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

// ========================================
// ANIMATIONS AU SCROLL
// ========================================

// Observer pour les animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observer les éléments à animer
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll(
        '.service-card, .showcase-card, .product-card, ' +
        '.contact-card, .faq-item, .about-preview-content'
    );
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });
});

// ========================================
// SCROLL TO TOP BUTTON (optionnel)
// ========================================

// Créer un bouton "Retour en haut"
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '↑';
scrollToTopBtn.className = 'scroll-to-top';
scrollToTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: var(--primary-gold);
    color: var(--dark-bg);
    border: none;
    border-radius: 50%;
    font-size: 1.5rem;
    cursor: pointer;
    display: none;
    z-index: 1000;
    box-shadow: 0 5px 20px rgba(255, 184, 0, 0.4);
    transition: all 0.3s;
`;

document.body.appendChild(scrollToTopBtn);

// Afficher/masquer le bouton selon le scroll
window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.style.display = 'block';
    } else {
        scrollToTopBtn.style.display = 'none';
    }
});

// Retour en haut au clic
scrollToTopBtn.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Effet hover sur le bouton
scrollToTopBtn.addEventListener('mouseenter', function() {
    this.style.transform = 'scale(1.1)';
});

scrollToTopBtn.addEventListener('mouseleave', function() {
    this.style.transform = 'scale(1)';
});

// ========================================
// PROTECTION DES IMAGES (optionnel)
// ========================================

// Désactiver le clic droit sur les images
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('contextmenu', function(e) {
            e.preventDefault();
            return false;
        });
    });
});

// ========================================
// LOADER DE PAGE (optionnel)
// ========================================

window.addEventListener('load', function() {
    // Cacher le loader si vous en avez un
    const loader = document.querySelector('.loader');
    if (loader) {
        loader.style.display = 'none';
    }
});

// ========================================
// VALIDATION TÉLÉPHONE
// ========================================

// Validation du numéro de téléphone pour le Bénin
const phoneInput = document.getElementById('telephone');
if (phoneInput) {
    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, ''); // Garder uniquement les chiffres
        
        // Format: +229 XX XX XX XX
        if (value.length > 0) {
            if (!value.startsWith('229')) {
                value = '229' + value;
            }
            
            if (value.length > 11) {
                value = value.substring(0, 11);
            }
            
            // Formater avec espaces
            let formatted = '+' + value.substring(0, 3);
            if (value.length > 3) {
                formatted += ' ' + value.substring(3, 5);
            }
            if (value.length > 5) {
                formatted += ' ' + value.substring(5, 7);
            }
            if (value.length > 7) {
                formatted += ' ' + value.substring(7, 9);
            }
            if (value.length > 9) {
                formatted += ' ' + value.substring(9, 11);
            }
            
            e.target.value = formatted;
        }
    });
}

// ========================================
// CONSOLE LOG (pour debug)
// ========================================

console.log('%c🚗 Akel Service ', 'background: #FFB800; color: #000; font-size: 20px; font-weight: bold; padding: 10px;');
console.log('%cSite développé avec ❤️ pour Akel Service', 'color: #FFB800; font-size: 14px;');