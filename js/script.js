/* ====================================
   ALOKA FOUNDATION — MAIN JAVASCRIPT
   ==================================== */

$(document).ready(function () {

  // ========== NAVBAR SCROLL EFFECT ==========
  $(window).on('scroll', function () {
    if ($(this).scrollTop() > 60) {
      $('#mainNavbar').addClass('scrolled');
    } else {
      $('#mainNavbar').removeClass('scrolled');
    }

    // Scroll To Top Button
    if ($(this).scrollTop() > 400) {
      $('#scrollTopBtn').addClass('visible');
    } else {
      $('#scrollTopBtn').removeClass('visible');
    }
  });

  // ========== SCROLL TO TOP ==========
  $('#scrollTopBtn').on('click', function () {
    $('html, body').animate({ scrollTop: 0 }, 600, 'swing');
  });

  // ========== SMOOTH NAV LINKS ==========
  $('a[href^="#"]').on('click', function (e) {
    const target = $(this).attr('href');
    if ($(target).length) {
      e.preventDefault();
      const offset = $(target).offset().top - 76;
      $('html, body').animate({ scrollTop: offset }, 650, 'swing');
      // Close mobile nav
      $('.navbar-collapse').collapse('hide');
    }
  });

  // ========== AOS — INTERSECTION OBSERVER ==========
  function initAOS() {
    const elements = document.querySelectorAll('[data-aos]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const delay = entry.target.getAttribute('data-aos-delay') || 0;
          setTimeout(() => {
            entry.target.classList.add('aos-animate');
          }, parseInt(delay));
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    elements.forEach(el => observer.observe(el));
  }

  initAOS();

  // ========== HERO PARTICLES ==========
  function createParticles() {
    const container = document.getElementById('heroParticles');
    if (!container) return;

    const particles = ['🐾', '✦', '•', '◦'];
    for (let i = 0; i < 18; i++) {
      const p = document.createElement('div');
      p.style.cssText = `
        position: absolute;
        font-size: ${Math.random() * 12 + 8}px;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        opacity: ${Math.random() * 0.12 + 0.04};
        animation: floatParticle ${Math.random() * 8 + 6}s ease-in-out infinite;
        animation-delay: ${Math.random() * 5}s;
        color: #B8860B;
        pointer-events: none;
        user-select: none;
      `;
      p.textContent = particles[Math.floor(Math.random() * particles.length)];
      container.appendChild(p);
    }
  }

  // Add float animation dynamically
  const style = document.createElement('style');
  style.textContent = `
    @keyframes floatParticle {
      0%, 100% { transform: translateY(0px) rotate(0deg); }
      33% { transform: translateY(-20px) rotate(5deg); }
      66% { transform: translateY(10px) rotate(-3deg); }
    }
  `;
  document.head.appendChild(style);
  createParticles();

  // ========== IMPACT COUNTER ANIMATION ==========
  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current).toLocaleString();
    }, 16);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
        entry.target.classList.add('counted');
        animateCounter(entry.target);
      }
    });
  }, { threshold: 0.4 });

  document.querySelectorAll('.impact-count[data-target]').forEach(el => counterObserver.observe(el));

  // ========== DONATION MODULE ==========
  let selectedAmount = 50;
  let selectedType = 'once';

  // Amount buttons
  $(document).on('click', '.amount-btn', function () {
    $('.amount-btn').removeClass('active');
    $(this).addClass('active');
    selectedAmount = parseInt($(this).data('amount'));
    $('#customAmount').val('');
    updateDonateBtn();
  });

  // Custom amount
  $('#customAmount').on('input', function () {
    const val = parseInt($(this).val());
    if (val > 0) {
      $('.amount-btn').removeClass('active');
      selectedAmount = val;
      updateDonateBtn();
    }
  });

  // Tab switch
  $(document).on('click', '.donate-tab', function () {
    $('.donate-tab').removeClass('active');
    $(this).addClass('active');
    selectedType = $(this).data('type');
    updateDonateBtn();
  });

  // Payment method
  $(document).on('click', '.payment-method', function () {
    $('.payment-method').removeClass('active');
    $(this).addClass('active');
  });

  function updateDonateBtn() {
    const typeLabel = selectedType === 'monthly' ? '/month' : '';
    $('#donateBtnText').text(`Donate $${selectedAmount}${typeLabel} Now`);
    $('#modalAmount').text(
      selectedType === 'monthly'
        ? `You are donating $${selectedAmount}/month`
        : `You are donating $${selectedAmount}`
    );
  }

  // Donate button click
  $('#donateBtn').on('click', function () {
    updateDonateBtn();
    const modal = new bootstrap.Modal(document.getElementById('donationModal'));
    modal.show();
  });

  // ========== VOLUNTEER FORM ==========
  $('#volunteerForm').on('submit', function (e) {
    e.preventDefault();
    const form = $(this);
    const btn = form.find('button[type="submit"]');

    // Animate button
    btn.text('Submitting...').prop('disabled', true);

    setTimeout(() => {
      form.addClass('d-none');
      $('#volunteerSuccess').removeClass('d-none');
    }, 1200);
  });

  // ========== CONTACT FORM ==========
  $('#contactForm').on('submit', function (e) {
    e.preventDefault();
    const form = $(this);
    const btn = form.find('button[type="submit"]');

    btn.text('Sending...').prop('disabled', true);

    setTimeout(() => {
      form.addClass('d-none');
      $('#contactSuccess').removeClass('d-none');
    }, 1200);
  });

  // ========== NEWSLETTER FORM ==========
  $('#newsletterForm').on('submit', function (e) {
    e.preventDefault();
    const btn = $(this).find('button');
    const input = $(this).find('input');
    btn.text('Subscribed! ✓').prop('disabled', true).css('background', '#90EE90');
    input.val('Thank you!').prop('disabled', true);
  });

  // ========== MINI CALENDAR ==========
  const eventDates = {
    'May': [12, 28],
    'June': [5, 15, 22],
    'July': [4, 19],
    'August': [8, 24]
  };

  const months = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];

  let currentMonth = 4; // May (0-indexed)
  let currentYear = 2026;

  function getDaysInMonth(month, year) {
    return new Date(year, month + 1, 0).getDate();
  }

  function getFirstDay(month, year) {
    return new Date(year, month, 1).getDay();
  }

  function renderCalendar(month, year) {
    const container = document.getElementById('miniCalendar');
    if (!container) return;

    const monthName = months[month];
    $('#calMonthTitle').text(`${monthName} ${year}`);

    const days = getDaysInMonth(month, year);
    const firstDay = getFirstDay(month, year);
    const today = new Date();
    const todayDate = today.getDate();
    const todayMonth = today.getMonth();
    const todayYear = today.getFullYear();
    const eventDaysList = eventDates[monthName] || [];

    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    let html = '';

    dayNames.forEach(d => {
      html += `<div class="cal-day-header">${d}</div>`;
    });

    for (let i = 0; i < firstDay; i++) {
      html += `<div class="cal-day empty"></div>`;
    }

    for (let d = 1; d <= days; d++) {
      let classes = 'cal-day';
      if (d === todayDate && month === todayMonth && year === todayYear) classes += ' today';
      if (eventDaysList.includes(d)) classes += ' has-event';

      html += `<div class="${classes}" title="${eventDaysList.includes(d) ? 'Event on this day' : ''}">${d}</div>`;
    }

    container.innerHTML = html;
  }

  renderCalendar(currentMonth, currentYear);

  $('#prevMonth').on('click', function () {
    currentMonth--;
    if (currentMonth < 0) { currentMonth = 11; currentYear--; }
    renderCalendar(currentMonth, currentYear);
  });

  $('#nextMonth').on('click', function () {
    currentMonth++;
    if (currentMonth > 11) { currentMonth = 0; currentYear++; }
    renderCalendar(currentMonth, currentYear);
  });

  // ========== ACTIVE NAV LINK ON SCROLL ==========
  const sections = document.querySelectorAll('section[id], div[id="home"]');
  const navLinks = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(s => sectionObserver.observe(s));

  // ========== PARALLAX SUBTLE EFFECT ON HERO ==========
  $(window).on('scroll', function () {
    const scrollTop = $(this).scrollTop();
    if (scrollTop < window.innerHeight) {
      $('.hero-content').css('transform', `translateY(${scrollTop * 0.08}px)`);
    }
  });

  // ========== DONATION MODAL BUTTONS ==========
  $(document).on('click', '.btn-modal-stripe, .btn-modal-paypal', function () {
    const method = $(this).hasClass('btn-modal-stripe') ? 'Stripe' : 'PayPal';
    $(this).text(`Redirecting to ${method}...`).prop('disabled', true);
    setTimeout(() => {
      bootstrap.Modal.getInstance(document.getElementById('donationModal')).hide();
      // Reset button
      setTimeout(() => {
        $(this).text(method === 'Stripe' ? 'Pay with Card (Stripe)' : 'Pay with PayPal').prop('disabled', false);
      }, 500);
    }, 1600);
  });

  // ========== HOVER LIFT ON CARDS ==========
  $(document).on('mouseenter', '.event-card, .mission-card, .impact-card, .story-card', function () {
    $(this).css('will-change', 'transform');
  }).on('mouseleave', '.event-card, .mission-card, .impact-card, .story-card', function () {
    $(this).css('will-change', 'auto');
  });

  // ========== NAV ACTIVE STYLE ==========
  const navActiveStyle = document.createElement('style');
  navActiveStyle.textContent = `.nav-link.active { color: var(--gold) !important; background: var(--gold-pale); }`;
  document.head.appendChild(navActiveStyle);

  console.log('🐾 Aloka Foundation — Walk for Peace. Website loaded successfully.');
});
