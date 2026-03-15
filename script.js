// Forces page to scroll to top on refresh
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);

// ========================================
// DOM Elements
// ========================================
const menuBtn = document.getElementById('menuBtn');
const mobileNav = document.getElementById('mobileNav');
const navOverlay = document.getElementById('navOverlay');
const closeNav = document.getElementById('closeNav');
const cartBtn = document.getElementById('cartBtn');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const addToCart = document.getElementById('addToCart');
const backToTop = document.getElementById('backToTop');
const closeCart = document.getElementById('closeCart');
const cartCount = document.getElementById('cartCount');
const cartBody = document.getElementById('cartBody');
const cartSubtotal = document.getElementById('cartSubtotal');
const cartTotal = document.getElementById('cartTotal');
const mainImage = document.getElementById('mainImage');
const thumbnails = document.querySelectorAll('.thumbnail');
const photoUpload = document.getElementById('photoUpload');
const uploadPreview = document.getElementById('uploadPreview');
const previewImg = document.getElementById('previewImg');
const removePreview = document.getElementById('removePreview');
const qtyMinus = document.getElementById('qtyMinus');
const qtyPlus = document.getElementById('qtyPlus');
const qtyInput = document.getElementById('qtyInput');
const basePrice = document.getElementById('basePrice');
const finalPrice = document.getElementById('finalPrice');
const stickyAddToCart = document.getElementById('stickyAddToCart');
const originalPrice = document.getElementById('originalPrice');
const inscriptionInput = document.getElementById('inscription');
const photoLabel = document.querySelector('label[for="photoUpload"]');
const checkoutBtn = document.getElementById('checkoutBtn');

// ========================================
// State
// ========================================
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentPrice = 35.99;
let quantity = 1;
let currentSizeName = '8" - 20.32 cm';

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

// ========================================
// Mobile Navigation
// ========================================
menuBtn.addEventListener('click', () => {
  mobileNav.classList.add('active');
  document.body.style.overflow = 'hidden';
});

[closeNav, navOverlay].forEach(el => {
  el.addEventListener('click', () => {
    mobileNav.classList.remove('active');
    document.body.style.overflow = '';
  });
});

// ========================================
// Cart Sidebar
// ========================================
cartBtn.addEventListener('click', () => {
  cartSidebar.classList.add('active');
  document.body.style.overflow = 'hidden';
});

[closeCart, cartOverlay].forEach(el => {
  el.addEventListener('click', () => {
    cartSidebar.classList.remove('active');
    document.body.style.overflow = '';
  });
});

if (checkoutBtn) {
  checkoutBtn.addEventListener('click', () => {
    window.location.href = 'checkout.html';
  });
}

// ========================================
// Thumbnail Gallery
// ========================================
mainImage.style.transition = 'opacity 0.3s ease, transform 0.5s ease';

thumbnails.forEach(thumbnail => {
  thumbnail.addEventListener('click', () => {
    thumbnails.forEach(t => t.classList.remove('active'));
    thumbnail.classList.add('active');

    mainImage.style.opacity = '0';
    setTimeout(() => {
      mainImage.src = thumbnail.dataset.full;
      mainImage.style.opacity = '1';
    }, 200);
  });
});

// ========================================
// Mobile Sticky Add to Cart
// ========================================
function toggleStickyATC() {
  const stickyATC = document.getElementById('stickyATC');
  const actionButtons = document.querySelector('.action-buttons');

  if (!stickyATC || !actionButtons) return;

  const rect = actionButtons.getBoundingClientRect();

  if (window.innerWidth <= 768 && rect.bottom < 0) {
    stickyATC.classList.add('visible');
  } else {
    stickyATC.classList.remove('visible');
  }
}

window.addEventListener('scroll', toggleStickyATC);
window.addEventListener('resize', toggleStickyATC);

// ========================================
// Photo Upload Preview
// ========================================
photoUpload.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (event) => {
    previewImg.src = event.target.result;
    uploadPreview.style.display = 'inline-block';
    photoLabel?.classList.remove('field-error');
  };
  reader.readAsDataURL(file);
});

removePreview.addEventListener('click', () => {
  uploadPreview.style.display = 'none';
  previewImg.src = '';
  photoUpload.value = '';
});

// ========================================
// Size Options
// ========================================
const sizeOptions = document.querySelectorAll('.size-option');
sizeOptions.forEach(option => {
  option.addEventListener('click', () => {
    sizeOptions.forEach(opt => opt.classList.remove('active'));
    option.classList.add('active');

    currentPrice = parseFloat(option.dataset.price);
    currentSizeName = option.dataset.size;
    basePrice.textContent = `$${currentPrice.toFixed(2)}`;
    finalPrice.textContent = `$${(currentPrice * quantity).toFixed(2)}`;

    const originalValue = (currentPrice * 1.5).toFixed(2);
    if (originalPrice) {
      originalPrice.textContent = `$${originalValue}`;
    }
  });
});

