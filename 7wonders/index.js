const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

const navLinks = document.querySelectorAll('.nav-menu li a');
navLinks.forEach(link => link.addEventListener('click', () => navMenu.classList.remove('active')));

const timelineItems = document.querySelectorAll('.timeline-item');

function showTimelineItems() {
    const triggerBottom = window.innerHeight * 0.85;
    timelineItems.forEach(item => {
        const itemTop = item.getBoundingClientRect().top;
        if (itemTop < triggerBottom) {
            item.classList.add('show');
        }
    });
}

window.addEventListener('scroll', showTimelineItems);
window.addEventListener('load', showTimelineItems);
