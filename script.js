/* LOKALA – semua logika toko: data, keranjang, halaman, router */
/* Pengaturan toko – ganti nama brand, nomor WhatsApp (format 62...), alamat */
const CONFIG = {
  brand: "LOKALA",
  wa: "6281234567890",
  alamat: "Jl. Pengayoman No. 12, Makassar",
  email: "halo@lokala.id",
  ig: "@lokala.id",
};
const KATEGORI = ["kaos", "kemeja", "hoodie", "jaket", "celana"];
const VOUCHER = { DISKON10: 0.1, HEMAT20: 0.2 };
const UKURAN = ["S", "M", "L", "XL", "XXL"];

const u = (id, w = 800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=85`;

const KAT_IMG = {
  kaos: u("1521572163474-6864f9cf17ab"),
  kemeja: u("1602810318383-e386cc2a3ccf"),
  hoodie: u("1556821840-3a63f95609a7"),
  jaket: u("1551028719-00167b16eac5"),
  celana: u("1624378439575-d8705ad7ae80"),
};

const PROD_IMG = {
  1: [u("1521572163474-6864f9cf17ab"), u("1583743814966-8936f5b7be1a"), u("1503342217505-b0a15ec3261c")],
  2: [u("1503342217505-b0a15ec3261c"), u("1521572267360-ee0c2909d518"), u("1583743814966-8936f5b7be1a")],
  3: [u("1583743814966-8936f5b7be1a"), u("1521572163474-6864f9cf17ab"), u("1521572267360-ee0c2909d518")],
  4: [u("1602810318383-e386cc2a3ccf"), u("1596755094514-f87e34085b2c"), u("1598033129183-c4f50c736f10")],
  5: [u("1596755094514-f87e34085b2c"), u("1598033129183-c4f50c736f10"), u("1602810318383-e386cc2a3ccf")],
  6: [u("1598033129183-c4f50c736f10"), u("1602810318383-e386cc2a3ccf"), u("1596755094514-f87e34085b2c")],
  7: [u("1556821840-3a63f95609a7"), u("1556905055-8f358a7a47b2"), u("1576566588028-4147f3842f27")],
  8: [u("1556905055-8f358a7a47b2"), u("1556821840-3a63f95609a7"), u("1576566588028-4147f3842f27")],
  9: [u("1551028719-00167b16eac5"), u("1548883354-7622d03aca27"), u("1516257984-b1b4d707412e")],
  10: [u("1576995853123-5a10305d93c0"), u("1485811661309-ab85183a729c"), u("1551028719-00167b16eac5")],
  11: [u("1624378439575-d8705ad7ae80"), u("1473966968600-fa809b869a1d"), u("1542272604-787c3835535d")],
  12: [u("1473966968600-fa809b869a1d"), u("1624378439575-d8705ad7ae80"), u("1542272604-787c3835535d")],
};

const DESK = {
  kaos: "Kaos bahan cotton combed 24s yang adem dan lembut. Jahitan rapi, sablon awet, potongan nyaman dipakai seharian.",
  kemeja:
    "Kemeja dengan bahan jatuh dan tidak mudah kusut. Cocok untuk santai maupun acara semi formal.",
  hoodie:
    "Hoodie fleece tebal tapi tidak gerah. Dalaman lembut, jahitan kuat, hangat saat cuaca dingin.",
  jaket:
    "Jaket ringan dengan lapisan yang tahan angin dan percikan air. Praktis dibawa bepergian.",
  celana:
    "Celana dengan bahan stretch yang fleksibel. Potongan rapi dan nyaman untuk aktivitas harian.",
};
const WARNA = [
  ["Hitam", "Putih"],
  ["Hitam", "Navy", "Olive"],
  ["Putih", "Krem"],
];
// [id, nama, kategori, harga, hargaDiskon(0=tidak), baru(1/0), stok]
const PRODUK = [
  [1, "Kaos Oversize Basic", "kaos", 149000, 0, 1, 25],
  [2, "Kaos Graphic Nusantara", "kaos", 169000, 129000, 0, 18],
  [3, "Kaos Boxy Heavyweight", "kaos", 189000, 0, 0, 12],
  [4, "Kemeja Flanel Kotak", "kemeja", 259000, 199000, 0, 10],
  [5, "Kemeja Linen Lengan Pendek", "kemeja", 229000, 0, 1, 14],
  [6, "Kemeja Oxford Polos", "kemeja", 249000, 0, 0, 9],
  [7, "Hoodie Zipper Fleece", "hoodie", 349000, 289000, 0, 15],
  [8, "Hoodie Pullover Essential", "hoodie", 329000, 0, 1, 20],
  [9, "Jaket Coach Windbreaker", "jaket", 389000, 0, 0, 8],
  [10, "Jaket Denim Washed", "jaket", 459000, 349000, 0, 6],
  [11, "Celana Cargo Utility", "celana", 299000, 0, 1, 16],
  [12, "Celana Chino Slim", "celana", 279000, 229000, 0, 0],
].map(([id, nama, kategori, harga, hargaDiskon, baru, stok], i) => ({
  id,
  nama,
  kategori,
  harga,
  hargaDiskon,
  baru,
  stok,
  ukuran: UKURAN,
  warna: WARNA[i % 3],
  gambar: PROD_IMG[id],
  deskripsi: DESK[kategori],
}));

/* Utilitas + logika keranjang (localStorage) */
const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)];
const rp = (n) => "Rp " + n.toLocaleString("id-ID");
const hargaAkhir = (p) => p.hargaDiskon || p.harga;
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const getCart = () => {
  try {
    return JSON.parse(localStorage.getItem("cart")) || [];
  } catch {
    return [];
  }
};
const saveCart = (c) => {
  localStorage.setItem("cart", JSON.stringify(c));
  updateBadge();
};
const getVoucher = () => localStorage.getItem("voucher") || "";
function addToCart(id, ukuran, warna, qty = 1) {
  const p = PRODUK.find((x) => x.id == id),
    c = getCart();
  const i = c.findIndex(
    (x) => x.id == id && x.ukuran == ukuran && x.warna == warna,
  );
  if (i > -1) c[i].qty = Math.min(c[i].qty + qty, p.stok);
  else c.push({ id, ukuran, warna, qty: Math.min(qty, p.stok) });
  saveCart(c);
  toast(`${p.nama} (${ukuran}, ${warna}) masuk keranjang`);
}
function updateBadge() {
  const n = getCart().reduce((a, b) => a + b.qty, 0);
  $$(".badge").forEach((b) => {
    b.textContent = n;
    b.hidden = !n;
  });
}
function toast(m) {
  const t = $("#toast");
  t.textContent = m;
  t.classList.add("show");
  clearTimeout(t._t);
  t._t = setTimeout(() => t.classList.remove("show"), 2500);
}
function totals(ongkir = 0) {
  const sub = getCart().reduce(
    (a, i) => a + hargaAkhir(PRODUK.find((p) => p.id == i.id)) * i.qty,
    0,
  );
  const disc = Math.round(sub * (VOUCHER[getVoucher()] || 0));
  return { sub, disc, ongkir, total: sub - disc + ongkir };
}

/* Ikon SVG */
const ICON_SEARCH = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`;
const ICON_BAG = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`;
const ICON_MENU = `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="7" y2="7"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="17" y2="17"/></svg>`;
const ICON_UP = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg>`;

/* Layout bersama + logika tiap halaman */
const app = $("#app");
const label = (p) =>
  p.stok == 0
    ? '<span class="tag out">SOLD OUT</span>'
    : p.hargaDiskon
      ? '<span class="tag sale">SALE</span>'
      : p.baru
        ? '<span class="tag">NEW</span>'
        : "";
const priceHtml = (p) =>
  p.hargaDiskon
    ? `<span class="price"><em>${rp(p.hargaDiskon)}</em><s>${rp(p.harga)}</s></span>`
    : `<span class="price">${rp(p.harga)}</span>`;
const card = (p) =>
  `<article class="card"><a class="img" href="#/produk/${p.id}">${label(p)}<img src="${p.gambar[0]}" alt="${p.nama}" loading="lazy"><img class="alt" src="${p.gambar[1]}" alt="" loading="lazy"></a><span class="card-cat">${cap(p.kategori)}</span><h3><a href="#/produk/${p.id}">${p.nama}</a></h3>${priceHtml(p)}<button class="btn quick" data-id="${p.id}" ${p.stok ? "" : "disabled"}>${p.stok ? "Tambah ke Keranjang" : "Stok habis"}</button></article>`;

/* ---- header, footer, toast ---- */
document.body.insertAdjacentHTML(
  "afterbegin",
  `<div class="top">Gratis ongkir untuk belanja di atas <strong>Rp 500.000</strong> · Pakai kode <code>DISKON10</code> untuk diskon 10%.</div>
<header id="site-header"><div class="wrap nav">
  <a class="logo" href="#/">${CONFIG.brand}<b>.</b></a>
  <nav class="menu" id="menu">
    <form class="search mobile-search" id="sf-mob"><input name="q" placeholder="Cari produk..." aria-label="Cari produk"><button aria-label="Cari">${ICON_SEARCH}</button></form>
    <a href="#/" data-nav="home">Beranda</a>
    ${KATEGORI.map((k) => `<a href="#/kategori/${k}" data-nav="kat-${k}">${cap(k)}</a>`).join("")}
    <a href="#/semua" data-nav="semua">Semua Produk</a>
  </nav>
  <div class="nav-actions">
    <form class="search" id="sf"><input name="q" placeholder="Cari produk..." aria-label="Cari produk"><button aria-label="Cari">${ICON_SEARCH}</button></form>
    <a class="cartlink" href="#/keranjang" aria-label="Keranjang belanja">${ICON_BAG}<span class="badge" hidden>0</span></a>
    <button class="burger" aria-label="Buka menu" aria-expanded="false">${ICON_MENU}</button>
  </div>
</div></header>`,
);

document.body.insertAdjacentHTML(
  "beforeend",
  `<footer><div class="wrap"><div class="fgrid">
<div><a class="logo" href="#/">${CONFIG.brand}<b>.</b></a><p style="color:var(--mute);margin-top:12px;max-width:34ch;font-size:.9rem">Pakaian lokal untuk dipakai setiap hari. Dibuat dengan bahan yang nyaman, potongan presisi, dan harga yang masuk akal.</p></div>
<div><h4>Belanja</h4><ul>${KATEGORI.map((k) => `<li><a href="#/kategori/${k}">${cap(k)}</a></li>`).join("")}</ul></div>
<div><h4>Bantuan</h4><ul><li><a href="#/keranjang">Keranjang</a></li><li><a href="#/checkout">Checkout</a></li><li><a href="#/produk/1">Panduan ukuran</a></li></ul></div>
<div><h4>Kontak</h4><ul><li>${CONFIG.alamat}</li><li>${CONFIG.email}</li><li><a href="https://wa.me/${CONFIG.wa}">WhatsApp</a></li><li><a href="https://instagram.com/${CONFIG.ig.slice(1)}">Instagram ${CONFIG.ig}</a></li></ul></div>
</div><div class="copy"><span>© ${new Date().getFullYear()} ${CONFIG.brand}. Semua hak dilindungi.</span><span>Crafted locally in Makassar</span></div></div></footer>
<div id="toast" role="status" aria-live="polite"></div><button id="top" aria-label="Kembali ke atas">${ICON_UP}</button>`,
);

const handleSearchSubmit = (e) => {
  e.preventDefault();
  const q = e.target.q.value.trim();
  e.target.reset();
  $("#menu").classList.remove("open");
  $(".burger").setAttribute("aria-expanded", "false");
  location.hash = q ? "#/cari/" + encodeURIComponent(q) : "#/";
};
$("#sf").onsubmit = handleSearchSubmit;
$("#sf-mob").onsubmit = handleSearchSubmit;

$(".burger").onclick = (e) => {
  const o = $("#menu").classList.toggle("open");
  e.currentTarget.setAttribute("aria-expanded", o);
};

const topBtn = $("#top");
const siteHeader = $("#site-header");
topBtn.onclick = () => scrollTo({ top: 0 });
addEventListener(
  "scroll",
  () => {
    topBtn.classList.toggle("show", scrollY > 500);
    siteHeader.classList.toggle("scrolled", scrollY > 12);
  },
  { passive: true },
);
updateBadge();

function updateActiveNav(routeA, routeB) {
  $$(".menu a").forEach((a) => a.classList.remove("active"));
  let key = "home";
  if (routeA === "kategori" && routeB) key = "kat-" + routeB;
  else if (routeA === "semua") key = "semua";
  else if (routeA) key = "";
  const target = key ? $(`.menu a[data-nav="${key}"]`) : null;
  if (target) target.classList.add("active");
}

/* fade-in saat scroll */
const io = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    }),
  { threshold: 0.08 },
);
const observe = () => $$(".fade:not(.in)").forEach((el) => io.observe(el));

