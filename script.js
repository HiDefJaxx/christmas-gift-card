
'use strict';

// Formspree endpoint
const FORM_ENDPOINT = 'https://formspree.io/f/xwlbakrz';

// Page elements
const postcard = document.querySelector('.postcard');
const greeting = document.querySelector('#greeting');
const reveal = document.querySelector('#reveal');
const present = document.querySelector('#present');
const openButton = document.querySelector('#openGift');
const backButton = document.querySelector('#back');
const requestForm = document.querySelector('#requestForm');
const submitButton = document.querySelector('#submitButton');
const emailInput = document.querySelector('#email');

const reducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;

let opening = false;

// Configure the form
requestForm.action = FORM_ENDPOINT;
requestForm.method = 'POST';

// Open the Christmas gift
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

    reveal.querySelector('h2').focus({
      preventScroll: true
    });
  }, reducedMotion ? 0 : 500);
}

// Return to the Christmas card
function closeGift() {
  postcard.classList.remove('is-open');
  reveal.hidden = true;
  reveal.classList.remove('pop-in');
  greeting.hidden = false;
  present.classList.remove('opened');

  openButton.disabled = false;
  opening = false;

  fitMobileCard();

  openButton.focus({
    preventScroll: true
  });
}

// Responsive iPhone layout
const mobileLayout = window.matchMedia('(max-width: 900px)');
const pageRoot = document.documentElement;

let layoutFrame;

function fitMobileCard() {
  cancelAnimationFrame(layoutFrame);

  layoutFrame = requestAnimationFrame(() => {
    pageRoot.classList.toggle(
      'viewport-card',
      mobileLayout.matches
    );

    pageRoot.classList.remove('fit-compact', 'fit-scroll');

    if (!mobileLayout.matches) return;

    const visibleHeight = Math.floor(
      Math.min(
        window.innerHeight,
        window.visualViewport?.height || window.innerHeight
      )
    );

    pageRoot.style.setProperty(
      '--app-height',
      visibleHeight + 'px'
    );

    // Allow scrolling when the iPhone keyboard is open
    if (document.activeElement === emailInput) {
      pageRoot.classList.add('fit-compact', 'fit-scroll');
      return;
    }

    const paper = postcard.querySelector('.paper');
    const content = greeting.hidden ? reveal : greeting;

    const fits = () => {
      const padding = getComputedStyle(paper);

      const needed =
        content.getBoundingClientRect().height +
        parseFloat(padding.paddingTop) +
        parseFloat(padding.paddingBottom);

      return needed <= paper.clientHeight + 1;
    };

    if (!fits()) {
      pageRoot.classList.add('fit-compact');
    }

    if (!fits()) {
      pageRoot.classList.add('fit-scroll');
    } else {
      window.scrollTo(0, 0);
    }
  });
}

// Event listeners
window.addEventListener('resize', fitMobileCard);

window.visualViewport?.addEventListener(
  'resize',
  fitMobileCard
);

emailInput.addEventListener('focus', fitMobileCard);
emailInput.addEventListener('blur', fitMobileCard);

window.addEventListener('pageshow', fitMobileCard);

openButton.addEventListener('click', openGift);
backButton.addEventListener('click', closeGift);

fitMobileCard();

// Email delivery status
const deliveryStatus = document.createElement('p');

deliveryStatus.className = 'privacy';
deliveryStatus.setAttribute('role', 'status');
deliveryStatus.hidden = true;

submitButton.insertAdjacentElement(
  'afterend',
  deliveryStatus
);

// Submit the gift card request using Formspree
requestForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  if (submitButton.disabled) return;

  submitButton.disabled = true;
  submitButton.textContent = 'Sending…';
  deliveryStatus.hidden = true;

  const formData = new FormData();

  formData.append('email', emailInput.value.trim());

  formData.append(
    'message',
    'Please send my $50 Pappasito’s Christmas gift card.'
  );

  const controller = new AbortController();

  const timeout = setTimeout(() => {
    controller.abort();
  }, 15000);

  try {
    const response = await fetch(FORM_ENDPOINT, {
      method: 'POST',

      headers: {
        Accept: 'application/json'
      },

      body: formData,
      signal: controller.signal
    });

    if (response.ok) {
      window.location.href = 'thanks.html';

    } else {
      deliveryStatus.textContent =
        'Unable to send your email. Please try again.';

      deliveryStatus.hidden = false;

      console.error(
        'Formspree response:',
        response.status
      );
    }

  } catch (error) {
    deliveryStatus.textContent =
      'Connection error. Please try again.';

    deliveryStatus.hidden = false;

    console.error('Email submission error:', error);

  } finally {
    clearTimeout(timeout);

    submitButton.disabled = false;
    submitButton.textContent = 'Send my email';

    fitMobileCard();
  }
});

// Restore the button when returning to the page
window.addEventListener('pageshow', () => {
  submitButton.disabled = false;
  submitButton.textContent = 'Send my email';
});

// Animated snowflakes
const snow = document.querySelector('#snow');

for (let i = 0; i < 25; i += 1) {
  const flake = document.createElement('i');

  flake.style.left = Math.random() * 100 + '%';

  flake.style.setProperty(
    '--size',
    Math.random() * 2 + 1 + 'px'
  );

  flake.style.setProperty(
    '--duration',
    Math.random() * 10 + 9 + 's'
  );

  flake.style.setProperty(
    '--delay',
    '-' + Math.random() * 18 + 's'
  );

  flake.style.setProperty(
    '--drift',
    Math.random() * 60 - 30 + 'px'
  );

  snow.appendChild(flake);
}

