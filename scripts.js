const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  follower.style.left = followerX + 'px';
  follower.style.top  = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

// Scale cursor on interactive elements
document.querySelectorAll('a, button, input, select, .card, .hotel-card, .package').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform   = 'translate(-50%,-50%) scale(2.5)';
    follower.style.transform = 'translate(-50%,-50%) scale(1.5)';
    follower.style.opacity   = '0.3';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform   = 'translate(-50%,-50%) scale(1)';
    follower.style.transform = 'translate(-50%,-50%) scale(1)';
    follower.style.opacity   = '0.6';
  });
});


// PAGE LOADER
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('loaded');
    document.body.style.overflow = 'auto';
  }, 1800);
});

document.body.style.overflow = 'hidden'; // Lock during load


//  NAVBAR SCROLL 
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  updateParallax();
});


// ── PARALLAX HERO 
function updateParallax() {
  const bg = document.getElementById('parallaxBg');
  if (bg) {
    bg.style.transform = `translateY(${window.scrollY * 0.35}px)`;
  }
}


//  DARK MODE 
const toggle = document.getElementById('darkModeToggle');
const toggleIcon = toggle?.querySelector('.toggle-icon');

toggle?.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  toggleIcon.textContent = isDark ? '☀️' : '🌙';
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark');
  if (toggleIcon) toggleIcon.textContent = '☀️';
}


//  SCROLL REVEAL 
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal-section, .reveal-card, .card, .package').forEach(el => {
  revealObserver.observe(el);
});


