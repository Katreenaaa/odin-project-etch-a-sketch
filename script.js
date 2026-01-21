// Select DOM elements
const container = document.getElementById("container");
const resetBtn = document.getElementById("resetBtn");

// Create grid function
function createGrid(size) {
  // Clear existing grid
  container.innerHTML = "";

  // Calculate square size
  const squareSize = 960 / size;

  // Create squares
  for (let i = 0; i < size * size; i++) {
    const square = document.createElement("div");
    square.classList.add("square");

    // Set square dimensions
    square.style.width = `${squareSize}px`;
    square.style.height = `${squareSize}px`;

    // Initialize opacity for progressive darkening (optional)
    square.style.opacity = 0;

    // Hover effect
    square.addEventListener("mouseenter", () => {
      // Random RGB color
      const r = Math.floor(Math.random() * 256);
      const g = Math.floor(Math.random() * 256);
      const b = Math.floor(Math.random() * 256);

      square.style.backgroundColor = `rgb(${r}, ${g}, ${b}`;

      // Progressive darkening (10% per hover)
      let currentOpacity = Number(square.style.opacity);
      if (currentOpacity < 1) {
        square.style.opacity = currentOpacity + 0.1;
      }
    });

    container.appendChild(square);
  }
}

// Button click handler
resetBtn.addEventListener("click", () => {
  let newSize = prompt("Enter number of squares per side (max 100):");

  if (newSize === null) return;

  newSize = Number(newSize);

  if (newSize > 100) newSize = 100;
  if (newSize < 1 || isNaN(newSize)) return;

  createGrid(newSize);
});

// Initial grid
createGrid(64);
