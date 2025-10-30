// script.js — Dynamic content and search for Sparks & Wires services

// Service data (dynamic content)
const services = [
  {
    name: "Residential Electrical Wiring and Repairs",
    price: 1200,
    description: "Expert wiring, maintenance, and electrical fault repairs for homes.",
    image: "img/istockphoto-2172352979-612x612.jpg",
    alt: "Residential electrical wiring and repairs service"
  },
  {
    name: "Commercial Electrical Installations",
    price: 800,
    description: "Professional installation for offices, factories, and commercial buildings.",
    image: "img/istockphoto-2181524735-612x612.jpg",
    alt: "Commercial electrical installations by Sparks & Wires"
  },
  {
    name: "Emergency Call-Out Services",
    price: 150,
    description: "24/7 emergency electrical repairs with quick response time.",
    image: "img/istockphoto-951120494-612x612.jpg",
    alt: "Emergency call-out electrician service"
  },
  {
    name: "Lighting Design and Installation",
    price: 200,
    description: "Custom lighting plans and installations for homes and businesses.",
    image: "img/istockphoto-2188989392-612x612.jpg",
    alt: "Lighting design and installation"
  },
  {
    name: "Electrical Safety Inspections",
    price: 500,
    description: "Certified safety inspections to ensure full compliance and protection.",
    image: "img/istockphoto-183770082-612x612.jpg",
    alt: "Electrical safety inspection service"
  }
];

// DOM references
const servicesList = document.getElementById("servicesList");
const searchInput = document.getElementById("searchInput");
const noResults = document.getElementById("noResults");

// Render services
function displayServices(list) {
  servicesList.innerHTML = "";

  if (list.length === 0) {
    noResults.style.display = "block";
    return;
  } else {
    noResults.style.display = "none";
  }

  list.forEach(service => {
    const card = document.createElement("div");
    card.className = "service-card";

    card.innerHTML = `
      <img src="${service.image}" alt="${service.alt}">
      <h3>${service.name}</h3>
      <p>${service.description}</p>
      <p class="price">R${service.price}</p>
    `;

    servicesList.appendChild(card);
  });
}

// Filter services as user types
searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase().trim();
  const filtered = services.filter(service =>
    service.name.toLowerCase().includes(query)
  );
  displayServices(filtered);
});

// Initial display
displayServices(services);

// gallery.js — accessible lightbox for Sparks & Wires gallery

