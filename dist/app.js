let data = [], originalItems = []
const $ = selector => document.querySelector(selector)
const featured = [0, 9, 8, 1, 2, 4]
const projectOrder = () => [...featured,...data.map((_,i)=>i).filter(i=>!featured.includes(i))]
const clockFormat = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Jakarta', hour: '2-digit', minute: '2-digit', second: '2-digit'
})
const clockTick = () => $('#clock').textContent = clockFormat.format(Date.now()) + ' WIB'
clockTick()
setInterval(clockTick, 1000)

function toggleMenu(open) {
  $('#nav').classList.toggle('open', open)
  $('#menuButton').setAttribute('aria-expanded', open)
  $('#menuButton use').setAttribute('href',open ? '#close' : '#menu')
}
$('#menuButton').onclick = () => toggleMenu(!$('#nav').classList.contains('open'))
$('#nav').onclick = () => toggleMenu(false)
document.addEventListener('click', e => {
  if (!e.target.closest('header')) toggleMenu(false)
  const link = e.target.closest('[data-project]')
  if (link && data.length) project(Number(link.dataset.project))
})
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') toggleMenu(false)
})
$('#copyButton').onclick = async () => {
  try {
    await navigator.clipboard.writeText($('.email a').textContent)
    $('#copied').textContent = tr('Email copied')
  } catch {
    getSelection().selectAllChildren($('.email a'))
    $('#copied').textContent = tr('Address selected. Use your device’s copy command.')
  }
  setTimeout(() => $('#copied').textContent = '', 3500)
}

