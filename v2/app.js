const $=s=>document.querySelector(s), paths={
share:'M8 11l8-5M8 13l8 5M8 12a3 3 0 1 1-6 0a3 3 0 1 1 6 0M22 5a3 3 0 1 1-6 0a3 3 0 1 1 6 0M22 19a3 3 0 1 1-6 0a3 3 0 1 1 6 0',templates:'M3 3h18v18H3zM3 9h18M11 9v12',
plus:'M12 4v16M4 12h16',edit:'M4 16L17 3l4 4L8 20l-5 1zM14 6l4 4',eye:'M2 12Q12 -4 22 12Q12 28 2 12ZM15 12a3 3 0 1 1-6 0a3 3 0 1 1 6 0',code:'M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18',download:'M12 3v12m-5-5 5 5 5-5M3 15v5h18v-5',desktop:'M2 4h20v13H2zM12 17v4M8 21h8',mobile:'M6 2h12v20H6zM11 19h2',undo:'M9 5l-6 6 6 6M3 11h11q7 0 7 8',redo:'M15 5l6 6-6 6M21 11H10q-7 0-7 8',palette:'M12 2a10 10 0 1 0 0 20c5 0-2-7 4-7s6-2 6-5q-1-8-10-8ZM7 12h.5M10 7h.5M16 8h.5',grid:'M3 3h10v8H3zM17 3h4v8h-4zM3 15h5v6H3zM12 15h9v6h-9z',pin:'M12 22S4 14 4 10a8 8 0 1 1 16 0q0 5-8 12ZM15 10a3 3 0 1 1-6 0a3 3 0 1 1 6 0',link:'M10 14q-4-4 1-8l2-2a5 5 0 0 1 7 7l-3 3M14 10q4 4-1 8l-2 2a5 5 0 0 1-7-7l3-3'}
const icon=k=>'<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round" viewBox="0 0 24 24"><path d="'+paths[k]+'"/></svg>'
document.querySelectorAll('[data-i]').forEach(b=>{b.innerHTML=icon(b.dataset.i)+b.innerHTML;if(b.title)b.ariaLabel=b.title})
const demo={theme:'Light',radius:26,gap:18,blocks:[
{type:'profile',title:'Hey, I’m Alex Morgan 👋',bio:'Product designer and creative developer building playful digital experiences.',status:'Available for work',image:'avatar.webp',size:'wide'},
{type:'map',title:'San Francisco, CA',image:'map.svg'},
{type:'mail',title:'Get in touch',email:'hello@alex.design'},
{type:'project',title:'Sonic — Industrial Design',image:'sound.webp',word:'',url:'',size:'wide'},
{type:'project',title:'Forma — Brand Identity',image:'hills.webp',word:'Forma',url:'',size:'wide'},
{type:'link',title:'GitHub',url:'https://github.com/',brand:'github'},
{type:'link',title:'LinkedIn',url:'https://www.linkedin.com/',brand:'linkedin'},
{type:'tools',title:'My stack',tools:'Figma, Framer, After Effects, Notion, Webflow',size:'wide'}]}
const themes={Light:['#f6f6f8','#fff','#19191e','#606069','#d2c0ff'],Dark:['#141418','#27272d','#fff','#ccc','#baa6fd'],Mint:['#edf5f1','#fff','#193328','#446357','#a6ebce'],Peach:['#faf2ec','#fff','#341f19','#71584b','#ffbd93']}
let state=demo,past=[],future=[],view=false,phone=false
try{state=JSON.parse(localStorage.getItem('bento.studio.v2'))||demo}catch{}
const board=$('#board'),dialog=$('dialog'),form=$('form'),esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;').replaceAll('>','&gt;')
const plane='<svg class="plane" viewBox="0 0 210 140" fill="none" stroke="#231b38" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path stroke-dasharray="5 7" d="M-32 108Q20 149 58 104C93 55 20 64 44 101Q65 132 111 83"/><path fill="#fff" stroke-width="3.3" d="M80 58L183 18 151 105 125 79 106 93 108 69Z"/><path fill="#ad92f7" stroke-width="3" d="M108 69L166 32 118 75 106 93Z"/><path d="M118 75l9 6M176 71l10 3m-7-14 14-2M88 39l-5-10m16 5-1-13"/></svg>'
const svg=s=>'<svg viewBox="0 0 32 32" fill="currentColor">'+s+'</svg>'
function logo(k){return k==='github'?svg('<path d="M16 1a15 15 0 0 0-5 29c.8.3 1-.3 1-.8v-3c-4.4 1-5-2-5-2-1-2-2-2-2-2-1.5-1 .3-1 1 0 2 0 2 4 6 2q0-1 1-2C6 21 5 16 7 11q-1-3 0-5 2 0 5 2 4-1 8 0 3-2 5-2 1 2 0 5 4 10-6 11 1 1 1 3v4q0 2 2 1A15 15 0 0 0 16 1"/>'):k==='linkedin'?svg('<circle cx="5" cy="5" r="3.4"/><path d="M2 11h6v19H2zM12 11h6v3q2-4 6-4 7 0 7 9v11h-6V19q0-4-3-4-4 0-4 5v10h-6z"/>'):icon('link')}
function tool(t){return '<b title="'+esc(t)+'">'+({Figma:svg('<path fill="#f54" d="M16 1H11a5 5 0 0 0 0 10h5"/><path fill="#f88" d="M16 1h5a5 5 0 0 1 0 10h-5"/><path fill="#a259ff" d="M16 11H11a5 5 0 0 0 0 10h5"/><circle cx="21" cy="16" r="5" fill="#1af"/><path fill="#0ca" d="M16 21H11a5 5 0 1 0 5 5"/>'),Framer:svg('<path d="M6 1h20v10L16 1M6 1l20 20H16v10L6 21V11h10"/>'),'After Effects':'Ae',Notion:'N',Webflow:'W'}[t]||esc(t.slice(0,2)))+'</b>'}
function card(b,live){
let t=esc(b.title),h='<h3>'+t+'</h3>',src=esc(b.image),pic=b.image?'<img class="cover" alt="" src="'+src+'">':'',url=b.url||'',content='',inside=true
switch(b.type){
case 'profile':content='<section>'+(b.image?'<img class="avatar" alt="" src="'+src+'">':'')+(b.status?'<span class="status">'+esc(b.status)+'</span>':'')+'</section>'+h+'<p>'+esc(b.bio)+'</p>';break
case 'mail':url='mailto:'+b.email;content=plane+h+'<p>'+esc(b.email)+'</p>';break
case 'map':url='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(b.title);inside=false;content=pic+'<span class="tag">'+icon('pin')+t+'</span>';break
case 'project':inside=false;content=pic+(b.word?'<span class="word">'+esc(b.word)+(b.word==='Forma'?'<sup>®</sup>':'')+'</span>':'')+'<span class="tag">'+(url?icon('link'):'')+t+'</span>';break
case 'link':content=logo(b.brand)+h;break
case 'tools':content=h+'<section>'+b.tools.split(',').map(x=>tool(x.trim())).join('')+'</section>';break
case 'photo':inside=false;content=pic+(t?'<span class="tag">'+t+'</span>':'');break
case 'text':content=h+(url?icon('link'):'')+'<p>'+esc(b.bio)+'</p>'
}
let a=live&&/^(https?:\/\/|mailto:)/i.test(url)
return '<article class="'+b.type+' '+(b.size||'')+' '+(b.brand||'')+'">'+(a?'<a href="'+esc(url)+'" target="_blank" rel="noopener" style="display:block;height:100%">':'')+(inside?'<div class="inside">'+content+'</div>':content)+(a?'</a>':'')+'</article>'
}
function render(){
let [bg,paper,ink,muted,accent]=themes[state.theme]
board.style.cssText='--gap:'+state.gap+'px;--radius:'+state.radius+'px;--paper:'+paper+';--ink:'+ink+';--muted:'+muted+';--accent:'+accent
board.style.fontFamily=state.font||"Arial"
document.body.style.background=bg
document.body.className=view?'view':'editing'
board.className=phone?'phone':''
board.innerHTML=state.blocks.map(b=>card(b,view)).join('')
$('#undo').disabled=!past.length;$('#redo').disabled=!future.length
$('#preview').classList.toggle('active',view);$('#edit').classList.toggle('active',!view)
$('#mobile').classList.toggle('active',phone);$('#desktop').classList.toggle('active',!phone)
$('footer').textContent='Select a block to edit • Drag to reorder'
if(!view)Array.from(board.children).forEach((el,i)=>{
el.draggable=true;el.tabIndex=0;el.setAttribute('role','button');el.ariaLabel='Edit '+state.blocks[i].title
el.onclick=()=>editBlock(i);el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();editBlock(i)}}
el.ondragstart=e=>e.dataTransfer.setData('text/plain',i)
el.ondragover=e=>{e.preventDefault();el.classList.add('over')};el.ondragleave=()=>el.classList.remove('over')
el.ondrop=e=>{e.preventDefault();el.classList.remove('over');let n=Number(e.dataTransfer.getData('text/plain'));if(state.blocks[n]&&i!==n)move(n,i)}
})
try{localStorage.setItem('bento.studio.v2',JSON.stringify(state))}catch{$('footer').textContent='Browser storage full or unavailable. Export before closing.'}
}
function commit(changes){past.push(state);future=[];state={...state,...changes};dialog.close();render()}
function move(i,j){let blocks=state.blocks.slice();blocks.splice(j,0,...blocks.splice(i,1));commit({blocks})}
$('#undo').onclick=()=>{future.push(state);state=past.pop();render()}
$('#redo').onclick=()=>{past.push(state);state=future.pop();render()}
$('#edit').onclick=()=>{view=false;render()};$('#preview').onclick=()=>{view=true;render()}
$('#desktop').onclick=()=>{phone=false;render()};$('#mobile').onclick=()=>{phone=true;render()}
function modal(title,html,submit){
form.oninput=null
dialog.className=""
form.innerHTML='<div class="actions"><h2>'+title+'</h2><button type="button" aria-label="Close" id="close">✕</button></div>'+html+(submit?'<button class="primary">Save changes</button>':'')
$('#close').onclick=()=>dialog.close();form.onsubmit=e=>{e.preventDefault();submit?.(Object.fromEntries(new FormData(form)))}
if(!dialog.open)dialog.showModal()
}
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
const select=(key,title,values,current)=>'<label>'+title+'<select name="'+key+'">'+values.map(v=>'<option '+(v==current?'selected':'')+'>'+v+'</option>').join('')+'</select></label>'
$('#theme').onclick=()=>modal('Theme',Object.entries(themes).map(([name,col])=>'<button type="button" data-theme="'+name+'"><span style="background:'+col[4]+';border:5px solid '+col[1]+';box-shadow:0 0 0 1px #ccc;width:25px;height:25px;border-radius:50%"></span>'+name+(name===state.theme?' ✓':'')+'</button>').join(''))
form.onclick=e=>{let b=e.target.closest('button');if(b?.dataset.theme)commit({theme:b.dataset.theme});if(b?.dataset.type)editBlock(state.blocks.length,b.dataset.type)}
$('#layout').onclick=()=>modal('Layout',select('font','Typography',['Arial','Georgia','Verdana','Courier New'],state.font||'Arial')+select('radius','Corner radius (px)',[0,12,18,26,36],state.radius)+select('gap','Space between blocks (px)',[8,12,18,24,32],state.gap),commit)
let types={photo:'Photo',profile:'Profile',project:'Project',link:'Link',text:'Text',mail:'Email',map:'Location',tools:'Tools'}
$('#add').onclick=()=>modal('Add block',Object.entries(types).map(([k,t])=>'<button type="button" data-type="'+k+'">'+icon('plus')+t+'</button>').join(''))
function editBlock(i,type){
let blocks=state.blocks.slice(),b=type?{...(demo.blocks.find(x=>x.type===type)||{type,bio:'',size:'wide'}),title:'',url:undefined}:blocks[i]
if(type==='photo')b.image='hills.webp';if(type){if(['link','project'].includes(type))b.url='';delete b.brand;if(type==='profile'){b.image='';b.bio=''}if(type==='mail')b.email=''}
let labels={title:'Title',bio:'Description',status:'Status',email:'Email address',url:'Link URL',word:'Image headline',tools:'Tools, separated by commas'}
let html=Object.entries(labels).filter(([k])=>b[k]!==undefined).map(([k,l])=>'<label>'+l+(k==='bio'?'<textarea name="bio">'+esc(b.bio)+'</textarea>':'<input name="'+k+'" type="'+(['email','url'].includes(k)?k:'text')+'" '+(k==='url'?'placeholder="https://" pattern="https?://.+" ':'')+((['title','email'].includes(k)&&b.type!=='photo')||k==='url'&&b.type==='link'?'required ':'')+'value="'+esc(b[k])+'">')+'</label>').join('')
if(b.image!==undefined)html+='<label>'+(b.type==='map'?'Map illustration (static)':'Image')+'<input id="image" type="file" accept="image/png,image/jpeg,image/webp"></label>'
html+=select('size','Width',['small','wide','full'],b.size||'small')
if(!type)html+='<div class="actions"><button type="button" id="earlier" '+(!i?'disabled':'')+'>Earlier</button><button type="button" id="later" '+(i===blocks.length-1?'disabled':'')+'>Later</button><button type="button" id="duplicate">Duplicate</button><button type="button" class="danger" id="remove">Delete</button></div>'
modal((type?'Add ':'Edit ')+types[b.type].toLowerCase(),html,async data=>{
let image=b.image,file=$('#image')?.files[0]
if(file){try{let img=await createImageBitmap(file),c=document.createElement('canvas'),r=Math.min(1,1400/Math.max(img.width,img.height));c.width=img.width*r;c.height=img.height*r;c.getContext('2d').drawImage(img,0,0,c.width,c.height);image=c.toDataURL('image/webp',.87)}catch{return alert('Choose a valid JPG, WebP or PNG image.')}}
blocks[i]={...b,...data,image};commit({blocks});board.children[i].scrollIntoView({block:'nearest'})
})
if(!type){$('#duplicate').onclick=()=>{blocks.splice(i+1,0,{...b});commit({blocks})};$('#earlier').onclick=()=>move(i,i-1);$('#later').onclick=()=>move(i,i+1);$('#remove').onclick=()=>{blocks.splice(i,1);commit({blocks})}}
}
$('#source').onclick=()=>modal('Open source','<p>bento.folio is released under the MIT License. Find both editors, sample assets and setup instructions on GitHub.</p><a href="https://github.com/MyraVargas/Bento.folio" target="_blank" rel="noopener"><button class="primary" style="width:100%" type="button">View on GitHub</button></a>')
async function generate(){
let css=await (await fetch('style.css')).text(),copy=board.cloneNode(false);copy.className='';copy.innerHTML=state.blocks.map(b=>card(b,true)).join('')
await Promise.all([...copy.querySelectorAll('img')].map(async img=>{if(img.src.startsWith('data:'))return;let blob=await(await fetch(img.src)).blob();img.src=await new Promise((ok,no)=>{let f=new FileReader;f.onload=()=>ok(f.result);f.onerror=no;f.readAsDataURL(blob)})}))
return '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(state.blocks.find(b=>b.type==='profile')?.title||'Portfolio')+'</title><style>'+css+'</style><body style="background:'+themes[state.theme][0]+'"><main>'+copy.outerHTML+'</main></body></html>'
}
$('#export').onclick=()=>{modal('Export portfolio','<p>Download a standalone HTML page with your images embedded. Open it locally or upload it to a static host.</p><button class="primary" type="button" id="save">'+icon('download')+'Download HTML</button><button type="button" id="backup">Download editable draft (.json)</button><button type="button" id="importDraft">Import draft</button>');$("#backup").onclick=saveDraft;$("#importDraft").onclick=openDraft;$("#save").onclick=async()=>{try{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([await generate()],{type:'text/html'}));a.download='index.html';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);dialog.close()}catch{alert('Export failed. Check your connection and try again.')}}}
render()
