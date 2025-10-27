// Données des produits
const products = {
    'jaune-mousse': {
        name: 'Jaune La Mousse 🧽',
        description: 'Texture mousseuse unique • Raffiné',
        prices: {'10g': '50€', '25g': '130€', '50g': '210€', '100g': '400€'}
    },
    'static-frozen': {
        name: 'Static Frozen Hash ❄️',
        description: 'Hash glacé premium • Riche en trichomes',
        prices: {'5g': '50€', '10g': '100€', '25g': '250€', '50g': '350€', '100g': '600€'}
    },
    'caliplates': {
        name: 'CaliPlates 3xFiltré 🌴',
        description: 'Hash artisanal • Triple filtré • Qualité USA',
        prices: {'10g': '110€', '25g': '210€', '50g': '500€', '100g': '700€'}
    },
    'amnesia': {
        name: 'Amnesia Haze 🌌',
        description: 'Fleur authentique • 22-25% THC • Hollandaise',
        prices: {'5g': '50€', '10g': '90€', '15g': '120€', '25g': '150€', '50g': '280€', '100g': '540€'}
    },
    'spali': {
        name: 'Spali 🇪🇸',
        description: 'Fleur puissante • 22% THC • Espagnole',
        prices: {'5g': '50€', '10g': '90€', '15g': '120€', '25g': '150€', '50g': '280€', '100g': '540€'}
    },
    'cocaine-90': {
        name: 'Cocaine 🇳🇱 0.90% ❄️',
        description: 'Pureté 0.90% • Qualité premium garantie',
        prices: {'1g': '70€', '2g': '130€', '5g': '250€', '10g': '500€', '20g': '750€', '50g': '1350€', '100g': '2600€'}
    },
    'cocaine-olive': {
        name: 'Cocaine Olive 🇬🇫',
        description: 'Attention Puissant ⚡️☣️ • Qualité supérieure',
        prices: {'1g': '70€', '2g': '130€', '5g': '250€', '10g': '400€', '20g': '750€', '50g': '1350€', '100g': '2500€'}
    },
    '3mmc': {
        name: '3MMC 💎🇳🇱',
        description: 'Cristal de qualité • Pureté optimale',
        prices: {'2.5g': '50€', '5g': '100€', '10g': '180€', '20g': '350€', '30g': '550€', '50g': '750€', '100g': '1650€'}
    },
    'ketamine': {
        name: 'Kétamine NEADELS 🦄',
        description: 'Ketamine pure • Qualité premium',
        prices: {'2g': '60€', '5g': '100€', '10g': '180€', '20g': '350€', '30g': '550€', '50g': '750€', '100g': '1650€'}
    },
    'mdma': {
        name: 'MDMA CHAMPAGNE 🍾',
        description: 'Cristal champagne • Pureté exceptionnelle',
        prices: {'2g': '50€', '5g': '100€', '10g': '180€', '20g': '350€', '30g': '550€', '50g': '750€', '100g': '1650€'}
    },
    'tazz': {
        name: 'TAZZ 280mg 🎉',
        description: 'Comprimés 280mg • Effet énergisant',
        prices: {'5p': '50€', '10p': '80€', '20p': '150€', '50p': '350€', '100p': '550€'}
    },
    'lsd': {
        name: 'LSD Buvard 🎇',
        description: 'Buvards qualité • Effet psychédélique',
        prices: {'4b': '50€', '10b': '100€', '20b': '150€', '30b': '250€'}
    },
    'spleen': {
        name: 'Spleen / PTC ✨',
        description: 'Produit de synthèse • Forte demande',
        prices: {'50ml': '50€', '100ml': '90€', '250ml': '200€', '500ml': '350€', '1L': '650€'}
    }
};

// Variables globales
let cart = [];
let currentCategory = 'doux';

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupNavigation();
    setupOrderButtons();
    setupContactButtons();
    setupCart();
    setupModal();
}

// Navigation entre sections
function setupNavigation() {
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const category = e.target.dataset.category;
            
            // Mettre à jour les boutons actifs
            document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            
            // Changer de section
            document.querySelectorAll('.products-section').forEach(section => {
                section.classList.remove('active');
            });
            document.getElementById(category).classList.add('active');
            
            currentCategory = category;
            
            // Animation
            document.getElementById(category).style.animation = 'none';
            setTimeout(() => {
                document.getElementById(category).style.animation = 'fadeIn 0.5s ease';
            }, 10);
        });
    });
}

// Boutons de commande
function setupOrderButtons() {
    document.querySelectorAll('.btn-order').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = e.target.dataset.product;
            const product = products[productId];
            
            if (product) {
                addToCart(product);
                showNotification(`✅ ${product.name} ajouté au panier`);
            }
        });
    });
}

// Boutons de contact
function setupContactButtons() {
    document.querySelectorAll('.btn-contact').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const contactType = e.target.dataset.contact;
            handleContact(contactType);
        });
    });
}

