/* =========================================================
   airtktsupport.com — Scroll Choreography & Interactive Engine
   ========================================================= */

(() => {
  'use strict';

  // ---------------------------------------------------------
  // 1. Travel Inventory Catalog (Flights, Cruises, Car Rentals)
  // ---------------------------------------------------------
  const CATALOG = [
    {
      id: 'flt-01',
      type: 'flight',
      provider: 'International Flight',
      title: 'New York (JFK) → Athens (ATH)',
      meta: 'Nonstop • 9h 40m • Long-Haul Jet',
      tags: ['Business Cabin', '2 Checked Bags', 'Priority Boarding'],
      price: 890,
      unit: 'per guest • round trip',
      rating: '4.9',
      image: 'assets/images/hero-flight.jpg',
      fallback: 'assets/images/hero-flight.svg'
    },
    {
      id: 'cru-01',
      type: 'cruise',
      provider: 'Ocean Cruise',
      title: '7-Night Mediterranean Island Cruise',
      meta: 'Athens → Mykonos → Santorini → Crete',
      tags: ['Ocean Balcony', 'Port Fees Included', 'All-Day Dining'],
      price: 1180,
      unit: 'per guest • 7 nights',
      rating: '4.9',
      image: 'https://images.unsplash.com/photo-1614095672281-10a2496fd69a?auto=format&fit=crop&w=1000&q=85',
      fallback: 'assets/images/service-cruise.svg'
    },
    {
      id: 'car-01',
      type: 'car',
      provider: 'Executive Car Rental',
      title: 'Luxury Electric Sedan',
      meta: 'Terminal Curbside Pickup • Unlimited Mileage',
      tags: ['Zero-Wait Key', 'Full EV Charge', 'Zero-Deductible'],
      price: 112,
      unit: 'per day • taxes included',
      rating: '4.8',
      image: 'https://images.unsplash.com/photo-1759002369921-ba54006bff01?auto=format&fit=crop&w=1000&q=85',
      fallback: 'assets/images/service-car.svg'
    },
    {
      id: 'flt-02',
      type: 'flight',
      provider: 'International Flight',
      title: 'London (LHR) → Tokyo (HND)',
      meta: 'Nonstop • 11h 50m • Widebody Jet',
      tags: ['Premium Economy', 'Wi-Fi Pass', 'Flexible Change'],
      price: 760,
      unit: 'per guest • round trip',
      rating: '4.8',
      image: 'https://images.unsplash.com/photo-1757445060456-c2194994d381?auto=format&fit=crop&w=1000&q=85',
      fallback: 'assets/images/dest-city.svg'
    },
    {
      id: 'cru-02',
      type: 'cruise',
      provider: 'Ocean Cruise',
      title: '5-Night Nordic Fjord Cruise',
      meta: 'Bergen → Geiranger → Flåm → Stavanger',
      tags: ['Panorama Suite', 'Guided Shore Tour', 'Thermal Spa'],
      price: 940,
      unit: 'per guest • 5 nights',
      rating: '5.0',
      image: 'assets/images/dest-fjord.jpg',
      fallback: 'assets/images/dest-fjord.svg'
    },
    {
      id: 'car-02',
      type: 'car',
      provider: 'Executive Car Rental',
      title: 'Premium All-Wheel-Drive SUV',
      meta: 'Airport & Cruise Port Drop-Off Supported',
      tags: ['AWD Touring', 'Cross-Border Ready', '24/7 Support'],
      price: 148,
      unit: 'per day • taxes included',
      rating: '4.9',
      image: 'https://images.unsplash.com/photo-1759051980916-7ef4987c18ce?auto=format&fit=crop&w=1000&q=85',
      fallback: 'assets/images/service-car.svg'
    },
    {
      id: 'flt-03',
      type: 'flight',
      provider: 'International Flight',
      title: 'Los Angeles (LAX) → Zurich (ZRH)',
      meta: 'Nonstop • 10h 55m • Long-Haul Jet',
      tags: ['Direct Routing', 'Lounge Access', '24h Free Cancel'],
      price: 820,
      unit: 'per guest • round trip',
      rating: '4.9',
      image: 'https://images.unsplash.com/photo-1712965006565-b464fc0357d0?auto=format&fit=crop&w=1000&q=85',
      fallback: 'assets/images/hero-flight.svg'
    },
    {
      id: 'cru-03',
      type: 'cruise',
      provider: 'Ocean Cruise',
      title: '6-Night Turquoise Archipelago Cruise',
      meta: 'Miami → Cozumel → Grand Cayman → Nassau',
      tags: ['Veranda Stateroom', 'Island Excursions', 'Port Taxes Included'],
      price: 1050,
      unit: 'per guest • 6 nights',
      rating: '4.8',
      image: 'https://images.unsplash.com/photo-1526402935402-6659f6844efc?auto=format&fit=crop&w=1000&q=85',
      fallback: 'assets/images/service-cruise.svg'
    },
    {
      id: 'car-03',
      type: 'car',
      provider: 'Executive Car Rental',
      title: 'Black Grand Touring Sedan',
      meta: 'Express Terminal Lane • Unlimited Mileage',
      tags: ['Keyless Pickup', 'Full Insurance', 'One-Way Eligible'],
      price: 134,
      unit: 'per day • taxes included',
      rating: '4.9',
      image: 'https://images.unsplash.com/photo-1763789381177-cd8a04aaa2ef?auto=format&fit=crop&w=1000&q=85',
      fallback: 'assets/images/service-car.svg'
    }
  ];

  const SCROLLY_CONTENT = [
    {
      tag: 'CHAPTER 01 • AVIATION',
      metric: '38,000 FT • 420+ CARRIERS',
      title: 'Direct Routes & Priority Cabins',
      sub: 'Synchronized arrival windows with your cruise & ground fleet.'
    },
    {
      tag: 'CHAPTER 02 • OCEAN VOYAGES',
      metric: '22 KNOTS • 185+ PORTS',
      title: 'Ocean-View Suites & Port Sync',
      sub: 'Transparent fares with curated excursions and guaranteed embarkation.'
    },
    {
      tag: 'CHAPTER 03 • GROUND FLEET',
      metric: '0 MIN WAIT • 95+ COUNTRIES',
      title: 'Tarmac & Pier Curbside Handoff',
      sub: 'Digital key unlock and unlimited mileage on verified luxury & EV fleets.'
    }
  ];

  // ---------------------------------------------------------
  // 2. State
  // ---------------------------------------------------------
  const state = {
    filter: 'all',
    sort: 'featured',
    activeScrollyStep: 0
  };

  // ---------------------------------------------------------
  // 3. DOM References
  // ---------------------------------------------------------
  const scrollProgressBar = document.getElementById('scrollProgressBar');
  const siteHeader = document.getElementById('siteHeader');
  const heroBgImg = document.getElementById('heroBgImg');
  const heroFloatCard1 = document.getElementById('heroFloatCard1');
  const heroFloatCard2 = document.getElementById('heroFloatCard2');
  const parallaxEls = document.querySelectorAll('[data-parallax]');

  const kineticSection = document.getElementById('kineticGallery');
  const kineticTrackTop = document.getElementById('kineticTrackTop');
  const kineticTrackBottom = document.getElementById('kineticTrackBottom');

  const scrollySteps = document.querySelectorAll('.scrolly-step');
  const scrollyImages = document.querySelectorAll('[data-stage-img]');
  const scrollyDots = document.querySelectorAll('[data-dot]');
  const scrollyHudTag = document.getElementById('scrollyHudTag');
  const scrollyHudMetric = document.getElementById('scrollyHudMetric');
  const scrollyHudTitle = document.getElementById('scrollyHudTitle');
  const scrollyHudSub = document.getElementById('scrollyHudSub');

  const destParallaxImgs = document.querySelectorAll('.parallax-inner-img');

  const resultsGrid = document.getElementById('resultsGrid');
  const resultsHeading = document.getElementById('resultsHeading');
  const filterPills = document.querySelectorAll('.filter-pill');
  const sortSelect = document.getElementById('sortResults');

  // ---------------------------------------------------------
  // 4. Smooth Scroll-Driven Motion Loop
  // ---------------------------------------------------------
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let currentScroll = window.scrollY;
  let targetScroll = window.scrollY;
  let rafId = null;

  function clamp(val, min, max) {
    return Math.min(Math.max(val, min), max);
  }

  function updateScrollEffects() {
    currentScroll += (targetScroll - currentScroll) * 0.14;
    if (Math.abs(targetScroll - currentScroll) < 0.25) {
      currentScroll = targetScroll;
    }

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? clamp((window.scrollY / docHeight) * 100, 0, 100) : 0;
    if (scrollProgressBar) {
      scrollProgressBar.style.width = `${progress.toFixed(2)}%`;
    }

    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', window.scrollY > 48);
    }

    if (!prefersReducedMotion) {
      // Hero background zoom + parallax drift
      if (heroBgImg && currentScroll < window.innerHeight * 1.4) {
        const yOffset = currentScroll * 0.22;
        const scale = 1.06 + clamp(currentScroll / 3200, 0, 0.12);
        heroBgImg.style.transform = `translate3d(0, ${yOffset.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
      }

      // Floating telemetry cards separate smoothly on scroll
      if (heroFloatCard1) {
        const shift = clamp(currentScroll * 0.16, 0, 120);
        heroFloatCard1.style.transform = `translate3d(${shift.toFixed(1)}px, ${(-shift * 0.35).toFixed(1)}px, 0)`;
      }
      if (heroFloatCard2) {
        const shift = clamp(currentScroll * 0.2, 0, 140);
        heroFloatCard2.style.transform = `translate3d(${(-shift * 0.65).toFixed(1)}px, ${(shift * 0.25).toFixed(1)}px, 0)`;
      }

      // Subtle parallax layers in hero
      parallaxEls.forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || '0');
        const y = clamp(currentScroll * speed, -80, 80);
        el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
      });

      // Scroll-scrubbed horizontal kinetic tracks
      if (kineticSection && kineticTrackTop && kineticTrackBottom) {
        const rect = kineticSection.getBoundingClientRect();
        const vh = window.innerHeight;
        if (rect.bottom > -120 && rect.top < vh + 120) {
          const sectionProgress = clamp((vh - rect.top) / (vh + rect.height), 0, 1);
          const maxShift = 360;
          const xTop = -sectionProgress * maxShift;
          const xBottom = -220 + sectionProgress * maxShift * 0.85;
          kineticTrackTop.style.transform = `translate3d(${xTop.toFixed(1)}px, 0, 0)`;
          kineticTrackBottom.style.transform = `translate3d(${xBottom.toFixed(1)}px, 0, 0)`;
        }
      }

      // Inner image parallax inside destination bento cards
      destParallaxImgs.forEach((img) => {
        const card = img.closest('.dest-card');
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const vh = window.innerHeight;
        if (rect.bottom > 0 && rect.top < vh) {
          const norm = (rect.top + rect.height * 0.5) / vh - 0.5;
          const offset = clamp(norm * -34, -26, 26);
          img.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.12)`;
        }
      });
    }

    if (Math.abs(targetScroll - currentScroll) >= 0.25) {
      rafId = requestAnimationFrame(updateScrollEffects);
    } else {
      rafId = null;
    }
  }

  window.addEventListener(
    'scroll',
    () => {
      targetScroll = window.scrollY;
      if (!rafId) {
        rafId = requestAnimationFrame(updateScrollEffects);
      }
      updateActiveScrollyStep();
    },
    { passive: true }
  );

  // ---------------------------------------------------------
  // 5. Sticky Scrollytelling Step Synchronization
  // ---------------------------------------------------------
  function setScrollyStep(index) {
    if (state.activeScrollyStep === index) return;
    state.activeScrollyStep = index;

    scrollySteps.forEach((step, idx) => {
      step.classList.toggle('is-active', idx === index);
    });
    scrollyImages.forEach((img, idx) => {
      img.classList.toggle('is-visible', idx === index);
    });
    scrollyDots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === index);
    });

    const meta = SCROLLY_CONTENT[index];
    if (meta) {
      if (scrollyHudTag) scrollyHudTag.textContent = meta.tag;
      if (scrollyHudMetric) scrollyHudMetric.textContent = meta.metric;
      if (scrollyHudTitle) scrollyHudTitle.textContent = meta.title;
      if (scrollyHudSub) scrollyHudSub.textContent = meta.sub;
    }
  }

  function updateActiveScrollyStep() {
    if (!scrollySteps.length) return;
    const viewportMid = window.innerHeight * 0.48;
    let closestIdx = 0;
    let closestDist = Infinity;

    scrollySteps.forEach((step, idx) => {
      const rect = step.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const dist = Math.abs(center - viewportMid);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });

    setScrollyStep(closestIdx);
  }

  // ---------------------------------------------------------
  // 6. Scroll Reveal & Animated Metric Counters
  // ---------------------------------------------------------
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          const counter = entry.target.querySelector('[data-count-to]');
          if (counter && !counter.dataset.counted) {
            animateCounter(counter);
          }
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  document.querySelectorAll('.reveal-on-scroll').forEach((el) => revealObserver.observe(el));

  function animateCounter(el) {
    el.dataset.counted = 'true';
    const target = parseInt(el.dataset.countTo || '0', 10);
    const suffix = el.dataset.suffix || '';
    const duration = 1100;
    const startTime = performance.now();

    function tick(now) {
      const elapsed = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (elapsed < 1) {
        requestAnimationFrame(tick);
      }
    }
    requestAnimationFrame(tick);
  }

  // ---------------------------------------------------------
  // 7. Featured Collection Grid & Filtering
  // ---------------------------------------------------------
  function renderResults() {
    if (!resultsGrid) return;
    let items = [...CATALOG];

    if (state.filter !== 'all') {
      items = items.filter((item) => item.type === state.filter);
    }

    if (state.sort === 'price-asc') {
      items.sort((a, b) => a.price - b.price);
    } else if (state.sort === 'price-desc') {
      items.sort((a, b) => b.price - a.price);
    } else if (state.sort === 'rating') {
      items.sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
    }

    resultsGrid.innerHTML = items
      .map(
        (item) => `
      <article class="result-card">
        <div class="result-thumb">
          <img src="${item.image}" onerror="this.onerror=null;this.src='${item.fallback}'" alt="${item.title}" loading="lazy" />
          <span class="result-type-badge">${item.type === 'car' ? 'Car Rental' : item.type}</span>
          <span class="result-rating-badge">★ ${item.rating}</span>
        </div>
        <div class="result-body">
          <span class="result-provider">${item.provider}</span>
          <h3>${item.title}</h3>
          <p class="result-meta">${item.meta}</p>
          <div class="result-tags">
            ${item.tags.map((tag) => `<span>${tag}</span>`).join('')}
          </div>
          <div class="result-footer">
            <div class="result-price">
              <strong>From $${item.price.toLocaleString()}</strong>
              <small>${item.unit}</small>
            </div>
            <a href="tel:+18334841616" class="btn btn-dark btn-sm call-cta-btn">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              <span>Call Now</span>
            </a>
          </div>
        </div>
      </article>
    `
      )
      .join('');
  }

  function setServiceMode(service, shouldScroll = false) {
    state.filter = service;

    filterPills.forEach((pill) => {
      pill.classList.toggle('active', pill.dataset.filter === service);
    });

    if (resultsHeading) {
      resultsHeading.textContent =
        service === 'flight'
          ? 'Featured International Flights'
          : service === 'cruise'
          ? 'Featured Ocean Cruises'
          : service === 'car'
          ? 'Featured Executive Car Rentals'
          : 'Featured Flights, Cruises & Car Rentals';
    }

    renderResults();

    if (shouldScroll) {
      document.getElementById('searchResultsSection')?.scrollIntoView({ behavior: 'smooth' });
    }
  }

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      setServiceMode(pill.dataset.filter || 'all', false);
    });
  });

  sortSelect?.addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderResults();
  });

  // Nav & Step Jump Links
  document.querySelectorAll('[data-nav-service]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      setServiceMode(link.dataset.navService || 'all', true);
    });
  });

  document.querySelectorAll('[data-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setServiceMode(btn.dataset.jump || 'all', true);
    });
  });

  // Destination Bento Cards scroll smoothly to curated routes
  document.querySelectorAll('.dest-card').forEach((card) => {
    card.addEventListener('click', () => {
      const dest = card.dataset.dest || '';
      setServiceMode('all', false);
      if (resultsHeading && dest) {
        resultsHeading.textContent = `Curated Highlights • ${dest}`;
      }
      document.getElementById('searchResultsSection')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Deal Filter Pills (Flights-Only Landing Page)
  const dealFilterPills = document.querySelectorAll('[data-deal-filter]');
  const dealCards = document.querySelectorAll('[data-deal-cat]');
  if (dealFilterPills.length && dealCards.length) {
    dealFilterPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        const target = pill.dataset.dealFilter || 'all';
        dealFilterPills.forEach((p) => p.classList.toggle('active', p === pill));
        dealCards.forEach((card) => {
          const match = target === 'all' || card.dataset.dealCat === target;
          card.style.display = match ? 'flex' : 'none';
        });
      });
    });
  }

  // ---------------------------------------------------------
  // 8. Initialize
  // ---------------------------------------------------------
  renderResults();
  updateScrollEffects();
  updateActiveScrollyStep();
})();
