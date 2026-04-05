const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const resultBox = document.getElementById("result");
const fileInput = document.getElementById("fileInput");

let stream;
let scanning = false;

/* START CAMERA */
async function startScanner(){
    try{
        stream = await navigator.mediaDevices.getUserMedia({
            video:{ facingMode:"environment" }
        });

        video.srcObject = stream;
        scanning = true;
        scanFrame();

    }catch(err){
        resultBox.innerHTML = "❌ Camera access denied.";
    }
}

/* STOP CAMERA */
function stopScanner(){
    scanning = false;
    if(stream){
        stream.getTracks().forEach(track => track.stop());
    }
}

/* LIVE SCAN */
function scanFrame(){
    if(!scanning) return;

    if(video.readyState === video.HAVE_ENOUGH_DATA){

        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;

        ctx.drawImage(video,0,0,canvas.width,canvas.height);

        const imageData = ctx.getImageData(0,0,canvas.width,canvas.height);

        const code = jsQR(
            imageData.data,
            imageData.width,
            imageData.height
        );

        if(code){
            resultBox.innerHTML = "✅ QR Found:<br>" + code.data;
            stopScanner();
            return;
        }
    }

    requestAnimationFrame(scanFrame);
}

/* IMAGE UPLOAD SCAN */
fileInput.addEventListener("change", function(e){
    const file = e.target.files[0];
    if(!file) return;

    const img = new Image();
    img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;

        ctx.drawImage(img,0,0);

        const imageData = ctx.getImageData(0,0,canvas.width,canvas.height);

        const code = jsQR(
            imageData.data,
            imageData.width,
            imageData.height
        );

        if(code){
            resultBox.innerHTML = "✅ QR Found:<br>" + code.data;
        }else{
            resultBox.innerHTML = "❌ No QR code detected.";
        }
    };

    img.src = URL.createObjectURL(file);
});
