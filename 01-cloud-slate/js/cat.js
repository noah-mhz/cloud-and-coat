/* Cloud & Slate extras: draggable hero prints, split headlines, scroll-read essay,
   sample stickers on kitten prints and a print trail in the closing section.
   Everything here is optional polish: without GSAP or with reduced motion the page stays complete. */
import {RM} from './motion.js';
import {IMG} from './content.js';

const FINE=matchMedia("(pointer:fine)").matches;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];

export function initCat(){
stickers();
const g=window.gsap;if(!g)return;
const plugins=[window.ScrollTrigger,window.SplitText,window.Draggable,window.InertiaPlugin].filter(Boolean);
g.registerPlugin(...plugins);
prints(g);
if(RM)return;
headlines(g);
essay(g);
if(FINE)trail(g);
}

/* kitten prints carry a "Sample profile" sticker that peels back on hover (CSS) */
function stickers(){
$$(".kit .ph").forEach(ph=>ph.insertAdjacentHTML("beforeend",
 `<span class="sticker" aria-hidden="true"><span class="face"><i></i>Sample profile</span><span class="back"></span></span>`));
}

/* hero collage: prints settle in, drift on scroll, and can be picked up and tossed */
function prints(g){
const slots=$$(".collage .slot");if(!slots.length)return;
if(!RM){
 g.from(slots,{opacity:0,scale:.94,duration:1.3,stagger:.16,ease:"power3.out",delay:.3});
 if(window.ScrollTrigger)slots.forEach((s,i)=>g.to(s,{y:[-24,-70,-44][i],ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:true}}));
}
if(!FINE||!window.Draggable)return;
let z=10;
Draggable.create(".collage .print",{
 type:"x,y",bounds:".hero",inertia:!!window.InertiaPlugin&&!RM,edgeResistance:.85,
 onPress(){this.target.parentElement.style.zIndex=++z;this.target.classList.add("dragging")},
 onRelease(){this.target.classList.remove("dragging")}
});
}

/* section headlines rise line by line out of their own mask */
function headlines(g){
if(!window.SplitText)return;
$$("main section h2").forEach(h=>SplitText.create(h,{
 type:"lines",mask:"lines",linesClass:"split-line",autoSplit:true,
 onSplit:self=>g.from(self.lines,{yPercent:105,duration:1.1,stagger:.1,ease:"power3.out",scrollTrigger:{trigger:h,start:"top 88%",once:true}})
}));
}

/* philosophy essay brightens word by word at reading pace */
function essay(g){
const el=$(".essay");if(!el||!window.SplitText)return;
SplitText.create(".essay .body",{
 type:"words",autoSplit:true,
 onSplit:self=>g.fromTo(self.words,{opacity:.16},{opacity:1,stagger:.04,ease:"none",scrollTrigger:{trigger:el,start:"top 78%",end:"bottom 60%",scrub:true}})
});
}

/* closing section: moving the cursor leaves a short trail of small prints */
function trail(g){
const box=$(".closing");if(!box)return;
const copy=box.querySelector(".wrap");
const srcs=Object.values(IMG).map(u=>u.replace(/w=\d+/,"w=360"));
srcs.forEach(u=>{const i=new Image();i.src=u});
let n=0,lx=-999,ly=-999,live=0;
box.addEventListener("pointermove",e=>{
 const r=box.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
 if(Math.hypot(x-lx,y-ly)<100||live>7)return;
 /* keep the copy readable: no prints over or right next to the text block */
 const t=copy.getBoundingClientRect(),m=90;
 if(e.clientX>t.left-m&&e.clientX<t.right+m&&e.clientY>t.top-m&&e.clientY<t.bottom+m)return;
 lx=x;ly=y;live++;
 const el=document.createElement("figure");
 el.className="trail";el.setAttribute("aria-hidden","true");
 el.innerHTML=`<img src="${srcs[n++%srcs.length]}" alt="">`;
 el.style.left=x+"px";el.style.top=y+"px";
 box.insertBefore(el,box.querySelector(".wrap"));
 g.timeline({onComplete:()=>{el.remove();live--}})
  .fromTo(el,{opacity:0,scale:.6,rotate:g.utils.random(-10,10)},{opacity:1,scale:1,duration:.35,ease:"power2.out"})
  .to(el,{opacity:0,y:30,scale:.9,duration:.7,ease:"power2.in"},"+=.45");
});
}
