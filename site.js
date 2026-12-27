(function(){
"use strict";
var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
document.documentElement.classList.add("js");
/* Menu */
var M=$("#menu");$(".abre").onclick=function(){M.showModal()};$(".fecha").onclick=function(){M.close()};
M.addEventListener("click",function(e){if(e.target.closest("a"))M.close()});
/* Dúvidas */
$$(".q button").forEach(function(b){b.onclick=function(){var a=b.getAttribute("aria-expanded")==="true";$$(".q button").forEach(function(o){o.setAttribute("aria-expanded","false")});b.setAttribute("aria-expanded",String(!a))}});
/* Abas de procedimentos */
var T=$$("[role=tab]");
function aba(i,f){T.forEach(function(t,k){var s=k===i;t.setAttribute("aria-selected",String(s));t.tabIndex=s?0:-1;$("#"+t.getAttribute("aria-controls")).hidden=!s});if(f)T[i].focus()}
T.forEach(function(t,i){t.onclick=function(){aba(i)};t.onkeydown=function(e){var d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();aba((i+d+T.length)%T.length,1)}}});
if(T.length)aba(0);
/* Ficha do Google: hoje ou cuidada */
$$(".alt button").forEach(function(b){b.onclick=function(){$$(".alt button").forEach(function(o){o.setAttribute("aria-pressed",String(o===b))});$$(".g-alt .fi").forEach(function(f){f.classList.toggle("on",f.id===b.getAttribute("data-f"))})}});
/* Botão flutuante: some quando já há um botão igual na tela */
var fl=$("#flu"),al=$$("[data-cta]"),v=[];
if("IntersectionObserver" in window){var o=new IntersectionObserver(function(x){x.forEach(function(e){v[al.indexOf(e.target)]=e.isIntersecting});fl.classList.toggle("on",!v.some(Boolean))});al.forEach(function(a){o.observe(a)})}else fl.classList.add("on");
/* Atalho para as aberturas: troca o texto de uma mensagem do WhatsApp */
window.NC={$:$,$$:$$,calmo:matchMedia("(prefers-reduced-motion: reduce)").matches,zap:function(a,t){a.href=a.href.split("?")[0]+"?text="+encodeURIComponent(t)}};
})();

/* Abertura desta clínica */
(function(){var c=NC.$("#ceu"),h=NC.$("#hora"),l=NC.$("#hl"),mexeu=false,ini=l.textContent,
P=[[0,[33,20,54],[92,48,92],[255,170,120]],[30,[122,52,96],[240,120,82],[255,196,120]],[62,[232,138,91],[255,217,160],[255,241,201]],[100,[104,178,214],[232,243,240],[255,252,232]]];
function mix(a,b,k){return "rgb("+a.map(function(v,i){return Math.round(v+(b[i]-v)*k)}).join(",")+")"}
function v(){var x=+h.value,i=0;while(i<P.length-2&&x>P[i+1][0])i++;var a=P[i],b=P[i+1],k=(x-a[0])/(b[0]-a[0]);["--c1","--c2","--cs"].forEach(function(n,j){c.style.setProperty(n,mix(a[j+1],b[j+1],k))});c.style.setProperty("--y",(92-x*.72)+"%");var t=x<22?"Noite chegando: só o contorno fala.":x<50?"Fim de tarde: o perfil fica nítido.":x<80?"Hora dourada: nariz, lábios e queixo em uma linha só.":"Sol alto: luz do dia não esconde nada.";h.setAttribute("aria-valuetext",t);l.textContent=mexeu?t:ini}
h.addEventListener("input",function(){mexeu=true;v()});
var on=false;function d(e){var r=c.getBoundingClientRect();h.value=(92-(e.clientY-r.top)/r.height*100)/.72;mexeu=true;v()}
c.addEventListener("pointerdown",function(e){on=true;d(e)});c.addEventListener("pointermove",function(e){if(on)d(e)});addEventListener("pointerup",function(){on=false});c.addEventListener("pointercancel",function(){on=false});
v();if(!NC.calmo){var t0=null;requestAnimationFrame(function f(t){if(mexeu)return;t0=t0||t;var k=Math.min(1,(t-t0)/3200);h.value=62*(1-Math.pow(1-k,3));v();if(k<1)requestAnimationFrame(f)})}})();