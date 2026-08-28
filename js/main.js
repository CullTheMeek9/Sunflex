// SunFlex Cambodia — shared site behavior
document.addEventListener('DOMContentLoaded', function () {

  // Mobile nav toggle
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var isOpen = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  // Mobile dropdown expand (tap to open submenu instead of hover)
  document.querySelectorAll('.has-dropdown > a').forEach(function (link) {
    link.addEventListener('click', function (e) {
      if (window.innerWidth <= 720) {
        e.preventDefault();
        link.parentElement.classList.toggle('open');
      }
    });
  });

  // Expandable solution cards — click anywhere on the card to expand,
  // except the "Learn More" link itself, which should navigate normally.
  document.querySelectorAll('.solution-card[data-expand]').forEach(function (card) {
    card.addEventListener('click', function (e) {
      if (e.target.closest('.solution-link')) return;
      card.classList.toggle('open');
    });
  });

  // Photo gallery lightbox
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightboxImg');
  document.querySelectorAll('.gallery-grid img').forEach(function (item) {
    item.addEventListener('click', function () {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = item.getAttribute('src');
      lightboxImg.alt = item.getAttribute('data-label') || item.getAttribute('alt') || 'Photo';
      lightbox.classList.add('open');
    });
  });
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox || e.target.closest('.lightbox-close')) {
        lightbox.classList.remove('open');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') lightbox.classList.remove('open');
    });
  }

  // Hero photo carousel
  var slides = document.querySelectorAll('.hero-slide');
  var dots = document.querySelectorAll('.hero-dot');
  var prevBtn = document.getElementById('heroPrev');
  var nextBtn = document.getElementById('heroNext');
  if (slides.length) {
    var current = 0;
    var autoTimer = null;

    function goToSlide(index) {
      slides[current].classList.remove('active');
      dots[current] && dots[current].classList.remove('active');
      current = (index + slides.length) % slides.length;
      slides[current].classList.add('active');
      dots[current] && dots[current].classList.add('active');
    }

    function startAutoplay() {
      autoTimer = setInterval(function () { goToSlide(current + 1); }, 4000);
    }
    function resetAutoplay() {
      clearInterval(autoTimer);
      startAutoplay();
    }

    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () {
        goToSlide(i);
        resetAutoplay();
      });
    });
    if (prevBtn) prevBtn.addEventListener('click', function () { goToSlide(current - 1); resetAutoplay(); });
    if (nextBtn) nextBtn.addEventListener('click', function () { goToSlide(current + 1); resetAutoplay(); });

    // Keyboard navigation — up/down arrows move the carousel
    document.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { goToSlide(current - 1); resetAutoplay(); }
      if (e.key === 'ArrowRight') { goToSlide(current + 1); resetAutoplay(); }
    });

    startAutoplay();
  }

  // Typewriter effect for CTA band headings
  var typeEls = document.querySelectorAll('.type-heading');
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function typeOut(el) {
    var fullText = el.textContent;
    if (reducedMotion) return; // leave static text as-is
    el.textContent = '';
    var cursor = document.createElement('span');
    cursor.className = 'type-cursor';
    cursor.innerHTML = '&nbsp;';
    el.appendChild(cursor);
    var i = 0;
    var timer = setInterval(function () {
      if (i < fullText.length) {
        cursor.insertAdjacentText('beforebegin', fullText.charAt(i));
        i++;
      } else {
        clearInterval(timer);
        setTimeout(function () { cursor.remove(); }, 900);
      }
    }, 55);
  }
  if ('IntersectionObserver' in window && typeEls.length) {
    var typeIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          typeOut(entry.target);
          typeIo.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    typeEls.forEach(function (el) { typeIo.observe(el); });
  }

  // Scroll reveal
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

});
