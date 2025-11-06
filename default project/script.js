// ========== DONNÉES DES LIVRES ==========
const booksData = [
    // POÈMES
    {
        id: 1,
        title: "Le paradis et l'enfer",
        category: "poemes",
        description: "Une collection intime de poèmes explorant les dilemmes entre le paradis et l'enfer, le bien et le mal, la vie et la mort.",
        price: 4,
        cover: "images/Billionaire- Hard Dreams_1 (7).jpg"
    },
    {
        id: 2,
        title: "Le temps et les moments",
        category: "poemes",
        description: "Des vers qui transcendent le temps et l'espace, célébrant les moments, la vie et l'existence.",
        price: 3,
        cover: "images/Billionaire- Hard Dreams_1 (9).jpg"
    },
    {
        id: 3,
        title: "Orgeuil, jalousie, trahison",
        category: "poemes",
        description: "Poésie contemplative qui aborde le comportement, les habitudes et le vice.",
        price: 4,
        cover: "images/Billionaire- Hard Dreams_1 (5).jpg"
    },
     {
        id: 4,
        title: "L'ange",
        category: "poemes",
        description: "Poésie romantique mettant en valeur la femme noire.",
        price: 5,
        cover: "images/Billionaire- Hard Dreams_1 (6).jpg"
    },
    {
        id: 5,
        title: "La Sublime",
        category: "poemes",
        description: "Ode pour la Blanche.",
        price: 5,
        cover: "images/Billionaire- Hard Dreams_1-1 (2).jpg"
    },

    // ROMANS
    {
        id: 6,
        title: "Le vampire et l'ame soeur",
        category: "romans",
        description: "Un roman épique qui traverse trois générations et révèle les secrets de l'amour.",
        price: 7,
        cover: "images/vampire jpg.jpg"
    },
    {
        id: 7,
        title: "Kidnapee par son amant",
        category: "romans",
        description: "Une romance estivale touchante dans un petit village côtier où deux âmes se rencontrent par la violence.",
        price: 6,
        cover: "images/amant jpg.jpg"
    },
    {
        id: 8,
        title: "Femme d'un serpent",
        category: "romans",
        description: "Un récit bouleversant sur la résilience d'une femme face à l'adversité et la recherche d'un nouveau départ.",
        price: 7,
        cover: "images/serpent jpg.jpg"
    },
     {
        id: 9,
        title: "Fille des dieux",
        category: "romans",
        description: "Une romance de fou entre les dieux et les femmes de la terre.",
        price: 8,
        cover: "images/dieux jpg.jpg"
    },
     {
        id: 10,
        title: "Quisqueya",
        category: "romans",
        description: "Une histoire portant sur le parcours d'une femme qui miroite la vie de tout un peuple.",
        price: 9,
        cover: "images/wattpad jpg.jpg"
    },

    // THRILLERS
    {
        id: 11,
        title: "Un malentendu",
        category: "thrillers",
        description: "Un thriller psychologique haletant où la ligne entre vérité et mensonge devient dangereusement floue.",
        price: 12,
        cover: "images/file jpg.jpg"
    },
    {
        id: 12,
        title: "Maitresse ou Secretaire",
        category: "thrillers",
        description: "Une femme qui ne sait pas si elle est travailleuse ou copine du patron de l'entreprise.",
        price: 10,
        cover: "images/maitresse jpg.jpg"
    },
    {
        id: 13,
        title: "Bordel",
        category: "thrillers",
        description: "Dispute entre dix putes",
        price: 13,
        cover: "images/bordel jpg.jpg"
    },
    {
        id: 14,
        title: "Quisqueya",
        category: "thrillers",
        description: "Une histoire portant sur le parcours d'une femme qui miroite la vie de tout un peuple.",
        price: 15,
        cover: "images/Quisqueya jpg.jpg"
    }
];

// ========== VARIABLES GLOBALES ==========
let cart = [];
let currentFilter = 'all';
let isLoggedIn = false;

// ========== ÉLÉMENTS DOM ==========
const loginModal = document.getElementById('loginModal');
const cartModal = document.getElementById('cartModal');
const paymentModal = document.getElementById('paymentModal');
const booksGrid = document.getElementById('booksGrid');
const googleSignInBtn = document.getElementById('googleSignIn');
const emailLoginForm = document.getElementById('emailLoginForm');
const logoutBtn = document.getElementById('logoutBtn');
const cartBtn = document.querySelector('.cart-btn');
const cartCount = document.querySelector('.cart-count');
const cartItems = document.getElementById('cartItems');
const totalPrice = document.getElementById('totalPrice');
const checkoutBtn = document.getElementById('checkoutBtn');
const paymentForm = document.getElementById('paymentForm');
const paymentTotal = document.getElementById('paymentTotal');

// ========== FONCTIONS D'AUTHENTIFICATION ==========
googleSignInBtn.addEventListener('click', () => {
    // Simulation de connexion Google
    isLoggedIn = true;
    loginModal.classList.remove('active');
    showNotification('Connexion réussie avec Google! Bienvenue sur M. Carltz Librairie 📚', 'success');
});

emailLoginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    // Simulation de connexion email
    isLoggedIn = true;
    loginModal.classList.remove('active');
    showNotification('Connexion réussie! Bienvenue sur M. Carltz Librairie 📚', 'success');
});

logoutBtn.addEventListener('click', () => {
    isLoggedIn = false;
    cart = [];
    updateCartDisplay();
    loginModal.classList.add('active');
    showNotification('Déconnexion réussie. À bientôt! 👋', 'info');
});

