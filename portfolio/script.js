// ===== SMOOTH SCROLLING =====
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            const headerOffset = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            closeMobileMenu();
        }
    });
});

// ===== SCROLL TO SECTION FUNCTION =====
function scrollToSection(sectionId) {
    const targetElement = document.querySelector(sectionId);
    if (targetElement) {
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
}

// ===== ACTIVE NAV LINK HIGHLIGHT =====
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('nav ul li a');

function updateActiveLink() {
    let current = '';
    const scrollPosition = window.scrollY + 120;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveLink);

// ===== CONTACT FORM HANDLING =====
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const name = this.querySelector('input[placeholder="Your Name"]')?.value || '';
        const email = this.querySelector('input[placeholder="Your Email"]')?.value || '';
        const subject = this.querySelector('input[placeholder="Subject"]')?.value || '';
        const message = this.querySelector('textarea[placeholder="Your Message"]')?.value || '';
        
        // Simple validation
        if (!name || !email || !message) {
            showNotification('Please fill in all required fields.', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Please enter a valid email address.', 'error');
            return;
        }
        
        // Show success message
        showNotification('Thank you for your message! I will get back to you soon.', 'success');
        
        // Reset form
        this.reset();
        
        // Optional: Send data to server (uncomment when backend is ready)
        /*
        const formData = new FormData();
        formData.append('name', name);
        formData.append('email', email);
        formData.append('subject', subject);
        formData.append('message', message);
        
        fetch('/api/contact', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                showNotification('Message sent successfully!', 'success');
                this.reset();
            } else {
                showNotification('Failed to send message. Please try again.', 'error');
            }
        })
        .catch(error => {
            showNotification('An error occurred. Please try again.', 'error');
        });
        */
    });
}

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = 'info') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? '#2ecc71' : type === 'error' ? '#e74c3c' : '#3498db'};
        color: white;
        border-radius: 10px;
        box-shadow: 0 8px 30px rgba(0, 0, 0, 0.3);
        z-index: 1000;
        max-width: 400px;
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        animation: slideInNotification 0.5s ease;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
    `;
    
    // Add close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 0 0.5rem;
        transition: 0.3s;
    `;
    closeBtn.addEventListener('mouseenter', () => {
        closeBtn.style.transform = 'scale(1.2)';
    });
    closeBtn.addEventListener('mouseleave', () => {
        closeBtn.style.transform = 'scale(1)';
    });
    closeBtn.addEventListener('click', () => {
        notification.remove();
    });
    
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInNotification {
            0% {
                transform: translateX(100%);
                opacity: 0;
            }
            100% {
                transform: translateX(0);
                opacity: 1;
            }
        }
        .notification {
            animation: slideInNotification 0.5s ease;
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutNotification 0.5s ease forwards';
            setTimeout(() => notification.remove(), 500);
        }
    }, 5000);
}

// ===== SCROLL ANIMATIONS (Intersection Observer) =====
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.skill, .project-card, .certificate-card, .info-card, .link-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    elements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(element);
    });
};

// ===== TYPING EFFECT FOR HOME PAGE =====
function typingEffect() {
    const textElement = document.querySelector('.home-text p');
    if (!textElement) return;
    
    const originalText = textElement.textContent;
    const words = originalText.split(' ');
    let currentWordIndex = 0;
    let isDeleting = false;
    let displayText = '';
    
    // Store original text for reset
    const fullText = originalText;
    
    // Only apply if text is short (for demo purposes)
    if (fullText.length < 30) {
        setInterval(() => {
            // Simple pulse effect instead of typing
            textElement.style.opacity = '0.7';
            setTimeout(() => {
                textElement.style.opacity = '1';
            }, 300);
        }, 2000);
    }
}

