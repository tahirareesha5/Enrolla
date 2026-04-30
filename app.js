/* =====================================================
   Enrolla – Application Logic
   ===================================================== */

'use strict';

// ──────────────────────────────────────────────────────
// Data
// ──────────────────────────────────────────────────────

const COURSES = [
  {
    id: 1,
    title: 'Introduction to Python',
    category: 'Programming',
    description: 'Learn the fundamentals of Python programming, from variables and loops to functions and modules.',
    duration: '8 weeks',
    seats: 30,
    price: 0,
    level: 'Beginner',
    color: '#4f46e5',
  },
  {
    id: 2,
    title: 'Web Development Bootcamp',
    category: 'Programming',
    description: 'Build real-world web applications using HTML, CSS, JavaScript, and modern frameworks.',
    duration: '12 weeks',
    seats: 20,
    price: 299,
    level: 'Intermediate',
    color: '#7c3aed',
  },
  {
    id: 3,
    title: 'UI/UX Design Essentials',
    category: 'Design',
    description: 'Master the principles of user-centred design, wireframing, prototyping, and usability testing.',
    duration: '6 weeks',
    seats: 25,
    price: 199,
    level: 'Beginner',
    color: '#db2777',
  },
  {
    id: 4,
    title: 'Data Science with R',
    category: 'Science',
    description: 'Explore statistical analysis, data visualisation, and machine learning using the R language.',
    duration: '10 weeks',
    seats: 15,
    price: 349,
    level: 'Advanced',
    color: '#0891b2',
  },
  {
    id: 5,
    title: 'Digital Marketing Strategy',
    category: 'Business',
    description: 'Develop effective digital marketing campaigns covering SEO, social media, email, and analytics.',
    duration: '5 weeks',
    seats: 40,
    price: 149,
    level: 'Beginner',
    color: '#059669',
  },
  {
    id: 6,
    title: 'Figma for Designers',
    category: 'Design',
    description: 'Get hands-on with Figma to design stunning interfaces, create components, and collaborate in teams.',
    duration: '4 weeks',
    seats: 35,
    price: 99,
    level: 'Beginner',
    color: '#f59e0b',
  },
  {
    id: 7,
    title: 'Entrepreneurship 101',
    category: 'Business',
    description: 'Turn your ideas into a business with guidance on validation, funding, and go-to-market strategy.',
    duration: '8 weeks',
    seats: 50,
    price: 0,
    level: 'Beginner',
    color: '#10b981',
  },
  {
    id: 8,
    title: 'Machine Learning Fundamentals',
    category: 'Science',
    description: 'Understand supervised, unsupervised, and reinforcement learning with practical Python exercises.',
    duration: '14 weeks',
    seats: 12,
    price: 499,
    level: 'Advanced',
    color: '#6366f1',
  },
];

// In-memory enrollments store (persists in sessionStorage for demo purposes)
let enrollments = [];

try {
  const stored = sessionStorage.getItem('enrolla_enrollments');
  if (stored) enrollments = JSON.parse(stored);
} catch (_) { /* ignore */ }

function saveEnrollments() {
  try { sessionStorage.setItem('enrolla_enrollments', JSON.stringify(enrollments)); } catch (_) { /* ignore */ }
}

// ──────────────────────────────────────────────────────
// Navigation
// ──────────────────────────────────────────────────────

function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.dataset.page === name);
  });
  const target = document.getElementById('page-' + name);
  if (target) target.classList.add('active');

  if (name === 'dashboard') renderDashboard();
  window.scrollTo(0, 0);
}

// ──────────────────────────────────────────────────────
// Courses
// ──────────────────────────────────────────────────────

