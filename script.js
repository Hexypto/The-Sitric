// Menu items database containing all details from the menu board and display case photos
const menuItems = [
    // SIGNATURE SELECTION (Espresso & Espresso with Milk)
    { id: 'sig-1', name: 'Espresso', price: 105, category: 'signature', desc: 'Rich, bold, and concentrated shot of signature espresso.', tag: 'Black' },
    { id: 'sig-2', name: 'Americano', price: 115, category: 'signature', desc: 'Espresso shots diluted with hot water for a smooth, rich sip.', tag: 'Black' },
    { id: 'sig-3', name: 'Latte', price: 145, category: 'signature', desc: 'Velvety steamed milk poured over double shot espresso with a thin foam layer.', tag: 'With Milk' },
    { id: 'sig-4', name: 'Cappuccino', price: 155, category: 'signature', desc: 'Balanced ratio of espresso, steamed milk, and a thick layer of frothed milk.', tag: 'With Milk' },
    { id: 'sig-5', name: 'Cortado', price: 140, category: 'signature', desc: 'Double espresso shot cut with an equal amount of warm steamed milk.', tag: 'With Milk' },
    { id: 'sig-6', name: 'Latte Macchiato', price: 150, category: 'signature', desc: 'Warm frothed milk marked with a rich pour of signature espresso.', tag: 'With Milk' },
    { id: 'sig-7', name: 'Flat White', price: 155, category: 'signature', desc: 'Double shot espresso topped with thin, velvety micro-foamed milk.', tag: 'With Milk' },
    { id: 'sig-8', name: 'Affogato', price: 165, category: 'signature', desc: 'A scoop of creamy vanilla ice cream drowned in a hot shot of espresso.', tag: 'Special' },
    { id: 'sig-9', name: 'Hot Chocolate with Marshmallow', price: 169, category: 'signature', desc: 'Rich, decadent hot cocoa topped with toasted fluffy marshmallows.', tag: 'Cozy' },
    { id: 'sig-10', name: 'Signature Kaapi', price: 159, category: 'signature', desc: 'Traditional South Indian filter coffee brewed with chicory and frothed milk.', tag: 'Local Blend' },

    // HANDCRAFTED BREW / MANUAL BREW & TEA
    { id: 'brew-1', name: 'Pour over / V60', price: 185, category: 'brews', desc: 'Artisanal manual pour over highlighting subtle single-origin floral notes.', tag: 'Manual Brew' },
    { id: 'brew-2', name: 'French Press', price: 185, category: 'brews', desc: 'Full-bodied immersion brew highlighting deep, rich, and earthy notes.', tag: 'Manual Brew' },
    { id: 'brew-3', name: 'Classic Ginger Tea', price: 40, category: 'brews', desc: 'Frothed milk tea brewed with fresh crushed ginger roots.', tag: 'Signature Tea' },
    { id: 'brew-4', name: 'Cardamom Tea', price: 50, category: 'brews', desc: 'Aromatic milk tea brewed with crushed cardamom pods.', tag: 'Signature Tea' },
    { id: 'brew-5', name: 'Chai Tea Latte / Masala Chai', price: 60, category: 'brews', desc: 'Classic Indian milk tea infused with our secret blend of warming spices.', tag: 'Signature Tea' },
    { id: 'brew-6', name: 'Detox Green / Green Tea', price: 50, category: 'brews', desc: 'Antioxidant-rich organic green tea leaves steeped to perfection.', tag: 'Signature Tea' },
    { id: 'brew-7', name: 'Chamomile Tea', price: 50, category: 'brews', desc: 'Calming herbal tea made from whole organic chamomile flowers.', tag: 'Signature Tea' },

    // ICED AND BREWED
    { id: 'iced-1', name: 'Classic Iced Latte', price: 145, category: 'iced', desc: 'Chilled espresso combined with fresh milk over ice cubes.', tag: 'Iced Coffee' },
    { id: 'iced-2', name: 'Iced Americano', price: 135, category: 'iced', desc: 'Smooth espresso shots poured over ice and cold water.', tag: 'Iced Coffee' },
    { id: 'iced-3', name: 'Iced Cappuccino', price: 155, category: 'iced', desc: 'Chilled espresso and milk topped with a thick, velvety cold foam.', tag: 'Iced Coffee' },
    { id: 'iced-4', name: 'Iced Caramel Macchiato', price: 185, category: 'iced', desc: 'Iced espresso with vanilla syrup, milk, and sweet caramel drizzle.', tag: 'Iced Coffee' },
    { id: 'iced-5', name: 'Iced Mocha Latte', price: 165, category: 'iced', desc: 'Espresso combined with premium chocolate syrup, milk, and ice.', tag: 'Iced Coffee' },
    { id: 'iced-6', name: 'Iced Vanilla Latte', price: 165, category: 'iced', desc: 'Chilled espresso combined with vanilla bean syrup, milk, and ice.', tag: 'Iced Coffee' },
    { id: 'iced-7', name: 'Espresso Tonic', price: 170, category: 'iced', desc: 'Crisp tonic water topped with a double shot of citrusy espresso.', tag: 'Iced Coffee' },
    { id: 'iced-8', name: 'Vietnamese Iced Coffee', price: 160, category: 'iced', desc: 'Bold drip coffee sweetened with rich condensed milk over ice.', tag: 'Iced Coffee' },
    { id: 'iced-9', name: 'Cold Brew with orange juice', price: 160, category: 'iced', desc: 'Smooth 18-hour cold brew paired with sweet, refreshing orange juice.', tag: 'Brew Special' },
    { id: 'iced-10', name: 'Cold Brew with coconut water', price: 160, category: 'iced', desc: '18-hour steep cold brew combined with hydrating coconut water.', tag: 'Brew Special' },

    // FRAPPUCINO
    { id: 'frap-1', name: 'Classic Cold Coffee', price: 150, category: 'frappucino', desc: 'Rich and creamy blended cold coffee topped with cocoa powder.', tag: 'Frappucino' },
    { id: 'frap-2', name: 'Tricccino', price: 195, category: 'frappucino', desc: 'Our signature blended coffee frappe with chocolate chips and whipped cream.', tag: 'Frappucino' },
    { id: 'frap-3', name: 'Vanilla Bean Frappe', price: 185, category: 'frappucino', desc: 'Creamy caffeine-free blend of rich vanilla bean and fresh milk.', tag: 'Frappucino' },
    { id: 'frap-4', name: 'Mocha Frappe', price: 195, category: 'frappucino', desc: 'Blended espresso, chocolate syrup, milk, and ice topped with whipped cream.', tag: 'Frappucino' },
    { id: 'frap-5', name: 'Hazelnut Frappe', price: 190, category: 'frappucino', desc: 'Creamy blended frappe infused with rich roasted hazelnut syrup.', tag: 'Frappucino' },
    { id: 'frap-6', name: 'Caramel Frappe', price: 195, category: 'frappucino', desc: 'Sweet blended frappe infused with caramel sauce and whipped cream.', tag: 'Frappucino' },
    { id: 'frap-7', name: 'Irish Frappe', price: 190, category: 'frappucino', desc: 'Gourmet blended frappe infused with rich Irish cream syrup.', tag: 'Frappucino' },

    // MILKSHAKES
    { id: 'shake-1', name: 'Mango Milkshake (Seasonal)', price: 175, category: 'shakes', desc: 'Thick, creamy shake blended with fresh seasonal Alphonso mangoes.', tag: 'Milkshake' },
    { id: 'shake-2', name: 'Chocolate Milkshake', price: 185, category: 'shakes', desc: 'Indulgent shake blended with premium Belgian chocolate ice cream.', tag: 'Milkshake' },
    { id: 'shake-3', name: 'Nutella Milkshake', price: 190, category: 'shakes', desc: 'Rich frothed shake blended with chocolate hazelnut Nutella spread.', tag: 'Milkshake' },
    { id: 'shake-4', name: 'Oreo Milkshake', price: 185, category: 'shakes', desc: 'Creamy vanilla shake blended with crunchy Oreo cookie crumbles.', tag: 'Milkshake' },
    { id: 'shake-5', name: 'Vanilla Milkshake', price: 175, category: 'shakes', desc: 'Classic thick milkshake blended with pure Madagascar vanilla extract.', tag: 'Milkshake' },
    { id: 'shake-6', name: 'Blueberry Milkshake', price: 180, category: 'shakes', desc: 'Creamy thick shake blended with organic sweet blueberry compote.', tag: 'Milkshake' },

    // REFRESH AND REBOOT
    { id: 'rbt-1', name: 'Virgin Mojito', price: 145, category: 'reboot', desc: 'Refreshing mocktail with muddled mint leaves, lime juice, sugar, and club soda.', tag: 'Mocktail' },
    { id: 'rbt-2', name: 'Blue Curacao', price: 150, category: 'reboot', desc: 'Chilled mocktail with blue curacao syrup, lime, and sprite.', tag: 'Mocktail' },
    { id: 'rbt-3', name: 'Peach Iced Tea', price: 140, category: 'reboot', desc: 'Refreshing black tea infused with natural peach syrup over ice.', tag: 'Iced Tea' },
    { id: 'rbt-4', name: 'Aam Panna', price: 155, category: 'reboot', desc: 'Traditional Indian tangy-sweet raw mango summer cooler drink.', tag: 'Local Sip' },
    { id: 'rbt-5', name: 'Kala Khatta', price: 150, category: 'reboot', desc: 'Tangy and sweet jamun (black plum) cooler with spiced black salt.', tag: 'Local Sip' },
    { id: 'rbt-6', name: 'Pina Colada', price: 150, category: 'reboot', desc: 'Creamy tropical blend of pineapple juice and rich coconut cream.', tag: 'Mocktail' },
    { id: 'rbt-7', name: 'Lemon Iced Tea', price: 140, category: 'reboot', desc: 'Classic refreshing iced black tea infused with fresh squeezed lemon juice.', tag: 'Iced Tea' },

    // BAKERY CABINET ITEMS (clickable hotspots)
    { id: 'cab-1', name: 'Jeera Cookies', price: 200, category: 'pastries', desc: 'Crispy buttery cookies spiced with roasted cumin seeds. Packed in a 250gm jar. Crafted with care, baked with love.', ingredients: 'Flour, Butter, Khoya, Milk, Jeera', image: 'assets/images/cookies_jar.png', tag: 'Signature' },
    { id: 'cab-2', name: 'Paneer Tikka Sandwich', price: 150, category: 'pastries', desc: 'Spiced cottage cheese (paneer) grilled with bell peppers and layered in fresh bread.', ingredients: 'Paneer, Bell Peppers, Sourdough, Mint Chutney', image: 'assets/images/display_case.png', tag: 'Savory' },
    { id: 'cab-3', name: 'Butter Croissant', price: 150, category: 'pastries', desc: 'Classic French-style flaky, buttery croissant with golden crispy exterior.', ingredients: 'Laminated Yeast Dough, Fine French Butter', image: 'assets/images/display_case.png', tag: 'Freshly Baked' },
    { id: 'cab-4', name: 'Walnut Brownie', price: 90, category: 'pastries', desc: 'Rich, fudgy chocolate brownie loaded with roasted walnut pieces.', ingredients: 'Toasted Walnuts, Dark Chocolate, Cocoa Powder', image: 'assets/images/display_case.png', tag: 'Rich' },
    { id: 'cab-5', name: 'Double Chocolate Brownie', price: 120, category: 'pastries', desc: 'Extremely rich chocolate brownie with melting chocolate chips inside.', ingredients: 'Fudge Base, Milk Chocolate Chips, Dark Chocolate', image: 'assets/images/display_case.png', tag: 'Decadent' },
    { id: 'cab-6', name: 'Tiramisu', price: 150, category: 'pastries', desc: 'Classic Italian dessert of coffee-dipped ladyfingers and whipped mascarpone cream.', ingredients: 'Mascarpone Cream, Ladyfingers, Espresso, Cocoa Dust', image: 'assets/images/display_case.png', tag: 'Chef Choice' },
    { id: 'cab-7', name: 'Berry Blast Pastry', price: 100, category: 'pastries', desc: 'Soft vanilla sponge cake layered with sweet mixed berry compote and whipped cream.', ingredients: 'Blueberry Compote, Strawberry Cream, Sponge Cake', image: 'assets/images/display_case.png', tag: 'Fruity' },
    { id: 'cab-8', name: 'Pineapple Pastry', price: 90, category: 'pastries', desc: 'Light sponge cake layered with fresh pineapple chunks and pineapple cream.', ingredients: 'Vanilla Sponge, Pineapple Chunks, Whipped Cream', image: 'assets/images/display_case.png', tag: 'Classic' },
    { id: 'cab-9', name: 'Black Forest Pastry', price: 100, category: 'pastries', desc: 'Chocolate sponge layered with whipped cream and cherries, topped with chocolate curls.', ingredients: 'Cherries, Dark Chocolate Shavings, Cream, Cocoa Sponge', image: 'assets/images/display_case.png', tag: 'Traditional' },
    { id: 'cab-10', name: 'Biscoff Cheesecake', price: 150, category: 'pastries', desc: 'Creamy cheesecake set on a Lotus Biscoff cookie crust, topped with melted cookie butter.', ingredients: 'Biscoff Biscuit Base, Biscoff Spread, Cream Cheese', image: 'assets/images/display_case.png', tag: 'Trending' },
    { id: 'cab-11', name: 'Blueberry Cheesecake', price: 150, category: 'pastries', desc: 'Rich, baked New York-style cheesecake topped with tangy blueberry compote.', ingredients: 'Blueberry Glaze, Cream Cheese, Graham Cracker Crust', image: 'assets/images/display_case.png', tag: 'Best Seller' },
    { id: 'cab-12', name: 'Mango Pudding', price: 100, category: 'pastries', desc: 'Smooth, velvety cold mango custard pudding topped with fresh mango purée.', ingredients: 'Alphonso Mango Pulp, Milk, Cream, Gelatin-Free', image: 'assets/images/display_case.png', tag: 'Seasonal' },
    { id: 'cab-13', name: 'Mango/Pecan Dessert', price: 95, category: 'pastries', desc: 'Individual dessert cup layered with sweet mango cream and crunchy glazed pecans.', ingredients: 'Pecans, Fresh Mango Puree, Butter Crumb Base', image: 'assets/images/display_case.png', tag: 'Nutty' }
];

