
const frame = document.querySelector(".frame");

let isDragging = false;
let startX, startY;
let currentX = 0, currentY = 0;

frame.addEventListener("mousedown", (e) => {
    isDragging = true;
    frame.classList.add("dragging");

    startX = e.clientX - currentX;
    startY = e.clientY - currentY;
});

document.addEventListener("mousemove", (e) => {
    if (!isDragging) return;

    currentX = e.clientX - startX;
    currentY = e.clientY - startY;

    // Limita o movimento
    currentX = Math.max(-600, Math.min(600, currentX));
    currentY = Math.max(-230, Math.min(230, currentY));

    frame.style.transform = `translate(${currentX}px, ${currentY}px)`;
});

document.addEventListener("mouseup", () => {
    if (!isDragging) return;

    isDragging = false;
    frame.classList.remove("dragging");

    currentX = 0;
    currentY = 0;

    frame.style.transform = "translate(0,0)";
});

const lenis = new Lenis({
    duration: 1.8,
    smoothWheel: true,
    wheelMultiplier: 1,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

document.getElementById("btnSobre").addEventListener("click", (e) => {
    e.preventDefault();

    lenis.scrollTo("#sobre", {
        duration: 2,
        easing: (t) => 1 - Math.pow(1 - t, 4)
    });
});