/* tambah cepat dari kartu produk (ukuran M / ukuran pertama, warna pertama) */
document.addEventListener("click", (e) => {
  const b = e.target.closest(".quick");
  if (!b) return;
  const p = PRODUK.find((x) => x.id == b.dataset.id);
  addToCart(p.id, p.ukuran.includes("M") ? "M" : p.ukuran[0], p.warna[0]);
});

/* ---- BERANDA ---- */
function initHome(kat = "", q0 = "") {
  const f = { q: q0, kat, harga: "", ukuran: "", sort: "baru" };
  $("#f-q").value = f.q;
  $("#f-kat").innerHTML =
    '<option value="">Semua kategori</option>' +
    KATEGORI.map((k) => `<option value="${k}">${cap(k)}</option>`).join("");
  $("#f-kat").value = f.kat;

  $("#kategori").innerHTML = KATEGORI.map((k) => {
    const count = PRODUK.filter((p) => p.kategori === k).length;
    return `<a class="cat" href="#/kategori/${k}"><img src="${KAT_IMG[k]}" alt="Kategori ${k}" loading="lazy"><div class="cat-info"><span>${cap(k)}</span><small>${count} item</small></div></a>`;
  }).join("");

  $("#terbaru").innerHTML = PRODUK.filter((p) => p.baru)
    .slice(0, 4)
    .map(card)
    .join("");

  const copyBtn = $("#copy-promo");
  if (copyBtn) {
    copyBtn.onclick = () => {
      navigator.clipboard?.writeText("DISKON10").catch(() => {});
      toast("Kode DISKON10 disalin! Gunakan di keranjang.");
    };
  }

  const render = () => {
    let l = PRODUK.filter(
      (p) =>
        (!f.q || p.nama.toLowerCase().includes(f.q.toLowerCase())) &&
        (!f.kat || p.kategori == f.kat) &&
        (!f.ukuran || p.ukuran.includes(f.ukuran)),
    );
    if (f.harga) {
      const [a, b] = f.harga.split("-").map(Number);
      l = l.filter((p) => hargaAkhir(p) >= a && hargaAkhir(p) < b);
    }
    l.sort((a, b) =>
      f.sort == "murah"
        ? hargaAkhir(a) - hargaAkhir(b)
        : f.sort == "mahal"
          ? hargaAkhir(b) - hargaAkhir(a)
          : b.baru - a.baru || b.id - a.id,
    );
    $("#grid").innerHTML =
      l.map(card).join("") ||
      `<div style="grid-column:1/-1;text-align:center;padding:40px 0;color:var(--mute)"><p style="margin-bottom:14px">Produk tidak ditemukan. Coba ubah kata kunci atau filter.</p><a class="btn out" href="#/semua">Reset filter</a></div>`;
    $("#count").textContent = l.length + " produk";
  };
  [
    ["q", "#f-q"],
    ["kat", "#f-kat"],
    ["harga", "#f-harga"],
    ["ukuran", "#f-ukuran"],
    ["sort", "#f-sort"],
  ].forEach(([k, s]) =>
    $(s).addEventListener("input", (e) => {
      f[k] = e.target.value;
      render();
    }),
  );
  render();
}

