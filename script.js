<!-- FILE: script.js -->
// Shared site script for LenzBoss multi-page site
const PIXIE_ALBUMS = [
  {
    id: 'iyanufinal',
    title: 'IYÁNU Final',
    desc: 'IYÁNU Final — event gallery',
    url: 'https://lenzbossstudios.pixieset.com/guestlogin/iyanufinal/?return=%2Fiyanufinal%2F',
    thumb: '' // replace with direct image URL when available
  },
  {
    id: 'fbcmowehymnfiesta',
    title: 'FBC Mowe — Hymn Fiesta',
    desc: 'Hymn Fiesta — event gallery',
    url: 'https://lenzbossstudios.pixieset.com/guestlogin/fbcmowehymnfiesta/?return=%2Ffbcmowehymnfiesta%2F',
    thumb: ''
  },
  {
    id: 'prettymama',
    title: 'Pretty Mama',
    desc: 'Portrait session — Pretty Mama',
    url: 'https://lenzbossstudios.pixieset.com/guestlogin/prettymama/?return=%2Fprettymama%2F',
    thumb: ''
  }
];

const CREW = [
  {
    name: 'Oyewole "LenzBoss" Oyekola',
    role: 'Lead Photographer & Founder',
    whatsapp: '+2348000000000',
    instagram: 'lenzboss',
    facebook: 'LenzBoss Studios',
    photo: ''
  },
  {
    name: 'Aunty Lola',
    role: 'Client Relations & Styling',
    whatsapp: '+2348000000001',
    instagram: '',
    facebook: '',
    photo: ''
  }
];

function createAlbumCard(a){
  const card = document.createElement('article');
  card.className = 'card';
  const thumb = document.createElement('div'); thumb.className='thumb';
  if(a.thumb){
    const img = document.createElement('img'); img.src = a.thumb; img.alt = a.title;
    thumb.appendChild(img);
  } else {
    // Placeholder visual using title
    thumb.innerHTML = `<div style="padding:12px;color:var(--gold);font-weight:800">${a.title}</div>`;
  }
  const h = document.createElement('h3'); h.textContent = a.title;
  const p = document.createElement('p'); p.textContent = a.desc;
  const link = document.createElement('a'); link.href = a.url; link.target='_blank'; link.rel='noopener';
  link.appendChild(thumb);
  link.appendChild(h);
  link.appendChild(p);
  card.appendChild(link);
  return card;
}

function populateHomeFeatured(){
  const f = document.getElementById('featuredGrid');
  if(!f) return;
  PIXIE_ALBUMS.forEach(a=> f.appendChild(createAlbumCard(a)));
}

function populateAlbums(){
  const g = document.getElementById('albumsGrid');
  if(!g) return;
  PIXIE_ALBUMS.forEach(a=> g.appendChild(createAlbumCard(a)));
}

function populateCrew(){
  const cg = document.getElementById('crewGrid');
  if(!cg) return;
  CREW.forEach(c=>{
    const card = document.createElement('div'); card.className='crew-card';
    const photo = document.createElement('div'); photo.className='crew-photo';
    photo.textContent = c.photo ? '' : c.name.split(' ')[0];
    if(c.photo){
      const img = document.createElement('img'); img.src=c.photo; img.alt=c.name; img.style.width='100%'; img.style.height='100%'; img.style.objectFit='cover'; photo.innerHTML=''; photo.appendChild(img);
    }
    const h = document.createElement('h3'); h.textContent = c.name;
    const r = document.createElement('p'); r.textContent = c.role;
    const contacts = document.createElement('p');
    contacts.className='muted';
    let parts = [];
    if(c.instagram) parts.push(`<a href="https://instagram.com/${c.instagram}" target="_blank" rel="noopener">@${c.instagram}</a>`);
    if(c.facebook) parts.push(`<span>${c.facebook}</span>`);
    if(c.whatsapp) parts.push(`<a href="https://wa.me/${c.whatsapp.replace(/\D/g,'')}" target="_blank" rel="noopener">WhatsApp</a>`);
    contacts.innerHTML = parts.join(' · ');
    card.appendChild(photo);
    card.appendChild(h);
    card.appendChild(r);
    card.appendChild(contacts);
    cg.appendChild(card);
  });
}

// Local comments for comments page
const COMMENTS_KEY = 'lenzboss_local_comments_v1';
function loadLocalComments(){
  const wrap = document.getElementById('localComments'); if(!wrap) return;
  const data = JSON.parse(localStorage.getItem(COMMENTS_KEY) || '[]');
  wrap.innerHTML='';
  data.slice().reverse().forEach(c=>{
    const el = document.createElement('div'); el.className='comment';
    el.innerHTML = `<strong>${escapeHtml(c.name)}</strong> <small class="muted">- ${new Date(c.time).toLocaleString()}</small><p>${escapeHtml(c.message)}</p>`;
    wrap.appendChild(el);
  });
}
function escapeHtml(s){ return String(s||'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'); }

function handleCommentForm(){
  const form = document.getElementById('commentFormLocal'); if(!form) return;
  form.addEventListener('submit', e=>{
    e.preventDefault();
    const name = document.getElementById('cname').value.trim();
    const phone = document.getElementById('cphone').value.trim();
    const message = document.getElementById('cmessage').value.trim();
    if(!name||!message) return alert('Please provide your name and a message.');
    const data = JSON.parse(localStorage.getItem(COMMENTS_KEY) || '[]');
    data.push({name,phone,message,time:Date.now()});
    localStorage.setItem(COMMENTS_KEY, JSON.stringify(data));
    form.reset();
    loadLocalComments();
    alert('Thanks — your message was saved locally on this device.');
  });
  const clr = document.getElementById('clearLocal');
  if(clr) clr.addEventListener('click', ()=>{ if(confirm('Clear local messages?')){ localStorage.removeItem(COMMENTS_KEY); loadLocalComments(); }});
}

// Footer year
function setYears(){
  const y = new Date().getFullYear();
  ['yr','yr2','yr3','yr4'].forEach(id=>{ const el=document.getElementById(id); if(el) el.textContent=y; });
}

// Initialization
document.addEventListener('DOMContentLoaded', ()=>{
  populateHomeFeatured();
  populateAlbums();
  populateCrew();
  loadLocalComments();
  handleCommentForm();
  setYears();
});