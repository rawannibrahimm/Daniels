// Typyed JS
var typed = new Typed('#element', {
    strings: ['<b>Larry Daniels</b>', '<b>Developer</b>', '<b>Designer</b>'],
    typeSpeed: 20,
    backSpeed: 20,
    startDelay: 500,    
    backDelay: 2000,   
    loop: true,
    loopCount: Infinity,
});

// To adjust width on screens smaller than md
function toggleContainerClass() {
    const container = document.querySelector('.container-resized');

    if (window.innerWidth <= 991) {
    container.classList.remove('container');
    container.classList.add('container-fluid');
    } else {
    container.classList.remove('container-fluid');
    container.classList.add('container');
    }
}

// Run on page load
toggleContainerClass();
// Run on resize
window.addEventListener('resize', toggleContainerClass);

// When the user scrolls down more than 72px, JS adds the .navbar-scrolled class.
window.addEventListener("scroll", function () {
    const navBar = document.querySelector("nav");
    if (window.scrollY > 72) { 
        navBar.classList.add("navbar-scrolled");
    } else {
        navBar.classList.remove("navbar-scrolled");
    }
});