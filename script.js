let player1="";
let player2="";

let currentPlayer="X";

let board=["","","","","","","","",""];

let active=true;

let xWins=0;
let oWins=0;
let draw=0;

const cells=document.querySelectorAll(".cell");

const status=document.getElementById("status");

const patterns=[

[0,1,2],
[3,4,5],
[6,7,8],
[0,3,6],
[1,4,7],
[2,5,8],
[0,4,8],
[2,4,6]

];


function startGame(){

player1=
document.getElementById("player1").value;

player2=
document.getElementById("player2").value;

if(player1==""||player2==""){

alert("Enter player names");

return;

}

document
.getElementById("startScreen")
.classList.add("hidden");


document
.getElementById("gameContainer")
.classList.remove("hidden");


document
.getElementById("p1Display")
.innerHTML="❌ "+player1;


document
.getElementById("p2Display")
.innerHTML="⭕ "+player2;


status.innerHTML=
player1+"'s Turn";

}


cells.forEach(cell=>{

cell.addEventListener(
"click",
cellClick
);

});


function cellClick(){

const index=this.dataset.index;

if(
board[index]!=""||
!active
)
return;


board[index]=currentPlayer;

this.innerHTML=currentPlayer;

this.classList.add(
currentPlayer.toLowerCase()
);

checkWinner();

}


function checkWinner(){

let won=false;

patterns.forEach(pattern=>{

const[a,b,c]=pattern;

if(

board[a]&&
board[a]==board[b]&&
board[b]==board[c]

){

won=true;

cells[a].classList.add("winner");
cells[b].classList.add("winner");
cells[c].classList.add("winner");

}

});


if(won){

active=false;

let winner=

currentPlayer=="X"
?
player1
:
player2;

status.innerHTML=
"🏆 "+winner+" Wins";


if(currentPlayer=="X"){

xWins++;

document
.getElementById("xScore")
.innerHTML=xWins;

}

else{

oWins++;

document
.getElementById("oScore")
.innerHTML=oWins;

}

return;

}


if(!board.includes("")){

draw++;

document
.getElementById("drawScore")
.innerHTML=draw;

status.innerHTML=
"🤝 Match Draw";

active=false;

return;

}


currentPlayer=

currentPlayer=="X"
?
"O"
:
"X";


status.innerHTML=

(currentPlayer=="X"
?
player1
:
player2)

+"'s Turn";

}



function restartGame(){

board=["","","","","","","","",""];

cells.forEach(cell=>{

cell.innerHTML="";

cell.classList.remove(
"x",
"o",
"winner"
);

});

currentPlayer="X";

active=true;

status.innerHTML=
player1+"'s Turn";

}


function newGame(){

location.reload();

}