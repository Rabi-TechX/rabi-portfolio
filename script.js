/* ==========================================================================
   RABI KANT JHA — FUTURISTIC PORTFOLIO SCRIPT
   Interactive 3D Engine, GSAP Animations, Web Audio Synth, Custom Cursor & Terminal
   ========================================================================== */

(function () {
  'use strict';

  // --- STATE & UTILS ---
  const state = {
    soundEnabled: false,
    activeSection: 'home',
    audioCtx: null,
    cursor: { x: window.innerWidth / 2, y: window.innerHeight / 2, targetX: window.innerWidth / 2, targetY: window.innerHeight / 2 },
    isMobile: window.innerWidth <= 768
  };

  // --- WEB AUDIO API HIGH-TECH SOUND SYNTHESIZER ---
  function initAudio() {
    if (!state.audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        state.audioCtx = new AudioContext();
      }
    }
    if (state.audioCtx && state.audioCtx.state === 'suspended') {
      state.audioCtx.resume();
    }
  }

  function playSound(type) {
    if (!state.soundEnabled || !state.audioCtx) return;

    try {
      const now = state.audioCtx.currentTime;
      const osc = state.audioCtx.createOscillator();
      const gain = state.audioCtx.createGain();

      osc.connect(gain);
      gain.connect(state.audioCtx.destination);

      if (type === 'hover') {
        // High-tech subtle blip
        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, now);
        osc.frequency.exponentialRampToValueAtTime(1320, now + 0.04);
        gain.gain.setValueAtTime(0.015, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
        osc.start(now);
        osc.stop(now + 0.04);
      } else if (type === 'click') {
        // Futuristic snap
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(1400, now);
        osc.frequency.exponentialRampToValueAtTime(440, now + 0.07);
        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);
        osc.start(now);
        osc.stop(now + 0.07);
      } else if (type === 'success') {
        // Cyber chord
        const notes = [523.25, 659.25, 783.99, 1046.50];
        notes.forEach((freq, idx) => {
          const o = state.audioCtx.createOscillator();
          const g = state.audioCtx.createGain();
          o.connect(g);
          g.connect(state.audioCtx.destination);
          o.type = 'sine';
          o.frequency.setValueAtTime(freq, now + idx * 0.04);
          g.gain.setValueAtTime(0.02, now + idx * 0.04);
          g.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.04 + 0.3);
          o.start(now + idx * 0.04);
          o.stop(now + idx * 0.04 + 0.3);
        });
      }
    } catch (e) {
      console.warn('Audio playback error', e);
    }
  }

  // --- TOAST NOTIFICATIONS ---
  function showToast(message) {
    const toast = document.getElementById('toast-notice');
    const toastMsg = document.getElementById('toast-message');
    if (!toast || !toastMsg) return;

    toastMsg.textContent = message;
    toast.classList.add('show');
    playSound('success');

    if (window.toastTimeout) clearTimeout(window.toastTimeout);
    window.toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 3800);
  }

  // --- CINEMATIC PRELOADER ---
  function initPreloader() {
    const preloader = document.getElementById('preloader');
    const counter = document.getElementById('loader-counter');
    const bar = document.getElementById('loader-bar-fill');
    if (!preloader) return;

    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 8) + 4;
      if (progress > 100) progress = 100;

      if (counter) counter.textContent = `${progress}%`;
      if (bar) bar.style.width = `${progress}%`;

      if (progress === 100) {
        clearInterval(interval);
        setTimeout(() => {
          preloader.classList.add('loaded');
          startHeroAnimations();
          playSound('success');
        }, 500);
      }
    }, 45);
  }

  // --- THREE.JS INTERACTIVE 3D BACKGROUND ---
  function initThreeJS() {
    const canvas = document.getElementById('webgl-canvas');
    if (!canvas || typeof THREE === 'undefined') return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 25;

    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // 1. Star / Particle Constellation Field
    const particleCount = state.isMobile ? 350 : 800;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const cyanColor = new THREE.Color(0x00d9ff);
    const blueColor = new THREE.Color(0x0066ff);
    const whiteColor = new THREE.Color(0xffffff);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 80;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 80;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 60;

      const mixedColor = Math.random() > 0.6 ? cyanColor : Math.random() > 0.3 ? blueColor : whiteColor;
      colors[i * 3] = mixedColor.r;
      colors[i * 3 + 1] = mixedColor.g;
      colors[i * 3 + 2] = mixedColor.b;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Particle Texture Generator
    const createParticleTexture = () => {
      const c = document.createElement('canvas');
      c.width = 32;
      c.height = 32;
      const ctx = c.getContext('2d');
      const grad = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
      grad.addColorStop(0, 'rgba(255,255,255,1)');
      grad.addColorStop(0.3, 'rgba(0,217,255,0.8)');
      grad.addColorStop(1, 'rgba(0,102,255,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 32, 32);
      return new THREE.CanvasTexture(c);
    };

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.9,
      map: createParticleTexture(),
      transparent: true,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const particleMesh = new THREE.Points(geometry, particleMaterial);
    scene.add(particleMesh);

    // 2. Futuristic Floating Wireframe Icosahedron (Cyber Nexus)
    const icosahedronGeo = new THREE.IcosahedronGeometry(7, 1);
    const wireframeMat = new THREE.MeshBasicMaterial({
      color: 0x00d9ff,
      wireframe: true,
      transparent: true,
      opacity: 0.22
    });
    const icosahedron = new THREE.Mesh(icosahedronGeo, wireframeMat);
    icosahedron.position.set(12, 0, -5);
    scene.add(icosahedron);

    // Inner glowing sphere core
    const coreGeo = new THREE.SphereGeometry(3.5, 16, 16);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x0066ff,
      wireframe: true,
      transparent: true,
      opacity: 0.15
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    icosahedron.add(coreMesh);

    // Orbiting Cyber Ring
    const ringGeo = new THREE.TorusGeometry(9, 0.05, 16, 100);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x00d9ff,
      transparent: true,
      opacity: 0.4
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 3;
    icosahedron.add(ringMesh);

    // Mouse movement response
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    window.addEventListener('mousemove', (e) => {
      mouseX = (e.clientX - window.innerWidth / 2) * 0.001;
      mouseY = (e.clientY - window.innerHeight / 2) * 0.001;
    });

    // Handle Resize
    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // Animation Loop
    let clock = new THREE.Clock();
    const animate = () => {
      requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Smooth camera lerp
      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      particleMesh.rotation.y = elapsedTime * 0.03 + targetX * 0.5;
      particleMesh.rotation.x = elapsedTime * 0.015 + targetY * 0.5;

      icosahedron.rotation.y = elapsedTime * 0.25;
      icosahedron.rotation.x = elapsedTime * 0.15;
      ringMesh.rotation.z = elapsedTime * 0.5;

      // Adjust position for smaller screens
      if (window.innerWidth <= 992) {
        icosahedron.position.set(0, -6, -8);
      } else {
        icosahedron.position.set(12, 0, -5);
      }

      renderer.render(scene, camera);
    };

    animate();
  }

  // --- CUSTOM GLOWING CURSOR WITH FLUID DYNAMICS ---
  function initCursor() {
    const dot = document.querySelector('.cursor-dot');
    const glow = document.querySelector('.cursor-glow');
    if (!dot || !glow || state.isMobile) return;

    window.addEventListener('mousemove', (e) => {
      state.cursor.x = e.clientX;
      state.cursor.y = e.clientY;
      dot.style.transform = `translate(${state.cursor.x}px, ${state.cursor.y}px)`;
    });

    const renderCursorGlow = () => {
      state.cursor.targetX += (state.cursor.x - state.cursor.targetX) * 0.18;
      state.cursor.targetY += (state.cursor.y - state.cursor.targetY) * 0.18;
      glow.style.transform = `translate(${state.cursor.targetX}px, ${state.cursor.targetY}px)`;
      requestAnimationFrame(renderCursorGlow);
    };
    renderCursorGlow();

    // Hover interactive state
    const interactiveElements = document.querySelectorAll('a, button, [data-magnetic], .interactive, input, textarea, .skill-card, .pillar-card');
    interactiveElements.forEach((el) => {
      el.addEventListener('mouseenter', () => {
        glow.classList.add('hovered');
        playSound('hover');
      });
      el.addEventListener('mouseleave', () => {
        glow.classList.remove('hovered');
      });
      el.addEventListener('mousedown', () => {
        glow.classList.add('clicked');
        playSound('click');
      });
      el.addEventListener('mouseup', () => {
        glow.classList.remove('clicked');
      });
    });
  }

  // --- MAGNETIC BUTTONS & ELEMENTS ---
  function initMagneticElements() {
    if (state.isMobile) return;

    const magnetics = document.querySelectorAll('[data-magnetic]');
    magnetics.forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        el.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
      });

      el.addEventListener('mouseleave', () => {
        el.style.transform = `translate(0px, 0px)`;
        el.style.transition = 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
      });

      el.addEventListener('mouseenter', () => {
        el.style.transition = 'none';
      });
    });
  }

  // --- 3D TILT EFFECT ON CARDS ---
  function init3DTilt() {
    if (state.isMobile) return;

    const tiltCards = document.querySelectorAll('[data-tilt]');
    tiltCards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -8;
        const rotateY = ((x - centerX) / centerX) * 8;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)`;
        card.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
      });

      card.addEventListener('mouseenter', () => {
        card.style.transition = 'none';
      });
    });
  }

  // --- ROTATING TITLES IN HERO ---
  function initRotatingTitles() {
    const items = document.querySelectorAll('.rotating-item');
    if (!items.length) return;

    let currentIndex = 0;
    setInterval(() => {
      items[currentIndex].classList.remove('active');
      currentIndex = (currentIndex + 1) % items.length;
      items[currentIndex].classList.add('active');
    }, 2800);
  }

  // --- NAVIGATION SLIDER & ACTIVE TRACKING ---
  function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-links .nav-link');
    const slider = document.querySelector('.nav-slider');
    const header = document.querySelector('.site-header');

    function updateSlider(targetLink) {
      if (!slider || !targetLink) return;
      slider.style.width = `${targetLink.offsetWidth}px`;
      slider.style.left = `${targetLink.offsetLeft}px`;
    }

    // Initialize slider position
    const activeLink = document.querySelector('.nav-links .nav-link.active') || navLinks[0];
    if (activeLink) {
      setTimeout(() => updateSlider(activeLink), 200);
    }

    navLinks.forEach((link) => {
      link.addEventListener('click', (e) => {
        navLinks.forEach((l) => l.classList.remove('active'));
        link.classList.add('active');
        updateSlider(link);
      });
    });

    // Scroll header blur
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header?.classList.add('scrolled');
      } else {
        header?.classList.remove('scrolled');
      }
    });

    // Active Section Intersection Observer
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            const correspondingLink = document.querySelector(`.nav-links .nav-link[href="#${id}"]`);
            if (correspondingLink) {
              navLinks.forEach((l) => l.classList.remove('active'));
              correspondingLink.classList.add('active');
              updateSlider(correspondingLink);
            }
          }
        });
      },
      { threshold: 0.35 }
    );

    sections.forEach((sec) => observer.observe(sec));

    // Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const mobileOverlay = document.querySelector('.mobile-nav-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-nav-overlay .nav-link');

    if (mobileBtn && mobileOverlay) {
      mobileBtn.addEventListener('click', () => {
        mobileBtn.classList.toggle('active');
        mobileOverlay.classList.toggle('open');
      });

      mobileLinks.forEach((link) => {
        link.addEventListener('click', () => {
          mobileBtn.classList.remove('active');
          mobileOverlay.classList.remove('open');
        });
      });
    }

    // Audio Toggle Button
    const audioBtn = document.querySelector('.audio-toggle-btn');
    if (audioBtn) {
      audioBtn.addEventListener('click', () => {
        initAudio();
        state.soundEnabled = !state.soundEnabled;
        audioBtn.classList.toggle('sound-on', state.soundEnabled);
        const icon = audioBtn.querySelector('i');
        if (icon) {
          icon.setAttribute('data-lucide', state.soundEnabled ? 'volume-2' : 'volume-x');
          if (window.lucide) window.lucide.createIcons();
        }
        showToast(state.soundEnabled ? 'Audio Effects Enabled' : 'Audio Effects Muted');
      });
    }
  }

  // --- GSAP & SCROLLTRIGGER ANIMATIONS ---
  function startHeroAnimations() {
    if (typeof gsap === 'undefined') return;

    const tl = gsap.timeline();

    tl.from('.hero-eyebrow', { opacity: 0, y: 20, duration: 0.7, ease: 'power3.out' })
      .from('.hero-title-greeting', { opacity: 0, y: 20, duration: 0.6, ease: 'power3.out' }, '-=0.4')
      .from('.hero-name', { opacity: 0, y: 40, duration: 1, ease: 'power4.out' }, '-=0.3')
      .from('.hero-rotating-roles', { opacity: 0, y: 20, duration: 0.6, ease: 'power3.out' }, '-=0.5')
      .from('.hero-description', { opacity: 0, y: 20, duration: 0.7, ease: 'power3.out' }, '-=0.4')
      .from('.hero-actions', { opacity: 0, y: 20, duration: 0.6, ease: 'power3.out' }, '-=0.4')
      .from('.hero-metrics .metric-item', { opacity: 0, y: 25, duration: 0.6, stagger: 0.1, ease: 'power3.out' }, '-=0.3')
      .from('.hero-visual-card', { opacity: 0, scale: 0.9, duration: 1, ease: 'power3.out' }, '-=0.8');

    // ScrollTrigger for sections (immediateRender: false ensures cards are never stuck invisible)
    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);

      const scrollReveal = (targets, triggerEl, staggerVal = 0) => {
        gsap.from(targets, {
          scrollTrigger: {
            trigger: triggerEl,
            start: 'top 95%',
            once: true
          },
          immediateRender: false,
          opacity: 0,
          y: 30,
          stagger: staggerVal,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'opacity,transform'
        });
      };

      gsap.utils.toArray('.section-header').forEach((header) => {
        scrollReveal(header, header);
      });

      scrollReveal('.pillar-card', '.pillars-grid', 0.12);
      scrollReveal('.about-focus-panel', '.about-focus-panel');
      scrollReveal('.skill-card', '.skills-grid', 0.1);
      scrollReveal('.education-card', '.education-card');
      scrollReveal('.sprint-card', '.sprints-grid', 0.12);

      ScrollTrigger.refresh();
    }
  }

  // --- SKILLS FILTER TABS ---
  function initSkillsFilter() {
    const filterBtns = document.querySelectorAll('.skill-filter-btn');
    const skillCards = document.querySelectorAll('.skill-card');

    // Default: show all technologies immediately
    skillCards.forEach((card) => {
      card.style.display = 'flex';
      card.style.opacity = '1';
    });

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const category = btn.getAttribute('data-filter');

        skillCards.forEach((card) => {
          const cardCategory = card.getAttribute('data-category');
          if (category === 'all' || cardCategory === category) {
            card.style.display = 'flex';
            if (typeof gsap !== 'undefined') {
              gsap.fromTo(card, { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1, duration: 0.4, clearProps: 'transform' });
            } else {
              card.style.opacity = '1';
            }
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // --- INTERACTIVE DEVELOPER TERMINAL ---
  function initInteractiveTerminal() {
    const input = document.getElementById('term-input');
    const screen = document.getElementById('term-screen');
    const quickCmds = document.querySelectorAll('.quick-cmd-btn');
    if (!input || !screen) return;

    const commands = {
      help: 'Available commands: <span class="term-highlight">about</span>, <span class="term-highlight">skills</span>, <span class="term-highlight">education</span>, <span class="term-highlight">leetcode</span>, <span class="term-highlight">github</span>, <span class="term-highlight">contact</span>, <span class="term-highlight">status</span>, <span class="term-highlight">clear</span>',
      about: 'Rabi Kant Jha | 3rd Year B.Tech CSE Student @ Parul Institute of Technology. Passionate about problem-solving, clean code & continuous learning.',
      skills: 'Core Stack: <span class="term-success">Java, Python, JavaScript, HTML5, CSS3, SQL (Basic)</span>. Continuously expanding algorithms and engineering skills.',
      education: 'Parul Institute of Technology — B.Tech Computer Science & Engineering (3rd Year | 5th Semester).',
      leetcode: 'LeetCode Profile: <a href="https://leetcode.com/u/Rabijha_69/" target="_blank" class="term-highlight">https://leetcode.com/u/Rabijha_69/</a> (Active Problem Solving)',
      github: 'GitHub Profile: <a href="https://github.com/Rabi-TechX" target="_blank" class="term-highlight">https://github.com/Rabi-TechX</a> (Explore Repositories & Commits)',
      contact: 'Email: <a href="mailto:jharabi642@gmail.com" class="term-highlight">jharabi642@gmail.com</a> | Connect on GitHub / LeetCode. Ready for developer opportunities!',
      status: '<span class="term-success">● SYSTEM ONLINE</span> | Academic Semester: 5th | Focus: Data Structures, OOP, Software Fundamentals',
      clear: 'CLEAR_SCREEN'
    };

    function executeCommand(cmd) {
      const cleanCmd = cmd.trim().toLowerCase();
      if (!cleanCmd) return;

      if (cleanCmd === 'clear') {
        screen.innerHTML = '';
        return;
      }

      const inputRow = document.createElement('div');
      inputRow.className = 'term-output-line';
      inputRow.innerHTML = `<span class="term-prompt">rabi@portfolio:~$</span> <span>${cleanCmd}</span>`;
      screen.appendChild(inputRow);

      const responseRow = document.createElement('div');
      responseRow.className = 'term-output-line';

      if (commands[cleanCmd]) {
        responseRow.innerHTML = commands[cleanCmd];
      } else {
        responseRow.innerHTML = `<span class="term-warning">Command not recognized: "${cleanCmd}". Type "<span class="term-highlight">help</span>" for options.</span>`;
      }
      screen.appendChild(responseRow);
      screen.scrollTop = screen.scrollHeight;
      playSound('click');
    }

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const cmd = input.value;
        input.value = '';
        executeCommand(cmd);
      }
    });

    quickCmds.forEach((btn) => {
      btn.addEventListener('click', () => {
        const cmd = btn.getAttribute('data-cmd');
        if (cmd) executeCommand(cmd);
      });
    });
  }

  // --- CONTACT FORM & COPY TO CLIPBOARD ---
  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const submitBtn = form.querySelector('.form-submit-btn');
        const origText = submitBtn.innerHTML;

        submitBtn.innerHTML = `<span>Transmitting...</span>`;
        submitBtn.disabled = true;

        setTimeout(() => {
          submitBtn.innerHTML = `<span>✓ Transmission Sent!</span>`;
          showToast('Message transmitted successfully! Thank you for connecting.');

          if (typeof confetti === 'function') {
            confetti({
              particleCount: 80,
              spread: 70,
              origin: { y: 0.6 },
              colors: ['#00D9FF', '#0066FF', '#FFFFFF']
            });
          }

          form.reset();

          setTimeout(() => {
            submitBtn.innerHTML = origText;
            submitBtn.disabled = false;
          }, 3500);
        }, 1200);
      });
    }

    // Copy Email Button
    const copyBtns = document.querySelectorAll('.copy-action-btn');
    copyBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const textToCopy = btn.getAttribute('data-copy') || 'jharabi642@gmail.com';
        navigator.clipboard.writeText(textToCopy).then(() => {
          showToast(`Copied to clipboard: ${textToCopy}`);
        });
      });
    });
  }

  // --- LIVE LEETCODE STATS TRACKER ---
  function initLeetCodeTracker() {
    const username = 'Rabijha_69';
    const apiUrl = `https://leetcode-api-faisalshohag.vercel.app/${username}`;

    const totalEl = document.getElementById('lc-total');
    const rankEl = document.getElementById('lc-rank');
    const easyEl = document.getElementById('lc-easy');
    const easyTotalEl = document.getElementById('lc-easy-total');
    const easyBar = document.getElementById('lc-easy-bar');
    const mediumEl = document.getElementById('lc-medium');
    const mediumTotalEl = document.getElementById('lc-medium-total');
    const mediumBar = document.getElementById('lc-medium-bar');
    const hardEl = document.getElementById('lc-hard');
    const hardTotalEl = document.getElementById('lc-hard-total');
    const hardBar = document.getElementById('lc-hard-bar');
    const recentList = document.getElementById('lc-recent-list');
    const syncStatus = document.getElementById('lc-sync-status');
    const refreshBtn = document.getElementById('lc-refresh-btn');

    if (!totalEl) return;

    function animateCount(el, target) {
      const start = parseInt(el.textContent, 10) || 0;
      if (start === target) {
        el.textContent = target;
        return;
      }
      const duration = 700;
      const startTime = performance.now();
      function step(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(start + (target - start) * eased);
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }

    function renderRecent(submissions) {
      if (!recentList || !Array.isArray(submissions)) return;
      const seen = new Set();
      const accepted = submissions.filter((s) => {
        if (s.statusDisplay !== 'Accepted' || seen.has(s.titleSlug)) return false;
        seen.add(s.titleSlug);
        return true;
      }).slice(0, 3);

      if (!accepted.length) {
        recentList.innerHTML = `<div class="lc-recent-item"><span class="lc-recent-title">No recent submissions found</span></div>`;
        return;
      }

      recentList.innerHTML = accepted.map((item) => {
        const lang = (item.lang || 'java').toUpperCase();
        return `
          <a href="https://leetcode.com/problems/${item.titleSlug}/" target="_blank" rel="noopener noreferrer" class="lc-recent-item">
            <span class="lc-recent-title">${item.title}</span>
            <span class="lc-recent-badge">Accepted • ${lang}</span>
          </a>
        `;
      }).join('');
    }

    async function fetchStats(manual = false) {
      if (refreshBtn) refreshBtn.classList.add('spinning');
      try {
        const res = await fetch(apiUrl);
        if (!res.ok) throw new Error('API unavailable');
        const data = await res.json();
        if (typeof data.totalSolved !== 'number') throw new Error('Invalid payload');

        animateCount(totalEl, data.totalSolved);
        if (rankEl && data.ranking) {
          rankEl.textContent = `Rank #${Number(data.ranking).toLocaleString()}`;
        }

        if (easyEl) animateCount(easyEl, data.easySolved || 0);
        if (easyTotalEl && data.totalEasy) easyTotalEl.textContent = `of ${data.totalEasy}`;
        if (easyBar && data.totalEasy) {
          easyBar.style.width = `${Math.max(3, ((data.easySolved || 0) / data.totalEasy) * 100).toFixed(1)}%`;
        }

        if (mediumEl) animateCount(mediumEl, data.mediumSolved || 0);
        if (mediumTotalEl && data.totalMedium) mediumTotalEl.textContent = `of ${data.totalMedium}`;
        if (mediumBar && data.totalMedium) {
          mediumBar.style.width = `${Math.max(3, ((data.mediumSolved || 0) / data.totalMedium) * 100).toFixed(1)}%`;
        }

        if (hardEl) animateCount(hardEl, data.hardSolved || 0);
        if (hardTotalEl && data.totalHard) hardTotalEl.textContent = `of ${data.totalHard}`;
        if (hardBar && data.totalHard) {
          hardBar.style.width = `${Math.max(2, ((data.hardSolved || 0) / data.totalHard) * 100).toFixed(1)}%`;
        }

        renderRecent(data.recentSubmissions);

        if (syncStatus) {
          syncStatus.innerHTML = `<span class="status-dot"></span><span>LIVE SYNCED • @${username}</span>`;
        }
        if (manual) showToast(`Synced live LeetCode stats: ${data.totalSolved} solved!`);
      } catch (err) {
        if (syncStatus) {
          syncStatus.innerHTML = `<span class="status-dot"></span><span>CACHED SNAPSHOT • @${username}</span>`;
        }
        if (recentList && recentList.textContent.includes('Loading')) {
          recentList.innerHTML = `
            <a href="https://leetcode.com/u/Rabijha_69/" target="_blank" rel="noopener noreferrer" class="lc-recent-item">
              <span class="lc-recent-title">View latest submissions on LeetCode</span>
              <span class="lc-recent-badge">Profile ↗</span>
            </a>
          `;
        }
        if (manual) showToast('Could not reach live API; showing latest snapshot.');
      } finally {
        if (refreshBtn) refreshBtn.classList.remove('spinning');
      }
    }

    fetchStats(false);
    if (refreshBtn) {
      refreshBtn.addEventListener('click', () => fetchStats(true));
    }
  }

  // --- LIVE TIME CLOCK ---
  function initLiveClock() {
    const clockEl = document.getElementById('live-time');
    if (!clockEl) return;

    const updateTime = () => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      const seconds = String(now.getSeconds()).padStart(2, '0');
      clockEl.textContent = `${hours}:${minutes}:${seconds} IST`;
    };
    updateTime();
    setInterval(updateTime, 1000);
  }

  // --- INITIALIZATION ---
  window.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initThreeJS();
    initCursor();
    initMagneticElements();
    init3DTilt();
    initRotatingTitles();
    initNavigation();
    initSkillsFilter();
    initInteractiveTerminal();
    initContactForm();
    initLeetCodeTracker();
    initLiveClock();

    if (window.lucide) {
      window.lucide.createIcons();
    }
  });

})();
