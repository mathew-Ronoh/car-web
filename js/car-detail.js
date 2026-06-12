document.addEventListener('DOMContentLoaded', function() {
  const container = document.getElementById('detail-container');
  const loading = document.getElementById('loading');
  const params = new URLSearchParams(window.location.search);
  const carId = parseInt(params.get('id'));

  // Hamburger
  const ham = document.getElementById('hamburger');
  if (ham) {
    ham.addEventListener('click', function() {
      document.getElementById('nav').classList.toggle('open');
    });
  }

  if (!carId) {
    loading.textContent = 'No vehicle specified. Please browse our inventory.';
    return;
  }

  const car = cars.find(c => c.id === carId);
  if (!car) {
    loading.textContent = 'Vehicle not found.';
    return;
  }

  loading.style.display = 'none';

  const images = car.images && car.images.length
    ? car.images
    : ['https://placehold.co/800x500/1a1a2e/e94560?text=No+Image'];

  function formatPrice(num) {
    return '$' + num.toLocaleString('en-US');
  }

  function buildSpecRow(label, value) {
    return `<div class="spec-item"><span class="label">${label}</span><span class="value">${value}</span></div>`;
  }

  let thumbsHTML = images.map((img, i) =>
    `<div class="gallery-thumb ${i === 0 ? 'active' : ''}" data-index="${i}">
      <img src="${img}" alt="View ${i + 1}">
    </div>`
  ).join('');

  let featuresHTML = car.features && car.features.length
    ? car.features.map(f => `<li>${f}</li>`).join('')
    : '<li>No features listed</li>';

  container.innerHTML = `
    <a href="inventory.html" class="back-link">&larr; Back to Inventory</a>
    <div class="car-detail-header">
      <div class="car-gallery">
        <div class="gallery-main" id="gallery-main">
          <img id="main-image" src="${images[0]}" alt="${car.make} ${car.model}">
        </div>
        <div class="gallery-thumbs" id="gallery-thumbs">
          ${thumbsHTML}
        </div>
      </div>
      <div class="car-info">
        <h1>${car.year} ${car.make} ${car.model}</h1>
        <div class="price">${formatPrice(car.price)}</div>
        <div>
          <span class="badge">${car.condition}</span>
          <span class="badge" style="background:#fff3e0;color:#e65100;">${car.fuelType}</span>
        </div>
        <div class="specs-grid">
          ${buildSpecRow('Mileage', car.mileage.toLocaleString() + ' mi')}
          ${buildSpecRow('VIN', car.vin)}
          ${buildSpecRow('Engine', car.engine)}
          ${buildSpecRow('Transmission', car.transmission)}
          ${buildSpecRow('Color', car.color)}
          ${buildSpecRow('Fuel Type', car.fuelType)}
        </div>
        <p class="car-description">${car.description}</p>
        <h3 style="margin-top:8px;color:var(--primary);">Features &amp; Options</h3>
        <ul class="features-list">${featuresHTML}</ul>
        <div class="car-detail-actions">
          <a href="contact.html?car=${car.id}" class="btn btn-primary">Inquire About This Car</a>
          <button class="btn btn-outline" onclick="window.print()">Print Specs</button>
        </div>
      </div>
    </div>
  `;

  // Gallery
  let currentIndex = 0;
  const mainImg = document.getElementById('main-image');
  const thumbs = document.querySelectorAll('.gallery-thumb');

  function setImage(index) {
    if (index < 0) index = images.length - 1;
    if (index >= images.length) index = 0;
    currentIndex = index;
    mainImg.src = images[currentIndex];
    mainImg.alt = `${car.make} ${car.model} view ${currentIndex + 1}`;
    thumbs.forEach((t, i) => t.classList.toggle('active', i === currentIndex));
  }

  thumbs.forEach(t => {
    t.addEventListener('click', function() {
      setImage(parseInt(this.dataset.index));
    });
  });

  // Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  document.getElementById('gallery-main').addEventListener('click', function() {
    lightboxImg.src = images[currentIndex];
    lightbox.classList.add('active');
  });

  lightboxClose.addEventListener('click', function() {
    lightbox.classList.remove('active');
  });

  lightbox.addEventListener('click', function(e) {
    if (e.target === lightbox) lightbox.classList.remove('active');
  });

  document.addEventListener('keydown', function(e) {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') lightbox.classList.remove('active');
    if (e.key === 'ArrowLeft') { setImage(currentIndex - 1); lightboxImg.src = images[currentIndex]; }
    if (e.key === 'ArrowRight') { setImage(currentIndex + 1); lightboxImg.src = images[currentIndex]; }
  });

  lightboxPrev.addEventListener('click', function() {
    setImage(currentIndex - 1);
    lightboxImg.src = images[currentIndex];
  });

  lightboxNext.addEventListener('click', function() {
    setImage(currentIndex + 1);
    lightboxImg.src = images[currentIndex];
  });
});
