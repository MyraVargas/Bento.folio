const [profile,locationCard,mail,sonic,forma,github,linkedin,stack]=demo.blocks
const knot={...sonic,title:'Orbit UI',image:'knot.webp'}
const coast={...sonic,title:'Atlantic light',image:'coast.webp'}
const presets={
  Designer:demo,
  Developer:{theme:'Dark',radius:18,gap:18,blocks:[
    {...profile,title:'Alex Morgan',bio:'Frontend engineer working on fast, accessible tools for the web.',status:'Open to projects'},github,linkedin,
    knot,{...stack,title:'Toolkit',tools:'JS, TS, React, CSS, Git'},mail,locationCard,
    {type:'text',size:'wide',title:'Currently building',bio:'A tiny design system for open-source projects.'}]},
  Photographer:{theme:'Peach',font:'Georgia',radius:12,gap:12,blocks:[
    {...profile,title:'Alex Morgan',bio:'Travel and landscape photographer based in California.',status:'Booking sessions',image:''},coast,
    {...forma,word:'',title:'The Highlands'},locationCard,mail,
    {type:'text',title:'Prints',bio:'Contact me for limited editions and custom sizes.',size:'wide'}, {...sonic,title:'Object studies'}]},
  Creator:{theme:'Mint',radius:36,gap:18,blocks:[
    {...profile,bio:'I make tutorials, design resources and films about the creative process.'},mail,{type:'photo',image:'knot.webp',title:''},
    {...coast,title:'Field notes — Short film'}, {...sonic,title:'Inside my studio'},
    {...stack,title:'Studio essentials'},linkedin,locationCard]}
}
let observer
function gallery(){
  let chosen=Object.keys(presets)[0]
  modal('Templates','<p>Choose a starting point. You can undo a template change or save your current draft first.</p><div class="options"></div><div class="actions"><button type="button" id="backup">Download draft</button><button type="button" id="apply" class="primary">Use Designer</button></div>')
  dialog.className='gallery'
  observer?.disconnect()
  observer=new ResizeObserver(items=>items.forEach(e=>e.target.firstChild.style.transform='scale('+e.contentRect.width/1060+')'))
  for(const [name,preset] of Object.entries(presets)){
    const button=document.createElement('button'),[bg,paper,ink,muted,accent]=themes[preset.theme]
    button.type='button';button.ariaLabel=name
    button.innerHTML='<div aria-hidden="true" class="sample" style="background:'+bg+'"><div class="mini" style="font-family:'+(preset.font||'Arial')+';--radius:'+preset.radius+'px;--ink:'+ink+';--paper:'+paper+';--accent:'+accent+';--muted:'+muted+'">'+preset.blocks.map(b=>card(b,false)).join('')+'</div></div>'+name
    button.classList.toggle('selected',chosen===name)
    button.onclick=()=>{chosen=name;$('.options .selected').classList.remove('selected');button.classList.add('selected');$('#apply').textContent='Use '+name}
    $('.options').append(button);observer.observe(button.firstChild)
  }
  $('#backup').onclick=saveDraft
  $('#apply').onclick=()=>commit({font:'Arial',...presets[chosen]})
}
$('#templates').onclick=gallery
function downloadFile(blob,name){
  const a=document.createElement('a')
  a.href=URL.createObjectURL(blob);a.download=name;a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function saveDraft(){downloadFile(new Blob([JSON.stringify(state)],{type:'application/json'}),'bento-draft.json')}
function validateDraft(s){
  const check=ok=>{if(!ok)throw Error('Invalid draft')}
  check(Object.hasOwn(themes,s.theme)&&typeof s.theme==='string'&&['Arial','Verdana','Georgia','Courier New',undefined].includes(s.font))
  check([s.radius,s.gap].every(n=>/^\d{1,2}$/.test(n)&&['number','string'].includes(typeof n)))
  check(Array.isArray(s.blocks))
  const blocks=s.blocks.map(b=>{
    const out={}
    for(const key of ['type','title','bio','email','word','tools','url','image','status','size','brand']){
      if(b[key]!==undefined){check(typeof b[key]==='string');out[key]=b[key]}
    }
    check(Object.hasOwn(types,out.type)&&typeof out.title==='string')
    check([undefined,'wide','small','full'].includes(out.size)&&[undefined,'github','linkedin'].includes(out.brand))
    check(!out.image||['map.svg','avatar.webp','sound.webp','hills.webp','coast.webp','knot.webp'].includes(out.image)||/^data:image\/(webp|jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(out.image))
    check(out.type!=='tools'||typeof out.tools==='string')
    return out
  })
  return {blocks,theme:s.theme,radius:s.radius,gap:s.gap,font:s.font||'Arial'}
}
function openDraft(){
  modal('Import draft','<p>Choose a Studio draft or Classic portfolio.json to replace the current grid. You can undo this change.</p><input id="draft" type="file" required accept=".json"><small role="alert"></small>',async()=>{
    try{const input=JSON.parse(await $('#draft').files[0].text());const data=validateDraft(input.profile ? fromClassic(input) : input);commit(data);view=false;render()}
    catch{$('form small').textContent='This file could not be read. Choose a bento.folio draft.'}
  })
}
const formats={'Landscape · 1200 × 630':[1200,630],'Square · 1080 × 1080':[1080,1080],'Story · 1080 × 1920':[1080,1920]}
function loadImage(src){
  return new Promise(resolve=>{if(!src)return resolve(null);const im=new Image();im.onload=()=>resolve(im);im.onerror=()=>resolve(null);im.src=src})
}
$('#share').onclick=async()=>{
  const person=state.blocks.find(b=>b.type==='profile')||{title:'My portfolio'}
  const projects=state.blocks.filter(b=>['project','photo'].includes(b.type)&&b.image)
  const contact=state.blocks.find(b=>b.type==='mail')?.email||'Portfolio'
  modal('Share social card','<canvas id="art" aria-label="Social card preview"></canvas><div class="formrow">'+select('format','Format',Object.keys(formats))+select('color','Theme',Object.keys(themes),state.theme)+'</div><label>Headline<input name="headline" maxlength="65" value="'+esc(person.title.slice(0,65))+'"></label><label>Caption<input name="caption" maxlength="140" value="'+esc((person.bio||'').slice(0,140))+'"></label><label>Website or contact<input name="address" maxlength="80" value="'+esc(contact.slice(0,80))+'"></label><div class="actions"><button type="button" id="copy">Copy image</button><button type="button" id="native">Share…</button><button class="primary" type="button" id="png">Download PNG</button></div><div class="notice" role="status">Only the image is shared. The editor stays private.</div>')
  dialog.className='studio'
  const canvas=$('#art'),ctx=canvas.getContext('2d'),notice=$('.notice'),copy=$('#copy'),native=$('#native'),png=$('#png')
  copy.disabled=native.disabled=png.disabled=true
  native.hidden=!navigator.share
  if(native.hidden)native.style.display='none'
  const [face,hero,detail]=await Promise.all([person.image,projects[0]?.image,projects[1]?.image].map(loadImage))
  if(!canvas.isConnected)return
  function draw(){
    const {format,color,headline,caption,address}=Object.fromEntries(new FormData(form))
    const [w,h]=formats[format],[bg,paper,ink,muted,accent]=themes[color],wide=w>h,tall=h>w
    canvas.width=w;canvas.height=h
    function box(x,y,width,height,r,fill,img){
      ctx.save();ctx.beginPath();ctx.roundRect(x,y,width,height,r);ctx.clip()
      ctx.fillStyle=fill;ctx.fillRect(x,y,width,height)
      if(img){const s=Math.max(width/img.width,height/img.height),a=img.width*s,b=img.height*s;ctx.drawImage(img,x+(width-a)/2,y+(height-b)/2,a,b)}
      ctx.restore()
    }
    function label(value,x,y,width,size,weight,fill,lines=1){
      ctx.fillStyle=fill;ctx.textBaseline='top'
      let rows
      do{
        ctx.font=weight+' '+size+'px '+(state.font||'Arial')
        rows=['']
        for(const word of value.trim().split(/\s+/)){
          const next=(rows.at(-1)+' '+word).trim()
          if(rows.at(-1)&&ctx.measureText(next).width>width)rows.push(word)
          else rows[rows.length-1]=next
        }
        if(rows.length<=lines||size<17)break
        size-=2
      }while(true)
      if(rows.length>lines)rows=[...rows.slice(0,lines-1),rows.slice(lines-1).join(' ')]
      rows.forEach((line,i)=>ctx.fillText(line,x,y+i*size*1.18,width))
    }
    box(0,0,w,h,0,bg)
    const x=wide?34:46,y=tall?155:x,pw=wide?650:w-2*x,ph=wide?562:tall?675:490
    box(x,y,pw,ph,44,paper)
    const side=wide?48:52,head=tall?165:112
    if(face)box(x+side,y+40,head,head,head/2,'white',face)
    else for(let j=0;j<4;j++)box(x+side+j%2*49,y+44+Math.floor(j/2)*49,42,42,10,j===1?ink:accent)
    const ty=y+head+66
    label(headline,x+side,ty,pw-side*2,tall?72:54,700,ink)
    label(caption,x+side,ty+(tall?102:74),pw-side*2,tall?42:30,400,muted,wide?4:3)
    const ay=y+ph-105
    box(x+side,ay,pw-side*2,66,33,accent)
    label(address,x+side+26,ay+19,pw-side*2-52,26,600,'#19191e')
    let px=wide?x+pw+22:x,py=wide?y:y+ph+22,ww=w-x-px,hh=h-py-y
    if(wide||tall){
      const split=Math.round(hh*.56)
      box(px,py,ww,detail?split:hh,44,accent,hero)
      if(detail)box(px,py+split+20,ww,hh-split-20,44,ink,detail)
    }else{
      box(px,py,detail?ww*.54:ww,hh,44,accent,hero)
      if(detail)box(px+ww*.54+20,py,ww*.46-20,hh,44,ink,detail)
    }
    if(!hero)label('✳',px+ww*.21,py+hh*.22,ww*.75,Math.min(ww,hh)*.62,700,ink)
  }
  draw();form.oninput=draw;form.onsubmit=e=>e.preventDefault()
  png.disabled=native.disabled=copy.disabled=false
  const blob=()=>new Promise(resolve=>canvas.toBlob(resolve,'image/png'))
  png.onclick=async()=>downloadFile(await blob(),'portfolio-card.png')
  copy.onclick=async()=>{
    try{await navigator.clipboard.write([new ClipboardItem({'image/png':blob()})]);notice.textContent='Image copied.'}
    catch{notice.textContent='Image copying is unavailable here. Download the PNG instead.'}
  }
  native.onclick=async()=>{
    try{const file=new File([await blob()],'portfolio-card.png',{type:'image/png'});await navigator.share({files:[file]})}
    catch(e){if(e.name!=='AbortError')notice.textContent='File sharing is unavailable here. Download the PNG instead.'}
  }
}

// Convert a copy. Classic's local draft and layout remain untouched.
function fromClassic(draft) {
  const p = draft.profile
  if (!p || typeof p.name !== 'string' || !Array.isArray(draft.projects) ||
      !Array.isArray(p.skills)) throw Error('Invalid Classic portfolio')
  const blocks = [{
    type:'profile', size:'wide', title:p.name, image:'',
    bio:[p.role,p.bio].filter(Boolean).join('\n'),
    status:draft.showAvailable ? 'Open for work' : ''
  }]
  if (p.location) blocks.push({type:'map',title:p.location,image:'map.svg'})
  if (p.email) blocks.push({type:'mail',title:'Get in touch',email:p.email})
  for (const project of draft.projects) {
    const url = /^https?:\/\//i.test(project.url) ? project.url : ''
    const bio = [project.description, project.metric, project.tags?.join(' · ')].filter(Boolean).join('\n')
    blocks.push({type:'text',size:'wide',title:project.title,bio,url})
  }
  if (p.skills.length) blocks.push({type:'tools',size:'wide',title:'Toolkit',tools:p.skills.join(', ')})
  if (p.github) blocks.push({type:'link',brand:'github',title:'GitHub',url:'https://github.com/'+encodeURIComponent(p.github)})
  return {theme:state.theme,font:state.font,radius:state.radius,gap:state.gap,blocks}
}
