// DYNAMIC PRICING MATRICES
const pricingData = {
    prime: {
        name: "PRIME Standard",
        basePrice: 100,
        desc: "Affordable premium standard hybrid wiper blade featuring high-grade natural rubber and a simple direct hook design. Perfect for standard clear weather vision.",
        image: "assets/prime_wiper.png",
        prices: {
            "16": 100, "17": 110, "18": 120, "19": 130, "20": 140,
            "21": 150, "22": 160, "23": 170, "24": 180, "25": 190, "26": 200
        }
    },
    profit: {
        name: "PRO-FIT Hybrid",
        basePrice: 125,
        desc: "Flagship hybrid aerodynamic wiper blade engineered with a weatherproof carbon coating, whisper quiet acoustics, and a wind spoiler spoiler to prevent wind lift at high speeds.",
        image: "assets/profit_wiper.jpg",
        prices: {
            "16": 125, "17": 135, "18": 145, "19": 155, "20": 165,
            "21": 175, "22": 185, "23": 195, "24": 205, "25": 215, "26": 225
        }
    }
};

// VEHICLE FITMENT LOOKUP DATABASE
const vehicleDatabase = {
    "Maruti Suzuki": {
        "Swift": {
            "2010 - 2017": { driver: 21, passenger: 19 },
            "2018 - 2026": { driver: 21, passenger: 19 }
        },
        "Baleno": {
            "2015 - 2026": { driver: 22, passenger: 18 }
        },
        "Vitara Brezza": {
            "2016 - 2022": { driver: 22, passenger: 18 }
        },
        "Ertiga": {
            "2012 - 2026": { driver: 22, passenger: 16 }
        }
    },
    "Hyundai": {
        "i20": {
            "2014 - 2020": { driver: 24, passenger: 16 },
            "2021 - 2026": { driver: 24, passenger: 16 }
        },
        "Creta": {
            "2015 - 2019": { driver: 24, passenger: 16 },
            "2020 - 2026": { driver: 24, passenger: 16 }
        },
        "Verna": {
            "2017 - 2026": { driver: 24, passenger: 16 }
        }
    },
    "Honda": {
        "City": {
            "2014 - 2019": { driver: 24, passenger: 14 },
            "2020 - 2026": { driver: 24, passenger: 14 }
        },
        "Amaze": {
            "2013 - 2018": { driver: 22, passenger: 16 },
            "2019 - 2026": { driver: 22, passenger: 16 }
        }
    },
    "Toyota": {
        "Fortuner": {
            "2009 - 2015": { driver: 21, passenger: 19 },
            "2016 - 2026": { driver: 22, passenger: 16 }
        },
        "Innova Crysta": {
            "2016 - 2026": { driver: 26, passenger: 16 }
        }
    },
    "Tata": {
        "Nexon": {
            "2017 - 2026": { driver: 24, passenger: 16 }
        },
        "Harrier": {
            "2019 - 2026": { driver: 26, passenger: 17 }
        },
        "Altroz": {
            "2020 - 2026": { driver: 24, passenger: 16 }
        }
    },
    "Mahindra": {
        "XUV500": {
            "2011 - 2021": { driver: 26, passenger: 20 }
        },
        "Thar": {
            "2020 - 2026": { driver: 18, passenger: 18 }
        },
        "Scorpio Classic": {
            "2002 - 2026": { driver: 20, passenger: 20 }
        }
    }
};

// STATE INITIALIZATION
let cart = JSON.parse(localStorage.getItem('profit_cart')) || [];
let activeProductConfig = "profit"; // "prime" or "profit"
let activeSizeConfig = 24;
let activeQtyConfig = 1;
let selectedSizes = {
    prime: 20,
    profit: 24
};