function renderCourses(list) {
  const grid = document.getElementById('courses-grid');
  grid.innerHTML = '';

  if (!list.length) {
    grid.innerHTML = '<p class="empty-state">No courses match your search.</p>';
    return;
  }

  list.forEach(course => {
    const priceLabel = course.price === 0
      ? '<span class="course-price free">Free</span>'
      : `<span class="course-price">$${course.price}</span>`;

    const card = document.createElement('div');
    card.className = 'course-card';
    card.innerHTML = `
      <div class="course-card__banner" style="background:${course.color}"></div>
      <div class="course-card__body">
        <div class="course-card__category">${course.category}</div>
        <h3 class="course-card__title">${course.title}</h3>
        <p class="course-card__desc">${course.description}</p>
        <div class="course-card__meta">
          <span>🕐 ${course.duration}</span>
          <span>📶 ${course.level}</span>
          <span>💺 ${course.seats} seats</span>
        </div>
      </div>
      <div class="course-card__footer">
        ${priceLabel}
        <button class="btn btn--primary btn--sm" onclick="quickEnroll(${course.id})">Enroll →</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

function filterCourses() {
  const query = document.getElementById('course-search').value.toLowerCase();
  const category = document.getElementById('category-filter').value;

  const filtered = COURSES.filter(c => {
    const matchesText = c.title.toLowerCase().includes(query) || c.description.toLowerCase().includes(query);
    const matchesCat = !category || c.category === category;
    return matchesText && matchesCat;
  });

  renderCourses(filtered);
}

function quickEnroll(courseId) {
  const course = COURSES.find(c => c.id === courseId);
  if (!course) return;
  const sel = document.getElementById('course-select');
  sel.value = String(courseId);
  showPage('enroll');
}

// ──────────────────────────────────────────────────────
// Enrollment Form
// ──────────────────────────────────────────────────────

function populateCourseSelect() {
  const sel = document.getElementById('course-select');
  COURSES.forEach(c => {
    const opt = document.createElement('option');
    opt.value = c.id;
    opt.textContent = `${c.title} (${c.category})`;
    sel.appendChild(opt);
  });
}

function validate() {
  let valid = true;

  const fields = [
    { id: 'firstName', errorId: 'firstNameError', label: 'First name', minLen: 2 },
    { id: 'lastName',  errorId: 'lastNameError',  label: 'Last name',  minLen: 2 },
    { id: 'email',     errorId: 'emailError',     label: 'Email' },
    { id: 'course-select', errorId: 'courseError', label: 'Course' },
  ];

  fields.forEach(({ id, errorId, label, minLen }) => {
    const el = document.getElementById(id);
    const err = document.getElementById(errorId);
    const val = el.value.trim();

    el.classList.remove('invalid');
    err.textContent = '';

    if (!val) {
      el.classList.add('invalid');
      err.textContent = `${label} is required.`;
      valid = false;
    } else if (minLen && val.length < minLen) {
      el.classList.add('invalid');
      err.textContent = `${label} must be at least ${minLen} characters.`;
      valid = false;
    } else if (id === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      el.classList.add('invalid');
      err.textContent = 'Please enter a valid email address.';
      valid = false;
    }
  });

  return valid;
}

function handleEnrollmentSubmit(e) {
  e.preventDefault();
  if (!validate()) return;

  const courseId = parseInt(document.getElementById('course-select').value, 10);
  const course = COURSES.find(c => c.id === courseId);

  const enrollment = {
    id: Date.now(),
    firstName: document.getElementById('firstName').value.trim(),
    lastName:  document.getElementById('lastName').value.trim(),
    email:     document.getElementById('email').value.trim(),
    phone:     document.getElementById('phone').value.trim(),
    courseId,
    courseName: course ? course.title : '',
    startDate: document.getElementById('start-date').value || '—',
    notes:     document.getElementById('notes').value.trim(),
    enrolledAt: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
  };

  enrollments.unshift(enrollment);
  saveEnrollments();

  document.getElementById('enrollment-form').classList.add('hidden');
  document.getElementById('enrollment-form').reset();
  const banner = document.getElementById('enroll-success');
  banner.classList.remove('hidden');
  document.getElementById('success-message').textContent =
    `${enrollment.firstName} has been enrolled in "${enrollment.courseName}". Check the Dashboard to view all enrollments.`;

  showToast('Enrollment submitted successfully! 🎉');
}

function enrollAnother() {
  document.getElementById('enroll-success').classList.add('hidden');
  const form = document.getElementById('enrollment-form');
  form.classList.remove('hidden');
  form.reset();
  document.querySelectorAll('.error-msg').forEach(el => { el.textContent = ''; });
  document.querySelectorAll('.invalid').forEach(el => el.classList.remove('invalid'));
}

// ──────────────────────────────────────────────────────
// Dashboard
// ──────────────────────────────────────────────────────

function renderDashboard() {
  const tbody = document.getElementById('enrollments-body');
  const noEnrollments = document.getElementById('no-enrollments');
  const table = document.getElementById('enrollments-table');
  const countBadge = document.getElementById('enrollment-count');
  const clearBtn = document.getElementById('clear-btn');

  tbody.innerHTML = '';
  countBadge.textContent = `${enrollments.length} enrollment${enrollments.length !== 1 ? 's' : ''}`;

  if (!enrollments.length) {
    table.style.display = 'none';
    noEnrollments.style.display = 'block';
    clearBtn.style.display = 'none';
    return;
  }

  table.style.display = '';
  noEnrollments.style.display = 'none';
  clearBtn.style.display = 'inline-flex';

  enrollments.forEach((en, idx) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${idx + 1}</td>
      <td>${escapeHtml(en.firstName)} ${escapeHtml(en.lastName)}</td>
      <td>${escapeHtml(en.email)}</td>
      <td>${escapeHtml(en.courseName)}</td>
      <td>${escapeHtml(en.enrolledAt)}</td>
      <td>
        <button class="delete-btn" title="Remove enrollment" onclick="removeEnrollment(${en.id})">🗑</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function removeEnrollment(id) {
  enrollments = enrollments.filter(e => e.id !== id);
  saveEnrollments();
  renderDashboard();
  showToast('Enrollment removed.');
}

function clearAllEnrollments() {
  if (!confirm('Are you sure you want to remove all enrollments?')) return;
  enrollments = [];
  saveEnrollments();
  renderDashboard();
  showToast('All enrollments cleared.');
}

// ──────────────────────────────────────────────────────
// Toast
// ──────────────────────────────────────────────────────

let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add('hidden'), 3500);
}

// ──────────────────────────────────────────────────────
// Utilities
// ──────────────────────────────────────────────────────

function escapeHtml(str) {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
  return String(str).replace(/[&<>"']/g, m => map[m]);
}

// ──────────────────────────────────────────────────────
// Init
// ──────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  renderCourses(COURSES);
  populateCourseSelect();
  document.getElementById('enrollment-form').addEventListener('submit', handleEnrollmentSubmit);
  showPage('home');
});