(() => {
  const thumbs = Array.from(document.querySelectorAll('.thumb'));
  const lightbox = document.getElementById('lightbox');
  const lbImage = document.getElementById('lb-image');
  const lbCaption = document.getElementById('lb-caption');
  const lbFilename = document.getElementById('lb-filename');
  const btnClose = document.querySelector('.lb-close');
  const btnPrev = document.querySelector('.lb-prev');
  const btnNext = document.querySelector('.lb-next');
  const lbContent = document.querySelector('.lb-content');

  let currentIndex = -1;
  let lastFocused = null;

  // Build an array of items for easier navigation
  const items = thumbs.map(t => ({
    large: t.dataset.large,
    caption: t.querySelector('.caption')?.textContent?.trim() || '',
    alt: t.querySelector('img')?.alt || '',
    filename: t.dataset.large?.split('/').pop() || ''
  }));

  // Open function
  function openLightbox(index) {
    if (index < 0 || index >= items.length) return;
    currentIndex = index;
    const item = items[index];

    // Save focus
    lastFocused = document.activeElement;

    // Set attributes & content
    lightbox.setAttribute('aria-hidden', 'false');
    // Use a low-res placeholder (thumbnail) for quick paint; then lazy load large image
    lbImage.src = ''; // clear quickly
    lbImage.alt = item.alt || 'Gallery image';
    lbCaption.textContent = item.caption;
    lbFilename.textContent = item.filename;

    // For progressive loading, create new Image and swap when loaded
    const big = new Image();
    big.src = item.large;
    big.alt = item.alt;
    big.onload = () => {
      lbImage.src = big.src;
      // focus image area to enable keyboard navigation
      lbContent.focus();
    };
    big.onerror = () => {
      lbCaption.textContent = 'Image failed to load';
    };

    // trap focus
    document.addEventListener('focus', trapFocus, true);
    document.body.style.overflow = 'hidden'; // prevent background scroll

    // attach key handlers
    document.addEventListener('keydown', onKeyDown);
    // focus the close button for quick escape
    btnClose.focus();
  }

  // Close function
  function closeLightbox() {
    lightbox.setAttribute('aria-hidden', 'true');
    lbImage.src = '';
    lbCaption.textContent = '';
    lbFilename.textContent = '';
    currentIndex = -1;
    document.removeEventListener('keydown', onKeyDown);
    document.removeEventListener('focus', trapFocus, true);
    document.body.style.overflow = '';
    // restore focus
    if (lastFocused) lastFocused.focus();
  }

  // Next / Prev
  function showNext() { if (currentIndex < items.length - 1) openLightbox(currentIndex + 1); else openLightbox(0); }
  function showPrev() { if (currentIndex > 0) openLightbox(currentIndex - 1); else openLightbox(items.length - 1); }

  // Keyboard support
  function onKeyDown(e) {
    switch (e.key) {
      case 'Escape': closeLightbox(); break;
      case 'ArrowRight': showNext(); break;
      case 'ArrowLeft': showPrev(); break;
      case 'Tab':
        // Allow normal tab within lightbox only
        handleTab(e);
        break;
      default: break;
    }
  }

  // Focus trap implementation (keeps focus inside lightbox)
  function trapFocus(e) {
    if (lightbox.getAttribute('aria-hidden') === 'true') return;
    if (!lightbox.contains(e.target)) {
      e.stopPropagation();
      lightbox.focus();
    }
  }

  // Manage tab cycling within lightbox
  function handleTab(e) {
    const focusables = Array.from(lightbox.querySelectorAll('button, [href], input, textarea, [tabindex]:not([tabindex="-1"])'))
      .filter(el => !el.hasAttribute('disabled'));
    if (focusables.length === 0) { e.preventDefault(); return; }
    const idx = focusables.indexOf(document.activeElement);
    if (e.shiftKey && idx === 0) {
      focusables[focusables.length - 1].focus();
      e.preventDefault();
    } else if (!e.shiftKey && idx === focusables.length - 1) {
      focusables[0].focus();
      e.preventDefault();
    }
  }

  // Clicks on thumbnails
  thumbs.forEach((btn, i) => {
    btn.addEventListener('click', () => openLightbox(i));
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(i);
      }
    });
  });

  // Controls
  btnClose.addEventListener('click', closeLightbox);
  btnNext.addEventListener('click', showNext);
  btnPrev.addEventListener('click', showPrev);

  // Click outside image should close
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Swipe support for touch devices (simple)
  let startX = null;
  lbContent.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
  lbContent.addEventListener('touchend', (e) => {
    if (!startX) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (dx > 50) showPrev();
    else if (dx < -50) showNext();
    startX = null;
  });

  // Expose for debugging if needed
  window.galleryLightbox = { openLightbox, closeLightbox };

})();

// Client-side validation + AJAX form submission for enquiry.html