function handleContact(type) {
    const urls = {
        'telegram': 'https://t.me/leChatNoir75IDF',
        'signal': 'https://signal.me/#eu/0E19Do33vNhKnGbz2GUK4-iSKZPXs1TqbqDPYzS_iDgxzzvkXW9EwJHz5qrrqJAa',
        'instagram': 'https://instagram.com/lechatnoir75idf420',
        'website': 'https://ptwdym158.org/NightClubParis75',
        'canal': 'https://t.me/+63wImH2EC304MzI0'
    };
    
    if (urls[type]) {
        window.open(urls[type], '_blank');
        showNotification(`🔗 Ouverture de ${type}...`);
    }
}

// Gestion du panier
function setupCart() {
    document.getElementById('cart-btn').addEventListener('click', showOrderModal);
    updateCartUI();
}

function addToCart(product) {
    cart.push(product);
    updateCartUI();
    animateCartButton();
}

function updateCartUI() {
    const cartCount = document.getElementById('cart-count');
    cartCount.textContent = cart.length;
    
    // Animation du compteur
    if (cart.length > 0) {
        cartCount.style.transform = 'scale(1.2)';
        setTimeout(() => {
            cartCount.style.transform = 'scale(1)';
        }, 300);
    }
}

function animateCartButton() {
    const cartBtn = document.getElementById('cart-btn');
    cartBtn.style.transform = 'scale(1.1)';
    setTimeout(() => {
        cartBtn.style.transform = 'scale(1)';
    }, 300);
}

// Modal de commande
function setupModal() {
    document.querySelector('.close-modal').addEventListener('click', closeModal);
    document.getElementById('confirm-order').addEventListener('click', confirmOrder);
    
    // Fermer en cliquant à l'extérieur
    document.getElementById('order-modal').addEventListener('click', (e) => {
        if (e.target.id === 'order-modal') {
            closeModal();
        }
    });
}

function showOrderModal() {
    const modal = document.getElementById('order-modal');
    const summary = document.getElementById('order-summary');
    
    if (cart.length === 0) {
        summary.innerHTML = '<p style="text-align: center; opacity: 0.7;">Votre panier est vide</p>';
    } else {
        let html = '<div class="order-items">';
        let total = 0;
        
        // Compter les produits identiques
        const productCount = {};
        cart.forEach(item => {
            productCount[item.name] = (productCount[item.name] || 0) + 1;
        });
        
        // Afficher les produits groupés
        Object.entries(productCount).forEach(([name, count]) => {
            const product = Object.values(products).find(p => p.name === name);
            const price = Object.values(product.prices)[0];
            html += `
                <div class="order-item">
                    <strong>${name}</strong>
                    <span>${count}x • ${price}</span>
                </div>
            `;
        });
        
        html += '</div>';
        summary.innerHTML = html;
    }
    
    modal.style.display = 'block';
}

function closeModal() {
    document.getElementById('order-modal').style.display = 'none';
}

function confirmOrder() {
    if (cart.length === 0) {
        showNotification('❌ Votre panier est vide');
        return;
    }
    
    const orderText = generateOrderText();
    const telegramUrl = `https://t.me/leChatNoir75IDF?text=${encodeURIComponent(orderText)}`;
    
    // Ouvrir Telegram
    window.open(telegramUrl, '_blank');
    
    // Vider le panier
    cart = [];
    updateCartUI();
    closeModal();
    
    showNotification('🎉 Commande envoyée sur Telegram !');
}

function generateOrderText() {
    let text = `🖤⃤ Bonjour @leChatNoir75IDF !\n\n`;
    text += `Je souhaite commander :\n\n`;
    
    // Compter les produits identiques
    const productCount = {};
    cart.forEach(item => {
        productCount[item.name] = (productCount[item.name] || 0) + 1;
    });
    
    Object.entries(productCount).forEach(([name, count]) => {
        text += `• ${name} x${count}\n`;
    });
    
    text += `\n────────────────────\n`;
    text += `📦 Livraison : [Adresse à préciser]\n`;
    text += `💬 Message : [Informations complémentaires]\n\n`;
    text += `Merci ! 🚀`;
    
    return text;
}

// Notifications
function showNotification(message) {
    // Créer une notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #00c853, #00e676);
        color: white;
        padding: 12px 20px;
        border-radius: 10px;
        z-index: 3000;
        font-weight: 600;
        box-shadow: 0 5px 15px rgba(0, 200, 83, 0.3);
        max-width: 300px;
        word-wrap: break-word;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Animation d'entrée
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
        notification.style.transition = 'transform 0.3s ease';
    }, 10);
    
    // Supprimer après 3 secondes
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Gestion des erreurs
window.addEventListener('error', function(e) {
    console.error('Erreur:', e.error);
    showNotification('⚠️ Une erreur est survenue');
});