// Shopping Cart State
let cart = [];

// Initialize DOM elements when loaded
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initMenu();
    initCabinet();
    initCart();
    initForms();
    updateCartDisplay();
});

// 1. Navigation Actions
function initNavigation() {
    const header = document.querySelector('header');
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('nav');
    const navLinks = document.querySelectorAll('nav a');

    // Sticky Nav on Scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Active section tracking on scroll
        const scrollPosition = window.scrollY + 120;
        document.querySelectorAll('section').forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPosition >= top && scrollPosition < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });

    // Mobile menu toggle
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            nav.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            if (nav.classList.contains('active')) {
                icon.className = 'fas fa-times';
            } else {
                icon.className = 'fas fa-bars';
            }
        });
    }

    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            if (menuToggle) {
                menuToggle.querySelector('i').className = 'fas fa-bars';
            }
        });
    });
}

// 2. Tabbed Catalog Rendering
function initMenu() {
    const tabContainer = document.querySelector('.menu-tabs');
    const gridContainer = document.querySelector('.menu-grid');

    if (!tabContainer || !gridContainer) return;

    // Filter menu by category
    const renderMenuGrid = (category) => {
        const filteredItems = menuItems.filter(item => {
            if (category === 'signature') return item.category === 'signature';
            if (category === 'brews') return item.category === 'brews';
            if (category === 'iced') return item.category === 'iced';
            if (category === 'frappucino') return item.category === 'frappucino';
            if (category === 'shakes') return item.category === 'shakes';
            if (category === 'reboot') return item.category === 'reboot';
            return false;
        });

        gridContainer.style.opacity = '0';
        gridContainer.style.transform = 'translateY(10px)';

        setTimeout(() => {
            gridContainer.innerHTML = '';
            filteredItems.forEach(item => {
                const card = document.createElement('div');
                card.className = 'menu-card';
                card.innerHTML = `
                    <div class="menu-card-top">
                        <div class="menu-card-header">
                            <h4 class="menu-item-name">${item.name}</h4>
                            <span class="menu-item-price">Rs ${item.price}</span>
                        </div>
                        <p class="menu-item-desc">${item.desc}</p>
                    </div>
                    <div class="menu-card-bottom">
                        <span class="menu-item-tag">
                            <i class="fas fa-tag"></i> ${item.tag}
                        </span>
                        <div class="btn-add-cart" data-id="${item.id}" title="Add to Order">
                            <i class="fas fa-plus"></i>
                        </div>
                    </div>
                `;
                gridContainer.appendChild(card);
            });

            // Re-attach add to cart listeners
            const addButtons = gridContainer.querySelectorAll('.btn-add-cart');
            addButtons.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const id = btn.getAttribute('data-id');
                    addToCart(id);
                    animateAddToCart(btn);
                });
            });

            gridContainer.style.opacity = '1';
            gridContainer.style.transform = 'translateY(0)';
        }, 300);
    };

    // Tab button click events
    const tabButtons = tabContainer.querySelectorAll('.menu-tab-btn');
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            tabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const cat = btn.getAttribute('data-category');
            renderMenuGrid(cat);
        });
    });

    // Initial render
    renderMenuGrid('signature');
}

