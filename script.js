// Advanced NK Studio Website with GSAP, Web Audio API, and Modern JavaScript
class NKStudioWebsite {
    constructor() {
        this.audioContext = null;
        this.audioEnabled = false;
        this.cursorTrail = [];
        this.isLoaded = false;
        
        this.init();
    }

    async init() {
        // Register GSAP plugins
        gsap.registerPlugin(ScrollTrigger, TextPlugin);
        
        // Initialize audio context
        await this.initAudio();
        
        // Initialize animations
        this.initAnimations();
        
        // Initialize interactions
        this.initInteractions();
        
        // Initialize cursor effects
        this.initCursorEffects();
        
        // Initialize scroll effects
        this.initScrollEffects();
        
        // Initialize particle system
        this.initParticleSystem();
        
        // Mark as loaded
        this.isLoaded = true;
        this.onLoadComplete();
    }

    async initAudio() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            
            // Create audio nodes
            this.masterGain = this.audioContext.createGain();
            this.masterGain.connect(this.audioContext.destination);
            this.masterGain.gain.value = 0.3;
            
            // Create oscillator for hover sounds
            this.hoverOscillator = this.audioContext.createOscillator();
            this.hoverOscillator.type = 'sine';
            this.hoverOscillator.frequency.value = 800;
            this.hoverOscillator.connect(this.masterGain);
            this.hoverOscillator.start();
            this.hoverOscillator.stop();
            
            // Create click sound
            this.clickBuffer = this.createClickSound();
            
