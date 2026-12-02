const teeSizes = ['PP', 'P', 'M', 'G', 'GG', 'XG'];
const whiteTeeReference = 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85';
const pexelsImage = id => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=900`;
const clothingColor = (name, hex, photo, baseStock, additionalPhotos = []) => ({
  name,
  hex,
  stock: Object.fromEntries(teeSizes.map((size, index) => [size, Math.max(1, baseStock - Math.floor(index / 2))])),
  images: [
    { src: pexelsImage(photo), label: 'Foto stock de referência' },
    ...additionalPhotos.map(id => ({ src: pexelsImage(id), label: 'Referência de caimento amplo' }))
  ]
});

function teeRender(color, angle) {
  const isBack = angle === 'costas';
  const isDetail = angle === 'detalhe';
  const shirt = `<path d="M280 168 344 119q56 32 112 0l64 49 126 80-47 91-65-31v275H266V308l-65 31-47-91z" fill="url(#fabric)" stroke="${color.hex}" stroke-width="4"/><path d="M344 121q56 90 112 0" fill="none" stroke="#f4f0e8" stroke-opacity=".78" stroke-width="17"/><path d="M344 121q56 90 112 0" fill="none" stroke="${color.hex}" stroke-width="8"/><path d="M267 580h266M185 270l66 36M615 270l-66 36" fill="none" stroke="#ffffff" stroke-opacity=".32" stroke-width="3"/><path d="M268 308v274M532 308v274" fill="none" stroke="#171717" stroke-opacity=".15" stroke-width="2"/>${isBack
    ? `<path d="M387 198h26v47h-26z" fill="#171717" fill-opacity=".72"/><text x="400" y="215" text-anchor="middle" fill="#f3f0e9" font-family="Arial,sans-serif" font-size="7" font-weight="700" letter-spacing="1">BLK</text>`
    : `<text x="458" y="281" fill="${color.hex === '#f1eee7' ? '#171717' : '#f3f0e9'}" font-family="Arial,sans-serif" font-size="13" font-weight="700" letter-spacing="2">BLK</text>`}`;
  const transform = isDetail ? 'translate(-235 -168) scale(1.7)' : '';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800"><defs><linearGradient id="studio" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f8f6f1"/><stop offset="1" stop-color="#d9d5cc"/></linearGradient><linearGradient id="fabric" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${color.hex}"/><stop offset=".52" stop-color="${color.hex}"/><stop offset="1" stop-color="${color.hex}" stop-opacity=".82"/></linearGradient><filter id="shadow" x="-20%" y="-20%" width="140%" height="150%"><feGaussianBlur stdDeviation="17"/></filter></defs><rect width="800" height="800" fill="url(#studio)"/><ellipse cx="400" cy="650" rx="230" ry="27" fill="#24211d" fill-opacity=".16" filter="url(#shadow)"/><g transform="${transform}">${shirt}</g><text x="400" y="730" text-anchor="middle" fill="#77736c" font-family="Arial,sans-serif" font-size="12" letter-spacing="4">BLK DISTRICT / OVERSIZED</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

const teeColors = [
  { name: 'Preto', hex: '#171717', photo: 28758241, stock: { PP: 5, P: 9, M: 12, G: 9, GG: 6, XG: 3 } },
  { name: 'Branco', hex: '#f1eee7', photo: null, stock: { PP: 4, P: 8, M: 11, G: 8, GG: 5, XG: 2 } },
  { name: 'Verde', hex: '#53664d', photo: 16048127, stock: { PP: 3, P: 7, M: 9, G: 7, GG: 4, XG: 2 } },
  { name: 'Marrom', hex: '#79543f', photo: 18398397, stock: { PP: 3, P: 6, M: 8, G: 6, GG: 3, XG: 1 } },
  { name: 'Azul', hex: '#263d5a', photo: 17915467, stock: { PP: 4, P: 7, M: 10, G: 7, GG: 4, XG: 2 } }
].map(({ photo, ...color }) => ({
  ...color,
  images: [
    { src: photo ? pexelsImage(photo) : whiteTeeReference, label: 'Foto stock de referência' },
    ...(color.name === 'Branco' ? [{ src: pexelsImage(34421354), label: 'Caimento oversized no modelo' }] : [])
  ]
}));

const bagColors = [
  { name: 'Preto', hex: '#171717', photos: [9941239, 35033751], stock: 12 },
  { name: 'Branco', hex: '#e9e5dc', photos: [17239003], stock: 8 },
  { name: 'Verde-oliva', hex: '#627253', photos: [7326897], stock: 9 },
  { name: 'Marrom', hex: '#79543f', photos: [22432989], stock: 7 },
  { name: 'Azul-marinho', hex: '#263d5a', photos: [9267587], stock: 10 }
];

function bagRender(color, angle) {
  const isBack = angle === 'costas';
  const isDetail = angle === 'detalhe';
  const bagBody = isDetail
    ? `<g transform="translate(-95 -85) scale(1.28)"><rect x="174" y="286" width="452" height="286" rx="34" fill="${color.hex}" stroke="${color.accent}" stroke-width="8"/><path d="M196 314h408" stroke="#f4f0e8" stroke-opacity=".72" stroke-width="8"/><path d="M208 408h384" stroke="${color.accent}" stroke-width="7"/><rect x="211" y="424" width="378" height="118" rx="20" fill="${color.accent}"/><path d="M230 443h340" stroke="#f4f0e8" stroke-opacity=".76" stroke-width="6"/><path d="M190 303h420M190 570h420" stroke="#ffffff" stroke-opacity=".28" stroke-width="2"/><rect x="343" y="482" width="112" height="30" rx="3" fill="#171717" fill-opacity=".72"/><text x="399" y="502" text-anchor="middle" fill="#f3f0e9" font-family="Arial,sans-serif" font-size="12" font-weight="700" letter-spacing="2">BLK DISTRICT</text></g>`
    : `<rect x="174" y="286" width="452" height="286" rx="34" fill="url(#bagFill)" stroke="${color.accent}" stroke-width="8"/><path d="M196 314h408" stroke="#f4f0e8" stroke-opacity=".72" stroke-width="8"/>${isBack
      ? `<rect x="221" y="365" width="358" height="130" rx="18" fill="${color.accent}" stroke="#111111" stroke-opacity=".16" stroke-width="3"/><path d="M238 387h324" stroke="#f4f0e8" stroke-opacity=".78" stroke-width="6"/><rect x="369" y="414" width="64" height="26" rx="3" fill="#171717" fill-opacity=".72"/><text x="401" y="432" text-anchor="middle" fill="#f3f0e9" font-family="Arial,sans-serif" font-size="10" font-weight="700" letter-spacing="1.5">BLK</text>`
      : `<rect x="211" y="408" width="378" height="132" rx="20" fill="${color.accent}" stroke="#111111" stroke-opacity=".16" stroke-width="3"/><path d="M228 429h344" stroke="#f4f0e8" stroke-opacity=".76" stroke-width="6"/><path d="M242 442h316" stroke="#171717" stroke-opacity=".22" stroke-width="2"/><rect x="343" y="478" width="112" height="30" rx="3" fill="#171717" fill-opacity=".72"/><text x="399" y="498" text-anchor="middle" fill="#f3f0e9" font-family="Arial,sans-serif" font-size="12" font-weight="700" letter-spacing="2">BLK DISTRICT</text>`}
      <path d="M187 300h426M187 559h426" stroke="#ffffff" stroke-opacity=".26" stroke-width="2"/><rect x="188" y="316" width="18" height="26" rx="4" fill="${color.accent}"/><rect x="594" y="316" width="18" height="26" rx="4" fill="${color.accent}"/><path d="M196 327C108 274 138 144 262 122c136-23 245 59 284 191" fill="none" stroke="#292825" stroke-width="22" stroke-linecap="round"/><path d="M196 327C108 274 138 144 262 122c136-23 245 59 284 191" fill="none" stroke="#ffffff" stroke-opacity=".24" stroke-width="2" stroke-linecap="round"/><rect x="357" y="117" width="52" height="18" rx="4" fill="${color.accent}" stroke="#252321" stroke-width="3"/><ellipse cx="400" cy="610" rx="230" ry="25" fill="#191919" fill-opacity=".15"/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800"><defs><linearGradient id="studio" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f8f6f1"/><stop offset="1" stop-color="#d9d5cc"/></linearGradient><linearGradient id="bagFill" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${color.hex}"/><stop offset="1" stop-color="${color.accent}"/></linearGradient><pattern id="weave" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 0h8M0 4h8" stroke="#ffffff" stroke-opacity=".08" stroke-width="1"/></pattern></defs><rect width="800" height="800" fill="url(#studio)"/><circle cx="640" cy="140" r="220" fill="#ffffff" fill-opacity=".28"/>${isDetail ? `<g>${bagBody}</g><rect x="0" y="0" width="800" height="800" fill="url(#weave)" opacity=".34"/>` : `<g>${bagBody}</g><rect x="170" y="282" width="460" height="294" rx="38" fill="url(#weave)" opacity=".52"/>`}<text x="400" y="700" text-anchor="middle" fill="#77736c" font-family="Arial,sans-serif" font-size="13" letter-spacing="4">BLK DISTRICT / SHOULDER 01</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