const detail = $('#detail')
$('#closeCase').onclick = () => detail.close()
detail.onclick = e => {
  if (e.target !== detail) return
  const rect = detail.getBoundingClientRect()
  if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) detail.close()
}
function node(tag, cls, text) {
  const n = document.createElement(tag)
  if (cls) n.className = cls
  if (text != null) n.textContent = tr(text)
  return n
}
function asset(path, alt, cls = '') {
  const img = node('img', cls)
  img.src = path
  img.alt = tr(alt)
  img.loading = 'lazy'
  return img
}
// Use the product dashboard, a cover or an original category icon in the index.
function projectThumb(item,i){
  const tile=node('span','indexArt')
  tile.setAttribute('aria-hidden','true')
  const src=['abux','kpi'].includes(item.layout)?item.screens[0][0]:item.screens?.find(([url,label])=>/dashboard|dasbor/i.test(label))?.[0]||item.cover
  if(src)tile.append(asset(src,''))
  else{
    const icons={
      3:'M3 21h18M5 21V4h14v17M9 8h1m4 0h1M9 12h1m4 0h1M10 21v-5h4v5',
      4:'M3 20h18M6 16v-3m6 3V9m6 7V5M3 9l5-4 4 1 6-4',
      5:'M3 4h18v4H3zM5 8v12h14V8M10 12h4',
      6:'M2 20V8l10-5 10 5v12H2M6 20V10h12v10M6 14h12M6 17h12',
      7:'M2 5h20v14H2zM2 6l10 8L22 6'
    }
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
    svg.setAttribute('viewBox','0 0 24 24')
    const path=document.createElementNS(svg.namespaceURI,'path')
    path.setAttribute('d',icons[i]||icons[6])
    svg.append(path)
    tile.append(svg)
  }
  return tile
}
function list(filterName = 'All') {
  $('#rows').replaceChildren()
  for (const b of $('#filters').children) b.setAttribute('aria-pressed', b.textContent === tr(filterName))
  projectOrder().forEach(i => {
    const item = data[i]
    if (filterName !== 'All' && item.category !== filterName) return
    const b = node('button')
    b.dataset.project = i
    b.append(projectThumb(item,i),node('span','meta',item.category), node('b','',item.title), node('small','',item.organization), node('em','', '+'))
    $('#rows').append(b)
  })
}
function buildIndex() {
  const expanded = $('#indexToggle').getAttribute('aria-expanded')==='true'
  const current = $('#filters [aria-pressed=true]')?.dataset.filter
  $('#covers').replaceChildren()
  $('#filters').replaceChildren()
  $(".links sup").textContent = data.length
  for (const i of featured) {
    const item = data[i]
    const b = node('button','project')
    b.dataset.project = i
    if (item.screens && !['ac','csmhr'].includes(item.layout)) {
      b.classList.add('leadProject')
      if(item.layout==='dma')b.classList.add('dmaProject')
      const copy = node('span','featureText')
      const desktop = item.layout==='abux'
      copy.append(node('span','meta',desktop ? 'Desktop application' : item.layout==='kpi' ? item.organization : item.layout==='dma' ? 'Maintenance  /  Mobile + Web' : 'HRIS  /  Web + Android + iOS'),node('b','',item.title),
        node('span','hook',item.hook),node('span','viewCase','View case study'))
      if(desktop || item.layout==='kpi'){
        b.classList.add(desktop ? 'abuxProject' : 'kpiProject')
        const image=node('span','screenCover')
        image.append(asset(item.screens[0][0],''))
        b.append(copy,image)
        $('#covers').append(b)
        continue
      }
      const devices = node('span','devices')
      if(item.title==='AKARIS')devices.classList.add('paired')
      const shots = item.layout==='dma' ? [item.screens[4],item.screens[0]] : [item.screens[item.webStart],item.screens[0]]
      devices.append(...shots.map(([url,title])=>asset(url,title)))
      b.append(copy,devices)
      $('#covers').append(b)
      continue
    }
    const visual = node('span', 'visual')
    if(item.layout==='ac'){
      visual.classList.add('devices','acCover')
      visual.append(...item.screens.slice(0,2).map(([src])=>asset(src,'')))
    }else if(item.layout==='csmhr'){
      visual.classList.add('csmCover')
      const windowFrame=node('span','csmWindow')
      windowFrame.append(asset(item.screens[0][0],''))
      visual.append(windowFrame,asset(item.screens[2][0],'','csmReport'))
    }else visual.append(asset(item.cover,''))
    visual.append(node('span','zoom','+'))
    b.append(visual, node('span','meta',item.layout==='ac'?item.organization:item.category), node('b','',item.title), node('span','hook', item.hook))
    $('#covers').append(b)
  }
  for (const name of new Set(['All',...data.map(item => item.category)])) {
    const b = node('button','',name)
    b.dataset.filter=name
    b.onclick = () => list(name)
    $('#filters').append(b)
  }
  list()
  function showAll(open) {
    $('#workTitle').firstChild.textContent = tr(open ? 'Project index' : 'Selected work')
    $('#indexToggle span').textContent = open ? tr('Selected work') : tr('All projects')+' ('+data.length+')'
    $('#indexToggle use').setAttribute('href',open ? '#grid' : '#list')
    $('#indexToggle').setAttribute('aria-expanded',open)
    $('#archive').hidden = !open
    $('#covers').hidden = open
    if (open) list()
  }
  showAll(expanded)
  if(expanded&&current){
    const source=originalItems.find(item=>item.category===current||idText[item.category]===current)
    if(source)list(tr(source.category))
  }
  $('#indexToggle').onclick = () => showAll($('#archive').hidden)
}
function project(i) {
  const item = data[i]
  if (!item) return
  $('#category').textContent = item.category
  const content = $('#story')
  const heading = node('h2', '', item.title)
  heading.id = 'caseTitle'
  content.replaceChildren(heading, node('strong', '', item.organization))
  detail.classList.toggle('mobileCase',!!item.screens)
  if (item.cover && !item.screens) content.append(asset(item.cover, '', 'banner'))
  content.append(node('p', '', item.summary),node('p', 'skills', item.skills))
  if(item.github){
    const source=node('a','repoLink','View on GitHub')
    source.href=item.github
    source.target='_blank'
    source.rel='noopener noreferrer'
    content.append(source)
  }
  if(item.layout==='kpi')content.append(kpiDemo())
  if (item.infographic) content.append(infographic(item))
  if (item.screens) content.append(gallery(item))
  if(item.modules){
    const section=node('section','modules')
    const title=node('h3','',item.layout==='abux'?'Key features':'HRIS modules')
    const appendEntries=rows=>{
      for(const [label,description] of rows){
        const entry=node('details')
        entry.append(node('summary','',label),node('p','',description))
        section.append(entry)
      }
    }
    if(item.payroll){
      const payrollTitle=node('h3','',isID()?'Penggajian dan tunjangan':'Payroll and benefits')
      section.append(payrollTitle)
      appendEntries(item.payroll)
      const jump=node('button','featureJump',isID()?'Lihat fitur penggajian dan SDM ↓':'Explore payroll and HR features ↓')
      payrollTitle.tabIndex=-1
      jump.onclick=()=>{
        payrollTitle.focus({preventScroll:true})
        detail.scrollTop+=payrollTitle.getBoundingClientRect().top-detail.querySelector('.modalHead').getBoundingClientRect().bottom-20
      }
      content.querySelector('.skills').after(jump)
    }
    section.append(title)
    appendEntries(item.modules)
    if(item.title==='AKARIS'){
      section.querySelector('details').open=true
      const note=node('aside','engineering')
      note.append(node('strong','',isID()?'Keandalan aplikasi':'App reliability'),
        node('p','',isID()?'Laravel memproses presensi masuk dan pulang melalui antrean. Aplikasi menghemat kuota saat memuat peta dan menggunakan Firebase Crashlytics untuk melacak gangguan.':'Laravel queues clock-in and clock-out records. The app limits map data usage and uses Firebase Crashlytics to track crashes.'))
      section.append(note)
    }
    content.append(section)
  }
  if (item.screenshot) content.append(asset(item.screenshot, item.title + ' screenshot'))
  if (demos[i]) content.append(simulation(demos[i]))
  const order = projectOrder()
  const next = order[(order.indexOf(i)+1)%order.length]
  const b = node('button', 'nextProject')
  b.dataset.project = next
  b.append(node('span','','Next project'), node('strong','',data[next].title))
  content.append(b)
  if (!detail.open) detail.showModal()
  detail.scrollTop = 0
  $('#closeCase').focus({preventScroll:true})
}

