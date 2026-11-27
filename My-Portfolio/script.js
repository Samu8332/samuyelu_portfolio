
// ==================================
// 1. MOBILE MENU
// ==================================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});


// ==================================
// 2. TYPING ANIMATION
// ==================================

const typingElement = document.getElementById("typing");

const roles = [
    "Frontend Developer",
    "Web Developer",
    "Python Developer"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentRole = roles[roleIndex];

    typingElement.textContent = currentRole.substring(
        0,
        charIndex
    );

    if (!deleting) {
        charIndex++;

        if (charIndex > currentRole.length) {
            deleting = true;
            setTimeout(typeEffect, 1000);
            return;
        }

    } else {
        charIndex--;

        if (charIndex < 0) {
            deleting = false;
            charIndex = 0;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(typeEffect, deleting ? 60 : 120);
}

typeEffect();


// ==================================
// 3. SCROLL REVEAL
// ==================================

const revealElements = document.querySelectorAll(
    ".section, .project-card"
);

const revealObserver = new IntersectionObserver(
    function (entries) {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                revealObserver.unobserve(entry.target);
            }

        });

    },
    {
        threshold: 0.15
    }
);

revealElements.forEach(element => {
    element.classList.add("reveal");
    revealObserver.observe(element);
});


// ==================================
// 4. SKILLS ANIMATION
// ==================================

const skillsSection = document.getElementById("skills");

const skillObserver = new IntersectionObserver(
    function (entries) {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                document.querySelectorAll(".progress-bar")
                    .forEach(bar => {

                        bar.style.width = bar.dataset.width;

                    });

                skillObserver.unobserve(skillsSection);
            }

        });

    },
    {
        threshold: 0.3
    }
);

skillObserver.observe(skillsSection);


// ==================================
// 5. ACTIVE NAVBAR
// ==================================

const sections = document.querySelectorAll(
    "section[id]"
);

const navItems = document.querySelectorAll(
    ".nav-links a"
);

const activeObserver = new IntersectionObserver(
    function (entries) {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                navItems.forEach(link => {
                    link.classList.remove("active");
                });

                const activeLink = document.querySelector(
                    '.nav-links a[href="#' +
                    entry.target.id + '"]'
                );

                if (activeLink) {
                    activeLink.classList.add("active");
                }
            }

        });

    },
    {
        threshold: 0.4
    }
);

sections.forEach(section => {
    activeObserver.observe(section);
});


// ==================================
// 6. BACK TO TOP
// ==================================

const backToTop = document.createElement("button");

backToTop.id = "backToTop";
backToTop.innerHTML = "↑";
backToTop.setAttribute("aria-label", "Back to top");

document.body.appendChild(backToTop);

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }

});

backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
