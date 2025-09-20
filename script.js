const noBtn = document.getElementById("noBtn");
const questionContainer = document.getElementById("questionContainer");

noBtn.addEventListener("mouseover", () => {
    const maxX = questionContainer.offsetWidth - noBtn.offsetWidth;
    const maxY = questionContainer.offsetHeight - noBtn.offsetHeight;

    const newX = Math.floor(Math.random() * maxX);
    const newY = Math.floor(Math.random() * maxY);

    noBtn.style.left = `${newX}px`;
    noBtn.style.top = `${newY}px`;
});