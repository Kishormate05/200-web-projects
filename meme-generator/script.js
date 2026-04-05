const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const imageInput = document.getElementById("imageInput");
const topText = document.getElementById("topText");
const bottomText = document.getElementById("bottomText");

let img = new Image();

/* Load image */
imageInput.addEventListener("change", function(e){
    const file = e.target.files[0];
    if(!file) return;

    const reader = new FileReader();

    reader.onload = function(event){
        img.src = event.target.result;
    };

    reader.readAsDataURL(file);
});

img.onload = function(){
    canvas.width = img.width;
    canvas.height = img.height;
    drawMeme();
};

/* Live text update */
topText.addEventListener("input", drawMeme);
bottomText.addEventListener("input", drawMeme);

function drawMeme(){
    if(!img.src) return;

    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.drawImage(img,0,0);

    ctx.font = `${canvas.width/12}px Impact`;
    ctx.textAlign = "center";
    ctx.fillStyle = "white";
    ctx.strokeStyle = "black";
    ctx.lineWidth = 4;

    // Top text
    ctx.fillText(topText.value.toUpperCase(), canvas.width/2, 50);
    ctx.strokeText(topText.value.toUpperCase(), canvas.width/2, 50);

    // Bottom text
    ctx.fillText(
        bottomText.value.toUpperCase(),
        canvas.width/2,
        canvas.height - 20
    );
    ctx.strokeText(
        bottomText.value.toUpperCase(),
        canvas.width/2,
        canvas.height - 20
    );
}

/* Download meme */
function downloadMeme(){
    const link = document.createElement("a");
    link.download = "meme.png";
    link.href = canvas.toDataURL();
    link.click();
}

