let boxes=document.querySelectorAll(".box");
let resetButton=document.querySelector(".reset");
let newgamebutton=document.querySelector("#namegame");
let messageContainer=document.querySelector(".msg-container");
let message=document.querySelector("#msg");
let turnO = true;//playerX playerO


const WinPatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
]

const resetGame=()=>{
    turnO=true;
enableBoxes();
messageContainer.classList.add("hide");
}

boxes.forEach((box) => {
    box.addEventListener("click",()=>{
        
        if(turnO){ //player O turn print O
            box.innerText="O";
            turnO=false;

        }else{//else print the X
            box.innerText="X"
            turnO=true;
        }
        box.disabled=true;
        checkWinner();
    })
    
})

const disableBoxes = () =>{
    for(let box of boxes){
        box.disbaled=true;
    }
}

const enableBoxes = () =>{
    for(let box of boxes){
        box.disbaled=false;
        box.innerText="";
    }
}
const ShowWinner=(Winner)=>{
    message.innerText = `congratulations,Winner is ${Winner}` ;
    messageContainer.classList.remove("hide");
    disableBoxes();
};

const checkWinner=()=>{
    for(let pattern of WinPatterns){
            let position1val=boxes[pattern[0]].innerText;
            let position2val=boxes[pattern[1]].innerText;
            let position3val=boxes[pattern[2]].innerText;
            if(position1val!="" && position2val!="" && position3val!=""){
                if(position1val=== position2val && position2val===position3val){
                    console.log("Winner",position1val);

                    ShowWinner(position1val);
                }
            }
    }

}
console.log(newgamebutton);
console.log(reset);
newgame.addEventListener("click",resetGame)
reset.addEventListener("click",resetGame)