/* ---- DETAIL PRODUK ---- */
function initProduct(id) {
  const p = PRODUK.find((x) => x.id == id);
  if (!p) {
    app.innerHTML =
      '<div class="wrap empty"><h2>Produk tidak ditemukan</h2><p>Produk ini mungkin sudah tidak dijual.</p><a class="btn" href="#/">Lihat semua produk</a></div>';
    return;
  }
  document.title = `${p.nama} | ${CONFIG.brand}`;
  let uk = "",
    wr = p.warna[0],
    qty = 1;
  const chart = [
    ["S", 52, 68],
    ["M", 54, 70],
    ["L", 56, 72],
    ["XL", 58, 74],
    ["XXL", 60, 76],
  ];
  app.innerHTML = `<div class="wrap"><p class="crumb"><a href="#/">Beranda</a> / <a href="#/kategori/${p.kategori}">${cap(p.kategori)}</a> / ${p.nama}</p>
  <div class="detail"><div class="gal"><img class="main" id="main" src="${p.gambar[0]}" alt="${p.nama}"><div class="thumbs">${p.gambar.map((g, i) => `<img src="${g}" class="${i ? "" : "on"}" alt="Foto ${i + 1} ${p.nama}">`).join("")}</div></div>
  <div class="info"><span class="sec-kicker">${cap(p.kategori)}</span><h1>${p.nama}</h1>${priceHtml(p)}<p>${p.deskripsi}</p>
  <div class="opt"><b>Ukuran</b><div class="chips" id="uk">${p.ukuran.map((u) => `<button class="chip" data-v="${u}">${u}</button>`).join("")}</div></div>
  <div class="opt"><b>Warna</b><div class="chips" id="wr">${p.warna.map((w, i) => `<button class="chip ${i ? "" : "on"}" data-v="${w}">${w}</button>`).join("")}</div></div>
  <div class="opt"><b>Jumlah <small style="font-weight:400;color:var(--mute)">(stok ${p.stok})</small></b><div class="qty"><button id="m" aria-label="Kurangi">−</button><span id="q">1</span><button id="pl" aria-label="Tambah">+</button></div></div>
  <button class="btn" id="add" style="width:100%" ${p.stok ? "" : "disabled"}>${p.stok ? "Tambah ke Keranjang" : "Stok habis"}</button>
  <details id="size" open><summary>Panduan ukuran (cm)</summary><table><tr><th>Ukuran</th><th>Lebar dada</th><th>Panjang</th></tr>${chart.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</table></details></div></div>
  <section class="sec"><div class="sec-head"><div><span class="sec-kicker">Rekomendasi</span><h2>Produk terkait</h2></div></div><div class="grid">${PRODUK.filter(
    (x) =>
      (x.kategori == p.kategori && x.id != p.id) ||
      (x.baru && x.kategori != p.kategori),
  )
    .slice(0, 4)
    .map(card)
    .join("")}</div></section></div>`;
  const pick = (box, cb) =>
    $(box).addEventListener("click", (e) => {
      const c = e.target.closest(".chip");
      if (!c) return;
      $$(".chip", $(box)).forEach((x) => x.classList.remove("on"));
      c.classList.add("on");
      cb(c.dataset.v);
    });
  pick("#uk", (v) => (uk = v));
  pick("#wr", (v) => (wr = v));
  $(".thumbs").onclick = (e) => {
    if (e.target.tagName != "IMG") return;
    $("#main").src = e.target.src;
    $$(".thumbs img").forEach((i) => i.classList.remove("on"));
    e.target.classList.add("on");
  };
  $("#m").onclick = () => ($("#q").textContent = qty = Math.max(1, qty - 1));
  $("#pl").onclick = () =>
    ($("#q").textContent = qty = Math.min(p.stok, qty + 1));
  $("#add").onclick = () =>
    uk
      ? addToCart(p.id, uk, wr, qty)
      : toast("Pilih ukuran dulu sebelum masuk keranjang");
}

