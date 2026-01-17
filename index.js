// Product Data
const products = [
    // OPTIMUM NUTRION Products
    {
        id: 1,
        title: "OPTIMUM NUTRION Gold Standard 100% Whey",
        category: "protein",
        description: "Gold Standard 100% Whey - World's best-selling whey protein",
        price: "$79.99",
        originalPrice: "$89.99",
        image: "s1.jpg",
        specifications: [
            "24g whey protein blend",
            "5.5g BCAAs",
            "4g glutamine & glutamine precursors",
            "Gluten-free",
            "Instantized for easy mixing",
            "76 servings per container"
        ],
        featured: true
    },
    {
        id: 2,
        title: "OPTIMUM NUTRION Casein Protein",
        category: "protein",
        description: "High-quality casein for sustained amino acid release",
        price: "$69.99",
        originalPrice: "$79.99",
        image: "s2.jpg",
        specifications: [
            "24g sustained-release casein protein",
            "Slow digestion (7-8 hours)",
            "Ideal for nighttime use",
            "Supports muscle recovery during sleep",
            "28 servings per container"
        ],
        featured: false
    },
    {
        id: 3,
        title: "OPTIMUM NUTRION Creatine Monohydrate",
        category: "protein",
        description: "100% pure creatine monohydrate powder",
        price: "$34.99",
        originalPrice: "$39.99",
        image: "s3.jpg",
        specifications: [
            "100% pure creatine monohydrate",
            "Increases strength and power by up to 15%",
            "Supports muscle growth and recovery",
            "Unflavored and easy to mix",
            "200 servings per container"
        ],
        featured: true
    },

    {
        id: 4,
        title: "OPTIMUM NUTRION Creatine Monohydrate",
        category: "protein",
        description: "100% pure creatine monohydrate powder",
        price: "$34.99",
        originalPrice: "$39.99",
        image: "s4.jpg",
        specifications: [
            "100% pure creatine monohydrate",
            "Increases strength and power by up to 15%",
            "Supports muscle growth and recovery",
            "Unflavored and easy to mix",
            "200 servings per container"
        ],
        featured: true
    },

    // NUTREX RESEARCH Products
    {
        id: 5,
        title: "NUTREX RESEARCH Lipo-6 Black",
        category: "creatine",
        description: "Advanced fat burning supplement",
        price: "$49.99",
        originalPrice: "$59.99",
        image: "s5.jpg",
        specifications: [
            "Advanced fat burning formula",
            "Increases energy and focus",
            "Boosts metabolism",
            "60 capsules per bottle",
            "Fast and effective results"
        ],
        featured: true
    },
     {
        id: 6,
        title: "NUTREX RESEARCH Lipo-6 Black",
        category: "creatine",
        description: "Advanced fat burning supplement",
        price: "$49.99",
        originalPrice: "$59.99",
        image: "s6.jpg",
        specifications: [
            "Advanced fat burning formula",
            "Increases energy and focus",
            "Boosts metabolism",
            "60 capsules per bottle",
            "Fast and effective results"
        ],
        featured: true
    },
     {
        id: 7,
        title: "NUTREX RESEARCH Lipo-6 Black",
        category: "creatine",
        description: "Advanced fat burning supplement",
        price: "$49.99",
        originalPrice: "$59.99",
        image: "s7.jpg",
        specifications: [
            "Advanced fat burning formula",
            "Increases energy and focus",
            "Boosts metabolism",
            "60 capsules per bottle",
            "Fast and effective results"
        ],
        featured: true
    },
     {
        id: 8,
        title: "NUTREX RESEARCH Lipo-6 Black",
        category: "creatine",
        description: "Advanced fat burning supplement",
        price: "$49.99",
        originalPrice: "$59.99",
        image: "s8.jpg",
        specifications: [
            "Advanced fat burning formula",
            "Increases energy and focus",
            "Boosts metabolism",
            "60 capsules per bottle",
            "Fast and effective results"
        ],
        featured: true
    },
    {
        id: 9,
        title: "NUTREX RESEARCH BCAA Amino Acids",
        category: "creatine",
        description: "Branched-chain amino acids in 2:1:1 ratio",
        price: "$44.99",
        originalPrice: "$49.99",
        image: "s9.jpg",
        specifications: [
            "Optimal 2:1:1 ratio (Leucine, Isoleucine, Valine)",
            "Supports muscle recovery and reduces soreness",
            "Reduces exercise fatigue",
            "30 servings per container"
        ],
        featured: false
    },

    // ANIMAL Products
    {
        id: 10,
        title: "ANIMAL PRE-WORKOUT",
        category: "energy",
        description: "Pre-workout supplement for energy and performance",
        price: "$59.99",
        originalPrice: "$69.99",
        image: "s10.jpg",
        specifications: [
            "Boosts energy and focus within 20 minutes",
            "Enhances endurance and performance",
            "Supports nitric oxide production",
            "44 servings per container"
        ],
        featured: true
    },
      {
        id: 11,
        title: "ANIMAL PRE-WORKOUT",
        category: "energy",
        description: "Pre-workout supplement for energy and performance",
        price: "$59.99",
        originalPrice: "$69.99",
        image: "s11.jpg",
        specifications: [
            "Boosts energy and focus within 20 minutes",
            "Enhances endurance and performance",
            "Supports nitric oxide production",
            "44 servings per container"
        ],
     
    },
      {
        id: 12,
        title: "ANIMAL PRE-WORKOUT",
        category: "energy",
        description: "Pre-workout supplement for energy and performance",
        price: "$59.99",
        originalPrice: "$69.99",
        image: "s12.jpg",
        specifications: [
            "Boosts energy and focus within 20 minutes",
            "Enhances endurance and performance",
            "Supports nitric oxide production",
            "44 servings per container"
        ],
       
    },
      {
        id: 13,
        title: "ANIMAL PRE-WORKOUT",
        category: "energy",
        description: "Pre-workout supplement for energy and performance",
        price: "$59.99",
        originalPrice: "$69.99",
        image: "s13.jpg",
        specifications: [
            "Boosts energy and focus within 20 minutes",
            "Enhances endurance and performance",
            "Supports nitric oxide production",
            "44 servings per container"
        ],
     
    },
    {
        id: 14,
        title: "ANIMAL BCAA Powder",
        category: "energy",
        description: "Essential amino acids for athletes",
        price: "$39.99",
        originalPrice: "$44.99",
        image: "s14.jpg",
        specifications: [
            "8g of BCAAs per serving",
            "Optimal 2:1:1 ratio",
            "Great tasting and easy to mix",
            "30 servings per container"
        ],
        
    },

    // DYMATIZ Products
    {
        id: 15,
        title: "DYMATIZE ISO 100 Hydrolyzed Protein",
        category: "amino",
        description: "100% hydrolyzed whey protein isolate",
        price: "$74.99",
        originalPrice: "$84.99",
        image: "s15.jpg",
        specifications: [
            "25g hydrolyzed whey protein isolate",
            "Zero fat and sugar",
            "Easy digestion and fast absorption",
            "71 servings per container"
        ],
        featured: true
    },
     {
        id: 16,
        title: "DYMATIZE ISO 100 Hydrolyzed Protein",
        category: "amino",
        description: "100% hydrolyzed whey protein isolate",
        price: "$74.99",
        originalPrice: "$84.99",
        image: "s16.jpg",
        specifications: [
            "25g hydrolyzed whey protein isolate",
            "Zero fat and sugar",
            "Easy digestion and fast absorption",
            "71 servings per container"
        ],
        featured: true
    },
    {
        id: 17,
        title: "DYMATIZE CREATINE MICRONIZED",
        category: "amino",
        description: "Micronized creatine for fast dissolution",
        price: "$29.99",
        originalPrice: "$34.99",
        image: "s17.jpg",
        specifications: [
            "100% micronized creatine",
            "Fast dissolution and better absorption",
            "Unflavored",
            "200 servings per container"
        ],
        featured: false
    }
];

