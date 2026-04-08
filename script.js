// ========== LOGIN FUNCTIONALITY ==========
function handleLogin() {
    const username = document.getElementById('username')?.value;
    const password = document.getElementById('password')?.value;
    const captcha = document.getElementById('captcha')?.value;

    if (!username || !password || !captcha) {
        alert('Please fill all fields');
        return;
    }

    if (captcha.replace(/\s+/g, '') !== '8710') {
        alert('Invalid captcha');
        return;
    }

    // Hide login page, show dashboard
    const loginPage = document.getElementById('loginPage');
    const dashboardPage = document.getElementById('dashboardPage');
    
    if (loginPage) loginPage.style.display = 'none';
    if (dashboardPage) dashboardPage.style.display = 'flex';
}

// ========== ENSURE LOGIN PAGE DISPLAYS ON LOAD ==========
window.addEventListener('DOMContentLoaded', () => {
    const loginPage = document.getElementById('loginPage');
    const dashboardPage = document.getElementById('dashboardPage');
    
    if (loginPage) loginPage.style.display = 'flex';
    if (dashboardPage) dashboardPage.style.display = 'none';
    
    initializeDashboard();
});

// ========== INITIALIZE DASHBOARD ==========
function initializeDashboard() {
    try {
        // ========== PROFILE POPUP ==========
        const profileBtn = document.getElementById('profileBtn');
        const profilePopup = document.getElementById('profilePopup');
        const profilePopupOverlay = document.getElementById('profilePopupOverlay');
        const closeProfile = document.getElementById('closeProfile');

        function toggleProfilePopup() {
            if (profilePopup && profilePopupOverlay) {
                profilePopup.classList.toggle('active');
                profilePopupOverlay.classList.toggle('active');
            }
        }

        function closeProfilePopup() {
            if (profilePopup && profilePopupOverlay) {
                profilePopup.classList.remove('active');
                profilePopupOverlay.classList.remove('active');
            }
        }

        if (profileBtn) {
            profileBtn.addEventListener('click', toggleProfilePopup);
        }

        if (closeProfile) {
            closeProfile.addEventListener('click', closeProfilePopup);
        }

        if (profilePopupOverlay) {
            profilePopupOverlay.addEventListener('click', closeProfilePopup);
        }

        // ========== MENU TOGGLE ==========
        const menuToggle = document.getElementById('menuToggle');
        const sideMenu = document.getElementById('sideMenu');
        const overlay = document.getElementById('overlay');
        const closeMenu = document.getElementById('closeMenu');
        const searchBar = document.getElementById('searchBar');

        if (menuToggle) {
            menuToggle.addEventListener('click', () => {
                if (sideMenu) sideMenu.classList.add('active');
                if (overlay) overlay.classList.add('active');
                if (searchBar) searchBar.classList.add('visible');
                closeProfilePopup();
            });
        }

        if (overlay) {
            overlay.addEventListener('click', closeSidebar);
        }

        if (closeMenu) {
            closeMenu.addEventListener('click', closeSidebar);
        }

        function closeSidebar() {
            if (sideMenu) sideMenu.classList.remove('active');
            if (overlay) overlay.classList.remove('active');
            if (searchBar) searchBar.classList.remove('visible');
        }

        // ========== APP LAUNCHER BUTTON ==========
        const appLauncherBtn = document.querySelector('.app-launcher-btn');
        if (appLauncherBtn) {
            appLauncherBtn.addEventListener('click', () => {
                console.log('App Launcher clicked');
                // Add your app launcher functionality here
            });
        }

        // ========== MENU CATEGORY TOGGLE ==========
        const menuCategories = document.querySelectorAll('.menu-category');
        menuCategories.forEach(category => {
            category.classList.add('open');
            category.addEventListener('click', function() {
                const menuItems = this.nextElementSibling;
                if (menuItems && !menuItems.classList.contains('always-open')) {
                    this.classList.toggle('open');
                    menuItems.classList.toggle('hidden');
                }
            });
        });

        // ========== KEYBOARD SUPPORT ==========
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeSidebar();
                closeProfilePopup();
            }
        });

        // ========== TAB FUNCTIONALITY ==========
        const tabBtns = document.querySelectorAll('.tab-btn');
        if (tabBtns.length > 0) {
            tabBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    tabBtns.forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                });
            });

            // Make first tab active by default
            tabBtns[0].classList.add('active');
        }

        // ========== MENU ITEM CLICK ==========
        const menuItems = document.querySelectorAll('.menu-item');
        menuItems.forEach(item => {
            item.addEventListener('click', () => {
                console.log('Clicked:', item.textContent);
                closeSidebar();
            });
        });

        // ========== BUTTON INTERACTIONS ==========
        const refreshButtons = document.querySelectorAll('.refresh-btn');
        refreshButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const refreshBtn = e.target.closest('.refresh-btn');
                if (refreshBtn) {
                    refreshBtn.style.transform = 'rotate(360deg)';
                    setTimeout(() => {
                        refreshBtn.style.transform = 'rotate(0deg)';
                    }, 600);
                }
            });
        });

        // Add smooth transitions
        const style = document.createElement('style');
        style.textContent = `.refresh-btn { transition: transform 0.6s ease; }`;
        document.head.appendChild(style);

        console.log('SGT University ERP Portal Ready!');
    } catch (error) {
        console.error('Error initializing dashboard:', error);
    }
}
