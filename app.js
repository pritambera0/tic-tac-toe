let boxes = document.querySelectorAll(".box");
let newGameBtn = document.querySelector(".newGame");
let msg = document.querySelector(".msg");

let turnX = true;
const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];
let cnt=0;
for(let box of boxes){
    box.addEventListener("click",()=>{
        if(turnX){
            box.innerText="X";
            turnX=false;
        }
        else{
            box.innerText="O";
            turnX=true;
        }
        cnt++;
        box.disabled=true;
        checkWinner();
    });
}
const disableBoxes = () => {
    for(let box of boxes){
        box.disabled = true;
    }
    msg.classList.remove("hide");
};
const enableBoxes = () => {
    for(let box of boxes){
        box.disabled = false;
    }
    msg.classList.add("hide");
};
const checkWinner = () => {
    for(let pattern of winPatterns) {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;
        if(pos1Val!="" && pos2Val!="" && pos3Val!=""){
            if(pos1Val===pos2Val && pos2Val===pos3Val){
                disableBoxes();
                document.querySelector(".msg").innerText = `Congratulations, Winner is ${pos1Val}`;
            }
        }
    }
    if(cnt===9){
        document.querySelector(".msg").innerText = `DRAW!`;
        disableBoxes();
    }
}
const newGame = () => {
    turnX=true;
    cnt=0;
    enableBoxes();
    for(let box of boxes){
        box.innerText="";
    }
};
newGameBtn.addEventListener("click",newGame);