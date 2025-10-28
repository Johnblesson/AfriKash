  // Modal helpers
    function openModal(id){
      document.getElementById(id).classList.add('open');
      document.getElementById(id).setAttribute('aria-hidden','false');
    }
    function closeModal(id){
      const el = document.getElementById(id);
      el.classList.remove('open');
      el.setAttribute('aria-hidden','true');
    }

    document.getElementById('openLogin').addEventListener('click', ()=> openModal('modalLogin'));
    document.getElementById('openSignup').addEventListener('click', ()=> openModal('modalSignup'));
    document.getElementById('ctaLoan').addEventListener('click', ()=> openModal('modalSignup'));
    document.getElementById('applyBtn')?.addEventListener('click', ()=> openModal('modalSignup'));

    // Simple FAQ toggle
    document.querySelectorAll('.faq-item').forEach(item=>{
      item.addEventListener('click', ()=>{
        const open = item.classList.toggle('open');
        item.querySelector('p').style.display = open ? 'block' : 'none';
      });
      if(item.hasAttribute('data-open')) {
        item.classList.add('open');
        item.querySelector('p').style.display = 'block';
      }
    });

    // Fake login/signup to demo success rendering
    function fakeLogin(){
      closeModal('modalLogin');
      alert('Logged in (demo) — you would now be redirected to a secure dashboard.');
    }
    function fakeSignup(){
      closeModal('modalSignup');
      alert('Application started (demo). A verification SMS would be sent in a real app.');
    }

    // Accessibility: close modals with escape
    document.addEventListener('keydown', (e)=>{
      if(e.key === 'Escape'){ ['modalLogin','modalSignup'].forEach(id=> closeModal(id)); }
    });

    // Theme toggle
    const themeBtn = document.getElementById('themeToggle');
    const root = document.documentElement;

    const savedTheme = localStorage.getItem('theme');
    if(savedTheme) root.classList.toggle('light', savedTheme === 'light');

    themeBtn.addEventListener('click', () => {
      root.classList.toggle('light');
      const activeTheme = root.classList.contains('light') ? 'light' : 'dark';
      localStorage.setItem('theme', activeTheme);
      themeBtn.textContent = activeTheme === 'light' ? '🌙' : '☀️';
    });

    themeBtn.textContent = root.classList.contains('light') ? '🌙' : '☀️';