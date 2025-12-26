// Mobile menu functionality
        const nav = document.querySelector('nav');
        const navToggle = document.querySelector('.nav-toggle');
        const navMenu = document.querySelector('nav ul');

        navToggle.addEventListener('click', () => {
            nav.classList.toggle('menu-open');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!nav.contains(e.target) && navMenu.classList.contains('active')) {
                nav.classList.remove('menu-open');
                navMenu.classList.remove('active');
            }
        });