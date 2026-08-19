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
    'Flutter & Dart Specialist',
    'Clean Architecture & BLoC Expert',
    'Full-Stack Software Engineer',
    'Mobile UI/UX & 60fps Engineer',
    'Enterprise HRMS Solutions Builder'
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
  const sections = document.querySelectorAll('section[id]');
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

    // Scroll spy
    sections.forEach((section) => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 120;
      const sectionId = section.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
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
    hrms: {
      name: 'Volt HRMS Enterprise',
      subtitle: 'Attendance & Biometrics Live',
      avatar: 'HR',
      content: `
        <div class="app-widget-card highlight">
          <div class="widget-title">
            <span>Today's Shift</span>
            <span class="widget-tag">LIVE BLoC</span>
          </div>
          <div class="widget-stat">08:45 AM</div>
          <div class="widget-subtext">Verified Biometric Check-in • On Time</div>
        </div>
        <div class="app-action-grid">
          <div class="app-action-btn" onclick="phoneAction('Clock Out Recorded', 'HRMS attendance logged successfully')">
            <i class="fas fa-fingerprint"></i>
            <span>Biometric</span>
          </div>
          <div class="app-action-btn" onclick="phoneAction('Leave Requested', 'Workflow routed to department head')">
            <i class="fas fa-calendar-check"></i>
            <span>Leave Req</span>
          </div>
          <div class="app-action-btn" onclick="phoneAction('Payroll Sync', 'Decrypted secure paystub generated')">
            <i class="fas fa-file-invoice-dollar"></i>
            <span>Payroll</span>
          </div>
        </div>
        <div class="app-widget-card">
          <div class="widget-title">
            <span>Enterprise BLoC State</span>
            <span class="widget-tag" style="background: rgba(16, 185, 129, 0.2); color: #34D399;">Connected</span>
          </div>
          <div class="widget-subtext" style="font-family: var(--font-mono); font-size: 0.65rem; color: #38BDF8;">
            AttendanceState.verified(userId: "EMP_9042", offlineSync: true)
          </div>
        </div>
      `
    },
    almudeer: {
      name: 'Almudeer Operations',
      subtitle: 'Firebase Real-Time Cloud Sync',
      avatar: 'AM',
      content: `
        <div class="app-widget-card highlight" style="background: linear-gradient(135deg, rgba(168, 85, 247, 0.15), rgba(0, 210, 255, 0.15)); border-color: rgba(168, 85, 247, 0.3);">
          <div class="widget-title">
            <span>Cloud Sync Rate</span>
            <span class="widget-tag" style="background: rgba(168, 85, 247, 0.2); color: #C084FC;">99.9%</span>
          </div>
          <div class="widget-stat" style="color: #C084FC;">2,450+ Ops</div>
          <div class="widget-subtext">Realtime Firestore Streams Active</div>
        </div>
        <div class="app-action-grid">
          <div class="app-action-btn" onclick="phoneAction('Cloud Storage Upload', 'Asset uploaded with tokenized URL')">
            <i class="fas fa-cloud-arrow-up" style="color: #C084FC;"></i>
            <span>Cloud Upload</span>
          </div>
          <div class="app-action-btn" onclick="phoneAction('Push Broadcast', 'FCM push sent to 12 active managers')">
            <i class="fas fa-bell" style="color: #C084FC;"></i>
            <span>Broadcast</span>
          </div>
          <div class="app-action-btn" onclick="phoneAction('Auth Verified', 'JWT Session refreshed securely')">
            <i class="fas fa-shield-halved" style="color: #C084FC;"></i>
            <span>Auth Rule</span>
          </div>
        </div>
        <div class="app-widget-card">
          <div class="widget-title">
            <span>Backend Integration</span>
            <span class="widget-tag" style="background: rgba(0, 210, 255, 0.2); color: #38BDF8;">REST + Socket</span>
          </div>
          <div class="widget-subtext">Zero latency data pipeline with offline SQLite cache fallback.</div>
        </div>
      `
    },
    noor: {
      name: 'Noor Al Mamzar Suite',
      subtitle: 'Pixel-Perfect 60fps Flutter UI',
      avatar: 'NM',
      content: `
        <div class="app-widget-card highlight" style="background: linear-gradient(135deg, rgba(16, 185, 129, 0.15), rgba(0, 210, 255, 0.15)); border-color: rgba(16, 185, 129, 0.3);">
          <div class="widget-title">
            <span>Rendering Speed</span>
            <span class="widget-tag" style="background: rgba(16, 185, 129, 0.2); color: #34D399;">60 FPS</span>
          </div>
          <div class="widget-stat" style="color: #34D399;">0 UI Drops</div>
          <div class="widget-subtext">Figma to Pixel-Perfect Flutter Widgets</div>
        </div>
        <div class="app-action-grid">
          <div class="app-action-btn" onclick="phoneAction('Custom Animation Triggered', 'Smooth 60fps implicit physics curve')">
            <i class="fas fa-wand-magic-sparkles" style="color: #34D399;"></i>
            <span>Motion UI</span>
          </div>
          <div class="app-action-btn" onclick="phoneAction('REST Endpoint Called', 'Cached response returned in 18ms')">
            <i class="fas fa-network-wired" style="color: #34D399;"></i>
            <span>API Layer</span>
          </div>
          <div class="app-action-btn" onclick="phoneAction('Responsive Rebuild', 'Adapted for tablet/phone viewport dynamically')">
            <i class="fas fa-expand" style="color: #34D399;"></i>
            <span>Adaptive</span>
          </div>
        </div>
        <div class="app-widget-card">
          <div class="widget-title">
            <span>Design System</span>
            <span class="widget-tag" style="background: rgba(0, 210, 255, 0.2); color: #38BDF8;">Reusable</span>
          </div>
          <div class="widget-subtext">Modular atomic components with zero redundant rendering.</div>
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
          if (headerAvatar) headerAvatar.textContent = data.avatar;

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
  // 7. PROJECTS FILTER
  // --------------------------------------------------------------------------
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      window.soundFX?.playClick();
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue || category.includes(filterValue)) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });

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
  // 11. CONTACT FORM HANDLER
  // --------------------------------------------------------------------------
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;

      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending message...';
      submitBtn.disabled = true;

      setTimeout(() => {
        window.soundFX?.playChime();
        showToast('🚀 Message sent successfully! Zaid will respond promptly.');
        contactForm.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      }, 1200);
    });
  }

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