const products = [
  {
    id: 101, name: 'Camiseta Oversized BLK DISTRICT', category: 'OVERSIZED COLLECTION', gender: 'Unissex',
    price: 189, tag: 'OVERSIZED / 01', rating: '★★★★★  4.9 (28)', sizes: teeSizes,
    colors: teeColors, sales: 148, created: 2,
    description: 'Modelagem oversized unissex, ombros caídos, mangas amplas e gola reforçada. Logo BLK DISTRICT discreto no peito.',
    fitGuide: 'Modelagem oversized unissex, com ombros caídos e mangas amplas. Se estiver entre dois tamanhos, escolha conforme o caimento que prefere.',
    composition: '100% algodão, gramatura encorpada.',
    care: 'Lavar do avesso com água fria. Não usar alvejante. Secar à sombra.'
  },
  {
    id: 102, name: 'Shoulder Bag BLK DISTRICT', category: 'SHOULDER BAG COLLECTION', gender: 'Unissex',
    price: 229, tag: 'SHOULDER / 01', rating: '★★★★★  4.9 (24)', sizes: ['ÚNICO'],
    colors: bagColors.map(color => ({
      name: color.name,
      hex: color.hex,
      stock: { 'ÚNICO': color.stock },
      images: color.photos.map((photo, index) => ({
        src: pexelsImage(photo),
        label: index ? 'Referência no corpo' : 'Foto stock de referência'
      }))
    })),
    sales: 126, created: 1,
    description: 'Shoulder bag masculina compacta e retangular, transversal, com alça regulável, compartimento principal e bolso frontal com zíper. Tecido resistente e logo discreto.',
    composition: 'Tecido técnico resistente, forro sintético e ferragens metálicas.',
    care: 'Limpar com pano macio e úmido. Secar à sombra.'
  },
  {
    id: 103, name: 'Calça Cargo BLK DISTRICT', category: 'CARGO PANTS COLLECTION', gender: 'Unissex',
    price: 279, tag: 'CARGO / 01', rating: '★★★★★  4.8 (16)', sizes: teeSizes,
    colors: [
      clothingColor('Preto', '#171717', 27097136, 8, [19392461]),
      clothingColor('Cinza', '#777a7b', 12384601, 7),
      clothingColor('Verde-oliva', '#626c4e', 11716436, 8),
      clothingColor('Marrom', '#79543f', 8408671, 6),
      clothingColor('Azul-marinho', '#263d5a', 19461565, 7),
      clothingColor('Bege', '#c2a789', 27940150, 6)
    ],
    sales: 89, created: 4,
    description: 'Calça cargo unissex de caimento amplo e reto, com bolsos utilitários e proposta urbana. Foto de referência stock; consulte as características do produto antes da compra.',
    fitGuide: 'Caimento amplo e reto, com modelagem cargo unissex. Consulte a tabela de medidas da peça antes de escolher o tamanho.',
    composition: 'Composição demonstrativa: tecido misto de algodão e fibras resistentes.',
    care: 'Lavar com cores semelhantes. Não usar alvejante. Secar à sombra.'
  },
  {
    id: 104, name: 'Jaqueta Oversized BLK DISTRICT', category: 'OVERSIZED JACKET COLLECTION', gender: 'Unissex',
    price: 379, tag: 'JACKET / 01', rating: '★★★★★  4.9 (12)', sizes: teeSizes,
    colors: [
      clothingColor('Preto', '#171717', 12455995, 6),
      clothingColor('Cinza', '#777a7b', 17923730, 5),
      clothingColor('Verde-oliva', '#626c4e', 30080154, 6),
      clothingColor('Marrom', '#79543f', 35057855, 5),
      clothingColor('Azul-marinho', '#263d5a', 7048514, 6),
      clothingColor('Bege', '#c2a789', 26936522, 5)
    ],
    sales: 73, created: 3,
    description: 'Jaqueta oversized unissex com fechamento frontal e proposta urbana. Foto de referência stock; o modelo fotografado pode diferir da peça BLK DISTRICT.',
    fitGuide: 'Modelagem oversized unissex, com caimento amplo. Consulte a tabela de medidas da peça antes de escolher o tamanho.',
    composition: 'Composição demonstrativa: tecido resistente com forro interno.',
    care: 'Fechar os zíperes antes de lavar. Seguir as instruções da etiqueta da peça.'
  }
];

