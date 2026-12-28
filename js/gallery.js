(() => {
  const config = window.BIRTHDAY_CONFIG;
  const lightbox = document.getElementById("lightbox");
  const big = document.getElementById("lightboxImage");
  const caption = document.getElementById("lightboxCaption");
  const photos = [];
  let current = 0, lastFocus = null;

  function buildGallery(items, targetId, groupName) {
    const target = document.getElementById(targetId);
    items.forEach(item => {
      const card = document.createElement("button");
      card.className = "memory-card";
      card.type = "button";
      card.setAttribute("aria-label", `Open photo: ${item.caption}`);
      const wrap = document.createElement("div");
      wrap.className = "photo-wrap";
      const img = document.createElement("img");
      img.src = `images/${item.file}`;
      img.alt = item.caption;
      img.loading = "lazy";
      const label = document.createElement("span");
      label.textContent = item.caption;
      wrap.append(img); card.append(wrap, label); target.append(card);
      const photo = {src:img.src, caption:item.caption, alt:item.caption};
      photos.push(photo);
      card.addEventListener("click", () => open(photos.indexOf(photo), card));
      img.addEventListener("error", () => card.remove());
      const io = new IntersectionObserver(entries => {
        if(entries[0].isIntersecting){card.classList.add("visible");io.disconnect();}
      },{threshold:.08});
      io.observe(card);
    });
  }
  buildGallery(config.soloPhotos, "photoGrid", "solo");
  buildGallery(config.togetherPhotos, "togetherGrid", "together");

  function show(index){
    current = (index + photos.length) % photos.length;
    big.src = photos[current].src; big.alt = photos[current].alt;
    caption.textContent = photos[current].caption;
  }
  function open(index, source){
    lastFocus = source; show(index); lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("closeLightbox").focus();
  }
  function close(){
    lightbox.hidden = true; document.body.style.overflow = "";
    lastFocus?.focus();
  }
  document.getElementById("closeLightbox").addEventListener("click",close);
  document.getElementById("previousPhoto").addEventListener("click",()=>show(current-1));
  document.getElementById("nextPhoto").addEventListener("click",()=>show(current+1));
  lightbox.addEventListener("click",e=>{if(e.target===lightbox)close();});
  window.addEventListener("keydown",e=>{
    if(lightbox.hidden)return;
    if(e.key==="Escape")close();
    if(e.key==="ArrowLeft")show(current-1);
    if(e.key==="ArrowRight")show(current+1);
  });
})();
