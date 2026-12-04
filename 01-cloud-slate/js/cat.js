/* cat details for this direction: paw stamps on click, the hero prints settling in and drifting */
import {RM} from './motion.js';
const FINE=matchMedia("(pointer:fine)").matches;

export function initCat(){
if(FINE&&!RM)addEventListener("pointerdown",e=>{
 if(e.button!==0)return;
 const s=document.createElement("i");
 s.className="stamp";s.style.left=e.clientX+"px";s.style.top=e.clientY+"px";
 s.style.setProperty("--r",(Math.random()*40-20)+"deg");
 document.body.appendChild(s);s.addEventListener("animationend",()=>s.remove());
});
if(RM||!window.gsap)return;
const prints=gsap.utils.toArray(".collage .print");
gsap.from(prints,{opacity:0,scale:.94,duration:1.3,stagger:.16,ease:"power3.out",delay:.3});
if(!window.ScrollTrigger)return;
prints.forEach((p,i)=>gsap.to(p,{y:[-24,-70,-44][i],ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:true}}));
}