// DOM Elements
const productsGrid = document.querySelector('.products-grid');
const featuredSwiperWrapper = document.querySelector('.featuredSwiper .swiper-wrapper');
const modal = document.querySelector('.product-modal');
const closeModal = document.querySelector('.close-modal');
const mobileToggle = document.querySelector('.mobile-toggle');
const navList = document.querySelector('.nav-list');
const dropdowns = document.querySelectorAll('.dropdown');

// Category Translations - Now showing brand names
const categoryTranslations = {
    protein: "OPTIMUM NUTRION",
    creatine: "NUTREX RESEARCH",
    energy: "ANIMAL",
    amino: "DYMATIZ"
};

// Swiper instances
let featuredSwiper = null;
let categorySwiper = null;

// Initialize Swipers
function initSwipers() {
    // Featured Products Swiper
    if (document.querySelector('.featuredSwiper')) {
        featuredSwiper = new Swiper('.featuredSwiper', {
            slidesPerView: 1,
            spaceBetween: 15,
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            breakpoints: {
                480: {
                    slidesPerView: 2,
                    spaceBetween: 15,
                },
                768: {
                    slidesPerView: 3,
                    spaceBetween: 20,
                },
                1024: {
                    slidesPerView: 4,
                    spaceBetween: 25,
                }
            },
            loop: true,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            observer: true,
            observeParents: true,
        });
    }
    
    // Category Swiper
    if (document.querySelector('.categorySwiper')) {
        categorySwiper = new Swiper('.categorySwiper', {
            slidesPerView: 2,
            spaceBetween: 15,
            navigation: {
                nextEl: '.cat-next',
                prevEl: '.cat-prev',
            },
            breakpoints: {
                480: {
                    slidesPerView: 2,
                    spaceBetween: 15,
                },
                640: {
                    slidesPerView: 3,
                    spaceBetween: 20,
                },
                768: {
                    slidesPerView: 4,
                    spaceBetween: 20,
                },
                1024: {
                    slidesPerView: 5,
                    spaceBetween: 25,
                }
            },
            centeredSlides: false,
            observer: true,
            observeParents: true,
        });
    }
}

