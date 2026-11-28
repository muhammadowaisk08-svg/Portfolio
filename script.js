const menu = document.querySelector('.menu');
const links = document.querySelector('.links');
const theme = document.querySelector('.theme');

menu?.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  menu.setAttribute('aria-expanded', open ? 'true' : 'false');
});

links?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    links.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  });
});

function setTheme(isLight) {
  document.body.classList.toggle('light', isLight);
  theme.textContent = isLight ? '☾' : '☀';
  theme.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
}

try {
  setTheme(localStorage.getItem('owais-theme') === 'light');
} catch (e) {}

theme?.addEventListener('click', () => {
  const isLight = !document.body.classList.contains('light');
  setTheme(isLight);
  try {
    localStorage.setItem('owais-theme', isLight ? 'light' : 'dark');
  } catch (e) {}
});

if ('IntersectionObserver' in window) {
  document.body.classList.add('js');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

const projects = {
  shop: {
    title: 'Forma Store — E-Commerce Website',
    text: 'A modern e-commerce website concept with a clean homepage, structured product sections and a user-friendly shopping interface designed for responsive viewing.',
    image: 'assets/shop.svg'
  },
  dashboard: {
    title: 'Pulse Dashboard — UI/UX Concept',
    text: 'A dashboard and analytics interface concept focused on clarity, card-based layout, easy information access and a polished visual experience.',
    image: 'assets/dashboard.svg'
  },
  travel: {title: 'Horizon — Travel Website', text: 'A destination discovery concept with editorial typography, scenic artwork and a simple booking search interface.', image: "assets/travel.svg"},
  finance: {title: 'Nova — Banking App', text: 'A mobile banking interface concept with a balance overview, quick actions and transaction history.', image: "assets/finance.svg"},
  studio: {title: 'Studio North — Creative Agency', text: 'A modern agency landing page concept using expressive typography, modular case studies and a clear contact call to action.', image: "assets/studio.svg"}
};

const dialog = document.getElementById('detail');
const detailImg = document.getElementById('detail-img');
const detailTitle = document.getElementById('detail-title');
const detailText = document.getElementById('detail-text');
const closeBtn = document.querySelector('.close');

document.querySelectorAll('[data-project]').forEach(button => {
  button.addEventListener('click', () => {
    const key = button.dataset.project;
    const project = projects[key];
    if (!project || !dialog) return;
    detailImg.src = project.image;
    detailTitle.textContent = project.title;
    detailText.textContent = project.text;
    dialog.showModal();
  });
});

closeBtn?.addEventListener('click', () => dialog.close());
dialog?.addEventListener('click', (e) => {
  if (e.target === dialog) dialog.close();
});

document.getElementById('year').textContent = new Date().getFullYear();

const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.links a[href^="#"]');
window.addEventListener('scroll', () => {
  const current = [...sections].find(section => {
    const top = window.scrollY;
    return top >= section.offsetTop - 140 && top < section.offsetTop + section.offsetHeight - 140;
  });
  navLinks.forEach(link => link.classList.toggle('active', current && link.getAttribute('href') === `#${current.id}`));
}, { passive: true });

const typedText = document.getElementById('typed-text');
const roles = ['Front-End Web Developer', 'UI/UX Designer', 'Responsive Website Creator', 'Creative Web Designer'];
let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  if (!typedText) return;
  const current = roles[roleIndex];

  if (!deleting) {
    typedText.textContent = current.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1200);
      return;
    }
  } else {
    typedText.textContent = current.slice(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  setTimeout(typeLoop, deleting ? 45 : 80);
}

typeLoop();

// Native smooth scrolling, staggered entrance animations and scroll progress.
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const progress = document.createElement('div');
progress.className = 'scroll-progress';
progress.setAttribute('aria-hidden','true');
document.body.append(progress);
const topButton = document.createElement('button');
topButton.className = 'back-top';
topButton.textContent = '↑';
topButton.setAttribute('aria-label','Back to top');
document.body.append(topButton);
topButton.addEventListener('click',()=>window.scrollTo({top:0,behavior:reduceMotion.matches?'instant':'smooth'}));
let scrollQueued = false;
function paintScroll(){const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.width=(max>0?Math.min(100,Math.max(0,window.scrollY/max*100)):0)+'%';topButton.classList.toggle('show',window.scrollY>500);scrollQueued=false;}
window.addEventListener('scroll',()=>{if(!scrollQueued){scrollQueued=true;requestAnimationFrame(paintScroll)}},{passive:true});
window.addEventListener('resize',paintScroll);paintScroll();
if('IntersectionObserver' in window && !reduceMotion.matches){
 const staggerObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('in-view');staggerObserver.unobserve(entry.target)}})},{threshold:.08});
 document.querySelectorAll('.services,.projects,.stats-grid,.timeline,.skills-grid,.skill-column').forEach(group=>{Array.from(group.children).forEach((item,index)=>{item.classList.add('scroll-item');item.style.setProperty('--delay',Math.min(index*90,270)+'ms');staggerObserver.observe(item)})});
}
