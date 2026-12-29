const PAGES = ['home','portfolio','services','about','contact'];
const TITLES = {home:'Nova — Web & Product Designer',portfolio:'Portfolio — Nova',services:'Services — Nova',
  about:'About — Nova',contact:'Contact — Nova'};
function showPage(id, push){
  if(!PAGES.includes(id)) id = 'home';
  document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active', p.id===id));
  document.querySelectorAll('.nav-link,.nav-cta').forEach(b=>{
    if(b.dataset.page===id) b.setAttribute('aria-current','page'); else b.removeAttribute('aria-current');
  });
  document.body.dataset.bg = (id==='about'||id==='services'||id==='portfolio') ? 'slate' : 'black';
  document.title = TITLES[id];
  window.scrollTo(0,0);
  if(push !== false) history.replaceState(null,'','#'+id);
}
document.querySelectorAll('[data-goto]').forEach(el=>{
  el.addEventListener('click', ()=>showPage(el.dataset.goto));
});
const startId = (location.hash||'#home').slice(1);
showPage(startId, false);
window.addEventListener('hashchange', ()=>{
  showPage((location.hash||'#home').slice(1), false);
});

const PROJECTS = [{"title": "Style Guide in Code", "cat": "Develop Web Apps", "desc": "Translating design tokens into clean, maintainable CSS.", "img": "images/gallery1.jpg"}, {"title": "Brand & UI Design System", "cat": "Graphic Design", "desc": "A shared library of color, type and components to keep the product consistent.", "img": "images/gallery2.jpg"}, {"title": "Travel Booking Concept", "cat": "Design Web Apps", "desc": "A concept site helping remote workers plan their next trip.", "img": "images/gallery3.jpg"}, {"title": "React Storefront Build", "cat": "Develop Web Apps", "desc": "A component-driven storefront built from reusable React patterns.", "img": "images/gallery4.jpg"}, {"title": "Mobile App Wireframes", "cat": "Design Web Apps", "desc": "Early sketches mapping the app's core flows before any pixels were pushed.", "img": "images/gallery5.jpg"}, {"title": "Concept Sketch Sheets", "cat": "Graphic Design", "desc": "Color-coded sketches used to explore layout options quickly.", "img": "images/gallery6.jpg"}, {"title": "UX Flow Sketching", "cat": "Design Web Apps", "desc": "Working through user flows by hand before moving into high-fidelity screens.", "img": "images/gallery7.jpg"}, {"title": "Tablet Prototyping", "cat": "Design Web Apps", "desc": "Sketching and refining layouts directly on a tablet before handoff.", "img": "images/gallery8.jpg"}];
const backdrop = document.getElementById('modalBackdrop');
const modalImg = document.getElementById('modalImg');
const modalCat = document.getElementById('modalCat');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
document.querySelectorAll('.thumb').forEach(t=>{
  t.addEventListener('click', ()=>{
    const p = PROJECTS[+t.dataset.idx];
    modalImg.src = p.img; modalImg.alt = p.title;
    modalCat.textContent = p.cat;
    modalTitle.textContent = p.title; modalDesc.textContent = p.desc;
    backdrop.classList.add('open');
  });
});
function closeModal(){ backdrop.classList.remove('open'); }
document.getElementById('modalClose').addEventListener('click', closeModal);
backdrop.addEventListener('click', e=>{ if(e.target===backdrop) closeModal(); });
document.addEventListener('keydown', e=>{ if(e.key==='Escape') closeModal(); });

document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  const name = document.getElementById('fname').value.trim() || 'there';
  this.outerHTML = '<div class="form-panel"><p class="thanks">Thanks, '+name+' — your message is in. Nova will reply soon.</p></div>';
});