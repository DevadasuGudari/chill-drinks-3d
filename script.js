const D = [
  { n: 'Coca-Cola', t: 'can', cat: 'Cola', bg: '#c8000f', c: '#e30613', a: '#ffffff', tag: 'Classic cola taste, served ice cold.', p: 40 },
  { n: 'Pepsi', t: 'can', cat: 'Cola', bg: '#0b4fb3', c: '#0a4fc4', a: '#e32934', tag: 'Bold sparkling cola with a crisp finish.', p: 40 },
  { n: 'Sprite', t: 'can', cat: 'Lemon-lime', bg: '#0a9b4a', c: '#13a64a', a: '#f6e500', tag: 'Clear lemon-lime fizz that refreshes fast.', p: 45 },
  { n: 'Fanta', t: 'can', cat: 'Orange', bg: '#ee7600', c: '#ff8a00', a: '#ffffff', tag: 'Fruity orange sparkle in every sip.', p: 40 },
  { n: 'Thums Up', t: 'can', cat: 'Cola', bg: '#2a2a2a', c: '#1b1b1b', a: '#e30613', tag: 'Strong, sharp cola with extra fizz.', p: 40 },
  { n: 'Mountain Dew', t: 'can', cat: 'Citrus', bg: '#5fa31a', c: '#78b82a', a: '#e30613', tag: 'Bright citrus kick with a bold fizz.', p: 40 },
  { n: '7UP', t: 'can', cat: 'Lemon-lime', bg: '#0d8f3f', c: '#14a24a', a: '#e4002b', tag: 'Light, crisp lemon-lime refreshment.', p: 40 },
  { n: 'Limca', t: 'can', cat: 'Lemon-lime', bg: '#9aa800', c: '#b7c400', a: '#ffffff', tag: 'Zesty lemon taste that cools you down.', p: 40 },
  { n: 'Maaza', t: 'can', cat: 'Mango', bg: '#e69500', c: '#f2a100', a: '#d9480f', tag: 'Sweet, juicy mango in every sip.', p: 40 }
];
const LS = (k, v) => { try { return v === undefined ? JSON.parse(localStorage.getItem(k)) : localStorage.setItem(k, JSON.stringify(v)) } catch (e) { return null } };
let idx = 0, cart = LS('cd_cart') || {}, fav = LS('cd_fav') || [], orders = LS('cd_orders') || [], page = 'home', imgs = [], burst = 0, filt = 'All', term = '';
const $ = s => document.querySelector(s);