// Local scenarios use fictional values. Nothing is sent to an employer or server.
const demos = {
  2: {
    title: 'Complete a 360° review cycle',
    labels: ['Manager reviews','Peer reviews','Direct reports','Review status'],
    states: [
      ['1 of 1','2 of 3','2 of 2','Waiting for feedback'],
      ['1 of 1','3 of 3','2 of 2','Ready to compile'],
      ['1 of 1','3 of 3','2 of 2','Report ready']
    ],
    actions: ['Submit last peer review','Compile report'],
    note: 'Feedback from all three groups is now in one report.'
  },
  1: {
    title: 'Handle an AC repair request',
    labels: ['AC unit','Work order','Technician','Status'],
    states: [
      ['AC-02','Pending','Unassigned','Reported'],
      ['AC-02','WO-104','Team A','Assigned'],
      ['AC-02','WO-104','Team A','In progress'],
      ['AC-02','WO-104','Team A','Awaiting review'],
      ['AC-02','WO-104','Team A','Verified']
    ],
    actions: ['Assign Team A','Scan the QR code','Submit repair photos','Verify repair'],
    note: 'The room coordinator confirmed that the AC is cooling again. The repair is now in the unit’s service history.'
  },

}
function simulation(demo) {
  let step = 0
  const section = node('div','demo')
  const output = node('div')
  output.setAttribute('aria-live','polite')
  const actions = node('div','controls')
  const next = node('button','pill solid')
  const reset = node('button','reset','Reset demo')
  actions.append(next, reset)
  section.append(node('div','demoTag','Interactive demo · Sample data'),node('h3','',demo.title), output, actions)
  function update() {
    const dl = node('dl')
    demo.labels.forEach((label,k) => dl.append(node('dt','',label), node('dd','',demo.states[step][k])))
    output.replaceChildren(dl)
    const end = step === demo.actions.length
    if (end) output.append(node('p','',demo.note))
    next.textContent = tr(end ? 'Run again' : demo.actions[step])
    reset.hidden = step === 0 || end
  }
  next.onclick = () => { step = (step + 1) % demo.states.length; update() }
  reset.onclick = () => { step = 0; update(); next.focus() }
  update()
  return section
}
fetch('projects.json').then(r => r.json()).then(items => {
  originalItems = items
  data = translateProjects(items)
  buildIndex()
}).catch(() => {
  $('#workTitle').textContent = tr('Projects')
  $('#covers').textContent = isID()?'Proyek belum bisa ditampilkan. Coba muat ulang halaman ini.':'We couldn’t load the projects. Please refresh the page.'
  $('#indexToggle').hidden = true
})

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries=>{
    for(const entry of entries) if(entry.isIntersecting) {
      entry.target.classList.remove('waiting')
      observer.unobserve(entry.target)
    }
  },{rootMargin:'0px 0px -4% 0px'})
  function reveal(element){
    element.classList.add('waiting')
    observer.observe(element)
  }
  document.querySelectorAll('.jobs article,.bio').forEach(reveal)
  new MutationObserver(mutations=>mutations.forEach(m=>m.addedNodes.forEach(reveal))).observe($('#covers'),{childList:true})
}

