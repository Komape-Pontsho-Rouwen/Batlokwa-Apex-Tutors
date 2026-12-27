var b=document.querySelector('.burger'),m=document.querySelector('.menu');
function menu(o){m.classList.toggle('open',o);b.setAttribute('aria-expanded',o)}
b.onclick=function(){menu(!m.classList.contains('open'))};
document.querySelectorAll('section button').forEach(function(btn){btn.onclick=function(){
 var sec=btn.closest('section'),lines=['Hello Batlokwa Apex Tutors, I would like to request:',sec.querySelector('h2').textContent];
 var ok=true;
 sec.querySelectorAll('input,select').forEach(function(f){
  if(!f.offsetParent)return;
  var label=f.closest('label').textContent.trim();
  if(f.type==='checkbox'){if(!f.checked)ok=false}
  else if(f.type==='radio'){if(f.checked){var g=f.closest('fieldset');lines.push((g?g.querySelector('legend').textContent+': ':'')+label)}}
  else if(f.tagName==='SELECT'){if(f.value)lines.push(f.options[f.selectedIndex].text)}
  else{if(!f.value.trim())ok=false;lines.push(label+': '+f.value.trim())}
 });
 if(!ok){alert('Please fill in every box and tick the consent box.');return}
 location.href='https://wa.me/27824397658?text='+encodeURIComponent(lines.join('\n'));
}});
// Scroll reveals (skipped for reduced motion)
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
 document.querySelectorAll('.reveal').forEach(function(el){el.classList.add('js-reveal');io.observe(el)});
}
// Tap anywhere outside the open menu to close it
document.addEventListener('click',function(e){
 if(!m.classList.contains('open')||m.contains(e.target)||b.contains(e.target))return;
 e.preventDefault();e.stopPropagation();menu(false);
},true);
// iPhones only send taps from blank areas when the cursor is a pointer
new MutationObserver(function(){document.body.style.cursor=m.classList.contains('open')?'pointer':''}).observe(m,{attributes:true});
