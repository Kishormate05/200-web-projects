const board = document.getElementById("board");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let p1 = 1, p2 = 1;
let turn = 1;

const snakes = {16:6,47:26,49:11,56:53,62:19,87:24,93:73,98:78};
const ladders = {2:38,7:14,8:31,15:26,21:42,28:84,51:67,71:91};

const penalties = [
    "🎤 Sing a song!",
    "💪 Do 10 pushups!",
    "🕺 Dance for 15 sec!",
    "😂 Tell a joke!"
];

/* CREATE BOARD (zig-zag) */
function createBoard(){
    board.innerHTML="";

    for(let r=9;r>=0;r--){
        let nums=[];
        for(let c=1;c<=10;c++) nums.push(r*10+c);
        if(r%2===1) nums.reverse();

        nums.forEach(n=>{
            let cell=document.createElement("div");
            cell.className="cell";
            cell.id="cell-"+n;
            cell.innerText=n;

            if(snakes[n]) cell.classList.add("snake-cell");
            if(ladders[n]) cell.classList.add("ladder-cell");

            board.appendChild(cell);
        });
    }
}

/* CELL CENTER */
function center(n){
    const c=document.getElementById("cell-"+n);
    const b=board.getBoundingClientRect();
    const r=c.getBoundingClientRect();
    return {x:r.left-b.left+r.width/2, y:r.top-b.top+r.height/2};
}

/* DRAW LINES */
function drawLines(){
    canvas.width=board.clientWidth;
    canvas.height=board.clientHeight;
    ctx.clearRect(0,0,canvas.width,canvas.height);

    // ladders
    ctx.strokeStyle="lime";
    ctx.lineWidth=4;
    for(let s in ladders){
        let a=center(+s), b=center(ladders[s]);
        ctx.beginPath();
        ctx.moveTo(a.x,a.y);
        ctx.lineTo(b.x,b.y);
        ctx.stroke();
    }

    // snakes
    ctx.strokeStyle="red";
    ctx.lineWidth=5;
    for(let s in snakes){
        let a=center(+s), b=center(snakes[s]);
        ctx.beginPath();
        ctx.moveTo(a.x,a.y);
        ctx.quadraticCurveTo((a.x+b.x)/2+20,(a.y+b.y)/2,b.x,b.y);
        ctx.stroke();
    }
}

/* TOKENS */
function updateTokens(){
    document.querySelectorAll(".player1,.player2").forEach(e=>e.remove());

    let t1=document.createElement("div");
    t1.className="player1";
    document.getElementById("cell-"+p1).appendChild(t1);

    let t2=document.createElement("div");
    t2.className="player2";
    document.getElementById("cell-"+p2).appendChild(t2);

    document.getElementById("p1").textContent=p1;
    document.getElementById("p2").textContent=p2;
}

function msg(t){ document.getElementById("msg").innerHTML=t; }

/* GAME */
async function rollDice(){
    let diceEl=document.getElementById("dice");
    diceEl.classList.add("roll");

    setTimeout(async ()=>{
        diceEl.classList.remove("roll");

        let d=Math.floor(Math.random()*6)+1;
        document.getElementById("diceResult").innerText="🎲 "+d;

        if(turn===1){
            if(p1+d<=100) p1+=d;
            checkSnakeLadder(1);
            if(p1===100){ win(1); return; }
            turn=2;
            document.getElementById("turn").innerText="🔵 Player 2 Turn";
        }else{
            if(p2+d<=100) p2+=d;
            checkSnakeLadder(2);
            if(p2===100){ win(2); return; }
            turn=1;
            document.getElementById("turn").innerText="🔴 Player 1 Turn";
        }

        updateTokens();
    },600);
}

function checkSnakeLadder(player){
    if(player===1){
        if(snakes[p1]){ msg("🐍 Player 1 bitten by snake!"); p1=snakes[p1]; }
        else if(ladders[p1]){ msg("🪜 Player 1 climbed ladder!"); p1=ladders[p1]; }
    }else{
        if(snakes[p2]){ msg("🐍 Player 2 bitten by snake!"); p2=snakes[p2]; }
        else if(ladders[p2]){ msg("🪜 Player 2 climbed ladder!"); p2=ladders[p2]; }
    }
}

function win(player){
    const loser = player===1 ? "Player 2" : "Player 1";
    const penalty = penalties[Math.floor(Math.random()*penalties.length)];
    msg(`🏆 Player ${player} WINS! 😈 ${loser}: ${penalty}`);
    setTimeout(reset,4000);
}

function reset(){
    p1=1; p2=1; turn=1;
    msg("New Game Started 🎮");
    updateTokens();
}

/* INIT */
createBoard();
updateTokens();
setTimeout(drawLines,200);
window.addEventListener("resize",drawLines);
