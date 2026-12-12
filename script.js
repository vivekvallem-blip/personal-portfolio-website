// Display current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Contact Form Functionality
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
        document.getElementById("formMessage").textContent =
            "Please fill in all fields.";
        return;
    }

    document.getElementById("formMessage").textContent =
        "Thank you, " + name + "! Your message has been received.";

    contactForm.reset();
});