// DOM ELEMENTS CACHE
const DOM = {
    primeSizeChips: document.getElementById('prime-size-chips'),
    profitSizeChips: document.getElementById('profit-size-chips'),
    
    // Configurator Panel
    configTabs: document.querySelectorAll('.config-tab'),
    configName: document.getElementById('config-product-name'),
    configDesc: document.getElementById('config-product-desc'),
    configSizeDisplay: document.getElementById('config-active-size'),
    configSlider: document.getElementById('config-size-slider'),
    configQtyMinus: document.getElementById('config-qty-minus'),
    configQtyPlus: document.getElementById('config-qty-plus'),
    configQtyVal: document.getElementById('config-qty-val'),
    configPrice: document.getElementById('config-price-display'),
    configAddCart: document.getElementById('config-add-to-cart'),
    configBuyNow: document.getElementById('config-buy-now'),
    
    // Viewport Elements
    viewportImg: document.getElementById('viewport-active-img'),
    viewportGlow: document.getElementById('viewport-glow-effect'),
    interactiveViewport: document.getElementById('interactive-viewport'),
    zoomLens: document.getElementById('zoom-magnifier'),
    
    // Finder Dropdowns
    brandSelect: document.getElementById('car-brand'),
    modelSelect: document.getElementById('car-model'),
    yearSelect: document.getElementById('car-year'),
    finderResult: document.getElementById('finder-result-container'),
    resultCarName: document.getElementById('result-car-name'),
    driverSizeVal: document.getElementById('driver-size-val'),
    passengerSizeVal: document.getElementById('passenger-size-val'),
    btnApplyRecommended: document.getElementById('btn-apply-recommended'),
    
    // Cart Drawer Elements
    cartToggle: document.getElementById('cart-drawer-toggle'),
    cartClose: document.getElementById('cart-drawer-close'),
    cartDrawer: document.getElementById('cart-drawer'),
    cartOverlay: document.getElementById('cart-drawer-overlay'),
    cartContainer: document.getElementById('cart-items-container'),
    cartBadge: document.getElementById('cart-badge-count'),
    cartSubtotal: document.getElementById('cart-subtotal'),
    cartFooter: document.getElementById('cart-summary-footer'),
    cartEmptyMsg: document.getElementById('cart-empty-msg'),
    btnCartCheckout: document.getElementById('btn-cart-checkout'),
    
    // Checkout Modal
    checkoutModal: document.getElementById('checkout-modal'),
    checkoutClose: document.getElementById('checkout-modal-close'),
    checkoutForm: document.getElementById('order-checkout-form'),
    checkoutSummary: document.getElementById('checkout-summary-items'),
    checkoutGrandTotal: document.getElementById('checkout-grand-total'),
    btnSubmitOrder: document.getElementById('btn-submit-order'),
    btnWhatsappOrder: document.getElementById('btn-whatsapp-order'),
    paymentOptions: document.querySelectorAll('.payment-option-card'),
    
    // Success Modal
    successModal: document.getElementById('success-modal'),
    successClose: document.getElementById('btn-success-close'),
    successOrderId: document.getElementById('success-order-id'),
    successPayment: document.getElementById('success-payment-method'),
    successDetails: document.getElementById('success-cust-details'),
    successAddress: document.getElementById('success-cust-address'),
    
    // Header
    mobileMenuBtn: document.getElementById('mobile-menu-btn'),
    mainNavbar: document.getElementById('main-navbar'),
    navLinks: document.querySelectorAll('.nav-link'),
};

// INITIALIZATION WORKFLOW
document.addEventListener('DOMContentLoaded', () => {
    initSizeSelectors();
    initFinderDropdowns();
    init3DTiltEffect();
    initZoomEffect();
    updateCartUI();
    
    // Register Card Buttons
    document.querySelectorAll('.btn-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const prod = e.target.getAttribute('data-product');
            addToCart(prod, selectedSizes[prod], 1);
            openCart();
        });
    });

    document.querySelectorAll('.btn-buy').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const prod = e.target.getAttribute('data-product');
            addToCart(prod, selectedSizes[prod], 1);
            openCheckout();
        });
    });

    // Auto image fallback handler if images were uploaded to the root directory on GitHub instead of /assets/
    document.querySelectorAll('img').forEach(img => {
        if (img.complete && img.naturalWidth === 0) {
            handleImgError(img);
        }
        img.addEventListener('error', function() {
            handleImgError(this);
        });
    });

    function handleImgError(imageEl) {
        const currentSrc = imageEl.getAttribute('src');
        if (currentSrc && currentSrc.startsWith('assets/')) {
            const filename = currentSrc.substring(7);
            if (!imageEl.getAttribute('data-fallback-tried')) {
                imageEl.setAttribute('data-fallback-tried', 'true');
                imageEl.src = filename;
            }
        }
    }
});

