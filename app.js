
const PRODUCTS = [
    {
        id: 1,
        name: "Yirgacheffe Bloom",
        origin: "pakistan",
        roast: "light",
        roastLabel: "Light Roast",
        notes: "Jasmine, blueberry, lemon curd",
        price: 18.50,
        badge: "new",
        badgeLabel: "New",
        img: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: 2,
        name: "Huila Sunrise",
        origin: "pakistan",
        roast: "medium",
        roastLabel: "Medium Roast",
        notes: "Brown sugar, red apple, hazelnut",
        price: 17.00,
        badge: null,
        img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: 3,
        name: "Sumatra Midnight",
        origin: "pakistan",
        roast: "dark",
        roastLabel: "Dark Roast",
        notes: "Dark chocolate, cedar, earthy spice",
        price: 16.50,
        badge: null,
        img: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: 4,
        name: "Antigua Gold",
        origin: "pakistan",
        roast: "medium",
        roastLabel: "Medium Roast",
        notes: "Milk chocolate, dried cherry, walnut",
        price: 19.00,
        badge: "sale",
        badgeLabel: "Sale",
        oldPrice: 22.00,
        img: "https://images.unsplash.com/photo-1501959915551-4e8d30928317?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: 5,
        name: "Kangaroo Blend",
        origin: "pakistan",
        roast: "blend",
        roastLabel: "Blend",
        notes: "Caramel, toffee, smooth cocoa finish",
        price: 15.50,
        badge: null,
        img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: 6,
        name: "Kenya AA Reserve",
        origin: "pakistan",
        roast: "light",
        roastLabel: "Light Roast",
        notes: "Black currant, tomato, bright citrus",
        price: 22.00,
        badge: "new",
        badgeLabel: "New",
        img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: 7,
        name: "Espresso Ritual",
        origin: "pakistan",
        roast: "dark",
        roastLabel: "Dark Roast",
        notes: "Bittersweet chocolate, burnt caramel, walnut",
        price: 17.50,
        badge: null,
        img: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: 8,
        name: "Sidama Natural",
        origin: "pakistan",
        roast: "light",
        roastLabel: "Light Roast",
        notes: "Strawberry jam, hibiscus, peach nectar",
        price: 20.50,
        badge: "sale",
        badgeLabel: "Sale",
        oldPrice: 24.00,
        img: "https://images.unsplash.com/photo-1521302080334-4bebac2763a6?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: 9,
        name: "Iced coffee",
        origin: "pakistan",
        roast: "medium",
        roastLabel: "Arabica Beans",
        notes: "Chocolate, Caramel, Smooth Finish",
        price: 18.00,
        badge: null,
        img: "https://images.unsplash.com/photo-1592663527359-cf6642f54cff?q=80&w=419&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        id: 10,
        name: "Midnight Velvet",
        origin: "pakistan",
        roast: "blend",
        roastLabel: "Blend",
        notes: "Dark cocoa, molasses, toasted almond",
        price: 16.00,
        badge: null,
        img: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: 11,
        name: "Cajamarca Pearl",
        origin: "pakistan",
        roast: "medium",
        roastLabel: "Medium Roast",
        notes: "Nougat, grape, gentle spice",
        price: 17.50,
        badge: "new",
        badgeLabel: "New",
        img: "https://images.unsplash.com/photo-1506619216599-9d16d0903dfd?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: 12,
        name: "Flores Island",
        origin: "pakistan",
        roast: "dark",
        roastLabel: "Dark Roast",
        notes: "Roasted cocoa, brown bread, long earthy finish",
        price: 19.50,
        badge: null,
        img: "https://images.unsplash.com/photo-1498804103079-a6351b050096?w=600&auto=format&fit=crop&q=80"
    }
];

