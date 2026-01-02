// ====================
// Event Data
// ====================
// Add your events here. Each event needs a unique ID and slug for the URL.
const events = [
    {
        id: 1,
        slug: 'reading-group-scalable-oversight',
        title: 'AI Safety Reading Group: Scalable Oversight',
        date: new Date(2026, 0, 16), // January 16, 2025
        time: '6:00 PM - 8:00 PM',
        location: 'University of Bristol, Room 3.01',
        tags: ['Alignment', 'Interpretability'],
        description: 'Discussion of scalable oversight techniques for AI alignment.'
    },
    {
        id: 2,
        slug: 'community-social-january',
        title: 'Monthly Community Social',
        date: new Date(2026, 0, 25), // January 25, 2025
        time: '7:00 PM - 9:00 PM',
        location: 'The Grain Barge, Bristol',
        tags: ['Social', 'Community'],
        description: 'Informal meetup for the Bristol AI safety community.'
    },
    {
        id: 3,
        slug: 'reading-group-mechanistic-interpretability',
        title: 'AI Safety Reading Group: Mechanistic Interpretability',
        date: new Date(2026, 0, 23), // January 23, 2025
        time: '6:00 PM - 8:00 PM',
        location: 'University of Bristol, Room 3.01',
        tags: ['Interpretability', 'Technical'],
        description: 'Deep dive into mechanistic interpretability research.'
    },
    {
        id: 4,
        slug: 'aisf-info-session',
        title: 'AI Safety Fundamentals: Info Session',
        date: new Date(2026, 1, 1), // February 1, 2025
        time: '5:00 PM - 6:00 PM',
        location: 'Online (Zoom)',
        tags: ['Course', 'Beginner'],
        description: 'Learn about our upcoming 8-week AI Safety Fundamentals course.'
    },
    {
        id: 5,
        slug: 'reading-group-governance',
        title: 'AI Safety Reading Group: AI Governance',
        date: new Date(2026, 1, 6), // February 6, 2025
        time: '6:00 PM - 8:00 PM',
        location: 'University of Bristol, Room 3.01',
        tags: ['Governance', 'Policy'],
        description: 'Discussion of AI governance frameworks and policy approaches.'
    }
];

// ====================
// Calendar Functionality
// ====================
let currentDate = new Date();
let currentMonth = currentDate.getMonth();
let currentYear = currentDate.getFullYear();

const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
];

function renderCalendar() {
    const calendarDays = document.getElementById('calendar-days');
    const monthYearDisplay = document.getElementById('calendar-month-year');

    if (!calendarDays || !monthYearDisplay) return;

    // Update month/year display
    monthYearDisplay.textContent = `${monthNames[currentMonth]} ${currentYear}`;

    // Clear existing days
    calendarDays.innerHTML = '';

    // Get first day of month and total days
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const daysInPrevMonth = new Date(currentYear, currentMonth, 0).getDate();

    // Get today for highlighting
    const today = new Date();

    // Add days from previous month
    for (let i = firstDay - 1; i >= 0; i--) {
        const dayEl = createDayElement(daysInPrevMonth - i, true);
        calendarDays.appendChild(dayEl);
    }

    // Add days of current month
    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(currentYear, currentMonth, day);
        const isToday = date.toDateString() === today.toDateString();
        const dayEvents = getEventsForDate(date);

        const dayEl = createDayElement(day, false, isToday, dayEvents);
        calendarDays.appendChild(dayEl);
    }

    // Add days from next month to fill the grid
    const totalCells = calendarDays.children.length;
    const remainingCells = 42 - totalCells; // 6 rows x 7 days

    for (let i = 1; i <= remainingCells; i++) {
        const dayEl = createDayElement(i, true);
        calendarDays.appendChild(dayEl);
    }
}

