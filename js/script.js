document.addEventListener('DOMContentLoaded', function() {

    // 1. Hamburger Menu Toggle
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (hamburgerBtn && mobileMenu) {
        hamburgerBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // 2. Scroll-triggered Fade-in Animations
    const animatedElements = document.querySelectorAll('.fade-in-up');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // Animate only once
            }
        });
    }, {
        threshold: 0.1 // Trigger when 10% of the element is visible
    });

    animatedElements.forEach(el => {
        observer.observe(el);
    });

    // 3. Dashboard Tab Switcher Logic
    const tabs = document.querySelectorAll('.dashboard-tab');
    const panels = document.querySelectorAll('.dashboard-panel');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Deactivate all tabs
            tabs.forEach(t => t.classList.remove('active', 'bg-purple-600'));
            
            // Activate clicked tab
            tab.classList.add('active', 'bg-purple-600');

            // Hide all panels
            panels.forEach(panel => panel.classList.add('hidden'));

            // Show the target panel
            const targetId = tab.getAttribute('data-target');
            const targetPanel = document.getElementById(targetId);
            if(targetPanel) {
                targetPanel.classList.remove('hidden');
            }
        });
    });

});