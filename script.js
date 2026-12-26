// =========================
// 1. DOM Elements
// =========================

const $ = id => document.getElementById(id);

const gift = $('gift');
const card = $('card');
const room = $('room').getContext('2d');


// =========================
// 2. Christmas Lights
// =========================

for (let i = 0; i < 18; i++) {
    $('lights').appendChild(
        document.createElement('i')
    );
}


// =========================
// 3. Sound Effects
// =========================

let ac;

function beep(f, t, d) {
    const o = ac.createOscillator();
    const g = ac.createGain();
    const s = ac.currentTime + t;

    o.type = 'square';
    o.frequency.value = f;

    g.gain.setValueAtTime(.1, s);
    g.gain.exponentialRampToValueAtTime(.001, s + d);

    o.connect(g);
    g.connect(ac.destination);

    o.start(s);
    o.stop(s + d);
}

function jingle() {
    try {
        ac = ac || new (
            window.AudioContext ||
            window.webkitAudioContext
        )();

        ac.resume();

        [523, 659, 784, 1047].forEach((f, i) => {
            beep(f, i * .08, .12);
        });

        [
            [659, 0],
            [659, .18],
            [659, .36],
            [659, .72],
            [659, .9],
            [659, 1.08],
            [659, 1.44],
            [784, 1.62],
            [523, 1.8],
            [587, 1.98],
            [659, 2.16]
        ].forEach(([f, t]) => {
            beep(f, .5 + t, .17);
        });

    } catch (e) {}
}


// =========================
// 4. Confetti Effect
// =========================

function burst() {
    for (let i = 0; i < 28; i++) {
        const b = document.createElement('span');
        const a = i / 28 * 6.283;
        const d = 90 + Math.random() * 90;

        b.className = 'bit';

        b.style.background = [
            '#ffd35c',
            '#ff5d6c',
            '#6ee7a8',
            '#fff'
        ][i % 4];

        b.style.setProperty(
            '--x',
            Math.cos(a) * d + 'px'
        );

        b.style.setProperty(
            '--y',
            Math.sin(a) * d + 'px'
        );

        gift.appendChild(b);

        setTimeout(() => b.remove(), 1000);
    }
}


// =========================
// 5. Audio Initialization
// =========================

function unlock() {
    try {
        ac = ac || new (
            window.AudioContext ||
            window.webkitAudioContext
        )();

        ac.resume();

    } catch (e) {}
}

addEventListener('pointerdown', unlock);
addEventListener('keydown', unlock);


// =========================
// 6. Gift Jump Sound
// =========================

function hop(t) {
    const o = ac.createOscillator();
    const g = ac.createGain();
    const s = ac.currentTime + t;

    o.type = 'square';

    o.frequency.setValueAtTime(220, s);
    o.frequency.exponentialRampToValueAtTime(520, s + .12);

    g.gain.setValueAtTime(.1, s);
    g.gain.exponentialRampToValueAtTime(.001, s + .14);

    o.connect(g);
    g.connect(ac.destination);

    o.start(s);
    o.stop(s + .14);
}

gift.addEventListener('animationiteration', e => {
    if (
        e.animationName === 'wig' &&
        ac &&
        ac.state === 'running' &&
        !card.open
    ) {
        hop(.96);
        hop(1.28);
    }
});


// =========================
// 7. Open and Close Gift
// =========================

gift.onclick = () => {
    if (gift.classList.contains('open')) return;

    gift.classList.add('open');

    jingle();
    burst();

    setTimeout(() => {
        if (!card.open) {
            card.showModal();
        }

        card.focus({ preventScroll: true });
        card.scrollTop = 0;

    }, 1100);
};

$('close').onclick = () => {
    card.close();
};

card.onclose = () => {
    gift.classList.remove('open');
};


// =========================
// 8. Pixel Art Living Room
// =========================

// r(color, x, y, width, height)

const r = (c, a, b, w, h) => {
    room.fillStyle = c;
    room.fillRect(a, b, w, h);
};

let tick = 0;

