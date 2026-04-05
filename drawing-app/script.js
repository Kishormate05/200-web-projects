const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const colorPicker = document.getElementById("color");
const sizeSlider = document.getElementById("size");

let drawing = false;
let brushColor = colorPicker.value;
let brushSize = sizeSlider.value;

/* Set canvas resolution */
function resizeCanvas(){
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

/* Drawing settings */
ctx.lineCap = "round";

/* Mouse events */
canvas.addEventListener("mousedown", startDraw);
canvas.addEventListener("mouseup", stopDraw);
canvas.addEventListener("mousemove", draw);

/* Touch events */
canvas.addEventListener("touchstart", startDraw);
canvas.addEventListener("touchend", stopDraw);
canvas.addEventListener("touchmove", drawTouch);

function startDraw(e){
    drawing = true;
    ctx.beginPath();
    draw(e);
}

function stopDraw(){
    drawing = false;
}

function draw(e){
    if(!drawing) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.lineWidth = brushSize;
    ctx.strokeStyle = brushColor;

    ctx.lineTo(x,y);
    ctx.stroke();
}

function drawTouch(e){
    e.preventDefault();
    const touch = e.touches[0];
    draw({
        clientX: touch.clientX,
        clientY: touch.clientY
    });
}

/* Controls */
colorPicker.addEventListener("change", () => {
    brushColor = colorPicker.value;
});

sizeSlider.addEventListener("input", () => {
    brushSize = sizeSlider.value;
});

function clearCanvas(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
}

function downloadImage(){
    const link = document.createElement("a");
    link.download = "drawing.png";
    link.href = canvas.toDataURL();
    link.click();
}
