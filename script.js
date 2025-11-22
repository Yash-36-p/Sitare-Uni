// -----------------------------
// DATA: CLUBS, EVENTS, GALLERY
// -----------------------------

const clubsData = [
  {
    icon: '💻',
    name: 'Code Club',
    description: 'Master programming languages, algorithms, and competitive coding. Perfect for those who love to solve problems.',
    members: '120+ members',
    category: 'Programming'
  },
  {
    icon: '🌐',
    name: 'Web Development',
    description: 'Learn modern web technologies including HTML, CSS, JavaScript, React, and full-stack development.',
    members: '95+ members',
    category: 'Development'
  },
  {
    icon: '🤖',
    name: 'AI & ML Club',
    description: 'Explore artificial intelligence, machine learning, and data science with hands-on projects.',
    members: '85+ members',
    category: 'AI/ML'
  },
  {
    icon: '📱',
    name: 'Mobile Dev',
    description: 'Build native and cross-platform mobile applications for iOS and Android platforms.',
    members: '70+ members',
    category: 'Development'
  },
  {
    icon: '🔒',
    name: 'CyberSec Club',
    description: 'Dive into cybersecurity, ethical hacking, and learn to protect digital infrastructure.',
    members: '60+ members',
    category: 'Security'
  },
  {
    icon: '☁️',
    name: 'Cloud Computing',
    description: 'Master cloud platforms like AWS, Azure, and GCP. Learn DevOps and cloud architecture.',
    members: '55+ members',
    category: 'Cloud'
  },
  {
    icon: '🎮',
    name: 'Game Dev',
    description: 'Create immersive games using Unity, Unreal Engine, and cutting-edge game development tools.',
    members: '50+ members',
    category: 'Development'
  },
  {
    icon: '🎨',
    name: 'UI/UX Design',
    description: 'Design beautiful and intuitive user interfaces with modern design principles and tools.',
    members: '45+ members',
    category: 'Design'
  }
];

const eventsData = [
  {
    day: '15',
    month: 'DEC',
    title: 'Tech Talk: Future of AI',
    time: '2:00 PM',
    location: 'Main Auditorium',
    speaker: 'Dr. Sarah Johnson',
    description: 'Join us for an insightful discussion on the future of artificial intelligence and its impact on society with industry expert Dr. Sarah Johnson.',
    status: 'Registration Open',
    statusClass: 'status-registration'
  },
  {
    day: '22',
    month: 'DEC',
    title: 'Hackathon 2025',
    time: '9:00 AM',
    location: 'Innovation Lab',
    speaker: '24-hour event',
    description: 'Compete in our annual 24-hour hackathon! Form teams, build innovative solutions, and win exciting prizes.',
    status: 'Registration Open',
    statusClass: 'status-registration'
  },
  {
    day: '08',
    month: 'JAN',
    title: 'Web Dev Workshop',
    time: '3:00 PM',
    location: 'Computer Lab 2',
    speaker: 'Prof. Michael Chen',
    description: 'Hands-on workshop covering modern web development practices including React, Node.js, and deployment strategies.',
    status: 'Upcoming',
    statusClass: 'status-upcoming'
  },
  {
    day: '20',
    month: 'JAN',
    title: 'Career Fair 2025',
    time: '10:00 AM',
    location: 'University Grounds',
    speaker: 'Multiple Companies',
    description: 'Meet recruiters from top tech companies, explore internship opportunities, and kickstart your career journey.',
    status: 'Upcoming',
    statusClass: 'status-upcoming'
  }
];

const galleryData = [
  { title: 'Annual Tech Fest 2024', icon: '🎉' },
  { title: 'Hackathon Finals', icon: '💡' },
  { title: 'AI Workshop Session', icon: '🤖' },
  { title: 'Code Competition', icon: '⚡' },
  { title: 'Team Building Event', icon: '🤝' },
  { title: 'Guest Lecture Series', icon: '🎓' }
];


// -----------------------------
// RENDER FUNCTIONS
// -----------------------------

function renderClubs() {
  const clubsGrid = document.getElementById('clubsGrid');
  clubsGrid.innerHTML = clubsData
    .map(
      club => `
      <div class="club-card">
        <div class="club-icon">${club.icon}</div>
        <h3>${club.name}</h3>
        <p>${club.description}</p>
        <div class="club-meta">
          <span>${club.members}</span>
          <span>${club.category}</span>
        </div>
      </div>
    `
    )
    .join('');
}

function renderEvents() {
  const eventsGrid = document.getElementById('eventsGrid');
  eventsGrid.innerHTML = eventsData
    .map(
      event => `
      <div class="event-card">
        <div class="event-date">
          <div class="event-day">${event.day}</div>
          <div class="event-month">${event.month}</div>
        </div>
        <div class="event-details">
          <h3>${event.title}</h3>
          <div class="event-meta">
            <span>🕒 ${event.time}</span>
            <span>📍 ${event.location}</span>
            <span>👤 ${event.speaker}</span>
          </div>
          <p class="event-description">${event.description}</p>
          <span class="event-status ${event.statusClass}">${event.status}</span>
        </div>
      </div>
    `
    )
    .join('');
}

function renderGallery() {
  const galleryGrid = document.getElementById('galleryGrid');
  galleryGrid.innerHTML = galleryData
    .map(
      item => `
      <div class="gallery-item">
        <div class="gallery-placeholder">${item.icon}</div>
        <div class="gallery-overlay">
          <h4>${item.title}</h4>
        </div>
      </div>
    `
    )
    .join('');
}


// -----------------------------
// NAVIGATION + INTERSECTION OBSERVER
// -----------------------------

function setupNavigation() {
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });

  window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${id}`) link.classList.add('active');
          });
        }
      });
    },
    { threshold: 0.5 }
  );

  document.querySelectorAll('section[id]').forEach(sec => observer.observe(sec));
}


// -----------------------------
// CONTACT FORM LOGIC
// -----------------------------

function setupContactForm() {
  const contactForm = document.getElementById('contactForm');

  contactForm.addEventListener('submit', event => {
    event.preventDefault();
    alert('Thank you! Your message has been sent.');
    contactForm.reset();
  });
}


// -----------------------------
// INITIALIZE EVERYTHING
// -----------------------------

document.addEventListener('DOMContentLoaded', () => {
  renderClubs();
  renderEvents();
  renderGallery();
  setupNavigation();
  setupContactForm();
});
