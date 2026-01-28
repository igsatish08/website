// ===== PLAN DATA =====
const plansData = {
  all: [
    {
      id: 1,
      type: 'cable',
      name: 'SD Pack',
      description: '300+ SD Channels with Premium Entertainment',
      price: '250',
      popular: true,
      features: ['300+ SD Channels', '24/7 Customer Support', 'Monthly Billing', 'Free Installation']
    },
    {
      id: 2,
      type: 'cable',
      name: 'HD Pack',
      description: '300+ HD Channels with Crystal Clear Quality',
      price: '300',
      popular: false,
      features: ['300+ HD Channels', '4K Ready', 'Free Installation', 'Monthly Billing']
    },
    {
      id: 3,
      type: 'internet',
      name: '20 Mbps',
      description: '300GB High-Speed Data with Unlimited Nights',
      price: '300',
      popular: false,
      features: ['300GB Data', '20 Mbps Speed', 'Unlimited Night Data', '24/7 Support']
    },
    {
      id: 4,
      type: 'internet',
      name: '20 Mbps Unlimited',
      description: 'Truly Unlimited High-Speed Internet',
      price: '400',
      popular: true,
      features: ['Unlimited Data', '20 Mbps Speed', 'No Fair Usage Policy', '24/7 Support']
    },
    {
      id: 5,
      type: 'internet',
      name: '30 Mbps Unlimited',
      description: 'Ultra-Fast Unlimited Internet for Streaming',
      price: '500',
      popular: false,
      features: ['Unlimited Data', '30 Mbps Speed', '4K Streaming', 'Free Router']
    },
    {
      id: 6,
      type: 'internet',
      name: '40 Mbps Unlimited',
      description: 'Blazing Fast Internet for Multiple Devices',
      price: '600',
      popular: false,
      features: ['Unlimited Data', '40 Mbps Speed', 'Multiple Devices', 'Free Installation']
    },
    {
      id: 7,
      type: 'internet',
      name: '100 Mbps Unlimited',
      description: 'Enterprise-Grade Ultra High-Speed Internet',
      price: '800',
      popular: false,
      features: ['Unlimited Data', '100 Mbps Speed', 'Priority Support', 'Free Router']
    },
    {
      id: 8,
      type: 'combo',
      name: 'Combo SD Pack',
      description: '15 Mbps Unlimited + Cable TV Bundle',
      price: '450',
      popular: false,
      features: ['15 Mbps Unlimited', 'SD Cable Pack', 'Single Bill', 'Free Installation']
    },
    {
      id: 9,
      type: 'combo',
      name: 'Combo SD Pack',
      description: '20 Mbps Unlimited + Cable TV Bundle',
      price: '500',
      popular: false,
      features: ['20 Mbps Unlimited', 'SD Cable Pack', 'Single Bill', 'Free Router']
    },
    {
      id: 10,
      type: 'combo',
      name: 'Combo SD Pack',
      description: '25 Mbps Unlimited + Cable TV Bundle',
      price: '550',
      popular: false,
      features: ['25 Mbps Unlimited', 'SD Cable Pack', 'Priority Support', 'Free Installation']
    },
    {
      id: 11,
      type: 'combo',
      name: 'Combo SD Pack',
      description: '40 Mbps Unlimited + Cable TV Bundle',
      price: '650',
      popular: false,
      features: ['40 Mbps Unlimited', 'SD Cable Pack', 'Free Router', '24/7 Support']
    },
    {
      id: 12,
      type: 'combo',
      name: 'Combo SD Pack',
      description: '100 Mbps Unlimited + Cable TV Bundle',
      price: '850',
      popular: false,
      features: ['100 Mbps Unlimited', 'SD Cable Pack', 'Enterprise Support', 'Free Installation']
    },
    {
      id: 13,
      type: 'combo',
      name: 'Combo HD Pack',
      description: '15 Mbps Unlimited + HD Cable Bundle',
      price: '500',
      popular: false,
      features: ['15 Mbps Unlimited', 'HD Cable Pack', 'Single Bill', 'Free Installation']
    },
    {
      id: 14,
      type: 'combo',
      name: 'Combo HD Pack',
      description: '20 Mbps Unlimited + HD Cable Bundle',
      price: '550',
      popular: false,
      features: ['20 Mbps Unlimited', 'HD Cable Pack', 'Free Router', 'Monthly Billing']
    },
    {
      id: 15,
      type: 'combo',
      name: 'Combo HD Pack',
      description: '25 Mbps Unlimited + HD Cable Bundle',
      price: '600',
      popular: false,
      features: ['25 Mbps Unlimited', 'HD Cable Pack', 'Priority Support', 'Free Installation']
    },
    {
      id: 16,
      type: 'combo',
      name: 'Combo HD Pack',
      description: '40 Mbps Unlimited + HD Cable Bundle',
      price: '700',
      popular: false,
      features: ['40 Mbps Unlimited', 'HD Cable Pack', 'Free Router', '24/7 Support']
    },
    {
      id: 17,
      type: 'combo',
      name: 'Combo HD Pack',
      description: '100 Mbps Unlimited + HD Cable Bundle',
      price: '900',
      popular: true,
      features: ['100 Mbps Unlimited', 'HD Cable Pack', 'Enterprise Support', 'Free Installation']
    }
  ]
};

