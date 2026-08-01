let current = 1;

function nextScreen() {
    document.getElementById("screen" + current).classList.remove("active");
    current++;
    document.getElementById("screen" + current).classList.add("active");
}

function startConfetti() {
    const canvas = document.getElementById("confetti");
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    for (let i = 0; i < 200; i++) {
        ctx.fillRect(
            Math.random() * canvas.width,
            Math.random() * canvas.height,
            5,
            5
        );
    }
}