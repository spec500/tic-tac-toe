let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn")
let newGamebtn = document.querySelector("#new-btn");
let msgContainer  = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let turnO =   true; //plauerX, playerO


//storing winning pattern
//till date we have used one d array
// let arr=["a","b","c"] -> one d array or single array

// 2 d array -> a single array has multiple array within itself

// let arr2 = [[can store veggires],[fruits]]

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

const resetGame = () => {
    turnO = true;
    enableBoxes();
    msgContainer.classList.add("hide");
}

// when click on any box it takes action, adding event listeners

boxes.forEach((box) =>{
    box.addEventListener("click",() => {
        console.log("box was clicked");
        if(turnO){ // player O turn
        box.innerText = "O";
        turnO = false;
        
        } else { //player X turn
            box.innerText = "X";
            turnO = true;
        }
        box.disabled = true;

        checkWinner();
    })
})


const disableBoxes = () => {
    for(let box of boxes){
        box.disabled = true;
    }
};

const enableBoxes = () => {
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
};


const showWinner = (winner) => {
    msg.innerText = `💐 Congratulations 💐, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
}
const checkWinner = () => {
    for(let pattern of winPatterns){
        // console.log(pattern[0],pattern[1],pattern[2]);
        //       console.log(boxes[pattern[0]].innerText,
        //         boxes[pattern[1]].innerText,
        //         boxes[pattern[2]].innerText);

        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if(pos1Val != "" && pos2Val != "" && pos3Val != ""){
            if(pos1Val === pos2Val && pos2Val === pos3Val){
                console.log("winner",pos1Val);

                showWinner(pos1Val);
            }
        }
    } 
}


newGamebtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);

// o and x of different colors
//leetcode find winner on a tic tac toe game 
// let counter = 0;
// name= "draw";

// let draw = () => {
// Counter++; 
// If (counter === 9); {
// document.getElementbyId(Idname).innerText  = "This Game Was Draw";
// }
// }
// // You can still see this statement when you click on reset game

// // In reset game function you have to add 
// document.getElementbyId(variable name).innerText  = " ";



























































































































































































