            console.log('Audio system initialized');
        } catch (error) {
            console.log('Audio not supported:', error);
        }
    }

    createClickSound() {
        const bufferSize = this.audioContext.sampleRate * 0.1;
        const buffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate);
        const data = buffer.getChannelData(0);
        
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.sin(2 * Math.PI * 440 * i / this.audioContext.sampleRate) * Math.exp(-i / bufferSize * 10);
        }
        
        return buffer;
    }

    playClickSound() {
        if (!this.audioEnabled || !this.audioContext) return;
        
        const source = this.audioContext.createBufferSource();
        source.buffer = this.clickBuffer;
        source.connect(this.masterGain);
        source.start();
    }

    playHoverSound() {
        if (!this.audioEnabled || !this.audioContext) return;
        
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.type = 'sine';
        oscillator.frequency.value = 600;
        oscillator.connect(gainNode);
        gainNode.connect(this.masterGain);
        
        gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.1, this.audioContext.currentTime + 0.01);
        gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 0.1);
        
        oscillator.start();
        oscillator.stop(this.audioContext.currentTime + 0.1);
    }

    initAnimations() {
        // Hero animations
        this.animateHero();
        
        // Section animations
        this.animateSections();
        
        // Counter animations
        this.animateCounters();
        
        // Work item animations
        this.animateWorkItems();
    }

    animateHero() {
        const tl = gsap.timeline();
        
        // Animate particles
        gsap.to('.particle', {
            duration: 3,
            y: 'random(-50, 50)',
            x: 'random(-30, 30)',
            rotation: 'random(-180, 180)',
            scale: 'random(0.5, 1.5)',
            repeat: -1,
            yoyo: true,
            ease: 'power2.inOut',
            stagger: 0.2
        });
        
        // Animate hero elements
        tl.from('.hero-tagline', {
            duration: 1,
            y: 50,
            opacity: 0,
            ease: 'power3.out'
        })
        .from('.title-main', {
            duration: 1.2,
            y: 100,
            opacity: 0,
            ease: 'power3.out'
        }, '-=0.5')
        .from('.title-sub', {
            duration: 1.2,
            y: 100,
            opacity: 0,
            ease: 'power3.out'
        }, '-=0.8')
        .from('.hero-description', {
            duration: 1,
            y: 50,
            opacity: 0,
            ease: 'power3.out'
        }, '-=0.6')
        .from('.hero-stats .stat-item', {
            duration: 0.8,
            y: 30,
            opacity: 0,
            ease: 'power3.out',
            stagger: 0.1
        }, '-=0.4')
        .from('.cta-button', {
            duration: 0.8,
            y: 30,
            opacity: 0,
            ease: 'power3.out'
        }, '-=0.2');
    }

    animateSections() {
        // Work section
        gsap.from('.work-item', {
            scrollTrigger: {
                trigger: '.work-section',
                start: 'top 80%',
                end: 'bottom 20%',
                toggleActions: 'play none none reverse'
            },
            duration: 1,
            y: 100,
            opacity: 0,
            ease: 'power3.out',
            stagger: 0.2
        });

        // Awards section
        gsap.from('.award-item', {
            scrollTrigger: {
                trigger: '.awards-section',
                start: 'top 80%',
                end: 'bottom 20%',
                toggleActions: 'play none none reverse'
            },
            duration: 0.8,
            y: 50,
            opacity: 0,
            ease: 'power3.out',
            stagger: 0.1
        });

        // Services section
        gsap.from('.service-item', {
            scrollTrigger: {
                trigger: '.services-section',
                start: 'top 80%',
                end: 'bottom 20%',
                toggleActions: 'play none none reverse'
            },
            duration: 1,
            x: -100,
            opacity: 0,
            ease: 'power3.out',
            stagger: 0.2
        });

        // Values section
        gsap.from('.value-item', {
            scrollTrigger: {
                trigger: '.values-section',
                start: 'top 80%',
                end: 'bottom 20%',
                toggleActions: 'play none none reverse'
            },
            duration: 0.8,
            y: 50,
            opacity: 0,
            ease: 'power3.out',
            stagger: 0.1
        });
    }

    animateCounters() {
        const statNumbers = document.querySelectorAll('.stat-number');
        
        statNumbers.forEach(stat => {
            const targetValue = parseInt(stat.textContent.replace(/[^\d]/g, ''));
            const suffix = stat.textContent.replace(/[\d]/g, '');
            
            ScrollTrigger.create({
                trigger: stat,
                start: 'top 80%',
                onEnter: () => {
                    gsap.to(stat, {
                        duration: 2,
                        text: targetValue + suffix,
                        ease: 'power2.out',
                        snap: { text: 1 }
                    });
                }
            });
        });
    }

    animateWorkItems() {
        const workItems = document.querySelectorAll('.work-item');
        
        workItems.forEach(item => {
            const overlay = item.querySelector('.work-overlay');
            const preview = item.querySelector('.work-preview');
            
            item.addEventListener('mouseenter', () => {
                gsap.to(item, {
                    duration: 0.3,
                    y: -20,
                    scale: 1.02,
                    ease: 'power2.out'
                });
                
                gsap.to(overlay, {
                    duration: 0.3,
                    opacity: 1,
                    ease: 'power2.out'
                });
                
                gsap.to(preview, {
                    duration: 0.5,
                    scale: 1.1,
                    rotation: 5,
                    ease: 'power2.out'
                });
                
                this.playHoverSound();
            });
            
            item.addEventListener('mouseleave', () => {
                gsap.to(item, {
                    duration: 0.3,
                    y: 0,
                    scale: 1,
                    ease: 'power2.out'
                });
                
                gsap.to(overlay, {
                    duration: 0.3,
                    opacity: 0,
                    ease: 'power2.out'
                });
                
                gsap.to(preview, {
                    duration: 0.3,
                    scale: 1,
                    rotation: 0,
                    ease: 'power2.out'
                });
            });
        });
    }

    initInteractions() {
        // Audio toggle
        const audioToggle = document.getElementById('audioToggle');
        audioToggle.addEventListener('click', () => {
            this.toggleAudio();
        });

        // Button interactions
        const buttons = document.querySelectorAll('button, .nav-link');
        buttons.forEach(button => {
            button.addEventListener('click', () => {
                this.playClickSound();
                this.createRippleEffect(button);
            });
            
            button.addEventListener('mouseenter', () => {
                this.playHoverSound();
            });
        });

        // Navigation smooth scrolling
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    gsap.to(window, {
                        duration: 1.5,
                        scrollTo: targetSection,
                        ease: 'power3.inOut'
                    });
                }
            });
        });

        // Language switcher
        const langOptions = document.querySelectorAll('.lang-option');
        const langActive = document.querySelector('.lang-active');
        
        langOptions.forEach(option => {
            option.addEventListener('click', () => {
                const temp = langActive.textContent;
                langActive.textContent = option.textContent;
                option.textContent = temp;
                this.playClickSound();
            });
        });

        // Newsletter form
        const newsletterForm = document.querySelector('.newsletter-form');
        if (newsletterForm) {
            const input = newsletterForm.querySelector('input');
            const button = newsletterForm.querySelector('button');
            
            button.addEventListener('click', (e) => {
                e.preventDefault();
                if (input.value) {
                    this.playClickSound();
                    gsap.to(button, {
                        duration: 0.3,
                        backgroundColor: '#ff6b6b',
                        scale: 1.1,
                        ease: 'power2.out',
                        onComplete: () => {
                            button.textContent = 'Subscribed!';
                            setTimeout(() => {
                                button.textContent = 'Subscribe';
                                gsap.to(button, {
                                    duration: 0.3,
                                    backgroundColor: '#000',
                                    scale: 1,
                                    ease: 'power2.out'
                                });
                                input.value = '';
                            }, 2000);
                        }
                    });
                }
            });
        }
    }

    createRippleEffect(element) {
        const ripple = document.createElement('div');
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255, 255, 255, 0.3)';
        ripple.style.left = '50%';
        ripple.style.top = '50%';
        ripple.style.transform = 'translate(-50%, -50%)';
        ripple.style.pointerEvents = 'none';
        ripple.style.zIndex = '1000';
        
        element.style.position = 'relative';
        element.style.overflow = 'hidden';
        element.appendChild(ripple);
        
        gsap.fromTo(ripple, {
            scale: 0,
            opacity: 1
        }, {
            duration: 0.6,
            scale: 4,
            opacity: 0,
            ease: 'power2.out',
            onComplete: () => {
                ripple.remove();
            }
        });
    }

    initCursorEffects() {
        const cursor = document.querySelector('.cursor-trail');
        
        // Create cursor trail
        for (let i = 0; i < 10; i++) {
            const trail = document.createElement('div');
            trail.className = 'cursor-trail';
            trail.style.opacity = 1 - (i * 0.1);
            trail.style.transform = `scale(${1 - (i * 0.1)})`;
            document.body.appendChild(trail);
            this.cursorTrail.push(trail);
        }
        
        // Mouse movement
        document.addEventListener('mousemove', (e) => {
            gsap.to(cursor, {
                duration: 0.1,
                x: e.clientX - 10,
                y: e.clientY - 10,
                ease: 'power2.out'
            });
            
            // Update trail
            this.cursorTrail.forEach((trail, index) => {
                gsap.to(trail, {
                    duration: 0.1,
                    x: e.clientX - 10,
                    y: e.clientY - 10,
                    delay: index * 0.01,
                    ease: 'power2.out'
                });
            });
        });
        
        // Hover effects
        const hoverElements = document.querySelectorAll('a, button, .work-item, .value-item');
        hoverElements.forEach(element => {
            element.addEventListener('mouseenter', () => {
                gsap.to(cursor, {
                    duration: 0.3,
                    scale: 2,
                    backgroundColor: 'rgba(0, 212, 255, 0.3)',
                    ease: 'power2.out'
                });
            });
            
            element.addEventListener('mouseleave', () => {
                gsap.to(cursor, {
                    duration: 0.3,
                    scale: 1,
                    backgroundColor: 'rgba(255, 107, 107, 0.3)',
                    ease: 'power2.out'
                });
            });
        });
    }

    initScrollEffects() {
        // Scroll progress indicator
        const scrollProgress = document.querySelector('.scroll-progress::after');
        const scrollText = document.querySelector('.scroll-text');
        
        ScrollTrigger.create({
            trigger: 'body',
            start: 'top top',
            end: 'bottom bottom',
            onUpdate: (self) => {
                const progress = self.progress * 100;
                gsap.to('.scroll-progress::after', {
                    duration: 0.1,
                    height: `${progress}%`,
                    ease: 'none'
                });
                
                gsap.to(scrollText, {
                    duration: 0.1,
                    text: `${Math.round(progress)}% Scroll to discover`,
                    ease: 'none'
                });
            }
        });
        
        // Navbar background
        ScrollTrigger.create({
            trigger: 'body',
            start: '100px top',
            end: 'bottom bottom',
            onEnter: () => {
                gsap.to('.navbar', {
                    duration: 0.3,
                    backgroundColor: 'rgba(255, 255, 255, 0.98)',
                    boxShadow: '0 2px 20px rgba(0, 0, 0, 0.1)',
                    ease: 'power2.out'
                });
            },
            onLeaveBack: () => {
                gsap.to('.navbar', {
                    duration: 0.3,
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    boxShadow: 'none',
                    ease: 'power2.out'
                });
            }
        });
    }

    initParticleSystem() {
        const particles = document.querySelectorAll('.particle');
        
        particles.forEach((particle, index) => {
            gsap.set(particle, {
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                scale: Math.random() * 0.5 + 0.5
            });
            
            gsap.to(particle, {
                duration: Math.random() * 10 + 10,
                x: 'random(0, 100vw)',
                y: 'random(0, 100vh)',
                rotation: 'random(0, 360)',
                scale: 'random(0.3, 1.2)',
                repeat: -1,
                ease: 'none',
                delay: index * 0.5
            });
        });
    }

    toggleAudio() {
        this.audioEnabled = !this.audioEnabled;
        const audioToggle = document.getElementById('audioToggle');
        const icon = audioToggle.querySelector('i');
        
        if (this.audioEnabled) {
            icon.className = 'fas fa-volume-up';
            gsap.to(audioToggle, {
                duration: 0.3,
                backgroundColor: '#ff6b6b',
                scale: 1.1,
                ease: 'power2.out'
            });
        } else {
            icon.className = 'fas fa-volume-mute';
            gsap.to(audioToggle, {
                duration: 0.3,
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                scale: 1,
                ease: 'power2.out'
            });
        }
    }

    onLoadComplete() {
        // Add loaded class to body
        document.body.classList.add('loaded');
        
        // Animate page entrance
        gsap.from('body', {
            duration: 1,
            opacity: 0,
            ease: 'power3.out'
        });
        
        console.log('NK Studio Website loaded successfully!');
    }
}

// Initialize the website when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new NKStudioWebsite();
});

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        gsap.globalTimeline.pause();
    } else {
        gsap.globalTimeline.resume();
    }
});

// Handle window resize
window.addEventListener('resize', () => {
    ScrollTrigger.refresh();
});

// Performance optimization
if ('requestIdleCallback' in window) {
    requestIdleCallback(() => {
        // Preload critical resources
        const criticalImages = document.querySelectorAll('img[data-critical]');
        criticalImages.forEach(img => {
            if (img.dataset.src) {
                img.src = img.dataset.src;
            }
        });
    });
}