function draw() {
    tick++;

    // Wall
    r('#8e2f3c', 0, 0, 160, 62);

    for (let i = 4; i < 160; i += 10) {
        r('#a33b48', i, 0, 3, 62);
    }

    // Floor
    r('#6b3f22', 0, 62, 160, 18);

    for (let y = 67; y < 80; y += 6) {
        r('#4d2c17', 0, y, 160, 1);
    }

    // Carpet
    r('#2d8a5f', 42, 70, 76, 8);
    r('#ffd35c', 44, 72, 72, 1);

    // Window
    r('#4d2c17', 8, 10, 32, 30);
    r('#14205a', 10, 12, 28, 26);
    r('#fff1c1', 29, 15, 5, 5);

    // Snow Outside Window
    for (let i = 0; i < 14; i++) {
        r(
            '#fff',
            10 + (i * 11) % 28,
            12 + (i * 7 + tick) % 25,
            1,
            1
        );
    }

    // Window Frame
    r('#4d2c17', 23, 12, 2, 26);
    r('#4d2c17', 10, 24, 28, 2);

    // Fireplace
    r('#b7603f', 54, 28, 52, 40);

    for (let y = 32; y < 68; y += 6) {
        r('#8c452c', 54, y, 52, 1);
    }

    r('#4d2c17', 50, 24, 60, 5);
    r('#1c0d0d', 65, 42, 30, 26);

    // Fire Animation
    [68, 73, 78, 83, 88].forEach((a, i) => {
        const h = 7 + (tick * 3 + i * 5) % 9;

        r('#ff7a2f', a, 66 - h, 5, h);

        r(
            '#ffd35c',
            a + 1,
            66 - Math.floor(h / 2),
            3,
            Math.floor(h / 2)
        );
    });

    r('#4d2c17', 67, 65, 26, 3);

    // Stockings
    [
        ['#d7263d', 56],
        ['#2d8a5f', 97]
    ].forEach(([c, a]) => {
        r('#fff', a, 29, 7, 3);
        r(c, a + 1, 32, 5, 9);
        r(c, a + 3, 38, 6, 4);
    });

    // Candles
    [58, 100].forEach(a => {
        r('#fff6e6', a, 17, 3, 7);
        r(
            tick % 2 ? '#ffd35c' : '#ff7a2f',
            a + 1, 14, 1, 3
        );
    });

    // Picture Frame
    r('#ffd35c', 72, 9, 16, 13);
    r('#14205a', 74, 11, 12, 9);
    r('#fff', 78, 14, 4, 6);

    // Christmas Tree Trunk
    r('#4d2c17', 134, 62, 6, 8);

    // Christmas Tree
    for (let i = 0; i < 24; i++) {
        const w = 4 + (i % 8) * 2
                    + Math.floor(i / 8) * 8;

        r(
            i % 8 > 5 ? '#1f6b45' : '#2d8a5f',
            137 - w / 2,
            14 + i * 2,
            w,
            2
        );
    }

    // Tree Star
    r('#ffd35c', 135, 9, 4, 5);

    // Tree Decorations
    [
        [134, 22],
        [141, 30],
        [130, 38],
        [143, 44],
        [126, 54],
        [138, 56],
        [148, 58]
    ].forEach(([a, b], i) => {
        r(
            (i + tick) % 2 ? '#ff5d6c' : '#ffd35c',
            a, b, 2, 2
        );
    });

    // Presents Under Tree
    [
        ['#d7263d', 118, 64],
        ['#3b6fd4', 146, 66]
    ].forEach(([c, a, b]) => {
        r(c, a, b, 11, 9);
        r('#ffd35c', a + 4, b, 3, 9);
    });
}

draw();

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setInterval(draw, 300);
}


// =========================
// 9. Snow Animation
// =========================

const cv = $('snow');
const x = cv.getContext('2d');

let W, H;

function size() {
    W = cv.width = innerWidth;
    H = cv.height = innerHeight;
}

size();

addEventListener('resize', size);

const flakes = Array.from({ length: 150 }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    r: Math.random() * 3 + 1,
    p: Math.random() * 6
}));

(function fall() {
    x.clearRect(0, 0, W, H);
    x.fillStyle = '#fffc';

    for (const f of flakes) {
        f.y += f.r * .35;
        f.p += .015;
        f.x += Math.sin(f.p) * .5;

        if (f.y > H) {
            f.y = -5;
            f.x = Math.random() * W;
        }

        x.beginPath();
        x.arc(f.x, f.y, f.r, 0, 7);
        x.fill();
    }

    requestAnimationFrame(fall);
})();


// =========================
// 10. Background Music
// =========================

const music = new Audio('music.mp3');

music.loop = true;
music.volume = 1;

function startMusic() {
    music.play().catch(() => {});
}

addEventListener('click', startMusic, { once: true });
addEventListener('keydown', startMusic, { once: true });