/* ---------- 3D ---------- */
let R; try { R = new THREE.WebGLRenderer({ canvas: $('#c'), antialias: true, alpha: true }) } catch (e) { }
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(36, 1, .1, 50); cam.position.set(0, .2, 10);
const dl = new THREE.DirectionalLight(0xffffff, 1.1); dl.position.set(3, 5, 6); scene.add(dl, new THREE.AmbientLight(0xffffff, .35));
if (R) {
  R.outputEncoding = THREE.sRGBEncoding; R.toneMapping = THREE.ACESFilmicToneMapping;
  const ec = document.createElement('canvas'); ec.width = 512; ec.height = 256; const eg = ec.getContext('2d');
  const gr = eg.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#dfe6ee'); gr.addColorStop(.5, '#6b7787'); gr.addColorStop(1, '#15181d');
  eg.fillStyle = gr; eg.fillRect(0, 0, 512, 256); eg.fillStyle = '#fff';[50, 190, 320, 450].forEach(x => eg.fillRect(x, 30, 30, 150));
  const et = new THREE.CanvasTexture(ec); et.mapping = THREE.EquirectangularReflectionMapping;
  scene.environment = new THREE.PMREMGenerator(R).fromEquirectangular(et).texture;
}
const CY = THREE.CylinderGeometry;
const M = o => new THREE.MeshStandardMaterial(o);
const mesh = (g, m, y = 0) => { const x = new THREE.Mesh(g, m); x.position.y = y; return x };
function lab(d) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const g = c.getContext('2d');
  g.fillStyle = d.c; g.fillRect(0, 0, 1024, 512);
  const sh = g.createLinearGradient(0, 0, 0, 512); sh.addColorStop(0, 'rgba(255,255,255,.12)'); sh.addColorStop(1, 'rgba(0,0,0,.35)'); g.fillStyle = sh; g.fillRect(0, 0, 1024, 512);
  g.strokeStyle = d.a; g.lineCap = 'round'; g.lineWidth = 34; g.beginPath();
  for (let x = 0; x <= 1024; x += 8) { const y = 395 + Math.sin(x / 81.4 * 3.14159) * 38; x ? g.lineTo(x, y) : g.moveTo(x, y) } g.stroke();
  g.fillStyle = '#fff'; g.textAlign = 'center';
  [256, 768].forEach(x => {
    g.font = '800 ' + (d.n.length > 10 ? 52 : 84) + 'px Helvetica,Arial,sans-serif'; g.fillText(d.n.toUpperCase(), x, 215);
    g.font = '600 26px Helvetica,Arial,sans-serif'; g.fillText('330 ML · ICE COLD', x, 262)
  });
  const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = 8; return t;
}
const dropG = new THREE.SphereGeometry(1, 8, 6), dropM = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: .5, roughness: 0 });
function drops(g, r, y0, y1, n) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 6.28, s = .012 + Math.random() * .028, d = new THREE.Mesh(dropG, dropM);
    d.scale.setScalar(s); d.position.set(Math.cos(a) * r, y0 + Math.random() * (y1 - y0), Math.sin(a) * r); g.add(d)
  }
}
function build(d) {
  const g = new THREE.Group(), lm = M({ map: lab(d), roughness: .28, metalness: .75 }), sil = M({ color: 0xd5d9df, metalness: 1, roughness: .22 });
  if (d.t == 'can') {
    g.add(mesh(new CY(1, 1, 3.2, 64, 1, true), lm), mesh(new CY(.84, 1, .32, 64), sil, 1.76), mesh(new CY(1, .86, .3, 64), sil, -1.75), mesh(new CY(.82, .82, .05, 64), sil, 1.92));
    const rg = mesh(new THREE.TorusGeometry(.84, .04, 12, 64), sil, 1.93); rg.rotation.x = Math.PI / 2; g.add(rg);
    const tb = mesh(new THREE.BoxGeometry(.34, .03, .5), sil, 1.97); tb.position.z = .1; g.add(tb);
    drops(g, 1.01, -1.5, 1.5, 90);
  } else {
    const pts = [[0, -1.8], [.85, -1.8], [1, -1.6], [1, .7], [.8, 1.2], [.36, 1.6], [.36, 2.1], [0, 2.1]].map(p => new THREE.Vector2(p[0], p[1]));
    g.add(mesh(new THREE.LatheGeometry(pts, 48), new THREE.MeshPhysicalMaterial({ color: 0x2fbf62, transparent: true, opacity: .7, roughness: .05, metalness: .1, side: THREE.DoubleSide }), -.1));
    g.add(mesh(new CY(.9, .9, 2.6, 48), new THREE.MeshPhysicalMaterial({ color: 0xf2fff4, transparent: true, opacity: .3, roughness: .05 }), -.5));
    g.add(mesh(new CY(1.02, 1.02, 1.3, 64, 1, true), lm, -.5), mesh(new CY(.42, .42, .3, 32), M({ color: 0x0d7a35, roughness: .4 }), 2.1));
    drops(g, 1.02, -1.6, .6, 70);
  }
  return g;
}
const root = new THREE.Group(), holder = new THREE.Group(), fx = new THREE.Group(); scene.add(root); root.add(holder, fx);
const drinks = D.map(build); drinks.forEach((x, i) => { x.visible = i == 0; holder.add(x) });
const iceM = new THREE.MeshPhysicalMaterial({ color: 0xe3f4ff, transparent: true, opacity: .5, roughness: .08 }), ice = [];
for (let i = 0; i < 7; i++) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(.5, .5, .5), iceM);
  m.userData = { a: Math.random() * 6.28, r: 2.5 + Math.random() * 1.1, y: -2 + Math.random() * 4, s: .1 + Math.random() * .1 }; m.scale.setScalar(.5 + Math.random() * .5); fx.add(m); ice.push(m)
}
function place() { const m = innerWidth < 720; root.scale.setScalar(m ? .62 : 1); root.position.set(m ? 0 : 2, m ? 1.5 : 0, 0) }
function resize() { if (R) { R.setPixelRatio(Math.min(devicePixelRatio, 2)); R.setSize(innerWidth, innerHeight, false) } cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); place() }
addEventListener('resize', resize);

