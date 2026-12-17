(() => {
    const root = document.documentElement;
    const themeToggle = document.getElementById('themeToggle');
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    const nav = document.querySelector('.navbar');
    const menuToggle = document.querySelector('.nav-toggle');
    const navList = document.getElementById('main-nav');
    function renderTheme() {
        const light = root.dataset.theme === 'light';
        if(themeToggle){
            themeToggle.innerHTML = light ? '<i class="fa-solid fa-moon" aria-hidden="true"></i><span>Dark</span>' : '<i class="fa-solid fa-sun" aria-hidden="true"></i><span>Light</span>';
            themeToggle.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
        }
        if(metaTheme) metaTheme.content = light ? '#f5f8fc' : '#0b1423';
    }
    themeToggle?.addEventListener('click', () => {
        root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
        try { localStorage.setItem('wn-theme', root.dataset.theme); } catch {}
        renderTheme();
    });
    renderTheme();
    function closeMenu(){
        nav?.classList.remove('nav-open');
        menuToggle?.setAttribute('aria-expanded','false');
        menuToggle?.setAttribute('aria-label','Open menu');
    }
    menuToggle?.addEventListener('click', () => {
        const opened = nav.classList.toggle('nav-open');
        menuToggle.setAttribute('aria-expanded', String(opened));
        menuToggle.setAttribute('aria-label', opened ? 'Close menu' : 'Open menu');
    });
    navList?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', e => { if(e.key === 'Escape') closeMenu(); });
    document.addEventListener('click', e => { if(nav && !nav.contains(e.target)) closeMenu(); });
    const topBtn = document.getElementById('backToTop');
    function onScroll(){ if(topBtn) topBtn.hidden = window.scrollY < 500; }
    window.addEventListener('scroll', onScroll, {passive:true}); onScroll();
    topBtn?.addEventListener('click', () => window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
    const year = document.getElementById('year'); if(year) year.textContent = new Date().getFullYear();
    const copy = document.getElementById('copyEmail');
    copy?.addEventListener('click', async () => {
        const feedback = document.getElementById('copyFeedback');
        try { await navigator.clipboard.writeText('willyyy601@gmail.com'); feedback.textContent = 'Email address copied.'; }
        catch { feedback.textContent = 'Copy this address: willyyy601@gmail.com'; }
    });
    if('IntersectionObserver' in window && navList){
        const links = [...navList.querySelectorAll('a[href^="#"]')];
        const observer = new IntersectionObserver(entries => {
            for(const entry of entries){
                if(!entry.isIntersecting) continue;
                links.forEach(link => {
                    if(link.hash === '#'+entry.target.id) link.setAttribute('aria-current','location');
                    else link.removeAttribute('aria-current');
                });
            }
        },{rootMargin:'-20% 0px -55% 0px'});
        links.forEach(link => { const section = document.getElementById(link.hash.slice(1)); if(section) observer.observe(section); });
    }
})();
