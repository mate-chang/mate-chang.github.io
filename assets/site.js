/* M.A.T.E. Lab - shared header, footer and media for every page */
{
/* Images still served from Wix. scripts/localize_media.py downloads them into
   assets/media/wix/ and rewrites this table, so the site no longer depends on Wix. */
const W='https://static.wixstatic.com/media/';
const MEDIA={
 logo:W+'4fbab6_77686caeb14e4e57b6efb0b6c39ffc43~mv2.png',
 pi:W+'4fbab6_f018b163e53a41cbb3a3c2163050dccc~mv2.png',
 m_yi_hyeonhee:'assets/media/m_yi_hyeonhee.webp',m_kim_dongho:'assets/media/m_kim_dongho.webp',m_choi_haneul:W+'4fbab6_54c5a5802f45459e8fbccc8f5f492e1a~mv2.jpg',
 m_choi_jinhyeong:W+'4fbab6_7957e663dbed4379b7ffdd6be7bb7540~mv2.png',
 m_mansha:W+'4fbab6_73da01b09e10456a801cb4e91ff0ae0c~mv2.png',
 g_lao_sto:W+'4fbab6_7bdfc06974b44815b17db0c60eba2ab9~mv2.jpg',
 g_graphene:W+'4fbab6_c9e14cc3c4a5469797f4fe5718150ac8~mv2.jpg',
 g_ndfeb:W+'4fbab6_d28e3fa8ebec4a82a904c5e0f0092124~mv2.jpg',
 g_hea:W+'4fbab6_d6518acb9bfd4de0acdf252d28a5793c~mv2.jpg',
 g_bi2te3:W+'4fbab6_2ad81a7fb6934824a1f37a2b4fcd1e4b~mv2.jpg',
 g_nano:W+'4fbab6_db1e2eb72ec24a579ec1009b020eb52d~mv2.jpg'
};
window.MEDIA=MEDIA;
const BUILD=70; // bump with every publish so menu links skip stale cached pages
const NAV=[['index.html','Home'],['research.html','Research Library'],['people.html','People'],['gallery.html','Gallery'],['news.html','News']];
const here=(location.pathname.split('/').pop()||'index.html');
const h=document.getElementById('site-h');
const SUN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const MOON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
const root=document.documentElement;
const theme=()=>root.dataset.theme=='dark'?'dark':'light';
if(h){h.className='sh';h.innerHTML=`<div class="wrap"><a class="logo" href="index.html" aria-label="M.A.T.E. Lab home"><img src="${MEDIA.logo}" alt="" width="108" height="50"><span><b>M.A.T.E. Lab</b><small>Materials Analysis using Transmission Electron-microscopy</small></span></a>
<nav id="nav" aria-label="Main">${NAV.map(([u,t])=>`<a href="${u}?v=${BUILD}"${u==here?' class="on" aria-current="page"':''}>${t}</a>`).join('')}</nav>
<button class="lg" type="button" lang="ko" aria-label="한국어로 보기">한국어</button>
<button class="tg" id="tg" type="button"></button>
<button class="mn" type="button" aria-expanded="false" aria-controls="nav">Menu</button></div>`;
const tg=h.querySelector('.tg');
const paint=()=>{const d=theme()=='dark';tg.innerHTML=d?SUN:MOON;tg.setAttribute('aria-label',d?'Switch to light background':'Switch to dark background');tg.title=tg.getAttribute('aria-label')};
paint();
tg.addEventListener('click',()=>{root.dataset.theme=theme()=='dark'?'light':'dark';try{localStorage.setItem('theme',root.dataset.theme)}catch(e){}paint()});
const b=h.querySelector('.mn'),n=h.querySelector('nav');b.addEventListener('click',()=>{const o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)})}
const f=document.getElementById('site-f');
if(f){f.className='sf';f.innerHTML=`<div class="wrap">
<div><b>M.A.T.E. Lab</b>Materials Analysis using Transmission Electron-microscopy<br>Korea Institute of Science and Technology (KIST)</div>
<div><b>Visit</b>L3424, 5 Hwarang-ro 14-gil, Seongbuk-gu,<br>Seoul 02792, Republic of Korea</div>
<div><b>Contact</b>P.I. Dr. Hye Jung Chang: <a href="mailto:almacore@kist.re.kr">almacore@kist.re.kr</a><br>Student representative: <a href="mailto:choi17@kist.re.kr">choi17@kist.re.kr</a></div>
<div class="cp">© ${new Date().getFullYear()} M.A.T.E. Lab, KIST. Images are the lab’s own TEM data unless noted.</div></div>`}
/* any <img data-m="key"> gets its source from MEDIA */
document.querySelectorAll('img[data-m]').forEach(i=>{i.src=MEDIA[i.dataset.m]||''});
}
/* Korean translation layer (assets/i18n.js) */
(function(){const s=document.createElement('script');s.src='assets/i18n.js?v=70';document.head.appendChild(s)})();