const fmt = value => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[character]));
const categories = [...new Set(products.map(product => product.category))];
const sizes = [...new Set(products.flatMap(product => product.sizes))];
const colors = [...new Set(products.flatMap(product => product.colors.map(color => color.name)))];
const variantFor = (product, colorName) => product.colors.find(color => color.name === colorName) || product.colors[0];
const stockFor = (product, colorName, size) => Number(variantFor(product, colorName)?.stock[size] || 0);
const storage = {
  get(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch (error) {
      console.warn(`Não foi possível ler ${key} do armazenamento local.`, error);
      return fallback;
    }
  },
  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }
};

const savedStock = storage.get('blk-stock', {});
if (savedStock && typeof savedStock === 'object' && !Array.isArray(savedStock)) {
  products.forEach(product => product.colors.forEach(color => {
    const savedVariant = savedStock[product.id] && savedStock[product.id][color.name];
    if (!savedVariant || typeof savedVariant !== 'object') return;
    Object.keys(color.stock).forEach(size => {
      const quantity = savedVariant[size];
      if (Number.isInteger(quantity) && quantity >= 0) color.stock[size] = quantity;
    });
  }));
}

const storedCart = storage.get('subsolo-cart', []);
const storedFavorites = storage.get('subsolo-favs', []);
const storedOrders = storage.get('blk-orders', []);
let cart = (Array.isArray(storedCart) ? storedCart : []).filter(item => {
  const product = products.find(entry => entry.id === item.id);
  const variant = product && product.colors.find(color => color.name === item.color);
  return Boolean(variant && Number.isInteger(item.qty) && item.qty > 0 && item.qty <= Number(variant.stock[item.size]));
});
let favs = (Array.isArray(storedFavorites) ? storedFavorites : []).filter(id => products.some(product => product.id === id));
let orders = Array.isArray(storedOrders) ? storedOrders : [];
let profile = storage.get('blk-profile', null);
if (!profile || typeof profile.name !== 'string' || typeof profile.email !== 'string') profile = null;
let couponActive = false;
let selectedSize = null;
let selectedColor = null;
let selectedCardColors = Object.fromEntries(products.map(product => [product.id, product.colors[0].name]));
let detailImageIndex = 0;
let showFavs = false;
let genderFilter = 'all';
let toastTimer;

function toast(message) {
  const element = $('#toast');
  element.textContent = message;
  element.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => element.classList.remove('show'), 2600);
}

function productCard(product) {
  const favorite = favs.includes(product.id);
  const colorName = selectedCardColors[product.id] || product.colors[0].name;
  const color = variantFor(product, colorName);
  const front = color.images[0];
  const secondImage = color.images[1];
  return `<article class="product-card">
    <div class="product-photo" data-detail="${product.id}" tabindex="0" role="button" aria-label="Ver ${product.name}">
      <img src="${front.src}" alt="${product.name}, ${color.name}, ${front.label}" loading="lazy" decoding="async">
      ${secondImage ? `<img class="second-img" src="${secondImage.src}" alt="${product.name}, ${color.name}, ${secondImage.label}" loading="lazy" decoding="async">` : ''}
      ${product.tag ? `<span class="badge">${product.tag}</span>` : ''}
      <button class="favorite ${favorite ? 'active' : ''}" data-fav="${product.id}" aria-label="${favorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}">${favorite ? '♥' : '♡'}</button>
      <button class="quick-add" data-detail="${product.id}">VISUALIZAÇÃO RÁPIDA ↗</button>
    </div>
    <div class="product-meta"><div class="meta-top"><span class="product-name">${product.name}</span><span class="price">${fmt(product.price)}</span></div>
      <div class="product-brand">${product.category}</div><div class="stars">${product.rating}</div>
      <div class="card-colors" role="group" aria-label="Escolha a cor de ${product.name}">${product.colors.map(item => `<button type="button" class="card-color ${item.name === colorName ? 'selected' : ''}" title="${item.name}" aria-label="${item.name}" aria-pressed="${item.name === colorName}" data-card-color="${product.id}:${item.name}" style="--swatch:${item.hex}"></button>`).join('')}</div>
    </div></article>`;
}

