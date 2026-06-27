const container = document.querySelector(".container");
let gridSize = 16;

function createGrid(gridSize) {
    for(let i=0; i < gridSize; i++) {
        for(let j=0; j < gridSize; j++) {
            const cell = document.createElement("div");
            cell.classList.add("cell");
            cell.style.width = cell.style.height = `${960/gridSize}px`;
            cell.hoverCount = 0;
            container.appendChild(cell);
        }
    }
}
    
function generateRandomColor() {
    return Math.floor(Math.random() * 256);
}

container.addEventListener("mouseover", (event) => {
    let target = event.target;
    if(target.classList.contains("cell")) {
        if(target.hoverCount === 0) {
            const r = generateRandomColor();
            const g = generateRandomColor();
            const b = generateRandomColor();
            target.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
            target.style.opacity = 0;
        }
        target.hoverCount++;
        target.style.opacity = `${target.hoverCount/10}`;
    }
});

const button = document.querySelector(".button");
button.addEventListener("click", (event) => {
    gridSize = prompt("Enter the number of squares in each row (max 100 allowed): ", "16");

    while(gridSize > 100) {
        gridSize = prompt("The number of squares should be less than 100. Please enter again: ", "16");
    }

    if(gridSize !== null) {
        container.textContent = "";
        createGrid(gridSize);
    }
});

createGrid(gridSize);
