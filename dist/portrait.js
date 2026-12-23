// Rasterize the portrait once per size, then reuse a glyph atlas for the reveal.
(() => {
  const img = document.querySelector('#portrait')
  const canvas = document.querySelector('#letters')
  const ctx = canvas.getContext('2d')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const plate = document.createElement('canvas')
  const layer = plate.getContext('2d')
  const mark = document.createElement('canvas')
  const edge = mark.getContext('2d')
  let width, target = 0, value = 0, raf
  let x = .5, y = .5, radius = 0, hover = false
  function prepare() {
    if (!img.naturalWidth) return
    const dim = Math.min(1700,Math.round(img.clientWidth * Math.max(1.6,devicePixelRatio)))
    if (!dim || width === dim) return
    width = canvas.height = canvas.width = mark.height = mark.width = plate.height = plate.width = dim
    const n = Math.min(165, Math.max(90, Math.floor(img.clientWidth / 4.4)))
    const step = width/n
    const tmp = document.createElement('canvas')
    tmp.width = tmp.height = n
    const buf = tmp.getContext('2d')
    buf.drawImage(img,0,0,n,n)
    const raw = buf.getImageData(0,0,n,n).data
    const density = ' .:;~-+=+*ox@%#MW'
    let seed = 32
    const random = () => (seed = seed * 16807 % 2147483647) / 2147483647
    layer.fillStyle = '#0d0d0e'
    layer.fillRect(0,0,width,width)
    for (const c of [layer,edge]) {
      c.font = '600 '+(step*1.23)+'px monospace'
      c.textBaseline = 'middle'
      c.textAlign = 'center'
    }
    for(let b=0;b<n;b++) for(let a=0;a<n;a++) {
      const k=(b*n+a)*4
      const red = raw[k] > raw[k+1]*1.6 && raw[k]>35
      const bright = red ? .82 : Math.min(1,Math.pow(raw[k]/255,.76))
      const glyph = density[Math.floor(Math.min(.999,bright*(.8+random()*.4))*density.length)]
      const X=(a+.5)*step, Y=(b+.5)*step
      layer.fillStyle = red ? '#ff5626' : 'rgb('+[1,1,1].map(()=>Math.round(110+145*bright)).join(',')+')'
      if (bright > .07) layer.fillText(glyph,X,Y)
      // Irregular print edges, kept away from facial features.
      const u=a/n,v=b/n
      const d=Math.hypot(u-.485,v-.456)
      const scatter = Math.max(0,1-Math.abs(d-.385)*11)
      const side = (u>.725 || (u<.24 && v>.18)) && v<.73
      if (side && random()<scatter*.8 && (d>=.385 || red)) {
        if (red) {
          edge.fillStyle='#0d0d0e'
          edge.fillRect(X-step*.5,Y-step*.5,step*1.01,step*1.01)
        }
        edge.fillStyle = 'rgba(255,83,32,'+(.26+.73*random())+')'
        if (random()>.46) edge.fillText('01/<>:+*{}'[Math.floor(random()*10)],X,Y)
        else edge.fillRect(X-step*.21,Y-step*.21,step*.42,step*.42)
      }
    }
    paint()
  }
  function paint() {
    if(!width)return
    ctx.clearRect(0,0,width,width)
    ctx.drawImage(mark,0,0)
    if(value>0)ctx.drawImage(plate,0,0,width*value,width,0,0,width*value,width)
    if(radius>.001){
      ctx.save()
      ctx.beginPath()
      ctx.arc(x*width,y*width,radius*width,0,Math.PI*2)
      ctx.clip()
      ctx.drawImage(value===1?img:plate,0,0,width,width)
      ctx.restore()
    }
  }
  function animate() {
    raf = null
    const focus = hover && !reduced.matches ? .135 : 0
    radius += (focus-radius)*.25
    value = reduced.matches ? target : value + Math.sign(target-value)*Math.min(.045,Math.abs(target-value))
    if(Math.abs(focus-radius)<.001)radius=focus
    paint()
    if(value!==target||radius!==focus)request()
  }
  function request(){ if (!raf) raf=requestAnimationFrame(animate) }
  for(const control of document.querySelectorAll('[data-style]')){
    control.onclick=()=>{
      const mode=control.dataset.style
      target=Number(mode==='ASCII')
      document.querySelector('#art').dataset.mode=mode
      document.querySelectorAll('[data-style]').forEach(btn=>btn.setAttribute('aria-pressed',btn===control))
      hover=false
      request()
    }
  }
  img.addEventListener('pointermove',e=>{
    if (e.pointerType!=='mouse'||reduced.matches)return
    const box=img.getBoundingClientRect()
    x=(e.clientX-box.left)/box.width
    y=(e.clientY-box.top)/box.height
    hover=true
    request()
  })
  img.addEventListener('pointerleave',()=>{hover=false;request()})
  img.addEventListener('load',prepare)
  new ResizeObserver(prepare).observe(img)
  prepare()
})()
