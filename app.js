const paths={
leaf:'M4 21L16 9M7 18C-2 5 16 7 21 2C22 14 18 22 7 18Z',
bag:'M4 7H20L21 22H3ZM8 9V6a4 4 0 0 1 8 0v3',
arrow:'M3 12H21M14 5L21 12L14 19',
mic:'M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0ZM5 10v2a7 7 0 0 0 14 0v-2M12 19v3M9 22h6',
people:'M8 3a4 4 0 1 0 .01 0M1 21v-2a7 6 0 0 1 14 0v2M16 4a4 4 0 0 1 0 7M18 14q5 1 5 7',
cup:'M2 9h15v6q0 6-7 6H9q-7 0-7-6ZM17 10h2a3 3 0 0 1 0 6h-2M6 6q-2-2 0-4M11 6q-2-2 0-4',
pin:'M12 22S4 14 4 10a8 8 0 0 1 16 0q0 4-8 12ZM12 7a3 3 0 1 0 .01 0',
menu:'M2 6H22M2 12H22M2 18H22',close:'M5 5L19 19M5 19L19 5'}
function icon(k){return '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[k]+'"/></svg>'}
const source='https://www.pmindia.gov.in/en/news_updates/pms-address-in-the-136th-episode-of-mann-ki-baat/?comment=disable'
const models=['Retail shelf','Tea kiosk','Tea café']
const franchise=`<section class="split intro"><div><small>Franchise model · Concept preview</small><h1>Serve Vidur<br><em>in your city</em></h1><p>Explore three ways a local business could introduce Bijnor’s herbal tea to new customers.</p><a class="cta" href="#formats">Compare formats ${icon('arrow')}</a><p class="note">Illustrative proposal only. No franchise offer or applications are open.</p></div><img src="herbs.jpg" alt="Herbs and brewed tea"></section>
<section id="formats"><small>Proposed formats</small><h2>Choose a starting point</h2><div class="grid">${models.map((m,i)=>`<article><small>0${i+1}</small><h3>${m}</h3><p>${['Stock sealed tins at an existing grocery or gift shop.','Serve fresh cups and sell tins from a takeaway counter.','Pair table service with tastings and a retail display.'][i]}</p><b>Local partner</b><p>${['Manage shelf space, stock rotation and sales.','Arrange equipment, water, staffing and daily service.','Run the premises, kitchen, staffing and guest experience.'][i]}</p><b>Proposed brand support</b><p>${['Wholesale supply and shelf displays.','Brewing training, signage and replenishment.','Menu development, training and launch support.'][i]}</p><a class="link" href="#enquiry" onclick="document.querySelector('select').selectedIndex=${i}">Select ${m.toLowerCase()} →</a></article>`).join('')}</div><p>Before any agreement, both parties would need to confirm territory, investment, supply prices, margins, fees and operating permissions.</p></section>
<section id="enquiry" class="split"><div><small>Plan a conversation</small><h2>Prepare an enquiry</h2><p>Choose a format and create a draft you can save. Nothing is sent or stored on a server.</p></div><form><label>Preferred format<select>${models.map(m=>'<option>'+m+'</option>').join('')}</select></label><label>City<input required maxlength="70" pattern=".*\\S.*" placeholder="e.g. Lucknow"></label><button class="cta">Preview enquiry</button><div role="status" id="draft"></div></form></section>`
const page=document.body.dataset.page,$=s=>document.querySelector(s)
const teas=[
['herbal','Vidur Herbal Tea',300,'Lemongrass, tulsi & spice','A bright first sip of lemongrass gives way to tulsi, cinnamon and cardamom. This is the blend that travelled from Lakhiwala to the Mahakumbh in Prayagraj.','The broadcast names lemongrass, giloy, mulethi, tulsi, raw turmeric, cinnamon, cardamom and fennel. Check the pack for the complete list.'],
['arjun','Arjun Hriday Shakti',350,'The second Lakhiwala blend','The women of Lakhiwala make Arjun Hriday Shakti alongside their signature herbal tea. Both carry the Vidur name shared by women’s groups across Bijnor.','The group has yet to confirm the ingredient list for this preview. Refer to the product label before use.'],
['rose','Rose & Lemongrass',325,'Rose petals & citrus notes','A proposed floral blend pairing the delicate scent of dried rose petals with the clean, citrus finish of lemongrass.','Concept recipe with rose petals and lemongrass. Final composition pending.'],
['gift','The Lakhiwala Trio',975,'Three tins in one gift set','A proposed tasting set for a shared tea table. Open the tins together and compare the aromas before you brew.','One tin each of Vidur Herbal Tea, Arjun Hriday Shakti and the proposed Rose & Lemongrass.']]
const id=teas.findIndex(t=>t[0]===page),all=[0,1,2,3],arrow=icon('arrow')
function art(i){return `<div class="art a${i}"><img src="${i===3?'cover':'products'}.jpg" alt="${teas[i][1]} concept packaging"></div>`}
function cards(ids){return ids.map(i=>{let [slug,name,price,taste]=teas[i];return `<article><a href="${slug}.html">${art(i)}${i===0||i===2?'<span class="flavour" aria-hidden="true">'+icon("leaf")+taste+"</span>":""}${i>1?'<small class="tag">Concept</small>':''}<h3>${name}</h3>${taste}</a><div class="line"><span>₹${price} · ${i===3?'3 × ':''}100 g</span><button onclick="add(${i})" aria-label="Add ${name} to bag">+ Add</button></div></article>`}).join('')}
const booklet='https://www.mib.gov.in/sites/default/files/2026-09/mann-ki-baat-july-2026-hindi.pdf#page=61'
const tale=`<section class="split story"><img src="makers.jpg" alt="Illustration of women sorting herbs together in a courtyard"><div><small>Our story</small><h2>At a table in Lakhiwala</h2><p>Babita Rani and the women of her self-help group began by making tea to order. Follow their blend from a village in Bijnor to café tables, festivals and a Sunday radio broadcast.</p><a class="link" href="story.html">Meet the makers ${arrow}</a></div></section>`
const homepage=`<section class="hero"><img src="cover.jpg" alt="Three Vidur tins and freshly brewed tea"><div><small>LAKHIWALA &nbsp; / &nbsp; UTTAR PRADESH</small><h1>Herbal teas<br>from <em>Bijnor</em></h1><p>Blended by the women of Lakhiwala with herbs and spices from the Indian kitchen.</p><a href="shop.html" class="cta">Shop the collection ${arrow}</a></div></section>
<section><div class="line"><h2>Our teas</h2><a class="link" href="shop.html">View all ${arrow}</a></div><div class="cards">${cards([0,1,2])}</div></section>${tale}
<section class="split gift"><div><small>Gifting · Concept</small><h2>Three teas to share</h2><p>Bring a little of Lakhiwala to the next family gathering with our proposed three-tin assortment.</p><a class="link" href="gift.html">Explore the trio ${arrow}</a></div>${art(3)}</section>`
const story=`<section class="chapter"><small>Our story &nbsp; / &nbsp; Bijnor, Uttar Pradesh</small><h1>The women of Lakhiwala</h1><p>Babita Rani and the women of her village began by making herbal tea one order at a time. One Sunday in July, the name of their tea went out over national radio.</p></section><img class="wide" src="makers.jpg" alt="Illustration of women sorting herbs together in a village courtyard">
<section class="prose"><small>01 &nbsp; Lakhiwala</small><h2>One order at a time</h2><p>In Lakhiwala, a village in western Uttar Pradesh, Babita Rani started a self-help group so that women could earn an income together.</p><p>They began with ingredients familiar to many Indian households. They mixed cardamom and fennel with raw turmeric, mulethi and giloy, then sprinkled the blend with lemongrass water.</p><p>They called it Vidur Prerna Swadeshi Herbal Tea. When word spread online, orders began to come in. The women made each batch to match the orders they had received.</p></section>
<section class="split story"><img loading="lazy" src="herbs.jpg" alt="A cup of tea surrounded by herbs and spices"><div><small>02 &nbsp; Across Bijnor</small><h2>A name the women share</h2><p>In Bijnor, the name Vidur appears on more than tea tins. Women’s groups across the district sell their work under the same name.</p><p>That connection helped the women of Lakhiwala reach customers beyond the village. In a July 2026 interview, Babita described how people could find their tea at local outlets, four cafés in Bijnor and two more in the Moradabad region.</p><a class="link" href="${booklet}">Read Babita’s interview ↗</a></div></section>
<section class="prose" id="radio"><small>03 &nbsp; 26 July 2026</small><h2>When India heard about Lakhiwala</h2><p>By the time Prime Minister Narendra Modi spoke about the tea on <em>Mann Ki Baat</em>, visitors to the Mahakumbh in Prayagraj and the International Food Festival in Delhi had already discovered it.</p><p>On the Sunday broadcast of Mann Ki Baat, Prime Minister Narendra Modi spoke about Vidur Herbal Tea. Listeners across India heard the name of the village behind the tea. As he described the blend, the Prime Minister also told the story of the women who had found a way to earn a living together.</p><a href="${source}" class="link">Read the radio transcript ↗</a><h2>From the group’s tea table</h2><p>The women of Lakhiwala make Arjun Hriday Shakti alongside the Vidur Herbal Tea featured on the radio.</p></section><section class="cards">${cards([0,1])}</section>`
const shop=`<section><small>Vidur Prerna / Shop</small><h1>Tea collection</h1><p>Two teas from Lakhiwala, alongside a proposed floral blend and gift set. Prices and packaging are illustrative.</p><div class="line filters"><select aria-label="Filter collection" id="filter"><option>All products</option><option>Original teas</option><option>Concepts</option></select><select aria-label="Sort by" id="sort"><option>Featured</option><option>Price low to high</option><option>Price high to low</option></select></div><div class="cards" id="results">${cards(all)}</div></section>`
function detail(i){const [slug,name,price,taste,copy,ingredients]=teas[i];return `<section class="split product"><div>${art(i)}<button class="link" onclick="openPanel('Packaging preview',art(${i}))">Enlarge image +</button></div><div><a class="link" href="shop.html">← Collection</a><h1>${name}</h1><small>${i>1?'Concept · ':''}${i===3?'3 × ':''}100 g &nbsp; / &nbsp; ₹${price}</small><p>${copy}</p><div class="buy"><div class="qty"><button aria-label="Decrease quantity" onclick="qty(-1)">−</button><output>1</output><button aria-label="Increase quantity" onclick="qty(1)">+</button></div><button class="cta" onclick="add(${i},amount)">Add to bag</button></div><p class="note">Sample price, weight and packaging. Demo orders only.</p><details><summary>${i===3?'Inside the set':'Ingredients'}</summary>${ingredients}</details><details><summary>Origin & makers</summary>Inspired by the women’s self-help group in Lakhiwala, Bijnor. <a class="link" href="story.html">Read their story</a></details></div></section><section><h2>More from Vidur</h2><div class="cards">${cards(all.filter(n=>n!==i))}</div></section>`}
paths.search='M10 2a8 8 0 1 0 .01 0M16 16l6 6'
const logo='<a class="logo" href="index.html">Vidur<span>PRERNA</span></a>'
document.body.innerHTML=`<a href="#main" class="skip">Skip to content</a><a class="news" href="story.html#radio">${icon('mic')} Featured in Mann Ki Baat &nbsp; · &nbsp; 26 July 2026 ${arrow}</a><header><button class="menu" aria-label="Menu" aria-expanded="false">${icon('menu')}</button><nav><a href="shop.html">Shop teas</a><a href="gift.html">Gifting</a><a href="story.html">Our story</a><a href="franchise.html">Franchise</a></nav>${logo}<div><button aria-label="Search" onclick="search()">${icon('search')}</button><button aria-label="Shopping bag" onclick="bag()">${icon('bag')} <span id="badge" aria-live="polite"></span></button></div></header>
<main id="main">${id>=0?detail(id):({index:homepage,story,shop,franchise})[page]}</main><footer>${logo}<div><a href="shop.html">Shop teas</a><a href="gift.html">Gifting</a><a href="story.html">Our story</a><a href="franchise.html">Franchise</a></div><p>Client preview · Illustrative imagery, packaging and pricing. No live orders or franchise offers.</p></footer>
<dialog aria-labelledby="title"><button aria-label="Close" class="close" onclick="modal.close()">${icon('close')}</button><h2 id="title"></h2><div id="panel"></div></dialog>`
const modal=$('dialog'),menu=$('.menu'),nav=$('nav')
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('show'))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('show')){menu.click();menu.focus()}})
function openPanel(title,html){$('#title').textContent=title;$('#panel').innerHTML=html;if(!modal.open)modal.showModal();modal.scrollTop=0;$('.close').focus()}
function search(){openPanel('Find a tea','<input type="search" aria-label="Search by tea or flavour" placeholder="Try tulsi or rose"><div id="hits"></div>');let input=$('input[type=search]');input.oninput=()=>$('#hits').innerHTML=all.filter(i=>teas[i].join(' ').toLowerCase().includes(input.value.toLowerCase().trim())).map(i=>`<a class="item" href="${teas[i][0]}.html">${art(i)}${teas[i][1]}${i>1?' (concept)':''}</a>`).join('')||'No matching teas.';input.oninput();input.focus()}
if(page==='shop')$('#filter').onchange=$('#sort').onchange=()=>{let ids=[all.slice(),[0,1],[2,3]][$('#filter').selectedIndex],n=$('#sort').selectedIndex;if(n)ids.sort((a,b)=>(teas[a][2]-teas[b][2])*(n===1?1:-1));$('#results').innerHTML=cards(ids)}
let amount=1,cart=[0,0,0,0]
try{let a=JSON.parse(localStorage.getItem('vidur-v2'));if(Array.isArray(a)&&a.length===4&&a.every(x=>Number.isInteger(x)&&x>=0))cart=a}catch{}
function qty(n){amount=Math.max(1,amount+n);$('output').value=amount}
function save(){try{localStorage.setItem('vidur-v2',JSON.stringify(cart))}catch{}$('#badge').textContent=cart.reduce((a,b)=>a+b,0)}
save()
function add(i,n=1){cart[i]=Math.max(0,cart[i]+n);save();if(!modal.open&&!reduced.matches){clearTimeout(add.timer);add.timer=setTimeout(()=>{if(!modal.open)bag()},410);return}bag();if(cart[i])document.getElementById('b'+i+(n>0?'plus':'minus')).focus()}
function bag(review=false){let sum=0;let lines=all.filter(i=>cart[i]).map(i=>{let cost=cart[i]*teas[i][2];sum+=cost;return `<div class="item">${art(i)}<div>${teas[i][1]}${i>1?' (concept)':''}<br>₹${cost} ${review?' · Qty '+cart[i]:`<div class="qty"><button aria-label="Remove one ${teas[i][1]}" id="b${i}minus" onclick="add(${i},-1)">−</button>${cart[i]}<button aria-label="Add one ${teas[i][1]}" id="b${i}plus" onclick="add(${i})">+</button></div>`}</div></div>`}).join('')
openPanel(review?'Review order':'Your bag',(sum?lines+`<h3>Subtotal ₹${sum}</h3><p>Demo only. No payment or delivery.</p><button class="cta" onclick="${review?'finish()':'bag(true)'}">${review?'Finish demo':'Demo checkout'}</button> ${review?'<button onclick="bag()">Edit bag</button>':''}`:'Your bag is empty.')+'<p><a href="shop.html" class="link">Continue shopping</a></p>')}
function finish(){cart.fill(0);save();openPanel('Demo complete','No payment was taken and no order was sent.')}
if(page==='franchise'){
$('form').onsubmit=e=>{e.preventDefault();let msg='I am interested in exploring the '+$('select').value+' format in '+$('input').value.trim()+'. Is a partnership available? Please share the expected setup cost, supply terms, fees, training and territory policy.'
let a=document.createElement('a');a.href='data:text/plain;charset=utf-8,'+encodeURIComponent(msg);a.download='Vidur-enquiry.txt';a.textContent='Save draft';a.className='link';$('#draft').replaceChildren(msg,document.createElement('br'),a)}
}
if(page==='franchise')document.querySelector('form').oninput=()=>document.querySelector('#draft').replaceChildren()

