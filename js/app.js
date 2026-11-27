const artworks = [
  {title:"Estudo de personagem",type:"Sketch · Character art",src:"assets/estudo-de-personagem.jpeg"},
  {title:"Roaring Ashe",type:"Digital illustration",src:"assets/roaring-ashe.jpeg"},
  {title:"Komi & Hanzo",type:"Character design",src:"assets/komi-e-hanzo.jpeg"},
  {title:"Hope Jackson Colle",type:"Character sheet",src:"assets/hope-jackson-colle.png"},
  {title:"Annie Margogian Lice",type:"Character sheet",src:"assets/annie-margogian-lice.png"}
];
const lightbox=document.getElementById("lightbox");
const image=lightbox.querySelector("img");
const caption=lightbox.querySelector("figcaption");
let current=0;
function showArtwork(index){
  current=(index+artworks.length)%artworks.length;
  const art=artworks[current];
  image.src=art.src;
  image.alt=art.title;
  caption.textContent=art.title+" — "+art.type;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden","false");
  document.body.style.overflow="hidden";
}
function closeArtwork(){
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden","true");
  document.body.style.overflow="";
}
document.querySelectorAll("[data-art]").forEach(card=>card.addEventListener("click",()=>showArtwork(Number(card.dataset.art))));
lightbox.querySelector(".lightbox-close").addEventListener("click",closeArtwork);
lightbox.querySelector(".lightbox-prev").addEventListener("click",()=>showArtwork(current-1));
lightbox.querySelector(".lightbox-next").addEventListener("click",()=>showArtwork(current+1));
lightbox.addEventListener("click",event=>{if(event.target===lightbox)closeArtwork()});
document.addEventListener("keydown",event=>{
  if(!lightbox.classList.contains("open"))return;
  if(event.key==="Escape")closeArtwork();
  if(event.key==="ArrowLeft")showArtwork(current-1);
  if(event.key==="ArrowRight")showArtwork(current+1);
});
