let gameseq=[];
let userseq=[];

let started=false;
let level=0;
let highscore=0;
let h2=document.querySelector("h2");

let btns=["yellow","red","purple","green"];
console.log("hello");

let hs=document.querySelector(".highscore");
document.addEventListener("keypress",function(){
    if(started==false){
        console.log("game started");
        started=true;
        levelup();
        
    }
});
function gameflash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}
function userflash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },250);
}
function levelup(){
    userseq=[];
    level++;
    h2.innerText=`Level ${level}`;  
     
    //random button
    let randomIdx=Math.floor(Math.random()*4);
    let randomColor=btns[randomIdx];
    let randomBtn=document.querySelector(`.${randomColor}`);
    // console.log(randomIdx);
    // console.log(randomColor);
    // console.log(randomBtn);
    gameseq.push(randomColor);
    console.log(gameseq);
    gameflash(randomBtn);

}
function checkAns(idx){
    // console.log("Curr level:",level);
    

    if(userseq[idx]===gameseq[idx]){
        if(userseq.length==gameseq.length){
            setTimeout(levelup,1000);
        }
    }else{
        h2.innerHTML=`Game Over!your score was <b>${level     }</b> Press any key to start agian`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
                document.querySelector("body").style.backgroundColor="white";

        },150)
        let score=level;
        highscore=Math.max(highscore,score);
        hs.innerHTML=`<B>Highscore:</B  > ${highscore}`;
        reset();
    }
}
function btnPress(){
    console.log(this);
    let btn=this;
    userflash(btn);

    userColor=btn.getAttribute("id");
    userseq.push(userColor);
    console.log(userseq);
    checkAns(userseq.length-1);
}
let allBtns=document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}
function reset(){
    started=false;
    gameseq=[];
    userseq=[];
    level=0;
}