function formatPrice(num) {
  return '$' + num.toLocaleString('en-US');
}

function carCardHTML(car) {
  const img = car.images && car.images[0]
    ? `<img src="${car.images[0]}" alt="${car.make} ${car.model}">`
    : `<div class="placeholder-icon">&#128663;</div>`;

  const badge = car.condition !== 'New'
    ? `<div class="car-card-badge">${car.condition}</div>`
    : `<div class="car-card-badge" style="background:#2e7d32;">New</div>`;

  const mileage = car.mileage >= 1000
    ? Math.round(car.mileage / 1000) + 'k mi'
    : car.mileage + ' mi';

  return `
    <div class="car-card">
      <a href="car-detail.html?id=${car.id}">
        <div class="car-card-image">
          ${img}
          ${badge}
        </div>
      </a>
      <div class="car-card-body">
        <a href="car-detail.html?id=${car.id}" style="text-decoration:none;color:inherit;">
          <div class="car-card-title">${car.year} ${car.make} ${car.model}</div>
        </a>
        <div class="car-card-price">${formatPrice(car.price)}</div>
        <div class="car-card-specs">
          <span>&#128663; ${car.mileage.toLocaleString()} mi</span>
          <span>&#9881; ${car.transmission}</span>
          <span>&#128167; ${car.fuelType}</span>
        </div>
        <a href="car-detail.html?id=${car.id}" class="btn btn-primary">View Details</a>
      </div>
    </div>
  `;
}

function renderCars(carList, container) {
  if (!container) return;
  if (carList.length === 0) {
    container.innerHTML = `
      <div class="no-results" style="grid-column:1/-1;">
        <div class="icon">&#128533;</div>
        <h3>No vehicles found</h3>
        <p>Try adjusting your filters.</p>
      </div>
    `;
    return;
  }
  container.innerHTML = carList.map(carCardHTML).join('');
}

// ===== INVENTORY PAGE SPECIFIC =====
document.addEventListener('DOMContentLoaded', function() {
  const grid = document.getElementById('inventory-grid');
  if (!grid) return;

  // Hamburger
  document.getElementById('hamburger').addEventListener('click', function() {
    document.getElementById('nav').classList.toggle('open');
  });

  const searchInput = document.getElementById('search');
  const filterMake = document.getElementById('filter-make');
  const filterCondition = document.getElementById('filter-condition');
  const filterFuel = document.getElementById('filter-fuel');
  const filterPrice = document.getElementById('filter-price');
  const priceLabel = document.getElementById('price-label');
  const sortSelect = document.getElementById('sort-select');
  const resultCount = document.getElementById('result-count');
  const applyBtn = document.getElementById('apply-filters');
  const resetBtn = document.getElementById('reset-filters');

  // Populate makes
  const makes = [...new Set(cars.map(c => c.make))].sort();
  makes.forEach(m => {
    const opt = document.createElement('option');
    opt.value = m;
    opt.textContent = m;
    filterMake.appendChild(opt);
  });

  // Populate car-interest on contact page
  const carSelect = document.getElementById('car-interest');
  if (carSelect) {
    cars.forEach(c => {
      const opt = document.createElement('option');
      opt.value = c.id;
      opt.textContent = `${c.year} ${c.make} ${c.model} — ${formatPrice(c.price)}`;
      carSelect.appendChild(opt);
    });
    // Pre-select from URL param
    const params = new URLSearchParams(window.location.search);
    if (params.get('car')) {
      carSelect.value = params.get('car');
    }
  }

  function getFilteredCars() {
    const search = searchInput.value.toLowerCase().trim();
    const make = filterMake.value;
    const condition = filterCondition.value;
    const fuel = filterFuel.value;
    const maxPrice = parseInt(filterPrice.value);

    return cars.filter(c => {
      if (search) {
        const q = search;
        if (!c.make.toLowerCase().includes(q) &&
            !c.model.toLowerCase().includes(q) &&
            !`${c.year} ${c.make} ${c.model}`.toLowerCase().includes(q)) {
          return false;
        }
      }
      if (make !== 'all' && c.make !== make) return false;
      if (condition !== 'all' && c.condition !== condition) return false;
      if (fuel !== 'all' && c.fuelType !== fuel) return false;
      if (c.price > maxPrice) return false;
      return true;
    });
  }

  function sortCars(list, sort) {
    const sorted = [...list];
    switch (sort) {
      case 'price-asc': sorted.sort((a, b) => a.price - b.price); break;
      case 'price-desc': sorted.sort((a, b) => b.price - a.price); break;
      case 'year-desc': sorted.sort((a, b) => b.year - a.year); break;
      case 'year-asc': sorted.sort((a, b) => a.year - b.year); break;
    }
    return sorted;
  }

  function updateDisplay() {
    let filtered = getFilteredCars();
    filtered = sortCars(filtered, sortSelect.value);
    renderCars(filtered, grid);
    resultCount.innerHTML = `Showing <strong>${filtered.length}</strong> vehicle${filtered.length !== 1 ? 's' : ''}`;
  }

  // Price range update
  filterPrice.addEventListener('input', function() {
    priceLabel.textContent = formatPrice(parseInt(this.value));
  });

  // Real-time search on typing
  searchInput.addEventListener('input', updateDisplay);

  // Apply filters
  applyBtn.addEventListener('click', updateDisplay);

  // Reset
  resetBtn.addEventListener('click', function() {
    searchInput.value = '';
    filterMake.value = 'all';
    filterCondition.value = 'all';
    filterFuel.value = 'all';
    filterPrice.value = 150000;
    priceLabel.textContent = '$150,000';
    sortSelect.value = 'default';
    updateDisplay();
  });

  // Sort
  sortSelect.addEventListener('change', updateDisplay);

  // Initial render
  updateDisplay();
});
