const menu=document.querySelector('.menu');const links=document.querySelector('.links');if(menu&&links){menu.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.textContent=open?'×':'☰';menu.setAttribute('aria-expanded',String(open));});links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');menu.textContent='☰';menu.setAttribute('aria-expanded','false')}));}document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
// Rotating role text on the home page
const typing = document.querySelector('[data-typing]');
if (typing && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const words = typing.dataset.typing.split(',').map(word => word.trim());
  let wordIndex = 0, charIndex = words[0].length, deleting = false;
  const typeNext = () => {
    const current = words[wordIndex];
    if (!deleting) {
      charIndex++;
      typing.textContent = current.slice(0, charIndex);
      if (charIndex >= current.length) {
        deleting = true;
        setTimeout(typeNext, 1250);
        return;
      }
    } else {
      charIndex--;
      typing.textContent = current.slice(0, charIndex);
      if (charIndex <= 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
      }
    }
    setTimeout(typeNext, deleting ? 45 : 85);
  };
  setTimeout(typeNext, 1300);
}
