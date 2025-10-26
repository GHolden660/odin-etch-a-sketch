const container = document.querySelector(".container");

for (let i =0; i<256; i++){
    const square = document.createElement("div");
    square.id = i;
    square.classList = "square";
    square.addEventListener("mouseenter", () => {
        square.classList += " colored";
    });
    container.appendChild(square);
}