/* ---- KERANJANG ---- */
function initCart() {
  const draw = () => {
    const c = getCart();
    if (!c.length) {
      app.innerHTML =
        '<div class="wrap empty"><h2>Keranjang masih kosong</h2><p>Pilih produk favoritmu dan tambahkan ke keranjang.</p><a class="btn" href="#/semua">Mulai belanja</a></div>';
      return;
    }
    const t = totals();
    app.innerHTML = `<div class="wrap sec"><div class="sec-head"><div><span class="sec-kicker">Belanjaanmu</span><h2>Keranjang belanja</h2></div></div><div class="cartwrap"><div>${c
      .map((i, n) => {
        const p = PRODUK.find((x) => x.id == i.id);
        return `<div class="item"><a href="#/produk/${p.id}"><img src="${p.gambar[0]}" alt="${p.nama}"></a><div><a href="#/produk/${p.id}"><b>${p.nama}</b></a><br><small>Ukuran ${i.ukuran} · ${i.warna}</small><br>${priceHtml(p)}<br><button class="rm" data-n="${n}" data-a="rm">Hapus</button></div><div class="qty"><button data-n="${n}" data-a="-" aria-label="Kurangi">−</button><span>${i.qty}</span><button data-n="${n}" data-a="+" aria-label="Tambah">+</button></div></div>`;
      })
      .join("")}</div>
    <aside class="box"><h3>Ringkasan</h3><div class="row"><span>Subtotal</span><span>${rp(t.sub)}</span></div>${t.disc ? `<div class="row"><span>Diskon (${getVoucher()})</span><span>−${rp(t.disc)}</span></div>` : ""}<div class="row tot"><span>Total</span><span>${rp(t.total)}</span></div>
    <div class="voucher"><input id="vc" placeholder="Kode voucher" value="${getVoucher()}" aria-label="Kode voucher"><button class="btn out" id="vb">Pakai</button></div><a class="btn" style="display:flex" href="#/checkout">Lanjut ke checkout</a></aside></div></div>`;
  };
  app.onclick = (e) => {
    const b = e.target.closest("[data-a]");
    if (b) {
      const c = getCart(),
        i = c[b.dataset.n],
        p = PRODUK.find((x) => x.id == i.id);
      if (b.dataset.a == "rm") c.splice(b.dataset.n, 1);
      else
        i.qty = Math.min(
          p.stok,
          Math.max(1, i.qty + (b.dataset.a == "+" ? 1 : -1)),
        );
      saveCart(c);
      draw();
      return;
    }
    if (e.target.id == "vb") {
      const v = $("#vc").value.trim().toUpperCase();
      if (!v) {
        localStorage.removeItem("voucher");
      } else if (VOUCHER[v]) {
        localStorage.setItem("voucher", v);
        toast("Voucher berhasil dipakai");
      } else {
        localStorage.removeItem("voucher");
        toast("Kode voucher tidak valid");
      }
      draw();
    }
  };
  draw();
}

