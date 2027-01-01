const $ = s => document.querySelector(s);
const tabs = ['about', 'gallery', 'versions'];
function show() {
  const tab = tabs.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'about';
  tabs.forEach(t => {
    $('#' + t).hidden = t !== tab;
    $(`[data-tab=${t}]`).setAttribute('aria-current', t === tab);
  });
}
document.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => location.hash = b.dataset.tab);
addEventListener('hashchange', show);
show();

const get = url => fetch(url, { cache: 'no-cache' }).then(r => { if (!r.ok) throw Error(url); return r; });
const UI = {
  th: { about: 'รายละเอียด', gallery: 'รูปภาพ', versions: 'เวอร์ชัน', game: 'เวอร์ชันเกม', platform: 'แพลตฟอร์ม', need: 'ต้องเปิด', dl: 'ดาวน์โหลด', fail: 'โหลดข้อมูลไม่สำเร็จ ตรวจ content.json แล้วรีเฟรชหน้า' },
  en: { about: 'Description', gallery: 'Gallery', versions: 'Versions', game: 'Game version', platform: 'Platform', need: 'Required', dl: 'Download', fail: 'Could not load the page. Check content.json and refresh.' }
};
let lang = navigator.language.startsWith('th') ? 'th' : 'en';
try { lang = localStorage.getItem('lang') || lang; } catch {}
const q = new URLSearchParams(location.search).get('lang');
if (UI[q]) lang = q;
if (!UI[lang]) lang = 'en';
const tr = v => typeof v === 'string' ? v : v[lang];

async function render() {
  const want = lang;
  document.documentElement.lang = lang;
  $('#lang').textContent = lang === 'th' ? 'EN' : 'ไทย';
  document.querySelectorAll('[data-i]').forEach(e => e.textContent = UI[lang][e.dataset.i]);
  try {
    const [c, md] = await Promise.all([get('content.json').then(r => r.json()), get(`description.${want}.md`).then(r => r.text())]);
    if (want !== lang) return;
    document.title = c.name;
    $('#name').textContent = c.name;
    $('#summary').textContent = tr(c.summary);
    $('#game').textContent = c.game;
    $('#tags').innerHTML = c.tags.map(t => `<li>${tr(t)}</li>`).join('');
    const v0 = c.versions[0];
    $('#dl').href = v0.file;
    $('#dl').download = '';
    $('#dl').textContent = `${UI[lang].dl} v${v0.version}`;
    $('#about').innerHTML = marked.parse(md);
    $('#gallery').innerHTML = c.gallery.map(g => `<figure><img src="${g.src}" alt="${tr(g.title)}" loading="lazy"><figcaption>${tr(g.title)}</figcaption></figure>`).join('');
    $('#versions').innerHTML = c.versions.map(v => `<div class="row"><div><b>v${v.version}</b> <small>${v.date}</small><br>${tr(v.note)}</div><a class="btn" href="${v.file}" download>${UI[lang].dl}</a></div>`).join('');
  } catch { $('#about').textContent = UI[lang].fail; }
}
$('#lang').onclick = () => {
  lang = lang === 'th' ? 'en' : 'th';
  try { localStorage.setItem('lang', lang); } catch {}
  render();
};
render();

const zoom = $('#zoom');
document.addEventListener('click', e => {
  if (e.target.matches('main img')) { zoom.firstElementChild.src = e.target.src; zoom.showModal(); }
});
zoom.onclick = () => zoom.close();