(() => {
  // ---------- CONFIG ----------
  // Replace this with your Formspree endpoint or other JSON endpoint.
  // Example Formspree endpoint: "https://formspree.io/f/xxxxxxx"
  const FORM_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID"; // <-- change this
  // If using your own API, ensure it accepts JSON and returns 2xx on success.
  // ---------- helpers ----------
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));
  const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
  const phoneRx = /^[+]?[\d\s()-]{7,}$/;

  // Elements
  const form = $('#enquiryForm');
  const submitBtn = $('#submitBtn');
  const statusEl = $('#formStatus');

  if (!form) {
    console.error('Enquiry form not found (id=enquiryForm).');
    return;
  }

  // Validation rules
  const validators = {
    name: v => v.trim().length >= 2 || "Enter your full name (min 2 characters).",
    email: v => emailRx.test(v) || "Enter a valid email address.",
    phone: v => (!v.trim() || phoneRx.test(v)) || "Enter a valid phone number (or leave blank).",
    service: v => v.trim().length > 0 || "Please choose a service.",
    message: v => v.trim().length >= 10 || "Please describe your project (min 10 characters).",
    consent: v => v === true || "We need your consent to contact you."
  };

  // Utility: set/clear field error
  function setError(input, message) {
    const id = input.getAttribute('id');
    const err = $(`#err-${id}`) || input.closest('.form-field')?.querySelector('.error-msg');
    if (err) err.textContent = message || '';
    input.setAttribute('aria-invalid', !!message);
  }
  function clearError(input) { setError(input, ''); input.removeAttribute('aria-invalid'); }

  // Validate a single field element
  function validateField(el) {
    if (!el) return true;
    const name = el.name;
    if (!validators[name]) return true; // no validator - assume ok

    let value;
    if (el.type === 'checkbox') value = el.checked;
    else value = el.value;

    const ok = validators[name](value);
    if (ok === true) { clearError(el); return true; }
    setError(el, ok);
    return false;
  }

  // Hook up instant validation
  $$('input, textarea, select', form).forEach(el => {
    el.addEventListener('input', () => validateField(el));
    el.addEventListener('blur', () => validateField(el));
  });

  // Form submit handler
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Honeypot check (anti-bot)
    const hp = form.querySelector('input[name="hp"]');
    if (hp && hp.value) {
      console.warn('Honeypot filled — likely spam. Aborting.');
      return;
    }

    // Gather all submittable elements and validate
    const elements = Array.from(form.elements).filter(el => el.name && !el.disabled && el.type !== 'submit' && el.type !== 'button');
    let firstInvalid = null;
    let allValid = true;
    elements.forEach(el => {
      const ok = validateField(el);
      if (!ok && !firstInvalid) firstInvalid = el;
      allValid = allValid && ok;
    });

    if (!allValid) {
      // focus first invalid for accessibility
      if (firstInvalid) firstInvalid.focus();
      statusEl.textContent = 'Please correct the highlighted fields.';
      statusEl.style.color = 'var(--danger)';
      return;
    }

    // Build payload
    const formData = new FormData(form);
    // Optional: add extra metadata
    formData.append('source', 'website-enquiry');
    formData.append('page', location.pathname);

    // Convert to JSON
    const payload = {};
    formData.forEach((v,k) => {
      // for checkbox, keep it boolean
      if (k === 'consent') payload[k] = (v === 'on' || v === 'true' || v === true);
      else payload[k] = v;
    });

    // UI: sending
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';
    statusEl.textContent = 'Sending your enquiry…';
    statusEl.style.color = '#222';

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload),
        credentials: 'omit'
      });

      if (!res.ok) {
        // attempt to read json error
        let errMsg = `Request failed (${res.status})`;
        try {
          const j = await res.json();
          if (j && j.error) errMsg = j.error;
        } catch(_) {}
        throw new Error(errMsg);
      }

      // Success
      statusEl.textContent = 'Thanks — your enquiry has been sent. We will contact you shortly.';
      statusEl.style.color = 'green';
      form.reset();
      // clear any existing errors
      elements.forEach(clearError);

      // Optionally, track event or show analytics snippet here

    } catch (err) {
      console.error('Form submission error', err);
      statusEl.innerHTML = `Sorry — we couldn't send your enquiry. You can <a href="mailto:info@sparksandwires.co.za">email us directly</a> or try again.`;
      statusEl.style.color = 'var(--danger)';
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Enquiry';
    }
  });

})();

// Client-side controls, validation and AJAX submission for contact.html
// Replace FORM_ENDPOINT with your Formspree endpoint or your API endpoint (accepts JSON).

