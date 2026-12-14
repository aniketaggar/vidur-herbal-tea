const partner=document.body.dataset.page==='franchise', home=partner?'index.html':''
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
const shop=`<section class="hero"><img src="tea.jpg" alt="Concept red Vidur Prerna tin with a cup of amber herbal tea"><div><small>${icon('leaf')} From Bijnor, Uttar Pradesh</small><h1>Vidur Prerna<br><em>Herbal Tea</em></h1><p>A fragrant blend of Indian herbs and spices, crafted by the women of Lakhiwala.</p><div class="row"><a class="cta" href="#shop">Shop now ${icon('arrow')}</a><a class="link" href="#story">Our story</a></div></div></section>
<div class="strip">${[['leaf','Botanical blend','Herbs & spices'],['people','Women-led','Self-help group'],['cup','Swadeshi tea','Indian flavours'],['pin','Made in Bijnor','Uttar Pradesh']].map(([i,a,b])=>`<div>${icon(i)}<div>${a}<span>${b}</span></div></div>`).join('')}</div>
<section class="split" id="shop"><img src="tea.jpg" alt="Illustrative Vidur tea tin"><div><small>The signature blend</small><h2>Vidur Herbal Tea</h2><p class="price">₹300 &nbsp; · &nbsp; 100 g</p><p>Bright lemongrass and tulsi meet the warmth of cinnamon and cardamom.</p><div class="row"><div class="qty"><button aria-label="Decrease quantity" onclick="change(-1)">−</button><output id="units">1</output><button aria-label="Increase quantity" onclick="change(1)">+</button></div><button class="cta" onclick="update(count+amount);bag()">Add to bag</button></div><p class="note">Sample price and packaging. Demo checkout only.</p>
<details><summary>Ingredients</summary>Lemongrass, giloy, mulethi, tulsi, raw turmeric, cinnamon, cardamom and fennel were mentioned in the broadcast. Check the pack for the full list.</details><details><summary>How to enjoy</summary>Follow the brewing directions on your pack. Strain into your favourite cup and serve warm.</details></div></section>
<section id="story" class="split"><div><small>Our story</small><h2>Made in Lakhiwala</h2><p>In a village in Bijnor, Uttar Pradesh, women from a local self-help group brought familiar herbs and kitchen spices together to create Vidur Prerna Swadeshi Herbal Tea.</p><p>On 26 July 2026, Narendra Modi shared their story in episode 136 of Mann Ki Baat, describing the interest their tea drew in Prayagraj and Delhi.</p><a class="link" href="${source}" target="_blank" rel="noopener">Read the official transcript ↗</a></div><img loading="lazy" src="herbs.jpg" alt="Tulsi, spices and lemongrass around a fresh infusion"></section>
<section class="end"><small>Franchise concepts</small><h2>Bring Vidur to your neighbourhood</h2><a class="cta" href="franchise.html">Explore formats ${icon('arrow')}</a></section>`
const franchise=`<section class="split intro"><div><small>Franchise model · Concept preview</small><h1>Serve Vidur<br><em>in your city</em></h1><p>Explore three ways a local business could introduce Bijnor’s herbal tea to new customers.</p><a class="cta" href="#formats">Compare formats ${icon('arrow')}</a><p class="note">Illustrative proposal only. No franchise offer or applications are open.</p></div><img src="herbs.jpg" alt="Herbs and brewed tea"></section>
<section id="formats"><small>Proposed formats</small><h2>Choose a starting point</h2><div class="grid">${models.map((m,i)=>`<article><small>0${i+1}</small><h3>${m}</h3><p>${['Stock sealed tins at an existing grocery or gift shop.','Serve fresh cups and sell tins from a takeaway counter.','Pair table service with tastings and a retail display.'][i]}</p><b>Local partner</b><p>${['Manage shelf space, stock rotation and sales.','Arrange equipment, water, staffing and daily service.','Run the premises, kitchen, staffing and guest experience.'][i]}</p><b>Proposed brand support</b><p>${['Wholesale supply and shelf displays.','Brewing training, signage and replenishment.','Menu development, training and launch support.'][i]}</p><a class="link" href="#enquiry" onclick="document.querySelector('select').selectedIndex=${i}">Select ${m.toLowerCase()} →</a></article>`).join('')}</div><p>Before any agreement, both parties would need to confirm territory, investment, supply prices, margins, fees and operating permissions.</p></section>
<section id="enquiry" class="split"><div><small>Plan a conversation</small><h2>Prepare an enquiry</h2><p>Choose a format and create a draft you can save. Nothing is sent or stored on a server.</p></div><form><label>Preferred format<select>${models.map(m=>'<option>'+m+'</option>').join('')}</select></label><label>City<input required maxlength="70" pattern=".*\\S.*" placeholder="e.g. Lucknow"></label><button class="cta">Preview enquiry</button><div role="status" id="draft"></div></form></section>`
document.body.innerHTML=`<a class="skip" href="#main">Skip to content</a><a class="news" href="${home}#story">${icon('mic')} Featured in Mann Ki Baat <span>·</span> 26 July 2026 ${icon('arrow')}</a>
<header><button class="menu" aria-label="Toggle navigation" aria-expanded="false">${icon('menu')}</button><a class="logo" href="index.html">Vidur<span>PRERNA</span></a><nav><a href="index.html">Home</a><a href="${home}#shop">Shop Tea</a><a href="${home}#story">Our Story</a><a href="franchise.html">Franchise</a></nav><button class="cart" onclick="bag()" aria-label="Shopping bag">${icon('bag')}<span id="badge" aria-live="polite"></span></button></header>
<main id="main">${partner?franchise:shop}</main><footer>Vidur Prerna &nbsp; · &nbsp; Client preview &nbsp; · &nbsp; Illustrative packaging and pricing. No live transactions.</footer>
<dialog aria-labelledby="title"><button class="close" aria-label="Close" onclick="modal.close()">${icon('close')}</button><div id="panel"></div></dialog>`
const $=s=>document.querySelector(s), modal=$('dialog'), menu=$('.menu'),nav=$('nav')
function highlight(){nav.querySelectorAll('a').forEach((a,i)=>a.classList.toggle('active',i===(partner?3:location.hash==='#shop'?1:location.hash==='#story'?2:0)))}
highlight();window.onhashchange=highlight
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('show'))
nav.onclick=()=>{nav.classList.remove('show');menu.setAttribute('aria-expanded','false')}
document.onkeydown=e=>{if(e.key==='Escape'&&nav.classList.contains('show')){nav.onclick();menu.focus()}}
let count=0,amount=1
try{count=Number(localStorage.getItem('vidurBag'))||0}catch{}
function change(n){amount=Math.max(1,amount+n);$('#units').value=amount}
function update(n){count=Math.max(0,n);$('#badge').textContent=count;$('.cart').ariaLabel='Shopping bag, '+count+' items';try{localStorage.setItem('vidurBag',count)}catch{}}
update(count)
function bag(stage=0){
const focus=document.activeElement.getAttribute('aria-label')
$('#panel').innerHTML='<h2 id="title">'+['Your bag','Review order','Demo complete'][stage]+'</h2>'+(stage===2?'<p>No payment was taken and no order was sent.</p>':count?`<p>Vidur Herbal Tea · 100 g × ${count}</p>${stage?'':`<div class="qty"><button aria-label="Remove one" onclick="update(count-1);bag()">−</button><output aria-live="polite">${count}</output><button aria-label="Add one" onclick="update(count+1);bag()">+</button></div>`}<h3>Subtotal &nbsp; ₹${count*300}</h3><p>Client preview only. No payment or shipping.</p><button class="cta" onclick="${stage?'update(0);bag(2)':'bag(1)'}">${stage?'Finish demo':'Demo checkout'}</button>${stage?'<button onclick="bag()">Edit bag</button>':''}`:'<p>Your bag is empty.</p>')+`<p><a class="link" onclick="modal.close()" href="${home}#shop">Continue shopping</a></p>`
if(!modal.open)modal.showModal()
else ([...modal.querySelectorAll('.qty button')].find(b=>b.ariaLabel===focus)||$('.close')).focus()
}
if(partner){
$('form').oninput=()=>$('#draft').replaceChildren()
$('form').onsubmit=e=>{e.preventDefault();let msg='I am interested in exploring the '+$('select').value+' format in '+$('input').value.trim()+'. Is a partnership available? Please share the expected setup cost, supply terms, fees, training and territory policy.'
let a=document.createElement('a');a.href='data:text/plain;charset=utf-8,'+encodeURIComponent(msg);a.download='Vidur-enquiry.txt';a.textContent='Save draft';a.className='link';$('#draft').replaceChildren(msg,document.createElement('br'),a)}
}