/* thumbnails of each 3D drink for cards */
if (R) {
  R.setPixelRatio(1); R.setSize(300, 400, false); cam.aspect = .75; cam.updateProjectionMatrix();
  root.scale.setScalar(.95); root.position.set(0, 0, 0); fx.visible = false; holder.rotation.y = -.7;
  drinks.forEach((x, i) => { drinks.forEach(o => o.visible = false); x.visible = true; R.render(scene, cam); imgs[i] = R.domElement.toDataURL('image/png') });
  fx.visible = true;
}
resize();

let down = false, lx = 0, grow = 1, spin = 0, rotY = 0;
addEventListener('pointerdown', e => { if (page == 'home' && !e.target.closest('button,a,nav')) { down = true; lx = e.clientX } });
addEventListener('pointermove', e => { if (down) { rotY += (e.clientX - lx) * .012; lx = e.clientX } });
addEventListener('pointerup', () => down = false);
const clk = new THREE.Clock();
(function tick() {
  requestAnimationFrame(tick);
  if (!R || page != 'home') return;
  const t = clk.getElapsedTime(), bf = 1 + burst * .8; burst *= .93;
  if (!down) rotY += .006;
  grow += (1 - grow) * .1; spin *= .92;
  holder.scale.setScalar(grow); holder.rotation.y = rotY + spin; holder.rotation.z = -.1; holder.position.y = Math.sin(t * 1.2) * .1;
  ice.forEach(o => { const d = o.userData, a = d.a + t * d.s; o.position.set(Math.cos(a) * d.r * bf, d.y + Math.sin(t * d.s * 5 + d.a) * .3, Math.sin(a) * d.r * .6 * bf); o.rotation.x += .01; o.rotation.y += .012 });
  R.render(scene, cam);
})();