// SIZE SELECTORS GENERATOR
function initSizeSelectors() {
    const sizes = Array.from({length: 11}, (_, i) => 16 + i); // 16" to 26"
    
    // Generate for PRIME
    sizes.forEach(size => {
        const chip = document.createElement('span');
        chip.className = `size-chip ${size === selectedSizes.prime ? 'active' : ''}`;
        chip.textContent = `${size}″`;
        chip.addEventListener('click', () => {
            selectedSizes.prime = size;
            updateCardSizes('prime', size);
        });
        DOM.primeSizeChips.appendChild(chip);
    });

    // Generate for PRO-FIT
    sizes.forEach(size => {
        const chip = document.createElement('span');
        chip.className = `size-chip ${size === selectedSizes.profit ? 'active' : ''}`;
        chip.textContent = `${size}″`;
        chip.addEventListener('click', () => {
            selectedSizes.profit = size;
            updateCardSizes('profit', size);
        });
        DOM.profitSizeChips.appendChild(chip);
    });
}

function updateCardSizes(prod, size) {
    // Update active chip classes
    const container = prod === 'prime' ? DOM.primeSizeChips : DOM.profitSizeChips;
    container.querySelectorAll('.size-chip').forEach(c => {
        c.classList.toggle('active', parseInt(c.textContent) === size);
    });
    
    // Update Price display
    const priceText = document.querySelector(`#${prod}-section .price-val`);
    priceText.textContent = `₹${pricingData[prod].prices[size]}`;
    
    // Synchronize Configurator if active
    if (activeProductConfig === prod) {
        activeSizeConfig = size;
        DOM.configSlider.value = size;
        DOM.configSizeDisplay.textContent = `${size}″ (${getSizeInMm(size)}mm)`;
        updateConfigPrice();
    }
}

// 3D SHOWROOM PARALLAX TILT
function init3DTiltEffect() {
    const target = DOM.interactiveViewport;
    
    target.addEventListener('mousemove', (e) => {
        const rect = target.getBoundingClientRect();
        // Calculate normalized cursor position from center (-0.5 to 0.5)
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        
        // Tilt elements with perspective rotation
        DOM.viewportImg.style.transform = `rotateY(${x * 35}deg) rotateX(${-y * 35}deg) scale(1.05)`;
        
        // Move lighting gradient in reverse for depth reflection
        DOM.viewportGlow.style.transform = `translate(${-50 + x * -40}%, ${-50 + y * -40}%)`;
    });
    
    target.addEventListener('mouseleave', () => {
        DOM.viewportImg.style.transform = 'rotateY(0deg) rotateX(0deg) scale(1)';
        DOM.viewportGlow.style.transform = 'translate(-50%, -50%)';
    });
}

// MAGNIFYING LENS ZOOM EFFECT
function initZoomEffect() {
    const target = DOM.interactiveViewport;
    const lens = DOM.zoomLens;
    
    target.addEventListener('mousemove', (e) => {
        const rect = target.getBoundingClientRect();
        
        // Relative mouse coordinates
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Constrain lens boundary inside container
        const lensWidth = lens.offsetWidth;
        const lensHeight = lens.offsetHeight;
        let left = x - lensWidth / 2;
        let top = y - lensHeight / 2;
        
        if (left < 0) left = 0;
        if (left > rect.width - lensWidth) left = rect.width - lensWidth;
        if (top < 0) top = 0;
        if (top > rect.height - lensHeight) top = rect.height - lensHeight;
        
        lens.style.left = `${left}px`;
        lens.style.top = `${top}px`;
        
        // Zoom magnification details (2x scale factor)
        lens.style.backgroundImage = `url('${DOM.viewportImg.src}')`;
        lens.style.backgroundSize = `${rect.width * 2}px ${rect.height * 2}px`;
        lens.style.backgroundPosition = `-${(x * 2) - lensWidth / 2}px -${(y * 2) - lensHeight / 2}px`;
    });
}

// CONFIGURATOR TAB SELECTOR & SLIDER
DOM.configTabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
        DOM.configTabs.forEach(t => t.classList.remove('active'));
        e.target.classList.add('active');
        
        activeProductConfig = e.target.getAttribute('data-tab-product');
        activeSizeConfig = selectedSizes[activeProductConfig];
        
        // Update configurator form state
        DOM.configName.textContent = pricingData[activeProductConfig].name;
        DOM.configDesc.textContent = pricingData[activeProductConfig].desc;
        DOM.viewportImg.src = pricingData[activeProductConfig].image;
        DOM.configSlider.value = activeSizeConfig;
        DOM.configSizeDisplay.textContent = `${activeSizeConfig}″ (${getSizeInMm(activeSizeConfig)}mm)`;
        
        updateConfigPrice();
    });
});

