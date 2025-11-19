// Basic interactions: hero autoplay + controls, nav toggle, quickview modal

document.addEventListener('DOMContentLoaded', function () {
  // HERO SLIDER
  const slides = Array.from(document.querySelectorAll('.hero .slide'));
  const nextBtn = document.querySelector('.hero-next');
  const prevBtn = document.querySelector('.hero-prev');
  const dotsWrap = document.getElementById('hero-dots');
  let current = 0;
  let autoplay = true;
  let timer = null;

  // create dots
  slides.forEach((s, i) => {
    const b = document.createElement('button');
    b.className = i === 0 ? 'active' : '';
    b.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(b);
  });

  function show(i){
    slides.forEach((s, idx) => {
      s.classList.toggle('active', idx === i);
    });
    Array.from(dotsWrap.children).forEach((d, idx) => d.classList.toggle('active', idx === i));
  }

  function goTo(i){
    current = (i + slides.length) % slides.length;
    show(current);
    resetTimer();
  }

  function next(){ goTo(current + 1) }
  function prev(){ goTo(current - 1) }

  nextBtn.addEventListener('click', next);
  prevBtn.addEventListener('click', prev);

  function startAuto(){
    timer = setInterval(() => next(), 4500);
  }
  function resetTimer(){
    clearInterval(timer);
    if (autoplay) startAuto();
  }
  startAuto();

  // NAV TOGGLE (mobile)
  const btnMenu = document.getElementById('btn-menu');
  const mainNav = document.getElementById('main-nav');
  btnMenu.addEventListener('click', () => {
    mainNav.classList.toggle('open');
    if(mainNav.classList.contains('open')){
      mainNav.style.display = 'block';
    } else {
      mainNav.style.display = '';
    }
  });

  // QUICK VIEW MODAL
  const modal = document.getElementById('modal');
  const modalClose = document.getElementById('modal-close');
  const modalClose2 = document.getElementById('modal-close-2');
  const modalTitle = document.getElementById('modal-title');
  const modalMedia = document.querySelector('.modal-media');
  const modalPrice = document.querySelector('.modal-price');

  document.querySelectorAll('.quickview').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const title = btn.dataset.title || 'Product';
      const img = btn.dataset.img || '';
      modalTitle.textContent = title;
      modalMedia.style.backgroundImage = `url('${img}')`;
      modalPrice.textContent = btn.closest('.card').querySelector('.price')?.textContent || 'Rp 0';
      modal.classList.add('show');
      modal.setAttribute('aria-hidden','false');
    });
  });

  function closeModal(){
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden','true');
  }

  modalClose.addEventListener('click', closeModal);
  modalClose2 && modalClose2.addEventListener('click', closeModal);
  modal.addEventListener('click', (ev) => {
    if(ev.target === modal) closeModal();
  });
});
