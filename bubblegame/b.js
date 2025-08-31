const makeBubble =()=>{
let clutter = "";

for(let i=0; i<136; i++){ //we make the loop for malinh more buubles because it is very lenghty method while doing in html
    let rn = Math.floor(Math.random() * 10);
     clutter +=   `<div class="bubble">${rn}</div>`;

}

document.querySelector(".bubble-cont").innerHTML = clutter;
}

//for timer
let timer = 90;

const runTimer =()=>{
    setInterval (() => {
       if(timer > 0){
        timer--;
        document.querySelector("#time").innerText = timer;
       }
       else {
        document.querySelector(".bubble-cont").innerHTML = "";
       }
        
        
    },1000)
}
//for changing the number on hit to match
let hitrn;
const hitter =()=>{
      hitrn = Math.floor(Math.random() * 10);
    document.querySelector("#hit").innerText = hitrn;
}

runTimer();
hitter();
makeBubble();

let score = 0;
document.querySelector(".bubble-cont").addEventListener("click", (e)=>{
    let clicked = Number(e.target.innerText);//e.target see pori div ajae gi js prr click karen gee , e.target.innerText see div ka number ajae ga lekn number string mee hoga usko string see number mee krne kee liye number()aur bracket mee e.target.inner text .
      if(clicked === hitrn){
        console.log("match");
        score += 10;
        document.querySelector("#score").innerText = score;
        makeBubble();
        hitter();
      }
})