// 3. Interactive Cabinet Displays
function initCabinet() {
    const hotspots = document.querySelectorAll('.shelf-hotspot');
    const detailsContainer = document.querySelector('.cabinet-item-detail');

    if (!hotspots.length || !detailsContainer) return;

    // Load cabinet item details
    const loadCabinetItem = (id) => {
        const item = menuItems.find(item => item.id === id);
        if (!item) return;

        detailsContainer.style.opacity = '0';
        detailsContainer.style.transform = 'scale(0.98)';

        setTimeout(() => {
            detailsContainer.innerHTML = `
                <div class="cabinet-item-header">
                    <h4 class="cabinet-item-name">${item.name}</h4>
                    <span class="cabinet-item-price">Rs ${item.price}</span>
                </div>
                <p class="cabinet-item-desc">${item.desc}</p>
                <div style="margin-bottom: 20px;">
                    <strong style="font-size: 0.85rem; color: var(--primary-dark); text-transform: uppercase;">Ingredients:</strong>
                    <p style="font-size: 0.9rem; color: var(--text-muted); margin-top: 5px;">${item.ingredients}</p>
                </div>
                <div class="cabinet-item-tags">
                    <span class="cabinet-item-tag accent"><i class="fas fa-certificate"></i> ${item.tag}</span>
                    <span class="cabinet-item-tag"><i class="fas fa-cookie-bite"></i> Freshly Prepared</span>
                </div>
                <button class="btn btn-primary btn-add-cabinet" data-id="${item.id}" style="width: 100%; border-radius: var(--radius-md); padding: 12px 0;">
                    <i class="fas fa-shopping-basket"></i> Add to Order
                </button>
            `;

            // Attach cart listener to new button
            const addBtn = detailsContainer.querySelector('.btn-add-cabinet');
            addBtn.addEventListener('click', () => {
                addToCart(item.id);
                // Simple button scale animation
                addBtn.style.transform = 'scale(0.95)';
                setTimeout(() => addBtn.style.transform = 'scale(1)', 100);
            });

            detailsContainer.style.opacity = '1';
            detailsContainer.style.transform = 'scale(1)';
        }, 250);
    };

    // Hotspot click events
    hotspots.forEach(spot => {
        spot.addEventListener('click', () => {
            hotspots.forEach(s => s.classList.remove('active'));
            spot.classList.add('active');
            const id = spot.getAttribute('data-item-id');
            loadCabinetItem(id);
        });
    });

    // Default item load (Jeera Cookies)
    loadCabinetItem('cab-1');
}

