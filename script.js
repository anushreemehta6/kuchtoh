document.addEventListener('DOMContentLoaded', () => {
    // === Variables & Data ===
    const shayaries = [
        "jise log ishq, ibadat, zindagi, sukoon kehte hai, in sab ko ek lafz mai 'APP' kehte hai. ❤️",
        "phir jee bhar dekhne baithe usse, to shaam kya ek umer bhi kam lagti hai, vo itni khubsoorat hai ki uske aage duniya ki saari khubsoorati bharam lagti hai... ✨",
        "tu bhagirathi so chanchal main alaknanda sa shant priye, jab sangam ho hamara, tu bane ganga mai tera ghat priye. 🌊",
        "mat pooch mujhse mere jagne ki wajha aye chaand, koi tera hi hamshakal hai jo mujhe sone nahi deta... 🌙",
        "Betudiii, tension mat lo! You're stronger than any fight or any exam. We're in this together! 🥨",
        "Guddu? You're the coolest girl I know. Take a deep breath and smile for me. 😊",
        "Chintukalies! Let the anger out here and get back to your beautiful self. 🍟"
    ];

    const quotes = [
        "You're a beautiful, cool, and chill girl. Don't let anything dim your sparkle!",
        "Drink some water, eat something yummy, and remember: I'm always here for you.",
        "You're a rockstar! Stay vibrant!",
        "Cuties like you shouldn't cry. Let's turn that frown around!"
    ];

    let currentShayariIndex = -1;
    let timerInterval;
    let timerSeconds = 25 * 60;
    let isTimerRunning = false;

    // === Navigation ===
    const navButtons = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.view');

    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const view = btn.getAttribute('data-view');
            
            // Update active nav
            navButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Update visible section
            sections.forEach(s => s.classList.remove('active'));
            document.getElementById(view).classList.add('active');
        });
    });

    // === Background Elements ===
    const bgContainer = document.getElementById('floating-bg');
    const icons = ['fa-bowl-food', 'fa-fries', 'fa-heart', 'fa-star', 'fa-music'];
    
    function createBgElement() {
        if (bgContainer.children.length > 15) return;
        const icon = document.createElement('i');
        const randomIcon = icons[Math.floor(Math.random() * icons.length)];
        icon.className = `fas ${randomIcon} bg-icon`;
        icon.style.left = Math.random() * 100 + '%';
        icon.style.fontSize = (Math.random() * 20 + 20) + 'px';
        icon.style.animationDuration = (Math.random() * 10 + 10) + 's';
        
        bgContainer.appendChild(icon);
        setTimeout(() => icon.remove(), 20000);
    }
    setInterval(createBgElement, 3000);

    // === Home Section ===
    const dynamicQuote = document.getElementById('dynamic-quote');
    function updateHomeQuote() {
        dynamicQuote.innerText = quotes[Math.floor(Math.random() * quotes.length)];
    }
    updateHomeQuote();

    // === Vent Section (Shadow Eater) ===
    const stressInput = document.getElementById('stress-input');
    const eatBtn = document.getElementById('eat-stress-btn');
    const crackOverlay = document.getElementById('crack-overlay');
    const shatterSound = new Audio('sound of glass break.mp3');
    const popSound = new Audio('bubbles popping sound #bubble #popping #sound #shorts #short.mp3');

    function showScreenCrack() {
        crackOverlay.innerHTML = '';
        crackOverlay.style.opacity = '1';
        document.body.classList.add('shake');
        
        // Create spider-web cracks from center
        for (let i = 0; i < 8; i++) {
            const angle = (i * 45) + (Math.random() * 20 - 10);
            const line = document.createElement('div');
            line.className = 'crack-line';
            line.style.left = '50%';
            line.style.top = '50%';
            line.style.width = (Math.random() * 200 + 300) + 'px';
            line.style.transform = `rotate(${angle}deg)`;
            crackOverlay.appendChild(line);
        }

        setTimeout(() => {
            document.body.classList.remove('shake');
            crackOverlay.style.opacity = '0';
        }, 1500);
    }

    function releaseAnger() {
        const text = stressInput.value.trim();
        if (!text) return;

        // Sound & Crack
        shatterSound.currentTime = 0;
        shatterSound.volume = 1.0;
        shatterSound.play().catch(() => {});
        showScreenCrack();

        // Visual feedback
        eatBtn.innerText = "SHATTERED!";
        eatBtn.disabled = true;

        // Create heavy shattering explosion
        for (let i = 0; i < 50; i++) {
            const fragment = document.createElement('div');
            fragment.className = 'fragment';
            const colors = ['#FF6B6B', '#FFD93D', '#4D4D4D', '#FFFFFF', '#000000'];
            fragment.style.background = colors[Math.floor(Math.random() * colors.length)];
            fragment.style.left = '50%';
            fragment.style.top = '50%';
            fragment.style.transition = 'all 1.2s cubic-bezier(0.1, 1, 0.3, 1)';
            document.body.appendChild(fragment);

            const angle = Math.random() * Math.PI * 2;
            const dist = 150 + Math.random() * 300;
            const tx = Math.cos(angle) * dist;
            const ty = Math.sin(angle) * dist;

            requestAnimationFrame(() => {
                fragment.style.transform = `translate(${tx}px, ${ty}px) rotate(${Math.random() * 1080}deg) scale(0)`;
                fragment.style.opacity = '0';
            });

            setTimeout(() => fragment.remove(), 1200);
        }

        setTimeout(() => {
            stressInput.value = "";
            eatBtn.innerText = "Hit it";
            eatBtn.disabled = false;
        }, 1200);
    }

    eatBtn.addEventListener('click', releaseAnger);
    stressInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            releaseAnger();
        }
    });

    // === Cheer Section ===
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    const shayariText = document.getElementById('shayari-text');
    const nextShayariBtn = document.getElementById('next-shayari');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            btn.classList.add('active');
            document.getElementById(btn.getAttribute('data-tab') + '-tab').classList.add('active');
        });
    });

    function showNextShayari() {
        currentShayariIndex = (currentShayariIndex + 1) % shayaries.length;
        shayariText.style.opacity = '0';
        setTimeout(() => {
            shayariText.innerText = shayaries[currentShayariIndex];
            shayariText.style.opacity = '1';
        }, 300);
    }
    nextShayariBtn.addEventListener('click', showNextShayari);

    // Vibe Player
    const playVibeBtn = document.getElementById('play-vibe');
    const vibeAudio = document.getElementById('vibe-audio');
    const visualizer = document.querySelector('.visualizer');
    let isPlaying = false;

    playVibeBtn.addEventListener('click', () => {
        isPlaying = !isPlaying;
        if (isPlaying) {
            vibeAudio.play().catch(err => {
                console.error("Audio playback failed:", err);
                isPlaying = false;
            });
            playVibeBtn.innerHTML = '<i class="fas fa-pause"></i>';
            visualizer.classList.add('playing');
        } else {
            vibeAudio.pause();
            playVibeBtn.innerHTML = '<i class="fas fa-play"></i>';
            visualizer.classList.remove('playing');
        }
    });

    vibeAudio.addEventListener('ended', () => {
        isPlaying = false;
        playVibeBtn.innerHTML = '<i class="fas fa-play"></i>';
        visualizer.classList.remove('playing');
    });

    // === Pop It Game ===
    const gameCanvas = document.getElementById('game-canvas');
    const popCountDisplay = document.getElementById('pop-count');
    let popCount = 0;
    let streakCount = 0;
    let streakTimeout;
    let gameInterval;

    function startBubbleGame() {
        if (gameInterval) return;
        gameInterval = setInterval(() => {
            if (activeView !== 'cheer' || activeTab !== 'pop') return;
            createBubble();
        }, 800);
    }

    function createBubble() {
        if (!gameCanvas) return;
        const bubble = document.createElement('div');
        bubble.className = 'bubble';
        const size = Math.random() * 50 + 40; // Slightly bigger bubbles
        bubble.style.width = size + 'px';
        bubble.style.height = size + 'px';
        bubble.style.left = Math.random() * 80 + 10 + '%';
        bubble.style.bottom = '-60px';
        bubble.style.opacity = '1';
        
        gameCanvas.appendChild(bubble);

        // Animate up
        const speed = Math.random() * 3000 + 2000;
        const anim = bubble.animate([
            { bottom: '-60px' },
            { bottom: '110%' }
        ], {
            duration: speed,
            easing: 'linear'
        });

        // Combined event listener for best response
        const onPop = (e) => {
            e.preventDefault();
            e.stopPropagation();
            popBubble(bubble);
        };

        bubble.addEventListener('touchstart', onPop, { passive: false });
        bubble.addEventListener('mousedown', onPop);

        anim.onfinish = () => {
            if (bubble.parentElement) bubble.remove();
        };
    }

    function popBubble(bubble) {
        if (bubble.classList.contains('popped')) return;
        bubble.classList.add('popped');
        
        // Sound
        popSound.currentTime = 0;
        popSound.play().catch(() => {});

        // Pop visual effect
        bubble.style.transform = 'scale(1.8)';
        bubble.style.opacity = '0';
        bubble.style.pointerEvents = 'none';
        
        popCount++;
        popCountDisplay.innerText = popCount;

        // Streak / Frenzy logic
        streakCount++;
        clearTimeout(streakTimeout);
        if (streakCount > 5) {
            gameCanvas.style.boxShadow = 'inset 0 0 30px rgba(255, 107, 107, 0.5)';
            gameCanvas.style.backgroundColor = 'rgba(255, 107, 107, 0.1)';
        }
        streakTimeout = setTimeout(() => {
            streakCount = 0;
            gameCanvas.style.boxShadow = 'none';
            gameCanvas.style.backgroundColor = 'rgba(255, 255, 255, 0.3)';
        }, 1200);

        setTimeout(() => {
            if (bubble.parentElement) bubble.remove();
        }, 200);
    }

    // Tab Tracking
    let activeTab = 'shayari';
    let activeView = 'home';

    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            activeView = btn.getAttribute('data-view');
            // If we switch back to cheer view and we were on the pop tab, ensure game resume
            if (activeView === 'cheer' && activeTab === 'pop') {
                startBubbleGame();
            }
        });
    });

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            activeTab = btn.getAttribute('data-tab');
            if (activeTab === 'pop') {
                startBubbleGame();
            } else {
                // Clear any leftover interval if not in pop tab
                // Though our interval checks state, clearing is cleaner
            }
        });
    });

    // === End of Sections ===

    // === Utilities ===
    function showToast(msg) {
        const toast = document.createElement('div');
        toast.className = 'glass-card toast';
        toast.style.position = 'fixed';
        toast.style.top = '20px';
        toast.style.left = '50%';
        toast.style.transform = 'translateX(-50%) translateY(-100px)';
        toast.style.zIndex = '1000';
        toast.style.padding = '15px 25px';
        toast.style.margin = '0';
        toast.style.transition = 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        toast.style.background = 'var(--primary)';
        toast.style.color = 'white';
        toast.innerText = msg;
        
        document.body.appendChild(toast);
        requestAnimationFrame(() => {
            toast.style.transform = 'translateX(-50%) translateY(0)';
        });

        setTimeout(() => {
            toast.style.transform = 'translateX(-50%) translateY(-150px)';
            setTimeout(() => toast.remove(), 500);
        }, 3000);
    }
});
