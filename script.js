
'use strict';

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

// Confirmation page URLs
document.querySelector('#nextUrl').value =
  new URL('thanks.html', window.location.href).href;

document.querySelector('#formUrl').value =
  window.location.origin + window.location.pathname;

// Email delivery status
const deliveryStatus = document.createElement('p');

deliveryStatus.className = 'privacy';
deliveryStatus.setAttribute('role', 'status');
deliveryStatus.hidden = true;

submitButton.insertAdjacentElement(
  'afterend',
  deliveryStatus
);

// Submit the email request using FormSubmit
requestForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  if (submitButton.disabled) return;

  submitButton.disabled = true;
  submitButton.textContent = 'Sending…';
  deliveryStatus.hidden = true;

  const formData = Object.fromEntries(
    new FormData(requestForm)
  );

  delete formData._next;

  const endpoint = new URL(requestForm.action);
  endpoint.pathname = '/ajax' + endpoint.pathname;

  const controller = new AbortController();

  // Stop waiting if the service has not responded in 15 seconds
  const timeout = setTimeout(() => {
    controller.abort();
  }, 15000);

  try {
    const response = await fetch(endpoint.href, {
      method: 'POST',

      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },

      body: JSON.stringify(formData),
      signal: controller.signal
    });

    const result = await response.json();
    const message = String(result.message || '');

    if (/activat|confirm.*email|verification/i.test(message)) {
      deliveryStatus.textContent =
        'Email activation required. Please check your inbox.';

      deliveryStatus.hidden = false;

    } else if (
      response.ok &&
      (result.success === true || result.success === 'true')
    ) {
      window.location.href = 'thanks.html';

    } else {
      deliveryStatus.textContent =
        'Unable to confirm delivery. Please try again.';

      deliveryStatus.hidden = false;

      console.warn('FormSubmit response:', result);
    }

  } catch (error) {
    deliveryStatus.textContent =
      'The email service did not respond. Please try again.';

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
