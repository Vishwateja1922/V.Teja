/**
 * SECURITY MODULE
 * Blocks Right-Click, Dragging, and Developer Shortcuts
 */
document.addEventListener('contextmenu', e => e.preventDefault());

document.addEventListener('dragstart', e => {
    if (e.target.nodeName === 'IMG') e.preventDefault();
});

document.addEventListener('keydown', e => {
    // Block F12, Ctrl+Shift+I (Inspect), Ctrl+U (Source), Ctrl+S (Save)
    if (
        e.key === "F12" || 
        ((e.ctrlKey || e.metaKey) && (e.key === "u" || e.key === "s")) ||
        (e.ctrlKey && e.shiftKey && e.key === "I")
    ) {
        e.preventDefault();
    }
});

/**
 * SCROLL REVEAL MODULE
 */
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal').forEach((el) => {
    observer.observe(el);
});

/**
 * SMOOTH SCROLL FOR NAV
 */
document.querySelector('.nav-cta').addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector('#contact').scrollIntoView({
        behavior: 'smooth'
    });
});