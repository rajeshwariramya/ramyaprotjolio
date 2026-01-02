document.addEventListener('DOMContentLoaded', function() {
    // Set current year in footer
    document.getElementById('year').textContent = new Date().getFullYear();

    // Mobile menu toggle
    const mobileMenu = document.getElementById('mobile-menu');
    const navList = document.querySelector('.nav-list');
    
    mobileMenu.addEventListener('click', function() {
        this.classList.toggle('active');
        navList.classList.toggle('active');
    });

    // Close mobile menu when clicking on a nav link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            navList.classList.remove('active');
            
            // Set active link
            navLinks.forEach(item => item.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Theme toggle
    const themeToggle = document.querySelector('.theme-toggle');
    themeToggle.addEventListener('click', function() {
        document.body.setAttribute('data-theme', 
            document.body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
        
        // Change icon
        const icon = this.querySelector('i');
        if (document.body.getAttribute('data-theme') === 'dark') {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Back to top button
    const backToTop = document.querySelector('.back-to-top');
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTop.style.display = 'block';
        } else {
            backToTop.style.display = 'none';
        }
    });

    // Project filtering
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectsGrid = document.querySelector('.projects-grid');
    
    // Sample projects data (in a real app, this could come from an API)
    const projects = [
        {
            id: 1,
            title: 'E-commerce Website',
            category: 'web',
            image: 'images/project1.jpg',
            description: 'A fully responsive e-commerce website built with React and Node.js.',
            demo: '#',
            code: '#'
        },
        {
            id: 2,
            title: 'Mobile Fitness App',
            category: 'app',
            image: 'images/project2.jpg',
            description: 'A fitness tracking app for iOS and Android built with React Native.',
            demo: '#',
            code: '#'
        },
        {
            id: 3,
            title: 'Portfolio Design',
            category: 'design',
            image: 'images/project3.jpg',
            description: 'A modern portfolio design created with Figma and Adobe XD.',
            demo: '#',
            code: '#'
        },
        {
            id: 4,
            title: 'Restaurant Website',
            category: 'web',
            image: 'images/project4.jpg',
            description: 'A restaurant website with online ordering system.',
            demo: '#',
            code: '#'
        },
        {
            id: 5,
            title: 'Task Management App',
            category: 'app',
            image: 'images/project5.jpg',
            description: 'A productivity app for managing daily tasks and projects.',
            demo: '#',
            code: '#'
        },
        {
            id: 6,
            title: 'Brand Identity',
            category: 'design',
            image: 'images/project6.jpg',
            description: 'Complete brand identity design for a startup company.',
            demo: '#',
            code: '#'
        }
    ];

    // Load projects
    function loadProjects(filter = 'all') {
        projectsGrid.innerHTML = '';
        
        const filteredProjects = filter === 'all' 
            ? projects 
            : projects.filter(project => project.category === filter);
        
        filteredProjects.forEach(project => {
            const projectCard = document.createElement('div');
            projectCard.className = 'project-card';
            projectCard.innerHTML = `
                <img src="${project.image}" alt="${project.title}" class="project-img">
                <div class="project-info">
                    <h3 class="project-title">${project.title}</h3>
                    <span class="project-category">${project.category}</span>
                    <p class="project-description">${project.description}</p>
                    <div class="project-links">
                        <a href="${project.demo}" class="project-link">Demo</a>
                        <a href="${project.code}" class="project-link">Code</a>
                    </div>
                </div>
            `;
            projectsGrid.appendChild(projectCard);
        });
    }
    
    // Initialize projects
    loadProjects();
    
    // Filter projects
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Set active filter button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter projects
            const filter = this.getAttribute('data-filter');
            loadProjects(filter);
        });
    });

    // Animate skill bars on scroll
    const skillBars = document.querySelectorAll('.skill-bar .progress');
    
    function animateSkillBars() {
        skillBars.forEach(bar => {
            const width = bar.style.width;
            bar.style.width = '0';
            
            setTimeout(() => {
                bar.style.width = width;
            }, 100);
        });
    }
    
    // Intersection Observer for skill bars animation
    const aboutSection = document.querySelector('#about');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateSkillBars();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    observer.observe(aboutSection);

    // Contact form submission
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('form-message');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;
        
        // Simple validation
        if (!name || !email || !message) {
            formMessage.textContent = 'Please fill in all required fields.';
            formMessage.className = 'error';
            return;
        }
        
        // In a real app, you would send this data to a server
        console.log('Form submitted:', { name, email, subject, message });
        
        // Show success message
        formMessage.textContent = 'Thank you for your message! I will get back to you soon.';
        formMessage.className = 'success';
        
        // Reset form
        contactForm.reset();
        
        // Hide message after 5 seconds
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    });

    // Scroll reveal animation
    const sections = document.querySelectorAll('section');
    
    function scrollReveal() {
        const windowHeight = window.innerHeight;
        const revealPoint = 150;
        
        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;
            
            if (sectionTop < windowHeight - revealPoint) {
                section.style.opacity = '1';
                section.style.transform = 'translateY(0)';
            }
        });
    }
    
    // Initialize sections with hidden state
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(50px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // Show home section immediately
    document.querySelector('#home').style.opacity = '1';
    document.querySelector('#home').style.transform = 'translateY(0)';
    
    // Add scroll event listener
    window.addEventListener('scroll', scrollReveal);
    
    // Initial check
    scrollReveal();
});