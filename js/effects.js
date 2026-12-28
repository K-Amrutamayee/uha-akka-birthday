(() => {
  const layer = document.getElementById("petalLayer");
  const sprinkleLayer = document.getElementById("welcomeSprinkles");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let petalTimer;
  const colours = ["#e89ab8","#c4a8e6","#f2d08a","#a8c9a7","#e99ab4"];
  function makePetal(){
    if(reduced || document.hidden || layer.childElementCount > 16) return;
    const p = document.createElement("span");
    p.className = "falling-petal";
    p.style.setProperty("--left",Math.random()*100+"%");
    p.style.setProperty("--size",(8+Math.random()*10)+"px");
    p.style.setProperty("--duration",(8+Math.random()*7)+"s");
    p.style.setProperty("--delay","0s");
    p.style.setProperty("--drift",(Math.random()*150-75)+"px");
    p.style.setProperty("--petal",colours[Math.floor(Math.random()*colours.length)]);
    layer.append(p);
    p.addEventListener("animationend",()=>p.remove(),{once:true});
  }
  if(sprinkleLayer){
    const sprinkleColours=["#d98aa8","#b7a4d3","#dfc18b","#a9c5aa","#e5a9bb"];
    for(let i=0;i<64;i++){
      const dot=document.createElement("i");dot.className="welcome-sprinkle";
      dot.style.setProperty("--x",Math.random()*100+"%");
      dot.style.setProperty("--y",Math.random()*100+"%");
      dot.style.setProperty("--s",(3+Math.random()*5)+"px");
      dot.style.setProperty("--shape",Math.random()>.72?"3px":"50%");
      dot.style.setProperty("--rotation",(Math.random()*360)+"deg");
      dot.style.setProperty("--c",sprinkleColours[i%sprinkleColours.length]);
      dot.style.setProperty("--t",(2.5+Math.random()*4)+"s");
      dot.style.setProperty("--d",(Math.random()*-4)+"s");
      dot.style.setProperty("--dx",(Math.random()*12-6)+"px");
      if(reduced) dot.style.animation="none";
      sprinkleLayer.append(dot);
    }
  }
  document.addEventListener("birthday:opened",()=>{
    if(!reduced){for(let i=0;i<7;i++)setTimeout(makePetal,i*220);petalTimer=setInterval(makePetal,1150);}
  });
  document.addEventListener("visibilitychange",()=>{if(document.hidden && petalTimer){clearInterval(petalTimer);petalTimer=null;}else if(!document.hidden && !reduced && !petalTimer && !document.getElementById("welcome").classList.contains("dismissed")){}else if(!document.hidden && !reduced && !petalTimer)petalTimer=setInterval(makePetal,1300);});

  document.addEventListener("birthday:celebrate",()=>{
    if(reduced)return;
    const palette=["#e9aabe","#c8b8e0","#e9d5a8","#b9d0ba","#f7c9d6"];
    for(let i=0;i<75;i++){
      const bit=document.createElement("span");bit.className="confetti-piece";
      bit.style.setProperty("--x",Math.random()*100+"vw");
      bit.style.setProperty("--c",palette[i%palette.length]);
      bit.style.setProperty("--duration",(3+Math.random()*3)+"s");
      bit.style.borderRadius=Math.random()>.5?"50%":"2px";
      document.body.append(bit);bit.addEventListener("animationend",()=>bit.remove(),{once:true});
    }
  });
})();
