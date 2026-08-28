/**
 * APP VIDRACEIRO PRO & ESQUADRIAS - JAVASCRIPT
 * Interactivity, Countdowns, Dynamic Date, Accordions & Notifications
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. DYNAMIC BRAZILIAN DATE
  const dateElements = document.querySelectorAll('.dynamic-date');
  const now = new Date();
  const dayNames = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
  const monthNames = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
  
  const formattedDate = `${dayNames[now.getDay()]}, ${now.getDate()} de ${monthNames[now.getMonth()]}`;
  dateElements.forEach(el => {
    el.textContent = formattedDate;
  });

  // 2. EVERGREEN COUNTDOWN TIMER (14:59)
  const timerElements = document.querySelectorAll('.countdown-timer');
  let duration = 14 * 60 + 59; // 14 mins 59 secs

  function updateTimer() {
    const minutes = Math.floor(duration / 60);
    const seconds = duration % 60;
    const timeString = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    
    timerElements.forEach(el => {
      el.textContent = timeString;
    });

    if (duration > 0) {
      duration--;
    } else {
      duration = 14 * 60 + 59; // Loop gently
    }
  }
  updateTimer();
  setInterval(updateTimer, 1000);

  // 3. FAQ ACCORDION
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    if (trigger) {
      trigger.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Close other items
        faqItems.forEach(otherItem => {
          otherItem.classList.remove('active');
          const icon = otherItem.querySelector('.faq-icon');
          if (icon) icon.textContent = '+';
        });

        // Toggle clicked item
        if (!isActive) {
          item.classList.add('active');
          const icon = item.querySelector('.faq-icon');
          if (icon) icon.textContent = '✕';
        }
      });
    }
  });

  // 4. GALLERY TAB FILTERS
  const tabBtns = document.querySelectorAll('.tab-btn');
  const projectCards = document.querySelectorAll('.project-card');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'block';
          card.style.animation = 'fadeIn 0.4s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // 5. FLOATING BOTTOM CTA BAR ON SCROLL
  const floatingBar = document.querySelector('.floating-bar');
  const heroSection = document.querySelector('#hero');
  
  if (floatingBar && heroSection) {
    window.addEventListener('scroll', () => {
      const heroBottom = heroSection.offsetTop + heroSection.offsetHeight - 100;
      if (window.scrollY > heroBottom) {
        floatingBar.classList.add('visible');
      } else {
        floatingBar.classList.remove('visible');
      }
    });
  }

  // 6. LIVE PURCHASE TOAST NOTIFICATIONS
  const toast = document.querySelector('#purchase-toast');
  const toastName = document.querySelector('#toast-name');
  const toastLocation = document.querySelector('#toast-location');
  const toastTime = document.querySelector('#toast-time');

  const buyers = [
    { name: 'Ricardo Mendes', city: 'Joinville, SC', plan: 'VIP Master Vitalício (R$ 37,90)', time: 'há 2 minutos' },
    { name: 'Carlos Eduardo', city: 'São Paulo, SP', plan: 'VIP Master com Desconto (R$ 19,00)', time: 'há 4 minutos' },
    { name: 'Anderson Ferreira', city: 'Belo Horizonte, MG', plan: 'Plano Básico (R$ 10,00)', time: 'há 1 minuto' },
    { name: 'Lucas Bertoli', city: 'Curitiba, PR', plan: 'VIP Master com Desconto (R$ 19,00)', time: 'há 3 minutos' },
    { name: 'Marcos Vinícius', city: 'Goiânia, GO', plan: 'VIP Master Vitalício (R$ 37,90)', time: 'há 5 minutos' },
    { name: 'Danilo Alcantara', city: 'Campinas, SP', plan: 'Plano Básico (R$ 10,00)', time: 'há 2 minutos' },
    { name: 'Fábio Guimarães', city: 'Porto Alegre, RS', plan: 'VIP Master com Desconto (R$ 19,00)', time: 'há 6 minutos' },
    { name: 'Leandro Rodrigues', city: 'Rio de Janeiro, RJ', plan: 'VIP Master Vitalício (R$ 37,90)', time: 'há 3 minutos' },
    { name: 'Rodrigo Paiva', city: 'Fortaleza, CE', plan: 'VIP Master com Desconto (R$ 19,00)', time: 'há 7 minutos' }
  ];

  let buyerIndex = 0;

  function showPurchaseNotification() {
    if (!toast || !toastName) return;

    const buyer = buyers[buyerIndex];
    buyerIndex = (buyerIndex + 1) % buyers.length;

    toastName.innerHTML = `${buyer.name} <span class="text-[#FFA726] font-normal">(${buyer.plan})</span>`;
    toastLocation.textContent = buyer.city;
    toastTime.textContent = buyer.time;

    toast.classList.add('show');

    setTimeout(() => {
      toast.classList.remove('show');
    }, 4500);
  }

  // Initial trigger after 4s, then every 14s
  setTimeout(() => {
    showPurchaseNotification();
    setInterval(showPurchaseNotification, 14000);
  }, 4000);

  // 7. UPGRADE POP-UP MODAL (DESCONTO VIP MASTER R$ 27,90)
  const upgradeModal = document.getElementById('upgrade-modal');
  const btnOpenModal = document.getElementById('btn-open-upgrade-modal');
  const btnCloseModal = document.getElementById('btn-close-upgrade-modal');

  function openUpgradeModal() {
    if (upgradeModal) {
      upgradeModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeUpgradeModal() {
    if (upgradeModal) {
      upgradeModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  if (btnOpenModal) {
    btnOpenModal.addEventListener('click', (e) => {
      e.preventDefault();
      openUpgradeModal();
    });
  }

  if (btnCloseModal) {
    btnCloseModal.addEventListener('click', () => {
      closeUpgradeModal();
    });
  }

  if (upgradeModal) {
    upgradeModal.addEventListener('click', (e) => {
      if (e.target === upgradeModal) {
        closeUpgradeModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && upgradeModal.classList.contains('active')) {
        closeUpgradeModal();
      }
    });
  }

  // 9. AUTOMATIC TESTIMONIAL CAROUSEL
  const track = document.getElementById('testimonial-track');
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('#carousel-dots .carousel-dot');
  const btnPrev = document.getElementById('carousel-prev');
  const btnNext = document.getElementById('carousel-next');
  const carouselContainer = document.getElementById('testimonial-carousel');

  if (track && slides.length > 0) {
    let currentIndex = 0;
    let autoPlayInterval = null;

    function getSlidesPerView() {
      return window.innerWidth >= 768 ? 2 : 1;
    }

    function getMaxIndex() {
      const perView = getSlidesPerView();
      return Math.max(0, slides.length - perView);
    }

    function updateCarousel() {
      const maxIndex = getMaxIndex();
      if (currentIndex > maxIndex) currentIndex = 0;
      if (currentIndex < 0) currentIndex = maxIndex;

      const perView = getSlidesPerView();
      const slideWidthPercent = 100 / perView;
      const offset = -(currentIndex * slideWidthPercent);
      track.style.transform = `translateX(${offset}%)`;

      // Update dots
      dots.forEach((dot, idx) => {
        if (idx === currentIndex) {
          dot.classList.add('active');
        } else {
          dot.classList.remove('active');
        }
      });
    }

    function nextSlide() {
      const maxIndex = getMaxIndex();
      if (currentIndex >= maxIndex) {
        currentIndex = 0;
      } else {
        currentIndex++;
      }
      updateCarousel();
    }

    function prevSlide() {
      const maxIndex = getMaxIndex();
      if (currentIndex <= 0) {
        currentIndex = maxIndex;
      } else {
        currentIndex--;
      }
      updateCarousel();
    }

    function startAutoPlay() {
      stopAutoPlay();
      autoPlayInterval = setInterval(nextSlide, 3800);
    }

    function stopAutoPlay() {
      if (autoPlayInterval) {
        clearInterval(autoPlayInterval);
        autoPlayInterval = null;
      }
    }

    if (btnNext) {
      btnNext.addEventListener('click', () => {
        nextSlide();
        startAutoPlay();
      });
    }

    if (btnPrev) {
      btnPrev.addEventListener('click', () => {
        prevSlide();
        startAutoPlay();
      });
    }

    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const index = parseInt(dot.getAttribute('data-index'), 10);
        currentIndex = index;
        updateCarousel();
        startAutoPlay();
      });
    });

    if (carouselContainer) {
      carouselContainer.addEventListener('mouseenter', stopAutoPlay);
      carouselContainer.addEventListener('mouseleave', startAutoPlay);

      // Touch / Swipe support for mobile
      let touchStartX = 0;
      let touchEndX = 0;

      carouselContainer.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        stopAutoPlay();
      }, { passive: true });

      carouselContainer.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const diff = touchStartX - touchEndX;
        if (Math.abs(diff) > 40) {
          if (diff > 0) {
            nextSlide();
          } else {
            prevSlide();
          }
        }
        startAutoPlay();
      }, { passive: true });
    }

    window.addEventListener('resize', updateCarousel);

    updateCarousel();
    startAutoPlay();
  }

  // 10. PRESERVE UTM PARAMETERS ON ALL CHECKOUT LINKS
  try {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.toString()) {
      const checkoutLinks = document.querySelectorAll('a[href*="pay.wiapy.com"], a[href*="checkout"], a.checkout-link');
      checkoutLinks.forEach(link => {
        const url = new URL(link.href);
        urlParams.forEach((value, key) => {
          url.searchParams.set(key, value);
        });
        link.href = url.toString();
      });
    }
  } catch (e) {
    console.error('UTM appending error:', e);
  }
});