/* DATA — Reviews*/
const REVIEWS = [
    {
        name: "Hina.",
        location: "Karachi",
        stars: 5,
        text: "The Yirgacheffe Bloom is unlike any coffee I've ever had. Floral and juicy — I brewed it as a pour-over and couldn't believe what I was tasting. Fast shipping, beautiful packaging.",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&auto=format&fit=crop&q=80"
    },
    {
        name: "Ali",
        location: "Islambad",
        stars: 5,
        text: "I've tried dozens of specialty roasters and Roast & Ritual consistently sits in my top three. The Espresso Ritual blend makes a perfect double shot every morning. No bitterness, just depth.",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&auto=format&fit=crop&q=80"
    },
    {
        name: "Tabinda",
        location: "Karachi",
        stars: 5,
        text: "Got the Sidama Natural on a whim and it completely changed how I feel about light roasts. Tastes like strawberry jam in the best possible way. Will be a repeat purchase forever.",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&auto=format&fit=crop&q=80"
    },
    {
        name: "Aziz",
        location: "punjab",
        stars: 4,
        text: "Really solid quality across the board. The Kenya AA was complex and exciting. Shipping was a bit slow for me but the freshness still came through. Would definitely order again.",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&auto=format&fit=crop&q=80"
    },
    {
        name: "shakila",
        location: "peshawar",
        stars: 5,
        text: "Finally a roaster that takes their dark roasts seriously without scorching them. The Sumatra Midnight is rich and mysterious without the ashy bitterness I usually hate.",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&auto=format&fit=crop&q=80"
    },
    {
        name: "Ahmed.",
        location: "karachi",
        stars: 5,
        text: "Discovered this place through a friend and I'm glad I did. Every bag I've ordered has been roasted within days. You can genuinely taste the freshness. Antigua Gold is my current obsession.",
        avatar: "https://images.unsplash.com/photo-1521119989659-a83eee488004?w=80&auto=format&fit=crop&q=80"
    }
];

/* STATE — Shopping Car */
let cart = JSON.parse(localStorage.getItem('rr_cart') || '[]');
let activeFilter = 'all';

/* UTILITY HELPERS */
function saveCart() {
    localStorage.setItem('rr_cart', JSON.stringify(cart));
}

function formatPrice(n) {
    return 'RS ' + n.toFixed(2);
}

function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 2800);
}

function bumpCartCount() {
    const el = document.getElementById('cartCount');
    el.classList.remove('bump');
    void el.offsetWidth;
    el.classList.add('bump');
    setTimeout(() => el.classList.remove('bump'), 300);
}

/* NAVIGATION */
(function initNav() {
    const header = document.getElementById('navHeader');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });


    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('open');
        navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('open');
            navLinks.classList.remove('open');
        });
    });
})();

/* PRODUCTS — Render*/
function renderProducts(filter) {
    const grid = document.getElementById('productsGrid');
    const list = filter === 'all'
        ? PRODUCTS
        : PRODUCTS.filter(p => p.roast === filter);

    if (list.length === 0) {
        grid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:#8a6642;padding:3rem 0;">No products match this filter.</p>';
        return;
    }

    grid.innerHTML = list.map(p => `
    <article class="product-card" data-id="${p.id}">
      <div class="product-card-img-wrap">
        <img
          class="product-card-img"
          src="${p.img}"
          alt="${p.name}"
          loading="lazy"
        />
        ${p.badge ? `<span class="product-badge ${p.badge}">${p.badgeLabel}</span>` : ''}
      </div>
      <div class="product-info">
        <p class="product-roast-label">${p.roastLabel}</p>
        <h3 class="product-name">${p.name}</h3>
        <p class="product-origin">📍 ${p.origin}</p>
        <p class="product-notes">Tasting notes: ${p.notes}</p>
        <div class="product-footer">
          <div>
            <span class="product-price">${formatPrice(p.price)}</span>
            ${p.oldPrice ? `<span class="product-price-old">${formatPrice(p.oldPrice)}</span>` : ''}
          </div>
          <button
            class="btn-add-cart"
            data-id="${p.id}"
            aria-label="Add ${p.name} to cart"
          >Add to cart</button>
        </div>
      </div>
    </article>
  `).join('');

    grid.querySelectorAll('.btn-add-cart').forEach(btn => {
        btn.addEventListener('click', e => {
            e.stopPropagation();
            addToCart(Number(btn.dataset.id));
        });
    });
}