function currentProducts() {
  const query = $('#search').value.trim().toLocaleLowerCase('pt-BR');
  const category = $('#category-filter').value;
  const size = $('#size-filter').value;
  const color = $('#color-filter').value;
  const brand = $('#brand-filter').value;
  const availability = $('#availability-filter').value;
  const maxPrice = Number($('#price-filter').value);
  const sort = $('#sort-filter').value;
  const matches = products.filter(product => {
    const matchingColors = color === 'all' ? product.colors : product.colors.filter(item => item.name === color);
    const matchingSizes = size === 'all' ? product.sizes : product.sizes.filter(item => item === size);
    const available = matchingColors.some(variant => matchingSizes.some(item => variant.stock[item] > 0));
    return (!showFavs || favs.includes(product.id)) &&
      (genderFilter === 'all' || product.gender === genderFilter || product.gender === 'Unissex') &&
      (category === 'all' || product.category === category) &&
      (size === 'all' || product.sizes.includes(size)) &&
      (color === 'all' || product.colors.some(item => item.name === color)) &&
      (brand === 'all' || brand === 'BLK DISTRICT') &&
      (availability !== 'available' || available) &&
      product.price <= maxPrice &&
      (`${product.name} ${product.category} ${product.gender}`).toLocaleLowerCase('pt-BR').includes(query);
  });
  if (sort === 'low') matches.sort((a, b) => a.price - b.price);
  if (sort === 'high') matches.sort((a, b) => b.price - a.price);
  if (sort === 'newest') matches.sort((a, b) => b.created - a.created);
  if (sort === 'sales') matches.sort((a, b) => b.sales - a.sales);
  return matches;
}

function render() {
  const list = currentProducts();
  $('#product-grid').innerHTML = list.map(productCard).join('');
  $('#featured-grid').innerHTML = products.map(productCard).join('');
  $('#empty').classList.toggle('hidden', list.length > 0);
  $('#fav-toggle').classList.toggle('active', showFavs);
  $('#fav-toggle').setAttribute('aria-pressed', String(showFavs));
  $('#price-output').textContent = fmt(Number($('#price-filter').value));
  bindCards();
}

function bindCards() {
  $$('[data-detail]').forEach(element => {
    element.onclick = event => {
      if (event.target.closest('[data-fav]')) return;
      if (event.target.closest('[data-detail]') !== element) return;
      openDetail(Number(element.dataset.detail));
    };
    element.onkeydown = event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openDetail(Number(element.dataset.detail));
      }
    };
  });
  $$('[data-fav]').forEach(button => button.onclick = event => {
    event.stopPropagation();
    const id = Number(button.dataset.fav);
    favs = favs.includes(id) ? favs.filter(item => item !== id) : [...favs, id];
    storage.set('subsolo-favs', favs);
    render();
    toast(favs.includes(id) ? 'Adicionado aos favoritos.' : 'Removido dos favoritos.');
  });
  $$('[data-card-color]').forEach(button => button.onclick = event => {
    event.stopPropagation();
    const [id, ...colorParts] = button.dataset.cardColor.split(':');
    selectedCardColors[Number(id)] = colorParts.join(':');
    render();
  });
}

function openLayer(id) {
  closeModals();
  $(id).classList.add('open');
  $('#overlay').classList.add('open');
  const closeButton = $(`${id} .close-btn`);
  if (closeButton) closeButton.focus();
}

function updateDetailGallery(product) {
  const variant = variantFor(product, selectedColor);
  const image = variant.images[detailImageIndex] || variant.images[0];
  $('#detail-main-image').src = image.src;
  $('#detail-main-image').alt = `${product.name}, ${variant.name}, ${image.label}`;
  $('#detail-thumbnails').innerHTML = variant.images.map((item, index) => `<button type="button" class="detail-thumb-button ${index === detailImageIndex ? 'selected' : ''}" data-gallery-index="${index}" aria-label="${item.label}" aria-pressed="${index === detailImageIndex}"><img src="${item.src}" alt=""><span>${item.label}</span></button>`).join('');
  $$('[data-gallery-index]').forEach(button => button.onclick = () => {
    detailImageIndex = Number(button.dataset.galleryIndex);
    updateDetailGallery(product);
  });
}

function updateDetailAvailability(product) {
  const stock = selectedColor && selectedSize ? stockFor(product, selectedColor, selectedSize) : 0;
  const variantStock = selectedColor ? variantFor(product, selectedColor).stock : {};
  const remainingForColor = Object.values(variantStock).reduce((sum, quantity) => sum + quantity, 0);
  $('#stock-note').textContent = !remainingForColor
    ? 'Esgotado nesta cor.'
    : !selectedSize
      ? 'Escolha o tamanho para conferir o estoque desta cor.'
      : stock
        ? `${stock <= 3 ? `Últimas ${stock} unidades` : `${stock} unidades disponíveis`} nesta cor e tamanho.`
        : 'Tamanho esgotado nesta cor.';
  $('#add-detail').disabled = !stock;
}

function updateSizeOptions(product) {
  $$('.size-btn').forEach(button => {
    const stock = stockFor(product, selectedColor, button.dataset.size);
    button.disabled = stock === 0;
    button.title = stock ? `${stock} unidades disponíveis nesta cor` : 'Esgotado nesta cor';
  });
}