// Display Featured Products in Slider
function displayFeaturedProducts() {
    if (!featuredSwiperWrapper) return;
    
    featuredSwiperWrapper.innerHTML = '';
    
    const featuredProducts = products.filter(product => product.featured);
    
    if (featuredProducts.length === 0) {
        featuredSwiperWrapper.innerHTML = '<div class="no-featured">No featured products available</div>';
        return;
    }
    
    featuredProducts.forEach(product => {
        const slide = document.createElement('div');
        slide.className = 'swiper-slide';
        
        slide.innerHTML = `
            <div class="product-img">
                <img src="${product.image}" alt="${product.title}" loading="lazy">
            </div>
            <div class="product-info">
                <span class="product-category">${categoryTranslations[product.category] || product.category}</span>
                <h3 class="product-title">${product.title}</h3>
                <div class="product-price">
                    <span class="price">${product.price}</span>
                    ${product.originalPrice ? `<span class="original-price">${product.originalPrice}</span>` : ''}
                </div>
                <button class="view-details" data-id="${product.id}">View Details</button>
            </div>
        `;
        
        featuredSwiperWrapper.appendChild(slide);
    });
    
    // Update Swiper if it exists
    if (featuredSwiper) {
        featuredSwiper.update();
    }
    
    // Add event listeners to view details buttons in slider
    document.querySelectorAll('.featured-slider .view-details').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            openProductModal(productId);
        });
    });
}

// Display Products in Grid
function displayProducts(category = 'all') {
    if (!productsGrid) return;
    
    productsGrid.innerHTML = '';
    
    const filteredProducts = category === 'all' 
        ? products 
        : products.filter(product => product.category === category);
    
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = '<div class="no-products">No products found in this category</div>';
        return;
    }
    
    filteredProducts.forEach((product, index) => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.setAttribute('data-category', product.category);
        productCard.style.opacity = '0';
        productCard.style.transform = 'translateY(20px)';
        
        productCard.innerHTML = `
            <div class="product-img">
                <img src="${product.image}" alt="${product.title}" loading="lazy">
            </div>
            <div class="product-info">
                <span class="product-category">${categoryTranslations[product.category] || product.category}</span>
                <h3 class="product-title">${product.title}</h3>
                <div class="product-price">
                    <span class="price">${product.price}</span>
                    ${product.originalPrice ? `<span class="original-price">${product.originalPrice}</span>` : ''}
                </div>
                <button class="view-details" data-id="${product.id}">View Details</button>
            </div>
        `;
        
        productsGrid.appendChild(productCard);
        
        // Animate each product card
        setTimeout(() => {
            productCard.style.transition = 'all 0.4s ease';
            productCard.style.opacity = '1';
            productCard.style.transform = 'translateY(0)';
        }, index * 80);
    });
    
    // Add event listeners to the new buttons
    document.querySelectorAll('.view-details').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            openProductModal(productId);
        });
    });
}

