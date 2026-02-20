(function () {
  const form = document.getElementById('greet-form');
  const nameInput = document.getElementById('name-input');
  const greetingEl = document.getElementById('greeting-message');
  const animContainer = document.getElementById('animation-container');

  const COLORS = [
    '#ff6b6b', '#4ecdc4', '#ffe66d', '#95e1d3', '#f38181',
    '#aa96da', '#fcbad3', '#a8d8ea', '#ff9a8b', '#fad0c4'
  ];

  let currentAnimationTimeout = null;
  let isAnimating = false;

  function clearAnimations() {
    // Clear any pending timeout
    if (currentAnimationTimeout) {
      clearTimeout(currentAnimationTimeout);
      currentAnimationTimeout = null;
    }
    // Remove all particles immediately
    animContainer.innerHTML = '';
    isAnimating = false;
  }

  function randomFrom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function runConfetti() {
    clearAnimations();
    isAnimating = true;
    const count = 60;

    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'particle confetti-piece';
      p.style.left = Math.random() * 100 + 'vw';
      p.style.top = '-20px';
      p.style.background = randomFrom(COLORS);
      p.style.animationDelay = Math.random() * 0.5 + 's';
      animContainer.appendChild(p);
    }

    currentAnimationTimeout = setTimeout(() => {
      clearAnimations();
    }, 2800);
  }

  function runPoppers() {
    clearAnimations();
    isAnimating = true;
    const btn = document.getElementById('greet-btn');
    const rect = btn.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const count = 40;

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
      const p = document.createElement('div');
      p.className = 'particle popper-piece';
      p.style.left = centerX + 'px';
      p.style.top = centerY + 'px';
      p.style.background = randomFrom(COLORS);
      p.style.setProperty('--dx', Math.cos(angle) * 150 + 'px');
      p.style.setProperty('--dy', (-70 - Math.sin(angle) * 20) + 'vh');
      p.style.animationDelay = Math.random() * 0.2 + 's';
      animContainer.appendChild(p);
    }

    currentAnimationTimeout = setTimeout(() => {
      clearAnimations();
    }, 2000);
  }

  function runBursts() {
    clearAnimations();
    isAnimating = true;
    const btn = document.getElementById('greet-btn');
    const rect = btn.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const count = 50;

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + Math.random();
      const dist = 200 + Math.random() * 150;
      const endX = Math.cos(angle) * dist;
      const endY = Math.sin(angle) * dist;

      const p = document.createElement('div');
      p.className = 'particle burst-piece';
      p.style.left = centerX + 'px';
      p.style.top = centerY + 'px';
      p.style.background = randomFrom(COLORS);
      p.style.setProperty('--bx', endX + 'px');
      p.style.setProperty('--by', endY + 'px');
      p.style.animationDelay = Math.random() * 0.15 + 's';
      animContainer.appendChild(p);
    }

    currentAnimationTimeout = setTimeout(() => {
      clearAnimations();
    }, 1500);
  }

  const ANIMATIONS = [runConfetti, runPoppers, runBursts];

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = nameInput.value.trim() || 'there';
    
    // Clear previous greeting message
    greetingEl.textContent = '';
    greetingEl.classList.remove('visible');

    // Clear any existing animation before starting new one (this will reset isAnimating)
    clearAnimations();

    // Force reflow so fade works on repeat
    requestAnimationFrame(() => {
      void greetingEl.offsetHeight;
      
      greetingEl.textContent = `Hello, ${name}!`;
      greetingEl.classList.add('visible');

      // Pick random animation and run after a short delay so message fades first
      setTimeout(() => {
        const anim = randomFrom(ANIMATIONS);
        anim();
      }, 100);
    });
  });
})();
