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
            square.classList = "square colored";
        });
        container.appendChild(square);
    }
}

function calculateGridSize(rowLength){
    const GRID_SIZE = 800;
    const size = Math.floor(GRID_SIZE / rowLength);
    console.log(size);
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
calculateGridSize(16);