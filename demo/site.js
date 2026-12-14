const $ = s => document.querySelector(s)
const all = s => [...document.querySelectorAll(s)]
const groups = ['Launch planning','Product research','Pricing and store','Ads and tracking','Operations']
let agent='claude'
const repo='https://github.com/ecomhelpclub-byte/dropshipping-skills'
const escapeText=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
for(const g of groups) $('#category').add(new Option(g,g))
for(const [i,item] of library.entries()){
  const group=groups[i===0?0:i<6?1:i<10?2:i<16?3:4]
  const card=document.createElement('details')
  card.id='skill-'+item.id
  card.dataset.group=group
  card.innerHTML=`<summary><b>${escapeText(item.name)}</b><span>${escapeText(item.description)}</span></summary>
  <div class="detail"><div><b>What to provide</b><p>${escapeText(item.inputs)}</p>
  <b>What you get</b><p>${escapeText(item.output)}</p>
  <a href="${repo}/blob/main/skills/${item.id}/SKILL.md">Read the full skill ↗</a></div>
  <div><b>What the agent does with your inputs</b><ol>${item.steps.map(s=>'<li>'+escapeText(s)+'</li>').join('')}</ol>
  <pre id="prompt-${item.id}"></pre>
  <div class="actions"><button class="btn" data-copy="prompt-${item.id}">Copy prompt</button><button class="change"></button></div></div></div>`
  if(item.id==='dropycash-landing-page'){
    const example=document.createElement('a')
    example.href='landing.html'
    example.textContent='Open landing page example →'
    example.className='btn'
    card.querySelector('.detail > div').append(document.createElement('p'),example)
  }
  $('#list').append(card)
}
function setAgent(value){
  agent=value
  all('[data-agent]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.agent===value))
  library.forEach(s=>{
    $('#prompt-'+s.id).textContent=(value==='claude'?'/':'$')+s.id+' '+s.example
  })
  all('.change').forEach(b=>b.textContent=value==='claude'?'Switch to Codex':'Switch to Claude Code')
}
all('.change').forEach(b=>b.onclick=()=>setAgent(agent==='claude'?'codex':'claude'))
all('[data-agent]').forEach(b=>b.onclick=()=>setAgent(b.dataset.agent))
setAgent('claude')
function filter(){
  const term=$('#search').value.trim().toLowerCase()
  const group=$('#category').value
  let count=0
  all('details').forEach((d,i)=>{
    const item=library[i]
    d.hidden=!!((group && group!==d.dataset.group)||![item.id,item.name,item.description,item.example].join(' ').toLowerCase().includes(term))
    if(!d.hidden) count++
  })
  $('#count').textContent=count+' of '+library.length
}
$('#search').oninput=filter
$('#category').onchange=filter
filter()
function jump(){
  if(!location.hash.startsWith('#skill-')) return
  const card=document.getElementById(location.hash.slice(1))
  if(!card) return
  $('#search').value=$('#category').value=''
  filter()
  card.open=true
  card.scrollIntoView()
}
window.addEventListener('hashchange',jump)
all('a[href^="#skill-"]').forEach(a=>a.onclick=()=>{if(a.hash===location.hash)jump()})
jump()
all('[data-copy]').forEach(b=>{
  const label=b.textContent
  b.onclick=async()=>{
    const target=document.getElementById(b.dataset.copy)
    try{
      await navigator.clipboard.writeText(target.textContent)
      b.textContent='Copied'
    }catch{
      const range=document.createRange()
      range.selectNodeContents(target)
      const selection=window.getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      b.textContent='Selected — copy manually'
    }
    setTimeout(()=>b.textContent=label,2000)
  }
})
let local=true
const num=id=>$(id).valueAsNumber
const money=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD'})
function calculate(){
  const refused=local?num('#refused'):0
  $('#lost').max=String(refused||0)
  if(!$('#model').checkValidity()){
    $('#amount').textContent='Check inputs'
    $('#caption').textContent='Use nonnegative amounts and whole order counts. Damaged units cannot exceed refusals.'
    $('#formula').textContent=$('#explanation').textContent=''
    return
  }
  const cost=num('#cost')+(local?num('#freight')/8:0)
  const kept=local?8-refused:1
  const units=kept+(local?num('#lost'):0)
  const orders=local?8:1
  const sales=num('#price')*kept
  const expenses=(num('#fee')+num('#reserve'))*kept+cost*units
  const ads=num('#ads')*orders
  const total=sales-expenses-ads
  const room=(sales-expenses)/orders
  $('#amount').textContent=money(total/orders)
  $('#caption').textContent=(total<0?'Loss':'Contribution')+' after ads per '+(local?'placed':'delivered')+' order'
  $('#explanation').textContent=(local?kept+' of 8 delivered. ':'Assumes one successful delivery. ')+(sales?'Margin '+(total/sales*100).toFixed(1)+'%. ':'')+(room>=0?'Break-even ad spend is '+money(room)+' per order.':'Costs exceed sales even without ads.')
  $('#formula').textContent=money(sales)+' collected − '+money(expenses)+' in costs and reserves − '+money(ads)+' in ads = '+money(total)+' before tax and overhead.'

}
function setRoute(value){
  local=value==='local'
  $('#model').reset()
  $('#fee').value=local?15:27
  all('[data-route]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.route===value))
  for(const s of ['local','platform']) all('.'+s).forEach(e=>{
    e.hidden=s!==value
    if(e.querySelector('input'))e.querySelector('input').disabled=e.hidden
  })
  calculate()
}
all('[data-route]').forEach(b=>b.onclick=()=>setRoute(b.dataset.route))
$('#reset').onclick=()=>setRoute(local?'local':'platform')
$('#model').oninput=calculate
$('#model').onsubmit=e=>e.preventDefault()
all('[data-case]').forEach(b=>b.onclick=()=>{
  const [refused,lost]=b.dataset.case.split(',')
  $('#refused').value=refused
  $('#lost').value=lost
  calculate()
})
all('#prices button').forEach(b=>b.onclick=()=>{$('#price').value=b.textContent.slice(1);calculate()})
setRoute('local')