(() => {
  // ---------- CONFIG ----------
  const FORM_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID"; // <-- REPLACE this with real endpoint
  // If using your own endpoint, ensure it accepts JSON POST and returns 2xx on success.
  // ---------- helpers ----------
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from((root || document).querySelectorAll(sel));
  const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
  const phoneRx = /^[+]?[\d\s()-]{7,}$/;

  // Elements
  const form = $('#contactForm');
  const submitBtn = $('#cf_submit');
  const statusEl = $('#cf_status');
  const mailtoFallback = $('#mailtoFallback');

  if (!form) return console.error('contact form not found');

  // Validation rules
  const validators = {
    name: v => v.trim().length >= 2 || "Please enter your full name (min 2 characters).",
    email: v => emailRx.test(v) || "Please enter a valid email address.",
    phone: v => (!v.trim() || phoneRx.test(v)) || "Please enter a valid phone number or leave blank.",
    message: v => v.trim().length >= 6 || "Please enter a message (min 6 characters)."
  };

  // Set / clear errors
  function setError(input, message) {
    if (!input) return;
    const id = input.id;
    const err = $(`#err-${id}`);
    if (err) err.textContent = message || '';
    input.setAttribute('aria-invalid', !!message);
  }
  function clearError(input) {
    if (!input) return;
    setError(input, '');
    input.removeAttribute('aria-invalid');
  }

  // Validate field
  function validateField(el) {
    if (!el || !el.name) return true;
    const rule = validators[el.name];
    if (!rule) return true;
    const value = el.type === 'checkbox' ? el.checked : el.value;
    const ok = rule(value);
    if (ok === true) { clearError(el); return true; }
    setError(el, ok);
    return false;
  }

  // Hook up real-time validation
  $$('input, textarea', form).forEach(el => {
    el.addEventListener('input', () => validateField(el));
    el.addEventListener('blur', () => validateField(el));
  });

  // Focus first invalid helper
  function focusFirstInvalid(formEl) {
    const inval = formEl.querySelector('[aria-invalid="true"], .error-msg:not(:empty)');
    if (inval) {
      const field = inval.tagName === 'P' ? inval.previousElementSibling : inval;
      if (field && typeof field.focus === 'function') field.focus();
    }
  }

  // build payload from form
  function formToJson(formEl) {
    const fd = new FormData(formEl);
    const obj = {};
    fd.forEach((v, k) => {
      // handle checkbox values as boolean
      const el = formEl.querySelector(`[name="${k}"]`);
      if (el && el.type === 'checkbox') obj[k] = (el.checked === true);
      else obj[k] = v;
    });
    // optional metadata
    obj.page = location.pathname;
    obj.ts = new Date().toISOString();
    return obj;
  }

  // Submit handler
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // honeypot check
    const hp = form.querySelector('input[name="hp"]');
    if (hp && hp.value) {
      console.warn('Honeypot filled - likely bot. Aborting submission.');
      return;
    }

    // validate all relevant fields
    const fields = Array.from(form.elements).filter(el => el.name && !el.disabled && el.type !== 'submit' && el.type !== 'button');
    let firstInvalid = null;
    let allValid = true;
    fields.forEach(el => {
      const ok = validateField(el);
      if (!ok && !firstInvalid) firstInvalid = el;
      allValid = allValid && ok;
    });

    if (!allValid) {
      statusEl.textContent = 'Please correct the highlighted fields.';
      statusEl.style.color = 'var(--danger)';
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // prepare payload
    const payload = formToJson(form);

    // UI - sending
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';
    statusEl.textContent = 'Sending message…';
    statusEl.style.color = '';

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        // try to parse body for message
        let msg = `Request failed (${res.status})`;
        try { const j = await res.json(); if (j && j.error) msg = j.error; } catch(_) {}
        throw new Error(msg);
      }

      // success
      statusEl.textContent = 'Thanks — your message has been sent. We will contact you shortly.';
      statusEl.style.color = 'green';
      form.reset();
      // clear errors
      fields.forEach(clearError);

    } catch (err) {
      console.error('Contact form error', err);
      statusEl.innerHTML = `Sorry — we couldn't send your message. You can <a href="mailto:info@sparksandwires.co.za">email us directly</a>.`;
      statusEl.style.color = 'var(--danger)';
      // update mailto fallback to include subject & body
      const sub = encodeURIComponent('Website contact form: Sparks & Wires');
      const body = encodeURIComponent(`Name: ${payload.name || ''}\nEmail: ${payload.email || ''}\nPhone: ${payload.phone || ''}\n\nMessage:\n${payload.message || ''}`);
      mailtoFallback.href = `mailto:info@sparksandwires.co.za?subject=${sub}&body=${body}`;
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Message';
    }
  });

})();

const map = new google.maps.Map(document.getElementById("map"), {
        zoom: 14,
        center: location,
      });

      // Add a pointer (marker)
      const marker = new google.maps.Marker({
        position: location,
        map: map,
        title: "Sparks and Wires Electrical Services",
      });

      // Add markers dynamically
locations.forEach(location => {
    L.marker(location.coords)
        .addTo(map)
        .bindPopup(`<b>${123, Fordsburg, Johannesburg, 2092}</b>`)
        .openPopup();
});