// ===== STATE MANAGEMENT =====
let currentFilter = 'all';
let currentScrollPosition = 0;

// ===== DOM ELEMENTS =====
const plansContainer = document.getElementById('plansContainer');
const tabs = document.querySelectorAll('.tab');
const scrollLeftBtn = document.querySelector('.scroll-btn.left');
const scrollRightBtn = document.querySelector('.scroll-btn.right');

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
  renderPlans();
  setupEventListeners();
  setupIntersectionObserver();
  updateScrollButtons();
});

// ===== RENDER PLANS =====
function renderPlans() {
  plansContainer.innerHTML = '';
  
  const filteredPlans = plansData.all.filter(plan => 
    currentFilter === 'all' || plan.type === currentFilter
  );
  
  filteredPlans.forEach((plan, index) => {
    const card = document.createElement('div');
    card.className = `plan-card ${plan.type} ${plan.popular ? 'popular' : ''}`;
    card.style.animationDelay = `${index * 0.1}s`;
    
    card.innerHTML = `
      ${plan.popular ? '<span class="badge">MOST POPULAR</span>' : ''}
      <h3>${plan.name}</h3>
      <p>${plan.description}</p>
      
      <div class="plan-features">
        ${plan.features.map(feature => `<li>${feature}</li>`).join('')}
      </div>
      
      <div class="price">${plan.price}</div>
      
      <button class="subscribe-btn" onclick="selectPlan('${plan.name}', ${plan.price})">
        <span class="btn-text">Subscribe Now</span>
        <span class="btn-icon">→</span>
      </button>
      
      <div class="plan-footer">
        <small>No hidden charges • Cancel anytime</small>
      </div>
    `;
    
    plansContainer.appendChild(card);
  });
  
  // Add scroll indicators for mobile
  updateScrollIndicators();
}

// ===== FILTER PLANS =====
function setupEventListeners() {
  // Tab filtering
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Update active tab
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      // Update filter
      currentFilter = tab.dataset.filter;
      
      // Animate out
      plansContainer.style.opacity = '0.5';
      plansContainer.style.transform = 'translateY(20px)';
      
      // Render new plans after animation
      setTimeout(() => {
        renderPlans();
        plansContainer.style.opacity = '1';
        plansContainer.style.transform = 'translateY(0)';
      }, 300);
    });
  });
  
  // Auto-scroll for better UX
  plansContainer.addEventListener('scroll', updateScrollButtons);
  
  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') scrollPlans(-1);
    if (e.key === 'ArrowRight') scrollPlans(1);
  });
}

// ===== SCROLL FUNCTIONALITY =====
function scrollPlans(direction) {
  const cardWidth = plansContainer.querySelector('.plan-card')?.offsetWidth || 320;
  const gap = 30;
  const scrollAmount = (cardWidth + gap) * direction;
  
  currentScrollPosition += scrollAmount;
  plansContainer.scrollTo({
    left: currentScrollPosition,
    behavior: 'smooth'
  });
  
  updateScrollButtons();
  updateScrollIndicators();
}