DOM.configSlider.addEventListener('input', (e) => {
    const size = parseInt(e.target.value);
    activeSizeConfig = size;
    selectedSizes[activeProductConfig] = size;
    
    // Sync back to standard cards
    updateCardSizes(activeProductConfig, size);
    
    DOM.configSizeDisplay.textContent = `${size}″ (${getSizeInMm(size)}mm)`;
    updateConfigPrice();
});

// Configurator Qty controls
DOM.configQtyMinus.addEventListener('click', () => {
    if (activeQtyConfig > 1) {
        activeQtyConfig--;
        DOM.configQtyVal.textContent = activeQtyConfig;
        updateConfigPrice();
    }
});

DOM.configQtyPlus.addEventListener('click', () => {
    activeQtyConfig++;
    DOM.configQtyVal.textContent = activeQtyConfig;
    updateConfigPrice();
});

function updateConfigPrice() {
    const itemPrice = pricingData[activeProductConfig].prices[activeSizeConfig];
    DOM.configPrice.textContent = `₹${itemPrice * activeQtyConfig}`;
}

DOM.configAddCart.addEventListener('click', () => {
    addToCart(activeProductConfig, activeSizeConfig, activeQtyConfig);
    // reset configurator quantity input
    activeQtyConfig = 1;
    DOM.configQtyVal.textContent = 1;
    updateConfigPrice();
    openCart();
});

DOM.configBuyNow.addEventListener('click', () => {
    addToCart(activeProductConfig, activeSizeConfig, activeQtyConfig);
    activeQtyConfig = 1;
    DOM.configQtyVal.textContent = 1;
    updateConfigPrice();
    openCheckout();
});

// AUTO RECOMMENDED FITMENT LOOKUP
function initFinderDropdowns() {
    // Populate brands
    Object.keys(vehicleDatabase).forEach(brand => {
        const opt = document.createElement('option');
        opt.value = brand;
        opt.textContent = brand;
        DOM.brandSelect.appendChild(opt);
    });

    DOM.brandSelect.addEventListener('change', (e) => {
        const brand = e.target.value;
        DOM.modelSelect.innerHTML = '<option value="" disabled selected>Choose Car Model</option>';
        DOM.yearSelect.innerHTML = '<option value="" disabled selected>Choose Year</option>';
        DOM.modelSelect.disabled = false;
        DOM.yearSelect.disabled = true;
        DOM.finderResult.style.display = 'none';

        Object.keys(vehicleDatabase[brand]).forEach(model => {
            const opt = document.createElement('option');
            opt.value = model;
            opt.textContent = model;
            DOM.modelSelect.appendChild(opt);
        });
    });

    DOM.modelSelect.addEventListener('change', (e) => {
        const brand = DOM.brandSelect.value;
        const model = e.target.value;
        DOM.yearSelect.innerHTML = '<option value="" disabled selected>Choose Year</option>';
        DOM.yearSelect.disabled = false;
        DOM.finderResult.style.display = 'none';

        Object.keys(vehicleDatabase[brand][model]).forEach(yearRange => {
            const opt = document.createElement('option');
            opt.value = yearRange;
            opt.textContent = yearRange;
            DOM.yearSelect.appendChild(opt);
        });
    });

    DOM.yearSelect.addEventListener('change', (e) => {
        const brand = DOM.brandSelect.value;
        const model = DOM.modelSelect.value;
        const year = e.target.value;
        
        const fitment = vehicleDatabase[brand][model][year];
        
        // Update recommended displays
        DOM.resultCarName.textContent = `${brand} ${model} (${year})`;
        DOM.driverSizeVal.textContent = `${fitment.driver}″`;
        DOM.passengerSizeVal.textContent = `${fitment.passenger}″`;
        
        DOM.finderResult.style.display = 'flex';
        DOM.finderResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    // Apply Recommended Sizes click
    DOM.btnApplyRecommended.addEventListener('click', () => {
        const dSize = parseInt(DOM.driverSizeVal.textContent);
        const pSize = parseInt(DOM.passengerSizeVal.textContent);
        
        // Auto-configure the active sizing on the cards
        selectedSizes.profit = dSize;
        updateCardSizes('profit', dSize);
        
        selectedSizes.prime = pSize;
        updateCardSizes('prime', pSize);
        
        // Scroll directly to product showroom
        document.getElementById('wipers').scrollIntoView({ behavior: 'smooth' });
    });
}

// SHOPPING CART CORE PROCESSES
function addToCart(productId, size, qty) {
    const existingIndex = cart.findIndex(item => item.id === productId && item.size === size);
    
    if (existingIndex > -1) {
        cart[existingIndex].qty += qty;
    } else {
        cart.push({
            id: productId,
            size: size,
            qty: qty
        });
    }
    
    saveCart();
    updateCartUI();
}

function updateQty(index, delta) {
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }
    saveCart();
    updateCartUI();
}

function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
    updateCartUI();
}