// Motion is progressive enhancement. All copy and controls remain available without it.
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const hero=$('.hero')
if(hero){
 const photo=hero.querySelector('img')
 const scene=document.createElement('div')
 scene.className='sunrise'
 photo.before(scene);scene.append(photo)
 scene.insertAdjacentHTML('beforeend',`<svg class="steam" aria-hidden="true" viewBox="0 0 1921 819" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="#fff6dd" stroke-linecap="round"><path d="M1757 522 C1795 465 1685 454 1754 389 S1744 319 1759 282"/><path d="M1783 522 Q1720 462 1780 421 T1776 335"/><path d="M1732 522 C1770 475 1698 449 1739 407"/></g></svg>`)
 // Match the image's object-fit cropping at each viewport.
 function anchorSteam(){
 const svg=scene.querySelector('svg'),w=scene.clientWidth,h=scene.clientHeight
 const scale=Math.max(w/1921,h/819)
 svg.style.width=1921*scale+'px';svg.style.height=819*scale+'px'
 svg.style.left=(w-1921*scale)*parseFloat(getComputedStyle(photo).objectPosition)/100+'px'
 svg.style.top=(h-819*scale)/2+'px'
 }
 new ResizeObserver(anchorSteam).observe(scene);anchorSteam()
}
if(page==='franchise'){
 document.querySelectorAll('#formats article').forEach((el,i)=>{
 el.insertAdjacentHTML('afterbegin',`<div class="sketch"><img src="formats.jpg" alt="" style="transform:translateX(-${i*100/3}%)"></div>`)
 })
}
if(page==='story'){
 const first=$('.prose')
 const radio=$('#radio')
 radio.insertAdjacentHTML('afterbegin',`<div class="broadcast">
 <div><small>26 July 2026 · Episode 136</small><h2>Mann Ki Baat</h2>
 <svg aria-hidden="true" class="wave" viewBox="0 0 300 60"><path d="M0 30H300"/>${Array.from({length:80},(_,i)=>{const h=2+Math.pow(Math.sin(i*.13),4)*(8+15*Math.abs(Math.cos(i*44)));return '<path d="M'+(32+i*3)+' '+(30-h)+'v'+2*h+'" style="--delay:'+i*12+'ms"/>'}).join('')}</svg></div>
 <div class="receiver" aria-hidden="true"><div class="speaker"></div><div class="scale">FM &nbsp; 88 &nbsp; 98 &nbsp; 108</div><div class="dials"><i></i><i></i></div></div></div>`)
 radio.querySelector(':scope > small').remove()
 radio.querySelector('a').insertAdjacentHTML('beforebegin','<a class="cta" href="https://www.youtube.com/watch?v=ZeHS1l38rS8" target="_blank" rel="noopener">Watch the news clip ↗</a> ')
 radio.querySelector('a.link').style.margin='12px 0'
 const journey=document.createElement('div')
 journey.className='journey';first.before(journey)
 const fairs=document.createElement("section");fairs.className="prose festivals";fairs.innerHTML="<small>03 &nbsp; Prayagraj &amp; Delhi</small><h2>A cup at the fair</h2><p>Visitors to the Mahakumbh in Prayagraj and the International Food Festival in Delhi discovered the tea. Among them were guests from abroad, curious about the blend the women had brought from Bijnor.</p>"
 radio.querySelector(":scope > p").remove()
 journey.append(first,$('.split.story'),fairs,radio)
 const stops=[first.querySelector('h2'),first.querySelectorAll('p')[1],first.lastElementChild,$('.story h2'),$('.festivals h2'),$('.wave')]
 // Milestones follow the reader's progress, including direct links to the broadcast.
 const rail=document.createElement('div');rail.className='rail';rail.setAttribute('aria-hidden','true')
 rail.innerHTML='<div></div>'+stops.map(()=>'<i></i>').join('')
 journey.append(rail)
 function draw(){
 const y=journey.getBoundingClientRect().top
 const points=stops.map(el=>el.getBoundingClientRect().top-y+(el.matches('.wave')?el.getBoundingClientRect().height/2:14)).sort((a,b)=>a-b)
 rail.style.setProperty('--reach',($('.wave').getBoundingClientRect().left-rail.getBoundingClientRect().left)+'px')
 const start=points[0],length=points.at(-1)-start
 rail.style.top=start+'px';rail.style.height=length+'px'
 points.forEach((pos,i)=>rail.children[i+1].style.top=pos-start+'px')
 progress()
 }
 function progress(){
 const fill=innerHeight*.72-rail.getBoundingClientRect().top
 rail.classList.toggle('connected',fill>=rail.offsetHeight-5)
 rail.firstElementChild.style.transform='scaleY('+Math.min(1,Math.max(0,fill/rail.offsetHeight))+')'
 for(const dot of rail.querySelectorAll('i'))dot.classList.toggle('lit',dot.offsetTop<=fill)
 }
 new ResizeObserver(draw).observe(journey)
 window.addEventListener('scroll',progress,{passive:true});draw()
}
if(id>=0){
 const stage=$('.product>div'),original=stage.querySelector('.art'),zoom=stage.querySelector('button')
 const views=[original.outerHTML,'<div class="art a3"><img src="cover.jpg" alt="The full Vidur range"></div>','<div class="art scene-photo"><img src="makers.jpg" alt="Illustration of the women of Lakhiwala"></div>']
 if(id===3)views.splice(1,1)
 const gallery=document.createElement('div');gallery.className='gallery'
 gallery.innerHTML=views.map((html,i)=>`<button aria-label="View ${['packaging','collection','makers'][id===3&&i===1?2:i]}" aria-pressed="${i===0}">${html}</button>`).join('')
 stage.insertBefore(gallery,zoom)
 let active=0
 gallery.querySelectorAll('button').forEach((button,i)=>button.onclick=()=>{
 if(active===i)return
 gallery.children[active].setAttribute('aria-pressed','false');active=i;button.setAttribute('aria-pressed','true')
 stage.firstElementChild.outerHTML=views[i]
 if(!reduced.matches)stage.firstElementChild.animate([{opacity:.55,transform:'scale(.99)'},{opacity:1,transform:'none'}],{duration:320})
 })
 zoom.onclick=()=>openPanel('Image preview',views[active])
}
function fly(button,i){
 if(reduced.matches||modal.open)return
 const rect=button.getBoundingClientRect(),target=$('#badge').getBoundingClientRect()
 const tile=document.createElement('div');tile.className='flying';tile.innerHTML=art(i);document.body.append(tile)
 const x=rect.left+rect.width/2-30,y=rect.top-30
 const end=target.top<0?innerWidth-65:target.left-25
 tile.animate([{transform:`translate(${x}px,${y}px) scale(.85)`},{transform:`translate(${(x+end)/2}px,${y*.36}px) scale(1)`,offset:.42},{transform:`translate(${end}px,${Math.max(0,target.top-22)}px) scale(.17)`,opacity:0}],{duration:410,easing:'ease-in'}).onfinish=()=>tile.remove()
}
document.addEventListener('click',event=>{
 const button=event.target.closest('button[onclick^="add("]')
 if(button&&!modal.open)fly(button,Number(button.getAttribute('onclick').match(/\d+/)[0]))
},true)
if('IntersectionObserver' in window&&!reduced.matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(!e.isIntersecting)return
 e.target.classList.add('arrive');observer.unobserve(e.target)
 }),{rootMargin:'0px 0px -4% 0px'})
 document.querySelectorAll('.sketch,.broadcast,.story>img,.wide,.prose>h2,.story>div,.cards article').forEach(el=>observer.observe(el))
}
