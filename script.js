// ================================================================
// MODERN WEBSITE INTERACTIONS - DR. DHAVAL TRIVEDI
// ================================================================

'use strict';

// ===== THEME MANAGEMENT =====
class ThemeManager {
    constructor() {
        this.themeToggle = document.getElementById('themeToggle');
        this.currentTheme = localStorage.getItem('theme') || 'dark';
        this.init();
    }

    init() {
        this.setTheme(this.currentTheme);
        this.themeToggle.addEventListener('click', () => this.toggleTheme());
    }

    setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        this.updateIcon(theme);
        localStorage.setItem('theme', theme);
        this.currentTheme = theme;
    }

    toggleTheme() {
        const newTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
        this.setTheme(newTheme);
    }

    updateIcon(theme) {
        const icon = this.themeToggle.querySelector('i');
        icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
}

// ===== NAVIGATION =====
class Navigation {
    constructor() {
        this.navbar = document.querySelector('.navbar');
        this.mobileToggle = document.getElementById('mobileToggle');
        this.navMenu = document.querySelector('.nav-menu');
        this.navLinks = document.querySelectorAll('.nav-menu a');
        this.init();
    }

    init() {
        this.handleScroll();
        this.handleMobileMenu();
        this.handleSmoothScroll();
        window.addEventListener('scroll', () => this.handleScroll());
    }

    handleScroll() {
        if (window.scrollY > 50) {
            this.navbar.classList.add('scrolled');
        } else {
            this.navbar.classList.remove('scrolled');
        }
    }

    handleMobileMenu() {
        this.mobileToggle.addEventListener('click', () => {
            this.mobileToggle.classList.toggle('active');
            this.navMenu.classList.toggle('active');
        });

        this.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.mobileToggle.classList.remove('active');
                this.navMenu.classList.remove('active');
            });
        });
    }

    handleSmoothScroll() {
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (href.startsWith('#')) {
                    e.preventDefault();
                    const target = document.querySelector(href);
                    if (target) {
                        const navHeight = this.navbar.offsetHeight;
                        const targetPosition = target.offsetTop - navHeight;
                        window.scrollTo({
                            top: targetPosition,
                            behavior: 'smooth'
                        });
                    }
                }
            });
        });
    }
}

// ===== BACKGROUND ANIMATION =====
class BackgroundAnimation {
    constructor() {
        this.canvas = document.getElementById('bgCanvas');
        if (!this.canvas) return;
        
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.particleCount = 60;
        this.connectionDistance = 150;
        this.init();
    }

    init() {
        this.resize();
        this.createParticles();
        this.animate();
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createParticles() {
        this.particles = [];
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                radius: Math.random() * 2 + 1
            });
        }
    }

    drawParticle(particle) {
        const theme = document.documentElement.getAttribute('data-theme');
        const color = theme === 'dark' 
            ? 'rgba(99, 102, 241, 0.6)' 
            : 'rgba(99, 102, 241, 0.4)';

        this.ctx.beginPath();
        this.ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        this.ctx.fillStyle = color;
        this.ctx.fill();
    }

    drawConnections() {
        const theme = document.documentElement.getAttribute('data-theme');
        
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                const dx = this.particles[i].x - this.particles[j].x;
                const dy = this.particles[i].y - this.particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < this.connectionDistance) {
                    const opacity = (1 - distance / this.connectionDistance) * 0.3;
                    const color = theme === 'dark'
                        ? `rgba(99, 102, 241, ${opacity})`
                        : `rgba(99, 102, 241, ${opacity * 0.6})`;

                    this.ctx.beginPath();
                    this.ctx.strokeStyle = color;
                    this.ctx.lineWidth = 1;
                    this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
                    this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
                    this.ctx.stroke();
                }
            }
        }
    }

    updateParticles() {
        this.particles.forEach(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;

            if (particle.x < 0 || particle.x > this.canvas.width) {
                particle.vx *= -1;
            }
            if (particle.y < 0 || particle.y > this.canvas.height) {
                particle.vy *= -1;
            }
        });
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.updateParticles();
        this.drawConnections();
        this.particles.forEach(particle => this.drawParticle(particle));
        requestAnimationFrame(() => this.animate());
    }
}

// ===== SCROLL ANIMATIONS =====
class ScrollAnimations {
    constructor() {
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };
        this.init();
    }

    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                    observer.unobserve(entry.target);
                }
            });
        }, this.observerOptions);

        const elements = document.querySelectorAll(
            '.expertise-card, .video-details, .about-content, section .container > *'
        );
        
        elements.forEach(el => {
            el.style.opacity = '0';
            observer.observe(el);
        });
    }
}

// ===== PERFORMANCE OPTIMIZATION =====
const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

// ===== BLOG SEARCH AND FILTER =====
class BlogFilter {
    constructor() {
        this.searchInput = document.getElementById('blogSearch');
        this.filterButtons = document.querySelectorAll('.filter-tag');
        this.blogCards = document.querySelectorAll('.blog-card');
        
        if (this.searchInput && this.filterButtons.length > 0) {
            this.init();
        }
    }

