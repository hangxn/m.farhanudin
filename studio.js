(() => {
  const $ = id => document.getElementById(id);
  const quiet = matchMedia('(prefers-reduced-motion: reduce)');
  const clock = new Intl.DateTimeFormat('id-ID', {timeZone:'Asia/Jakarta',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
  function tick(){ $('wib').textContent = clock.format(new Date())+' WIB'; }
  tick(); setInterval(tick, 15000);
  const name = $('magnetic');
  const surname = name.querySelector('.row:last-child');
  function fitName(){
    name.style.fontSize = '';
    const width = [...surname.children].reduce((sum,letter) => sum + parseFloat(getComputedStyle(letter).width),0);
    if(width > name.clientWidth * .98) name.style.fontSize = (parseFloat(getComputedStyle(name).fontSize) * name.clientWidth * .98 / width)+'px';
  }
  fitName();
  document.fonts.ready.then(fitName);
  window.addEventListener('resize',fitName);
  let look = 0;
  $('remix').onclick = () => {
    look = (look + 1) % 3;
    const panel = $('printArt').parentElement;
    panel.dataset.look = look;
    $('edition').textContent = '0'+(look+1);
    if (!quiet.matches) panel.animate([{transform:'rotate(-6deg) scale(.94)'},{transform:'rotate(2deg)'},{transform:'none'}], {duration:390});
  };
  const projects = [...document.querySelectorAll('#project .card')].map(card => ({
    url: (card.matches('a') ? card : card.querySelector('a'))?.href,
    image: card.querySelector('img'),
    title:card.querySelector('h3,h4,.title')?.textContent.trim(),
    description:card.querySelector('p')?.textContent.trim()
  })).filter(item => item.url && item.image);
  const dialog = $('reel');
  if (!projects.length || !dialog.showModal) return;
  $('showcase').hidden = false;
  let index = 0, start;
  function show(step) {
    index = (index + step + projects.length) % projects.length;
    const project = projects[index];
    $('position').textContent = `${index+1} / ${projects.length}`;
    $('preview').src = project.image.src;
    $('preview').alt = project.image.alt;
    $('reelTitle').textContent = project.title || project.image.alt;
    $('summary').textContent = project.description || '';
    $('visit').href = project.url;
    if (!quiet.matches) $('preview').animate([{opacity:.4,transform:`translateX(${step*12}px)`},{opacity:1,transform:'none'}],200);
  }
  $('showcase').onclick = () => {dialog.showModal();show(0)};
  $('exitReel').onclick = () => dialog.close();
  $('prevReel').onclick = () => show(-1);
  $('nextReel').onclick = () => show(1);
  dialog.onkeydown = e => {
    if (e.key==='ArrowLeft') show(-1);
    if (e.key==='ArrowRight') show(1);
  };
  $('preview').onpointerdown = e => {start=e.clientX; e.currentTarget.setPointerCapture(e.pointerId)};
  $('preview').ondragstart = () => false;
  $('preview').onpointerup = e => {if(Math.abs(start-e.clientX)>45) show(Math.sign(start-e.clientX))};
})();
