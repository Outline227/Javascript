(function(){
  const btn=document.createElement("button");
  btn.textContent="Play Sound";
  btn.style.position="fixed";
  btn.style.top="20px";
  btn.style.left="20px";
  btn.style.padding="15px 30px";
  btn.style.fontSize="18px";
  btn.style.zIndex="99999";
  btn.style.border="none";
  btn.style.borderRadius="12px";
  btn.style.cursor="pointer";
  btn.style.color="#fff";
  document.body.appendChild(btn);

  const colors=["#ff0000","#ff7f00","#ffff00","#00ff00","#0000ff","#4b0082","#8b00ff"];
  let i=0;
  setInterval(()=>{btn.style.backgroundColor=colors[i]; i=(i+1)%colors.length;},200);

  btn.onclick=()=>{new Audio("https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3").play()};
})();
