let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');
menuIcon.onClick = () =>{
    menuIcon.classList.toggle('bx-x')
    navbar.classList.toggle('active');
}
const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        const targetId = link.getAttribute("href").substring(1);
        const targetSection = document.getElementById(targetId);

        targetSection.scrollIntoView({
            behavior: "smooth"
        });

        // Close navbar on mobile after click
        if(navbar.classList.contains("active")) {
            navbar.classList.remove("active");
        }
    });
});

// ===== FORM VALIDATION =====
const contactForm = document.querySelector(".contact form");

contactForm.addEventListener("submit", (e) => {
    e.preventDefault(); // prevent default submission

    const name = contactForm.querySelector('input[type="text"]').value.trim();
    const email = contactForm.querySelector('input[type="email"]').value.trim();
    const phone = contactForm.querySelector('input[type="number"]').value.trim();
    const subject = contactForm.querySelectorAll('input[type="text"]')[1].value.trim();
    const message = contactForm.querySelector("textarea").value.trim();

    if (!name || !email || !phone || !subject || !message) {
        alert("Please fill in all fields before submitting!");
        return;
    }

    // If all fields are filled, simulate submission
    alert("Thank you! Your message has been sent.");
    contactForm.reset(); // clear the form
});
document.getElementById("contactBtn").addEventListener("click", () => {
    document.getElementById("contact").scrollIntoView({
        behavior: "smooth"
    });
});