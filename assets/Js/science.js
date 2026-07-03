
// ─── Hamburger menu ───
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
        mobileMenu.classList.toggle('science-page-open');
        const spans = hamburger.querySelectorAll('span');
        const isOpen = mobileMenu.classList.contains('science-page-open');
        if (spans[0]) spans[0].style.transform = isOpen ? 'rotate(45deg) translate(5px, 5px)' : '';
        if (spans[1]) spans[1].style.opacity = isOpen ? '0' : '1';
        if (spans[2]) spans[2].style.transform = isOpen ? 'rotate(-45deg) translate(5px, -5px)' : '';
    });
}

// ─── Stagger child fade-ups ───
document.querySelectorAll('.science-page-mod-cards, .science-page-loop-steps, .science-page-rf-grid').forEach(function (parent) {
    parent.querySelectorAll('.science-page-mod-card, .science-page-loop-step, .science-page-rf-card').forEach(function (child, i) {
        child.classList.add('science-page-fade-up');
        child.style.transitionDelay = (i * 0.07) + 's';
    });
});

document.querySelectorAll('.science-page-timeline .science-page-tl-item').forEach(function (el, i) {
    el.classList.add('science-page-fade-up');
    el.style.transitionDelay = (i * 0.1) + 's';
});

// ─── Scroll fade-in observer ───
var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
        if (e.isIntersecting) {
            e.target.classList.add('science-page-visible');
            observer.unobserve(e.target);
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll('.science-page-fade-up').forEach(function (el) {
    observer.observe(el);
});

// ─── Nav active state on scroll ───
var sections = document.querySelectorAll('section');
window.addEventListener('scroll', function () {
    var current = '';
    sections.forEach(function (s) {
        if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
});

// ─── Connector line fill observer & logic ───
(function () {
    var flowSection = document.querySelector('.science-page-flow');
    var flowInView = false;

    if (flowSection) {
        var sectionObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                flowInView = e.isIntersecting;
            });
        }, { threshold: 0 });
        sectionObserver.observe(flowSection);

        window.addEventListener('scroll', function () {
            if (!flowInView) return;
            var connectors = document.querySelectorAll('.science-flow-connector');
            var viewportHeight = window.innerHeight;
            connectors.forEach(function (conn) {
                var rect = conn.getBoundingClientRect();
                // Start filling when the connector top enters 90% of the viewport height
                // Fully filled when the connector top reaches 40% of the viewport height
                var start = viewportHeight * 0.9;
                var end = viewportHeight * 0.4;
                var progress = (start - rect.top) / (start - end);
                progress = Math.max(0, Math.min(1, progress));
                var fill = conn.querySelector('.science-flow-line-fill');
                if (fill) {
                    fill.style.transform = 'scaleY(' + progress + ')';
                }
            });
        });
    }
})();
