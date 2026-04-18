const canvas = document.querySelector("#delimiter");
const ctx = canvas.getContext("2d");

canvas.width = canvas.clientWidth;
canvas.height = canvas.clientHeight;

ctx.fillStyle = "green";
ctx.fillRect(0,0,canvas.width, canvas.height);

const sketchCtn = document.querySelector(".sketch_ctn");
sketchCtn.addEventListener('dragstart', (e) => e.preventDefault());

const resizeBtn = document.createElement("button");

resizeBtn.textContent = 'Resize the sketching grid';

resizeBtn.setAttribute("style", "border-radius: 15%; font-size: 1.5em; padding: 5px; margin: 8px auto; display: block");

sketchCtn.insertAdjacentElement('beforebegin', resizeBtn);

const para = document.querySelector(".sensor");

para.setAttribute("style", "position: fixed; top: 10px; left: 30px");

let drawing = false;

window.addEventListener("mousedown", () => {drawing = true; para.textContent = "MouseDown"});
window.addEventListener("mouseup", () => {drawing = false; para.textContent = "MouseUp"});

let gridSize = 960 / 16;
for (let grid = 0; grid < 16 ** 2; grid++){
    let newGrid = document.createElement("div");
    newGrid.setAttribute("style", `height: ${gridSize}px; width: ${gridSize}px; margin: 0; padding: 0; background-color: black; opacity: 0.1`);
    newGrid.addEventListener("mouseenter", (e)=>{
        let oldOp = +(e.currentTarget.style.opacity);
        let newOp = (oldOp <= 10.0 && drawing) ? oldOp + 0.1 : oldOp; 
        e.currentTarget.style.opacity = newOp;
    })
    sketchCtn.appendChild(newGrid);
}

resizeBtn.addEventListener("click", ()=>{
    let newSize;
    do {
        newSize = parseInt(prompt("Enter the new resolution for sketching grid. Default is 16*16: \n"));
    } while (Number.isNaN(newSize))
    
    let gridSize = 960 / newSize;
    sketchCtn.innerHTML = '';
    for (let grid = 0; grid < newSize ** 2; grid++){
        let newGrid = document.createElement("div");
        newGrid.setAttribute("style", `height: ${gridSize}px; width: ${gridSize}px; margin: 0; padding: 0; background-color: black; opacity: 0.1`);
        newGrid.addEventListener("mouseenter", (e)=>{
            let oldOp = +(e.currentTarget.style.opacity);
            let newOp = (oldOp < 10.0 && drawing) ? oldOp + 0.1 : oldOp; 
            e.currentTarget.style.opacity = newOp;
        })
        sketchCtn.appendChild(newGrid);
    }

})