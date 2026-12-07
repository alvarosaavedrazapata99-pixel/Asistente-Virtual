(function(){var v=document.getElementById('r15'),b=document.getElementById('r15s');b.onclick=function(){v.muted=!v.muted;if(!v.muted){v.currentTime=0;v.play();}b.textContent=v.muted?'🔇 Activar sonido':'🔊 Sonido activo';b.setAttribute('aria-pressed',!v.muted);};})();
;
/* Validar y sanitizar URLs */
function validateWhatsAppURL(url){if(!url.startsWith('https://wa.me/51934467321'))return false;try{new URL(url);return true;}catch{return false;}}
document.querySelectorAll('a[href*="wa.me"]').forEach(a=>{if(!validateWhatsAppURL(a.href)){a.href='#';console.warn('URL validación falló:',a.href);}});
/* Animaciones de scroll y reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
;
/* Captura de leads */
(function(){
const modal=document.getElementById('captureModal'),form=document.getElementById('captureFormEl'),email=document.getElementById('captureEmail'),phone=document.getElementById('capturePhone'),business=document.getElementById('captureBusiness'),submit=document.getElementById('captureSubmit'),msg=document.getElementById('captureMsg'),close=document.getElementById('captureClose');
function open(){modal.setAttribute('aria-hidden','false');email.focus();}
function closeModal(){modal.setAttribute('aria-hidden','true');form.reset();msg.textContent='';msg.className='captureMsg';}
document.querySelectorAll('a[href*="wa.me/51934467321"]').forEach(a=>{a.addEventListener('click',function(e){if(e.target.textContent.includes('Agendar')||e.target.textContent.includes('Pedir')){e.preventDefault();open();}});});
close.addEventListener('click',closeModal);
document.querySelector('.captureOverlay').addEventListener('click',closeModal);
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&modal.getAttribute('aria-hidden')==='false')closeModal();});
form.addEventListener('submit',async function(e){e.preventDefault();submit.disabled=true;msg.textContent='Enviando...';msg.className='captureMsg';
try{const response=await fetch('/api/leads',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:email.value.trim(),phone:phone.value.trim(),business:business.value.trim(),source:'web'})});
const data=await response.json();if(response.ok){msg.textContent='✓ Listo! Te contactaremos pronto.';msg.className='captureMsg success';form.reset();setTimeout(closeModal,2500);}else{msg.textContent='✗ '+data.error;msg.className='captureMsg error';}}catch(error){console.error(error);msg.textContent='✗ Error de conexión';msg.className='captureMsg error';}finally{submit.disabled=false;}});
})();
;
(function(){
var lb=document.getElementById('lb'),im=document.getElementById('lbi'),cap=document.getElementById('lbc'),cv=document.getElementById('lbs'),cx=cv.getContext('2d');
var list=[],idx=0,raf=null,parts=[];
function imgs(){return Array.prototype.slice.call(document.querySelectorAll('.gal img, img.zoom'));}
document.querySelectorAll('section img').forEach(function(i){if(!i.closest('.gal'))i.classList.add('zoom');});
function show(i){idx=(i+list.length)%list.length;var t=list[idx];im.src=t.currentSrc||t.src;cap.textContent=t.alt||'';}
function open(t){list=imgs();show(list.indexOf(t));lb.classList.add('on');lb.setAttribute('aria-hidden','false');lb.style.display='flex';document.body.style.overflow='hidden';start();}
function close(){lb.classList.remove('on');lb.setAttribute('aria-hidden','true');document.body.style.overflow='';setTimeout(function(){lb.style.display='none';stop();},450);}
document.addEventListener('click',function(e){var t=e.target;if(t.tagName==='IMG'&&(t.closest('.gal')||t.classList.contains('zoom'))){open(t);}});
document.getElementById('lbx').onclick=close;
lb.addEventListener('click',function(e){if(e.target===lb||e.target===cv)close();});
document.getElementById('lbp').onclick=function(e){e.stopPropagation();show(idx-1);};
document.getElementById('lbn').onclick=function(e){e.stopPropagation();show(idx+1);};
document.addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(idx-1);if(e.key==='ArrowRight')show(idx+1);});
var sx=0;lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;},{passive:true});
lb.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)show(idx+(d<0?1:-1));});
/* humo de cafetería */
function size(){cv.width=innerWidth*devicePixelRatio;cv.height=innerHeight*devicePixelRatio;}
function puff(){var w=cv.width,h=cv.height;return{x:w*(0.1+Math.random()*0.8),y:h+Math.random()*h*0.2,r:(40+Math.random()*90)*devicePixelRatio,vy:-(0.25+Math.random()*0.55)*devicePixelRatio,vx:(Math.random()-.5)*0.3*devicePixelRatio,a:0,life:0,max:500+Math.random()*400,ph:Math.random()*6.28};}
function start(){size();parts=[];for(var i=0;i<38;i++){var p=puff();p.y=Math.random()*cv.height;p.life=Math.random()*p.max;parts.push(p);}if(!raf)loop();}
function stop(){cancelAnimationFrame(raf);raf=null;cx.clearRect(0,0,cv.width,cv.height);}
function loop(){cx.clearRect(0,0,cv.width,cv.height);cx.globalCompositeOperation='lighter';
for(var i=0;i<parts.length;i++){var p=parts[i];p.life++;p.ph+=0.01;p.x+=p.vx+Math.sin(p.ph)*0.35*devicePixelRatio;p.y+=p.vy;p.r+=0.12*devicePixelRatio;
var t=p.life/p.max,al=Math.sin(Math.PI*Math.min(t,1))*0.055;
var g=cx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r);g.addColorStop(0,'rgba(235,225,210,'+al+')');g.addColorStop(1,'rgba(235,225,210,0)');
cx.fillStyle=g;cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.283);cx.fill();
if(p.life>p.max||p.y<-p.r)parts[i]=puff();}
cx.globalCompositeOperation='source-over';raf=requestAnimationFrame(loop);}
addEventListener('resize',function(){if(raf)size();});
})();
;(function(){var v=document.getElementById('cafev');if(!v)return;var T=3.5;
function ir(){try{v.currentTime=T}catch(e){}}
if(v.readyState>=1)ir();else v.addEventListener('loadedmetadata',ir,{once:true});
v.addEventListener('ended',function(){ir();v.play().catch(function(){})});})();
