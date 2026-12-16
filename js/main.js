/* ==========================================================================
   ZAID ALHELO - PORTFOLIO INTERACTION ENGINE
   Main application logic, UI state management, and animations
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // --------------------------------------------------------------------------
  // 1. DYNAMIC TYPING EFFECT (HERO)
  // --------------------------------------------------------------------------
  const typedTarget = document.getElementById('typed-output');
  const phrases = [
    'Flutter Apps for Android & iOS',
    'ASP.NET Core REST APIs & Services',
    'End-to-End Mobile + Backend Solutions',
    'Scalable Apps with C#, EF Core & SQL Server',
    'Clean Architecture with BLoC & Provider'
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 90;

  function typeEffect() {
    if (!typedTarget) return;

    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      typedTarget.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 45;
    } else {
      typedTarget.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 90;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
      isDeleting = true;
      typingSpeed = 1800; // Pause at end of phrase
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typingSpeed = 400; // Pause before typing new phrase
    }

    setTimeout(typeEffect, typingSpeed);
  }

  typeEffect();

  // --------------------------------------------------------------------------
  // 2. CURSOR SPOTLIGHT TRACKER
  // --------------------------------------------------------------------------
  const spotlight = document.querySelector('.cursor-spotlight');
  if (spotlight && window.innerWidth > 768) {
    window.addEventListener('mousemove', (e) => {
      spotlight.style.left = `${e.clientX}px`;
      spotlight.style.top = `${e.clientY}px`;
    });
  }

  // --------------------------------------------------------------------------
  // 3. NAVBAR SCROLL EFFECT & SCROLL SPY
  // --------------------------------------------------------------------------
  const navbar = document.querySelector('.navbar');
  const sections = document.querySelectorAll('section[id], #architecture');
  const navLinks = document.querySelectorAll('.nav-link');
  const backToTopBtn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Navbar background blur switch
    if (scrollY > 50) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }

    // Back to top button visibility
    if (scrollY > 400) {
      backToTopBtn?.classList.add('visible');
    } else {
      backToTopBtn?.classList.remove('visible');
    }

    // Scroll spy (uses viewport position so nested targets like #architecture work)
    let currentId = null;
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= 140) {
        currentId = section.getAttribute('id');
      }
    });

    if (currentId) {
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
      });
    }
  });

  backToTopBtn?.addEventListener('click', () => {
    window.soundFX?.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // --------------------------------------------------------------------------
  // 4. MOBILE NAVIGATION DRAWER
  // --------------------------------------------------------------------------
  const mobileToggle = document.querySelector('.mobile-toggle');
  const mobileDrawer = document.querySelector('.mobile-menu-drawer');
  const mobileLinks = document.querySelectorAll('.mobile-menu-drawer .nav-link');

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      window.soundFX?.playClick();
      const isActive = mobileDrawer.classList.toggle('active');
      mobileToggle.innerHTML = isActive 
        ? '<i class="fas fa-times"></i>' 
        : '<i class="fas fa-bars"></i>';
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('active');
        mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
      });
    });
  }

  // --------------------------------------------------------------------------
  // 5. AUDIO FEEDBACK TOGGLE
  // --------------------------------------------------------------------------
  const audioToggle = document.getElementById('audio-toggle');
  if (audioToggle) {
    audioToggle.addEventListener('click', () => {
      const isEnabled = window.soundFX?.toggle();
      audioToggle.innerHTML = isEnabled
        ? '<i class="fas fa-volume-high text-cyan"></i>'
        : '<i class="fas fa-volume-xmark"></i>';
      showToast(isEnabled ? 'Sound effects enabled 🔊' : 'Sound effects muted 🔇');
    });
  }

  // --------------------------------------------------------------------------
  // 6. PHONE SIMULATOR INTERACTIVE APP VIEWS
  // --------------------------------------------------------------------------
  const phoneTabs = document.querySelectorAll('.phone-tab-item');
  const phoneScreen = document.getElementById('phone-screen-content');

  const appData = {
    'hrms': {
      name: 'VOLT HRMS',
      subtitle: 'Flutter Mobile Application',
      avatar: 'HR',
      logo: 'assest/VoltHrms.png',
      content: `
        <div class="app-widget-card">
          <div class="widget-title">
            <span>Description</span>
          </div>
          <div class="app-desc-text">Cross-platform HRMS mobile app with attendance, leave management, and request workflows. Backend built with ASP.NET Core and C#.</div>
        </div>
        <div class="app-widget-card">
          <div class="widget-title">
            <span>Skills</span>
          </div>
          <div class="app-skill-tags">
            <span class="app-skill-tag">Flutter</span>
            <span class="app-skill-tag">Dart</span>
            <span class="app-skill-tag">C#</span>
            <span class="app-skill-tag">ASP.NET Core</span>
            <span class="app-skill-tag">REST APIs</span>
            <span class="app-skill-tag">EF Core</span>
            <span class="app-skill-tag">SQL Server</span>
            <span class="app-skill-tag">Git</span>
            <span class="app-skill-tag">API Integration</span>
          </div>
        </div>
      `
    },
    'clock': {
      name: 'VOLT CLOCK',
      subtitle: 'Attendance & Time-Tracking App',
      avatar: 'VC',
      logo: 'assest/VOLT%20Clock.png',
      content: `
        <div class="app-widget-card">
          <div class="widget-title">
            <span>Description</span>
          </div>
          <div class="app-desc-text">Mobile attendance and time-tracking app. APIs for employee clock-in and clock-out, plus maintenance and performance fixes.</div>
        </div>
        <div class="app-widget-card">
          <div class="widget-title">
            <span>Skills</span>
          </div>
          <div class="app-skill-tags">
            <span class="app-skill-tag">Flutter</span>
            <span class="app-skill-tag">Dart</span>
            <span class="app-skill-tag">C#</span>
            <span class="app-skill-tag">ASP.NET Core</span>
            <span class="app-skill-tag">REST APIs</span>
            <span class="app-skill-tag">SQL Server</span>
            <span class="app-skill-tag">EF Core</span>
            <span class="app-skill-tag">Git</span>
          </div>
        </div>
      `
    },
    'almudeer': {
      name: 'ALMUDEER HR',
      subtitle: 'Employee Self-Service App',
      avatar: 'AM',
      logo: 'assest/Almudeer.png',
      content: `
        <div class="app-widget-card">
          <div class="widget-title">
            <span>Description</span>
          </div>
          <div class="app-desc-text">Employee self-service HR app for leave, loans, complaints, reports, and approval workflows. Uses Supabase as the backend.</div>
        </div>
        <div class="app-widget-card">
          <div class="widget-title">
            <span>Skills</span>
          </div>
          <div class="app-skill-tags">
            <span class="app-skill-tag">Flutter</span>
            <span class="app-skill-tag">Dart</span>
            <span class="app-skill-tag">Supabase</span>
            <span class="app-skill-tag">PostgreSQL</span>
            <span class="app-skill-tag">Provider</span>
            <span class="app-skill-tag">REST APIs</span>
            <span class="app-skill-tag">MVC Architecture</span>
            <span class="app-skill-tag">Git</span>
          </div>
        </div>
      `
    },
    'noor-hr': {
      name: 'NOOR AL MAMZAR HR',
      subtitle: 'Patient Mobile Application',
      avatar: 'NM',
      logo: 'assest/Noor%20Almamzar%20HR.png',
      content: `
        <div class="app-widget-card">
          <div class="widget-title">
            <span>Description</span>
          </div>
          <div class="app-desc-text">Patient mobile app for Noor Al Mamzar Medical Center with appointment booking, online payment, and .NET backend integration.</div>
        </div>
        <div class="app-widget-card">
          <div class="widget-title">
            <span>Skills</span>
          </div>
          <div class="app-skill-tags">
            <span class="app-skill-tag">Flutter</span>
            <span class="app-skill-tag">Dart</span>
            <span class="app-skill-tag">BLoC</span>
            <span class="app-skill-tag">Cubit</span>
            <span class="app-skill-tag">.NET</span>
            <span class="app-skill-tag">REST APIs</span>
            <span class="app-skill-tag">API Integration</span>
            <span class="app-skill-tag">Git</span>
          </div>
        </div>
      `
    },
    'noor-doctors': {
      name: 'NOOR AL MAMZAR DOCTORS',
      subtitle: 'Doctors Mobile Application',
      avatar: 'ND',
      logo: 'assest/NOOR%20AL%20MAMZAR%20DOCTORS%20sc1.png',
      content: `
        <div class="app-widget-card">
          <div class="widget-title">
            <span>Description</span>
          </div>
          <div class="app-desc-text">Doctors mobile app for Noor Al Mamzar Medical Center with Firebase push notifications, notification handling, and .NET backend integration.</div>
        </div>
        <div class="app-widget-card">
          <div class="widget-title">
            <span>Skills</span>
          </div>
          <div class="app-skill-tags">
            <span class="app-skill-tag">Flutter</span>
            <span class="app-skill-tag">Dart</span>
            <span class="app-skill-tag">BLoC</span>
            <span class="app-skill-tag">Firebase FCM</span>
            <span class="app-skill-tag">.NET</span>
            <span class="app-skill-tag">REST APIs</span>
            <span class="app-skill-tag">JSON</span>
            <span class="app-skill-tag">Git</span>
          </div>
        </div>
      `
    },
    'aesthetic': {
      name: 'AMERICAN AESTHETIC MEDICAL CENTER HR',
      subtitle: 'HR Mobile Application',
      avatar: 'AA',
      logo: 'assest/AAMC%20HR.png',
      content: `
        <div class="app-widget-card">
          <div class="widget-title">
            <span>Description</span>
          </div>
          <div class="app-desc-text">HR mobile application built with Flutter, with backend integration, maintenance, and troubleshooting.</div>
        </div>
        <div class="app-widget-card">
          <div class="widget-title">
            <span>Skills</span>
          </div>
          <div class="app-skill-tags">
            <span class="app-skill-tag">Flutter</span>
            <span class="app-skill-tag">Dart</span>
            <span class="app-skill-tag">REST APIs</span>
            <span class="app-skill-tag">API Integration</span>
            <span class="app-skill-tag">Git</span>
          </div>
        </div>
      `
    }
  };

  phoneTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      window.soundFX?.playClick();
      phoneTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      const appKey = tab.getAttribute('data-app');
      const data = appData[appKey];

      if (data && phoneScreen) {
        // Smooth transition effect
        phoneScreen.style.opacity = '0';
        setTimeout(() => {
          const headerName = document.getElementById('phone-app-name');
          const headerSub = document.getElementById('phone-app-sub');
          const headerAvatar = document.getElementById('phone-app-avatar');

          if (headerName) headerName.textContent = data.name;
          if (headerSub) headerSub.textContent = data.subtitle;
          if (headerAvatar) {
            if (data.logo) {
              headerAvatar.innerHTML = `<img src="${data.logo}" alt="${data.name} logo" />`;
            } else {
              headerAvatar.textContent = data.avatar;
            }
          }

          phoneScreen.innerHTML = data.content;
          phoneScreen.style.opacity = '1';
        }, 150);
      }
    });
  });

  // Global handler for interactive clicks inside the phone mockup
  window.phoneAction = function (title, message) {
    window.soundFX?.playChime();
    showToast(`📱 ${title}: ${message}`);
  };

  // --------------------------------------------------------------------------
  // 8. CODE INSPECTOR TABS & SYNTAX SNIPPETS
  // --------------------------------------------------------------------------
  const codeTabs = document.querySelectorAll('.code-tab-btn');
  const codeContent = document.getElementById('code-inspector-content');

  const codeSnippets = {
    bloc: `<span class="token-comment">// Clean Architecture: BLoC State Management Pattern</span>
<span class="token-kw">class</span> <span class="token-class">AttendanceBloc</span> <span class="token-kw">extends</span> <span class="token-class">Bloc</span>&lt;<span class="token-class">AttendanceEvent</span>, <span class="token-class">AttendanceState</span>&gt; {
  <span class="token-kw">final</span> <span class="token-class">CheckInUseCase</span> _checkInUseCase;
  <span class="token-kw">final</span> <span class="token-class">BiometricService</span> _biometricService;

  <span class="token-class">AttendanceBloc</span>({
    <span class="token-annot">required</span> <span class="token-class">CheckInUseCase</span> checkInUseCase,
    <span class="token-annot">required</span> <span class="token-class">BiometricService</span> biometricService,
  }) : _checkInUseCase = checkInUseCase,
       _biometricService = biometricService,
       <span class="token-kw">super</span>(<span class="token-class">AttendanceInitialState</span>()) {
    
    <span class="token-func">on</span>&lt;<span class="token-class">TriggerBiometricCheckInEvent</span>&gt;(_onCheckIn);
  }

  <span class="token-kw">Future</span>&lt;<span class="token-kw">void</span>&gt; <span class="token-func">_onCheckIn</span>(
    <span class="token-class">TriggerBiometricCheckInEvent</span> event,
    <span class="token-class">Emitter</span>&lt;<span class="token-class">AttendanceState</span>&gt; emit,
  ) <span class="token-kw">async</span> {
    emit(<span class="token-class">AttendanceLoadingState</span>());
    <span class="token-kw">final</span> isAuth = <span class="token-kw">await</span> _biometricService.<span class="token-func">authenticate</span>();
    
    <span class="token-kw">if</span> (!isAuth) {
      emit(<span class="token-class">AttendanceFailureState</span>(message: <span class="token-str">"Biometric verification failed"</span>));
      <span class="token-kw">return</span>;
    }

    <span class="token-kw">final</span> result = <span class="token-kw">await</span> _checkInUseCase(<span class="token-class">CheckInParams</span>(time: <span class="token-class">DateTime</span>.<span class="token-func">now</span>()));
    result.<span class="token-func">fold</span>(
      (failure) =&gt; emit(<span class="token-class">AttendanceFailureState</span>(message: failure.message)),
      (record) =&gt; emit(<span class="token-class">AttendanceSuccessState</span>(record: record)),
    );
  }
}`,

    usecase: `<span class="token-comment">// Clean Architecture: Pure Domain Layer UseCase (Zero UI/Framework Dependencies)</span>
<span class="token-kw">abstract class</span> <span class="token-class">UseCase</span>&lt;<span class="token-class">Type</span>, <span class="token-class">Params</span>&gt; {
  <span class="token-kw">Future</span>&lt;<span class="token-class">Either</span>&lt;<span class="token-class">Failure</span>, <span class="token-class">Type</span>&gt;&gt; <span class="token-func">call</span>(<span class="token-class">Params</span> params);
}

<span class="token-kw">class</span> <span class="token-class">CheckInUseCase</span> <span class="token-kw">implements</span> <span class="token-class">UseCase</span>&lt;<span class="token-class">AttendanceRecord</span>, <span class="token-class">CheckInParams</span>&gt; {
  <span class="token-kw">final</span> <span class="token-class">AttendanceRepository</span> repository;

  <span class="token-class">CheckInUseCase</span>(<span class="token-kw">this</span>.repository);

  <span class="token-annot">@override</span>
  <span class="token-kw">Future</span>&lt;<span class="token-class">Either</span>&lt;<span class="token-class">Failure</span>, <span class="token-class">AttendanceRecord</span>&gt;&gt; <span class="token-func">call</span>(<span class="token-class">CheckInParams</span> params) <span class="token-kw">async</span> {
    <span class="token-kw">return await</span> repository.<span class="token-func">recordCheckIn</span>(params.time);
  }
}`,

    di: `<span class="token-comment">// Dependency Injection Setup with GetIt (Clean Architecture Inversion of Control)</span>
<span class="token-kw">final</span> sl = <span class="token-class">GetIt</span>.instance;

<span class="token-kw">Future</span>&lt;<span class="token-kw">void</span>&gt; <span class="token-func">initDependencyInjection</span>() <span class="token-kw">async</span> {
  <span class="token-comment">// 1. Blocs & State</span>
  sl.<span class="token-func">registerFactory</span>(() =&gt; <span class="token-class">AttendanceBloc</span>(
    checkInUseCase: sl(),
    biometricService: sl(),
  ));

  <span class="token-comment">// 2. Use Cases (Domain)</span>
  sl.<span class="token-func">registerLazySingleton</span>(() =&gt; <span class="token-class">CheckInUseCase</span>(sl()));

  <span class="token-comment">// 3. Repositories (Data Implementation)</span>
  sl.<span class="token-func">registerLazySingleton</span>&lt;<span class="token-class">AttendanceRepository</span>&gt;(() =&gt; 
    <span class="token-class">AttendanceRepositoryImpl</span>(remoteDataSource: sl(), localDataSource: sl())
  );

  <span class="token-comment">// 4. External Data Sources (REST API & Firebase)</span>
  sl.<span class="token-func">registerLazySingleton</span>&lt;<span class="token-class">AttendanceRemoteDataSource</span>&gt;(() =&gt; 
    <span class="token-class">AttendanceRemoteDataSourceImpl</span>(client: sl())
  );
}`
  };

  codeTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      window.soundFX?.playBeep();
      codeTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      const snippetKey = tab.getAttribute('data-snippet');
      if (codeSnippets[snippetKey] && codeContent) {
        codeContent.innerHTML = codeSnippets[snippetKey];
      }
    });
  });

  // --------------------------------------------------------------------------
  // 9. CV / RESUME MODAL & PRINT HANDLERS
  // --------------------------------------------------------------------------
  const cvModal = document.getElementById('cv-modal');
  const openCvBtns = document.querySelectorAll('.open-cv-modal');
  const closeCvBtn = document.getElementById('close-cv-modal');
  const printCvBtn = document.getElementById('print-cv-btn');

  openCvBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      window.soundFX?.playChime();
      cvModal?.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  closeCvBtn?.addEventListener('click', () => {
    window.soundFX?.playClick();
    cvModal?.classList.remove('active');
    document.body.style.overflow = '';
  });

  cvModal?.addEventListener('click', (e) => {
    if (e.target === cvModal) {
      cvModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  });

  printCvBtn?.addEventListener('click', () => {
    window.soundFX?.playClick();
    window.print();
  });

  // --------------------------------------------------------------------------
  // 9b. PROJECT DETAILS MODAL
  // --------------------------------------------------------------------------
  const projectModal = document.getElementById('project-modal');
  const closeProjectBtn = document.getElementById('close-project-modal');
  const projectModalTitle = document.getElementById('project-modal-title');
  const projectModalTagline = document.getElementById('project-modal-tagline');
  const projectModalDesc = document.getElementById('project-modal-desc');
  const projectModalSkills = document.getElementById('project-modal-skills');
  const projectModalLogo = document.getElementById('project-modal-logo');
  const projectModalScreens = document.getElementById('project-modal-screens');
  const projectModalScreensSection = document.getElementById('project-modal-screens-section');

  function closeProjectModal() {
    projectModal?.classList.remove('active');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.project-details-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const card = btn.closest('.project-card');
      if (!card || !projectModal) return;

      const title = card.querySelector('.project-title')?.textContent.trim() || '';
      const tagline = card.querySelector('.project-tagline')?.textContent.trim() || '';
      const bullets = card.querySelector('.project-bullets');
      const stack = card.querySelector('.project-tech-stack');

      projectModalTitle.textContent = title;
      projectModalTagline.textContent = tagline;
      projectModalDesc.innerHTML = bullets ? bullets.innerHTML : '';
      projectModalSkills.innerHTML = stack ? stack.innerHTML : '';

      const logoImg = card.querySelector('.project-logo');
      if (projectModalLogo) {
        if (logoImg) {
          projectModalLogo.src = logoImg.getAttribute('src');
          projectModalLogo.alt = title + ' logo';
          projectModalLogo.style.display = '';
        } else {
          projectModalLogo.removeAttribute('src');
          projectModalLogo.style.display = 'none';
        }
      }

      const screens = (card.getAttribute('data-screens') || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      if (projectModalScreens) {
        projectModalScreens.innerHTML = screens
          .map((src) => `<img src="${src}" alt="${title} screenshot" loading="lazy" />`)
          .join('');
      }
      if (projectModalScreensSection) {
        projectModalScreensSection.style.display = screens.length ? '' : 'none';
      }

      window.soundFX?.playChime();
      projectModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  closeProjectBtn?.addEventListener('click', () => {
    window.soundFX?.playClick();
    closeProjectModal();
  });

  projectModal?.addEventListener('click', (e) => {
    if (e.target === projectModal) {
      closeProjectModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectModal?.classList.contains('active')) {
      closeProjectModal();
    }
  });

  // --------------------------------------------------------------------------
  // 10. COPY TO CLIPBOARD SYSTEM
  // --------------------------------------------------------------------------
  const copyButtons = document.querySelectorAll('[data-copy]');
  copyButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.getAttribute('data-copy');
      if (textToCopy) {
        navigator.clipboard.writeText(textToCopy).then(() => {
          window.soundFX?.playChime();
          showToast(`📋 Copied: ${textToCopy}`);
        }).catch(() => {
          showToast('Failed to copy to clipboard');
        });
      }
    });
  });

  // --------------------------------------------------------------------------
  // 12. TOAST NOTIFICATION SYSTEM
  // --------------------------------------------------------------------------
  function showToast(message) {
    const toastContainer = document.getElementById('toast-container');
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fas fa-circle-check"></i> <span>${message}</span>`;
    toastContainer.appendChild(toast);

    // Trigger animation
    setTimeout(() => toast.classList.add('show'), 50);

    // Auto remove after 3.5s
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, 3500);
  }

  window.showToast = showToast;

  // --------------------------------------------------------------------------
  // 13. INTERSECTION OBSERVER SCROLL REVEALS
  // --------------------------------------------------------------------------
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Unobserve once animated
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach((el) => revealObserver.observe(el));
});
