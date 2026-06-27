const container = document.querySelector(".container");
let gridSize = 16;

function createGrid(gridSize) {
    for(let i=0; i < gridSize; i++) {
        for(let j=0; j < gridSize; j++) {
            const cell = document.createElement("div");
            cell.classList.add("cell");
            cell.style.width = cell.style.height = `${960/gridSize}px`;
            container.appendChild(cell);
        }
    }
}
    

container.addEventListener("mouseover", (event) => {
    let target = event.target;
    if(target.classList.contains("cell"))
        target.classList.add("hover");
});

const button = document.querySelector(".button");
button.addEventListener("click", (event) => {
    gridSize = prompt("Enter the number of squares in each row (max 100 allowed): ", "16");

    while(gridSize > 100) {
        gridSize = prompt("The number of squares should be less than 100. Please enter again: ", "16");
    }
    container.textContent = "";
    createGrid(gridSize);
});

createGrid(gridSize);
