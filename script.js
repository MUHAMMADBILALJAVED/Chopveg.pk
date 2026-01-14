
// Data for categories
let categories = [
    { id: 1, name: "Fresh Vegetables", slug: "vegetables", image: "https://images.unsplash.com/photo-1597362925123-77861d3fbac7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" },
    { id: 2, name: "Fresh Fruits", slug: "fruits", image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" },
    { id: 3, name: "Meat & Poultry", slug: "meat", image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" },
    { id: 4, name: "Dairy & Eggs", slug: "dairy", image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80" },
    { id: 5, name: "Bakery", slug: "bakery", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1172&q=80" },
    { id: 6, name: "Beverages", slug: "beverages", image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1257&q=80" }
];

// Data for products
let products = [
    { id: 1, name: "Fresh Tomatoes", price: 120, originalPrice: 150, rating: 4.5, reviews: 128, image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", badge: "Sale", category: "vegetables", stock: 50 },
    { id: 2, name: "Premium Beef Mince", price: 850, originalPrice: 950, rating: 4.8, reviews: 89, image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", badge: "Popular", category: "meat", stock: 25 },
    { id: 3, name: "Fresh Milk 1L", price: 180, originalPrice: null, rating: 4.7, reviews: 256, image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1171&q=80", badge: null, category: "dairy", stock: 100 },
    { id: 4, name: "Organic Bananas", price: 220, originalPrice: 250, rating: 4.3, reviews: 94, image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1160&q=80", badge: "Organic", category: "fruits", stock: 75 },
    { id: 5, name: "Fresh Chicken Breast", price: 650, originalPrice: 720, rating: 4.6, reviews: 167, image: "https://images.unsplash.com/photo-1604503468505-6f5d2f7f10c5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", badge: "Sale", category: "meat", stock: 40 },
    { id: 6, name: "Brown Eggs (Dozen)", price: 280, originalPrice: null, rating: 4.9, reviews: 312, image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", badge: "Farm Fresh", category: "dairy", stock: 120 },
    { id: 7, name: "Whole Wheat Bread", price: 120, originalPrice: 140, rating: 4.2, reviews: 78, image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1172&q=80", badge: null, category: "bakery", stock: 60 },
    { id: 8, name: "Fresh Potatoes 1kg", price: 80, originalPrice: 100, rating: 4.4, reviews: 203, image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", badge: "Sale", category: "vegetables", stock: 200 },
    { id: 9, name: "Fresh Carrots 500g", price: 70, originalPrice: 90, rating: 4.3, reviews: 156, image: "https://images.unsplash.com/photo-1598170845058-78131a90f4bf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", badge: null, category: "vegetables", stock: 150 },
    { id: 10, name: "Mangoes 1kg", price: 300, originalPrice: 350, rating: 4.7, reviews: 89, image: "https://images.unsplash.com/photo-1553279768-865429fa0078?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80", badge: "Seasonal", category: "fruits", stock: 80 },
    { id: 11, name: "Fresh Mutton", price: 1200, originalPrice: 1350, rating: 4.6, reviews: 67, image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", badge: "Premium", category: "meat", stock: 30 },
    { id: 12, name: "Butter 200g", price: 250, originalPrice: 280, rating: 4.4, reviews: 145, image: "https://images.unsplash.com/photo-1557734868-2e5b6e46e93b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", badge: null, category: "dairy", stock: 90 }
];

// Cart data - EMPTY as requested
let cartItems = [];

// DOM Elements
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mainNav = document.getElementById('mainNav');
const cartButton = document.getElementById('cartButton');
const cartSidebar = document.getElementById('cartSidebar');
const closeCart = document.getElementById('closeCart');
const overlay = document.getElementById('overlay');
const continueShopping = document.getElementById('continueShopping');
const checkoutBtn = document.getElementById('checkoutBtn');
const cartCount = document.getElementById('cartCount');
const cartHeaderCount = document.getElementById('cartHeaderCount');
const cartSubtotal = document.getElementById('cartSubtotal');
const deliveryCharge = document.getElementById('deliveryCharge');
const cartTotal = document.getElementById('cartTotal');
const checkoutPage = document.getElementById('checkoutPage');
const placeOrderBtn = document.getElementById('placeOrderBtn');
const categoriesDropdown = document.getElementById('categoriesDropdown');
const pageSections = document.querySelectorAll('.page-section');

// Initialize the page
document.addEventListener('DOMContentLoaded', function () {
    // Show only home page initially
    showPage('home');

    // Initialize all data
    renderCategories();
    renderFeaturedProducts();
    renderCategoryProducts();
    renderDealsProducts();
    renderAllProducts();
    renderRecipes();

    // Setup event listeners
    setupEventListeners();

    // Setup navigation
    setupNavigation();

    // Setup admin
    setupAdmin();
});

// Show specific page
function showPage(pageId) {
    // Hide all pages
    pageSections.forEach(section => {
        section.classList.remove('active');
    });

    // Show requested page
    const page = document.getElementById(pageId);
    if (page) {
        page.classList.add('active');
    }

    // Update active nav link
    updateActiveNavLink(pageId);

    // Close mobile menu if open
    closeMobileMenu();

    // Close cart sidebar if open
    closeCartSidebar();

    // Scroll to top
    window.scrollTo(0, 0);

    // Special handling for checkout page
    if (pageId === 'checkout') {
        showCheckoutPage();
    } else {
        // Hide checkout page if showing other pages
        checkoutPage.style.display = 'none';
        document.querySelector('main').style.display = 'block';
        document.querySelector('footer').style.display = 'block';
        document.querySelector('.whatsapp-float').style.display = 'flex';
    }
}

// Update active navigation link
function updateActiveNavLink(pageId) {
    const navLinks = document.querySelectorAll('.main-nav a');
    navLinks.forEach(link => {
        link.classList.remove('active');

        const href = link.getAttribute('href');
        if (href === `#${pageId}`) {
            link.classList.add('active');
        }

        // Special case for home
        if (pageId === 'home' && href === '#home') {
            link.classList.add('active');
        }
    });
}

// Setup navigation
function setupNavigation() {
    // Handle link clicks
    document.addEventListener('click', function (e) {
        if (e.target.tagName === 'A' && e.target.href) {
            const href = e.target.getAttribute('href');

            // Check if it's an internal link (starts with #)
            if (href.startsWith('#')) {
                e.preventDefault();

                const pageId = href.substring(1);
                showPage(pageId);
            }
        }
    });

    // Handle hash changes (browser back/forward)
    window.addEventListener('hashchange', function () {
        const pageId = window.location.hash.substring(1) || 'home';
        showPage(pageId);
    });

    // Fix categories dropdown
    categoriesDropdown.addEventListener('click', function(e) {
        if (window.innerWidth > 768) {
            // On desktop, just show dropdown
            return;
        } else {
            // On mobile, prevent default and toggle
            e.preventDefault();
            const parent = this.parentElement;
            parent.classList.toggle('active');
        }
    });
}

// Setup event listeners
function setupEventListeners() {
    // Mobile menu toggle
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);

    // Cart toggle
    cartButton.addEventListener('click', openCart);
    closeCart.addEventListener('click', closeCartSidebar);
    // continueShopping.addEventListener('click', closeCartSidebar);
    continueShopping.addEventListener('click', function() {
        closeCartSidebar();
        showPage('home');
    });
    overlay.addEventListener('click', closeAllOverlays);

    // Checkout button
    checkoutBtn.addEventListener('click', function () {
        if (cartItems.length === 0) {
            showNotification('Your cart is empty! Add some products first.');
            return;
        }

        // Close cart sidebar
        closeCartSidebar();

        // Show checkout page
        showCheckoutPage();
    });


    // ******Admin Login ******


    // Place order button
    placeOrderBtn.addEventListener('click', placeOrder);

    // Payment method change
    document.addEventListener('change', function (e) {
        if (e.target.name === 'payment') {
            const paymentDetails = document.getElementById('bankDetails');
            if (e.target.id === 'bankDeposit') {
                paymentDetails.classList.add('active');
            } else {
                paymentDetails.classList.remove('active');
            }
        }
    });

    // Shipping method change
    document.addEventListener('change', function (e) {
        if (e.target.name === 'shipping') {
            updateCheckoutShipping();
        }
    });

    // Sort products
    const sortSelect = document.getElementById('sortProducts');
    if (sortSelect) {
        sortSelect.addEventListener('change', sortProducts);
    }

    // Dropdown menus for mobile
    const dropdowns = document.querySelectorAll('.dropdown > a');
    dropdowns.forEach(dropdown => {
        dropdown.addEventListener('click', function (e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                const parent = this.parentElement;
                parent.classList.toggle('active');
            }
        });
    });
}

// Close all overlays
function closeAllOverlays() {
    cartSidebar.classList.remove('active');
    // ******Admin Login ******
    // adminPanel.classList.remove('active');
    // loginPanel.classList.remove('active');
    // ******Admin Login ******
    overlay.classList.remove('active');
    mainNav.classList.remove('active');
}

// Render categories on homepage
function renderCategories() {
    const categoriesContainer = document.getElementById('categoriesContainer');
    if (!categoriesContainer) return;

    categoriesContainer.innerHTML = '';
    categories.forEach(category => {
        const categoryCard = document.createElement('div');
        categoryCard.className = 'category-card';
        categoryCard.innerHTML = `
            <a href="#category-${category.slug}" style="text-decoration: none; color: inherit;">
                <div class="category-img">
                    <img src="${category.image}" alt="${category.name}">
                </div>
                <div class="category-content">
                    <h3>${category.name}</h3>
                    <a href="#" style="display: inline-block; margin-top: 10px; color: var(--primary-color); font-weight: 500;">Shop Now →</a>
                </div>
            </a>    
        `;
        categoriesContainer.appendChild(categoryCard);
    });
}

// Render featured products on homepage
function renderFeaturedProducts() {
    const featuredProducts = document.getElementById('featuredProducts');
    if (!featuredProducts) return;

    featuredProducts.innerHTML = '';
    const featured = products.slice(0, 8); // Show first 8 as featured
    featured.forEach(product => {
        const productCard = createProductCard(product);
        featuredProducts.appendChild(productCard);
    });
}

// Render category products
function renderCategoryProducts() {
    // Render vegetables
    renderProductsByCategory('vegetables', 'categoryVegetables');
    // Render fruits
    renderProductsByCategory('fruits', 'categoryFruits');
    // Render meat
    renderProductsByCategory('meat', 'categoryMeat');
    // Render dairy
    renderProductsByCategory('dairy', 'categoryDairy');
    // Render bakery
    renderProductsByCategory('bakery', 'categoryBakery');
    // Render beverages
    renderProductsByCategory('beverages', 'categoryBeverages');
}

// Render products by category
function renderProductsByCategory(category, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = '';
    const categoryProducts = products.filter(product => product.category === category);

    if (categoryProducts.length === 0) {
        container.innerHTML = '<p style="text-align: center; width: 100%; padding: 40px; color: #666;">No products found in this category.</p>';
        return;
    }

    categoryProducts.forEach(product => {
        const productCard = createProductCard(product);
        container.appendChild(productCard);
    });
}

function setupNavigation() {
    // Handle link clicks
    document.addEventListener('click', function(e) {
        if (e.target.tagName === 'A' && e.target.href) {
            const href = e.target.getAttribute('href');
            
            // Check if it's an internal link (starts with #)
            if (href.startsWith('#')) {
                e.preventDefault();
                
                const pageId = href.substring(1);
                showPage(pageId);
            }
        }
    });
    
    // Fix categories dropdown
    categoriesDropdown.addEventListener('click', function(e) {
        if (window.innerWidth > 768) {
            // On desktop, just show dropdown
            return;
        } else {
            // On mobile, prevent default and toggle
            e.preventDefault();
            const parent = this.parentElement;
            parent.classList.toggle('active');
        }
    });
}

// Render deals products
function renderDealsProducts() {
    const dealsProducts = document.getElementById('dealsProducts');
    if (!dealsProducts) return;

    dealsProducts.innerHTML = '';
    const deals = products.filter(product => product.badge === 'Sale' || product.badge === 'Popular');

    if (deals.length === 0) {
        dealsProducts.innerHTML = '<p style="text-align: center; width: 100%; padding: 40px; color: #666;">No deals available at the moment. Check back soon!</p>';
        return;
    }

    deals.forEach(product => {
        const productCard = createProductCard(product);
        dealsProducts.appendChild(productCard);
    });
}

// Render all products
function renderAllProducts() {
    const allProducts = document.getElementById('allProducts');
    const productCount = document.getElementById('productCount');

    if (!allProducts) return;

    allProducts.innerHTML = '';

    if (productCount) {
        productCount.textContent = `${products.length} Products Available`;
    }

    products.forEach(product => {
        const productCard = createProductCard(product);
        allProducts.appendChild(productCard);
    });
}

// Create product card element
function createProductCard(product) {
    const productCard = document.createElement('div');
    productCard.className = 'product-card';

    let badgeHTML = '';
    if (product.badge) {
        badgeHTML = `<div class="product-badge">${product.badge}</div>`;
    }

    let originalPriceHTML = '';
    if (product.originalPrice) {
        originalPriceHTML = `<span class="original-price">Rs. ${product.originalPrice}</span>`;
    }

    productCard.innerHTML = `
        ${badgeHTML}
        <div class="product-img">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="product-content">
            <h3 class="product-title">${product.name}</h3>
            <div class="product-price">
                <span class="current-price">Rs. ${product.price}</span>
                ${originalPriceHTML}
            </div>
            <div class="product-rating">
                ${generateStarRating(product.rating)}
                <span>(${product.reviews})</span>
            </div>
            <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
        </div>
    `;

    // Add event listener to view product detail
    productCard.addEventListener('click', function(e) {
        if (!e.target.classList.contains('add-to-cart')) {
            showProductDetail(product.id);
        }
    });
           
    // Add event listener to add to cart button
    const addToCartBtn = productCard.querySelector('.add-to-cart');
    addToCartBtn.addEventListener('click', function () {
        const productId = parseInt(this.getAttribute('data-id'));
        addToCart(productId);
    });

    return productCard;
}

// Render recipes
function renderRecipes() {
    const recipesContainer = document.getElementById('recipesContainer');
    if (!recipesContainer) return;

    const recipes = [
        {
            title: "Fresh Vegetable Salad",
            image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1160&q=80",
            prep: "15 mins",
            ingredients: ["Tomatoes", "Cucumber", "Lettuce", "Onions", "Olive Oil"]
        },
        {
            title: "Chicken Stir Fry",
            image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1160&q=80",
            prep: "25 mins",
            ingredients: ["Chicken Breast", "Bell Peppers", "Broccoli", "Soy Sauce", "Garlic"]
        },
        {
            title: "Fresh Fruit Smoothie",
            image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1156&q=80",
            prep: "10 mins",
            ingredients: ["Bananas", "Mangoes", "Yogurt", "Honey", "Milk"]
        }
    ];

    recipesContainer.innerHTML = '';
    recipes.forEach(recipe => {
        const recipeCard = document.createElement('div');
        recipeCard.style.cssText = 'background-color: white; border-radius: 8px; overflow: hidden; box-shadow: var(--shadow);';
        recipeCard.innerHTML = `
                    <div style="height: 200px; overflow: hidden;">
                        <img src="${recipe.image}" alt="${recipe.title}" style="width: 100%; height: 100%; object-fit: cover;">
                    </div>
                    <div style="padding: 20px;">
                        <h3 style="margin-bottom: 10px;">${recipe.title}</h3>
                        <p style="color: #666; margin-bottom: 15px;"><i class="far fa-clock" style="margin-right: 5px;"></i> Prep: ${recipe.prep}</p>
                        <div>
                            <h4 style="font-size: 14px; margin-bottom: 10px;">Ingredients:</h4>
                            <ul style="list-style: none; margin: 0; padding: 0;">
                                ${recipe.ingredients.map(ing => `<li style="display: inline-block; background-color: #f5f5f5; padding: 5px 10px; border-radius: 20px; font-size: 12px; margin-right: 5px; margin-bottom: 5px;">${ing}</li>`).join('')}
                            </ul>
                        </div>
                        <a href="#" style="display: inline-block; margin-top: 15px; color: var(--primary-color); font-weight: 500;">View Recipe →</a>
                    </div>
                `;
        recipesContainer.appendChild(recipeCard);
    });
}

// Generate star rating HTML
function generateStarRating(rating) {
    let starsHTML = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
            starsHTML += '<i class="fas fa-star"></i>';
        } else if (i === fullStars && hasHalfStar) {
            starsHTML += '<i class="fas fa-star-half-alt"></i>';
        } else {
            starsHTML += '<i class="far fa-star"></i>';
        }
    }

    return starsHTML;
}

// Cart functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cartItems.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cartItems.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
            image: product.image
        });
    }

    updateCartCount();
    renderCartItems();
    calculateCartTotal();

    // Show a confirmation
    showNotification(`${product.name} added to cart!`);
}

function updateCartCount() {
    const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
    cartHeaderCount.textContent = totalItems;
}

function renderCartItems() {
    const cartItemsContainer = document.getElementById('cartItemsContainer');
    if (!cartItemsContainer) return;

    cartItemsContainer.innerHTML = '';

    if (cartItems.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align: center; color: #666; padding: 40px 0;">Your cart is empty</p>';
        return;
    }

    cartItems.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.setAttribute('data-id', item.id);
        cartItem.innerHTML = `
                    <div class="cart-item-img">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="cart-item-details">
                        <div class="cart-item-title">${item.name}</div>
                        <div class="cart-item-price">Rs. ${item.price}</div>
                        <div class="cart-item-actions">
                            <button class="quantity-btn decrease" data-id="${item.id}">-</button>
                            <span class="quantity">${item.quantity}</span>
                            <button class="quantity-btn increase" data-id="${item.id}">+</button>
                            <div class="remove-item" data-id="${item.id}">
                                <i class="fas fa-trash"></i>
                            </div>
                        </div>
                    </div>
                `;
        cartItemsContainer.appendChild(cartItem);
    });

    // Add event listeners to quantity buttons
    const decreaseButtons = cartItemsContainer.querySelectorAll('.decrease');
    const increaseButtons = cartItemsContainer.querySelectorAll('.increase');
    const removeButtons = cartItemsContainer.querySelectorAll('.remove-item');

    decreaseButtons.forEach(button => {
        button.addEventListener('click', function () {
            const productId = parseInt(this.getAttribute('data-id'));
            updateQuantity(productId, -1);
        });
    });

    increaseButtons.forEach(button => {
        button.addEventListener('click', function () {
            const productId = parseInt(this.getAttribute('data-id'));
            updateQuantity(productId, 1);
        });
    });

    removeButtons.forEach(button => {
        button.addEventListener('click', function () {
            const productId = parseInt(this.getAttribute('data-id'));
            removeFromCart(productId);
        });
    });
}

function updateQuantity(productId, change) {
    const item = cartItems.find(item => item.id === productId);
    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCartCount();
        renderCartItems();
        calculateCartTotal();
    }
}

function removeFromCart(productId) {
    const itemIndex = cartItems.findIndex(item => item.id === productId);
    if (itemIndex === -1) return;

    const itemName = cartItems[itemIndex].name;
    cartItems.splice(itemIndex, 1);

    updateCartCount();
    renderCartItems();
    calculateCartTotal();

    // Show a notification
    showNotification(`${itemName} removed from cart`);
}

function calculateCartTotal() {
    const subtotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    const delivery = subtotal > 1000 ? 0 : 150;
    const total = subtotal + delivery;

    cartSubtotal.textContent = `Rs. ${subtotal.toLocaleString()}`;
    deliveryCharge.textContent = `Rs. ${delivery}`;
    cartTotal.textContent = `Rs. ${total.toLocaleString()}`;
}

// Show checkout page
function showCheckoutPage() {
    // Hide main content and show checkout page
    document.querySelector('main').style.display = 'none';
    document.querySelector('footer').style.display = 'none';
    document.querySelector('.whatsapp-float').style.display = 'none';
    checkoutPage.style.display = 'block';

    // Render order items in checkout
    renderCheckoutOrderItems();

    // Update checkout totals
    updateCheckoutTotals();
}

// Render order items in checkout
function renderCheckoutOrderItems() {
    const checkoutOrderItems = document.getElementById('checkoutOrderItems');
    if (!checkoutOrderItems) return;

    checkoutOrderItems.innerHTML = '';

    cartItems.forEach(item => {
        const orderItem = document.createElement('div');
        orderItem.className = 'order-summary-item';
        orderItem.innerHTML = `
                    <div class="order-item-details">
                        <div class="order-item-img">
                            <img src="${item.image}" alt="${item.name}">
                        </div>
                        <div>
                            <div class="order-item-name">${item.name}</div>
                            <div class="order-item-qty">Qty: ${item.quantity}</div>
                        </div>
                    </div>
                    <div>Rs. ${item.price * item.quantity}</div>
                `;
        checkoutOrderItems.appendChild(orderItem);
    });
}

// Update checkout totals
function updateCheckoutTotals() {
    const subtotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    const shipping = document.getElementById('expressShipping').checked ? 300 : 150;
    // const tax = Math.round(subtotal * 0.05);
    const total = subtotal + shipping; // + tax;

    document.getElementById('checkoutSubtotal').textContent = `Rs. ${subtotal.toLocaleString()}`;
    document.getElementById('checkoutShipping').textContent = `Rs. ${shipping}`;
    document.getElementById('checkoutTax').textContent = `Rs. ${tax}`;
    document.getElementById('checkoutTotal').textContent = `Rs. ${total.toLocaleString()}`;
}

// Update checkout shipping
function updateCheckoutShipping() {
    updateCheckoutTotals();
}

// Place order
function placeOrder() {
    // Validate form
    const email = document.getElementById('checkoutEmail').value;
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const address = document.getElementById('address').value;
    const city = document.getElementById('city').value;
    // const province = document.getElementById('province').value;
    const phone = document.getElementById('phone').value;

    if (!email || !firstName || !lastName || !address || !city || !phone) { // || !province 
        showNotification('Please fill all required fields!', 'error');
        return;
    }

    // Get payment method
    const paymentMethod = document.querySelector('input[name="payment"]:checked').id;
    const paymentMethodText = {
        'cod': 'Cash on Delivery',
        'bankDeposit': 'Bank Deposit',
        // 'jazzcash': 'JazzCash',
        // 'easypaisa': 'EasyPaisa'
    }[paymentMethod] || 'Cash on Delivery';

    // Show success message
    showNotification(`Order placed successfully! Payment method: ${paymentMethodText}. Order ID: ORD${Math.floor(100000 + Math.random() * 900000)}`);

    // Clear cart
    cartItems = [];
    updateCartCount();
    renderCartItems();
    calculateCartTotal();

    // Return to homepage after 3 seconds
    setTimeout(() => {
        // Hide checkout page and show main content
        checkoutPage.style.display = 'none';
        document.querySelector('main').style.display = 'block';
        document.querySelector('footer').style.display = 'block';
        document.querySelector('.whatsapp-float').style.display = 'flex';

        // Show home page
        showPage('home');
    }, 3000);
}

// Sort products
function sortProducts() {
    const sortBy = document.getElementById('sortProducts').value;

    switch (sortBy) {
        case 'price-low':
            products.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            products.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            products.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'rating':
            products.sort((a, b) => b.rating - a.rating);
            break;
        default:
            // Featured order
            break;
    }

    // Re-render all products
    renderAllProducts();
}

// Show notification
function showNotification(message, type = 'success') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;

    const backgroundColor = type === 'error' ? '#e74c3c' : '#2ecc71';

    notification.style.cssText = `
                position: fixed;
                top: 100px;
                right: 20px;
                background-color: ${backgroundColor};
                color: white;
                padding: 15px 20px;
                border-radius: 4px;
                box-shadow: var(--shadow);
                z-index: 1002;
                animation: slideIn 0.3s ease, fadeOut 0.3s ease 2s forwards;
            `;

    // Add styles for animation
    const style = document.createElement('style');
    style.textContent = `
                @keyframes slideIn {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                @keyframes fadeOut {
                    from { opacity: 1; }
                    to { opacity: 0; }
                }
            `;
    document.head.appendChild(style);

    document.body.appendChild(notification);

    // Remove notification after animation
    setTimeout(() => {
        notification.remove();
        style.remove();
    }, 2300);
}

// Toggle mobile menu
function toggleMobileMenu() {
    mainNav.classList.toggle('active');
    overlay.classList.toggle('active');
}

// Close mobile menu
function closeMobileMenu() {
    mainNav.classList.remove('active');
    overlay.classList.remove('active');
}

// Open cart sidebar
function openCart() {
    cartSidebar.classList.add('active');
    overlay.classList.add('active');
}

// Close cart sidebar
function closeCartSidebar() {
    cartSidebar.classList.remove('active');
    overlay.classList.remove('active');
    mainNav.classList.remove('active');
}