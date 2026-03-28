// --- 1. Custom Cursor Logic ---
const cursorDot = document.querySelector(".cursor-dot");
const cursorOutline = document.querySelector(".cursor-outline");

window.addEventListener("mousemove", function (e) {
    const posX = e.clientX;
    const posY = e.clientY;

    // Dot follows immediately
    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    // Outline follows with slight delay (animation in CSS)
    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});

// --- 2. Scroll Reveal Animations ---
ScrollReveal().reveal('.hero-left', { origin: 'left', distance: '50px', duration: 1000, delay: 200 });
ScrollReveal().reveal('.hero-right', { origin: 'right', distance: '50px', duration: 1000, delay: 400 });
ScrollReveal().reveal('.about-img', { origin: 'left', distance: '50px', duration: 1000, delay: 200 });
ScrollReveal().reveal('.about-content', { origin: 'right', distance: '50px', duration: 1000, delay: 300 });
ScrollReveal().reveal('.project-card', { interval: 200, origin: 'bottom', distance: '30px' });

// --- 3. Form Handling ---
function sendWhatsApp() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Replaced with your number
    const phone = "919652835108"; 

    const text = `Name: ${name}%0AEmail: ${email}%0AMessage: ${message}`;
    const link = `https://wa.me/${phone}?text=${text}`;

    window.open(link, "_blank");
}

function handleFormSubmit(event) {
    event.preventDefault();
    const form = event.target;
    // Updated to your email
    const formAction = "https://formsubmit.co/gundlapallytharun28@gmail.com"; 

    const formData = new FormData(form);
    fetch(formAction, {
        method: "POST",
        body: formData,
    })
    .then(() => {
        alert("Email sent successfully!");
        form.reset();
    })
    .catch(() => {
        alert("Failed to send email. Please try again.");
    });
}