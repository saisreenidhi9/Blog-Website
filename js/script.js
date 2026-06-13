// ===============================
// Blog Search Function
// ===============================

function searchBlogs() {
    const input = document.getElementById("searchBox").value.toLowerCase().trim();
    const cards = document.querySelectorAll(".blog-card");
    const msg = document.getElementById("noResults");

    let found = false;

    cards.forEach((card, index) => {
        const text = card.innerText.toLowerCase();

        const match = text.includes(input);

        if (match) {
            card.classList.remove("hide");
            found = true;

            // small stagger animation for smooth feel
            card.style.transitionDelay = (index * 30) + "ms";
        } else {
            card.classList.add("hide");
        }
    });

    if (input === "") {
        msg.innerText = "";
        return;
    }

    msg.innerText = found ? "" : "No matching blogs found.";
}



// ===============================
// Contact Form Validation
// ===============================

function validateForm() {

    let name = document.getElementById("name").value.trim();

    let email = document.getElementById("email").value.trim();

    let message = document.getElementById("message").value.trim();

    if (name == "") {

        alert("Please enter your name.");

        return false;
    }

    if (email == "") {

        alert("Please enter your email.");

        return false;
    }

    let emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        alert("Please enter a valid email address.");

        return false;
    }

    if (message == "") {

        alert("Please enter your message.");

        return false;
    }

    if (message.length < 10) {

        alert("Message should contain at least 10 characters.");

        return false;
    }

    alert("Message submitted successfully!");

    return true;
}



// ===============================
// Smooth Scrolling
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e) {

        e.preventDefault();

        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({

                behavior: "smooth"

            });

    });

});



// ===============================
// Navbar Shadow on Scroll
// ===============================

window.addEventListener("scroll", function() {

    const nav = document.querySelector("nav");

    if (window.scrollY > 30) {

        nav.style.boxShadow =
            "0 3px 12px rgba(0,0,0,0.2)";

    }

    else {

        nav.style.boxShadow = "none";

    }

});



// ===============================
// Fade-in Animation for Blog Cards
// ===============================

window.addEventListener("load", function() {

    let cards = document.querySelectorAll(".blog-card");

    cards.forEach(function(card, index) {

        card.style.opacity = "0";

        card.style.transform = "translateY(40px)";

        card.style.transition =
            "all 0.6s ease";

        setTimeout(function() {

            card.style.opacity = "1";

            card.style.transform = "translateY(0px)";

        }, index * 200);

    });

});

window.searchBlogs = function () {
    const input = document.getElementById("searchBox").value.toLowerCase().trim();
    const cards = document.querySelectorAll(".blog-card");
    const msg = document.getElementById("noResults");

    let found = false;

    cards.forEach(card => {
        const title = card.querySelector("h2").innerText.toLowerCase();
        const text = card.querySelector(".content").innerText.toLowerCase();

        const match = title.includes(input) || text.includes(input);

        card.style.display = match ? "" : "none";

        if (match) found = true;
    });

    if (input === "") {
        msg.innerText = "";
        return;
    }

    msg.innerText = found ? "" : "No matching blogs found.";
};