/* ---------- pages ---------- */
function show(i) {
  drinks[idx].visible = false; idx = (i + D.length) % D.length; drinks[idx].visible = true;
  const d = D[idx]; grow = .3; spin = 2.5; burst = 1; $('#favh').textContent = fav.includes(idx) ? '♥' : '♡';
  document.documentElement.style.setProperty('--bg', d.bg);
  $('#dn').textContent = d.n; $('#cat').textContent = d.cat + ' · ₹' + d.p; $('#tag').textContent = d.tag; $('#bgt').textContent = d.n;
  document.querySelectorAll('.thumbs button').forEach((b, k) => b.classList.toggle('on', k == idx));
}
$('#thumbs').innerHTML = D.map((d, i) => '<button aria-label="' + d.n + '" data-i="' + i + '"><img alt="" src="' + (imgs[i] || '') + '"></button>').join('');
$('#thumbs').onclick = e => { const b = e.target.closest('button'); if (b) show(+b.dataset.i) };
addEventListener('keydown', e => { if (page == 'home') { if (e.key == 'ArrowLeft') show(idx - 1); if (e.key == 'ArrowRight') show(idx + 1) } });
function upd() { $('#cnt').textContent = Object.values(cart).reduce((a, b) => a + b, 0) }
function add(i, n = 1) { cart[i] = Math.max(0, (cart[i] || 0) + n); LS('cd_cart', cart); upd(); if (n > 0) burst = 1; if (page == 'cart') renderCart() }
$('#addh').onclick = function () { add(idx); this.textContent = 'Added ✓'; setTimeout(() => this.textContent = 'Add to cart', 1200) };
function renderGrid() {
  const L = D.map((d, i) => i).filter(i => (filt == 'All' || (filt == '♥' ? fav.includes(i) : D[i].cat == filt)) && D[i].n.toLowerCase().includes(term));
  $('#grid').innerHTML = L.length ? L.map(i => { const d = D[i]; return '<div class="card"><button class="hrt" data-f="' + i + '" aria-label="Favourite">' + (fav.includes(i) ? '♥' : '♡') + '</button><div class="im"><img alt="' + d.n + '" src="' + (imgs[i] || '') + '"></div><h3>' + d.n + '</h3><p>' + d.cat + ' · 330 ml · ₹' + d.p + '</p><div class="btns"><button class="b o" data-v="' + i + '">View in 3D</button><button class="b" data-a="' + i + '">Add</button></div></div>' }).join('') : '<p style="margin-top:24px;color:var(--soft)">No drinks found.</p>';
}
$('#chips').innerHTML = ['All', '♥', ...new Set(D.map(d => d.cat))].map(c => '<button class="chip" data-c="' + c + '">' + (c == '♥' ? '♥ Favourites' : c) + '</button>').join('');
function chipUI() { document.querySelectorAll('.chip').forEach(b => b.classList.toggle('on', b.dataset.c == filt)) }
$('#chips').onclick = e => { const b = e.target.closest('button'); if (b) { filt = b.dataset.c; chipUI(); renderGrid() } };
$('#q').oninput = e => { term = e.target.value.toLowerCase().trim(); renderGrid() };
function toggleFav(i) { fav = fav.includes(i) ? fav.filter(x => x != i) : [...fav, i]; LS('cd_fav', fav); $('#favh').textContent = fav.includes(idx) ? '♥' : '♡'; renderGrid() }
$('#favh').onclick = () => toggleFav(idx);
renderGrid(); chipUI();
$('#grid').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.f != null) return toggleFav(+b.dataset.f);
  if (b.dataset.a != null) { add(+b.dataset.a); b.textContent = 'Added ✓'; setTimeout(() => b.textContent = 'Add', 1000) }
  if (b.dataset.v != null) { show(+b.dataset.v); location.hash = 'home' }
};
function renderCart() {
  const ks = Object.keys(cart).filter(k => cart[k] > 0);
  if (!ks.length) { $('#cart').innerHTML = '<p style="padding:18px 0;color:var(--soft)">Your cart is empty.</p><a class="b" href="#products">Browse drinks</a>'; return }
  let tot = 0;
  $('#cart').innerHTML = ks.map(k => {
    const d = D[k], s = d.p * cart[k]; tot += s;
    return '<div class="row"><img alt="" src="' + (imgs[k] || '') + '"><span class="nm">' + d.n + '</span><button data-m="' + k + '" aria-label="Less">−</button><span>' + cart[k] + '</span><button data-p="' + k + '" aria-label="More">+</button><b style="min-width:60px;text-align:right">₹' + s + '</b></div>'
  }).join('')
    + '<p style="margin:20px 0;font-size:20px"><b>Total: ₹' + tot + '</b></p><button class="b" id="place">Place order</button>';
}
$('#cart').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.m != null) add(+b.dataset.m, -1); if (b.dataset.p != null) add(+b.dataset.p, 1);
  if (b.id == 'place') { orders.unshift({ d: new Date().toLocaleString(), t: Object.keys(cart).filter(k => cart[k] > 0).map(k => D[k].n + ' x' + cart[k]).join(', '), s: Object.keys(cart).reduce((a, k) => a + D[k].p * cart[k], 0) }); orders = orders.slice(0, 10); LS('cd_orders', orders); cart = {}; LS('cd_cart', cart); upd(); hist(); $('#cart').innerHTML = '<p style="padding:18px 0;font-size:18px">Thank you! Your demo order is placed. No real order was made.</p>' }
};
function route() {
  const h = location.hash.slice(1); page = ['home', 'products', 'about', 'cart'].includes(h) ? h : 'home';
  document.querySelectorAll('.pg').forEach(p => p.classList.toggle('on', p.id == 'p-' + page));
  document.querySelectorAll('nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') == '#' + page));
  $('#c').style.display = $('#bgt').style.display = $('#thumbs').style.display = page == 'home' ? '' : 'none';
  $('#c').style.display = page == 'home' ? 'block' : 'none';
  if (page == 'cart') { renderCart(); hist() } scrollTo(0, 0);
}
function hist() {
  const e = $('#hist'); e.style.display = orders.length ? 'block' : 'none';
  e.innerHTML = '<h3 style="padding:16px 0 4px">Past orders</h3>' + orders.map(o => '<div class="row"><span class="nm">' + o.t + '<br><small style="color:var(--soft)">' + o.d + '</small></span><b>₹' + o.s + '</b></div>').join('')
}
const H = document.documentElement;
function setTheme(t) { H.dataset.theme = t; $('#thm').textContent = t == 'light' ? '☀️' : '🌙'; LS('cd_theme', t) }
$('#thm').onclick = () => setTheme(H.dataset.theme == 'light' ? 'dark' : 'light');
setTheme(LS('cd_theme') || 'dark');
upd(); hist();
addEventListener('hashchange', route); show(0); route();
setTimeout(() => { const l = $('#load'); l.style.opacity = 0; setTimeout(() => l.remove(), 500) }, 700);