    init() {
        // Search functionality
        this.searchInput.addEventListener('input', (e) => {
            this.filterBlogs(e.target.value, this.getActiveCategory());
        });

        // Filter buttons
        this.filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.filterButtons.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.filterBlogs(this.searchInput.value, e.target.dataset.category);
            });
        });
    }

    getActiveCategory() {
        const activeBtn = document.querySelector('.filter-tag.active');
        return activeBtn ? activeBtn.dataset.category : 'all';
    }

    filterBlogs(searchTerm, category) {
        const search = searchTerm.toLowerCase();
        
        this.blogCards.forEach(card => {
            const title = card.dataset.title?.toLowerCase() || '';
            const cardCategory = card.dataset.category || '';
            
            const matchesSearch = title.includes(search) || search === '';
            const matchesCategory = category === 'all' || cardCategory === category;
            
            if (matchesSearch && matchesCategory) {
                card.style.display = '';
                setTimeout(() => card.style.opacity = '1', 10);
            } else {
                card.style.opacity = '0';
                setTimeout(() => card.style.display = 'none', 300);
            }
        });
    }
}

// ===== READING PROGRESS BAR =====
class ReadingProgress {
    constructor() {
        this.progressBar = document.querySelector('.reading-progress');
        if (this.progressBar) {
            this.init();
        }
    }

    init() {
        window.addEventListener('scroll', () => this.updateProgress());
    }

    updateProgress() {
        const winScroll = document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        this.progressBar.style.width = scrolled + '%';
    }
}

// ===== TABLE OF CONTENTS =====
class TableOfContents {
    constructor() {
        this.tocList = document.querySelector('.toc-list');
        if (this.tocList) {
            this.init();
        }
    }

    init() {
        const headings = document.querySelectorAll('.content-wrapper h2, .content-wrapper h3');
        
        headings.forEach((heading, index) => {
            // Add ID to heading if it doesn't have one
            if (!heading.id) {
                heading.id = `heading-${index}`;
            }
            
            // Create TOC link
            const li = document.createElement('li');
            const a = document.createElement('a');
            a.href = `#${heading.id}`;
            a.textContent = heading.textContent;
            if (heading.tagName === 'H3') {
                a.style.paddingLeft = '1rem';
                a.style.fontSize = '0.875rem';
            }
            li.appendChild(a);
            this.tocList.appendChild(li);
        });

        // Highlight active section
        this.highlightActiveSection();
        window.addEventListener('scroll', () => this.highlightActiveSection());
        
        // Smooth scroll
        this.tocList.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(link.getAttribute('href'));
                if (target) {
                    const navHeight = document.querySelector('.navbar').offsetHeight;
                    const targetPosition = target.offsetTop - navHeight - 20;
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    highlightActiveSection() {
        const headings = document.querySelectorAll('.content-wrapper h2, .content-wrapper h3');
        const links = this.tocList.querySelectorAll('a');
        
        let current = '';
        headings.forEach(heading => {
            const top = heading.offsetTop;
            if (window.scrollY >= top - 100) {
                current = heading.id;
            }
        });
        
        links.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
}

// ===== SOCIAL SHARE =====
class SocialShare {
    constructor() {
        this.shareButtons = document.querySelectorAll('.share-btn');
        if (this.shareButtons.length > 0) {
            this.init();
        }
    }

    init() {
        this.shareButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const platform = btn.classList.contains('twitter') ? 'twitter' :
                               btn.classList.contains('linkedin') ? 'linkedin' :
                               btn.classList.contains('facebook') ? 'facebook' : 'copy';
                
                this.share(platform);
            });
        });
    }

    share(platform) {
        const url = encodeURIComponent(window.location.href);
        const title = encodeURIComponent(document.title);
        
        const shareUrls = {
            twitter: `https://twitter.com/intent/tweet?url=${url}&text=${title}`,
            linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
            facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`
        };
        
        if (platform === 'copy') {
            navigator.clipboard.writeText(window.location.href).then(() => {
                alert('Link copied to clipboard!');
            });
        } else {
            window.open(shareUrls[platform], '_blank', 'width=600,height=400');
        }
    }
}

// ===== INITIALIZE =====
document.addEventListener('DOMContentLoaded', () => {
    new ThemeManager();
    new Navigation();
    new BackgroundAnimation();
    new ScrollAnimations();
    new BlogFilter();
    new ReadingProgress();
    new TableOfContents();
    new SocialShare();
    
    // Lazy load images
    if ('loading' in HTMLImageElement.prototype) {
        const images = document.querySelectorAll('img[loading="lazy"]');
        images.forEach(img => {
            img.src = img.dataset.src;
        });
    }
    
    console.log('🚀 Website initialized successfully');
});

// ===== EXTERNAL LINKS =====
document.querySelectorAll('a[target="_blank"]').forEach(link => {
    link.setAttribute('rel', 'noopener noreferrer');
});
