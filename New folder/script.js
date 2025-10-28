// Smooth scrolling and animations for the redesigned landing page
document.addEventListener('DOMContentLoaded', function() {
    // Scroll animation for feature cards
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);

    // Observe feature cards
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach((card, index) => {
        // Add delay for staggered animation
        card.style.animationDelay = `${index * 0.2}s`;
        observer.observe(card);
    });

    // CTA button click handler
    const ctaButton = document.querySelector('.hero-cta');
    if (ctaButton) {
        ctaButton.addEventListener('click', function() {
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // Scroll to features section
            const featuresSection = document.querySelector('#features');
            if (featuresSection) {
                const targetPosition = featuresSection.offsetTop;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    }

    // Parallax effect for hero background
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroBackground = document.querySelector('.hero-background');
        if (heroBackground) {
            heroBackground.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
    });

    // Add loading animation
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
    });

    // Enhanced 3D person card hover effects
    const personCards = document.querySelectorAll('.person-card');
    personCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(-8px) scale(1.1)';
        });
        
        card.addEventListener('mouseleave', function() {
            // Reset to original rotation
            const cardClass = this.classList[1]; // Get person-1, person-2, etc.
            let rotationX, rotationY;
            
            switch(cardClass) {
                case 'person-1':
                    rotationX = '3deg';
                    rotationY = '-3deg';
                    break;
                case 'person-2':
                    rotationX = '-2deg';
                    rotationY = '2deg';
                    break;
                case 'person-3':
                    rotationX = '2deg';
                    rotationY = '-2deg';
                    break;
                case 'person-4':
                    rotationX = '-3deg';
                    rotationY = '3deg';
                    break;
                case 'person-5':
                    rotationX = '4deg';
                    rotationY = '-1deg';
                    break;
                case 'person-6':
                    rotationX = '-1deg';
                    rotationY = '4deg';
                    break;
                case 'person-7':
                    rotationX = '1deg';
                    rotationY = '-4deg';
                    break;
                case 'person-8':
                    rotationX = '-4deg';
                    rotationY = '1deg';
                    break;
                default:
                    rotationX = '0deg';
                    rotationY = '0deg';
            }
            
            this.style.transform = `perspective(1000px) rotateX(${rotationX}) rotateY(${rotationY}) translateY(0px) scale(1)`;
        });
    });

    // Add typing effect to hero title
    function typeWriter(element, text, speed = 100) {
        let i = 0;
        element.innerHTML = '';
        
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        
        type();
    }

    // Initialize typing effect on page load
    setTimeout(() => {
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle) {
            const originalText = heroTitle.textContent;
            typeWriter(heroTitle, originalText, 80);
        }
    }, 1000);

    // Add scroll progress indicator
    function createScrollProgress() {
        const progressBar = document.createElement('div');
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 3px;
            background: linear-gradient(90deg, #2563eb, #10b981);
            z-index: 9999;
            transition: width 0.1s ease;
        `;
        document.body.appendChild(progressBar);
        
        window.addEventListener('scroll', function() {
            const scrollTop = window.pageYOffset;
            const docHeight = document.body.scrollHeight - window.innerHeight;
            const scrollPercent = (scrollTop / docHeight) * 100;
            progressBar.style.width = scrollPercent + '%';
        });
    }
    
    createScrollProgress();

    // Add subtle mouse movement effect to person cards
    document.addEventListener('mousemove', function(e) {
        const cards = document.querySelectorAll('.person-card');
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        cards.forEach((card, index) => {
            const speed = (index + 1) * 0.3;
            const x = (mouseX - 0.5) * speed;
            const y = (mouseY - 0.5) * speed;
            
            card.style.transform += ` translate(${x}px, ${y}px)`;
        });
    });

    // Reset mouse movement effect
    document.addEventListener('mouseleave', function() {
        const cards = document.querySelectorAll('.person-card');
        cards.forEach(card => {
            card.style.transform = card.style.transform.replace(/translate\([^)]*\)/g, '');
        });
    });
});