/* USEMEDRADO — loja virtual standalone (HTML/CSS/JS puro, sem build).
   Dados de demonstração em localStorage. Pagamento simulado. */
"use strict";

/* ---------------- Dados demonstrativos (editáveis) ---------------- */
const CATEGORIES = ["Camisetas", "Moletons", "Calças", "Calçados", "Acessórios"];

const DEMO_PRODUCTS = [
  { id: 1,  name: "Camiseta Essencial Preta",   category: "Camisetas",  price: 119.90, promo: 89.90,  stock: 48, tags: ["featured", "bestseller"], img: "tshirt-black",  desc: "Camiseta básica de algodão premium, modelagem reta e gola reforçada. Peça essencial do guarda-roupa, na cor preta." },
  { id: 2,  name: "Camiseta Oversized Branca",  category: "Camisetas",  price: 129.90, promo: null,   stock: 35, tags: ["featured", "new"], img: "tshirt-white", desc: "Camiseta oversized branca, tecido encorpado e caimento amplo. Conforto e estilo minimalista para o dia a dia." },
  { id: 3,  name: "Camisa Social Branca",       category: "Camisetas",  price: 189.90, promo: 149.90, stock: 22, tags: [], img: "shirt-white", desc: "Camisa social branca de tecido leve, colarinho estruturado e botão frontal. Do escritório ao jantar." },
  { id: 4,  name: "Moletom Canguru Preto",      category: "Moletons",   price: 249.90, promo: 199.90, stock: 27, tags: ["featured", "bestseller"], img: "hoodie-black", desc: "Moletom canguru preto com capuz ajustável e bolso frontal. Felpado por dentro, ideal para os dias frios." },
  { id: 5,  name: "Moletom Mescla Cinza",       category: "Moletons",   price: 219.90, promo: null,   stock: 19, tags: ["new"], img: "hoodie-gray", desc: "Moletom mescla cinza, tecido macio e modelagem confortável. Básico premium para qualquer ocasião." },
  { id: 6,  name: "Jaqueta Jeans Preta",        category: "Moletons",   price: 349.90, promo: 279.90, stock: 11, tags: ["featured"], img: "jacket-black", desc: "Jaqueta jeans preta com lavagem escura, botões metálicos e bolsos frontais. Peça statement do guarda-roupa." },
  { id: 7,  name: "Calça Cargo Preta",          category: "Calças",     price: 269.90, promo: null,   stock: 16, tags: ["bestseller"], img: "pants-black", desc: "Calça cargo preta com bolsos utilitários e cós ajustável. Estilo urbano com muito conforto." },
  { id: 8,  name: "Tênis Casual Branco",        category: "Calçados",   price: 399.90, promo: 299.90, stock: 14, tags: ["featured", "bestseller"], img: "shoe-white", desc: "Tênis casual branco de couro sintético premium, solado emborrachado e palmilha confortável." },
  { id: 9,  name: "Tênis Runner Preto",         category: "Calçados",   price: 449.90, promo: null,   stock: 0,  tags: [], img: "shoe-black", desc: "Tênis runner preto com amortecimento responsivo e cabedal respirável. Performance para corrida e treino." },
  { id: 10, name: "Boné Aba Curva Preto",       category: "Acessórios", price: 89.90,  promo: 69.90,  stock: 60, tags: [], img: "cap-black", desc: "Boné aba curva preto com ajuste traseiro e bordado minimalista USEMEDRADO." },
  { id: 11, name: "Mochila Urbana Preta",       category: "Acessórios", price: 329.90, promo: 259.90, stock: 9,  tags: ["bestseller", "new"], img: "backpack-black", desc: "Mochila urbana preta com compartimento acolchoado para notebook de até 15,6\", bolso frontal e alças reforçadas." }
];

const DEMO_COUPONS = [
  { code: "BEMVINDO10", percent: 10, description: "10% OFF na primeira compra" },
  { code: "MEDRADO50",  percent: 50, description: "50% OFF" }
];

/* Imagens prontas disponíveis no cadastro de produto */
const READY_IMAGES = [
  { key: "tshirt-black",  label: "Camiseta preta" },
  { key: "tshirt-white",  label: "Camiseta branca" },
  { key: "shirt-white",   label: "Camisa branca" },
  { key: "hoodie-black",  label: "Moletom preto" },
  { key: "hoodie-gray",   label: "Moletom cinza" },
  { key: "jacket-black",  label: "Jaqueta preta" },
  { key: "pants-black",   label: "Calça preta" },
  { key: "shoe-white",    label: "Tênis branco" },
  { key: "shoe-black",    label: "Tênis preto" },
  { key: "cap-black",     label: "Boné preto" },
  { key: "backpack-black",label: "Mochila preta" }
];

/* ---------------- Imagens SVG inline (sem links externos) ---------------- */
const SVG_DEFS = {
  "tshirt-black":  { type: "tshirt",   color: "#1b1b1b", accent: "#333333" },
  "tshirt-white":  { type: "tshirt",   color: "#f2f2f2", accent: "#d9d9d9" },
  "shirt-white":   { type: "shirt",    color: "#f5f5f5", accent: "#dcdcdc" },
  "hoodie-black":  { type: "hoodie",   color: "#1b1b1b", accent: "#2e2e2e" },
  "hoodie-gray":   { type: "hoodie",   color: "#9a9a9a", accent: "#7d7d7d" },
  "jacket-black":  { type: "jacket",   color: "#22262e", accent: "#3a4150" },
  "pants-black":   { type: "pants",    color: "#1b1b1b", accent: "#333333" },
  "shoe-white":    { type: "shoe",     color: "#f2f2f2", accent: "#c9c9c9" },
  "shoe-black":    { type: "shoe",     color: "#1b1b1b", accent: "#333333" },
  "cap-black":     { type: "cap",      color: "#1b1b1b", accent: "#333333" },
  "backpack-black":{ type: "backpack", color: "#1b1b1b", accent: "#2e2e2e" }
};

function svgBody(type, c, a) {
  const s = {
    tshirt: `<path d="M70 60 L40 75 L25 110 L50 122 L58 105 L58 190 L142 190 L142 105 L150 122 L175 110 L160 75 L130 60 Q115 75 100 75 Q85 75 70 60 Z" fill="${c}" stroke="${a}" stroke-width="3"/>`,
    shirt: `<path d="M70 55 L45 68 L30 105 L52 116 L58 100 L58 195 L142 195 L142 100 L148 116 L170 105 L155 68 L130 55 Q115 70 100 70 Q85 70 70 55 Z" fill="${c}" stroke="${a}" stroke-width="3"/><line x1="100" y1="75" x2="100" y2="195" stroke="${a}" stroke-width="2"/>`,
    hoodie: `<path d="M100 35 Q75 35 70 60 L45 75 L30 115 L55 126 L60 108 L60 195 L140 195 L140 108 L145 126 L170 115 L155 75 L130 60 Q125 35 100 35 Z" fill="${c}" stroke="${a}" stroke-width="3"/><path d="M78 95 Q100 108 122 95 L122 130 L78 130 Z" fill="${a}" opacity="0.55"/>`,
    jacket: `<path d="M70 55 L45 68 L32 110 L54 120 L60 102 L60 195 L140 195 L140 102 L146 120 L168 110 L155 68 L130 55 Q115 68 100 68 Q85 68 70 55 Z" fill="${c}" stroke="${a}" stroke-width="3"/><line x1="100" y1="70" x2="100" y2="195" stroke="${a}" stroke-width="2"/><circle cx="92" cy="100" r="3" fill="${a}"/><circle cx="92" cy="130" r="3" fill="${a}"/><circle cx="92" cy="160" r="3" fill="${a}"/>`,
    pants: `<path d="M65 40 L135 40 L140 190 L108 190 L100 95 L92 190 L60 190 Z" fill="${c}" stroke="${a}" stroke-width="3"/><rect x="65" y="40" width="70" height="14" fill="${a}"/>`,
    shoe: `<path d="M40 130 Q60 95 90 105 L150 120 Q170 126 168 145 L165 155 L40 155 Z" fill="${c}" stroke="${a}" stroke-width="3"/><path d="M40 145 L165 145 L165 155 L40 155 Z" fill="${a}"/>`,
    cap: `<path d="M55 115 Q55 65 100 65 Q145 65 145 115 Z" fill="${c}" stroke="${a}" stroke-width="3"/><path d="M35 115 Q100 95 165 115 Q165 128 150 128 L50 128 Q35 128 35 115 Z" fill="${c}" stroke="${a}" stroke-width="3"/><circle cx="100" cy="62" r="6" fill="${a}"/>`,
    backpack: `<rect x="62" y="55" width="76" height="120" rx="22" fill="${c}" stroke="${a}" stroke-width="3"/><rect x="80" y="100" width="40" height="45" rx="8" fill="${a}" opacity="0.6"/><path d="M80 60 Q100 40 120 60" fill="none" stroke="${a}" stroke-width="5"/>`
  };
  return s[type] || s.tshirt;
}

function productImage(p) {
  if (p.imgData) return p.imgData; // upload do administrador
  const def = SVG_DEFS[p.img] || SVG_DEFS["tshirt-black"];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 220" width="400" height="440"><rect width="200" height="220" fill="#f4f4f4"/>${svgBody(def.type, def.color, def.accent)}<text x="100" y="212" font-family="Arial" font-size="11" fill="#888" text-anchor="middle">USEMEDRADO</text></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

/* ---------------- Persistência (localStorage) ---------------- */
const LS = {
  get(k, fallback) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* armazenamento cheio */ } }
};

