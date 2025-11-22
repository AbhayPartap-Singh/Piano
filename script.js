const soundtrack={
  a:new Audio("audio/piano-mp3_A0.mp3"),
  s:new Audio("audio/piano-mp3_A1.mp3"),
  d:new Audio("audio/piano-mp3_A2.mp3"),
  g:new Audio("audio/piano-mp3_A3.mp3"),
  h:new Audio("audio/piano-mp3_A4.mp3"),
  j:new Audio("audio/piano-mp3_A5.mp3"),
  k:new Audio("audio/piano-mp3_A6.mp3"),
  l:new Audio("audio/piano-mp3_B0.mp3"),
  z:new Audio("audio/piano-mp3_B1.mp3"),
  x:new Audio("audio/piano-mp3_B2.mp3"),
  c:new Audio("audio/piano-mp3_B3.mp3"),
  v:new Audio("audio/piano-mp3_B4.mp3"),
  b:new Audio("audio/piano-mp3_C1.mp3"),
  n:new Audio("audio/piano-mp3_C2.mp3"),
  m:new Audio("audio/piano-mp3_C3.mp3"),
  q:new Audio("audio/piano-mp3_C4.mp3"),
  w:new Audio("audio/piano-mp3_D1.mp3"),
  e:new Audio("audio/piano-mp3_D2.mp3"),
  r:new Audio("audio/piano-mp3_D3.mp3"),
  t:new Audio("audio/piano-mp3_D4.mp3"),
  y:new Audio("audio/piano-mp3_E1.mp3"),
  u:new Audio("audio/piano-mp3_E2.mp3"),
  i:new Audio("audio/piano-mp3_E3.mp3"),
  o:new Audio("audio/piano-mp3_E4.mp3"),
  p:new Audio("audio/piano-mp3_E5.mp3"),
  1:new Audio("audio/piano-mp3_F1.mp3"),
  2:new Audio("audio/piano-mp3_F2.mp3"),
  3:new Audio("audio/piano-mp3_F3.mp3"),
  4:new Audio("audio/piano-mp3_F4.mp3"),
  5:new Audio("audio/piano-mp3_F5.mp3"),
  6:new Audio("audio/piano-mp3_Ab1.mp3"),
  7:new Audio("audio/piano-mp3_A7.mp3"),
  8:new Audio("audio/piano-mp3_Ab2.mp3"),
  9:new Audio("audio/piano-mp3_Ab3.mp3"),
  0:new Audio("audio/piano-mp3_C5.mp3")

  
}
document.addEventListener("keydown",(e)=>{
    const sound=soundtrack[e.key]
    if(sound){
        sound.currentTime =0
        sound.play()
    }
})
let h = document.querySelector("h1");

document.addEventListener("keydown", (e) => {
    if(e.key === " ") {
    h.textContent = "Spc";}
    else{
  h.textContent = e.key;}
});
