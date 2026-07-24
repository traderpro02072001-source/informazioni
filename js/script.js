/* ==========================================================================
   PORTAL CIENTÍFICO VELOCITTS • JAVASCRIPT LOGIC
   Interatividade: Modo Escuro, Lightbox, Parallax, Timeline & Animações
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. MODO ESCURO / CLARO
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const themeIcon = document.getElementById('themeIcon');
  
  // Verificação de preferência salva ou do sistema
  const savedTheme = localStorage.getItem('itts_theme') || 
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

  function applyTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      themeIcon.className = 'fa-solid fa-sun';
      localStorage.setItem('itts_theme', 'dark');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
      themeIcon.className = 'fa-solid fa-moon';
      localStorage.setItem('itts_theme', 'light');
    }
  }

  applyTheme(savedTheme);

  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
  });

  // 2. MENU MOBILE TOGGLE
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navMenu = document.getElementById('navMenu');

  if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = mobileMenuBtn.querySelector('i');
      if (icon) {
        icon.className = navMenu.classList.contains('active') ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
      }
    });

    // Fechar menu ao clicar num link
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (icon) icon.className = 'fa-solid fa-bars';
      });
    });
  }

  // 3. PARALLAX NO HERO BANNER
  const heroImage = document.querySelector('.hero-bg-image');
  if (heroImage) {
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      if (scrolled < window.innerHeight) {
        heroImage.style.transform = `scale(${1.05 + scrolled * 0.0003}) translateY(${scrolled * 0.25}px)`;
      }
    });
  }

  // 4. ANIMAÇÕES DE REVELAÇÃO AO ROLAR (INTERSECTION OBSERVER)
  const fadeElements = document.querySelectorAll('.fade-in-element');
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observerInstance) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observerInstance.unobserve(entry.target);
      }
    });
  }, observerOptions);

  fadeElements.forEach(el => observer.observe(el));

  // 5. GALERIA COM FILTRO E MODAL LIGHTBOX
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  // Filtro da galeria
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      galleryItems.forEach(item => {
        if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
          item.style.display = 'block';
          item.style.animation = 'fadeIn 0.4s ease';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // Abertura do Lightbox
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const title = item.querySelector('.gallery-overlay-title');
      const tag = item.querySelector('.gallery-overlay-tag');

      if (img && lightboxModal && lightboxImg) {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt || 'Imagem Galeria';
        lightboxCaption.innerHTML = `<strong>${title ? title.textContent : ''}</strong><br><small style="color: var(--brand-gold-bright); font-family: var(--font-mono);">${tag ? tag.textContent : ''}</small>`;
        lightboxModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  // Fechamento do Lightbox
  if (lightboxClose && lightboxModal) {
    const closeLightbox = () => {
      lightboxModal.classList.remove('active');
      document.body.style.overflow = 'auto';
    };

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightboxModal.classList.contains('active')) {
        closeLightbox();
      }
    });
  }

  // 6. ACORDEÃO DE PERGUNTAS FREQUENTES (FAQ)
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach(btn => {
    btn.addEventListener('click', () => {
      const faqItem = btn.parentElement;
      const isActive = faqItem.classList.contains('active');

      // Fechar todos
      document.querySelectorAll('.faq-item').forEach(item => item.classList.remove('active'));

      // Abrir o atual se não estava ativo
      if (!isActive) {
        faqItem.classList.add('active');
      }
    });
  });

  // 7. FORMULÁRIO DE NEWSLETTER
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector('input[type="email"]');
      if (emailInput && emailInput.value) {
        const btn = newsletterForm.querySelector('button');
        const originalText = btn.innerHTML;

        btn.disabled = true;
        btn.innerHTML = '<i class="fa-solid fa-check"></i> Cadastrado com Sucesso!';
        btn.style.background = '#10B981';

        setTimeout(() => {
          emailInput.value = '';
          btn.disabled = false;
          btn.innerHTML = originalText;
          btn.style.background = '';
        }, 3500);
      }
    });
  }

  // 8. COMPARTILHAMENTO SOCIAL
  const shareButtons = document.querySelectorAll('.social-btn');
  shareButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const type = btn.getAttribute('data-share');
      const url = encodeURIComponent(window.location.href);
      const title = encodeURIComponent('Codorna Italiana e a Origem do VelocItts • Portal Científico');

      if (type === 'whatsapp') {
        window.open(`https://api.whatsapp.com/send?text=${title}%20${url}`, '_blank');
      } else if (type === 'twitter') {
        window.open(`https://twitter.com/intent/tweet?text=${title}&url=${url}`, '_blank');
      } else if (type === 'linkedin') {
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank');
      } else if (type === 'copy') {
        navigator.clipboard.writeText(window.location.href).then(() => {
          const originalText = btn.innerHTML;
          btn.innerHTML = '<i class="fa-solid fa-check"></i> Link Copiado!';
          setTimeout(() => {
            btn.innerHTML = originalText;
          }, 2000);
        });
      }
    });
  });

  // 9. BOTÃO VOLTAR AO TOPO
  const backToTopBtn = document.getElementById('backToTop');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.pageYOffset > 500) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
});
