const container = document.querySelector(".container");

function renderGrid(numRows){
    const gridSize = calculateGridSize(numRows)+"px";
    for (let i =0; i<numRows*numRows; i++){
        const square = document.createElement("div");
        square.id = i;
        square.classList = "square";
        square.style.minWidth = gridSize;
        square.style.minHeight = gridSize;
        square.addEventListener("mouseenter", () => {
            square.style.backgroundColor = getRandomColor();
        });
        container.appendChild(square);
    }
}
function getRandomColor(){
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}
function calculateGridSize(rowLength){
    const GRID_SIZE = 800;
    const size = Math.floor(GRID_SIZE / rowLength);
    return size;
}

const btn = document.querySelector("button");
btn.addEventListener("click", () => {
    let ans = Number(prompt("Enter number of rows you would like the new grid to have:"));
    container.textContent="";
    renderGrid(ans > 100 ? 16 : ans);
}
);


renderGrid(16);