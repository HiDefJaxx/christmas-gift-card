'use strict';

// Keep the animation separate from the native form submission.
const postcard = document.querySelector('.postcard');
const greeting = document.querySelector('#greeting');
const reveal = document.querySelector('#reveal');
const present = document.querySelector('#present');
const openButton = document.querySelector('#openGift');
const backButton = document.querySelector('#back');
const requestForm = document.querySelector('#requestForm');
const submitButton = document.querySelector('#submitButton');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let opening = false;

function openGift() {
  if (opening) return;
  opening = true;
  openButton.disabled = true;
  present.classList.add('opened');

  window.setTimeout(() => {
    postcard.classList.add('is-open');
    greeting.hidden = true;
    reveal.hidden = false;
    reveal.classList.add('pop-in');
    reveal.querySelector('h2').setAttribute('tabindex', '-1');
    fitMobileCard();
    reveal.querySelector('h2').focus({ preventScroll: true });
  }, reducedMotion ? 0 : 500);
}

function closeGift() {
  postcard.classList.remove('is-open');
  reveal.hidden = true;
  reveal.classList.remove('pop-in');
  greeting.hidden = false;
  present.classList.remove('opened');
  openButton.disabled = false;
  opening = false;
  fitMobileCard();
  openButton.focus({ preventScroll: true });
}

// Fit both card states to the real visible iPhone viewport.
const mobileLayout = window.matchMedia('(max-width: 900px)');
const pageRoot = document.documentElement;
const emailInput = document.querySelector('#email');
let layoutFrame;
function fitMobileCard() {
  cancelAnimationFrame(layoutFrame);
  layoutFrame = requestAnimationFrame(() => {
    pageRoot.classList.toggle('viewport-card', mobileLayout.matches);
    pageRoot.classList.remove('fit-compact', 'fit-scroll');
    if (!mobileLayout.matches) return;

    const visibleHeight = Math.floor(Math.min(window.innerHeight, window.visualViewport?.height || window.innerHeight));
    pageRoot.style.setProperty('--app-height', visibleHeight + 'px');

    // The keyboard is allowed to use the usual scrolling behavior.
    if (document.activeElement === emailInput) {
      pageRoot.classList.add('fit-compact', 'fit-scroll');
      return;
    }

    const paper = postcard.querySelector('.paper');
    const content = greeting.hidden ? reveal : greeting;
    const fits = () => {
      const padding = getComputedStyle(paper);
      const needed = content.getBoundingClientRect().height + parseFloat(padding.paddingTop) + parseFloat(padding.paddingBottom);
      return needed <= paper.clientHeight + 1;
    };
    if (!fits()) pageRoot.classList.add('fit-compact');
    if (!fits()) pageRoot.classList.add('fit-scroll');
    else window.scrollTo(0, 0);
  });
}
window.addEventListener('resize', fitMobileCard);
window.visualViewport?.addEventListener('resize', fitMobileCard);
emailInput.addEventListener('focus', fitMobileCard);
emailInput.addEventListener('blur', fitMobileCard);
window.addEventListener('pageshow', fitMobileCard);
fitMobileCard();

openButton.addEventListener('click', openGift);
backButton.addEventListener('click', closeGift);

// Relative URLs keep the project portable between GitHub Pages and other hosts.
document.querySelector('#nextUrl').value = new URL('thanks.html', window.location.href).href;
document.querySelector('#formUrl').value = window.location.origin + window.location.pathname;

// Native POST leaves spam prevention and email delivery to FormSubmit.
// Do not claim a request was sent until the service redirects to thanks.html.
requestForm.addEventListener('submit', () => {
  submitButton.disabled = true;
  submitButton.textContent = 'Sending…';
});

// Browsers may restore a page from the back-forward cache after a submission.
window.addEventListener('pageshow', () => {
  submitButton.disabled = false;
  submitButton.textContent = 'Send my email';
});

// A few subtle animated snowflakes inside the illustration.
const snow = document.querySelector('#snow');
for (let i = 0; i < 25; i += 1) {
  const flake = document.createElement('i');
  flake.style.left = Math.random() * 100 + '%';
  flake.style.setProperty('--size', (Math.random() * 2 + 1) + 'px');
  flake.style.setProperty('--duration', (Math.random() * 10 + 9) + 's');
  flake.style.setProperty('--delay', '-' + Math.random() * 18 + 's');
  flake.style.setProperty('--drift', (Math.random() * 60 - 30) + 'px');
  snow.appendChild(flake);
}