/* Filter tabs */
(function initFilters() {
    const tabs = document.querySelectorAll('.filter-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            activeFilter = tab.dataset.filter;
            renderProducts(activeFilter);
        });
    });
})();

/* CART — Logic */
function addToCart(id) {
    const product = PRODUCTS.find(p => p.id === id);
    if (!product) return;

    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.qty++;
    } else {
        cart.push({ id, qty: 1 });
    }

    saveCart();
    updateCartUI();
    bumpCartCount();
    showToast(`✓ ${product.name} added to cart`);
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateCartUI();
}

function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        removeFromCart(id);
        return;
    }
    saveCart();
    updateCartUI();
}

function getTotalItems() {
    return cart.reduce((sum, i) => sum + i.qty, 0);
}

function getTotalPrice() {
    return cart.reduce((sum, i) => {
        const product = PRODUCTS.find(p => p.id === i.id);
        return product ? sum + product.price * i.qty : sum;
    }, 0);
}

function updateCartUI() {
    // Count badge
    const total = getTotalItems();
    document.getElementById('cartCount').textContent = total;

    // Cart items list
    const container = document.getElementById('cartItems');
    const footer = document.getElementById('cartFooter');
    const totalEl = document.getElementById('cartTotal');

    if (cart.length === 0) {
        container.innerHTML = '<p class="cart-empty">Your cart is empty.<br/>Brew something great.</p>';
        footer.style.display = 'none';
        return;
    }

    container.innerHTML = cart.map(item => {
        const product = PRODUCTS.find(p => p.id === item.id);
        if (!product) return '';
        return `
      <div class="cart-item" data-id="${item.id}">
        <img class="cart-item-img" src="${product.img}" alt="${product.name}" />
        <div class="cart-item-info">
          <p class="cart-item-name">${product.name}</p>
          <p class="cart-item-price">${formatPrice(product.price)}</p>
          <div class="cart-item-controls">
            <button class="qty-btn" data-action="dec" data-id="${item.id}" aria-label="Decrease quantity">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" data-action="inc" data-id="${item.id}" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <button class="cart-item-remove" data-id="${item.id}" aria-label="Remove ${product.name}">×</button>
      </div>
    `;
    }).join('');

    // Attach controls
    container.querySelectorAll('.qty-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = Number(btn.dataset.id);
            const delta = btn.dataset.action === 'inc' ? 1 : -1;
            changeQty(id, delta);
        });
    });

    container.querySelectorAll('.cart-item-remove').forEach(btn => {
        btn.addEventListener('click', () => removeFromCart(Number(btn.dataset.id)));
    });

    totalEl.textContent = formatPrice(getTotalPrice());
    footer.style.display = 'block';
}

/* Cart Drawer open/close */
(function initCart() {
    const drawer = document.getElementById('cartDrawer');
    const overlay = document.getElementById('cartOverlay');
    const cartBtn = document.getElementById('cartBtn');
    const closeBtn = document.getElementById('cartClose');

    function openCart() {
        drawer.classList.add('open');
        overlay.classList.add('show');
        document.body.style.overflow = 'hidden';
    }

    function closeCart() {
        drawer.classList.remove('open');
        overlay.classList.remove('show');
        document.body.style.overflow = '';
    }

    cartBtn.addEventListener('click', openCart);
    closeBtn.addEventListener('click', closeCart);
    overlay.addEventListener('click', closeCart);

    // Checkout (demo)
    document.querySelector('.btn-checkout').addEventListener('click', () => {
        showToast('🎉 Order placed! Thank you for your purchase.');
        cart = [];
        saveCart();
        updateCartUI();
        closeCart();
    });
})();