//  HOTEL DATA 
const hotelData = {
  bali: [
    { name: "Sea Breeze Resort",  price: 5000,  rating: 4.5, img: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&q=80" },
    { name: "Palm Beach Hotel",   price: 6500,  rating: 4.7, img: "https://images.unsplash.com/photo-1544550581-5f7ceaf7f992?w=600&q=80" }
  ],
  paris: [
    { name: "Eiffel View Hotel",  price: 12000, rating: 4.8, img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=80" },
    { name: "Luxury Paris Inn",   price: 15000, rating: 4.9, img: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=600&q=80" }
  ],
  dubai: [
    { name: "Burj Stay",          price: 8000,  rating: 4.6, img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&q=80" },
    { name: "Desert Palm Resort", price: 9000,  rating: 4.7, img: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?w=600&q=80" }
  ],
  maldives: [
    { name: "Ocean Paradise",     price: 18000, rating: 4.9, img: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=600&q=80" },
    { name: "Coral Reef Villa",   price: 22000, rating: 5.0, img: "https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9?w=600&q=80" }
  ],
  switzerland: [
    { name: "Alpine Lodge",       price: 20000, rating: 4.7, img: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=600&q=80" },
    { name: "Snow Peak Resort",   price: 25000, rating: 4.8, img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80" }
  ],
  tokyo: [
    { name: "Sakura Hotel",       price: 10000, rating: 4.6, img: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&q=80" },
    { name: "Tokyo Central Inn",  price: 8500,  rating: 4.4, img: "https://images.unsplash.com/photo-1513407030348-c983a97b98d8?w=600&q=80" }
  ],
  newyork: [
    { name: "Manhattan Suites",   price: 14000, rating: 4.7, img: "https://images.unsplash.com/photo-1534430480872-3498386e7856?w=600&q=80" },
    { name: "Central Park Hotel", price: 16000, rating: 4.8, img: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=600&q=80" }
  ]
};

let selectedHotel = null;

//  LOAD HOTELS 
function loadHotels() {
  const dest = document.getElementById('destinationSelect').value;
  const container = document.getElementById('hotelContainer');
  const hotelSelectEl = document.getElementById('hotelSelect');

  selectedHotel = null;
  container.innerHTML = '';
  hotelSelectEl.innerHTML = '<option>Select Hotel</option>';

  if (!dest || !hotelData[dest]) {
    container.innerHTML = `
      <div class="hotel-empty">
        <span>🗺️</span>
        <p>Select a destination above to see hotels</p>
      </div>`;
    return;
  }

  hotelData[dest].forEach((hotel, i) => {
    // Populate dropdown too
    const opt = document.createElement('option');
    opt.textContent = hotel.name;
    hotelSelectEl.add(opt);

    // Build card
    const stars = renderStars(hotel.rating);
    const card = document.createElement('div');
    card.classList.add('hotel-card');
    card.style.animationDelay = `${i * 0.1}s`;

    card.innerHTML = `
      <img src="${hotel.img}" alt="${hotel.name}" loading="lazy">
      <div class="hotel-info">
        <h3>${hotel.name}</h3>
        <p>${stars} ${hotel.rating}</p>
        <p class="price">₹${hotel.price.toLocaleString('en-IN')}/night</p>
        <span class="hotel-select-badge">✓ Selected</span>
      </div>
    `;

    card.addEventListener('click', () => {
      document.querySelectorAll('.hotel-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      selectedHotel = hotel;
      hotelSelectEl.value = hotel.name;
      showToast(`${hotel.name} selected`);
    });

    container.appendChild(card);
  });

  // Smooth scroll to hotel section
  setTimeout(() => {
    document.getElementById('hotels').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 100);
}

function renderStars(rating) {
  const full  = Math.floor(rating);
  const half  = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}


//  SEARCH DESTINATIONS 
function searchDestination() {
  const input = document.getElementById('searchInput').value.toLowerCase().trim();
  const cards = document.querySelectorAll('#destinationList .card');
  let found = 0;

  cards.forEach(card => {
    const text = card.innerText.toLowerCase();
    const match = text.includes(input);
    card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
    if (match) {
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
      card.style.display = '';
      found++;
    } else {
      card.style.opacity = '0.2';
      card.style.transform = 'scale(0.95)';
    }
  });

  if (input === '') {
    cards.forEach(card => {
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    });
  }

  if (found === 0 && input) {
    showToast(`No destinations found for "${input}"`);
  }
}

document.getElementById('searchInput')?.addEventListener('keydown', e => {
  if (e.key === 'Enter') searchDestination();
});

const roomsDropdown = document.getElementById("roomsDropdown");
const roomsSelected = roomsDropdown.querySelector(".select-selected");
const roomsOptions = roomsDropdown.querySelector(".select-options");

// Toggle dropdown
roomsSelected.onclick = () => {
  roomsOptions.style.display =
    roomsOptions.style.display === "block" ? "none" : "block";
};

// Select option
roomsOptions.querySelectorAll("div").forEach(option => {
  option.onclick = () => {
    const value = option.getAttribute("data-value");

    // Update hidden select
    document.getElementById("rooms").value = value;

    // Update UI
    roomsSelected.innerText = option.innerText;

    // Close dropdown
    roomsOptions.style.display = "none";
  };
});

// Close when clicking outside
document.addEventListener("click", e => {
  if (!roomsDropdown.contains(e.target)) {
    roomsOptions.style.display = "none";
  }
});


//  CALCULATE PRICE 
function calculatePrice() {
  const checkin  = new Date(document.getElementById('checkin').value);
  const checkout = new Date(document.getElementById('checkout').value);
  const rooms    = parseInt(document.getElementById('rooms').value);

  if (!selectedHotel) {
    showToast('Please select a hotel first 🏨');
    document.getElementById('hotels').scrollIntoView({ behavior: 'smooth' });
    return;
  }

  if (!document.getElementById('checkin').value || !document.getElementById('checkout').value) {
    showToast('Please select check-in and check-out dates');
    return;
  }

  const days = Math.round((checkout - checkin) / (1000 * 60 * 60 * 24));

  if (days <= 0) {
    showToast('Check-out must be after check-in');
    return;
  }

  const total = days * selectedHotel.price * rooms;

  document.getElementById('resultHotel').textContent  = selectedHotel.name;
  document.getElementById('resultDays').textContent   = `📅 ${days} night${days > 1 ? 's' : ''}`;
  document.getElementById('resultRooms').textContent  = `🛏️ ${rooms} room${rooms > 1 ? 's' : ''}`;
  document.getElementById('resultTotal').textContent  = `₹${total.toLocaleString('en-IN')}`;

  const result = document.getElementById('result');
  result.classList.remove('hidden');
  result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function closeResult() {
  document.getElementById('result').classList.add('hidden');
}

function openBookingFromResult() {
  if (selectedHotel) {
    bookNow(selectedHotel.name, `₹${(selectedHotel.price).toLocaleString('en-IN')}/night`);
  }
}


//  MODAL 
function bookNow(name, price = '') {
  document.getElementById('packageName').textContent  = name;
  document.getElementById('packagePrice').textContent = price;
  const modal = document.getElementById('bookingModal');
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(event) {
  // Close on backdrop click or button click
  if (!event || event.target === document.getElementById('bookingModal') || event.type === 'click') {
    const modal = document.getElementById('bookingModal');
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }
}

function confirmBooking() {
  const name  = document.getElementById('bookingName').value.trim();
  const email = document.getElementById('bookingEmail').value.trim();

  if (!name || !email) {
    showToast('Please fill in your name and email');
    return;
  }

  if (!email.includes('@')) {
    showToast('Please enter a valid email address');
    return;
  }

  closeModal();
  setTimeout(() => {
    showToast(`🎉 Booking confirmed for ${name}! Check your email.`);
  }, 300);

  // Reset form
  document.getElementById('bookingName').value  = '';
  document.getElementById('bookingEmail').value = '';
  document.getElementById('bookingPhone').value = '';
}


//  TOAST NOTIFICATION 
let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toast');
  document.getElementById('toastMessage').textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3500);
}


//  CLOSE MODAL ON ESC 
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

const dropdown = document.getElementById("destinationDropdown");
const selected = dropdown.querySelector(".select-selected");
const options = dropdown.querySelector(".select-options");

selected.onclick = () => {
  options.style.display = options.style.display === "block" ? "none" : "block";
};

options.querySelectorAll("div").forEach(option => {
  option.onclick = () => {
  const value = option.getAttribute("data-value");

  // Update hidden select
  const select = document.getElementById("destinationSelect");
  select.value = value;

  //  Manually trigger change event
  select.dispatchEvent(new Event("change"));

  // Update UI text
  selected.innerText = option.innerText;

  // Close dropdown
  options.style.display = "none";
};
});

// Close when clicking outside
document.addEventListener("click", e => {
  if (!dropdown.contains(e.target)) {
    options.style.display = "none";
  }
});

//  SET MIN DATE 
document.addEventListener('DOMContentLoaded', () => {
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('checkin').min  = today;
  document.getElementById('checkout').min = today;

  // Update checkout min when checkin changes
  document.getElementById('checkin').addEventListener('change', e => {
    document.getElementById('checkout').min = e.target.value;
  });
});
