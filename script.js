let timer = 60;
let score = 0;
var num = 0;

function increaseScore(){
  score += 10;
  document.querySelector(".scoreval").textContent = score;
}
function runtimer() {
  let timerint = setInterval(function () {
     if (timer > 0) {
      timer--;
      document.querySelector(".timeval").textContent = timer;
    }
    else{
        clearInterval(timerint);
        document.querySelector(".game_body").innerHTML=`<h1 class="text-red-600 text-5xl font-extrabold text-center">Game over</h1>`;
        
    }
  }, 1000);
}
function makeBubble() {
  let clutter = "";
  for (let i = 0; i <= 111; i++) {
    let num = Math.floor(Math.random() * 10);
    clutter += `<div class="px-5 py-3 bg-purple-600 rounded-[50%] hover:bg-purple-900 cursor-pointer"><span class="text-white font-bold text-xl">${num}</span></div>`;
  }
  document.querySelector(".game_body").innerHTML = clutter;
}
function getNewHit(){
    num = Math.floor(Math.random() * 10);
    document.querySelector(".hitval").textContent = num;
}
document.querySelector(".game_body").addEventListener("click",function(dets){
  var ans = Number(dets.target.textContent);
  if(ans===num){
    increaseScore();
    getNewHit();
    makeBubble();
  }

})

// increaseScore();
getNewHit();
runtimer();
makeBubble();
