let gameSeq = [];
let userSeq = [];
let btns = ["red", "yellow", "green", "purple"];

let started = false;
let level = 0;

let h2 = document.querySelector(".game-status");

document.addEventListener("keypress", function () {
   if(started == false) {
    started = true;
    levelUp();
   } 
});

function btnFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    }, 250);
}

function levelUp() {
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;
    
    disableButtons();
    
    setTimeout(() => {
        let ranIdx = Math.floor(Math.random() * 4);
        let randColor = btns[ranIdx];
        let randBtn = document.querySelector(`[data-color="${randColor}"]`);
        gameSeq.push(randColor);
        btnFlash(randBtn);
        
        setTimeout(() => {
            enableButtons();
        }, 600);
    }, 500);
}

function checkAns(idx) {
    if(userSeq[idx] === gameSeq[idx]) {
        if(userSeq.length == gameSeq.length) {
            disableButtons();
            setTimeout(levelUp, 800);
        }
    } else {
        h2.innerHTML = `Game Over! Score: <b>${level}</b><br>Press any key to restart`;
        document.querySelector(".container").style.animation = "shake 0.5s";
        setTimeout(() => {
            document.querySelector(".container").style.animation = "";
        }, 500);
        reset();
    }
}

function btnPress() {
    if(gameActive || !started) return;
    
    let btn = this;
    btnFlash(btn);
    
    let userColor = btn.getAttribute("data-color");
    userSeq.push(userColor);
    
    checkAns(userSeq.length-1);
}

let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns) {
    btn.addEventListener("click", btnPress);
}

// Prevent clicks during game sequence
let gameActive = false;

function disableButtons() {
    gameActive = true;
    allBtns.forEach(btn => btn.style.pointerEvents = 'none');
}

function enableButtons() {
    gameActive = false;
    allBtns.forEach(btn => btn.style.pointerEvents = 'auto');
}

function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}
