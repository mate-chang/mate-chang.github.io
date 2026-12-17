/* M.A.T.E. Lab - shared header, footer and media for every page */
{
/* Images still served from Wix. scripts/localize_media.py downloads them into
   assets/media/wix/ and rewrites this table, so the site no longer depends on Wix. */
const W='https://static.wixstatic.com/media/';
const MEDIA={
 logo:W+'4fbab6_77686caeb14e4e57b6efb0b6c39ffc43~mv2.png',
 pi:W+'4fbab6_f018b163e53a41cbb3a3c2163050dccc~mv2.png',
 m_choi_haneul:W+'4fbab6_54c5a5802f45459e8fbccc8f5f492e1a~mv2.jpg',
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
const NAV=[['index.html','Home'],['research.html','Research Library'],['pi.html','About P.I.'],['members.html','Members'],['gallery.html','Gallery'],['news.html','News']];
const here=(location.pathname.split('/').pop()||'index.html');
const h=document.getElementById('site-h');
if(h){h.className='sh';h.innerHTML=`<div class="wrap"><a class="logo" href="index.html"><img src="${MEDIA.logo}" alt="M.A.T.E. Lab" width="86" height="40"></a>
<button aria-expanded="false" aria-controls="nav">Menu</button>
<nav id="nav" aria-label="Main">${NAV.map(([u,t])=>`<a href="${u}"${u==here?' class="on" aria-current="page"':''}>${t}</a>`).join('')}</nav></div>`;
const b=h.querySelector('button'),n=h.querySelector('nav');b.addEventListener('click',()=>{const o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)})}
const f=document.getElementById('site-f');
if(f){f.className='sf';f.innerHTML=`<div class="wrap">
<div><b>M.A.T.E. Lab</b>Materials Analysis using Transmission Electron-microscopy<br>Korea Institute of Science and Technology (KIST)</div>
<div><b>Visit</b>L3424, 5 Hwarang-ro 14-gil, Seongbuk-gu,<br>Seoul 02792, Republic of Korea</div>
<div><b>Contact</b>P.I. Dr. Hye Jung Chang: <a href="mailto:almacore@kist.re.kr">almacore@kist.re.kr</a><br>Student representative: <a href="mailto:choi17@kist.re.kr">choi17@kist.re.kr</a></div>
<div class="cp">© ${new Date().getFullYear()} M.A.T.E. Lab, KIST. Images are the lab’s own TEM data unless noted.</div></div>`}
/* any <img data-m="key"> gets its source from MEDIA */
document.querySelectorAll('img[data-m]').forEach(i=>{i.src=MEDIA[i.dataset.m]||''});
}