function openDetail(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;
  selectedColor = selectedCardColors[id] || product.colors[0].name;
  selectedSize = product.sizes.length === 1 ? product.sizes[0] : null;
  detailImageIndex = 0;
  $('#product-detail').innerHTML = `<div class="detail-layout">
    <div class="detail-gallery">
      <img class="detail-image" id="detail-main-image" src="" alt="" tabindex="0" title="Clique para ampliar">
      <div class="detail-thumbnails" id="detail-thumbnails"></div>
      <p class="image-note">Fotos reais de referência de bancos de imagens; não são fotos dos produtos BLK DISTRICT nem indicam parceria com as pessoas ou marcas retratadas.</p>
    </div>
    <div class="detail-copy"><p class="eyebrow">BLK DISTRICT® / ${product.category}</p><h2>${product.name}</h2><div class="stars">${product.rating}</div>
      <div class="detail-price">${fmt(product.price)}</div>
      <p>${product.description}</p><div class="option-label">COR — <span id="selected-color-label"></span></div>
      <div class="size-row color-options" role="group" aria-label="Cores disponíveis">${product.colors.map(color => `<button type="button" class="color-dot" style="background:${color.hex}" aria-label="Selecionar cor ${color.name}" title="${color.name}" data-color="${color.name}"></button>`).join('')}</div>
      ${product.sizes.length > 1 ? `<div class="option-label">TAMANHO — <button class="inline-link" id="measure-link" type="button">GUIA DE MEDIDAS</button></div><div class="size-row size-options">${product.sizes.map(size => `<button type="button" class="size-btn" data-size="${size}">${size}</button>`).join('')}</div>` : '<div class="option-label">TAMANHO ÚNICO</div>'}
      <p class="stock-note" id="stock-note"></p>
      <button class="button button-dark" id="add-detail">ADICIONAR À SACOLA <span>↗</span></button>
      <details class="product-info"><summary>Materiais e construção</summary><p>${product.composition}<br>${product.care}</p></details>
      <div class="related-products"><span class="option-label">EXPLORE OUTRAS PEÇAS</span><div>${products.filter(item => item.id !== id).map(item => `<button class="related-link" data-related="${item.id}"><img src="${variantFor(item, item.colors[0].name).images[0].src}" alt=""><span>${item.category}</span></button>`).join('')}</div></div>
    </div></div>`;
  openLayer('#product-modal');
  updateDetailGallery(product);
  updateDetailAvailability(product);
  $$('.color-dot').forEach(button => {
    button.classList.toggle('selected', button.dataset.color === selectedColor);
    button.setAttribute('aria-pressed', String(button.dataset.color === selectedColor));
    button.onclick = () => {
      selectedColor = button.dataset.color;
      selectedCardColors[product.id] = selectedColor;
      selectedSize = product.sizes.length === 1 ? product.sizes[0] : null;
      detailImageIndex = 0;
      $$('.color-dot').forEach(item => {
        item.classList.toggle('selected', item.dataset.color === selectedColor);
        item.setAttribute('aria-pressed', String(item.dataset.color === selectedColor));
      });
      $('#selected-color-label').textContent = selectedColor;
      updateDetailGallery(product);
      updateDetailAvailability(product);
      updateSizeOptions(product);
      $$('.size-btn').forEach(item => item.classList.remove('selected'));
    };
  });
  $('#selected-color-label').textContent = selectedColor;
  updateSizeOptions(product);
  $$('[data-size]').forEach(button => {
    button.onclick = () => {
      selectedSize = button.dataset.size;
      $$('.size-btn').forEach(item => item.classList.toggle('selected', item === button));
      updateDetailAvailability(product);
    };
  });
  const image = $('#detail-main-image');
  image.onclick = () => image.classList.toggle('zoomed');
  image.onkeydown = event => {
    if (event.key === 'Enter' || event.key === ' ') image.classList.toggle('zoomed');
  };
  if ($('#measure-link')) {
    $('#measure-link').onclick = () => {
      $('#size-guide-content').innerHTML = `<p class="eyebrow">BLK DISTRICT / FIT GUIDE</p><h2>Guia de <em>medidas.</em></h2><p class="demo-note">Tamanhos disponíveis: ${product.sizes.join(' · ')}.</p><p class="size-guide-copy">${product.fitGuide || 'Consulte a tabela de medidas da peça antes de escolher o tamanho.'}</p>`;
      $('#size-guide-modal').classList.add('open');
      $('#size-guide-modal [data-size-close]').focus();
    };
  }
  $('#add-detail').onclick = () => {
    if (!selectedSize || !selectedColor || !stockFor(product, selectedColor, selectedSize)) {
      toast('Escolha uma cor e um tamanho disponível para continuar.');
      return;
    }
    addToCart(product.id, selectedSize, selectedColor);
    closeModals();
    openCart();
  };
  $$('[data-related]').forEach(button => button.onclick = () => openDetail(Number(button.dataset.related)));
}

function addToCart(id, size, color) {
  const product = products.find(entry => entry.id === id);
  if (!product || !stockFor(product, color, size)) {
    toast('Esta combinação de cor e tamanho está esgotada.');
    return;
  }
  const item = cart.find(entry => entry.id === id && entry.size === size && entry.color === color);
  if (item && item.qty >= stockFor(product, color, size)) {
    toast('Não há mais unidades disponíveis desta cor e tamanho.');
    return;
  }
  if (item) item.qty += 1;
  else cart.push({ id, size, color, qty: 1 });
  saveCart();
  toast('Peça adicionada à sacola.');
}

function saveCart() {
  storage.set('subsolo-cart', cart);
  renderCart();
}

function saveStock() {
  const stock = {};
  products.forEach(product => {
    stock[product.id] = {};
    product.colors.forEach(color => {
      stock[product.id][color.name] = { ...color.stock };
    });
  });
  storage.set('blk-stock', stock);
}

