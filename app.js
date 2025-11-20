let boxes= document.querySelectorAll(".box");
let resetbtn=document.querySelector("#reset-btn");
let newgame=document.querySelector("#newbtn");
let msgcontainner=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");

let turn0=true;//playerX,player0;

const winPatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,4,6],
    [2,5,8],
    [3,4,5],
    [6,7,8],
];

boxes.forEach((box) => {
    box.addEventListener("click",() => {
        console.log("box was clicked");
        if(turn0){
            box.innerText="X";
            turn0=false;
        }else{
            box.innerText="0";
            turn0=true
        }
        box.disabled=true;
        checkWinner();
    });
});
const disabledboxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}



const enableBoxes = () => {  
    for (let box of boxes) {
        box.disabled = false;  
        box.innerText = "";
    }
};




const showWinner=(winner)=>{
    msg.innerText=`Congratulation, winner is ${winner}`;
    msgcontainner.classList.remove("hide");
    disabledboxes();
    
}

const checkWinner=() =>{
    for(let pattern of winPatterns){ 
        let pos1Val=boxes[pattern[0]].innerText;
         let pos2Val=boxes[pattern[1]].innerText;
          let pos3Val=boxes[pattern[2]].innerText;
          
          if(pos1Val !=""&& pos2Val !=""&& pos3Val !=""){
            if(pos1Val===pos2Val && pos2Val===pos3Val){
                console.log("winner",pos1Val);
                showWinner(pos1Val);
            }
          }

    }
}
    
const resetGame = () => { 
    turn0 = true;
    enableBoxes();
    msgcontainner.classList.add("hide");
};
newgame.addEventListener("click", resetGame);  
resetbtn.addEventListener("click", resetGame); 