function seed() {
  if (!LS.get("um_products", null)) LS.set("um_products", DEMO_PRODUCTS);
  if (!LS.get("um_coupons", null)) LS.set("um_coupons", DEMO_COUPONS);
  if (!LS.get("um_users", null)) LS.set("um_users", [
    { name: "Cliente Demonstração", email: "cliente@usemedrado.com.br", pass: "cliente123", role: "customer", addresses: [] },
    { name: "Administrador USEMEDRADO", email: "admin@usemedrado.com.br", pass: "admin123", role: "admin", addresses: [] }
  ]);
  if (!LS.get("um_orders", null)) LS.set("um_orders", []);
  if (!LS.get("um_cart", null)) LS.set("um_cart", []);
}
const products = () => LS.get("um_products", DEMO_PRODUCTS);
const saveProducts = (list) => LS.set("um_products", list);
const coupons = () => LS.get("um_coupons", DEMO_COUPONS);
const users = () => LS.get("um_users", []);
const saveUsers = (list) => LS.set("um_users", list);
const orders = () => LS.get("um_orders", []);
const saveOrders = (list) => LS.set("um_orders", list);
const cart = () => LS.get("um_cart", []);
const saveCart = (c) => { LS.set("um_cart", c); updateCartCount(); };
const session = () => LS.get("um_session", null);
const setSession = (email) => LS.set("um_session", email);
const currentUser = () => { const e = session(); return e ? users().find(u => u.email === e) || null : null; };

/* ---------------- Utilidades ---------------- */
const BRL = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const effectivePrice = (p) => (p.promo != null && p.promo > 0 ? p.promo : p.price);
const discountPct = (p) => (p.promo != null && p.promo > 0 && p.promo < p.price) ? Math.round((1 - p.promo / p.price) * 100) : 0;
const installments = (p) => "em até 10x de " + BRL(effectivePrice(p) / 10) + " sem juros";

