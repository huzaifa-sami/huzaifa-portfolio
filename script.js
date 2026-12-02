
// Welcome message in browser console
console.log("Welcome to Huzaifa Sami's Portfolio!");

// Smooth scrolling for navigation
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function(event) {
        const target = document.querySelector(
            this.getAttribute('href')
        );

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ==================================
// PREMIUM PORTFOLIO ANIMATIONS
// ==================================


// 1. SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    '.section > h2, .section > p, .skill-card, ' +
    '.project-card, .experience-card, .cert-card, ' +
    '.education-card, .about-info div'
);

if ('IntersectionObserver' in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add('visible');

                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach((element, index) => {

        element.classList.add('reveal');

        element.style.transitionDelay =
            `${(index % 3) * 100}ms`;

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach(element => {
        element.classList.add('visible');
    });

}


// 2. TYPING ANIMATION

const heroTitle = document.querySelector('.hero h2');

if (heroTitle) {

    const roles = [
        'AI & Machine Learning Developer',
        'Machine Learning Enthusiast',
        'Python Developer',
        'AI Automation Developer'
    ];

    let roleIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    heroTitle.classList.add('typing-title');

    function typeEffect() {

        const currentRole = roles[roleIndex];

        if (!deleting) {

            heroTitle.textContent =
                currentRole.substring(0, characterIndex + 1);

            characterIndex++;

            if (characterIndex === currentRole.length) {

                deleting = true;

                setTimeout(typeEffect, 1800);
                return;
            }

        } else {

            heroTitle.textContent =
                currentRole.substring(0, characterIndex - 1);

            characterIndex--;

            if (characterIndex === 0) {

                deleting = false;

                roleIndex = (roleIndex + 1) % roles.length;

            }

        }

        setTimeout(
            typeEffect,
            deleting ? 45 : 85
        );

    }

    typeEffect();

}


// 3. SCROLL PROGRESS BAR

const progressBar = document.createElement('div');

progressBar.className = 'scroll-progress';

document.body.appendChild(progressBar);

function updateScrollProgress() {

    const scrollableHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress = scrollableHeight > 0
        ? (window.scrollY / scrollableHeight) * 100
        : 0;

    progressBar.style.width = `${progress}%`;

}

window.addEventListener('scroll', updateScrollProgress);

updateScrollProgress();


// 4. CONSOLE WELCOME MESSAGE

console.log(
    'Welcome to Huzaifa Sami Portfolio!'
);

console.log(
    'AI | Machine Learning | Software Development'
);
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});
window.addEventListener("scroll", () => {
    const scrollProgress = document.getElementById("scroll-progress");

    const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress =
        (window.scrollY / scrollableHeight) * 100;

    scrollProgress.style.width = progress + "%";
});
const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let currentSection = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }
    });

    navItems.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }
    });
});

const copyEmailButton = document.getElementById("copy-email");

copyEmailButton.addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(
            "Shaikhhuzaifakhan67@gmail.com"
        );

        copyEmailButton.textContent = "Copied! ✓";

        setTimeout(() => {
            copyEmailButton.textContent = "Copy Email";
        }, 2000);

    } catch (error) {
        copyEmailButton.textContent = "Copy unavailable";
    }
});
