
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.classList.toggle("active", isOpen);

    menuToggle.setAttribute("aria-expanded", isOpen);

});

const links = document.querySelectorAll(".nav-links a");

links.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});



const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const submitButton = contactForm.querySelector(
        'button[type="submit"]'
    );

    const formData = new FormData(contactForm);

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    formStatus.textContent = "";

    try {

        const response = await fetch(contactForm.action, {

            method: "POST",

            body: formData,

            headers: {
                "Accept": "application/json"
            }

        });

        if (response.ok) {

            formStatus.textContent =
                "Message sent successfully! Thank you.";

            formStatus.style.color = "#22c55e";

            contactForm.reset();

        } else {

            formStatus.textContent =
                "Failed to send message. Please try again.";

            formStatus.style.color = "#ef4444";

        }

    } catch (error) {

        formStatus.textContent =
            "Network error. Please check your connection.";

        formStatus.style.color = "#ef4444";

    } finally {

        submitButton.disabled = false;

        submitButton.textContent = "Send message";

    }

    

});

const currentYear = document.getElementById("current-year");

currentYear.textContent = new Date().getFullYear();

const sections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(".nav-links a");

function updateActiveNavigation() {

    let currentSection = "";

    const navbarHeight =
        document.getElementById("navbar").offsetHeight;

    sections.forEach(function (section) {

        const sectionTop =
            section.getBoundingClientRect().top;

        if (sectionTop <= navbarHeight + 100) {

            currentSection = section.id;

        }

    });

    if (window.scrollY > 0 &&
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5) {

        currentSection = "contact";

    }

    navigationLinks.forEach(function (link) {

        const isActive =
            link.getAttribute("href") === "#" + currentSection;

        link.classList.toggle("active", isActive);

        if (isActive) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }

    });

}

window.addEventListener("scroll", updateActiveNavigation);
window.addEventListener("resize", updateActiveNavigation);

updateActiveNavigation();