function createDayElement(day, isOtherMonth, isToday = false, dayEvents = []) {
    const dayEl = document.createElement('div');
    dayEl.className = 'calendar-day';

    if (isOtherMonth) {
        dayEl.classList.add('other-month');
    }

    if (isToday) {
        dayEl.classList.add('today');
    }

    if (dayEvents.length > 0) {
        dayEl.classList.add('has-event');
        dayEl.addEventListener('click', () => {
            // Navigate to the first event on this day
            window.location.href = `events/${dayEvents[0].slug}.html`;
        });
    }

    dayEl.innerHTML = `
        <span class="day-number">${day}</span>
        ${dayEvents.length > 0 ? `
            <span class="event-indicator">${dayEvents[0].title.substring(0, 15)}...</span>
            <div class="event-dot"></div>
        ` : ''}
    `;

    return dayEl;
}

function getEventsForDate(date) {
    return events.filter(event => {
        return event.date.toDateString() === date.toDateString();
    });
}

function navigateMonth(direction) {
    currentMonth += direction;

    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    } else if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }

    renderCalendar();
}

// ====================
// Upcoming Events List
// ====================
function renderUpcomingEvents() {
    const eventsContainer = document.getElementById('upcoming-events-list');
    if (!eventsContainer) return;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Filter and sort upcoming events
    const upcomingEvents = events
        .filter(event => event.date >= today)
        .sort((a, b) => a.date - b.date)
        .slice(0, 5); // Show max 5 upcoming events

    if (upcomingEvents.length === 0) {
        eventsContainer.innerHTML = '<p>No upcoming events scheduled. Check back soon!</p>';
        return;
    }

    eventsContainer.innerHTML = upcomingEvents.map(event => `
        <a href="events/${event.slug}.html" class="event-card">
            <div class="event-date">
                <span class="date-day">${event.date.getDate()}</span>
                <span class="date-month">${monthNames[event.date.getMonth()].substring(0, 3)}</span>
            </div>
            <div class="event-info">
                <h4>${event.title}</h4>
                <p>${event.description}</p>
                <div class="event-tags-small">
                    ${event.tags.map(tag => `<span class="tag-small">${tag}</span>`).join('')}
                </div>
            </div>
            <span class="btn btn-secondary">View</span>
        </a>
    `).join('');
}

// ====================
// Mobile Menu
// ====================
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
}

// ====================
// Smooth Scroll
// ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            const navHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ====================
// Navbar Shadow on Scroll
// ====================
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 50) {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }
});

// ====================
// Scroll Animations
// ====================
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Add fade-in class to elements and observe them
document.querySelectorAll('.section').forEach(section => {
    section.querySelectorAll('.about-list li, .focus-card, .event-card, .resource-link, .involvement-card').forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
});

// ====================
// Newsletter Form
// ====================
function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const email = form.querySelector('input[type="email"]').value;
    const button = form.querySelector('button');
    const originalText = button.textContent;

    // Show success message
    button.textContent = 'Subscribed!';
    button.style.backgroundColor = '#10b981';
    form.querySelector('input').value = '';

    setTimeout(() => {
        button.textContent = originalText;
        button.style.backgroundColor = '';
    }, 3000);

    console.log('Newsletter subscription:', email);
}

// ====================
// Active Nav Link
// ====================
const sections = document.querySelectorAll('section[id], header[id]');

window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    const navHeight = document.querySelector('.navbar').offsetHeight;

    sections.forEach(section => {
        const sectionTop = section.offsetTop - navHeight - 100;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-links a').forEach(link => {
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.style.color = '#b12631';
                } else {
                    link.style.color = '';
                }
            });
        }
    });
});

// ====================
// Initialize
// ====================
document.addEventListener('DOMContentLoaded', () => {
    // Set up calendar navigation
    const prevBtn = document.getElementById('prev-month');
    const nextBtn = document.getElementById('next-month');

    if (prevBtn) {
        prevBtn.addEventListener('click', () => navigateMonth(-1));
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => navigateMonth(1));
    }

    // Render calendar and events
    renderCalendar();
    renderUpcomingEvents();
});