// ========================================
// Quantity
// ========================================
qtyMinus.addEventListener('click', () => {
  if (quantity > 1) {
    quantity--;
    qtyInput.value = quantity;
    finalPrice.textContent = `$${(currentPrice * quantity).toFixed(2)}`;
  }
});

qtyPlus.addEventListener('click', () => {
  quantity++;
  qtyInput.value = quantity;
  finalPrice.textContent = `$${(currentPrice * quantity).toFixed(2)}`;
});

qtyInput.addEventListener('input', () => {
  const value = parseInt(qtyInput.value, 10);
  quantity = isNaN(value) || value < 1 ? 1 : value;
  qtyInput.value = quantity;
  finalPrice.textContent = `$${(currentPrice * quantity).toFixed(2)}`;
});

// ========================================
// Shipping Progress
// ========================================
function updateShippingProgress() {
  const totalInCart = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const threshold = 99;
  const remaining = Math.max(0, threshold - totalInCart);
  const progress = Math.min(100, (totalInCart / threshold) * 100);
  
  const progressText = document.querySelector('.shipping-progress-text');
  const progressFill = document.querySelector('.progress-fill');
  
  if (!progressText || !progressFill) return;
  
  if (remaining <= 0) {
    progressText.innerHTML = '🚚 You qualify for <strong>FREE Shipping!</strong> 🎉';
  } else {
    progressText.innerHTML = `🚚 You're <strong>$${remaining.toFixed(2)}</strong> away from <strong>FREE Shipping!</strong>`;
  }
  progressFill.style.width = progress + '%';
}

function resetFormErrors() {
  document.querySelectorAll('.form-group').forEach(group => {
    group.classList.remove('has-error');
  });
}

function validateRequiredFields() {
  let isValid = true;

  if (inscriptionInput && !inscriptionInput.value.trim()) {
    inscriptionInput.closest('.form-group')?.classList.add('has-error');
    isValid = false;
  }

  if (!photoUpload || !photoUpload.files || photoUpload.files.length === 0) {
    photoUpload?.closest('.form-group')?.classList.add('has-error');
    isValid = false;
  }

  return isValid;
}

function handleAddToCart() {
  resetFormErrors();

  if (!validateRequiredFields()) {
    return;
  }

  const inscription = inscriptionInput ? inscriptionInput.value.trim() : '';
  const item = {
    id: Date.now(),
    name: 'Custom Photo Cartoon Style Desk Decor',
    size: currentSizeName,
    inscription: inscription || 'N/A',
    price: currentPrice.toFixed(2),
    quantity: quantity,
    image: mainImage.src
  };

  cart.push(item);
  saveCart();
  updateCart();
  updateShippingProgress();
  // updateCart and updateShippingProgress handle feedback via UI

  cartCount.style.transform = 'scale(1.5)';
  setTimeout(() => cartCount.style.transform = 'scale(1)', 300);

  // Open cart sidebar
  // Open cart sidebar immediately
  cartSidebar.classList.add('active');
  document.body.style.overflow = 'hidden';
}

addToCart.addEventListener('click', handleAddToCart);
stickyAddToCart.addEventListener('click', handleAddToCart);

// Buy It Now removed as per user request

