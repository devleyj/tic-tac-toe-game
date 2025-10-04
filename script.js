let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#resetgame");
let newgame = document.querySelector("#newgame");
let msgContainer =document.querySelector(".msg-container");
let msg = document.querySelector("#msg");


let turn0 = true;

const resetGame = () =>{
  enableBoxes();
}

const winPartterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    console.log("box was clicked");
    if (turn0 === true) {
      box.innerText = "O ";
      turn0 = false;
    } else {
      box.innerText = "X";
      turn0 = true;
      box.style.color = "blue";
    }
    box.disabled = true;

    checkwinner(); 
  });
});

const disableBoxes = () =>{
  for(box of boxes){
    box.disabled = true;
  }
};

const enableBoxes = () =>{
  for(box of boxes){
    box.disabled = false;
  }
  boxes.forEach((box) =>{
    box.innerText = "";
  })
  msgContainer.classList.add("hide");
  turn0 = true;
};


const showwinner =(winner) =>{
    msg.innerHTML =`winner is ${winner}!`;
    msgContainer.classList.remove("hide");
    disableBoxes();
};

const checkwinner = () => {
  for (pattern of winPartterns) {
    let postion1value = boxes[pattern[0]].innerText;
    let postion2value = boxes[pattern[1]].innerText;
    let postion3value = boxes[pattern[2]].innerText;

    if(postion1value !== "" && postion2value !== "" && postion3value !== ""){
        if(postion1value === postion2value && postion2value === postion3value){
             console.log("winner",postion1value);

             showwinner(postion1value);
        }
    }
  }
};


newgame.addEventListener("click", enableBoxes);
reset.addEventListener("click", resetGame);