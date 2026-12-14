/* STORYVERSE AI — Christmas Cyber 2027 runtime layer. No backend/API changes. */
(()=>{
'use strict';
const root='christmas/characters/';
let celebrationShown=false;
const characters=[
{n:'Christmas Crimson Empress',t:'Christmas Crimson Empress',f:'christmas-crimson-empress.webp',c:'Merah • Putih • Emas'},
{n:'Ratu Crimson',t:'Christmas Crimson Empress',f:'crimson-empress.webp',c:'Merah • Emas'},
{n:'Pangeran Frost',t:'Cyber Frost Prince',f:'frost-prince.webp',c:'Biru • Cyan'},
{n:'Penyihir Aurora',t:'Aurora Christmas Witch',f:'aurora-witch.webp',c:'Ungu • Es'},
{n:'Guardian Celestial',t:'Celestial Christmas Guardian',f:'celestial-guardian.webp',c:'Putih • Emas'},
{n:'Guardian Crimson',t:'Crimson Blade Guardian',f:'crimson-blade.webp',c:'Hitam • Merah'},
{n:'Idol Pink Nova',t:'Pink Nova Christmas Idol',f:'pink-nova.webp',c:'Pink • Magenta'},
{n:'Naga Azure',t:'Azure Dragon Frost',f:'azure-dragon.webp',c:'Biru • Es'},
{n:'Ratu Phoenix',t:'Amethyst Phoenix Empress',f:'amethyst-phoenix.webp',c:'Ungu • Api'},
{n:'Ratu Salju Abadi',t:'Eternal Snow Queen',f:'eternal-snow-queen.webp',c:'Perak • Emas'}
];
const el=(tag,cls,html)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(html!==undefined)n.innerHTML=html;return n};
function addHud(){const home=document.getElementById('home');if(!home||document.getElementById('sv-christmas-hud'))return;
const heroArt=home.querySelector('.v7-welcome-art img');if(heroArt){heroArt.src=root+'eternal-snow-queen.webp';heroArt.alt='Eternal Snow Queen — Christmas Cyber 2027';}const hud=el('section');hud.id='sv-christmas-hud';hud.innerHTML='<div class="sv-hud-top"><span class="sv-season-label">✦ CHRISTMAS CYBER 2027</span><span class="sv-live-pill">● WAKTU WIB</span></div><div class="sv-clock" id="sv-clock">--:--:--</div><div class="sv-date" id="sv-date">Memuat tanggal…</div><div class="sv-count-label" id="sv-count-label">HITUNG MUNDUR MENUJU TAHUN BARU</div><div class="sv-countdown" id="sv-countdown"><div class="sv-count-cell"><b>--</b><small>HARI</small></div><div class="sv-count-cell"><b>--</b><small>JAM</small></div><div class="sv-count-cell"><b>--</b><small>MENIT</small></div><div class="sv-count-cell"><b>--</b><small>DETIK</small></div></div>';
const welcome=home.querySelector('.v7-welcome');if(welcome)welcome.insertAdjacentElement('afterend',hud);else home.prepend(hud);
}
function addCharacterWall(){const home=document.getElementById('home');if(home){const brand=home.querySelector('.v7-brand small');if(brand)brand.textContent='KREASI • IMAJINASI • INSPIRASI';const hello=home.querySelector('.v7-welcome-copy>b');if(hello)hello.textContent='Halo, Kreator! ✨';const welcome=home.querySelector('.v7-welcome-copy p');if(welcome)welcome.textContent='Selamat datang di dunia Christmas Cyber 2027';const labels=['Studio Karakter','Generator Cerita','Studio Video','Pembangun Dunia','Perpustakaan','Pembaruan'];home.querySelectorAll('.v7-menu-card b').forEach((b,i)=>{if(labels[i])b.textContent=labels[i]});const premium=home.querySelector('.v7-premium-banner span');if(premium)premium.textContent='✦ PENGALAMAN EKSKLUSIF';const info=home.querySelector('.v7-section-head>b');if(info&&info.textContent.includes('Menu Utama'))info.textContent='✦ Menu Utama';}const page=document.getElementById('characters');if(!page||document.getElementById('sv-character-wall'))return;const wall=el('section');wall.id='sv-character-wall';wall.innerHTML='<div class="sv-wall-title"><b>❄ Koleksi Christmas Cyber</b><small>10 KARAKTER • 2027</small></div><div class="sv-char-grid"></div>';const grid=wall.querySelector('.sv-char-grid');characters.forEach(ch=>{const card=el('article','sv-char-card');const img=document.createElement('img');img.src=root+ch.f;img.alt=ch.t;img.loading='lazy';const info=el('div','sv-char-info',`<b>${ch.n}</b><small>${ch.c}</small>`);card.append(img,info);grid.append(card)});const gallery=document.getElementById('officialCharacterGallery');if(gallery)gallery.insertAdjacentElement('beforebegin',wall);else page.append(wall)}
function clock(){const now=new Date();const fmt=new Intl.DateTimeFormat('id-ID',{timeZone:'Asia/Jakarta',weekday:'long',day:'2-digit',month:'long',year:'numeric'});const tf=new Intl.DateTimeFormat('id-ID',{timeZone:'Asia/Jakarta',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false});const c=document.getElementById('sv-clock'),d=document.getElementById('sv-date');if(c)c.textContent=tf.format(now)+' WIB';if(d)d.textContent=fmt.format(now)+' • Asia/Jakarta';const target=new Date('2027-01-01T00:00:00+07:00');let ms=Math.max(0,target-now);const units=[86400000,3600000,60000,1000];const vals=units.map((u,i)=>{const v=Math.floor(ms/u);ms-=v*u;return String(v).padStart(2,'0')});const box=document.getElementById('sv-countdown');if(box)box.innerHTML=vals.map((v,i)=>`<div class="sv-count-cell"><b>${v}</b><small>${['HARI','JAM','MENIT','DETIK'][i]}</small></div>`).join('');const label=document.getElementById('sv-count-label');if(label)label.textContent=now>=target?'SELAMAT DATANG DI TAHUN 2027':'HITUNG MUNDUR MENUJU TAHUN BARU';if(now>=target)celebrate();}
function celebrate(){if(celebrationShown)return;try{if(localStorage.getItem('sv-newyear-2027-shown')==='1'){celebrationShown=true;return}localStorage.setItem('sv-newyear-2027-shown','1')}catch(e){}celebrationShown=true;let overlay=document.getElementById('sv-newyear-overlay');if(!overlay){overlay=el('div');overlay.id='sv-newyear-overlay';overlay.innerHTML='<div class="sv-newyear-box"><div class="sv-fireworks">🎆 ✨ 🎇</div><h2>Selamat Tahun Baru 2027!</h2><p>Semoga setiap ide menjadi cerita hebat dan setiap cerita membuka semesta baru. Terima kasih telah berkarya bersama STORYVERSE AI.</p><button class="btn" id="sv-newyear-close">MULAI PETUALANGAN</button></div>';document.body.append(overlay);overlay.querySelector('button').addEventListener('click',()=>overlay.classList.remove('show'))}overlay.classList.add('show');}
function snow(){if(document.getElementById('sv-snow-layer'))return;const layer=el('div');layer.id='sv-snow-layer';const count=window.matchMedia('(prefers-reduced-motion: reduce)').matches?0:38;for(let i=0;i<count;i++){const f=el('span','sv-flake',i%4===0?'✦':'❄');f.style.left=(Math.random()*100)+'%';f.style.fontSize=(7+Math.random()*12)+'px';f.style.animationDuration=(7+Math.random()*12)+'s';f.style.animationDelay=(-Math.random()*18)+'s';f.style.setProperty('--drift',(Math.random()*100-50)+'px');layer.append(f)}document.body.append(layer)}

const v6Chars = [
 {id:'crimson-empress',no:'02',name:'Christmas Crimson Empress',role:'Ratu',element:'Api Natal',from:'Istana Merah',bio:'Penguasa istana bersalju yang memerintah dengan pita merah dan senyum dingin.'},
 {id:'frost-prince',no:'03',name:'Cyber Frost Prince',role:'Pangeran',element:'Es Digital',from:'Menara Kristal',bio:'Pewaris takhta es yang lebih suka membaca kode daripada mahkota.'},
 {id:'aurora-witch',no:'04',name:'Aurora Christmas Witch',role:'Penyihir',element:'Cahaya Aurora',from:'Hutan Utara',bio:'Penyihir pengembara yang menyimpan cahaya utara di dalam bola salju.'},
 {id:'celestial-guardian',no:'05',name:'Celestial Christmas Guardian',role:'Pelindung',element:'Cahaya Surgawi',from:'Gerbang Bintang',bio:'Penjaga gerbang langit bermahkota cahaya bagi mereka yang tersesat.'},
 {id:'crimson-blade',no:'06',name:'Crimson Blade Guardian',role:'Ksatria',element:'Api',from:'Benteng Merah',bio:'Ksatria berjubah bulu dengan rantai emas yang menyala.'},
 {id:'pink-nova',no:'07',name:'Pink Nova Christmas Idol',role:'Idola',element:'Bintang',from:'Panggung Nova',bio:'Idola paling bersinar di kota dengan konser malam Natal penuh cahaya.'},
 {id:'azure-dragon',no:'08',name:'Azure Dragon Frost',role:'Penunggang Naga',element:'Es',from:'Puncak Biru',bio:'Penunggang naga es yang berpatroli di atas menara kota.'},
 {id:'amethyst-phoenix',no:'09',name:'Amethyst Phoenix Empress',role:'Ratu',element:'Api Phoenix',from:'Langit Ungu',bio:'Ratu yang bangkit setiap pergantian tahun bersama phoenix-nya.'},
 {id:'eternal-snow-queen',no:'10',name:'Eternal Snow Queen',role:'Ratu',element:'Salju Abadi',from:'Istana Biru',bio:'Ratu salju abadi dengan mawar biru yang tak pernah layu.'}
];

let v6HeroIndex = 0;
let v6HeroTimer = null;

function addV6Hero(){
 const home = document.getElementById('home');
 const oldHero = home && home.querySelector('.v7-welcome');
 if(!home || !oldHero) return;

 const hero = el('section','sv-v6-hero');
 hero.id = 'sv-v6-hero';
 hero.innerHTML = `
  <div class="sv-v6-slides"></div>
  <div class="sv-v6-hero-shade"></div>
  <div class="sv-v6-hero-top">
   <span>❄ CHRISTMAS CYBER 2027</span>
   <b id="svV6HeroIndex">02 / 10</b>
  </div>
  <div class="sv-v6-hero-content">
   <small id="svV6HeroRole">RATU · API NATAL</small>
   <h1 id="svV6HeroName">Christmas Crimson Empress</h1>
   <p id="svV6HeroBio"></p>
   <div class="sv-v6-hero-actions">
    <button type="button" id="svV6HeroStory">✦ MULAI CERITA</button>
    <button type="button" id="svV6HeroProfile">LIHAT PROFIL</button>
   </div>
   <div class="sv-v6-hero-bars"></div>
  </div>`;
 oldHero.replaceWith(hero);

 const slides = hero.querySelector('.sv-v6-slides');
 const bars = hero.querySelector('.sv-v6-hero-bars');

 v6Chars.forEach((ch,i)=>{
  const slide = el('div','sv-v6-slide');
  const imgNode = document.createElement('img');
  imgNode.src = 'v6-art/'+ch.id+'-lg.jpg';
  imgNode.alt = ch.name;
  imgNode.loading = i === 0 ? 'eager' : 'lazy';
  slide.append(imgNode);
  slides.append(slide);

  const bar = document.createElement('button');
  bar.type = 'button';
  bar.setAttribute('aria-label','Tampilkan '+ch.name);
  bar.addEventListener('click',()=>setV6Hero(i));
  bars.append(bar);
 });

 const profile = el('div');
 profile.id = 'sv-v6-profile';
 profile.innerHTML = `
  <div class="sv-v6-profile-box" role="dialog" aria-modal="true" aria-label="Profil karakter">
   <button type="button" class="sv-v6-profile-close" aria-label="Tutup">×</button>
   <img id="svV6ProfileImage" alt="">
   <div class="sv-v6-profile-info">
    <small id="svV6ProfileNo"></small>
    <h2 id="svV6ProfileName"></h2>
    <p id="svV6ProfileBio"></p>
    <div id="svV6ProfileMeta"></div>
   </div>
  </div>`;
 document.body.append(profile);

 profile.addEventListener('click',e=>{
  if(e.target === profile || e.target.closest('.sv-v6-profile-close'))
   profile.classList.remove('show');
 });

 document.getElementById('svV6HeroStory').addEventListener('click',()=>{
  clearTimeout(v6HeroTimer);
  if(typeof window.showPage === 'function') window.showPage('generator');
 });

 document.getElementById('svV6HeroProfile').addEventListener('click',openV6Profile);

 let startX = null;
 hero.addEventListener('touchstart',e=>{
  startX=e.touches[0].clientX;
 },{passive:true});
 hero.addEventListener('touchend',e=>{
  if(startX===null)return;
  const delta=e.changedTouches[0].clientX-startX;
  if(Math.abs(delta)>40)setV6Hero(v6HeroIndex+(delta<0?1:-1));
  startX=null;
 },{passive:true});

 setV6Hero(0);
}

function setV6Hero(index){
 const hero=document.getElementById('sv-v6-hero');
 if(!hero)return;
 v6HeroIndex=(index+v6Chars.length)%v6Chars.length;
 const ch=v6Chars[v6HeroIndex];

 hero.querySelectorAll('.sv-v6-slide').forEach((node,i)=>{
  node.classList.toggle('active',i===v6HeroIndex);
 });
 hero.querySelectorAll('.sv-v6-hero-bars button').forEach((node,i)=>{
  node.classList.toggle('active',i===v6HeroIndex);
 });

 document.getElementById('svV6HeroIndex').textContent=ch.no+' / 10';
 document.getElementById('svV6HeroRole').textContent=ch.role+' · '+ch.element;
 document.getElementById('svV6HeroName').textContent=ch.name;
 document.getElementById('svV6HeroBio').textContent=ch.bio;

 clearTimeout(v6HeroTimer);
 if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  v6HeroTimer=setTimeout(()=>setV6Hero(v6HeroIndex+1),6000);
 }
}

function openV6Profile(){
 const ch=v6Chars[v6HeroIndex];
 const modal=document.getElementById('sv-v6-profile');
 if(!ch||!modal)return;
 document.getElementById('svV6ProfileImage').src='v6-art/'+ch.id+'-lg.jpg';
 document.getElementById('svV6ProfileImage').alt=ch.name;
 document.getElementById('svV6ProfileNo').textContent='KARAKTER '+ch.no+' · CHRISTMAS CYBER';
 document.getElementById('svV6ProfileName').textContent=ch.name;
 document.getElementById('svV6ProfileBio').textContent=ch.bio;
 document.getElementById('svV6ProfileMeta').textContent=ch.role+' • '+ch.element+' • '+ch.from;
 modal.classList.add('show');
}

function init(){addV6Hero();addCharacterWall();snow();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