function updateScrollButtons() {
  const { scrollLeft, scrollWidth, clientWidth } = plansContainer;
  
  scrollLeftBtn.style.opacity = scrollLeft <= 10 ? '0.3' : '1';
  scrollRightBtn.style.opacity = 
    scrollLeft >= scrollWidth - clientWidth - 10 ? '0.3' : '1';
  
  scrollLeftBtn.disabled = scrollLeft <= 10;
  scrollRightBtn.disabled = scrollLeft >= scrollWidth - clientWidth - 10;
}

function updateScrollIndicators() {
  let indicatorsContainer = document.querySelector('.scroll-indicators');
  if (!indicatorsContainer) {
    indicatorsContainer = document.createElement('div');
    indicatorsContainer.className = 'scroll-indicators';
    document.querySelector('.plans-section').appendChild(indicatorsContainer);
  }
  
  const cardCount = plansContainer.children.length;
  const containerWidth = plansContainer.clientWidth;
  const cardWidth = plansContainer.querySelector('.plan-card')?.offsetWidth || 320;
  const visibleCards = Math.floor(containerWidth / (cardWidth + 30));
  
  indicatorsContainer.innerHTML = '';
  
  for (let i = 0; i < Math.ceil(cardCount / visibleCards); i++) {
    const indicator = document.createElement('div');
    indicator.className = 'scroll-indicator';
    if (i === 0) indicator.classList.add('active');
    
    indicator.addEventListener('click', () => {
      const scrollPosition = i * (cardWidth + 30) * visibleCards;
      plansContainer.scrollTo({
        left: scrollPosition,
        behavior: 'smooth'
      });
    });
    
    indicatorsContainer.appendChild(indicator);
  }
}

// ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
function setupIntersectionObserver() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
      }
    });
  }, { threshold: 0.1 });
  
  document.querySelectorAll('.plan-card').forEach(card => {
    observer.observe(card);
  });
}

// ===== PLAN SELECTION =====
function selectPlan(planName, price) {
  // Animation feedback
  const event = window.event || {};
  const button = event.target.closest('.subscribe-btn');
  
  if (button) {
    const originalText = button.innerHTML;
    button.innerHTML = '<span class="spinner"></span> Processing...';
    button.classList.add('loading');
    
    // Simulate API call
    setTimeout(() => {
      // Store selection
      localStorage.setItem('selectedPlan', JSON.stringify({
        name: planName,
        price: price,
        timestamp: new Date().toISOString()
      }));
      
      // Visual feedback
      button.innerHTML = '<span class="checkmark">✓</span> Selected!';
      button.classList.remove('loading');
      button.classList.add('success');
      
      // Redirect after delay
      setTimeout(() => {
        window.location.href = '/register.html';
      }, 1000);
    }, 800);
  } else {
    localStorage.setItem('selectedPlan', JSON.stringify({
      name: planName,
      price: price
    }));
    window.location.href = '/register.html';
  }
}

// ===== RESPONSIVE HELPERS =====
function handleResize() {
  updateScrollButtons();
  updateScrollIndicators();
}

window.addEventListener('resize', handleResize);

// ===== EXPORT FOR GLOBAL USE =====
window.scrollPlans = scrollPlans;
window.selectPlan = selectPlan;
window.filterPlans = (filter) => {
  currentFilter = filter;
  renderPlans();
};

// ===== TOUCH SWIPE SUPPORT =====
let touchStartX = 0;
let touchEndX = 0;

plansContainer.addEventListener('touchstart', e => {
  touchStartX = e.changedTouches[0].screenX;
});

plansContainer.addEventListener('touchend', e => {
  touchEndX = e.changedTouches[0].screenX;
  handleSwipe();
});

function handleSwipe() {
  const swipeThreshold = 50;
  
  if (touchStartX - touchEndX > swipeThreshold) {
    // Swipe left
    scrollPlans(1);
  }
  
  if (touchEndX - touchStartX > swipeThreshold) {
    // Swipe right
    scrollPlans(-1);
  }
}