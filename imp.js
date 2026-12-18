(function(){
var items=window.IMP||[];if(!items.length)return;
var css='.imp-btn{position:fixed;left:16px;bottom:16px;z-index:105;background:#1d2424;color:#fff;border-radius:999px;min-height:48px;padding:0 20px 0 12px;display:flex;align-items:center;gap:10px;font:600 14px Inter,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.25);cursor:pointer;border:0}'
+'.imp-btn b{background:#d6336c;border-radius:999px;min-width:26px;height:26px;display:grid;place-items:center;font-size:13px}'
+'.imp-p{position:fixed;top:0;right:0;height:100%;width:min(400px,100%);background:#fff;z-index:140;transform:translateX(100%);transition:transform .35s;display:flex;flex-direction:column;box-shadow:-10px 0 40px rgba(0,0,0,.15);font-family:Inter,sans-serif;color:#1d2424}'
+'.imp-p.on{transform:none}'
+'.imp-h{padding:20px 22px 14px;border-bottom:1px solid #E7E0D6;position:relative}'
+'.imp-h h3{font:500 30px "Cormorant Garamond",Georgia,serif;margin:0 0 4px}.imp-h p{font-size:13.5px;color:#66706f;margin:0;padding-right:40px}'
+'.imp-x{position:absolute;top:12px;right:12px;width:44px;height:44px;border-radius:50%;border:0;background:none;font-size:24px;cursor:pointer}'
+'.imp-l{flex:1;overflow:auto;padding:8px 22px 30px}'
+'.imp-i{display:flex;gap:12px;padding:16px 0;border-bottom:1px solid #E7E0D6;cursor:pointer}'
+'.imp-i.sel{background:#fff4f8;margin:0 -22px;padding:16px 22px}'
+'.imp-n{flex:0 0 28px;height:28px;border-radius:50%;background:#d6336c;color:#fff;display:grid;place-items:center;font-size:13px;font-weight:600;margin-top:2px}'
+'.imp-i h4{font:600 15.5px Inter,sans-serif;margin:0 0 6px}.imp-i p{font-size:13.5px;line-height:1.5;margin:4px 0;color:#3c4646}'
+'.imp-i em{font-style:normal;font-weight:600;font-size:11px;letter-spacing:1px;text-transform:uppercase;display:inline-block;min-width:64px;color:#66706f}.imp-i p.w em{color:#2f7d5b}'
+'.imp-pin{position:fixed;z-index:130;width:30px;height:30px;border-radius:50%;background:#d6336c;color:#fff;font:600 14px Inter,sans-serif;display:none;place-items:center;box-shadow:0 0 0 4px rgba(214,51,108,.25);cursor:pointer;border:0;padding:0}'
+'.imp-hl{outline:3px solid #d6336c!important;outline-offset:4px;transition:outline-color .3s}'
+'@media(max-width:1000px){.imp-btn{bottom:84px}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var btn=document.createElement('button');btn.className='imp-btn';btn.innerHTML='<b>'+items.length+'</b> What we improved';document.body.appendChild(btn);
var pan=document.createElement('aside');pan.className='imp-p';pan.setAttribute('aria-label','What we improved');
pan.innerHTML='<div class="imp-h"><h3>What we improved</h3><p>Compared with your current store. Numbered pins show where on the page.</p><button class="imp-x" aria-label="Close">&times;</button></div><div class="imp-l">'+items.map(function(it,k){return '<div class="imp-i" data-k="'+k+'"><span class="imp-n">'+(k+1)+'</span><div><h4>'+it.t+'</h4><p><em>Now</em> '+it.n+'</p><p><em>Concept</em> '+it.c+'</p><p class="w"><em>Why</em> '+it.w+'</p></div></div>'}).join('')+'</div>';
document.body.appendChild(pan);
var pins=[],open=false,timer;
function find(k){return document.querySelector(items[k].s)}
function place(){if(!open)return;items.forEach(function(it,k){var e=find(k),p=pins[k];if(!e){p.style.display='none';return}var r=e.getBoundingClientRect();var vis=r.width>0&&r.height>0&&r.bottom>80&&r.top<innerHeight-10;p.style.display=vis?'grid':'none';p.style.left=Math.max(6,Math.min(innerWidth-36,r.left+8))+'px';p.style.top=Math.max(84,r.top+8)+'px'})}
function sel(k){[].forEach.call(pan.querySelectorAll('.imp-i'),function(x,j){x.classList.toggle('sel',j===k)});var row=pan.querySelectorAll('.imp-i')[k];if(row)row.scrollIntoView({block:'nearest',behavior:'smooth'})}
function show(k){var e=find(k);if(!e)return;if(innerWidth<1000)toggle(false);e.scrollIntoView({block:'center',behavior:'smooth'});e.classList.add('imp-hl');setTimeout(function(){e.classList.remove('imp-hl')},2000);sel(k)}
function toggle(v){open=v;pan.classList.toggle('on',v);pins.forEach(function(p){p.remove()});pins=[];clearInterval(timer);if(v&&innerWidth>=1000){items.forEach(function(it,k){var p=document.createElement('button');p.className='imp-pin';p.textContent=k+1;p.setAttribute('aria-label','Improvement '+(k+1));p.onclick=function(){sel(k)};document.body.appendChild(p);pins.push(p)});place();timer=setInterval(place,300)}}
btn.onclick=function(){toggle(!open)};pan.querySelector('.imp-x').onclick=function(){toggle(false)};
pan.querySelector('.imp-l').onclick=function(e){var r=e.target.closest('.imp-i');if(r)show(+r.dataset.k)};
addEventListener('scroll',place,{passive:true});addEventListener('resize',place);
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&open)toggle(false)});
})();