// The app tour uses the owner's screenshots in their original proportions.
const lightbox = $('#lightbox')
let activeImage = 0
let changeImage
function infographic(item){
  const open=node('button','benefits')
  const alt='AC maintenance benefits: scan a QR code to access unit records and request repairs, follow progress in real time, review repair statistics and plan preventive service.'
  open.setAttribute('aria-label',tr('Enlarge AC maintenance benefits infographic'))
  open.append(asset(item.infographic,alt),node('span','zoom','+'))
  open.onclick=()=>{
    const image=asset(item.infographic,alt)
    image.loading='eager'
    const zoom=node('button','posterZoom')
    zoom.setAttribute('aria-label',tr('Zoom infographic'))
    zoom.setAttribute('aria-pressed','false')
    zoom.append(image)
    zoom.onclick=e=>{
      const bounds=image.getBoundingClientRect()
      const x=e.detail?(e.clientX-bounds.left)/bounds.width:.5
      const y=e.detail?(e.clientY-bounds.top)/bounds.height:.5
      const expanded=zoom.classList.toggle('expanded')
      zoom.setAttribute('aria-pressed',expanded)
      if(expanded){
        zoom.scrollLeft=x*image.offsetWidth-zoom.clientWidth/2
        zoom.scrollTop=y*image.offsetHeight-zoom.clientHeight/2
      }
    }
    lightbox.classList.add('posterView')
    lightbox.setAttribute('aria-label',tr('AC maintenance benefits'))
    $('#zoomLabel').textContent=tr('AC Maintenance Request · Benefits')
    $('#largeImage').replaceChildren(zoom)
    lightbox.showModal()
  }
  return open
}
function reviewPanel(groups){
  const panel=node('section','reviewPanel')
  panel.append(node('small','','CSMHR  /  ANONYMIZED EXCERPT'),node('h3','','360° competency review'))
  const filters=node('div','reviewFilters'),body=node('div','reviewBody')
  body.setAttribute('aria-live','polite')
  panel.append(filters,node('p','','Blue bars show assessed levels. The vertical line marks the target. Gap = result − target.'),body)
  function show(index){
    ;[...filters.children].forEach((btn,i)=>btn.setAttribute('aria-pressed',i===index))
    body.replaceChildren()
    groups.forEach(({title,rows},i)=>{
      if(index && index!==i+1)return
      body.append(node('h4','',title))
      for(const [name,target,result] of rows){
        const row=node('div','reviewRow'),bar=node('span','levelBar')
        bar.style.setProperty('--actual',100*result/3+'%')
        bar.style.setProperty('--target',100*target/3+'%')
        const diff=result-target
        row.append(node('strong','',name),bar,node('span','','Target '+target),node('span','','Result '+result),node('b',diff>0?'above':'below','Gap '+(diff>0?'+':'')+diff))
        body.append(row)
      }
    })
  }
  ;['All','Core','Technical'].forEach((label,i)=>{
    const btn=node('button','',label)
    btn.onclick=()=>show(i)
    filters.append(btn)
  })
  show(0)
  return panel
}
function gallery(item) {
  const tour = node('section','tour')
  tour.setAttribute('aria-label',isID()?'Tur aplikasi '+item.title:item.title+' app tour')
  const releases = node('div','releases')
  const split = item.webStart
  const screens=item.screens
  const pad=value=>String(value).padStart(2,'0')
  const position=node('output','position')
  const controls=node('div','galleryControls')
  const prev=node('button','','←'),next=node('button','','→')
  prev.setAttribute('aria-label',tr('Previous screen'))
  next.setAttribute('aria-label',tr('Next screen'))
  controls.append(position,prev,next)
  const toolbar=node('div','galleryBar')
  toolbar.append(releases,controls)
  function cycle(step){
    const web=activeImage>=split,start=web?split:0,length=web?screens.length-split:split
    select(start+(activeImage-start+step+length)%length)
  }
  prev.onclick=()=>cycle(-1)
  next.onclick=()=>cycle(1)
  const strip=node('div','filmstrip')
  strip.setAttribute('aria-label',tr('All screenshots'))
  strip.setAttribute('role','group')
  const thumbs=[]
  const last=[0,split]
  if(split){
    if(item.layout==='ac')tour.classList.add('acTour')
    if(item.layout==='dma')tour.classList.add('dmaTour')
    releases.className='platforms'
    releases.setAttribute('role','group')
    releases.setAttribute('aria-label',tr('Platform'))
    for(const [label,start] of [['Mobile app',0],['Admin web',split]]) {
      const tab=node('button','',label)
      tab.append(node('small','',start?screens.length-split:split))
      tab.onclick=()=>select(last[Number(!!start)])
      releases.append(tab)
    }
  }
  if(split===0){
    releases.className='webLabel'
    releases.textContent=tr(item.layout==='abux'?'Desktop application':'Web application')
  }
  const stores = node('div','releases')
  if(item.play || item.apple)for (const [label,url] of [['Google Play',item.play],['App Store',item.apple]]) {
    const store = node(url?'a':'span','',url ? label+' ↗' : 'Available on the '+label)
    if (url) {
      store.href = url
      store.rel = 'noopener noreferrer'
      store.target = '_blank'
    }
    stores.append(store)
  }
  const view = node('div','appShowcase')
  const preview = node('button','appScreen')
  const menu = node('div','appMenu')
  const caption = node('p','')
  caption.setAttribute('aria-live','polite')
  function select(k) {
    activeImage = (k + screens.length) % screens.length
    const [url,title,desc] = screens[activeImage]
    const photo = asset(url, title)
    const web=activeImage>=split
    last[Number(web)]=activeImage
    position.value=pad(activeImage+1-(web?split:0))+' / '+pad(web?screens.length-split:split)
    const framed=web||item.layout==='ac'?false:item.layout==='dma'?activeImage===1:activeImage<2
    preview.classList.toggle('framed',framed)
    view.classList.toggle('webPreview',web)
    stores.hidden=web || !stores.children.length
    if(split) {
      for(const [i,tab] of [...releases.children].entries())tab.setAttribute('aria-pressed',Boolean(i)===web)
      for(const [i,btn] of [...menu.children].entries())btn.hidden=(i>=split)!==web
    }
    photo.loading = 'eager'
    preview.replaceChildren(photo,node('span','zoom','+'))
    preview.setAttribute('aria-label',(isID()?'Perbesar ':'Enlarge ')+title)
    for(const [index,btn] of [...menu.children].entries())btn.setAttribute('aria-pressed', index===activeImage)
    caption.textContent = desc
    if(lightbox.open) {
      thumbs.forEach((t,i)=>t.setAttribute('aria-pressed',i===activeImage))
      const current=thumbs[activeImage]
      strip.scrollLeft=current.offsetLeft+(current.offsetWidth-strip.clientWidth)/2
      const enlarged = asset(url,title)
      if(framed)enlarged.classList.add('framed')
      enlarged.loading = 'eager'
      $('#largeImage').replaceChildren(item.review && activeImage===2 ? reviewPanel(item.review) : enlarged)
      $('#zoomCount').textContent = (activeImage+1)+' / '+screens.length
      $('#zoomLabel').textContent = split ? (web?tr('Admin web')+' · ':'Mobile · ')+title : title
    }
  }
  screens.forEach(([,title],i) => {
    const b = node('button','')
    const thumb=asset(screens[i][0],'','mini')
    const info=node('span','screenTitle',title)
    b.append(thumb,info)
    const small=node('button',i>=split?'wide':'')
    small.setAttribute('aria-label',(item.layout==='abux'?'Desktop':i>=split?'Web':'Mobile')+' · '+title)
    small.append(asset(screens[i][0],''))
    small.onclick=()=>select(i)
    strip.append(small)
    thumbs.push(small)
    b.onclick = () => select(i)
    menu.append(b)
  })
  preview.onclick = () => {
    changeImage = select
    lightbox.setAttribute('aria-label',isID()?'Tangkapan layar '+item.title:item.title+' screenshots')
    lightbox.append(strip)
    lightbox.showModal()
    select(activeImage)
  }
  select(0)
  const side = node('div','appSteps')
  side.append(menu)
  view.append(preview,side)
  tour.append(toolbar,view,caption,stores)
  tour.onkeydown=e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault()
      cycle(e.key==='ArrowLeft'?-1:1)
    }
  }
  let touch
  preview.onpointerdown=e=>{if(e.pointerType==='touch')touch=e.clientX}
  preview.onpointercancel=()=>{touch=null}
  preview.onpointerup=e=>{
    if(touch!=null&&Math.abs(touch-e.clientX)>40){
      cycle(touch>e.clientX?1:-1)
      preview.addEventListener('click',ev=>{ev.stopImmediatePropagation();ev.preventDefault()},{capture:true,once:true,signal:AbortSignal.timeout(400)})
    }
    touch=null
  }
  return tour
}
$('#backZoom').onclick = () => changeImage(activeImage-1)
$('#forwardZoom').onclick = () => changeImage(activeImage+1)
$('#closeZoom').onclick = () => lightbox.close()
lightbox.onkeydown = e => {
  if(!changeImage)return
  if(e.key==='ArrowLeft'||e.key==='ArrowRight') {
    e.preventDefault()
    changeImage(activeImage + (e.key==='ArrowLeft'?-1:1))
  }
}
lightbox.onclick = e => {
  if(e.target===lightbox||e.target===$('#largeImage')) lightbox.close()
}
lightbox.onclose = () => { lightbox.classList.remove("posterView"); lightbox.querySelector('.filmstrip')?.remove(); $('#largeImage').replaceChildren(); changeImage = null }