// Filter Products by Category (Brand)
function filterProducts(category) {
    // Remove active class from all slides
    document.querySelectorAll('.category-slide').forEach(slide => {
        slide.classList.remove('active');
    });
    
    // Add active class to the appropriate slide
    const activeSlide = document.querySelector(`.category-slide[data-category="${category}"]`);
    if (activeSlide) {
        activeSlide.classList.add('active');
        
        // Move swiper to active slide
        if (categorySwiper) {
            const slideIndex = Array.from(activeSlide.parentNode.children).indexOf(activeSlide);
            categorySwiper.slideTo(slideIndex);
        }
    }
    
    // Display filtered products
    displayProducts(category);
}

// Open Product Modal
function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    
    if (!product) {
        console.error('Product not found:', productId);
        return;
    }
    
    // Fill product data in modal
    const modalImg = document.getElementById('modal-product-img');
    const modalTitle = document.getElementById('modal-product-title');
    const modalCategory = document.getElementById('modal-product-category');
    const modalPrice = document.getElementById('modal-product-price');
    const modalOriginalPrice = document.getElementById('modal-product-original-price');
    const modalSpecs = document.getElementById('modal-product-specs');
    const whatsappBtn = document.querySelector('.whatsapp-btn');
    
    if (!modalImg || !modalTitle || !modalCategory || !modalPrice || !modalSpecs || !whatsappBtn) {
        console.error('Modal elements not found');
        return;
    }
    
    modalImg.src = product.image;
    modalImg.alt = product.title;
    modalTitle.textContent = product.title;
    modalCategory.textContent = categoryTranslations[product.category] || product.category;
    modalCategory.className = 'product-category';
    
    // Original price
    if (product.originalPrice) {
        modalOriginalPrice.textContent = product.originalPrice;
        modalOriginalPrice.style.display = 'inline';
    } else {
        modalOriginalPrice.style.display = 'none';
    }
    
    // Price
    modalPrice.textContent = product.price;
    
    // Specifications
    modalSpecs.innerHTML = '';
    product.specifications.forEach(spec => {
        const li = document.createElement('li');
        li.textContent = spec;
        modalSpecs.appendChild(li);
    });
    
    // Update WhatsApp link
    const productName = encodeURIComponent(product.title);
    const price = encodeURIComponent(product.price);
    whatsappBtn.href = `https://wa.me/7800925175?text=I'm%20interested%20in%20${productName}%20(${price})`;
    
    // Show modal with animation
    modal.style.display = 'flex';
    modal.style.opacity = '0';
    document.body.style.overflow = 'hidden';
    
    setTimeout(() => {
        modal.style.transition = 'opacity 0.3s ease';
        modal.style.opacity = '1';
    }, 10);
}

// Close Product Modal
function closeProductModal() {
    modal.style.opacity = '0';
    
    setTimeout(() => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }, 300);
}

// Mobile Menu Toggle
if (mobileToggle) {
    mobileToggle.addEventListener('click', function() {
        navList.classList.toggle('active');
    });
}

// Mobile Dropdowns
dropdowns.forEach(dropdown => {
    const link = dropdown.querySelector('a');
    
    if (link) {
        link.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                dropdown.classList.toggle('active');
            }
        });
    }
});

// Close modal when clicking outside
modal.addEventListener('click', function(e) {
    if (e.target === modal) {
        closeProductModal();
    }
});

// Close modal with close button
closeModal.addEventListener('click', closeProductModal);

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeProductModal();
    }
});

// Smooth Scrolling for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            e.preventDefault();
            
            // Close mobile menu if open
            if (navList.classList.contains('active')) {
                navList.classList.remove('active');
            }
            
            // Close dropdowns on mobile
            if (window.innerWidth <= 768) {
                dropdowns.forEach(dropdown => {
                    dropdown.classList.remove('active');
                });
            }
            
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', function(e) {
    if (!e.target.closest('.main-nav') && !e.target.closest('.mobile-toggle')) {
        navList.classList.remove('active');
    }
});

// Add active class to nav links on scroll
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-list a');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Initialize Page
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Swipers
    initSwipers();
    
    // Display featured products in slider
    displayFeaturedProducts();
    
    // Display all products in grid
    displayProducts();
    
    // Add event listeners for category slides
    document.querySelectorAll('.category-slide').forEach(slide => {
        slide.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            filterProducts(category);
        });
    });
    
    // Touch events for better mobile experience
    document.addEventListener('touchstart', function() {}, {passive: true});
    
    console.log('AMZON Premium Supplements website loaded successfully');
});