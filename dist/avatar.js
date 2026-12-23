// Fixed-proportion turntable. Only whole portraits are drawn.
(() => {
  const get = id => document.getElementById(id)
  const holder = get('model'), photo = get('avatarImage'), canvas = get('mesh')
  const front = document.querySelector('.front'), ghost = document.querySelector('.ghost')
  const stage = document.querySelector('.stage')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const clamp = (x,min,max) => Math.min(max, Math.max(x,min))
  const wrap = a => {
    const n = ((a+180)%360+360)%360-180
    return n===-180 && a>0 ? 180 : n
  }
  const views=['','smile','laugh'].map(face=>[
    face||'front','slight'+face,'mid'+face,'quarter'+face,'turn'+face,
    'angle'+face,'diagonal'+face,'edge'+face,'profile'+face,
    'away','sideback','receding','backangle','rearward','almostrear','nape','rear'
  ])
  const steps=2*(views[0].length-1)
  const spacing=()=>360/steps
  const index=i=>(i%steps+steps)%steps
  const camera=i=>views[expression][Math.min(index(i),steps-index(i))]
  const sources={
    slight:['media/views/slight.webp'],
    slightsmile:['media/views/slightsmile.webp'],
    slightlaugh:['media/views/slightlaugh.webp'],
    turn:['media/views/turn.webp'],
    turnsmile:['media/views/turnsmile.webp'],
    turnlaugh:['media/views/turnlaugh.webp'],
    diagonal:['media/views/diagonal.webp'],
    diagonalsmile:['media/views/diagonalsmile.webp'],
    diagonallaugh:['media/views/diagonallaugh.webp'],
    edge:['media/views/edge.webp'],
    edgesmile:['media/views/edgesmile.webp'],
    edgelaugh:['media/views/edgelaugh.webp'],
    away:['media/views/away.webp'],
    receding:['media/views/receding.webp'],
    rearward:['media/views/rearward.webp'],
    nape:['media/views/nape.webp'],
    front:[null],
    mid:['media/views/mid.webp'],
    midsmile:['media/views/midsmile.webp'],
    midlaugh:['media/views/midlaugh.webp'],
    angle:['media/views/angle.webp'],
    anglesmile:['media/views/anglesmile.webp'],
    anglelaugh:['media/views/anglelaugh.webp'],
    sideback:['media/views/sideback.webp'],
    almostrear:['media/views/almostrear.webp'],
    backangle: ['media/views/backangle.webp'],
    laugh: ['media/views/laugh.webp'],
    profile: ['media/views/profile.webp'],
    profilelaugh: ['media/views/profilelaugh.webp'],
    profilesmile: ['media/views/profilesmile.webp'],
    quarter: ['media/views/quarter.webp'],
    quarterlaugh: ['media/views/quarterlaugh.webp'],
    quartersmile: ['media/views/quartersmile.webp'],
    rear: ['media/views/rear.webp'],
    smile: ['media/views/smile.webp'],
  }
  // Measured head silhouette: horizontal center, crown and width on 1254px originals.
  // Exclude shoulders. Use one uniform scale per photo to preserve facial proportions.
  const bounds={
    slight:[617,8,604],
    slightsmile:[615.5,6,615],
    slightlaugh:[612.5,8,613],
    turn:[631.5,8,701],
    turnsmile:[624,11,702],
    turnlaugh:[627.5,9,719],
    diagonal:[616,9,718],
    diagonalsmile:[632,6,728],
    diagonallaugh:[623,7,734],
    edge:[623,9,748],
    edgesmile:[624,10,760],
    edgelaugh:[625,9,774],
    away:[631.5,8,683],
    receding:[634.5,4,663],
    rearward:[614,7,614],
    nape:[629,8,600],
    front:[618.5,16,593], smile:[619,13,598], laugh:[619.5,14,597],
    mid:[613.5,9,611], midsmile:[614,8,614], midlaugh:[615,8,618],
    quarter:[616.5,12,689], quartersmile:[616.5,12,691], quarterlaugh:[617,10,690],
    angle:[607,11,720], anglesmile:[616.5,5,725], anglelaugh:[619.5,6,733],
    profile:[620.5,21,725], profilesmile:[622,18,728], profilelaugh:[621.5,17,733],
    sideback:[632,8,692], backangle:[637.5,8,679], almostrear:[621.5,6,593], rear:[627,16,570]
  }
  // Keep the natural increase in silhouette width towards profile.
  const widths=[600,604,617,678,697,714,721,736,728,717,699,684,668,634,600,585,580]
  function framing(sector){
    const slot=index(sector), side=Math.min(slot,steps-slot)
    const [center,top,width]=bounds[camera(sector)]
    const scale=clamp(widths[side]/width,.982,1.018)
    return {scale,flip:slot>steps/2?-1:1,x:.5-center*scale/1254,y:(21-top*scale)/1254}
  }
  // Back-of-hair contours in source coordinates, sampled every 80 px.
  // A shared curve per pose keeps the neckline and ear clear across expressions.
  const contours={
    quarter:[520,395,338,312,309,319,343,382,422],
    turn:[520,398,343,318,315,324,348,385,420],
    angle:[490,378,328,303,299,310,336,377,408],
    diagonal:[500,387,337,312,308,318,344,382,407],
    edge:[480,378,332,311,306,312,335,373,401],
    profile:[515,393,342,315,308,312,334,370,398],
    away:[515,431,378,349,341,353,382,413,435],
    sideback:[510,425,374,346,337,350,378,408,435],
    receding:[515,432,383,350,344,372,400,426,450],
    backangle:[520,430,380,346,338,358,389,419,450],
    rearward:[510,413,368,335,329,352,382,413,447]
  }
  const silhouettes=new Map()
  function silhouette(name){
    const pose=name.replace(/(smile|laugh)$/,'')
    const points=contours[pose]
    if(!points)return null
    if(silhouettes.has(pose))return silhouettes.get(pose)
    // Smoothly join the hairline to the original transparent area at the nape.
    const outline=[[0,0],[1254,0],[1254,1254],[0,1254],[0,660],[points[8],640]]
    for(let i=7;i>=0;i--){
      const a=points[Math.max(i-1,0)],b=points[i],c=points[i+1],d=points[Math.min(i+2,8)]
      for(let j=15;j>=0;j--){
        const t=j/16
        const x=b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)))
        outline.push([x,80*(i+t)])
      }
    }
    const path=new Path2D()
    for(const [x,y] of outline)path.lineTo(x,y)
    path.closePath()
    const mask={path}
    silhouettes.set(pose,mask)
    return mask
  }
  const loaded = new Map(), progress = new Map()
  const ctx=canvas.getContext('2d')
  let yawSpeed=0,pitchSpeed=0
  let angle=0, tilt=0, target=0, lift=0, expression=0
  let inView=true, last=0, frame=0, drag=null, scrollFrame=0
  // Explicit rotation takes precedence over pointer hover until reset.
  let pinned=false
  const homeReset=document.createElement('button')
  homeReset.id='homeReset'
  homeReset.hidden=true
  front.append(homeReset)
  function pin(value){
    pinned=value
    homeReset.hidden=!value
    homeReset.textContent=isID()?'Kembali ke depan':'Reset view'
  }
  function reset(){
    go(angle-wrap(angle))
    pin(false)
  }
  homeReset.onclick=reset
  window.addEventListener('languagechange',()=>pin(pinned))
  let loadFailed=false
  function request(){
    if(!frame && !document.hidden && inView)frame=requestAnimationFrame(animate)
  }
  function fit(){
    ghost.style.setProperty('--stretch',String(front.clientWidth*.9/ghost.offsetWidth))
    request()
  }
  // Both eyes share a fixation direction. Only the exposed spherical caps move.
  let gazeX=0,gazeY=0,aimX=0,aimY=0,eyeVX=0,eyeVY=0
  function eyeRig(name,view){
    if(name!=='front'&&name!=='smile')return
    const smile=name==='smile'
    // Reference coordinates on the 1254px textures, at 10px intervals.
    const lids=smile?[
      [527,427,[-1,-4,-7,-8,-9,-8,-5,1,8],[0,4,8,10,11,10,10,10,9]],
      [713,425,[10,3,-3,-6,-8,-7,-6,-2,3],[11,10,10,9,9,7,5,3,3]]
    ]:[
      [528,431,[3,-3,-7,-10,-11,-10,-7,0,8],[4,9,12,14,14,14,13,12,10]],
      [714,428,[11,3,-3,-8,-10,-9,-6,-2,4],[12,11,12,13,13,13,10,7,4]]
    ]
    view.eyes=lids.map(([cx,cy,upper,lower])=>{
      const x=cx-40,y=cy-20,w=81,h=41
      const base=new Uint8Array(w*h*4),patch=base.slice(),cap=[]
      base.set(view.context.getImageData(x,y,w,h).data)
      patch.set(base)
      for(let i=5;i<=75;i++){
        const k=Math.floor(i/10),t=i/10-k
        const interp=a=>a[k]*(1-t)+a[k+1]*t
        const top=interp(upper),bottom=interp(lower)
        for(let b=Math.ceil(top);b<=bottom;b++){
          const a=i-40
          const edge=clamp(Math.min(b-top,bottom-b)/2,0,1)
          cap.push({a,b,z:Math.sqrt(44*44-a*a-b*b),edge,idx:4*((20+b)*w+i)})
        }
      }
      return {x,y,w,h,patch,update(gx,gy){
        const yaw=.285*gx,pitch=(smile?.095:.128)*gy
        const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch)
        const amount=Math.min(1,Math.hypot(yaw,pitch)*32)
        for(const {a,b,z,idx,edge} of cap){
          // Inverse rotation of the visible hemisphere into resting iris coordinates.
          const u=a*cy-z*sy,v=b*cp-(a*sy+z*cy)*sp
          const r=Math.hypot(u,v)
          const iris=clamp((19-r)/2,0,1)
          const sx=40+clamp(u,-20,20),sy0=20+clamp(v,smile?-6:-8,smile?8:12)
          const p=((sy0|0)*w+(sx|0))*4,fx=sx%1,fy=sy0%1
          const side=4*((20+clamp(b,-2,5))*w+(a<0?16:64))
          const exposed=clamp((23-Math.abs(a))/5,0,1)
          const shade=1-Math.max(0,-b-2)*.036
          for(let c=0;c<3;c++){
            const j=p+c,l=j+w*4
            const pigment=(base[j]*(1-fx)+base[j+4]*fx)*(1-fy)+(base[l]*(1-fx)+base[l+4]*fx)*fy
            const origin=base[idx+c]
            const white=origin+(base[side+c]*shade-origin)*exposed
            patch[idx+c]=clamp(Math.round(origin+edge*amount*(white+(pigment-white)*iris-origin)),0,255)
          }
        }
        view.context.putImageData(new ImageData(new Uint8ClampedArray(patch.buffer),w,h),x,y)
      }}
    })
  }

  async function prepare(name){
    const [url]=sources[name]
    const img=url ? new Image() : photo
    if(url)img.src=url
    await img.decode()
    const view={image:img}
    if(name==='front'||name==='smile'){
      const surface=document.createElement('canvas')
      surface.width=surface.height=1254
      view.context=surface.getContext('2d')
      view.context.drawImage(img,0,0,1254,1254)
      view.image=surface
      eyeRig(name,view)
    }
    loaded.set(name,view)
    // Keep only the active turntable and the hero in decoded memory.
    if(loaded.size>19){
      for(const key of loaded.keys())if(key!=='front'&&!views[expression].includes(key))loaded.delete(key)
    }
    request()
  }
  function ensure(name){
    if(loaded.has(name)||progress.has(name))return
    const job=prepare(name).catch(()=>{
      loadFailed=true
    }).finally(()=>progress.delete(name))
    progress.set(name,job)
  }
  function preload(){
    const center=nearestCamera(target)
    ensure(camera(center))
    for(let d=1;d<=steps/2;d++){
      ensure(camera(center+d))
      ensure(camera(center-d))
    }
  }
  function nearestCamera(deg){return Math.round(deg/spacing())}
  let previous={}
  function portrait(sector){
    const view=loaded.get(camera(sector))
    if(view.eyes&&(view.gx!==gazeX||view.gy!==gazeY)){
      for(const eye of view.eyes)eye.update(gazeX,gazeY)
      view.gx=gazeX
      view.gy=gazeY
    }
    const size=Math.min(1254,Math.round(holder.offsetWidth*Math.max(devicePixelRatio,1.5)))
    if(!size)return
    if(previous.view===view&&previous.sector===sector&&previous.tilt===tilt&&previous.size===size&&previous.x===view.gx&&previous.y===view.gy)return
    previous={view,sector,tilt,size,x:view.gx,y:view.gy}
    if(canvas.width!==size||canvas.height!==size)canvas.width=canvas.height=size
    const {scale,flip,x,y}=framing(sector)
    ctx.resetTransform()
    ctx.clearRect(0,0,size,size)
    ctx.setTransform(flip,0,0,1,flip<0?size:0,0)
    ctx.save()
    ctx.translate(x*size,(y+.002*tilt)*size)
    ctx.scale(size*scale/1254,size*scale/1254)
    const mask=silhouette(camera(sector))
    if(mask)ctx.clip(mask.path)
    ctx.drawImage(view.image,0,0,1254,1254)
    ctx.restore()
  }
  function render() {
    const sector=nearestCamera(angle), name=camera(sector)
    if(!loaded.has(name)){
      if(!loadFailed)ensure(name)
      return
    }
    const neighbor=camera(sector+(angle>sector*spacing()?1:-1))
    if(!loaded.has(neighbor)&&!loadFailed)ensure(neighbor)
    portrait(sector)
    holder.classList.add('ready')
  }
  function animate(time){
    frame=0
    if(document.hidden||!inView)return
    const dt=last?clamp(time-last,1,64)*.001:.016
    last=time
    // Analytic critically damped spring. Retain velocity when the target changes.
    const omega=drag?45:pinned?16:10
    const follow=(x,destination,speed,limit,rate=omega)=>{
      const decay=Math.exp(-rate*dt)
      const offset=clamp(x-destination,-limit,limit)
      const term=(speed+rate*offset)*dt
      return [x+(offset+term)*decay-offset,(speed-rate*term)*decay]
    }
    if(reduced.matches){
      angle=target; tilt=lift; yawSpeed=pitchSpeed=0
    }else{
      ;[angle,yawSpeed]=follow(angle,target,yawSpeed,drag?16:20)
      ;[tilt,pitchSpeed]=follow(tilt,lift,pitchSpeed,6)
    }
    if(reduced.matches)aimX=aimY=gazeX=gazeY=eyeVX=eyeVY=0
    ;[gazeX,eyeVX]=follow(gazeX,aimX,eyeVX,2,32)
    ;[gazeY,eyeVY]=follow(gazeY,aimY,eyeVY,2,32)
    const tracking=Math.abs(aimX-gazeX)+Math.abs(aimY-gazeY)>.001||Math.abs(eyeVX)+Math.abs(eyeVY)>.025
    if(!tracking){gazeX=aimX;gazeY=aimY;eyeVX=eyeVY=0}
    const moving=tracking||Math.abs(target-angle)+Math.abs(tilt-lift)>.018||Math.abs(yawSpeed)+Math.abs(pitchSpeed)>.3
    if(!moving){angle=target;tilt=lift;yawSpeed=pitchSpeed=0}
    // A nominal half step must pick the same camera from either direction.
    if(!drag&&Math.abs(target-angle)<.05){angle=target;yawSpeed=0}
    render()
    if(moving)request()
    else last=0
  }
  function go(a,b=0) {
    aimX=aimY=0
    if(!pinned&&(Math.abs(wrap(a))>.001||Math.abs(b)>.001))pin(true)
    target=a; lift=b
    if(reduced.matches){angle=target;tilt=lift;yawSpeed=pitchSpeed=0}
    ensure(camera(nearestCamera(target)))
    request()
  }
  const step=sign=>go((Math.round(target/spacing())-sign)*spacing(),lift)
  holder.onkeydown=e=>{
    if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home'].includes(e.key))e.preventDefault()
    if(e.key==='ArrowLeft')step(-1)
    if(e.key==='ArrowRight')step(1)
    if(e.key==='ArrowUp')go(target,Math.max(-5,lift-2.5))
    if(e.key==='ArrowDown')go(target,Math.min(5,lift+2.5))
    if(e.key==='Home')reset()
  }
  const faces=[...get('faces').children]
  faces.forEach((btn,i)=>btn.onclick=()=>{
    expression=i
    faces.forEach((b,k)=>b.setAttribute('aria-pressed',k===i))
    loadFailed=false
    if(Math.abs(wrap(target))>95)reset()
    else go(target,lift)
  })
  function down(e){
    if(e.button!==0||!e.isPrimary||drag)return
    const box=holder.getBoundingClientRect()
    if(Math.abs(e.clientX-box.left-box.width*.5)>box.width*.32)return
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,a:angle,b:tilt,w:box.width,moved:false}
    holder.setPointerCapture(e.pointerId)
    loadFailed=false
    preload()
  }
  holder.onpointerdown=down
  function track(e){
    if(drag){
      if(e.pointerId!==drag.id)return
      const dx=e.clientX-drag.x,dy=e.clientY-drag.y
      if(!drag.moved&&Math.hypot(dx,dy)<5)return
      drag.moved=true
      if(!drag.axis)drag.axis=Math.abs(dy)>Math.abs(dx)*1.5?'vertical':'horizontal'
      const vertical=drag.axis==='vertical'
      go(vertical?drag.a:drag.a+dx*180/drag.w,vertical?clamp(drag.b+dy*22/drag.w,-5,5):drag.b)
      return
    }
    if(reduced.matches||!inView||document.querySelector('dialog[open]')||e.pointerType==='touch')return
    const box=holder.getBoundingClientRect()
    const dx=e.clientX-box.left-box.width*.5,dy=e.clientY-box.top-box.height*.35
    const x=dx/(innerWidth*.23),y=dy/(innerHeight*.26)
    const distance=Math.hypot(x,y)
    const reach=Math.tanh(distance)/Math.max(distance,.0001)
    aimX=x*reach;aimY=y*reach
    if(pinned){
      if(Math.abs(wrap(target))<20)request()
      return
    }
    target=0
    lift=0
    request()
  }
  function finish(e){
    if(!drag||e.pointerId!==drag.id)return
    if(e.type==='pointerup'&&drag.moved)track(e)
    const click=!drag.moved && e.type==='pointerup'
    drag=null
    if(!click){
      // Complete only the remaining damped travel to the actual release point.
      if(yawSpeed*(target-angle)<0)yawSpeed=0
      if(pitchSpeed*(lift-tilt)<0)pitchSpeed=0
      request()
    }
  }
  holder.onpointerup=holder.onpointercancel=holder.onlostpointercapture=finish
  window.addEventListener('pointermove',track,{passive:true})
  const rest=()=>{
    if(drag)return
    if(!pinned)go(0)
    else{aimX=aimY=0;request()}
  }
  document.documentElement.addEventListener('pointerleave',rest)
  window.addEventListener('blur',rest)
  reduced.addEventListener('change',rest)
  document.addEventListener('toggle',e=>{if(e.target.matches('dialog[open]'))rest()},true)
  document.addEventListener('visibilitychange',()=>{last=0;request()})
  function scroll(){
    scrollFrame=0
    const rect=stage.getBoundingClientRect()
    inView=rect.bottom>0
    if(!inView)return
    const p=reduced.matches?0:clamp(-rect.top/front.offsetHeight,0,1)
    front.style.setProperty('--amount',p.toFixed(4))

  }
  window.addEventListener('scroll',()=>{if(!scrollFrame)scrollFrame=requestAnimationFrame(scroll)},{passive:true})
  window.addEventListener('resize',fit)
  window.addEventListener('languagechange',fit)
  document.fonts.ready.then(fit)
  new ResizeObserver(request).observe(holder)
  ensure('front')
  // Decode the neighbouring views before the first drag.
  const idle=window.requestIdleCallback||((fn)=>setTimeout(fn,60))
  idle(()=>{ensure(camera(1));ensure(camera(2));ensure('smile');ensure('laugh')},{timeout:1400})
  fit()
  scroll()
})()
