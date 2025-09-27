
(function(){
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  menuToggle && menuToggle.addEventListener('click', ()=>{
    mainNav.classList.toggle('open');
    menuToggle.classList.toggle('is-open');
  });

  const style = document.createElement('style');
  style.innerHTML = '#mainNav.open{display:flex;flex-direction:column;gap:8px;padding:12px}';
  document.head.appendChild(style);

  const previewBtn = document.getElementById('previewBtn');
  const rekamForm = document.getElementById('rekamForm');
  previewBtn && previewBtn.addEventListener('click', ()=>{
    const data = new FormData(rekamForm);
    const pairs = Object.fromEntries(data.entries());
    const txt = `Preview:\nKode Pasien: ${pairs.kode_pasien || '-'}\nTanggal: ${pairs.tanggal_input || '-'}\nKode Nakes: ${pairs.kode_nakes || '-'}\nLingkar Perut: ${pairs.lingkar_perut || '-'}\nGDA: ${pairs.gda || '-'}\nCatatan: ${pairs.catatan || '-'}\n`;
    alert(txt);
  });

  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('inview'); observer.unobserve(e.target); } }); 
  },{threshold:0.12});
  document.querySelectorAll('.slide-up').forEach(el=>observer.observe(el));

  const dateEl = document.getElementById('tanggal_input');
  if(dateEl && !dateEl.value){
    const today = new Date();
    const iso = today.toISOString().split('T')[0];
    dateEl.value = iso;
  }
})();