/* ---- CHECKOUT ---- */
function initCheckout() {
  if (!getCart().length) {
    app.innerHTML =
      '<div class="wrap empty"><h2>Belum ada yang dibeli</h2><p>Tambahkan produk ke keranjang sebelum checkout.</p><a class="btn" href="#/semua">Lihat produk</a></div>';
    return;
  }
  const KURIR = { JNE: 15000, "J&T": 14000, SiCepat: 13000 },
    BAYAR = ["Transfer Bank", "E-Wallet", "COD"];
  const field = (id, l, t = "text", full) =>
    `<div class="${full ? "full" : ""}"><label for="${id}">${l}</label><input id="${id}" name="${id}" type="${t}"><span class="err" data-for="${id}"></span></div>`;
  app.innerHTML = `<div class="wrap sec"><div class="sec-head"><div><span class="sec-kicker">Selesaikan Pesanan</span><h2>Checkout</h2></div></div><div class="cartwrap"><form class="form" id="frm" novalidate>
  <h3 style="margin-top:0">Data penerima</h3>${field("nama", "Nama lengkap")}${field("hp", "Nomor HP", "tel")}${field("email", "Email", "email", 1)}
  <div class="full"><label for="alamat">Alamat lengkap</label><textarea id="alamat" rows="3"></textarea><span class="err" data-for="alamat"></span></div>${field("kota", "Kota")}${field("pos", "Kode pos")}
  <div class="full"><label for="catatan">Catatan (opsional)</label><textarea id="catatan" rows="2"></textarea></div>
  <h3>Kurir</h3><div class="full opts">${Object.entries(KURIR)
    .map(
      ([k, v], i) =>
        `<label><input type="radio" name="kurir" value="${k}" ${i ? "" : "checked"}>${k}<span>${rp(v)}</span></label>`,
    )
    .join("")}</div>
  <h3>Pembayaran</h3><div class="full opts">${BAYAR.map((k, i) => `<label><input type="radio" name="bayar" value="${k}" ${i ? "" : "checked"}>${k}</label>`).join("")}</div>
  <button class="btn full" type="submit">Buat pesanan</button></form>
  <aside class="box"><h3>Pesanan kamu</h3><div id="sum"></div></aside></div></div>
  <div class="modal" id="modal" hidden role="dialog" aria-modal="true"><div><h2>Pesanan dibuat</h2><p>Terima kasih! Simpan nomor pesananmu:</p><div class="no" id="no"></div><p style="font-size:.9rem;color:var(--mute)">Kirim detail pesanan ke WhatsApp kami agar segera diproses.</p><a class="btn" id="wa" target="_blank" rel="noopener">Kirim pesanan via WhatsApp</a><a class="btn out" href="#/">Kembali belanja</a></div></div>`;
  const ongkir = () => {
    const k = $("[name=kurir]:checked").value,
      t = totals(0);
    return t.sub - t.disc >= 500000 ? 0 : KURIR[k];
  };
  const sum = () => {
    const t = totals(ongkir());
    $("#sum").innerHTML =
      getCart()
        .map((i) => {
          const p = PRODUK.find((x) => x.id == i.id);
          return `<div class="row"><span>${p.nama} (${i.ukuran}) ×${i.qty}</span><span>${rp(hargaAkhir(p) * i.qty)}</span></div>`;
        })
        .join("") +
      `<div class="row"><span>Subtotal</span><span>${rp(t.sub)}</span></div>${t.disc ? `<div class="row"><span>Diskon</span><span>−${rp(t.disc)}</span></div>` : ""}<div class="row"><span>Ongkir</span><span>${t.ongkir ? rp(t.ongkir) : "Gratis"}</span></div><div class="row tot"><span>Total</span><span>${rp(t.total)}</span></div>`;
  };
  sum();
  $$("[name=kurir]").forEach((r) => (r.onchange = sum));
  $("#frm").onsubmit = (e) => {
    e.preventDefault();
    const v = (id) => $("#" + id).value.trim(),
      rules = {
        nama: [v("nama").length >= 3, "Isi nama lengkap"],
        hp: [
          /^(\+62|62|0)8\d{7,12}$/.test(v("hp").replace(/[\s-]/g, "")),
          "Nomor HP tidak valid, contoh 081234567890",
        ],
        email: [/^\S+@\S+\.\S+$/.test(v("email")), "Format email tidak valid"],
        alamat: [v("alamat").length >= 10, "Isi alamat selengkap mungkin"],
        kota: [v("kota").length >= 2, "Isi nama kota"],
        pos: [/^\d{5}$/.test(v("pos")), "Kode pos terdiri dari 5 angka"],
      };
    let ok = true;
    Object.entries(rules).forEach(([k, [valid, msg]]) => {
      $(`[data-for=${k}]`).textContent = valid ? "" : msg;
      if (!valid) ok = false;
    });
    if (!ok) {
      toast("Periksa kembali data yang ditandai");
      return;
    }
    const t = totals(ongkir()),
      no = "LKL-" + Date.now().toString().slice(-8),
      kurir = $("[name=kurir]:checked").value,
      bayar = $("[name=bayar]:checked").value;
    const lines = getCart()
      .map((i) => {
        const p = PRODUK.find((x) => x.id == i.id);
        return `- ${p.nama} (${i.ukuran}, ${i.warna}) x${i.qty} = ${rp(hargaAkhir(p) * i.qty)}`;
      })
      .join("\n");
    const msg = `Halo ${CONFIG.brand}, saya mau order.\nNo. pesanan: ${no}\n\n${lines}\n\nSubtotal: ${rp(t.sub)}\nDiskon: ${rp(t.disc)}\nOngkir (${kurir}): ${rp(t.ongkir)}\nTotal: ${rp(t.total)}\nPembayaran: ${bayar}\n\nNama: ${v("nama")}\nHP: ${v("hp")}\nEmail: ${v("email")}\nAlamat: ${v("alamat")}, ${v("kota")} ${v("pos")}\nCatatan: ${v("catatan") || "-"}`;
    $("#no").textContent = no;
    $("#wa").href =
      `https://wa.me/${CONFIG.wa}?text=${encodeURIComponent(msg)}`;
    $("#modal").hidden = false;
    saveCart([]);
    localStorage.removeItem("voucher");
  };
}

/* ---- ROUTER (hash): #/ , #/kategori/kaos , #/cari/kata , #/semua , #/produk/3 , #/keranjang , #/checkout ---- */
function route() {
  const [a, b] = location.hash.slice(2).split("/");
  app.onclick = null;
  document.title = `${CONFIG.brand} | Pakaian lokal untuk sehari-hari`;
  $("#menu").classList.remove("open");
  $(".burger").setAttribute("aria-expanded", "false");
  updateActiveNav(a, b);
  let goProduk = false;
  if (a == "produk") initProduct(b);
  else if (a == "keranjang") initCart();
  else if (a == "checkout") initCheckout();
  else {
    app.innerHTML = $("#tpl-home").innerHTML;
    initHome(
      a == "kategori" ? b : "",
      a == "cari" ? decodeURIComponent(b || "") : "",
    );
    goProduk = ["kategori", "cari", "semua"].includes(a);
  }
  observe();
  goProduk ? $("#produk").scrollIntoView() : scrollTo(0, 0);
}
addEventListener("hashchange", route);
route();