// 4. Shopping Cart Drawer Logic
function initCart() {
    const cartFloatingBtn = document.querySelector('.cart-floating-btn');
    const overlay = document.querySelector('.cart-drawer-overlay');
    const closeBtn = document.querySelector('.cart-close-btn');

    if (!cartFloatingBtn || !overlay || !closeBtn) return;

    // Toggle drawer open
    cartFloatingBtn.addEventListener('click', () => {
        overlay.classList.add('active');
    });

    // Close drawer
    closeBtn.addEventListener('click', () => {
        overlay.classList.remove('active');
    });

    // Close on overlay background click
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            overlay.classList.remove('active');
        }
    });
}

function addToCart(id) {
    const item = menuItems.find(item => item.id === id);
    if (!item) return;

    const existingItem = cart.find(cartItem => cartItem.id === id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: 1
        });
    }

    updateCartDisplay();
}

function updateCartDisplay() {
    const container = document.querySelector('.cart-items-container');
    const badge = document.querySelector('.cart-floating-btn .cart-count');
    const subtotalEl = document.getElementById('cart-subtotal');
    const taxesEl = document.getElementById('cart-taxes');
    const totalEl = document.getElementById('cart-total');
    const checkoutBtn = document.querySelector('.checkout-btn');

    if (!container) return;

    // Calculate details
    const totalQty = cart.reduce((total, item) => total + item.quantity, 0);
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const taxes = Math.round(subtotal * 0.05); // 5% GST
    const total = subtotal + taxes;

    // Update floating badge
    if (badge) {
        badge.innerText = totalQty;
        badge.style.display = totalQty > 0 ? 'flex' : 'none';
    }

    // Render items list
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="cart-empty-message">
                <i class="fas fa-shopping-basket"></i>
                <p>Your basket is empty.</p>
                <span style="font-size: 0.85rem; color: var(--text-muted); display: block; margin-top: 10px;">Select from our menu to begin ordering!</span>
            </div>
        `;
        if (checkoutBtn) checkoutBtn.style.display = 'none';
    } else {
        container.innerHTML = '';
        cart.forEach(item => {
            const cartEl = document.createElement('div');
            cartEl.className = 'cart-item';
            cartEl.innerHTML = `
                <div>
                    <div style="background: var(--bg-cream-dark); width: 50px; height: 50px; border-radius: var(--radius-sm); display: flex; justify-content: center; align-items: center; border: 1px solid var(--glass-border);">
                        <i class="fas fa-cookie-bite" style="color: var(--primary-light); font-size: 1.2rem;"></i>
                    </div>
                </div>
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>Rs ${item.price}</p>
                    <div class="cart-item-qty">
                        <div class="qty-btn" onclick="adjustQty('${item.id}', -1)"><i class="fas fa-minus"></i></div>
                        <span class="qty-val">${item.quantity}</span>
                        <div class="qty-btn" onclick="adjustQty('${item.id}', 1)"><i class="fas fa-plus"></i></div>
                    </div>
                </div>
                <div style="text-align: right;">
                    <span class="cart-item-total">Rs ${item.price * item.quantity}</span>
                    <br>
                    <span class="cart-item-remove" onclick="adjustQty('${item.id}', -${item.quantity})">Remove</span>
                </div>
            `;
            container.appendChild(cartEl);
        });
        if (checkoutBtn) checkoutBtn.style.display = 'block';
    }

    // Update totals
    if (subtotalEl) subtotalEl.innerText = `Rs ${subtotal}`;
    if (taxesEl) taxesEl.innerText = `Rs ${taxes}`;
    if (totalEl) totalEl.innerText = `Rs ${total}`;
}

// Qty adjuster exposed globally for inline HTML event binding
window.adjustQty = (id, change) => {
    const item = cart.find(cartItem => cartItem.id === id);
    if (!item) return;

    item.quantity += change;
    if (item.quantity <= 0) {
        cart = cart.filter(cartItem => cartItem.id !== id);
    }
    updateCartDisplay();
};

function animateAddToCart(btn) {
    // Mini visual scale-pulse
    btn.style.transform = 'scale(1.3)';
    btn.style.background = 'var(--accent-gold)';
    btn.style.color = 'var(--primary-dark)';

    setTimeout(() => {
        btn.style.transform = '';
        btn.style.background = '';
        btn.style.color = '';
    }, 300);
}

// 5. Booking and Checkout Forms Modals
function initForms() {
    const bookingForm = document.getElementById('bookingForm');
    const checkoutForm = document.getElementById('checkoutForm');
    const checkoutBtn = document.querySelector('.checkout-btn');

    // Modals
    const checkoutModal = document.getElementById('checkoutModal');
    const reservationModal = document.getElementById('reservationModal');
    const genericSuccessModal = document.getElementById('successModal');

    // Open Checkout Modal
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            document.querySelector('.cart-drawer-overlay').classList.remove('active');
            openModal(checkoutModal);
        });
    }

    // Reservation Banner Trigger
    const bannerBookBtn = document.querySelector('.btn-banner-book');
    if (bannerBookBtn) {
        bannerBookBtn.addEventListener('click', () => {
            openModal(reservationModal);
        });
    }

    // Close triggers
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', () => {
            closeAllModals();
        });
    });

    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeAllModals();
        });
    });

    // Handle Reservation Form Submit
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('resName').value;
            const date = document.getElementById('resDate').value;
            const time = document.getElementById('resTime').value;
            const guests = document.getElementById('resGuests').value;

            // Mock success code
            const code = 'SIT' + Math.floor(1000 + Math.random() * 9000);

            closeAllModals();
            showSuccess(
                'Reservation Confirmed!',
                `Thank you, ${name}. Your table for ${guests} guests has been reserved for ${date} at ${time}.`,
                code
            );
            bookingForm.reset();
        });
    }

    // Handle Order Checkout Form Submit
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('orderName').value;
            const phone = document.getElementById('orderPhone').value;
            const location = document.getElementById('orderLocation').value;

            // Mock success code
            const code = 'ORD' + Math.floor(10000 + Math.random() * 90000);

            cart = []; // clear cart
            updateCartDisplay();
            closeAllModals();

            showSuccess(
                'Order Placed successfully!',
                `Thank you, ${name}. Your fresh bakery order has been placed. We will contact you at ${phone} to confirm the pickup/delivery.`,
                code
            );
            checkoutForm.reset();
        });
    }
}

function openModal(modal) {
    if (!modal) return;
    modal.classList.add('active');
}

function closeAllModals() {
    document.querySelectorAll('.modal-overlay').forEach(modal => {
        modal.classList.remove('active');
    });
}

function showSuccess(title, desc, code) {
    const modal = document.getElementById('successModal');
    if (!modal) return;

    modal.querySelector('.modal-title').innerText = title;
    modal.querySelector('.success-desc').innerText = desc;
    modal.querySelector('.success-code').innerText = code;

    openModal(modal);
}
