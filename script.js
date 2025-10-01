AOS.init();

const backToTopBtn = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {
    const home = document.getElementById("home");
    if (window.scrollY > home.offsetHeight - 100) {
        backToTopBtn.classList.add("show");
    } else {
        backToTopBtn.classList.remove("show");
    }
});

backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.getElementById('menu-btn');
    const sidebarMenu = document.getElementById('sidebar-menu');
    const overlay = document.getElementById('overlay');
    const sidebarLinks = sidebarMenu.querySelectorAll('a');

    function openMenu() {
        sidebarMenu.classList.remove('-translate-x-full');
        overlay.classList.remove('hidden');
        setTimeout(() => {
            overlay.classList.add('opacity-100');
        }, 10);
    }

    function closeMenu() {
        sidebarMenu.classList.add('-translate-x-full');
        overlay.classList.remove('opacity-100');
        setTimeout(() => {
            overlay.classList.add('hidden');
        }, 300);
    }

    menuBtn.addEventListener('click', () => {
        if (sidebarMenu.classList.contains('-translate-x-full')) {
            openMenu();
        } else {
            closeMenu();
        }
    });

    overlay.addEventListener('click', closeMenu);

    sidebarLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetEl = document.getElementById(targetId);
            if (targetEl) {
                targetEl.scrollIntoView({
                    behavior: 'smooth'
                });
            }
            closeMenu();
        });
    });
});

// Wave animation
const svg = document.getElementById('wave-full-multi');
svg.innerHTML = '';

const waveConfigs = [{
        color: '#3b82f6',
        speed: 0.015,
        offset: 0,
        amplitude: 30
    },
    {
        color: '#9333ea',
        speed: 0.01,
        offset: 100,
        amplitude: 40
    },
    {
        color: '#10b981',
        speed: 0.02,
        offset: 200,
        amplitude: 25
    },
    {
        color: '#f59e0b',
        speed: 0.008,
        offset: 300,
        amplitude: 35
    }
];

waveConfigs.forEach(config => {
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('fill', config.color);
    path.setAttribute('fill-opacity', config.opacity || 0.5);
    svg.appendChild(path);

    let t = 0;
    const animate = () => {
        const width = 1440;
        const baseHeight = 180;
        const frequency = 0.004;
        const points = [];

        for (let x = 0; x <= width; x += 10) {
            const y = baseHeight + Math.sin(x * frequency + t + config.offset) * config.amplitude;
            points.push(`${x},${y}`);
        }

        const d = `M0,320 L${points.join(' ')} L1440,320 Z`;
        path.setAttribute('d', d);

        t += config.speed;
        requestAnimationFrame(animate);
    };

    animate();
});