function saveCart() {
    localStorage.setItem('profit_cart', JSON.stringify(cart));
}

function updateCartUI() {
    // Clear dynamic list
    DOM.cartContainer.innerHTML = '';
    
    let totalItems = 0;
    let subtotal = 0;
    
    if (cart.length === 0) {
        DOM.cartContainer.appendChild(DOM.cartEmptyMsg);
        DOM.cartFooter.style.display = 'none';
        DOM.cartBadge.textContent = '0';
        DOM.cartBadge.style.display = 'none';
        return;
    }

    DOM.cartEmptyMsg.remove();
    DOM.cartFooter.style.display = 'block';
    
    cart.forEach((item, index) => {
        const productInfo = pricingData[item.id];
        const unitPrice = productInfo.prices[item.size];
        const itemTotal = unitPrice * item.qty;
        
        totalItems += item.qty;
        subtotal += itemTotal;
        
        const itemHTML = `
            <div class="cart-item">
                <div class="cart-item-img-box">
                    <img src="${productInfo.image}" alt="${productInfo.name}" class="cart-item-img">
                </div>
                <div class="cart-item-details">
                    <span class="cart-item-name">${productInfo.name}</span>
                    <span class="cart-item-desc">Size: ${item.size}″ (${getSizeInMm(item.size)}mm)</span>
                    <div class="cart-item-qty-row">
                        <span class="cart-item-qty-lbl">Qty:</span>
                        <div class="cart-item-qty-counter">
                            <button class="cart-item-qty-btn minus-btn" data-index="${index}">-</button>
                            <span class="cart-item-qty-val">${item.qty}</span>
                            <button class="cart-item-qty-btn plus-btn" data-index="${index}">+</button>
                        </div>
                    </div>
                </div>
                <div class="cart-item-right">
                    <span class="cart-item-price">₹${itemTotal}</span>
                    <span class="btn-remove-item" data-index="${index}">Remove</span>
                </div>
            </div>
        `;
        
        DOM.cartContainer.insertAdjacentHTML('beforeend', itemHTML);
    });
    
    DOM.cartBadge.textContent = totalItems;
    DOM.cartBadge.style.display = 'flex';
    
    // Scale bump cart badge
    DOM.cartBadge.classList.add('bump');
    setTimeout(() => DOM.cartBadge.classList.remove('bump'), 300);
    
    DOM.cartSubtotal.textContent = `₹${subtotal}`;
    
    // Register actions inside cart list
    DOM.cartContainer.querySelectorAll('.minus-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const idx = parseInt(e.target.getAttribute('data-index'));
            updateQty(idx, -1);
        });
    });
    
    DOM.cartContainer.querySelectorAll('.plus-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const idx = parseInt(e.target.getAttribute('data-index'));
            updateQty(idx, 1);
        });
    });
    
    DOM.cartContainer.querySelectorAll('.btn-remove-item').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const idx = parseInt(e.target.getAttribute('data-index'));
            removeItem(idx);
        });
    });
}

// CART DRAWER INTERFACES
DOM.cartToggle.addEventListener('click', openCart);
DOM.cartClose.addEventListener('click', closeCart);
DOM.cartOverlay.addEventListener('click', closeCart);

function openCart() {
    DOM.cartDrawer.classList.add('active');
    DOM.cartOverlay.classList.add('active');
}

function closeCart() {
    DOM.cartDrawer.classList.remove('active');
    DOM.cartOverlay.classList.remove('active');
}

// CHECKOUT MODULE
DOM.btnCartCheckout.addEventListener('click', () => {
    closeCart();
    openCheckout();
});

DOM.checkoutClose.addEventListener('click', closeCheckout);

function openCheckout() {
    // Populate order summary
    DOM.checkoutSummary.innerHTML = '';
    let grandTotal = 0;
    
    cart.forEach(item => {
        const productInfo = pricingData[item.id];
        const unitPrice = productInfo.prices[item.size];
        const itemTotal = unitPrice * item.qty;
        grandTotal += itemTotal;
        
        const summaryHTML = `
            <div class="summary-item-row">
                <span class="summary-item-name">${productInfo.name} (${item.size}″) x${item.qty}</span>
                <span class="summary-item-price">₹${itemTotal}</span>
            </div>
        `;
        DOM.checkoutSummary.insertAdjacentHTML('beforeend', summaryHTML);
    });
    
    DOM.checkoutGrandTotal.textContent = `₹${grandTotal}`;
    DOM.checkoutModal.classList.add('active');
}

