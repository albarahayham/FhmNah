// headerScroll.js - updated: toggles .open on hamburger so fallback icon animates
let lastScrollTop = 0;
const header = document.getElementById('header');
const scrollThreshold = 20;
const hideDistance = 70;
const transitionDuration = 550;

if (header) {
  header.style.transition = `transform ${transitionDuration}ms ease, opacity ${transitionDuration}ms ease, background ${transitionDuration}ms ease`;
}

function handleScroll() {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  const scrollDirection = scrollTop > lastScrollTop ? 'down' : 'up';

  if (scrollDirection === 'down' && scrollTop > scrollThreshold) {
    const hidePercentage = Math.min(100, ((scrollTop - scrollThreshold) / hideDistance) * 100);
    header.style.transform = `translateY(-${hidePercentage}%)`;
    header.style.opacity = `${1 - hidePercentage / 100}`;
    if (scrollTop > 100) header.classList.add('scrolled');
  } else if (scrollDirection === 'up') {
    header.style.transform = 'translateY(0)';
    header.style.opacity = '1';
    if (scrollTop < 50) header.classList.remove('scrolled');
  }

  lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
}

let ticking = false;
window.addEventListener('scroll', function () {
  if (!ticking) {
    window.requestAnimationFrame(function () {
      handleScroll();
      ticking = false;
    });
    ticking = true;
  }
});

window.addEventListener('load', function () {
  if (window.pageYOffset === 0) {
    header.style.transform = 'translateY(0)';
    header.style.opacity = '1';
    header.classList.remove('scrolled');
  }
});

// Mobile menu & focus trap with hamburger .open toggling
document.addEventListener('DOMContentLoaded', function () {
  // Remove duplicated hamburger buttons (keep the first one)
  const hamburgers = document.querySelectorAll('.hamburger');
  if (hamburgers.length > 1) {
    hamburgers.forEach((h, idx) => { if (idx > 0) h.remove(); });
  }

  const hamburger = document.querySelector('.hamburger');
  const ulDiv = document.querySelector('.ul-div');
  const overlay = document.querySelector('.overlay');
  const closeMenu = document.querySelector('.close-menu');
  const focusableSelector = 'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])';
  let previouslyFocused = null;

  if (!hamburger || !ulDiv || !overlay) return;

  function openMobileMenu() {
    previouslyFocused = document.activeElement;
    ulDiv.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    hamburger.setAttribute('aria-expanded', 'true');
    hamburger.classList.add('open');
    ulDiv.setAttribute('aria-hidden', 'false');

    const focusable = ulDiv.querySelectorAll(focusableSelector);
    if (focusable.length) focusable[0].focus();
    document.addEventListener('keydown', trapFocus);
  }

  function closeMobileMenu() {
    ulDiv.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.classList.remove('open');
    ulDiv.setAttribute('aria-hidden', 'true');
    document.removeEventListener('keydown', trapFocus);
    if (previouslyFocused) previouslyFocused.focus();
  }

  function trapFocus(e) {
    if (e.key === 'Escape') {
      return closeMobileMenu();
    }
    if (e.key !== 'Tab') return;

    const focusable = Array.from(ulDiv.querySelectorAll(focusableSelector));
    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (e.shiftKey) {
      if (document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
    } else {
      if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }

  hamburger.addEventListener('click', function () {
    if (ulDiv.classList.contains('active')) closeMobileMenu();
    else openMobileMenu();
  });

  if (closeMenu) closeMenu.addEventListener('click', closeMobileMenu);
  overlay.addEventListener('click', closeMobileMenu);

  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', function () {
      if (window.innerWidth < 992) closeMobileMenu();
    });
  });
});
