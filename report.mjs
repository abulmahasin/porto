// Only the eight anonymous competency rows supplied for the portfolio.
import fs from 'node:fs'
const p=JSON.parse(fs.readFileSync('dist/projects.json')).find(p=>p.layout==='csmhr')
const ink='#122846', muted='#516682', blue='#2563df'
let svg='<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="714" viewBox="0 0 1200 714" font-family="Arial,sans-serif"><title>CSMHR · 360° competency review · Anonymized excerpt</title>'
const rect=(x,y,w,h,color,r=0)=>svg+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+color+'"/>'
const label=(x,y,t,size=20,color=ink,bold=400,anchor='start')=>svg+='<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+color+'" font-weight="'+bold+'" text-anchor="'+anchor+'">'+t.replaceAll('&','&amp;')+'</text>'
rect(0,0,1200,714,'#f0f4fa')
rect(0,0,1200,115,ink)
label(42,38,'CSMHR    /    PERFORMANCE MANAGEMENT',16,'#a8caff',700)
label(40,86,'360° competency review',38,'#fff',700)
rect(913,35,245,44,'#23415f',22)
label(1035,63,'Anonymized excerpt',19,'#d7f7f2',600,'middle')
rect(27,137,1146,525,'white',16)
label(53,174,'COMPETENCY',16,muted,700)
label(510,174,'LEVEL',16,muted,700)
for(let i=0;i<4;i++)label(600+88*i,174,String(i),17,muted,600,'middle')
for(const [x,t] of [[940,'TARGET'],[1028,'RESULT'],[1120,'GAP']])label(x,174,t,15,muted,700,'middle')
let y=190
for(const group of p.review){
 rect(43,y,1114,38,'#edf3fc',6)
 label(54,y+26,group.title,19,ink,700)
 y+=38
 for(const [name,target,result] of group.rows){
  const delta=result-target
  label(54,y+31,name,20,ink,500)
  rect(600,y+19,264,10,'#e3eaf4',5)
  rect(600,y+19,88*result,10,blue,5)
  rect(598+88*target,y+11,4,26,ink,2)
  label(940,y+31,String(target),20,ink,600,'middle')
  label(1028,y+31,String(result),20,blue,700,'middle')
  rect(1091,y+8,58,31,delta>0?'#d6f7ed':'#fff0dc',9)
  label(1120,y+30,(delta>0?'+':'')+delta,19,delta>0?'#096958':'#934406',700,'middle')
  y+=48
 }
}
rect(44,683,30,9,blue,4)
label(84,694,'Assessed level',17,muted)
rect(238,677,4,21,ink,2)
label(254,694,'Target level',17,muted)
label(1156,694,'Gap = assessed level − target level',17,muted,400,'end')
fs.writeFileSync('dist/media/csmhr/review.svg',svg+'</svg>')
const translations={
 'PERFORMANCE MANAGEMENT':'MANAJEMEN KINERJA','360° competency review':'Penilaian kompetensi 360°','Anonymized excerpt':'Cuplikan anonim','COMPETENCY':'KOMPETENSI','LEVEL':'TINGKAT','RESULT':'HASIL','GAP':'SELISIH','Assessed level':'Nilai aktual','Target level':'Target','Gap = assessed level − target level':'Selisih = hasil penilaian − target',
 'Core competencies':'Kompetensi inti','Technical competencies':'Kompetensi teknis','Service excellence':'Pelayanan prima','Teamwork':'Kerja sama','Professionalism':'Profesionalisme','Integrity':'Integritas','Discipline':'Disiplin','Accounts payable &amp; accounts receivable':'Utang dan piutang usaha','Banking instruments':'Instrumen perbankan','Tax management':'Manajemen pajak'
}
let localized=svg
for(const [en,id] of Object.entries(translations))localized=localized.replaceAll(en,id)
fs.writeFileSync('dist/media/csmhr/review-id.svg',localized+'</svg>')