function closeCheckout() {
    DOM.checkoutModal.classList.remove('active');
}

// Payment card visual toggles
DOM.paymentOptions.forEach(card => {
    card.addEventListener('click', (e) => {
        DOM.paymentOptions.forEach(c => c.classList.remove('active'));
        const activeCard = e.target.closest('.payment-option-card');
        activeCard.classList.add('active');
        activeCard.querySelector('input[type="radio"]').checked = true;
    });
});

// CHECKOUT SUBMISSION HANDLING
DOM.checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    submitOrderFlow('Standard');
});

DOM.btnWhatsappOrder.addEventListener('click', () => {
    // Trigger standard validation check before sending to WhatsApp
    if (DOM.checkoutForm.checkValidity()) {
        submitOrderFlow('WhatsApp');
    } else {
        DOM.checkoutForm.reportValidity();
    }
});

function submitOrderFlow(type) {
    const name = document.getElementById('cust-name').value;
    const phone = document.getElementById('cust-phone').value;
    const address = document.getElementById('cust-address').value;
    const city = document.getElementById('cust-city').value;
    const state = document.getElementById('cust-state').value;
    const pincode = document.getElementById('cust-pincode').value;
    const payment = document.querySelector('input[name="payment-method"]:checked').value;
    
    const grandTotalText = DOM.checkoutGrandTotal.textContent;
    const orderId = `PF-${Math.floor(100000 + Math.random() * 900000)}`;
    
    // Construct prefilled whatsapp message
    let msg = `*PRO-FIT AUTOMOTIVE ORDER*\n`;
    msg += `--------------------------------------\n`;
    msg += `*Order ID:* ${orderId}\n`;
    msg += `*Customer:* ${name}\n`;
    msg += `*Phone:* ${phone}\n`;
    msg += `*Shipping Address:* ${address}, ${city}, ${state} - ${pincode}\n`;
    msg += `*Payment Method:* ${payment}\n\n`;
    msg += `*Ordered Items:*\n`;
    
    cart.forEach(item => {
        const productInfo = pricingData[item.id];
        const unitPrice = productInfo.prices[item.size];
        msg += `- ${item.qty}x ${productInfo.name} (${item.size}″) @ ₹${unitPrice}/unit\n`;
    });
    
    msg += `\n*Grand Total:* ${grandTotalText}\n`;
    msg += `--------------------------------------\n`;
    msg += `Please confirm my order. Thank you!`;
    
    const waLink = `https://wa.me/916364420190?text=${encodeURIComponent(msg)}`;
    window.open(waLink, '_blank');
    
    // Clear state
    cart = [];
    saveCart();
    updateCartUI();
    
    // Close checkout
    closeCheckout();
    
    // Open Confirmation modal
    DOM.successOrderId.textContent = `#${orderId}`;
    DOM.successPayment.textContent = payment === 'COD' ? 'Cash On Delivery' : 'Online Payment';
    DOM.successDetails.textContent = `${name}, +91 ${phone}`;
    DOM.successAddress.textContent = `${address}, ${city}, ${state} - ${pincode}`;
    DOM.successModal.classList.add('active');
}

DOM.successClose.addEventListener('click', () => {
    DOM.successModal.classList.remove('active');
    // Scroll back to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// MOBILE MENU DROPDOWN
DOM.mobileMenuBtn.addEventListener('click', () => {
    DOM.mobileMenuBtn.classList.toggle('active');
    DOM.mainNavbar.classList.toggle('active');
});

DOM.navLinks.forEach(link => {
    link.addEventListener('click', () => {
        DOM.mobileMenuBtn.classList.remove('active');
        DOM.mainNavbar.classList.remove('active');
    });
});

// UTILITY FUNCTIONS
function getSizeInMm(inches) {
    return Math.round(inches * 25.4);
}

// SCROLL TRACKER FOR HEADER ACTIVE LINKS
window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 100;
    
    document.querySelectorAll('section').forEach(sec => {
        const id = sec.getAttribute('id');
        if (!id) return;
        
        const top = sec.offsetTop;
        const height = sec.offsetHeight;
        
        if (scrollPos >= top && scrollPos < top + height) {
            DOM.navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});
