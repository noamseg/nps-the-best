/* ============================================
   NPS Is The Best — JS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // --- Announcement bar dismiss + header offset ---
  const announcement = document.getElementById('announcement');
  const header = document.querySelector('.header');
  const dismissBtn = announcement?.querySelector('.dismiss-btn');

  function updateHeaderOffset() {
    if (!announcement || !header) return;
    if (announcement.classList.contains('dismissed')) {
      header.style.top = '0';
      document.documentElement.style.scrollPaddingTop = 'calc(var(--header-height) + 2rem)';
    } else {
      const barHeight = announcement.offsetHeight + 'px';
      header.style.top = barHeight;
      document.documentElement.style.scrollPaddingTop = `calc(var(--header-height) + ${barHeight} + 2rem)`;
    }
  }

  updateHeaderOffset();
  window.addEventListener('resize', updateHeaderOffset);

  if (dismissBtn) {
    dismissBtn.addEventListener('click', () => {
      announcement.classList.add('dismissed');
      setTimeout(updateHeaderOffset, 400);
    });
  }

  // --- Mobile menu ---
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  const navClose = document.querySelector('.nav-close');

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      nav.classList.toggle('open');
      menuToggle.textContent = nav.classList.contains('open') ? '' : '☰';
    });

    if (navClose) {
      navClose.addEventListener('click', () => {
        nav.classList.remove('open');
        menuToggle.textContent = '☰';
      });
    }

    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        menuToggle.textContent = '☰';
      });
    });
  }

  // --- Scroll animations ---
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

  // --- Glow phrases on scroll ---
  const glowObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('glowing');
          glowObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  document.querySelectorAll('.glow-phrase').forEach(el => glowObserver.observe(el));

  // --- Duplicate marquee for seamless loop ---
  const marquee = document.querySelector('.marquee');
  if (marquee) {
    const items = marquee.innerHTML;
    marquee.innerHTML = items + items;
  }

  // ============================================
  // EASTER EGG REVEAL (defined early so other sections can use it)
  // ============================================
  const easterEggOverlay = document.querySelector('.easter-egg-overlay');

  function revealTruth() {
    if (easterEggOverlay) {
      easterEggOverlay.classList.add('active');
      launchConfetti();
    }
  }

  const closeEgg = document.querySelector('.close-egg');
  if (closeEgg) {
    closeEgg.addEventListener('click', () => {
      easterEggOverlay.classList.remove('active');
    });
  }

  // ============================================
  // NPS POPUP SURVEY
  // ============================================
  const npsPopup = document.getElementById('nps-popup');
  const npsPopupContent = document.getElementById('nps-popup-content');
  const npsPopupClose = npsPopup?.querySelector('.nps-popup-close');

  const npsResponses = {
    10: "You're a Promoter! We already knew. We didn't even need to ask.",
    9: "So close to perfection. What's holding you back? Was it the font?",
    8: "Passive. Your feedback has been classified and will be stored in a spreadsheet no one reads.",
    7: "Passive. You're essentially invisible to us now. Thanks for stopping by.",
    6: "Detractor! But don't worry — we'll follow up in 3–5 business days to close the loop.",
    5: "A 5? That's the NPS equivalent of 'I guess oxygen is fine.'",
    4: "Detractor alert. Your IP has been flagged for re-education.",
    3: "We're not mad. We're just disappointed. Actually, we're a little mad.",
    2: "Bold choice. Fred Reichheld just felt a disturbance in the force.",
    1: "You gave us a 1. On a site about how great NPS is. The irony is not lost on us.",
    0: "Detractor detected. Security has been notified. Please remain at your desk."
  };

  // Show popup after 8 seconds
  setTimeout(() => {
    if (npsPopup) {
      npsPopup.classList.add('active');
    }
  }, 8000);

  // Handle score click
  const npsScale = document.getElementById('nps-scale');
  if (npsScale) {
    npsScale.addEventListener('click', (e) => {
      const btn = e.target.closest('.nps-scale-btn');
      if (!btn) return;

      const score = parseInt(btn.dataset.score, 10);
      const response = npsResponses[score];

      npsPopupContent.innerHTML = `
        <div class="nps-popup-response">
          <div class="response-text">"${response}"</div>
          <div class="response-note">
            See? That was fun. Definitely worth interrupting your reading experience.
          </div>
        </div>
      `;

      // Easter egg: score of 0 reveals the truth
      if (score === 0) {
        setTimeout(revealTruth, 3000);
      } else {
        // Auto-close after 5 seconds
        setTimeout(() => {
          npsPopup.classList.remove('active');
        }, 5000);
      }
    });
  }

  if (npsPopupClose) {
    npsPopupClose.addEventListener('click', () => {
      npsPopup.classList.remove('active');
    });
  }

  // Close popup on overlay click
  if (npsPopup) {
    npsPopup.addEventListener('click', (e) => {
      if (e.target === npsPopup) {
        npsPopup.classList.remove('active');
      }
    });
  }

  // ============================================
  // WOULD YOU RECOMMEND MINI-GAME
  // ============================================
  const gameCard = document.getElementById('game-card');

  const gameQuestions = [
    {
      question: "How likely are you to recommend <em>oxygen</em> to a friend or colleague?",
      responses: {
        high: "Interesting. So you'd recommend the bare minimum for survival. The bar is on the floor.",
        mid: "Passive on oxygen? Bold. Truly bold.",
        low: "You would not recommend breathing. We respect the commitment."
      }
    },
    {
      question: "How likely are you to recommend <em>gravity</em> to a friend or colleague?",
      responses: {
        high: "A Promoter of gravity! Newton would be proud. Einstein would quibble.",
        mid: "You're on the fence about the force keeping you on Earth. Noted.",
        low: "Anti-gravity stance detected. Please float responsibly."
      }
    },
    {
      question: "How likely are you to recommend <em>Mondays</em> to a friend or colleague?",
      responses: {
        high: "A 9 or 10 for Mondays? You're either a CEO or a golden retriever.",
        mid: "The most honest answer on this entire website.",
        low: "Finally, an NPS score that actually reflects reality."
      }
    },
    {
      question: "How likely are you to recommend <em>this survey</em> to a friend or colleague?",
      responses: {
        high: "You'd recommend a survey about recommending things. We've reached peak NPS.",
        mid: "Passive about recommending recommendations. The recursion is dizzying.",
        low: "You wouldn't recommend this survey? But we worked so hard on it."
      }
    },
    {
      question: "How likely are you to recommend <em>recommending things</em> to a friend or colleague?",
      responses: {
        high: "A Promoter of promotion itself. You are the ouroboros of NPS.",
        mid: "You're ambivalent about the very concept NPS is built on. Fascinating.",
        low: "You've rejected the premise entirely. Fred Reichheld is writing you a letter."
      }
    },
    {
      question: "How likely are you to recommend <em>the concept of friendship</em> to a friend or colleague?",
      responses: {
        high: "You'd recommend friendship — to a friend. The question answered itself.",
        mid: "Passive on friendship. LinkedIn connections only.",
        low: "You wouldn't recommend friendship. To a friend. Think about that."
      }
    },
    {
      question: "How likely are you to recommend <em>the number 7</em> to a friend or colleague?<br><span style='font-size: 0.85em; opacity: 0.6;'>(Remember: rating it a 7 makes you Passive about 7)</span>",
      responses: {
        high: "You love 7! But if you'd rated it a 7, you'd be Passive about it. NPS is fun.",
        mid: "You rated 7 a 7. You're Passive about the number that makes you Passive. Inception.",
        low: "You're a Detractor of a number. NPS has broken mathematics."
      }
    },
    {
      question: "How likely are you to recommend <em>this exact moment in time</em> to a friend or colleague?",
      responses: {
        high: "A fleeting moment, immortalized as a Promoter score. Beautiful.",
        mid: "This moment is already gone. Your Passive score echoes in eternity.",
        low: "You didn't enjoy this moment. It's already passed. There's no closing this loop."
      }
    }
  ];

  let currentQuestion = 0;

  function getResponseType(score) {
    if (score >= 9) return 'high';
    if (score >= 7) return 'mid';
    return 'low';
  }

  function renderQuestion() {
    if (!gameCard) return;

    if (currentQuestion >= gameQuestions.length) {
      renderGameComplete();
      return;
    }

    const q = gameQuestions[currentQuestion];

    // Progress dots
    let dots = '<div class="game-progress">';
    for (let i = 0; i < gameQuestions.length; i++) {
      const cls = i < currentQuestion ? 'completed' : (i === currentQuestion ? 'active' : '');
      dots += `<div class="game-progress-dot ${cls}"></div>`;
    }
    dots += '</div>';

    // Scale buttons
    let scale = '<div class="game-scale">';
    for (let i = 0; i <= 10; i++) {
      scale += `<button class="game-scale-btn" data-game-score="${i}">${i}</button>`;
    }
    scale += '</div>';

    gameCard.innerHTML = `
      ${dots}
      <div class="game-question">${q.question}</div>
      ${scale}
      <div class="game-scale-labels">
        <span>Not at all likely</span>
        <span>Extremely likely</span>
      </div>
      <div id="game-response" class="game-response" style="display: none;"></div>
    `;

    gameCard.classList.add('awaiting');
  }

  function handleGameScore(score) {
    gameCard.classList.remove('awaiting');
    const q = gameQuestions[currentQuestion];
    const type = getResponseType(score);
    const response = q.responses[type];

    const responseEl = document.getElementById('game-response');
    if (responseEl) {
      responseEl.textContent = response;
      responseEl.style.display = 'block';
    }

    // Disable buttons
    gameCard.querySelectorAll('.game-scale-btn').forEach(btn => {
      btn.disabled = true;
      btn.style.opacity = '0.4';
      btn.style.cursor = 'default';
    });

    // Highlight selected
    const selected = gameCard.querySelector(`[data-game-score="${score}"]`);
    if (selected) {
      selected.style.opacity = '1';
      selected.style.background = score >= 9 ? '#27ae60' : score >= 7 ? '#f39c12' : '#e74c3c';
      selected.style.color = '#fff';
      selected.style.borderRadius = '6px';
      selected.style.transform = 'scale(1.1)';
      selected.style.zIndex = '1';
    }

    // Next question after delay
    setTimeout(() => {
      currentQuestion++;
      renderQuestion();
    }, 2500);
  }

  function renderGameComplete() {
    launchConfetti();
    gameCard.innerHTML = `
      <div class="game-complete">
        <div class="score-label">Your Personal NPS</div>
        <div class="score-display">+100</div>
        <p>
          Congratulations! You are a <strong style="color: var(--gold);">Perfect Promoter</strong>.<br>
          Your certificate is in the mail.<br>
          <span style="font-size: 0.85em; opacity: 0.6;">(There is no certificate.)</span>
        </p>
      </div>
    `;
  }

  // Delegate game clicks
  if (gameCard) {
    gameCard.addEventListener('click', (e) => {
      const btn = e.target.closest('.game-scale-btn');
      if (!btn || btn.disabled) return;
      const score = parseInt(btn.dataset.gameScore, 10);
      handleGameScore(score);
    });

    // Initialize first question
    renderQuestion();
  }

  // ============================================
  // DETRACTOR REHABILITATION CENTER
  // ============================================
  const rehabBtn = document.getElementById('rehab-btn');
  const rehabModal = document.getElementById('rehab-modal');
  const rehabModalClose = document.getElementById('rehab-modal-close');

  if (rehabBtn) {
    rehabBtn.addEventListener('click', () => {
      rehabModal.classList.add('active');
      launchConfetti();
    });
  }

  if (rehabModalClose) {
    rehabModalClose.addEventListener('click', () => {
      rehabModal.classList.remove('active');
    });
  }

  if (rehabModal) {
    rehabModal.addEventListener('click', (e) => {
      if (e.target === rehabModal) {
        rehabModal.classList.remove('active');
      }
    });
  }

  // ============================================
  // EASTER EGGS
  // ============================================

  // 1. Triple-click the logo
  const logoEmoji = document.querySelector('.logo-emoji');
  let logoClicks = 0;
  let logoTimer = null;
  if (logoEmoji) {
    logoEmoji.style.cursor = 'pointer';
    logoEmoji.addEventListener('click', (e) => {
      e.preventDefault();
      logoClicks++;
      clearTimeout(logoTimer);
      logoTimer = setTimeout(() => { logoClicks = 0; }, 600);
      if (logoClicks >= 3) {
        logoClicks = 0;
        revealTruth();
      }
    });
  }

  // 2. Click "the best" in the hero — flips to "the worst" then reveals
  const highlightSpan = document.querySelector('.hero h1 .highlight');
  if (highlightSpan) {
    highlightSpan.style.cursor = 'pointer';
    highlightSpan.addEventListener('click', () => {
      highlightSpan.textContent = 'the worst';
      highlightSpan.style.transition = 'color 0.3s ease';
      highlightSpan.style.color = '#e74c3c';
      highlightSpan.classList.add('flipped');
      setTimeout(revealTruth, 800);
    });
  }

  // 4. Click the wink emoji in the disclaimer
  const winkEmoji = document.querySelector('.disclaimer .wink');
  if (winkEmoji) {
    winkEmoji.style.cursor = 'pointer';
    winkEmoji.addEventListener('click', revealTruth);
  }

  // 5. Hover "Made with love" flips to "Made with hate" and links out
  const tagline = document.querySelector('.footer .tagline');
  if (tagline) {
    const originalText = tagline.textContent;
    tagline.style.cursor = 'default';
    tagline.addEventListener('mouseenter', () => {
      tagline.textContent = 'Made with hate in Miami, FL';
      tagline.style.color = '#e74c3c';
      tagline.style.cursor = 'pointer';
    });
    tagline.addEventListener('mouseleave', () => {
      tagline.textContent = originalText;
      tagline.style.color = '';
      tagline.style.cursor = 'default';
    });
    tagline.addEventListener('click', () => {
      if (tagline.textContent.includes('hate')) {
        window.open('https://npsistheworst.com', '_blank');
      }
    });
  }

  // 6. Clicking 0 in the NPS popup — handled in the main npsScale listener above

  // ============================================
  // MAGNETIC HOVER ON BUTTONS
  // ============================================
  if (window.matchMedia('(hover: hover)').matches) {
    const magneticBtns = document.querySelectorAll('.btn, .btn-rehab');
    let magRAF = null;
    let mouseX = 0, mouseY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!magRAF) {
        magRAF = requestAnimationFrame(updateMagnetic);
      }
    });

    function updateMagnetic() {
      magRAF = null;
      magneticBtns.forEach(btn => {
        const rect = btn.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const distX = mouseX - centerX;
        const distY = mouseY - centerY;
        const dist = Math.sqrt(distX * distX + distY * distY);
        const threshold = 40 + Math.max(rect.width, rect.height) / 2;

        if (dist < threshold) {
          const pull = (1 - dist / threshold) * 5;
          const tx = (distX / dist) * pull || 0;
          const ty = (distY / dist) * pull || 0;
          btn.style.transform = `translate(${tx}px, ${ty}px)`;
          btn.style.transition = 'transform 0.15s ease-out';
        } else {
          if (btn.style.transform) {
            btn.style.transform = '';
            btn.style.transition = 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
          }
        }
      });
    }

    // ============================================
    // PARALLAX 3D TILT ON REASON CARDS
    // ============================================
    const reasonCards = document.querySelectorAll('.reason-card');

    reasonCards.forEach(card => {
      let tiltRAF = null;

      card.addEventListener('mouseenter', () => {
        card.style.transition = 'transform 0.15s ease-out, border-color 0.3s ease, box-shadow 0.3s ease';
      });

      card.addEventListener('mousemove', (e) => {
        if (!card.classList.contains('visible')) return;
        if (tiltRAF) return;
        tiltRAF = requestAnimationFrame(() => {
          tiltRAF = null;
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const centerX = rect.width / 2;
          const centerY = rect.height / 2;
          const rotateY = ((x - centerX) / centerX) * 3.5;
          const rotateX = ((centerY - y) / centerY) * 3.5;
          card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        });
      });

      card.addEventListener('mouseleave', () => {
        if (tiltRAF) { cancelAnimationFrame(tiltRAF); tiltRAF = null; }
        const tilt = getComputedStyle(card).getPropertyValue('--card-tilt').trim() || '0deg';
        card.style.transition = 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94), border-color 0.3s ease, box-shadow 0.3s ease';
        card.style.transform = `rotate(${tilt})`;
        setTimeout(() => { card.style.transition = ''; }, 500);
      });
    });
  }

  // ============================================
  // CONFETTI (shared utility)
  // ============================================
  function launchConfetti() {
    const colors = ['#f5c518', '#ff6b6b', '#4ecdc4', '#45b7d1', '#f7dc6f', '#bb8fce'];

    // Inject keyframes once
    if (!document.querySelector('#confetti-style')) {
      const style = document.createElement('style');
      style.id = 'confetti-style';
      style.textContent = `
        @keyframes confetti-fall {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
        }
      `;
      document.head.appendChild(style);
    }

    for (let i = 0; i < 80; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = Math.random() * 100 + 'vw';
      piece.style.background = colors[Math.floor(Math.random() * colors.length)];
      piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      piece.style.width = (Math.random() * 8 + 5) + 'px';
      piece.style.height = (Math.random() * 8 + 5) + 'px';
      piece.style.animation = `confetti-fall ${Math.random() * 2 + 2}s ease-out forwards`;
      piece.style.animationDelay = Math.random() * 0.5 + 's';
      document.body.appendChild(piece);
      setTimeout(() => piece.remove(), 4000);
    }
  }

});