function cartTotals() {
  const subtotal = cart.reduce((sum, item) => {
    const product = products.find(entry => entry.id === item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
  const discount = couponActive ? subtotal * 0.1 : 0;
  return { subtotal, discount, total: subtotal - discount };
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const { subtotal, discount, total } = cartTotals();
  $('#cart-count').textContent = count;
  $('#drawer-count').textContent = count;
  $('#subtotal').textContent = fmt(subtotal);
  $('#discount-value').textContent = `− ${fmt(discount)}`;
  $('#discount-line').classList.toggle('hidden', !couponActive);
  $('#total').textContent = fmt(total);
  $('#shipping-progress').style.width = `${Math.min(100, subtotal / 299 * 100)}%`;
  $('#shipping-text').textContent = subtotal >= 299 ? 'Você desbloqueou frete grátis!' : subtotal ? `Faltam ${fmt(299 - subtotal)} para ganhar frete grátis.` : 'Adicione produtos para calcular o frete.';
  $('#cart-items').innerHTML = cart.length ? cart.map((item, index) => {
    const product = products.find(entry => entry.id === item.id);
    if (!product) return '';
    const variant = variantFor(product, item.color);
    return `<div class="cart-item"><img src="${variant.images[0].src}" alt="${product.name}, ${item.color}"><div><strong>${product.name}</strong><small>Cor: ${item.color} · Tam. ${item.size}</small>
      <div class="qty"><button data-qty="${index}" data-delta="-1" aria-label="Diminuir quantidade">−</button><span>${item.qty}</span><button data-qty="${index}" data-delta="1" aria-label="Aumentar quantidade" ${item.qty >= stockFor(product, item.color, item.size) ? 'disabled' : ''}>+</button><button class="remove" data-remove="${index}">Remover</button></div></div>
      <span class="cart-item-price">${fmt(product.price * item.qty)}</span></div>`;
  }).join('') : '<div class="cart-empty">Sua sacola ainda está vazia.<br><br>Encontre sua próxima peça favorita.</div>';
  $$('[data-qty]').forEach(button => button.onclick = () => {
    const index = Number(button.dataset.qty);
    const delta = Number(button.dataset.delta);
    const product = products.find(entry => entry.id === cart[index].id);
    if (delta > 0 && cart[index].qty >= stockFor(product, cart[index].color, cart[index].size)) {
      toast('Estoque máximo atingido para esta variação.');
      return;
    }
    cart[index].qty += delta;
    if (cart[index].qty < 1) cart.splice(index, 1);
    saveCart();
  });
  $$('[data-remove]').forEach(button => button.onclick = () => {
    cart.splice(Number(button.dataset.remove), 1);
    saveCart();
  });
}

function openCart() {
  openLayer('#cart-drawer');
}

function closeModals() {
  $('#overlay').classList.remove('open');
  $$('.modal, .drawer').forEach(element => element.classList.remove('open'));
}

function accountView() {
  if (profile) {
    const userOrders = orders.filter(order => order.email === profile.email);
    $('#account-content').innerHTML = `<p class="eyebrow">BLK DISTRICT / MINHA CONTA</p><h2>Fala, <em>${escapeHtml(profile.name.split(' ')[0])}.</em></h2>
      <p class="demo-note">Conta local de demonstração neste navegador. Não é uma sessão autenticada.</p>
      <div class="account-actions"><button class="button button-dark" id="account-favorites">VER FAVORITOS (${favs.length})</button><button class="button button-dark" id="account-history">HISTÓRICO (${userOrders.length})</button><button class="continue" id="account-logout">SAIR DA DEMONSTRAÇÃO</button></div>
      <div id="account-panel"></div>`;
    $('#account-favorites').onclick = () => {
      closeModals();
      showFavs = true;
      render();
      $('#catalogo').scrollIntoView({ behavior: 'smooth' });
    };
    $('#account-history').onclick = () => {
      $('#account-panel').innerHTML = userOrders.length ? userOrders.map(order => `<div class="order-card"><b>${escapeHtml(order.order)}</b><span>${escapeHtml(order.date)} · ${fmt(order.total)}</span><small>${order.items.map(item => `${item.qty}× ${escapeHtml(item.name)}`).join(' · ')}</small></div>`).join('') : '<p class="empty-account">Ainda não há pedidos associados a esta conta local.</p>';
    };
    $('#account-logout').onclick = () => {
      profile = null;
      storage.set('blk-profile', profile);
      accountView();
    };
    return;
  }
  $('#account-content').innerHTML = `<p class="eyebrow">BLK DISTRICT / ACESSO</p><h2>Entre no <em>district.</em></h2>
    <p class="demo-note">A loja está em modo demonstração. O acesso real exige autenticação conectada a um backend.</p>
    <form id="account-form" class="account-form"><label>Seu nome<input name="name" autocomplete="name" required minlength="2" placeholder="Nome completo"></label><label>E-mail<input name="email" type="email" autocomplete="email" required placeholder="voce@email.com"></label><button class="button button-dark">CONTINUAR EM MODO DEMO ↗</button></form>
    <button class="inline-link recovery-link" id="recovery-link">Precisa recuperar o acesso?</button><p class="form-feedback" id="account-feedback" role="status"></p>`;
  $('#account-form').onsubmit = event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    profile = { name: data.name.trim(), email: data.email.trim().toLowerCase() };
    storage.set('blk-profile', profile);
    accountView();
    toast('Perfil de demonstração criado neste navegador.');
  };
  $('#recovery-link').onclick = () => {
    $('#account-feedback').textContent = 'A recuperação de senha precisa ser ativada após conectar um backend de autenticação.';
  };
}

function openAccount() {
  accountView();
  openLayer('#account-modal');
}

function openCheckout() {
  if (!cart.length) {
    toast('Sua sacola está vazia.');
    return;
  }
  closeModals();
  $('#checkout-modal').classList.add('open');
  $('#overlay').classList.add('open');
  renderCheckout();
}

function renderCheckout(freight = null, delivery = 'Entrega') {
  const previous = $('#checkout-form') ? Object.fromEntries(new FormData($('#checkout-form'))) : {};
  const { subtotal, discount, total } = cartTotals();
  const shipping = delivery === 'Retirada' || subtotal >= 299 ? 0 : freight;
  const grandTotal = total + (shipping || 0);
  $('#checkout-content').innerHTML = `<div class="checkout-progress"><span class="active">01 / ENTREGA</span><i></i><span>02 / PAGAMENTO</span><i></i><span>03 / REVISÃO</span></div>
    <p class="eyebrow">ÚLTIMO PASSO / PEDIDO DEMONSTRATIVO</p><h2>Finalizar <em>compra.</em></h2>
    <p class="demo-note">Preencha seus dados. Nenhum pagamento ou envio real será processado.</p>
    <form id="checkout-form"><div class="checkout-grid">
      <label class="wide">Nome completo<input required name="name" autocomplete="name" value="${escapeHtml(previous.name || (profile ? profile.name : ''))}" placeholder="Como podemos te chamar?"></label>
      <label>E-mail<input type="email" required name="email" autocomplete="email" value="${escapeHtml(previous.email || (profile ? profile.email : ''))}" placeholder="voce@email.com"></label>
      <label>Telefone<input required minlength="8" name="phone" autocomplete="tel" inputmode="tel" value="${escapeHtml(previous.phone || '')}" placeholder="(11) 99999-9999"></label>
      <label class="wide">CEP<input ${delivery === 'Entrega' ? 'required' : ''} name="cep" inputmode="numeric" pattern="[0-9]{5}-?[0-9]{3}" value="${escapeHtml(previous.cep || '')}" placeholder="00000-000"></label>
      <label>Estado<input ${delivery === 'Entrega' ? 'required' : ''} name="state" maxlength="2" value="${escapeHtml(previous.state || '')}" placeholder="SP"></label><label>Cidade<input ${delivery === 'Entrega' ? 'required' : ''} name="city" value="${escapeHtml(previous.city || '')}" placeholder="São Paulo"></label>
      <label class="wide">Endereço<input ${delivery === 'Entrega' ? 'required' : ''} name="address" autocomplete="street-address" value="${escapeHtml(previous.address || '')}" placeholder="Rua, número e complemento"></label>
    </div>
    <p class="option-label">ENTREGA</p><div class="payment-row">
      <label><input type="radio" name="delivery" value="Entrega" ${delivery === 'Entrega' ? 'checked' : ''}> Entrega em domicílio</label>
      <label><input type="radio" name="delivery" value="Retirada" ${delivery === 'Retirada' ? 'checked' : ''}> Retirar na loja</label>
    </div>
    <button class="button button-outline" id="shipping-calculate" type="button">CALCULAR FRETE DEMONSTRATIVO</button>
    <p class="shipping-result" id="shipping-result">${delivery === 'Retirada' ? 'Retirada selecionada — sem custo de envio.' : shipping === 0 && subtotal >= 299 ? 'Frete grátis desbloqueado.' : shipping !== null ? `Frete estimado demonstrativo: ${fmt(shipping)}.` : 'Informe o CEP e calcule uma estimativa de frete.'}</p>
    <p class="option-label">PAGAMENTO (DEMONSTRAÇÃO)</p><div class="payment-row"><label><input type="radio" name="payment" value="PIX" ${previous.payment !== 'Cartão' ? 'checked' : ''}> PIX</label><label><input type="radio" name="payment" value="Cartão" ${previous.payment === 'Cartão' ? 'checked' : ''}> Cartão</label></div>
    <div class="checkout-summary">${cart.map(item => {
      const product = products.find(entry => entry.id === item.id);
      return `${item.qty}× ${product.name} · ${item.size} · ${item.color} — ${fmt(product.price * item.qty)}`;
    }).join('<br>')}<hr>Subtotal: ${fmt(subtotal)}${discount ? `<br>Desconto: − ${fmt(discount)}` : ''}<br>Frete: ${shipping === null ? 'calcule acima' : shipping === 0 ? 'grátis' : fmt(shipping)}<br><b>Total: ${fmt(grandTotal)}</b></div>
    <button class="button button-dark" type="submit">CONFIRMAR PEDIDO DEMONSTRATIVO ↗</button></form>`;
  $$('input[name="delivery"]').forEach(input => input.onchange = () => renderCheckout(null, input.value));
  $('#shipping-calculate').onclick = () => {
    const cep = $('#checkout-form').elements.cep.value.replace(/\D/g, '');
    if (cep.length !== 8) {
      $('#shipping-result').textContent = 'Informe um CEP válido com 8 dígitos.';
      $('#checkout-form').elements.cep.focus();
      return;
    }
    renderCheckout(subtotal >= 299 ? 0 : 19.9, delivery);
  };
  $('#checkout-form').onsubmit = event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    if (data.delivery === 'Entrega' && shipping === null && subtotal < 299) {
      $('#shipping-result').textContent = 'Calcule o frete antes de confirmar o pedido.';
      $('#shipping-calculate').focus();
      return;
    }
    const unavailableItem = cart.find(item => {
      const product = products.find(entry => entry.id === item.id);
      return !product || stockFor(product, item.color, item.size) < item.qty;
    });
    if (unavailableItem) {
      $('#shipping-result').textContent = 'Estoque insuficiente para uma variação da sacola. Revise as quantidades antes de continuar.';
      return;
    }
    const order = `BLK-${Math.floor(100000 + Math.random() * 899999)}`;
    const orderTotal = total + (data.delivery === 'Retirada' || subtotal >= 299 ? 0 : shipping || 0);
    const items = cart.map(item => ({ ...item, name: products.find(product => product.id === item.id).name }));
    orders = [...orders, { order, email: data.email.toLowerCase(), name: data.name, items, total: orderTotal, date: new Date().toLocaleDateString('pt-BR'), delivery: data.delivery, payment: data.payment }];
    storage.set('blk-orders', orders);
    cart.forEach(item => {
      const product = products.find(entry => entry.id === item.id);
      variantFor(product, item.color).stock[item.size] -= item.qty;
    });
    saveStock();
    cart = [];
    couponActive = false;
    saveCart();
    $('#checkout-content').innerHTML = `<div class="confirmation"><div class="check">✓</div><p class="eyebrow">PEDIDO DEMONSTRATIVO REGISTRADO</p><h2>Valeu, ${escapeHtml(data.name.trim().split(' ')[0])}.</h2><p>Seu pedido <b>${order}</b> foi registrado apenas neste navegador.<br>Pagamento e entrega não foram processados.<br><br>Esta confirmação não representa uma compra real.</p><button class="button button-dark" data-close>VOLTAR À LOJA ↗</button></div>`;
    $$('[data-close]').forEach(button => button.onclick = closeModals);
  };
}

function openAdminDemo() {
  const revenue = orders.reduce((sum, order) => sum + order.total, 0);
  const bestSellers = [...products].sort((a, b) => b.sales - a.sales).slice(0, 5);
  const maxSales = bestSellers[0].sales;
  const lowStock = products.reduce((sum, product) => sum + product.colors.reduce((colorSum, color) => colorSum + Object.values(color.stock).filter(quantity => quantity > 0 && quantity <= 3).length, 0), 0);
  $('#admin-content').innerHTML = `<p class="eyebrow">BLK DISTRICT / VISÃO ADMINISTRATIVA</p><h2>Painel <em>demonstrativo.</em></h2>
    <p class="demo-note">Prévia local e somente leitura. Não é um painel administrativo seguro: funções de gestão e autorização precisam de backend.</p>
    <div class="admin-metrics"><article><small>VENDAS DEMONSTRATIVAS</small><b>${fmt(revenue)}</b></article><article><small>PEDIDOS LOCAIS</small><b>${orders.length}</b></article><article><small>MODELOS NA COLEÇÃO</small><b>${products.length}</b></article><article><small>VARIAÇÕES COM ESTOQUE BAIXO</small><b>${lowStock}</b></article></div>
    <h3>Pedidos recentes</h3>${orders.length ? [...orders].reverse().slice(0, 5).map(order => `<div class="order-card"><b>${escapeHtml(order.order)}</b><span>${escapeHtml(order.name)} · ${fmt(order.total)}</span><small>${escapeHtml(order.date)} · ${order.items.length} item(ns)</small></div>`).join('') : '<p class="empty-account">Os pedidos demonstrativos aparecerão aqui após a finalização.</p>'}
    <h3>Mais vendidos (catálogo de demonstração)</h3><div class="admin-chart" role="img" aria-label="Gráfico demonstrativo de unidades vendidas por produto">${bestSellers.map(product => `<div class="chart-row"><span>${product.name}</span><div><i style="width:${product.sales / maxSales * 100}%"></i></div><b>${product.sales}</b></div>`).join('')}</div>`;
  openLayer('#admin-modal');
}

function setupFilters() {
  $('#categories').innerHTML = products.map((product, index) => {
    const cover = variantFor(product, product.colors[0].name).images[0];
    return `<button type="button" class="collection-card" data-cat="${product.category}" aria-label="Explorar ${product.category}"><img src="${cover.src}" alt="${product.name}, cor ${product.colors[0].name}"><span>0${index + 1} / BLK DISTRICT</span><strong>${product.category}</strong><i>EXPLORAR ↗</i></button>`;
  }).join('');
  $('#category-filter').innerHTML += categories.map(category => `<option>${category}</option>`).join('');
  $('#size-filter').innerHTML += sizes.map(size => `<option>${size}</option>`).join('');
  $('#color-filter').innerHTML += colors.map(color => `<option>${color}</option>`).join('');
  $('#brand-filter').innerHTML += '<option>BLK DISTRICT</option>';
  $$('[data-cat]').forEach(button => button.onclick = () => {
    $('#category-filter').value = button.dataset.cat;
    $$('[data-cat]').forEach(item => item.classList.toggle('active', item === button));
    render();
    $('#catalogo').scrollIntoView({ behavior: 'smooth' });
  });
}

setupFilters();
render();
renderCart();

$('#search').oninput = render;
['category-filter', 'size-filter', 'color-filter', 'brand-filter', 'availability-filter', 'sort-filter', 'price-filter'].forEach(id => $(`#${id}`).onchange = render);
$('#price-filter').oninput = render;
$('#fav-toggle').onclick = () => {
  showFavs = !showFavs;
  render();
  $('#catalogo').scrollIntoView({ behavior: 'smooth' });
};
$$('[data-gender]').forEach(link => link.onclick = () => {
  genderFilter = link.dataset.gender;
  $('#category-filter').value = 'all';
  render();
});
$$('[data-category]').forEach(link => link.onclick = () => {
  genderFilter = 'all';
  $('#category-filter').value = link.dataset.category;
  render();
});
$('.cart-open').onclick = openCart;
$('.account-open').onclick = openAccount;
$('.admin-open').onclick = openAdminDemo;
$('#overlay').onclick = closeModals;
$$('[data-close]').forEach(button => button.onclick = closeModals);
$('#checkout-open').onclick = openCheckout;
$('#coupon-form').onsubmit = event => {
  event.preventDefault();
  if ($('#coupon').value.trim().toUpperCase() === 'BLK10') {
    couponActive = true;
    $('#coupon-feedback').textContent = 'Cupom BLK10 aplicado: 10% de desconto.';
  } else {
    $('#coupon-feedback').textContent = 'Cupom inválido. Tente BLK10.';
  }
  renderCart();
};
$('#newsletter-form').onsubmit = event => {
  event.preventDefault();
  $('#newsletter-feedback').textContent = 'Inscrição demonstrativa concluída. Nenhum dado foi enviado.';
  event.currentTarget.reset();
};
$('#menu-btn').onclick = () => {
  const nav = $('.nav');
  const expanded = nav.classList.toggle('open');
  $('#menu-btn').setAttribute('aria-expanded', String(expanded));
};
$('.nav').onclick = event => {
  if (event.target.closest('a')) {
    $('.nav').classList.remove('open');
    $('#menu-btn').setAttribute('aria-expanded', 'false');
  }
};
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closeModals();
    return;
  }
  if (event.key !== 'Tab') return;
  const layers = $$('.modal.open, .drawer.open');
  const activeLayer = layers[layers.length - 1];
  if (!activeLayer) return;
  const focusable = [...activeLayer.querySelectorAll('button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), [tabindex="0"]')]
    .filter(element => element.getClientRects().length > 0);
  if (!focusable.length) return;
  if (event.shiftKey && document.activeElement === focusable[0]) {
    event.preventDefault();
    focusable[focusable.length - 1].focus();
  } else if (!event.shiftKey && document.activeElement === focusable[focusable.length - 1]) {
    event.preventDefault();
    focusable[0].focus();
  }
});
$$('[data-size-close]').forEach(button => button.onclick = () => $('#size-guide-modal').classList.remove('open'));