const themeButton = $('#themeButton')
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme
  const next = theme === 'orange' ? 'Dark' : 'Orange'
  themeButton.textContent = tr(next)
  themeButton.setAttribute('aria-label', isID()?'Ganti latar ke '+tr(next):'Switch to ' + next + ' background')
  $('meta[name="theme-color"]').content = theme === 'orange' ? '#dc4718' : '#0d0d0e'
}
applyTheme(document.documentElement.dataset.theme || 'dark')
themeButton.onclick = () => {
  const theme = document.documentElement.dataset.theme === 'orange' ? 'dark' : 'orange'
  applyTheme(theme)
  try { localStorage.setItem('portfolio-theme', theme) } catch {}
}

function selectLanguage(lang) {
  setLanguage(lang)
  applyTheme(document.documentElement.dataset.theme)
  toggleMenu(false)
  if(originalItems.length){
    data=translateProjects(originalItems)
    buildIndex()
  }
  window.dispatchEvent(new Event('languagechange'))
}
for(const button of document.querySelectorAll('[data-lang]')){
  button.onclick=()=>{
    if(document.documentElement.lang===button.dataset.lang)return
    selectLanguage(button.dataset.lang)
    try{localStorage.setItem('portfolio-language',button.dataset.lang)}catch{}
  }
}
let initialLanguage='en'
try{if(localStorage.getItem('portfolio-language')==='id')initialLanguage='id'}catch{}
selectLanguage(initialLanguage)

