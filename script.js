const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("open");

});


const links = document.querySelectorAll("#navLinks a");

links.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("open");

    });

});


document.getElementById("year").textContent =
    new Date().getFullYear();