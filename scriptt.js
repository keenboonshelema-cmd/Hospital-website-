

/* ===========================================
   Kuyu General Hospital
   script.js
=========================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* ===============================
       Sticky Navbar Shadow
    =============================== */

    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", function () {
        if (window.scrollY > 50) {
            navbar.classList.add("shadow");
        } else {
            navbar.classList.remove("shadow");
        }
    });

    /* ===============================
       Smooth Scrolling
    =============================== */

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {
                e.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });
            }

        });

    });

    /* ===============================
       Fade In Animation
    =============================== */

    const cards = document.querySelectorAll(".card");

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

            }

        });

    });

    cards.forEach(card => {

        card.style.opacity = "0";
        card.style.transform = "translateY(50px)";
        card.style.transition = "0.8s";

        observer.observe(card);

    });

    /* ===============================
       Counter Animation
    =============================== */

    const counters = document.querySelectorAll(".statistics h2");

    counters.forEach(counter => {

        const updateCounter = () => {

            const target = parseInt(counter.innerText);

            if (isNaN(target)) return;

            let count = 0;

            const increment = Math.ceil(target / 100);

            const timer = setInterval(() => {

                count += increment;

                if (count >= target) {

                    counter.innerText = target + "+";
                    clearInterval(timer);

                } else {

                    counter.innerText = count;

                }

            }, 20);

        };

        updateCounter();

    });

});

/* ===========================================
   Scroll To Top Button
=========================================== */

const topButton = document.createElement("button");

topButton.innerHTML = "↑";

topButton.id = "topBtn";

document.body.appendChild(topButton);

topButton.style.position = "fixed";
topButton.style.bottom = "20px";
topButton.style.right = "20px";
topButton.style.width = "50px";
topButton.style.height = "50px";
topButton.style.border = "none";
topButton.style.borderRadius = "50%";
topButton.style.background = "#0d6efd";
topButton.style.color = "#fff";
topButton.style.fontSize = "22px";
topButton.style.cursor = "pointer";
topButton.style.display = "none";
topButton.style.zIndex = "9999";

window.addEventListener("scroll", function () {

    if (window.pageYOffset > 300) {

        topButton.style.display = "block";

    } else {

        topButton.style.display = "none";

    }

});

topButton.addEventListener("click", function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

/* ===========================================
   Current Year in Footer
=========================================== */

const year = new Date().getFullYear();

const footerText = document.querySelector("footer .text-center p");

if (footerText) {

    footerText.innerHTML =
        "&copy; " + year + " Kuyu General Hospital. All Rights Reserved.";

}

/* ===========================================
   Appointment Form Validation
=========================================== */

const appointmentForm = document.querySelector("#appointmentForm");

if (appointmentForm) {

    appointmentForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = document.querySelector("#name").value.trim();
        const phone = document.querySelector("#phone").value.trim();
        const date = document.querySelector("#date").value;

        if (name === "" || phone === "" || date === "") {

            alert("Please fill in all required fields.");

            return;

        }

        alert("Appointment submitted successfully!");

        appointmentForm.reset();

    });

}

/* ===========================================
   Contact Form Validation
=========================================== */

const contactForm = document.querySelector("#contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        alert("Thank you for contacting Kuyu General Hospital.");

        contactForm.reset();

    });

}