// ===== SMOOTH SCROLL INDICATOR =====
function createScrollIndicator() {
    const indicator = document.createElement('div');
    indicator.className = 'scroll-indicator';
    indicator.innerHTML = '↓';
    indicator.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: var(--primary);
        color: white;
        border-radius: 50%;
        display: none;
        align-items: center;
        justify-content: center;
        font-size: 1.5rem;
        cursor: pointer;
        box-shadow: 0 4px 15px rgba(108, 143, 199, 0.3);
        transition: all 0.3s ease;
        z-index: 99;
        border: none;
    `;
    
    indicator.addEventListener('mouseenter', () => {
        indicator.style.transform = 'scale(1.1)';
        indicator.style.boxShadow = '0 6px 25px rgba(108, 143, 199, 0.5)';
    });
    
    indicator.addEventListener('mouseleave', () => {
        indicator.style.transform = 'scale(1)';
        indicator.style.boxShadow = '0 4px 15px rgba(108, 143, 199, 0.3)';
    });
    
    indicator.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    document.body.appendChild(indicator);
    
    // Show/hide based on scroll position
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            indicator.style.display = 'flex';
            indicator.style.opacity = '1';
        } else {
            indicator.style.opacity = '0';
            setTimeout(() => {
                if (window.scrollY <= 300) {
                    indicator.style.display = 'none';
                }
            }, 300);
        }
    });
}

// ===== PARALLAX EFFECT FOR HOME SECTION =====
function parallaxEffect() {
    const homeSection = document.querySelector('.home');
    if (!homeSection) return;
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const homeImg = document.querySelector('.home-img img');
        const homeText = document.querySelector('.home-text');
        
        if (homeImg && scrolled < 600) {
            homeImg.style.transform = `translateY(${scrolled * 0.05}px)`;
        }
        
        if (homeText && scrolled < 600) {
            homeText.style.transform = `translateY(${scrolled * 0.03}px)`;
            homeText.style.opacity = 1 - (scrolled / 800);
        }
    });
}

// ===== MOBILE MENU TOGGLE =====
function createMobileMenu() {
    // Check if we're on mobile
    const isMobile = window.innerWidth <= 768;
    if (!isMobile) return;
    
    const nav = document.querySelector('nav');
    const ul = document.querySelector('nav ul');
    
    // Create hamburger menu button
    const hamburger = document.createElement('button');
    hamburger.className = 'hamburger-menu';
    hamburger.innerHTML = '☰';
    hamburger.style.cssText = `
        background: none;
        border: 2px solid var(--border-color);
        color: var(--text-primary);
        font-size: 1.5rem;
        padding: 0.3rem 0.8rem;
        border-radius: 8px;
        cursor: pointer;
        transition: 0.3s;
        display: none;
    `;
    
    hamburger.addEventListener('mouseenter', () => {
        hamburger.style.borderColor = 'var(--primary)';
    });
    
    hamburger.addEventListener('mouseleave', () => {
        hamburger.style.borderColor = 'var(--border-color)';
    });
    
    // Insert hamburger before the ul
    if (nav && ul) {
        nav.insertBefore(hamburger, ul);
    }
    
    // Toggle menu
    let isMenuOpen = false;
    hamburger.addEventListener('click', () => {
        isMenuOpen = !isMenuOpen;
        if (ul) {
            ul.style.display = isMenuOpen ? 'flex' : 'none';
            ul.style.flexDirection = 'column';
            ul.style.width = '100%';
            ul.style.padding = '1rem 0';
            ul.style.gap = '0.8rem';
            hamburger.innerHTML = isMenuOpen ? '✕' : '☰';
        }
    });
    
    // Close menu function
    window.closeMobileMenu = function() {
        if (isMenuOpen && ul) {
            ul.style.display = 'none';
            isMenuOpen = false;
            hamburger.innerHTML = '☰';
        }
    };
    
    // Handle resize
    window.addEventListener('resize', () => {
        const mobile = window.innerWidth <= 768;
        if (!mobile && ul) {
            ul.style.display = 'flex';
            ul.style.flexDirection = 'row';
            ul.style.width = 'auto';
            ul.style.padding = '0';
            ul.style.gap = '1.5rem';
            hamburger.style.display = 'none';
            isMenuOpen = false;
            hamburger.innerHTML = '☰';
        } else if (mobile) {
            hamburger.style.display = 'block';
            if (!isMenuOpen) {
                ul.style.display = 'none';
            }
        }
    });
    
    // Initial state
    if (window.innerWidth <= 768) {
        hamburger.style.display = 'block';
        if (ul) ul.style.display = 'none';
    }
}

// ===== ACTIVE LINK STYLING =====
const style = document.createElement('style');
style.textContent = `
    nav ul li a.active {
        color: var(--primary) !important;
    }
    
    nav ul li a.active::after {
        width: 100% !important;
    }
`;
document.head.appendChild(style);

// ===== INITIALIZE ALL FUNCTIONS =====
document.addEventListener('DOMContentLoaded', function() {
    // Typing effect
    typingEffect();
    
    // Scroll animations
    animateOnScroll();
    
    // Scroll indicator
    createScrollIndicator();
    
    // Parallax effect
    parallaxEffect();
    
    // Mobile menu
    createMobileMenu();
    
    // Add animation to home section on load
    const homeText = document.querySelector('.home-text');
    if (homeText) {
        homeText.style.animation = 'fadeInUp 1s ease';
    }
    
    // Add footer year
    const footer = document.querySelector('footer p');
    if (footer) {
        const year = new Date().getFullYear();
        footer.textContent = `© ${year} Keerthana Portfolio`;
    }
});

// ===== PREVENT SCROLL ON MOBILE MENU OPEN =====
document.addEventListener('touchmove', function(e) {
    const menu = document.querySelector('nav ul');
    if (menu && menu.style.display === 'flex' && window.innerWidth <= 768) {
        // Allow scroll within menu
    }
}, { passive: true });

// ===== KEYBOARD NAVIGATION =====
document.addEventListener('keydown', function(e) {
    // Escape key to close mobile menu
    if (e.key === 'Escape') {
        if (typeof closeMobileMenu === 'function') {
            closeMobileMenu();
        }
    }
});

// ===== CONSOLE WELCOME MESSAGE =====
console.log('%c🚀 Welcome to Keerthana\'s Portfolio!', 'font-size: 20px; font-weight: bold; color: #6c8fc7;');
console.log('%cFeel free to explore and connect!', 'font-size: 14px; color: #a0b4c8;');

// Export functions for global use
window.scrollToSection = scrollToSection;
window.showNotification = showNotification;


// ===== PROJECT MODAL FUNCTIONALITY =====
function setupProjectModals() {
    const projectCards = document.querySelectorAll('.project-card');
    const modal = document.createElement('div');
    modal.className = 'project-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <button class="modal-close">&times;</button>
            <div class="project-icon"></div>
            <h3></h3>
            <p class="project-description"></p>
            <div class="modal-details">
                <div class="modal-detail-item">
                    <h4>Technologies</h4>
                    <p class="modal-tech"></p>
                </div>
                <div class="modal-detail-item">
                    <h4>Status</h4>
                    <p>Completed</p>
                </div>
            </div>
            <div class="modal-links">
                <a href="#" class="project-link demo" target="_blank">
                    <i class="fas fa-external-link-alt"></i> Live Demo
                </a>
                <a href="#" class="project-link code" target="_blank">
                    <i class="fab fa-github"></i> Source Code
                </a>
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    // Close modal function
    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    // Close on background click
    modal.addEventListener('click', function(e) {
        if (e.target === this) {
            closeModal();
        }
    });

    // Close on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // Close button
    const closeBtn = modal.querySelector('.modal-close');
    closeBtn.addEventListener('click', closeModal);

    // Project card click handler
    projectCards.forEach(card => {
        card.addEventListener('click', function(e) {
            // Don't open modal if clicking on links
            if (e.target.closest('.project-link')) {
                return;
            }

            const icon = this.querySelector('.project-icon')?.textContent || '📁';
            const title = this.querySelector('h3')?.textContent || 'Project';
            const description = this.querySelector('p')?.textContent || 'Project description';
            const techTags = this.querySelectorAll('.tech-tag');
            const techArray = Array.from(techTags).map(tag => tag.textContent);
            const demoLink = this.querySelector('.project-link.demo')?.getAttribute('href') || '#';
            const codeLink = this.querySelector('.project-link.code')?.getAttribute('href') || '#';

            // Update modal content
            modal.querySelector('.project-icon').textContent = icon;
            modal.querySelector('h3').textContent = title;
            modal.querySelector('.project-description').textContent = description;
            modal.querySelector('.modal-tech').textContent = techArray.join(' • ');
            
            const modalLinks = modal.querySelectorAll('.project-link');
            modalLinks.forEach(link => {
                if (link.classList.contains('demo')) {
                    link.href = demoLink;
                } else if (link.classList.contains('code')) {
                    link.href = codeLink;
                }
            });

            // Show modal
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });
}

// ===== PROJECT FILTERING (Optional) =====
function setupProjectFilter() {
    const filterContainer = document.createElement('div');
    filterContainer.className = 'project-filters';
    filterContainer.innerHTML = `
        <button class="filter-btn active" data-filter="all">All</button>
        <button class="filter-btn" data-filter="web">Web</button>
        <button class="filter-btn" data-filter="java">Java</button>
        <button class="filter-btn" data-filter="sql">SQL</button>
        <button class="filter-btn" data-filter="react">React</button>
        <button class="filter-btn" data-filter="node">Node.js</button>
    `;

    const projectsSection = document.getElementById('projects');
    const subtitle = projectsSection.querySelector('.projects-subtitle');
    if (subtitle) {
        subtitle.after(filterContainer);
    }

    // Add filter styles
    const filterStyles = document.createElement('style');
    filterStyles.textContent = `
        .project-filters {
            display: flex;
            flex-wrap: wrap;
            gap: 0.8rem;
            justify-content: center;
            margin-bottom: 2.5rem;
        }

        .filter-btn {
            background: var(--bg-card);
            color: var(--text-secondary);
            border: 1px solid var(--border-color);
            padding: 0.5rem 1.5rem;
            border-radius: 25px;
            cursor: pointer;
            font-size: 0.9rem;
            font-weight: 500;
            transition: var(--transition);
        }

        .filter-btn:hover {
            border-color: var(--primary);
            color: var(--text-primary);
            transform: translateY(-2px);
        }

        .filter-btn.active {
            background: var(--primary);
            color: var(--bg-primary);
            border-color: var(--primary);
        }

        .project-card.hidden {
            display: none;
        }
    `;
    document.head.appendChild(filterStyles);

    // Filter logic
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            const filter = this.dataset.filter;
            
            projectCards.forEach(card => {
                const techTags = card.querySelectorAll('.tech-tag');
                const techArray = Array.from(techTags).map(tag => tag.textContent.toLowerCase());
                
                if (filter === 'all') {
                    card.classList.remove('hidden');
                } else {
                    const matches = techArray.some(tech => tech.includes(filter));
                    card.classList.toggle('hidden', !matches);
                }
            });
        });
    });
}

// ===== PROJECT COUNTER ANIMATION =====
function animateProjectStats() {
    const stats = document.querySelectorAll('.modal-detail-item p');
    stats.forEach(stat => {
        const text = stat.textContent;
        if (text.includes('Completed')) {
            // Add a subtle animation
            stat.style.transition = 'all 0.3s ease';
            stat.textContent = '✅ Completed';
        }
    });
}

// ===== INITIALIZE PROJECT FEATURES =====
document.addEventListener('DOMContentLoaded', function() {
    // Setup project modals
    setupProjectModals();
    
    // Setup filters
    setupProjectFilter();
    
    // Animate stats
    animateProjectStats();
});

// ===== UPDATE PROJECT LINKS DYNAMICALLY =====
function updateProjectLinks(projectId, demoUrl, codeUrl) {
    const projectCard = document.querySelector(`.project-card[data-project-id="${projectId}"]`);
    if (projectCard) {
        const demoLink = projectCard.querySelector('.project-link.demo');
        const codeLink = projectCard.querySelector('.project-link.code');
        
        if (demoLink) demoLink.href = demoUrl;
        if (codeLink) codeLink.href = codeUrl;
    }
}



// Typing effect — cycling roles
const roles = ['Aspiring Developer','Frontend Enthusiast','UI/UX Learner','Problem Solver','Creative Coder'];
let ri = 0, ci = 0, deleting = false;
const typingEl = document.getElementById('typingText');

function type() {
  const word = roles[ri];
  typingEl.textContent = deleting ? word.slice(0, ci--) : word.slice(0, ci++);
  if (!deleting && ci > word.length)  { deleting = true; setTimeout(type, 1400); return; }
  if (deleting && ci < 0)             { deleting = false; ri = (ri+1) % roles.length; ci = 0; }
  setTimeout(type, deleting ? 50 : 90);
}
setTimeout(type, 1200);

// Count-up stats
function countUp(id, target, suffix = '') {
  let n = 0;
  const el = document.getElementById(id);
  const step = Math.ceil(target / 40);
  const timer = setInterval(() => {
    n = Math.min(n + step, target);
    el.textContent = n + suffix;
    if (n >= target) clearInterval(timer);
  }, 35);
}
setTimeout(() => {
  countUp('c1', 10, '+');  // change to your real project count
  countUp('c2', 8,  '+');  // change to your real skills count
  countUp('c3', 5,  '+');  // change to your real certificates count
}, 1800);



function downloadResume() {
    const link = document.createElement("a");
    link.href = "resume/Sanga_Keerthana_Resume_v3-Converted.pdf";
    link.download = "Sanga_Keerthana_Resume_v3-Converted.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// ===== EXPORT FUNCTIONS =====
window.updateProjectLinks = updateProjectLinks;
window.downloadResume = downloadResume;