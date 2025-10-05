const container = document.getElementById("container");
const slider = document.getElementById("slider");
const sliderValue = document.getElementById("sliderValue");

const normButton = document.getElementById("normButton");
const rainbowButton = document.getElementById("rainbowButton");
const eraseButton = document.getElementById("eraseButton");

createGrid(16);

sliderValue.textContent = slider.value;

slider.addEventListener("input", () => {
    sliderValue.textContent = slider.value;
    createGrid(slider.value);
});

eraseButton.addEventListener ("click", () => {
    clearBoard();
});

function clearBoard () {
    const boxes = document.querySelectorAll(".box");
    boxes.forEach(box => {
        box.style.background = "white";
    });
}

let drawBlack = true;

normButton.addEventListener ("click", () => {
    drawBlack = true;
});

rainbowButton.addEventListener("click", () => {
    drawBlack = false;
})

function getRandomColor() {
    const red = Math.floor(Math.random() * 256);
    const green = Math.floor(Math.random() * 256);
    const blue = Math.floor(Math.random() * 256);

    return `rgb(${red}, ${green}, ${blue})`;
}

function createGrid (value) {
    container.innerHTML = "";
    
    for (let i = 0; i < value; i++) {
        const row = document.createElement("div");
        row.classList.add("row");

        for (let j = 0; j < value; j++) {
            const box = document.createElement("div");
            box.classList.add("box");
            row.appendChild(box);
            box.addEventListener("mouseenter", () => {
                if (drawBlack) {
                    box.style.background = "black";
                }
                else if (!drawBlack) {
                    box.style.background = getRandomColor();
                }
            });
        }
        container.appendChild(row);
    }
}
