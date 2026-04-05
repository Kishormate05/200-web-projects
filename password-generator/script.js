const passwordEl = document.getElementById("password");
const lengthEl = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");

const upperEl = document.getElementById("uppercase");
const lowerEl = document.getElementById("lowercase");
const numberEl = document.getElementById("numbers");
const symbolEl = document.getElementById("symbols");

const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWER = "abcdefghijklmnopqrstuvwxyz";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()_+-=[]{}<>?/";

/* Update slider value */
lengthEl.addEventListener("input", () => {
    lengthValue.textContent = lengthEl.value;
});

/* Generate password */
function generatePassword(){

    let chars = "";

    if(upperEl.checked) chars += UPPER;
    if(lowerEl.checked) chars += LOWER;
    if(numberEl.checked) chars += NUMBERS;
    if(symbolEl.checked) chars += SYMBOLS;

    if(chars === ""){
        passwordEl.value = "Select at least one option!";
        return;
    }

    let password = "";
    for(let i=0; i<lengthEl.value; i++){
        const randomIndex = Math.floor(Math.random() * chars.length);
        password += chars[randomIndex];
    }

    passwordEl.value = password;
}

/* Copy password */
function copyPassword(){
    if(!passwordEl.value) return;

    navigator.clipboard.writeText(passwordEl.value);
    alert("✅ Password copied!");
}

/* Generate first password automatically */
generatePassword();