function updateCart() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalItems;
  cartCount.style.transition = 'transform 0.3s ease';

  if (cart.length === 0) {
    cartBody.innerHTML = '<p class="cart-empty">Your cart is empty</p>';
    cartSubtotal.textContent = '0.00';
    return;
  }

  cartBody.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-img">
        <img src="${item.image}" alt="${item.name}">
      </div>
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <p>${item.size} / ${item.inscription}</p>
        <div class="cart-item-qty">
          <button class="cart-qty-btn" data-id="${item.id}" data-action="minus">–</button>
          <span class="cart-qty-val">${item.quantity}</span>
          <button class="cart-qty-btn" data-id="${item.id}" data-action="plus">+</button>
        </div>
      </div>
      <div class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
      <button class="cart-item-remove" data-id="${item.id}">🗑️</button>
    </div>
  `).join('');

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  cartSubtotal.textContent = total.toFixed(2);
  if (cartTotal) {
    cartTotal.textContent = total.toFixed(2);
  }

  cartBody.querySelectorAll('.cart-qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.dataset.id, 10);
      const action = btn.dataset.action;
      const item = cart.find(i => i.id === id);
      if (!item) return;

      if (action === 'plus') item.quantity++;
      if (action === 'minus' && item.quantity > 1) item.quantity--;

      saveCart();
      updateCart();
      updateShippingProgress();
    });
  });

  cartBody.querySelectorAll('.cart-item-remove').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.dataset.id, 10);
      cart = cart.filter(item => item.id !== id);
      saveCart();
      updateCart();
      updateShippingProgress();
    });
  });
}

updateCart();
updateShippingProgress();

// ========================================
// Countdown Timer
// ========================================
let totalSeconds = 2 * 3600 + 14 * 60 + 37;

function updateCountdown() {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  
  const timerEl = document.getElementById('countdown');
  if (!timerEl) return;
  
  timerEl.textContent = 
    String(hours).padStart(2, '0') + ':' + 
    String(minutes).padStart(2, '0') + ':' + 
    String(seconds).padStart(2, '0');
  
  if (totalSeconds > 0) {
    totalSeconds--;
  } else {
    totalSeconds = 2 * 3600 + 14 * 60 + 37; // Reset
  }
}

updateCountdown();
setInterval(updateCountdown, 1000);

startCountdown();

// ========================================
// Reviews
// ========================================
const reviewsData = [
  {
    name: 'Sarah M.',
    location: 'Houston, TX',
    date: 'Mar 12, 2026',
    rating: 5,
    text: 'Absolutely stunned by the quality! It looks exactly like the photo I uploaded. My boyfriend was so surprised for our anniversary. The Pixar style is just too cute! 😭❤️',
    verified: true,
    image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=200'
  },
  {
    name: 'James L.',
    location: 'Los Angeles, CA',
    date: 'Mar 10, 2026',
    rating: 5,
    text: 'Best gift ever. The attention to detail is insane, they even got my glasses right! Fast shipping too, arrived in about 8 days. 10/10 recommended.',
    verified: true
  },
  {
    name: 'Emily Chen',
    location: 'Seattle, WA',
    date: 'Mar 08, 2026',
    rating: 5,
    text: 'I bought this for my parents wedding anniversary and they both cried. It’s such a unique and heartwarming keepsake. Thank you Averlyn!',
    verified: true
  },
  {
    name: 'Michael B.',
    location: 'Chicago, IL',
    date: 'Mar 05, 2026',
    rating: 5,
    text: 'The 3D effect is really cool. It feels premium and sturdy. I love the customizable inscription on the base, it makes it feel so personal.',
    verified: true
  },
  {
    name: 'Sophia K.',
    location: 'Miami, FL',
    date: 'Mar 01, 2026',
    rating: 4,
    text: 'Very cute figurine! The cartoon style is adorable. Shipping took a little longer than expected but the customer support was very helpful.',
    verified: true
  },
  {
    name: 'David Wilson',
    location: 'Austin, TX',
    date: 'Feb 25, 2026',
    rating: 5,
    text: 'Exceeded my expectations. The colors are vibrant and the custom carving is flawless. Will be ordering more for Christmas!',
    verified: true
  },
  {
    name: 'Jessica R.',
    location: 'Phoenix, AZ',
    date: 'Feb 20, 2026',
    rating: 5,
    text: 'The craftsmanship is top-notch. It makes a perfect gift for any occasion. My sister loved it!',
    verified: true
  },
  {
    name: 'Brian T.',
    location: 'San Diego, CA',
    date: 'Feb 15, 2026',
    rating: 5,
    text: 'I was blown away. The photo capture was so accurate. It truly looks like a Pixar character version of us. Highly recommend!',
    verified: true
  },
  {
    name: 'Grace P.',
    location: 'Dallas, TX',
    date: 'Feb 10, 2026',
    rating: 5,
    text: 'Absolutely worth it. The details are amazing, and the packaging was super premium. It felt like opening a luxury gift.',
    verified: true
  }
];

const reviewsGrid = document.getElementById('reviewsGrid');
const loadMoreReviews = document.getElementById('loadMoreReviews');
let displayedReviews = 0;
const reviewsPerLoad = 3;

function renderReviews() {
  const nextReviews = reviewsData.slice(displayedReviews, displayedReviews + reviewsPerLoad);

  nextReviews.forEach(review => {
    const reviewCard = document.createElement('div');
    reviewCard.classList.add('review-card');
    reviewCard.innerHTML = `
      <div class="review-header">
        <div class="review-avatar">${review.name.charAt(0)}</div>
        <div class="review-meta">
          <div class="review-name">${review.name}</div>
          <div class="review-date">${review.date}</div>
        </div>
      </div>
      <div class="review-stars">${'★'.repeat(review.rating)}</div>
      <p class="review-text">${review.text}</p>
      <span class="review-verified">✔ Verified Purchase</span>
    `;
    reviewsGrid.appendChild(reviewCard);
  });

  displayedReviews += reviewsPerLoad;

  if (displayedReviews >= reviewsData.length) {
    loadMoreReviews.style.display = 'none';
  }
}

loadMoreReviews.addEventListener('click', renderReviews);
renderReviews();