function toast(msg) {
  const root = document.getElementById("toast-root");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  root.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

function openModal(html) {
  const root = document.getElementById("modal-root");
  root.innerHTML = `<div class="modal-backdrop" id="modal-backdrop"><div class="modal" role="dialog" aria-modal="true">${html}</div></div>`;
  document.getElementById("modal-backdrop").addEventListener("click", (e) => { if (e.target.id === "modal-backdrop") closeModal(); });
}
function closeModal() { document.getElementById("modal-root").innerHTML = ""; }

function confirmModal(title, text, confirmLabel, onConfirm) {
  window.__confirmAction = onConfirm;
  openModal(`<h2>${esc(title)}</h2><p>${esc(text)}</p>
    <div class="modal-actions">
      <button class="btn btn-secondary" type="button" onclick="closeModal()">Cancelar</button>
      <button class="btn btn-danger" type="button" onclick="closeModal(); window.__confirmAction && window.__confirmAction()"> ${esc(confirmLabel)}</button>
    </div>`);
}

function updateCartCount() {
  const n = cart().reduce((s, i) => s + i.qty, 0);
  const el = document.getElementById("cart-count");
  if (el) el.textContent = n;
}

/* Frete simulado por prefixo do CEP */
function freightByCep(cep) {
  const digits = (cep || "").replace(/\D/g, "");
  if (digits.length < 8) return null;
  const first = digits[0];
  const table = { "0": 14.90, "1": 14.90, "2": 19.90, "3": 19.90, "4": 29.90, "5": 29.90, "6": 34.90, "7": 34.90, "8": 24.90, "9": 24.90 };
  return { value: table[first], label: "Entrega padrão — prazo estimado de 3 a 10 dias úteis" };
}
function cartSubtotal() {
  return cart().reduce((s, i) => {
    const p = products().find(x => x.id === i.id);
    return p ? s + effectivePrice(p) * i.qty : s;
  }, 0);
}
function appliedCoupon() { return LS.get("um_coupon", null); }
function couponDiscount(subtotal) {
  const c = appliedCoupon();
  if (!c) return 0;
  const found = coupons().find(x => x.code === c);
  return found ? subtotal * found.percent / 100 : 0;
}

/* ---------------- Roteamento ---------------- */
function go(hash) { location.hash = hash; }
function parseHash() {
  const raw = (location.hash || "#/").replace(/^#/, "");
  const [pathPart, queryPart] = raw.split("?");
  const parts = pathPart.split("/").filter(Boolean);
  const query = {};
  if (queryPart) new URLSearchParams(queryPart).forEach((v, k) => query[k] = v);
  return { parts, query };
}

function render() {
  const { parts, query } = parseHash();
  const app = document.getElementById("app");
  window.scrollTo(0, 0);
  document.querySelectorAll("#category-nav a").forEach(a => a.classList.remove("active"));
  const route = parts[0] || "";
  if (route === "") app.innerHTML = viewHome();
  else if (route === "catalogo") app.innerHTML = viewCatalog(query);
  else if (route === "produto" && parts[1]) app.innerHTML = viewProduct(Number(parts[1]));
  else if (route === "carrinho") app.innerHTML = viewCart();
  else if (route === "checkout") app.innerHTML = viewCheckout();
  else if (route === "pedido" && parts[1]) app.innerHTML = viewOrderDone(parts[1]);
  else if (route === "conta") app.innerHTML = viewAccount(query);
  else if (route === "admin") app.innerHTML = viewAdmin(query);
  else if (route === "politica" && parts[1]) app.innerHTML = viewPolicy(parts[1]);
  else if (route === "ajuda") app.innerHTML = viewHelp();
  else if (route === "sobre") app.innerHTML = viewAbout();
  else app.innerHTML = `<h1>Página não encontrada</h1><p>A página que você procurou não existe.</p><p><a class="btn" href="#/">Voltar para a página inicial</a></p>`;
  afterRender();
}
window.addEventListener("hashchange", render);

/* ---------------- Componentes compartilhados ---------------- */
function productCard(p) {
  const pct = discountPct(p);
  const out = p.stock <= 0;
  return `<article class="card">
    <a class="thumb" href="#/produto/${p.id}" aria-label="Ver ${esc(p.name)}"><img src="${productImage(p)}" alt="${esc(p.name)}" loading="lazy"></a>
    <div class="card-body">
      <h3><a href="#/produto/${p.id}">${esc(p.name)}</a></h3>
      <div class="tag-row">${p.tags.includes("new") ? '<span class="tag">Novidade</span>' : ""}${p.tags.includes("bestseller") ? '<span class="tag">Mais vendido</span>' : ""}</div>
      ${pct ? `<div><span class="discount-badge">-${pct}%</span> <span class="price-old">${BRL(p.price)}</span></div>` : ""}
      <div class="price">${BRL(effectivePrice(p))}</div>
      <div class="installments">${installments(p)}</div>
      ${out ? '<div class="stock-out">Produto esgotado</div>' : `<div class="muted">${p.stock} em estoque</div>`}
      <button class="btn" type="button" ${out ? "disabled" : ""} onclick="addToCart(${p.id})">${out ? "Indisponível" : "Adicionar ao carrinho"}</button>
    </div>
  </article>`;
}

function sectionGrid(title, list, moreHref) {
  if (!list.length) return "";
  return `<h2>${esc(title)}</h2><div class="grid">${list.map(productCard).join("")}</div>
    ${moreHref ? `<p style="margin-top:14px"><a class="btn btn-secondary" href="${moreHref}">Ver todos</a></p>` : ""}`;
}

/* ---------------- Home ---------------- */
function viewHome() {
  const all = products();
  const featured = all.filter(p => p.tags.includes("featured"));
  const offers = all.filter(p => discountPct(p) > 0);
  const best = all.filter(p => p.tags.includes("bestseller"));
  const news = all.filter(p => p.tags.includes("new"));
  return `
  <section class="hero">
    <h1>Essenciais em preto, branco e cinza</h1>
    <p>Peças básicas premium para o dia a dia. Compra segura, troca fácil e entrega para todo o Brasil.</p>
    <a class="btn" href="#/catalogo">Ver coleção</a>
    <small>Ofertas por tempo limitado — até 50% OFF com o cupom MEDRADO50.</small>
  </section>
  <div class="banner-note">Os produtos desta loja são exemplos demonstrativos editáveis, usados para apresentar o funcionamento da plataforma. Cadastre seus produtos reais no painel administrativo.</div>
  ${sectionGrid("Produtos em destaque", featured, "#/catalogo?ordem=popularidade")}
  ${sectionGrid("Ofertas e descontos", offers, "#/catalogo?ordem=menor-preco")}
  ${sectionGrid("Mais vendidos", best, "#/catalogo?ordem=popularidade")}
  ${sectionGrid("Novidades", news, "#/catalogo?ordem=novidades")}
  <h2>Por que comprar na USEMEDRADO</h2>
  <div class="benefits">
    <div class="benefit"><h3>Compra segura</h3><p>Seus dados protegidos conforme a LGPD, com pagamento criptografado.</p></div>
    <div class="benefit"><h3>Entrega rápida</h3><p>Enviamos para todo o Brasil, com rastreio do pedido.</p></div>
    <div class="benefit"><h3>Troca fácil</h3><p>7 dias para arrependimento e troca facilitada, conforme o Código de Defesa do Consumidor.</p></div>
    <div class="benefit"><h3>Pagamento seguro</h3><p>Pix, cartão de crédito parcelado ou boleto.</p></div>
  </div>`;
}

/* ---------------- Catálogo ---------------- */
function viewCatalog(q) {
  const all = products();
  const cat = q.cat || "";
  const search = (q.busca || "").toLowerCase();
  const min = q.min ? Number(q.min) : 0;
  const max = q.max ? Number(q.max) : 0;
  const avail = q.disp || "";
  const order = q.ordem || "popularidade";
  let list = all.filter(p => {
    if (cat && p.category !== cat) return false;
    if (search && !(p.name + " " + p.category + " " + p.desc).toLowerCase().includes(search)) return false;
    const price = effectivePrice(p);
    if (min && price < min) return false;
    if (max && price > max) return false;
    if (avail === "em-estoque" && p.stock <= 0) return false;
    if (avail === "esgotado" && p.stock > 0) return false;
    return true;
  });
  const sorters = {
    "popularidade": (a, b) => (b.tags.includes("bestseller") - a.tags.includes("bestseller")) || (b.tags.includes("featured") - a.tags.includes("featured")),
    "menor-preco": (a, b) => effectivePrice(a) - effectivePrice(b),
    "maior-preco": (a, b) => effectivePrice(b) - effectivePrice(a),
    "novidades": (a, b) => (b.tags.includes("new") - a.tags.includes("new")) || (b.id - a.id)
  };
  list = list.slice().sort(sorters[order] || sorters.popularidade);
  const qs = (extra) => {
    const p = new URLSearchParams({ ...q, ...extra });
    return "#/catalogo?" + p.toString();
  };
  return `
  <h1>Catálogo ${cat ? "— " + esc(cat) : ""}</h1>
  <div class="banner-note">Produtos demonstrativos — exemplos editáveis. Os preços e estoques podem ser alterados no painel administrativo.</div>
  <form class="form-card wide" style="margin:0 0 20px" onsubmit="return false">
    <div class="two-col">
      <div>
        <label for="f-cat">Categoria</label>
        <select id="f-cat" onchange="applyCatalogQuery({cat:this.value})">
          <option value="">Todas as categorias</option>
          ${CATEGORIES.map(c => `<option value="${c}" ${c === cat ? "selected" : ""}>${c}</option>`).join("")}
        </select>
        <label for="f-ordem">Ordenar por</label>
        <select id="f-ordem" onchange="applyCatalogQuery({ordem:this.value})">
          <option value="popularidade" ${order === "popularidade" ? "selected" : ""}>Popularidade</option>
          <option value="menor-preco" ${order === "menor-preco" ? "selected" : ""}>Menor preço</option>
          <option value="maior-preco" ${order === "maior-preco" ? "selected" : ""}>Maior preço</option>
          <option value="novidades" ${order === "novidades" ? "selected" : ""}>Novidades</option>
        </select>
      </div>
      <div>
        <label for="f-min">Preço mínimo (R$)</label>
        <input id="f-min" type="number" min="0" step="0.01" value="${min || ""}" placeholder="0,00" onchange="applyCatalogQuery({min:this.value})">
        <label for="f-max">Preço máximo (R$)</label>
        <input id="f-max" type="number" min="0" step="0.01" value="${max || ""}" placeholder="Sem limite" onchange="applyCatalogQuery({max:this.value})">
        <label for="f-disp">Disponibilidade</label>
        <select id="f-disp" onchange="applyCatalogQuery({disp:this.value})">
          <option value="" ${!avail ? "selected" : ""}>Todas</option>
          <option value="em-estoque" ${avail === "em-estoque" ? "selected" : ""}>Em estoque</option>
          <option value="esgotado" ${avail === "esgotado" ? "selected" : ""}>Esgotado</option>
        </select>
      </div>
    </div>
    <p style="margin-top:14px"><a class="btn btn-secondary" href="#/catalogo">Limpar filtros</a></p>
  </form>
  <p class="muted">${list.length} produto(s) encontrado(s).</p>
  ${list.length ? `<div class="grid">${list.map(productCard).join("")}</div>` : `<p>Nenhum produto encontrado com esses filtros. <a href="#/catalogo">Limpar filtros</a></p>`}`;
}
function applyCatalogQuery(extra) {
  const current = Object.fromEntries(new URLSearchParams((location.hash.split("?")[1] || "")));
  const merged = { ...current, ...extra };
  Object.keys(merged).forEach(k => { if (merged[k] === "" || merged[k] == null) delete merged[k]; });
  go("#/catalogo?" + new URLSearchParams(merged).toString());
}

/* ---------------- Detalhe do produto ---------------- */
function viewProduct(id) {
  const p = products().find(x => x.id === id);
  if (!p) return `<h1>Produto não encontrado</h1><p><a class="btn" href="#/catalogo">Voltar ao catálogo</a></p>`;
  const pct = discountPct(p);
  const out = p.stock <= 0;
  const related = products().filter(x => x.category === p.category && x.id !== p.id).slice(0, 4);
  return `
  <p><a href="#/catalogo">&larr; Voltar ao catálogo</a> &nbsp;·&nbsp; <a href="#/catalogo?cat=${encodeURIComponent(p.category)}">${esc(p.category)}</a></p>
  <div class="detail">
    <div class="thumb"><img src="${productImage(p)}" alt="${esc(p.name)}"></div>
    <div>
      <h1>${esc(p.name)}</h1>
      <div class="tag-row">${p.tags.includes("new") ? '<span class="tag">Novidade</span>' : ""}${p.tags.includes("bestseller") ? '<span class="tag">Mais vendido</span>' : ""}${p.tags.includes("featured") ? '<span class="tag">Destaque</span>' : ""}</div>
      <p>${esc(p.desc)}</p>
      ${pct ? `<p><span class="discount-badge">-${pct}%</span> <span class="price-old">${BRL(p.price)}</span></p>` : ""}
      <p class="price" style="font-size:1.6rem">${BRL(effectivePrice(p))}</p>
      <p class="installments">${installments(p)}</p>
      ${out ? '<p class="stock-out">Produto esgotado no momento.</p>' : `<p><strong>Disponível:</strong> ${p.stock} unidade(s) em estoque.</p>`}
      <p>
        <label for="qty">Quantidade</label>
        <input id="qty" type="number" min="1" max="${Math.max(p.stock, 1)}" value="1" style="max-width:120px">
      </p>
      <button class="btn btn-block" type="button" ${out ? "disabled" : ""} onclick="addToCart(${p.id}, Number(document.getElementById('qty').value)||1)">${out ? "Produto indisponível" : "Adicionar ao carrinho"}</button>
      <p style="margin-top:14px"><a class="btn btn-secondary btn-block" href="#/carrinho">Ver carrinho</a></p>
      <div class="benefits" style="margin-top:16px">
        <div class="benefit"><h3>Troca fácil</h3><p>7 dias para arrependimento, conforme o CDC.</p></div>
        <div class="benefit"><h3>Entrega rastreada</h3><p>Calcule o frete pelo CEP no carrinho.</p></div>
      </div>
    </div>
  </div>
  ${sectionGrid("Você também pode gostar", related, "#/catalogo?cat=" + encodeURIComponent(p.category))}`;
}

/* ---------------- Carrinho ---------------- */
function addToCart(id, qty) {
  qty = qty || 1;
  const p = products().find(x => x.id === id);
  if (!p || p.stock <= 0) { toast("Produto indisponível."); return; }
  const c = cart();
  const item = c.find(i => i.id === id);
  const newQty = (item ? item.qty : 0) + qty;
  if (newQty > p.stock) { toast("Quantidade maior que o estoque disponível."); return; }
  if (item) item.qty = newQty; else c.push({ id, qty });
  saveCart(c);
  toast(p.name + " adicionado ao carrinho.");
}
function setQty(id, qty) {
  const p = products().find(x => x.id === id);
  const c = cart();
  const item = c.find(i => i.id === id);
  if (!item) return;
  if (qty <= 0) { removeFromCart(id); return; }
  if (p && qty > p.stock) { toast("Quantidade maior que o estoque disponível."); render(); return; }
  item.qty = qty;
  saveCart(c);
  render();
}
function removeFromCart(id) {
  saveCart(cart().filter(i => i.id !== id));
  render();
}
function viewCart() {
  const c = cart();
  const subtotal = cartSubtotal();
  const discount = couponDiscount(subtotal);
  const coupon = appliedCoupon();
  const cep = LS.get("um_cep", "");
  const freight = cep ? freightByCep(cep) : null;
  const freightValue = (subtotal - discount) >= 299 && subtotal > 0 ? 0 : (freight ? freight.value : 0);
  const total = subtotal - discount + freightValue;
  const rows = c.map(i => {
    const p = products().find(x => x.id === i.id);
    if (!p) return "";
    return `<tr>
      <td><a href="#/produto/${p.id}">${esc(p.name)}</a><br><span class="muted">${BRL(effectivePrice(p))} cada</span></td>
      <td><span class="qty-control"><button type="button" onclick="setQty(${p.id}, ${i.qty - 1})" aria-label="Diminuir quantidade">−</button> ${i.qty} <button type="button" onclick="setQty(${p.id}, ${i.qty + 1})" aria-label="Aumentar quantidade">+</button></span></td>
      <td>${BRL(effectivePrice(p) * i.qty)}</td>
      <td><button class="btn btn-secondary" type="button" onclick="removeFromCart(${p.id})">Remover</button></td>
    </tr>`;
  }).join("");
  return `
  <h1>Seu carrinho</h1>
  ${!c.length ? `<p>Seu carrinho está vazio.</p><p><a class="btn" href="#/catalogo">Ver produtos</a></p>` : `
  <div class="two-col">
    <div class="table-wrap">
      <table>
        <thead><tr><th>Produto</th><th>Qtd.</th><th>Total</th><th></th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <p style="margin-top:12px"><a href="#/catalogo">← Continuar comprando</a></p>
    </div>
    <div>
      <div class="summary">
        <h2 style="margin-top:0">Resumo do pedido</h2>
        <div class="row"><span>Subtotal</span><span>${BRL(subtotal)}</span></div>
        ${discount ? `<div class="row"><span>Desconto (${esc(coupon)})</span><span>− ${BRL(discount)}</span></div>` : ""}
        <div class="row"><span>Frete</span><span>${freight ? (freightValue === 0 ? "Grátis" : BRL(freightValue)) : "Calcule abaixo"}</span></div>
        <div class="row total"><span>Total</span><span>${BRL(total)}</span></div>
        <form onsubmit="applyCoupon(event)">
          <label for="coupon-input">Cupom de desconto</label>
          <input id="coupon-input" placeholder="Ex.: BEMVINDO10" value="${coupon ? esc(coupon) : ""}">
          <button class="btn btn-secondary btn-block" type="submit" style="margin-top:8px">Aplicar cupom</button>
          ${coupon ? `<p class="success">Cupom ${esc(coupon)} aplicado.</p><button class="btn btn-secondary" type="button" onclick="removeCoupon()">Remover cupom</button>` : ""}
        </form>
        <form onsubmit="applyCep(event)" style="margin-top:12px">
          <label for="cep-input">Calcular frete por CEP</label>
          <input id="cep-input" placeholder="Ex.: 09000-000" value="${esc(cep)}" maxlength="9">
          <button class="btn btn-secondary btn-block" type="submit" style="margin-top:8px">Calcular frete</button>
          ${freight ? `<p class="muted">${esc(freight.label)} — ${freightValue === 0 ? "frete grátis acima de R$ 299,00" : BRL(freight.value)}</p>` : ""}
          <p class="muted">Frete grátis em pedidos acima de R$ 299,00 (após descontos).</p>
        </form>
        <p style="margin-top:16px"><a class="btn btn-block" href="#/checkout">Finalizar compra</a></p>
      </div>
    </div>
  </div>`}`;
}
function applyCoupon(e) {
  e.preventDefault();
  const code = document.getElementById("coupon-input").value.trim().toUpperCase();
  const found = coupons().find(c => c.code === code);
  if (!found) { toast("Cupom inválido ou expirado."); return false; }
  LS.set("um_coupon", code);
  toast("Cupom " + code + " aplicado: " + found.percent + "% OFF.");
  render();
  return false;
}
function removeCoupon() { LS.set("um_coupon", null); render(); }
function applyCep(e) {
  e.preventDefault();
  const cep = document.getElementById("cep-input").value.trim();
  if (!freightByCep(cep)) { toast("Informe um CEP válido com 8 dígitos."); return false; }
  LS.set("um_cep", cep);
  toast("Frete calculado para o CEP " + cep + ".");
  render();
  return false;
}

/* ---------------- Checkout ---------------- */
function viewCheckout() {
  const c = cart();
  if (!c.length) return `<h1>Finalizar compra</h1><p>Seu carrinho está vazio.</p><p><a class="btn" href="#/catalogo">Ver produtos</a></p>`;
  const subtotal = cartSubtotal();
  const discount = couponDiscount(subtotal);
  const cep = LS.get("um_cep", "");
  const freight = cep ? freightByCep(cep) : null;
  const freightValue = (subtotal - discount) >= 299 ? 0 : (freight ? freight.value : 0);
  const total = subtotal - discount + freightValue;
  const user = currentUser();
  const addr = user && user.addresses && user.addresses[0] ? user.addresses[0] : null;
  return `
  <h1>Finalizar compra</h1>
  <div class="banner-note">Pagamento simulado — esta é uma demonstração. Nenhuma cobrança real é feita e nenhum dado de cartão é enviado a lugar algum.</div>
  <div class="two-col">
    <form class="form-card wide" style="margin:0" id="checkout-form" onsubmit="placeOrder(event)">
      <h2 style="margin-top:0">Entrega</h2>
      <label for="co-name">Nome completo</label>
      <input id="co-name" required value="${user ? esc(user.name) : ""}">
      <label for="co-email">E-mail</label>
      <input id="co-email" type="email" required value="${user ? esc(user.email) : ""}">
      <label for="co-cep">CEP</label>
      <input id="co-cep" required value="${esc(cep)}" placeholder="00000-000" maxlength="9">
      <label for="co-address">Endereço (rua e número)</label>
      <input id="co-address" required value="${addr ? esc(addr.street || "") : ""}" placeholder="Rua Exemplo, 123">
      <label for="co-city">Cidade / UF</label>
      <input id="co-city" required value="${addr ? esc(addr.city || "") : ""}" placeholder="São Bernardo do Campo / SP">
      <h2>Pagamento</h2>
      <div class="checkbox-row"><input type="radio" name="pay" id="pay-pix" value="Pix" checked> <label for="pay-pix" style="margin:0">Pix — aprovação imediata (simulado)</label></div>
      <div class="checkbox-row"><input type="radio" name="pay" id="pay-card" value="Cartão de crédito"> <label for="pay-card" style="margin:0">Cartão de crédito — em até 10x sem juros (simulado)</label></div>
      <div id="card-fields" style="display:none">
        <label for="co-card">Número do cartão (simulado — use 4111 1111 1111 1111)</label>
        <input id="co-card" inputmode="numeric" placeholder="4111 1111 1111 1111" maxlength="19">
        <label for="co-installments">Parcelas</label>
        <select id="co-installments">${Array.from({ length: 10 }, (_, i) => `<option value="${i + 1}">${i + 1}x de ${BRL(total / (i + 1))} sem juros</option>`).join("")}</select>
      </div>
      <div class="checkbox-row"><input type="radio" name="pay" id="pay-boleto" value="Boleto"> <label for="pay-boleto" style="margin:0">Boleto bancário — vencimento em 2 dias úteis (simulado)</label></div>
      <p style="margin-top:18px"><button class="btn btn-block" type="submit">Confirmar pedido — ${BRL(total)}</button></p>
      <p class="muted">Ao confirmar, você concorda com os <a href="#/politica/termos">Termos de uso</a> e com a <a href="#/politica/privacidade">Política de privacidade</a>.</p>
    </form>
    <div>
      <div class="summary">
        <h2 style="margin-top:0">Resumo</h2>
        ${c.map(i => { const p = products().find(x => x.id === i.id); return p ? `<div class="row"><span>${esc(p.name)} × ${i.qty}</span><span>${BRL(effectivePrice(p) * i.qty)}</span></div>` : ""; }).join("")}
        <div class="row"><span>Subtotal</span><span>${BRL(subtotal)}</span></div>
        ${discount ? `<div class="row"><span>Desconto</span><span>− ${BRL(discount)}</span></div>` : ""}
        <div class="row"><span>Frete</span><span>${freight ? (freightValue === 0 ? "Grátis" : BRL(freightValue)) : "A calcular"}</span></div>
        <div class="row total"><span>Total</span><span>${BRL(total)}</span></div>
      </div>
    </div>
  </div>`;
}
function placeOrder(e) {
  e.preventDefault();
  const c = cart();
  if (!c.length) return false;
  const subtotal = cartSubtotal();
  const discount = couponDiscount(subtotal);
  const cep = document.getElementById("co-cep").value.trim();
  const freight = freightByCep(cep);
  const freightValue = (subtotal - discount) >= 299 ? 0 : (freight ? freight.value : 0);
  const total = subtotal - discount + freightValue;
  const pay = (document.querySelector('input[name="pay"]:checked') || {}).value || "Pix";
  const installments = pay === "Cartão de crédito" ? Number((document.getElementById("co-installments") || {}).value || 1) : 1;
  const user = currentUser();
  const items = c.map(i => {
    const p = products().find(x => x.id === i.id);
    return p ? { id: p.id, name: p.name, qty: i.qty, price: effectivePrice(p) } : null;
  }).filter(Boolean);
  const all = orders();
  const number = "UM-" + String(1000 + all.length + 1);
  const order = {
    number, date: new Date().toISOString().slice(0, 10),
    email: user ? user.email : document.getElementById("co-email").value.trim(),
    name: document.getElementById("co-name").value.trim(),
    cep, address: document.getElementById("co-address").value.trim() + " — " + document.getElementById("co-city").value.trim(),
    payment: pay, installments, items, subtotal, discount, freight: freightValue, total,
    status: pay === "Boleto" ? "Aguardando pagamento" : "Pagamento confirmado"
  };
  all.push(order);
  saveOrders(all);
  // baixa de estoque
  const plist = products();
  c.forEach(i => { const p = plist.find(x => x.id === i.id); if (p) p.stock = Math.max(0, p.stock - i.qty); });
  saveProducts(plist);
  saveCart([]);
  LS.set("um_coupon", null);
  go("#/pedido/" + number);
  return false;
}
function viewOrderDone(number) {
  const o = orders().find(x => x.number === number);
  if (!o) return `<h1>Pedido não encontrado</h1><p><a class="btn" href="#/">Voltar à página inicial</a></p>`;
  return `
  <h1>Pedido confirmado!</h1>
  <p class="success">Obrigado pela sua compra, ${esc(o.name)}.</p>
  <div class="admin-card">
    <h2 style="margin-top:0">Pedido ${esc(o.number)} — ${esc(o.date)}</h2>
    <p><strong>Status:</strong> <span class="order-status">${esc(o.status)}</span></p>
    <p><strong>Pagamento:</strong> ${esc(o.payment)}${o.installments > 1 ? " em " + o.installments + "x" : ""} (simulado)</p>
    <p><strong>Entrega:</strong> ${esc(o.address)} — CEP ${esc(o.cep)}</p>
    <div class="progress" aria-label="Progresso da entrega">
      <span class="done"></span><span class="${o.status === "Pagamento confirmado" ? "done" : ""}"></span><span></span><span></span>
    </div>
    <p class="muted">Etapas: Pedido recebido → Pagamento confirmado → Enviado → Entregue.</p>
    <table>
      <thead><tr><th>Produto</th><th>Qtd.</th><th>Total</th></tr></thead>
      <tbody>${o.items.map(i => `<tr><td>${esc(i.name)}</td><td>${i.qty}</td><td>${BRL(i.price * i.qty)}</td></tr>`).join("")}</tbody>
    </table>
    <div class="summary" style="margin-top:14px">
      <div class="row"><span>Subtotal</span><span>${BRL(o.subtotal)}</span></div>
      ${o.discount ? `<div class="row"><span>Desconto</span><span>− ${BRL(o.discount)}</span></div>` : ""}
      <div class="row"><span>Frete</span><span>${o.freight === 0 ? "Grátis" : BRL(o.freight)}</span></div>
      <div class="row total"><span>Total</span><span>${BRL(o.total)}</span></div>
    </div>
  </div>
  <p><a class="btn" href="#/catalogo">Continuar comprando</a> <a class="btn btn-secondary" href="#/conta">Meus pedidos</a></p>`;
}

/* ---------------- Área do cliente ---------------- */
function viewAccount(q) {
  const user = currentUser();
  if (!user) return viewAuth(q);
  const tab = q.aba || "pedidos";
  const myOrders = orders().filter(o => o.email === user.email);
  let body = "";
  if (tab === "pedidos") {
    body = myOrders.length ? myOrders.map(o => `
      <div class="admin-card">
        <h3>Pedido ${esc(o.number)} — ${esc(o.date)}</h3>
        <p><strong>Status:</strong> ${esc(o.status)} · <strong>Total:</strong> ${BRL(o.total)} · <strong>Pagamento:</strong> ${esc(o.payment)}</p>
        <div class="progress"><span class="done"></span><span class="${o.status !== "Aguardando pagamento" ? "done" : ""}"></span><span></span><span></span></div>
        <p>${o.items.map(i => esc(i.name) + " × " + i.qty).join(", ")}</p>
        <p><a class="btn btn-secondary" href="#/pedido/${esc(o.number)}">Ver detalhes</a></p>
      </div>`).join("") : `<p>Você ainda não fez nenhum pedido.</p><p><a class="btn" href="#/catalogo">Ver produtos</a></p>`;
  } else if (tab === "dados") {
    body = `<form class="form-card" style="margin:0" onsubmit="saveProfile(event)">
      <label for="pf-name">Nome completo</label>
      <input id="pf-name" value="${esc(user.name)}" required>
      <label for="pf-email">E-mail</label>
      <input id="pf-email" type="email" value="${esc(user.email)}" required>
      <p style="margin-top:14px"><button class="btn" type="submit">Salvar dados</button></p>
    </form>`;
  } else if (tab === "enderecos") {
    const addrs = user.addresses || [];
    body = `<div class="admin-card">${addrs.length ? addrs.map((a, i) => `<p><strong>${esc(a.label || "Endereço " + (i + 1))}</strong><br>${esc(a.street || "")} — ${esc(a.city || "")} — CEP ${esc(a.cep || "")}</p>`).join("") : "<p>Nenhum endereço cadastrado.</p>"}</div>
    <form class="form-card" style="margin:0" onsubmit="saveAddress(event)">
      <label for="ad-label">Identificação (ex.: Casa, Trabalho)</label>
      <input id="ad-label" placeholder="Casa">
      <label for="ad-street">Rua e número</label>
      <input id="ad-street" required placeholder="Rua Exemplo, 123">
      <label for="ad-city">Cidade / UF</label>
      <input id="ad-city" required placeholder="São Bernardo do Campo / SP">
      <label for="ad-cep">CEP</label>
      <input id="ad-cep" required placeholder="00000-000" maxlength="9">
      <p style="margin-top:14px"><button class="btn" type="submit">Adicionar endereço</button></p>
    </form>`;
  }
  return `
  <h1>Minha conta</h1>
  <p>Olá, <strong>${esc(user.name)}</strong> (${esc(user.email)}) ${user.role === "admin" ? '· <a href="#/admin">Painel administrativo</a>' : ""} · <button class="btn btn-secondary" type="button" onclick="logout()">Sair</button></p>
  <div class="tabs">
    <button type="button" class="${tab === "pedidos" ? "active" : ""}" onclick="go('#/conta?aba=pedidos')">Meus pedidos</button>
    <button type="button" class="${tab === "dados" ? "active" : ""}" onclick="go('#/conta?aba=dados')">Meus dados</button>
    <button type="button" class="${tab === "enderecos" ? "active" : ""}" onclick="go('#/conta?aba=enderecos')">Meus endereços</button>
  </div>
  ${body}`;
}
function viewAuth(q) {
  return `
  <div class="form-card">
    <h1 style="margin-top:0">Minha conta</h1>
    <div class="tabs">
      <button type="button" class="${q.modo !== "cadastro" ? "active" : ""}" onclick="go('#/conta')">Entrar</button>
      <button type="button" class="${q.modo === "cadastro" ? "active" : ""}" onclick="go('#/conta?modo=cadastro')">Criar conta</button>
    </div>
    ${q.modo === "cadastro" ? `
    <form onsubmit="register(event)">
      <label for="rg-name">Nome completo</label>
      <input id="rg-name" required>
      <label for="rg-email">E-mail</label>
      <input id="rg-email" type="email" required>
      <label for="rg-pass">Senha (mín. 6 caracteres)</label>
      <input id="rg-pass" type="password" minlength="6" required>
      <p id="rg-error" class="error"></p>
      <p style="margin-top:14px"><button class="btn btn-block" type="submit">Criar conta</button></p>
    </form>` : `
    <form onsubmit="login(event)">
      <label for="lg-email">E-mail</label>
      <input id="lg-email" type="email" required>
      <label for="lg-pass">Senha</label>
      <input id="lg-pass" type="password" required>
      <p id="lg-error" class="error"></p>
      <p style="margin-top:14px"><button class="btn btn-block" type="submit">Entrar</button></p>
    </form>`}
    <div class="demo-box">
      <strong>Contas demonstrativas</strong><br>
      Cliente: <code>cliente@usemedrado.com.br</code> · senha <code>cliente123</code><br>
      Administrador: <code>admin@usemedrado.com.br</code> · senha <code>admin123</code>
    </div>
    <p class="muted" style="margin-top:12px">Demonstração: as contas ficam salvas apenas neste navegador (localStorage).</p>
  </div>`;
}
function login(e) {
  e.preventDefault();
  const email = document.getElementById("lg-email").value.trim().toLowerCase();
  const pass = document.getElementById("lg-pass").value;
  const u = users().find(x => x.email === email && x.pass === pass);
  if (!u) { document.getElementById("lg-error").textContent = "E-mail ou senha incorretos."; return false; }
  setSession(u.email);
  toast("Bem-vindo(a), " + u.name + "!");
  go(u.role === "admin" ? "#/admin" : "#/conta");
  return false;
}
function register(e) {
  e.preventDefault();
  const name = document.getElementById("rg-name").value.trim();
  const email = document.getElementById("rg-email").value.trim().toLowerCase();
  const pass = document.getElementById("rg-pass").value;
  const list = users();
  if (list.some(x => x.email === email)) { document.getElementById("rg-error").textContent = "Já existe uma conta com este e-mail."; return false; }
  list.push({ name, email, pass, role: "customer", addresses: [] });
  saveUsers(list);
  setSession(email);
  toast("Conta criada com sucesso. Bem-vindo(a)!");
  go("#/conta");
  return false;
}
function logout() { setSession(null); toast("Você saiu da conta."); go("#/"); }
function saveProfile(e) {
  e.preventDefault();
  const user = currentUser();
  const list = users();
  const u = list.find(x => x.email === user.email);
  u.name = document.getElementById("pf-name").value.trim();
  u.email = document.getElementById("pf-email").value.trim().toLowerCase();
  saveUsers(list);
  setSession(u.email);
  toast("Dados salvos.");
  render();
  return false;
}
function saveAddress(e) {
  e.preventDefault();
  const user = currentUser();
  const list = users();
  const u = list.find(x => x.email === user.email);
  u.addresses = u.addresses || [];
  u.addresses.push({
    label: document.getElementById("ad-label").value.trim(),
    street: document.getElementById("ad-street").value.trim(),
    city: document.getElementById("ad-city").value.trim(),
    cep: document.getElementById("ad-cep").value.trim()
  });
  saveUsers(list);
  toast("Endereço adicionado.");
  render();
  return false;
}

/* ---------------- Painel administrativo ---------------- */
function requireAdmin() {
  const u = currentUser();
  if (!u || u.role !== "admin") return false;
  return true;
}
function viewAdmin(q) {
  if (!requireAdmin()) {
    return `<h1>Área restrita</h1><p>O painel administrativo exige login de administrador.</p><p><a class="btn" href="#/conta">Entrar</a></p>`;
  }
  const tab = q.aba || "visao";
  const allOrders = orders();
  const revenue = allOrders.reduce((s, o) => s + o.total, 0);
  const tabs = [
    ["visao", "Visão geral"], ["produtos", "Produtos"], ["categorias", "Categorias"],
    ["pedidos", "Pedidos"], ["clientes", "Clientes"], ["cupons", "Cupons"]
  ];
  let body = "";
  if (tab === "visao") {
    body = `
    <div class="admin-grid">
      <div class="stat"><b>${BRL(revenue)}</b>Faturamento total</div>
      <div class="stat"><b>${allOrders.length}</b>Pedidos</div>
      <div class="stat"><b>${products().length}</b>Produtos</div>
      <div class="stat"><b>${users().filter(u => u.role === "customer").length}</b>Clientes</div>
    </div>
    <div class="admin-card"><h3>Pedidos recentes</h3>
      ${allOrders.length ? allOrders.slice(-5).reverse().map(o => `<p>${esc(o.number)} — ${esc(o.date)} — ${esc(o.name)} — ${BRL(o.total)} — ${esc(o.status)}</p>`).join("") : "<p>Nenhum pedido ainda.</p>"}
    </div>`;
  } else if (tab === "produtos") {
    body = `
    <p><button class="btn" type="button" onclick="openProductForm()">Novo produto</button></p>
    <div id="product-form-slot"></div>
    ${products().map(p => `
      <div class="admin-card">
        <div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap">
          <img src="${productImage(p)}" alt="${esc(p.name)}" style="width:72px;height:72px;object-fit:cover;border-radius:8px">
          <div style="flex:1;min-width:180px">
            <h3 style="margin:0">${esc(p.name)}</h3>
            <p class="muted" style="margin:2px 0">${esc(p.category)} · ${BRL(effectivePrice(p))}${p.promo ? ` <span class="price-old">${BRL(p.price)}</span>` : ""} · Estoque: ${p.stock} · Vendidos: ${orders().reduce((s, o) => s + o.items.filter(i => i.id === p.id).reduce((a, i) => a + i.qty, 0), 0)}</p>
            <p style="margin:2px 0"><span class="tag">${p.stock > 0 ? "Ativo" : "Esgotado"}</span>${p.tags.includes("featured") ? ' <span class="tag">Destaque</span>' : ""}${p.tags.includes("bestseller") ? ' <span class="tag">Mais vendido</span>' : ""}${p.tags.includes("new") ? ' <span class="tag">Novidade</span>' : ""}</p>
          </div>
          <div class="admin-actions">
            <button class="btn btn-secondary" type="button" onclick="openProductForm(${p.id})">Editar</button>
            <button class="btn btn-danger" type="button" onclick="askDeleteProduct(${p.id})">Excluir</button>
          </div>
        </div>
      </div>`).join("")}`;
  } else if (tab === "categorias") {
    body = `<div class="admin-card"><h3>Categorias</h3>
      ${CATEGORIES.map(c => `<p>${esc(c)} — ${products().filter(p => p.category === c).length} produto(s) <a href="#/catalogo?cat=${encodeURIComponent(c)}">Ver no catálogo</a></p>`).join("")}
      <p class="muted">As categorias são fixas nesta versão demonstrativa. Para adicionar uma nova categoria, edite a lista de categorias no código (app.js, constante CATEGORIES) ou peça ao desenvolvedor.</p>
    </div>`;
  } else if (tab === "pedidos") {
    body = allOrders.length ? allOrders.slice().reverse().map(o => `
      <div class="admin-card">
        <h3>Pedido ${esc(o.number)} — ${esc(o.date)}</h3>
        <p>${esc(o.name)} (${esc(o.email)}) · ${BRL(o.total)} · ${esc(o.payment)} · <strong>${esc(o.status)}</strong></p>
        <p>${o.items.map(i => esc(i.name) + " × " + i.qty).join(", ")}</p>
        <p><a href="#/pedido/${esc(o.number)}">Ver detalhes</a></p>
      </div>`).join("") : "<p>Nenhum pedido ainda.</p>";
  } else if (tab === "clientes") {
    body = users().map(u => `
      <div class="admin-card"><h3>${esc(u.name)}</h3>
      <p>${esc(u.email)} · ${u.role === "admin" ? "Administrador" : "Cliente"} · ${orders().filter(o => o.email === u.email).length} pedido(s)</p></div>`).join("");
  } else if (tab === "cupons") {
    body = `
    <div class="admin-card"><h3>Cupons ativos</h3>
      ${coupons().map(c => `<p><strong>${esc(c.code)}</strong> — ${c.percent}% OFF — ${esc(c.description)}</p>`).join("")}
    </div>
    <form class="form-card" style="margin:0" onsubmit="saveCoupon(event)">
      <h3 style="margin-top:0">Criar cupom</h3>
      <label for="cp-code">Código</label>
      <input id="cp-code" required placeholder="Ex.: PROMO20">
      <label for="cp-percent">Desconto (%)</label>
      <input id="cp-percent" type="number" min="1" max="100" required placeholder="20">
      <label for="cp-desc">Descrição</label>
      <input id="cp-desc" placeholder="20% OFF">
      <p style="margin-top:14px"><button class="btn" type="submit">Criar cupom</button></p>
    </form>`;
  }
  return `
  <h1>Painel administrativo</h1>
  <p class="muted">Logado como ${esc(currentUser().name)} · <a href="#/conta">Minha conta</a></p>
  <div class="tabs">${tabs.map(([k, label]) => `<button type="button" class="${tab === k ? "active" : ""}" onclick="go('#/admin?aba=${k}')">${label}</button>`).join("")}</div>
  ${body}`;
}

let __uploadDataUrl = null;
function openProductForm(id) {
  const p = id ? products().find(x => x.id === id) : null;
  __uploadDataUrl = p && p.imgData ? p.imgData : null;
  const slot = document.getElementById("product-form-slot");
  slot.innerHTML = `
  <form class="form-card wide" style="margin:0 0 20px" onsubmit="saveProduct(event, ${p ? p.id : "null"})">
    <h2 style="margin-top:0">${p ? "Editar produto #" + p.id : "Novo produto"}</h2>
    <label for="pf-nome">Nome *</label>
    <input id="pf-nome" required minlength="2" value="${p ? esc(p.name) : ""}">
    <label for="pf-desc">Descrição</label>
    <textarea id="pf-desc" rows="3">${p ? esc(p.desc) : ""}</textarea>
    <label for="pf-cat">Categoria *</label>
    <select id="pf-cat">${CATEGORIES.map(c => `<option value="${c}" ${p && p.category === c ? "selected" : ""}>${c}</option>`).join("")}</select>
    <label for="pf-img">Imagem (escolha uma imagem pronta)</label>
    <select id="pf-img">
      <option value="">Sem imagem</option>
      ${READY_IMAGES.map(i => `<option value="${i.key}" ${p && p.img === i.key ? "selected" : ""}>${i.label}</option>`).join("")}
    </select>
    <label for="pf-upload">Ou envie uma imagem do dispositivo (JPG, PNG ou WebP, até 5 MB)</label>
    <input id="pf-upload" type="file" accept="image/jpeg,image/png,image/webp">
    <img id="pf-preview" class="preview-img" style="display:none" alt="Prévia da imagem enviada">
    <p class="muted">A imagem enviada passa a ser a foto do produto na vitrine, no catálogo, no carrinho e no checkout.</p>
    <div class="two-col">
      <div>
        <label for="pf-price">Preço (R$) *</label>
        <input id="pf-price" type="number" min="0.01" step="0.01" required value="${p ? p.price : ""}" placeholder="119,90">
      </div>
      <div>
        <label for="pf-promo">Preço promocional (R$, opcional)</label>
        <input id="pf-promo" type="number" min="0.01" step="0.01" value="${p && p.promo ? p.promo : ""}" placeholder="89,90">
      </div>
    </div>
    <label for="pf-stock">Estoque *</label>
    <input id="pf-stock" type="number" min="0" step="1" required value="${p ? p.stock : 0}">
    <div class="checkbox-row"><input type="checkbox" id="pf-featured" ${p && p.tags.includes("featured") ? "checked" : ""}> <label for="pf-featured" style="margin:0">Destaque</label></div>
    <div class="checkbox-row"><input type="checkbox" id="pf-best" ${p && p.tags.includes("bestseller") ? "checked" : ""}> <label for="pf-best" style="margin:0">Mais vendido</label></div>
    <div class="checkbox-row"><input type="checkbox" id="pf-new" ${p && p.tags.includes("new") ? "checked" : ""}> <label for="pf-new" style="margin:0">Novidade</label></div>
    <div class="checkbox-row"><input type="checkbox" id="pf-active" ${!p || p.stock > 0 ? "checked" : ""}> <label for="pf-active" style="margin:0">Ativo (visível na loja)</label></div>
    <p style="margin-top:16px"><button class="btn" type="submit">Salvar produto</button>
    <button class="btn btn-secondary" type="button" onclick="document.getElementById('product-form-slot').innerHTML=''">Cancelar</button></p>
  </form>`;
  const upload = document.getElementById("pf-upload");
  upload.addEventListener("change", () => {
    const file = upload.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { toast("A imagem deve ter no máximo 5 MB."); upload.value = ""; return; }
    if (!/^image\/(jpeg|png|webp)$/.test(file.type)) { toast("Envie uma imagem JPG, PNG ou WebP."); upload.value = ""; return; }
    const reader = new FileReader();
    reader.onload = () => {
      __uploadDataUrl = reader.result;
      const prev = document.getElementById("pf-preview");
      prev.src = reader.result;
      prev.style.display = "block";
      toast("Imagem carregada. Confira a prévia.");
    };
    reader.readAsDataURL(file);
  });
  if (__uploadDataUrl) {
    const prev = document.getElementById("pf-preview");
    prev.src = __uploadDataUrl;
    prev.style.display = "block";
  }
  if (typeof slot.scrollIntoView === "function") slot.scrollIntoView({ behavior: "smooth" });
}
function saveProduct(e, id) {
  e.preventDefault();
  const name = document.getElementById("pf-nome").value.trim();
  const price = Number(document.getElementById("pf-price").value);
  const promoRaw = document.getElementById("pf-promo").value;
  const promo = promoRaw ? Number(promoRaw) : null;
  const stock = Number(document.getElementById("pf-stock").value);
  if (name.length < 2) { toast("Informe o nome do produto."); return false; }
  if (!(price > 0)) { toast("Informe um preço válido."); return false; }
  if (promo != null && !(promo > 0 && promo < price)) { toast("O preço promocional deve ser maior que zero e menor que o preço."); return false; }
  const tags = [];
  if (document.getElementById("pf-featured").checked) tags.push("featured");
  if (document.getElementById("pf-best").checked) tags.push("bestseller");
  if (document.getElementById("pf-new").checked) tags.push("new");
  const list = products();
  const data = {
    name,
    desc: document.getElementById("pf-desc").value.trim(),
    category: document.getElementById("pf-cat").value,
    img: document.getElementById("pf-img").value || "tshirt-black",
    imgData: __uploadDataUrl || null,
    price, promo, stock, tags
  };
  if (id) {
    const p = list.find(x => x.id === id);
    Object.assign(p, data);
    toast("Produto atualizado.");
  } else {
    data.id = Math.max(0, ...list.map(x => x.id)) + 1;
    list.push(data);
    toast("Produto cadastrado.");
  }
  saveProducts(list);
  __uploadDataUrl = null;
  render();
  return false;
}
function askDeleteProduct(id) {
  const p = products().find(x => x.id === id);
  if (!p) return;
  confirmModal("Excluir produto?", `Tem certeza que deseja excluir "${p.name}"? Esta ação é permanente e o produto some da vitrine e do catálogo.`, "Excluir", () => {
    saveProducts(products().filter(x => x.id !== id));
    toast("Produto excluído.");
    render();
  });
}
function saveCoupon(e) {
  e.preventDefault();
  const code = document.getElementById("cp-code").value.trim().toUpperCase();
  const percent = Number(document.getElementById("cp-percent").value);
  const desc = document.getElementById("cp-desc").value.trim();
  const list = coupons();
  if (list.some(c => c.code === code)) { toast("Já existe um cupom com este código."); return false; }
  list.push({ code, percent, description: desc });
  LS.set("um_coupons", list);
  toast("Cupom " + code + " criado.");
  render();
  return false;
}

/* ---------------- Políticas (CDC e LGPD) ---------------- */
const OWNER = "[a preencher pelo proprietário]";
const POLICIES = {
  termos: { title: "Termos de uso", body: `
    <p><strong>Última atualização:</strong> dezembro de 2026.</p>
    <h2>1. A loja</h2>
    <p>A USEMEDRADO é uma loja virtual de roupas e acessórios, operada por ${OWNER} (CNPJ: ${OWNER}), com endereço em ${OWNER} e contato pelo e-mail ${OWNER}.</p>
    <h2>2. Aceitação</h2>
    <p>Ao navegar e comprar nesta loja, você concorda com estes Termos de Uso e com a nossa Política de Privacidade. Se não concordar, não utilize a loja.</p>
    <h2>3. Cadastro</h2>
    <p>Para comprar, você pode navegar como visitante ou criar uma conta informando dados verdadeiros e atualizados. Você é responsável por manter a confidencialidade da sua senha.</p>
    <h2>4. Produtos e preços</h2>
    <p>As imagens são ilustrativas. Os preços, condições de pagamento e disponibilidade podem mudar sem aviso prévio, valendo o preço exibido no momento da confirmação do pedido. Reservamo-nos o direito de corrigir erros de digitação em preços e descrições.</p>
    <h2>5. Pedidos e pagamento</h2>
    <p>O pedido só é confirmado após a confirmação do pagamento. Nos pagamentos por boleto, o pedido é cancelado se o boleto não for pago até o vencimento.</p>
    <h2>6. Entrega</h2>
    <p>Os prazos de entrega são estimados e contam a partir da confirmação do pagamento. Atrasos de transportadoras não geram direito a indenização, sem prejuízo do direito de arrependimento.</p>
    <h2>7. Trocas e devoluções</h2>
    <p>Valem as regras da nossa <a href="#/politica/trocas">Política de Troca e Devolução</a>, conforme o Código de Defesa do Consumidor (Lei 8.078/1990).</p>
    <h2>8. Propriedade intelectual</h2>
    <p>Marca, logotipo, textos e imagens desta loja são de titularidade da USEMEDRADO e não podem ser copiados sem autorização.</p>
    <h2>9. Foro</h2>
    <p>Fica eleito o foro da comarca de domicílio do consumidor, conforme o Código de Defesa do Consumidor.</p>` },
  privacidade: { title: "Política de privacidade (LGPD)", body: `
    <p><strong>Última atualização:</strong> dezembro de 2026. Esta política segue a Lei Geral de Proteção de Dados (Lei 13.709/2018 — LGPD).</p>
    <h2>1. Quem somos</h2>
    <p>Controladora dos dados: USEMEDRADO — ${OWNER} (CNPJ: ${OWNER}). Encarregado de dados (DPO): ${OWNER} — e-mail ${OWNER}.</p>
    <h2>2. Dados que coletamos</h2>
    <ul>
      <li><strong>Cadastro e compra:</strong> nome, e-mail, telefone, endereço de entrega e dados do pedido.</li>
      <li><strong>Pagamento:</strong> os dados de pagamento são processados pelo gateway de pagamento; a loja não armazena o número completo do cartão.</li>
      <li><strong>Navegação:</strong> cookies e dados de uso, conforme a <a href="#/politica/cookies">Política de Cookies</a>.</li>
    </ul>
    <h2>3. Para que usamos seus dados</h2>
    <p>Processar e entregar pedidos, atender você, prevenir fraudes, cumprir obrigações legais e, com o seu consentimento, enviar ofertas. Não vendemos seus dados pessoais.</p>
    <h2>4. Compartilhamento</h2>
    <p>Compartilhamos apenas o necessário com transportadoras, gateway de pagamento e autoridades, quando exigido por lei.</p>
    <h2>5. Seus direitos (LGPD, art. 18)</h2>
    <p>Você pode pedir confirmação de tratamento, acesso, correção, anonimização, bloqueio ou eliminação dos seus dados, portabilidade e revogação do consentimento. Para exercer seus direitos, escreva para ${OWNER}.</p>
    <h2>6. Segurança e retenção</h2>
    <p>Adotamos medidas técnicas e administrativas para proteger seus dados. Guardamos os dados pelo tempo necessário às finalidades acima e às obrigações legais.</p>
    <h2>7. Menores de idade</h2>
    <p>A loja não é dirigida a menores de 18 anos. Compras por menores devem ser feitas com autorização dos pais ou responsáveis.</p>` },
  trocas: { title: "Política de troca e devolução", body: `
    <p>Conforme o Código de Defesa do Consumidor (Lei 8.078/1990).</p>
    <h2>1. Direito de arrependimento (art. 49 do CDC)</h2>
    <p>Você tem <strong>7 dias corridos</strong>, contados do recebimento, para desistir da compra feita pela internet, sem precisar justificar. Devolvemos o valor integral pago, incluindo o frete da entrega, e o custo da devolução é nosso quando a desistência é exercida dentro do prazo.</p>
    <h2>2. Troca por tamanho ou modelo</h2>
    <p>Em até <strong>30 dias corridos</strong> do recebimento, você pode trocar por outro tamanho ou modelo, desde que o produto esteja sem uso, com etiquetas e na embalagem original. O frete da troca é por conta do cliente, exceto quando houver erro nosso no envio.</p>
    <h2>3. Produto com defeito (arts. 18 e 26 do CDC)</h2>
    <p>Em caso de defeito, você tem até <strong>90 dias</strong> para reclamar. O produto será reparado, substituído ou reembolsado, conforme o CDC.</p>
    <h2>4. Como solicitar</h2>
    <p>Entre em contato pelo e-mail ${OWNER} ou pelo telefone ${OWNER}, informando o número do pedido. Você receberá as instruções de postagem e o prazo de análise (até 5 dias úteis após o recebimento do produto).</p>
    <h2>5. Reembolso</h2>
    <p>O reembolso é feito pelo mesmo meio de pagamento da compra: Pix em até 5 dias úteis; cartão de crédito conforme o fechamento da fatura; boleto por depósito em até 10 dias úteis.</p>` },
  entrega: { title: "Política de entrega", body: `
    <h2>1. Prazo</h2>
    <p>O prazo de entrega é estimado no carrinho a partir do CEP e passa a contar após a confirmação do pagamento: Pix e cartão, confirmação imediata; boleto, 1 a 2 dias úteis após o pagamento.</p>
    <h2>2. Frete</h2>
    <p>O frete é calculado por CEP, conforme a tabela exibida no carrinho. Pedidos acima de R$ 299,00 (após descontos) têm frete grátis.</p>
    <h2>3. Rastreio</h2>
    <p>Após o envio, você acompanha o pedido na área <a href="#/conta">Meus pedidos</a> e pelo código de rastreio enviado por e-mail.</p>
    <h2>4. Recebimento</h2>
    <p>Confira o produto no ato do recebimento. Se a embalagem estiver violada ou o produto danificado, recuse o recebimento ou registre a ocorrência e avise a loja em até 48 horas pelo e-mail ${OWNER}.</p>
    <h2>5. Atrasos</h2>
    <p>Atrasos por greves, feriados ou problemas da transportadora serão comunicados por e-mail, sem prejuízo do seu direito de arrependimento.</p>` },
  pagamento: { title: "Política de pagamento", body: `
    <h2>1. Meios aceitos</h2>
    <ul>
      <li><strong>Pix:</strong> aprovação imediata após a confirmação do pagamento.</li>
      <li><strong>Cartão de crédito:</strong> à vista ou em até 10x sem juros, conforme o valor do pedido.</li>
      <li><strong>Boleto bancário:</strong> vencimento em 2 dias úteis; o pedido é enviado após a compensação.</li>
    </ul>
    <h2>2. Segurança</h2>
    <p>Os pagamentos são processados por gateway certificado, com criptografia. A loja não armazena o número completo do seu cartão.</p>
    <h2>3. Falha no pagamento</h2>
    <p>Se o pagamento for recusado, o pedido fica aguardando e você pode tentar outro meio de pagamento em <a href="#/conta">Meus pedidos</a>.</p>
    <h2>4. Preços e descontos</h2>
    <p>Cupons de desconto têm validade e regras próprias, informadas no momento da aplicação. Descontos não são cumulativos, salvo indicação em contrário.</p>` },
  cookies: { title: "Política de cookies", body: `
    <p>Conforme a LGPD (Lei 13.709/2018).</p>
    <h2>1. O que são cookies</h2>
    <p>Cookies são pequenos arquivos salvos no seu navegador para lembrar preferências (como o tema claro/escuro), manter seu carrinho e sua sessão, e entender como a loja é usada.</p>
    <h2>2. Quais usamos</h2>
    <ul>
      <li><strong>Estritamente necessários:</strong> carrinho, login e segurança. Sem eles a loja não funciona.</li>
      <li><strong>Preferências:</strong> tema do site e filtros usados.</li>
      <li><strong>Analíticos:</strong> estatísticas anônimas de acesso, apenas com o seu consentimento.</li>
    </ul>
    <h2>3. Como gerenciar</h2>
    <p>Você pode apagar ou bloquear cookies nas configurações do seu navegador. Bloquear os cookies necessários pode impedir a finalização da compra.</p>` }
};
function viewPolicy(slug) {
  const p = POLICIES[slug];
  if (!p) return `<h1>Política não encontrada</h1><p><a class="btn" href="#/">Voltar à página inicial</a></p>`;
  const links = Object.entries(POLICIES).map(([k, v]) => `<li><a href="#/politica/${k}" ${k === slug ? 'aria-current="page"' : ""}>${v.title}</a></li>`).join("");
  return `
  <div class="policy">
    <p><a href="#/">&larr; Voltar à loja</a></p>
    <h1>${esc(p.title)}</h1>
    ${p.body}
    <hr>
    <h2>Outras políticas</h2>
    <ul>${links}</ul>
    <p class="muted">Dúvidas? Fale com a gente: e-mail ${OWNER} · telefone ${OWNER}.</p>
  </div>`;
}
function viewHelp() {
  return `
  <div class="policy">
    <h1>Central de ajuda</h1>
    <h2>Como comprar</h2>
    <p>Escolha o produto, clique em "Adicionar ao carrinho", confira o carrinho, aplique seu cupom, calcule o frete pelo CEP e finalize o pedido escolhendo Pix, cartão ou boleto.</p>
    <h2>Como acompanhar meu pedido?</h2>
    <p>Entre em <a href="#/conta">Minha conta</a> e abra "Meus pedidos". Lá você vê o status e o progresso da entrega.</p>
    <h2>Como trocar ou devolver?</h2>
    <p>Veja a <a href="#/politica/trocas">Política de Troca e Devolução</a>: 7 dias para arrependimento, 30 dias para troca de tamanho e 90 dias para defeito.</p>
    <h2>Quais são os meios de pagamento?</h2>
    <p>Pix, cartão de crédito em até 10x sem juros e boleto. Detalhes na <a href="#/politica/pagamento">Política de Pagamento</a>.</p>
    <h2>Esqueci minha senha</h2>
    <p>Nesta versão demonstrativa, use as contas de demonstração na tela de login ou crie uma nova conta.</p>
    <h2>Fale conosco</h2>
    <p>E-mail: ${OWNER} · Telefone: ${OWNER} · Atendimento: seg. a sex., 9h às 18h.</p>
  </div>`;
}
function viewAbout() {
  return `
  <div class="policy">
    <h1>Sobre a USEMEDRADO</h1>
    <p>A USEMEDRADO é uma loja de roupas e acessórios essenciais, em preto, branco e cinza. Peças básicas premium, modelagem limpa e preço justo — o guarda-roupa essencial, sem complicação.</p>
    <p>Nossa missão é oferecer o básico bem feito: tecidos de qualidade, caimento certo e compra simples, segura e transparente.</p>
    <h2>Dados da loja</h2>
    <p>Razão social: ${OWNER}<br>CNPJ: ${OWNER}<br>Endereço: ${OWNER}<br>E-mail: ${OWNER}<br>Telefone: ${OWNER}</p>
    <p class="muted">Os dados acima ainda serão preenchidos pelo proprietário da loja.</p>
  </div>`;
}

/* ---------------- Cabeçalho, tema e inicialização ---------------- */
function buildNav() {
  const nav = document.getElementById("category-nav");
  const all = `<a href="#/catalogo">Todos</a>`;
  nav.innerHTML = all + CATEGORIES.map(c => `<a href="#/catalogo?cat=${encodeURIComponent(c)}" data-cat="${esc(c)}">${esc(c)}</a>`).join("") + `<a href="#/politica/trocas">Trocas</a><a href="#/ajuda">Ajuda</a>`;
  const foot = document.getElementById("footer-categories");
  foot.innerHTML = CATEGORIES.map(c => `<li><a href="#/catalogo?cat=${encodeURIComponent(c)}">${esc(c)}</a></li>`).join("");
}
function initTheme() {
  const saved = LS.get("um_theme", "auto");
  const select = document.getElementById("theme-select");
  select.value = saved;
  document.documentElement.setAttribute("data-theme", saved);
  select.addEventListener("change", () => {
    LS.set("um_theme", select.value);
    document.documentElement.setAttribute("data-theme", select.value);
  });
}
function afterRender() {
  // alternância Pix/cartão no checkout
  const cardRadio = document.getElementById("pay-card");
  if (cardRadio) {
    const toggle = () => {
      document.getElementById("card-fields").style.display = cardRadio.checked ? "block" : "none";
    };
    document.querySelectorAll('input[name="pay"]').forEach(r => r.addEventListener("change", toggle));
    toggle();
  }
  // marca categoria ativa no menu
  const { query } = parseHash();
  if (query.cat) {
    const link = document.querySelector(`#category-nav a[data-cat="${CSS.escape(query.cat)}"]`);
    if (link) link.classList.add("active");
  }
}
function init() {
  seed();
  buildNav();
  initTheme();
  updateCartCount();
  document.getElementById("search-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const term = document.getElementById("search-input").value.trim();
    go(term ? "#/catalogo?busca=" + encodeURIComponent(term) : "#/catalogo");
  });
  document.getElementById("account-btn").addEventListener("click", () => go("#/conta"));
  document.getElementById("cart-btn").addEventListener("click", () => go("#/carrinho"));
  render();
}
document.addEventListener("DOMContentLoaded", init);