// ========== AFFICHAGE DES LIVRES ==========
function displayBooks(filter = 'all') {
    currentFilter = filter;
    const filteredBooks = filter === 'all' 
        ? booksData 
        : booksData.filter(book => book.category === filter);

    booksGrid.innerHTML = filteredBooks.map(book => `
        <div class="book-card" data-id="${book.id}">
            <img src="${book.cover}" alt="${book.title}" class="book-cover">
            <div class="book-info">
                <span class="book-category">${getCategoryLabel(book.category)}</span>
                <h3 class="book-title">${book.title}</h3>
                <p class="book-description">${book.description}</p>
                <div class="book-footer">
                    <span class="book-price">${book.price.toFixed(2)} $</span>
                    <button class="add-to-cart-btn" data-id="${book.id}">
                        <i class="fas fa-cart-plus"></i> Ajouter
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    // Ajouter les événements aux boutons "Ajouter au panier"
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const bookId = parseInt(btn.dataset.id);
            addToCart(bookId);
        });
    });
}

function getCategoryLabel(category) {
    const labels = {
        poemes: 'Poème',
        romans: 'Roman',
        thrillers: 'Thriller'
    };
    return labels[category] || category;
}

// ========== GESTION DU PANIER ==========
function addToCart(bookId) {
    const book = booksData.find(b => b.id === bookId);
    if (book) {
        const existingItem = cart.find(item => item.id === bookId);
        if (existingItem) {
            showNotification('Ce livre est déjà dans votre panier 📚', 'info');
        } else {
            cart.push({ ...book });
            updateCartDisplay();
            showNotification(`"${book.title}" ajouté au panier! 🎉`, 'success');
        }
    }
}

function removeFromCart(bookId) {
    cart = cart.filter(item => item.id !== bookId);
    updateCartDisplay();
    displayCartItems();
    showNotification('Livre retiré du panier', 'info');
}

function updateCartDisplay() {
    cartCount.textContent = cart.length;
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    totalPrice.textContent = `${total.toFixed(2)} $`;
    paymentTotal.textContent = `${total.toFixed(2)} $`;
}

function displayCartItems() {
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #999; padding: 40px;">Votre panier est vide</p>';
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.cover}" alt="${item.title}" class="cart-item-cover">
            <div class="cart-item-info">
                <h4 class="cart-item-title">${item.title}</h4>
                <p class="cart-item-price">${item.price.toFixed(2)} $</p>
            </div>
            <button class="remove-item-btn" data-id="${item.id}">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');

    // Ajouter les événements de suppression
    document.querySelectorAll('.remove-item-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const bookId = parseInt(btn.dataset.id);
            removeFromCart(bookId);
        });
    });
}

// ========== GESTION DES FILTRES ==========
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        displayBooks(filter);
    });
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        const category = link.dataset.category;
        displayBooks(category);
        
        // Scroll vers la section des livres
        document.querySelector('.books-section').scrollIntoView({ behavior: 'smooth' });
    });
});

// ========== GESTION DES MODALS ==========
cartBtn.addEventListener('click', () => {
    displayCartItems();
    cartModal.style.display = 'flex';
});

checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        showNotification('Votre panier est vide', 'warning');
        return;
    }
    cartModal.style.display = 'none';
    paymentModal.style.display = 'flex';
});

document.querySelectorAll('.close-modal').forEach(closeBtn => {
    closeBtn.addEventListener('click', () => {
        closeBtn.closest('.modal').style.display = 'none';
    });
});

window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.style.display = 'none';
    }
});

// ========== GESTION DU PAIEMENT ==========
const cardNumberInput = document.getElementById('cardNumber');
const expiryDateInput = document.getElementById('expiryDate');
const cvvInput = document.getElementById('cvv');

// Formatage du numéro de carte
cardNumberInput.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\s/g, '');
    value = value.replace(/\D/g, '');
    value = value.substring(0, 16);
    value = value.match(/.{1,4}/g)?.join(' ') || value;
    e.target.value = value;
});

// Formatage de la date d'expiration
expiryDateInput.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    e.target.value = value;
});

// CVV uniquement numérique
cvvInput.addEventListener('input', (e) => {
    e.target.value = e.target.value.replace(/\D/g, '').substring(0, 3);
});

paymentForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Simulation du paiement
    const cardNumber = cardNumberInput.value.replace(/\s/g, '');
    
    if (cardNumber.length !== 16) {
        showNotification('Numéro de carte invalide', 'error');
        return;
    }
    
    // Animation de chargement
    const payBtn = document.querySelector('.pay-btn');
    const originalText = payBtn.innerHTML;
    payBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Traitement...';
    payBtn.disabled = true;
    
    setTimeout(() => {
        paymentModal.style.display = 'none';
        showNotification('Paiement effectué avec succès! Merci pour votre achat 🎉', 'success');
        
        // Réinitialiser
        cart = [];
        updateCartDisplay();
        paymentForm.reset();
        payBtn.innerHTML = originalText;
        payBtn.disabled = false;
        
        // Afficher un message de confirmation
        setTimeout(() => {
            showNotification('Vous recevrez un email de confirmation sous peu 📧', 'info');
        }, 2000);
    }, 2000);
});

// ========== NOTIFICATIONS ==========
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : type === 'warning' ? '#f39c12' : '#3498db'};
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideInRight 0.4s ease;
        max-width: 350px;
        font-weight: 500;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.4s ease';
        setTimeout(() => notification.remove(), 400);
    }, 3000);
}

// Ajouter les animations CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ========== BOUTON HERO ==========
document.querySelector('.hero-btn').addEventListener('click', () => {
    document.querySelector('.books-section').scrollIntoView({ behavior: 'smooth' });
});

// ========== INITIALISATION ==========
displayBooks();