// A local, fictional employee record illustrates the HRIS integration.
function kpiDemo(){
  const t=(en,id)=>isID()?id:en
  const box=node('section','kpiDemo')
  const rows=[
    ['KPI',t('Orders delivered on time','Pesanan tepat waktu'),100,60,94],
    ['PI',t('Dispatch checks completed','Pemeriksaan pengiriman'),40,40,36]
  ]
  const sample=rows.map(r=>r[4])
  const score=r=>Math.min(1,r[4]/r[2])*r[3]
  const fmt=v=>v.toLocaleString(isID()?'id-ID':'en-US',{maximumFractionDigits:1})
  let stage=0, previous, note=''
  const field=t('Actual','Realisasi'), goal=t('Target','Target'), weight=t('Weight','Bobot'), points=t('Points','Poin')
  function render(focus=false){
    const edit=stage===0||stage===2, approved=stage===3
    const heading=node('h3','',[t('Enter monthly results','Isi capaian bulanan'),t('Review monthly results','Tinjau capaian tim'),t('Revise results','Revisi capaian'),t('Approved report','Laporan disetujui')][stage])
    heading.tabIndex=-1
    const top=node('div','kpiTop')
    top.append(heading,node('span','',t('Demo data','Data contoh')))
    const who=node('div','kpiWho',t('Dec 2026 · Alya Putri · Logistics · Supervisor: Raka Hadi','Des 2026 · Alya Putri · Logistik · Atasan: Raka Hadi'))
    const form=node('form')
    box.replaceChildren(top,who,form)
    if(note)form.append(node('div','kpiNote',t('Supervisor feedback — ','Catatan atasan — ')+note))
    const grid=node('div','kpiGrid')
    for(const label of [t('Indicator','Indikator'),goal,weight,field,points])grid.append(node('small','',label))
    const outputs=[]
    const total=node('output')
    total.setAttribute('aria-live','polite')
    const inputs=[]
    const update=()=>{
      const valid=inputs.every(el=>el.validity.valid)
      rows.forEach((r,i)=>outputs[i].textContent=inputs[i]&&!inputs[i].validity.valid?'—':fmt(score(r)))
      total.textContent=valid?fmt(rows.reduce((n,r)=>n+score(r),0))+' / 100':'—'
    }
    rows.forEach((r,i)=>{
      const name=node('div','',r[1])
      name.prepend(node('small','',r[0]))
      const actual=node(edit?'input':'span')
      if(edit){
        actual.type='number'
        actual.required=true
        actual.min=0
        actual.max=999999
        actual.value=r[4]
        actual.setAttribute('aria-label',field+' '+r[0]+' · '+r[1])
        actual.oninput=()=>{r[4]=actual.valueAsNumber;update()}
        inputs.push(actual)
      }else actual.textContent=r[4]
      outputs.push(node('b'))
      grid.append(name,node('span','',r[2]),node('span','',r[3]+'%'),actual,outputs[i])
    })
    const summary=node('div','kpiTotal',approved?t('Final score','Skor akhir'):t('Weighted score','Skor berbobot'))
    summary.append(total)
    form.append(grid,summary)
    update()
    const actions=node('div','kpiActions')
    const button=(title,action)=>{
      const b=node('button','',title)
      if(action){b.type='button';b.onclick=action}
      actions.append(b)
    }
    function go(n){stage=n;render(true)}
    if(edit){
      button(stage?t('Resubmit','Kirim ulang'):t('Submit for review','Kirim ke atasan'))
      form.onsubmit=e=>{
        e.preventDefault()
        if(stage===2&&rows.every((r,i)=>r[4]===previous[i])){
          inputs[0].setCustomValidity(t('Update at least one result before resubmitting.','Ubah setidaknya satu capaian sebelum mengirim ulang.'))
          inputs[0].reportValidity()
          return
        }
        go(1)
      }
      form.oninput=()=>{inputs[0].setCustomValidity('');update()}
    }else if(!approved){
      const comment=node('input','kpiComment')
      comment.placeholder=t('Feedback for the employee (optional)','Catatan untuk pegawai (opsional)')
      comment.maxLength=160
      comment.setAttribute('aria-label',comment.placeholder)
      form.append(comment)
      form.onsubmit=e=>e.preventDefault()
      button(t('Approve & view report','Setujui dan lihat laporan'),()=>go(3))
      button(t('Request revision','Minta revisi'),()=>{
        previous=rows.map(r=>r[4])
        note=comment.value.trim()||t('Check actual results against the dispatch log.','Cocokkan kembali realisasi dengan catatan pengiriman.')
        go(2)
      })
    }else{
      form.append(node('div','kpiNote',t('Approved by Raka Hadi · Included in the December 2026 report.','Disetujui Raka Hadi · Masuk dalam laporan Desember 2026.')))
      button(t('Download CSV','Unduh CSV'),()=>{
        const csv=[['Demo','2026-12','Alya Putri',t('Logistics','Logistik'),'Raka Hadi',t('Approved','Disetujui')],['KPI/PI',t('Indicator','Indikator'),goal,weight,field,points],...rows.map(r=>[...r,score(r).toFixed(1)]),['Total','','','','',rows.reduce((n,r)=>n+score(r),0).toFixed(1)]]
        const link=node('a')
        link.href=URL.createObjectURL(new Blob([csv.map(row=>row.join(',')).join('\r\n')],{type:'text/csv'}))
        link.download='KPI-PI-Demo-2026-12.csv'
        link.click()
        setTimeout(()=>URL.revokeObjectURL(link.href),1000)
      })
    }
    button(t('Reset demo','Ulangi demo'),()=>{rows.forEach((r,i)=>r[4]=sample[i]);note='';go(0)})
    form.append(actions)
    if(focus)heading.focus({preventScroll:true})
  }
  render()
  return box
}