/* REVIEWS — Render */

function renderReviews() {
    const grid = document.getElementById('reviewsGrid');
    grid.innerHTML = REVIEWS.map(r => `
    <div class="review-card">
      <div class="review-stars">${'★'.repeat(r.stars)}${'☆'.repeat(5 - r.stars)}</div>
      <p class="review-body">"${r.text}"</p>
      <div class="review-author-row">
        <img class="review-avatar" src="${r.avatar}" alt="${r.name}" loading="lazy" />
        <div>
          <p class="review-author-name">${r.name}</p>
          <p class="review-author-loc">📍 ${r.location}</p>
        </div>
      </div>
    </div>
  `).join('');
}

/* CONTACT FORM — Validation */
(function initContactForm() {
    const form = document.getElementById('contactForm');

    function setError(fieldId, errorId, msg) {
        const field = document.getElementById(fieldId);
        const err = document.getElementById(errorId);
        if (msg) {
            field.classList.add('error');
            err.textContent = msg;
        } else {
            field.classList.remove('error');
            err.textContent = '';
        }
        return !msg;
    }

    function validate() {
        let valid = true;

        // First name
        const firstName = document.getElementById('firstName').value.trim();
        if (!firstName) {
            setError('firstName', 'firstNameError', 'First name is required.');
            valid = false;
        } else {
            setError('firstName', 'firstNameError', '');
        }

        // Last name
        const lastName = document.getElementById('lastName').value.trim();
        if (!lastName) {
            setError('lastName', 'lastNameError', 'Last name is required.');
            valid = false;
        } else {
            setError('lastName', 'lastNameError', '');
        }

        // Email
        const email = document.getElementById('email').value.trim();
        const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email) {
            setError('email', 'emailError', 'Email is required.');
            valid = false;
        } else if (!emailRe.test(email)) {
            setError('email', 'emailError', 'Please enter a valid email address.');
            valid = false;
        } else {
            setError('email', 'emailError', '');
        }

        // Subject
        const subject = document.getElementById('subject').value;
        if (!subject) {
            setError('subject', 'subjectError', 'Please choose a topic.');
            valid = false;
        } else {
            setError('subject', 'subjectError', '');
        }

        // Message
        const message = document.getElementById('message').value.trim();
        if (!message) {
            setError('message', 'messageError', 'Message is required.');
            valid = false;
        } else if (message.length < 10) {
            setError('message', 'messageError', 'Message is too short (min 10 characters).');
            valid = false;
        } else {
            setError('message', 'messageError', '');
        }

        return valid;
    }

    form.addEventListener('submit', e => {
        e.preventDefault();
        if (!validate()) return;

        // Success state
        const btn = form.querySelector('button[type="submit"]');
        btn.textContent = 'Sending…';
        btn.disabled = true;

        // Simulate network delay
        setTimeout(() => {
            form.reset();
            btn.textContent = 'Send Message';
            btn.disabled = false;
            document.getElementById('formSuccess').style.display = 'block';
            setTimeout(() => {
                document.getElementById('formSuccess').style.display = 'none';
            }, 5000);
            showToast('✓ Message received!');
        }, 1200);
    });

    ['firstName', 'lastName', 'email', 'subject', 'message'].forEach(id => {
        const el = document.getElementById(id);
        el.addEventListener('blur', validate);
    });
})();

/* INTERSECTION OBSERVER — Fade-in animation */
(function initScrollReveal() {
    const elements = document.querySelectorAll(
        '.product-card, .review-card, .stat, .about-img, .contact-detail'
    );

    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(24px)';
        el.style.transition = 'opacity .5s ease, transform .5s ease';
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    elements.forEach(el => observer.observe(el));
})();


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
        const target = document.querySelector(anchor.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        const offset = 72; // nav height
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
    });
});
/* INIT */
document.addEventListener('DOMContentLoaded', () => {
    renderProducts('all');
    renderReviews();
    updateCartUI();
});
