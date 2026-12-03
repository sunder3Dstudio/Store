const inventario = [
    // PROMOS
    
    { 
        id: 201,
        nombre: "SAPITO SELFIE", 
        categoria: "promo", 
        precio: 90.00, 
        imagenes: ["selfi_1.jpeg",
            "selfi_2.jpeg",
            "selfi_3.jpeg",
            "selfi_4.jpeg",
        ],
        descripcion: "",
        tamaño: "9 cm",
        tiempoProduccion: "",
        material: "Resina"
        
    },
    { 
        id: 202,
        nombre: "FLAUTIN", 
        categoria: "promo", 
        precio: 30.00, 
        imagenes: ["flautin.jpeg"],
        descripcion: "",
        tamaño: "4 cm",
        tiempoProduccion: "2 dias",
        material: "Resina"
    },
    { 
        id: 203,
        nombre: "CARNIVORA CURIOSA", 
        categoria: "promo", 
        precio: 80.00, 
        imagenes: ["flor_1.jpeg",
            "flor_2.jpeg",
            "flor_3.jpeg",
        ],
        descripcion: "",
        tamaño: "7.5 cm",
        tiempoProduccion: "4 dias",
        material: "Resina"
        
    },
    { 
        id: 204,
        nombre: "IO ", 
        categoria: "promo", 
        precio: 180.00, 
        imagenes: ["IO_1.jpeg",
            "IO_2.jpeg",
        ],
        descripcion: "",
        tamaño: "13 cm",
        tiempoProduccion: "5 dias",
        material: "Resina"
        
    },

    // CATEGORÍA: FIGURAS ÉPICAS
            { 
        id: 51, 
        nombre: "JAKIRO", 
        categoria: "epicas", 
        precio: 390, 
        imagenes: [
            "Jakiro1 (1).png",
            "Jakiro2 (1).png",
            "Jakiro3 (1).png"
            ],
        descripcion: "",
        tamaño: "15 cm ",
        tiempoProduccion: "10 dias",
        material: "Resina "
    },
    
        { 
        id: 50, 
        nombre: "SLARK", 
        categoria: "epicas", 
        precio: 420.00, 
        imagenes: [
            "1.jpeg",
            "2.jpeg",
            "3.jpeg",
            "4.jpeg"
        ],
        descripcion: "",
        tamaño: "20 cm ",
        tiempoProduccion: "10 dias",
        material: "Resina "
    },
        { 
        id: 2, 
        nombre: "DROW RANGER", 
        categoria: "epicas", 
        precio: 550.00, 
        imagenes: [
            "dr_1.jpeg",
            "dr_2.jpeg",
            "dr_3.jpeg",
            "dr_4.jpeg"
        ],
        descripcion: "",
        tamaño: "34.5 cm",
        tiempoProduccion: "15 dias",
        material: "Resina + Base en PLA"
    },
    { 
        id: 1, 
        nombre: "MONKEY KING", 
        categoria: "epicas", 
        precio: 480.00, 
        imagenes: [
            "mk_1.jpeg",
            "mk_2.jpeg",
            "mk_3.jpeg",
            "mk_4.jpeg"
        ],
        descripcion: "",
        tamaño: "30 cm ",
        tiempoProduccion: "14 dias",
        material: "Resina "
    },

    { 
        id: 34,
        nombre: "ABADDON", 
        categoria: "epicas", 
        precio: 430.00, 
        imagenes: ["abadon_1.jpeg",
            "abadon_2.jpeg",
            "abadon_3.jpeg",
            "abadon_4.jpeg"
        ],
        descripcion: "",
        tamaño: "24.5 cm",
        tiempoProduccion: "10 dias",
        material: "Resina"
    },
    { 
        id: 32,
        nombre: "ANTI MAGE", 
        categoria: "epicas", 
        precio: 400.00, 
        imagenes: ["anti_mage_1.jpeg",
            "anti_mage_2.jpeg",
            "anti_mage_3.jpeg",
            "anti_mage_4.jpeg"
        ],
        descripcion: "",
        tamaño: "20 cm",
        tiempoProduccion: "10 dias",
        material: "Resina"
    },
    { 
        id: 33,
        nombre: "ALCHEMIST", 
        categoria: "epicas", 
        precio: 450.00, 
        imagenes: ["al_1.jpeg",
            "al_2.jpeg",
            "al_3.jpeg",
            "al_4.jpeg"
            
        ],
        descripcion: "",
        tamaño: "26.5 cm",
        tiempoProduccion: "10 dias",
        material: "Resina"
    },
    { 
        id: 35,
        nombre: "WEI", 
        categoria: "epicas", 
        precio: 400.00, 
        imagenes: ["ammujer_1.jpeg",
            "ammujer_2.jpeg",
            "ammujer_3.jpeg",
            "ammujer_4.jpeg"
            
        ],
        descripcion: "",
        tamaño: "20 cm",
        tiempoProduccion: "10 dias",
        material: "Resina"
    },{ 
        id: 39,
        nombre: "MARS", 
        categoria: "epicas", 
        precio: 350.00, 
        imagenes: ["mars_2.jpeg",
            "mas_1.jpeg",
            "mars_3.jpeg",
            "mars_4.jpeg"
            
        ],
        descripcion: "",
        tamaño: "15 cm",
        tiempoProduccion: "7 dias",
        material: "Resina"
    },
    { 
        id: 40,
        nombre: "BRISTLEBACK", 
        categoria: "epicas", 
        precio: 520.00, 
        imagenes: ["bris_1.jpeg",
            "bris_2.jpeg",
            "bris_3.jpeg",
            "bris_4.jpeg"
            
        ],
        descripcion: "",
        tamaño: "30 cm",
        tiempoProduccion: "14 dias",
        material: "Resina"
    },




    // CATEGORÍA: CHIBIS
    { 
        id: 3, 
        nombre: "PUDGE ", 
        categoria: "chibis", 
        precio: 144.00, 
        imagenes: [
            "pudge_1.jpeg",
            "pudge_2.jpeg",
            "pudge_3.jpeg",
            "pudge_4.jpeg"
        ],
        descripcion: "",
        tamaño: "12 cm",
        tiempoProduccion: "",
        material: "RESINA"
    },
        { 
        id: 60, 
        nombre: "SNAPFIRE ", 
        categoria: "chibis", 
        precio: 144.00, 
        imagenes: [
            "Snapfire1.png",
            "Snapfire2.png",
            "Snapfire3.png"
            
        ],
        descripcion: "",
        tamaño: "12 cm",
        tiempoProduccion: "",
        material: "RESINA"
    },
      { 
        id: 45,
        nombre: "INVOKER", 
        categoria: "chibis",
        precio: 144.00, 
        imagenes: ["INVO1.jpeg",
                  "INVO2.jpeg",
                  "INVO3.jpeg",
                  "INVO4.jpeg"],
        descripcion: "",
        tamaño: "12 cm",
        tiempoProduccion: "",
        material: "Resina"
    },
      { 
        id: 61, 
        nombre: "EARTHSHAKER ", 
        categoria: "chibis", 
        precio: 144.00, 
        imagenes: [
            "Earthshaker1.png",
            "Earthshaker.png"
        ],
        descripcion: "",
        tamaño: "12 cm",
        tiempoProduccion: "",
        material: "RESINA"
    },
        { 
        id: 44,
        nombre: "SHADOW SHAMAN", 
        categoria: "chibis", 
        precio: 144.00, 
        imagenes: ["SHAMAN.jpeg"],
        descripcion: "",
        tamaño: "12 cm",
        tiempoProduccion: "",
        material: "Resina"
    },
        { 
        id: 65, 
        nombre: "CUSTON S. SHAMAN ", 
        categoria: "chibis", 
        precio: 170.00, 
        imagenes: [
            "SS quston especial1.png",
            "SS quston especial2.png",
            "SS quston especial3.png",
            "SS quston especial4.png"
        ],
        descripcion: "",
        tamaño: "12 cm",
        tiempoProduccion: "",
        material: "RESINA"
    },

       { 
        id: 42,
        nombre: "SNIPER", 
        categoria: "chibis", 
        precio: 144.00, 
        imagenes: ["SNIPER.jpeg"],
        descripcion: "",
        tamaño: "12 cm",
        tiempoProduccion: "",
        material: "Resina"
    },
    { 
        id: 4, 
        nombre: "LION ", 
        categoria: "chibis", 
        precio: 144.00, 
        imagenes: [
            "lion_1.jpeg"
        ],
        descripcion: "",
        tamaño: "12 cm",
        tiempoProduccion: "",
        material: "RESINA"
    },
     { 
        id: 62, 
        nombre: "TUSK ", 
        categoria: "chibis", 
        precio: 144.00, 
        imagenes: [
            "Tusk1.png",
            "Tusk2.png",
            "Tusk3.png",
            "Tusk4.png"
        ],
        descripcion: "",
        tamaño: "12 cm",
        tiempoProduccion: "",
        material: "RESINA"
    },
    { 
        id: 28,
        nombre: "DROW RANGER ", 
        categoria: "chibis", 
        precio: 144.00, 
        imagenes: ["drowchibi_1.jpeg"],
        descripcion: "",
        tamaño: "12 cm",
        tiempoProduccion: "",
        material: "Resina"
    },
     { 
        id: 63, 
        nombre: "STORM SPIRIT ", 
        categoria: "chibis", 
        precio: 144.00, 
        imagenes: [
            "Storm spirit1.png",
            "Storm spirit2.png",
            "Storm spirit3.png"
        ],
        descripcion: "",
        tamaño: "12 cm",
        tiempoProduccion: "",
        material: "RESINA"
    },
       { 
        id: 64, 
        nombre: "TINKER ", 
        categoria: "chibis", 
        precio: 144.00, 
        imagenes: [
            "Tinker1.png",
            "Tinker.png"
        ],
        descripcion: "",
        tamaño: "12 cm",
        tiempoProduccion: "",
        material: "RESINA"
    },
    { 
        id: 29,
        nombre: "LARGO ", 
        categoria: "chibis", 
        precio: 144.00, 
        imagenes: ["largochibi_1.jpeg"],
        descripcion: "",
        tamaño: "12 cm",
        tiempoProduccion: "",
        material: "Resina"
    },{ 
        id: 30,
        nombre: "MONKEY KING ", 
        categoria: "chibis", 
        precio: 144.00, 
        imagenes: ["mkchibi_1.jpeg"],
        descripcion: "",
        tamaño: "12 cm",
        tiempoProduccion: "",
        material: "Resina"
    },{ 
        id: 31,
        nombre: "QUEEN OF PAIN ", 
        categoria: "chibis", 
        precio: 144.00, 
        imagenes: ["qopchibi_1.jpeg"],
        descripcion: "",
        tamaño: "12 cm",
        tiempoProduccion: "",
        material: "Resina"
    },
    { 
        id: 36,
        nombre: "SAPITO SELFIE", 
        categoria: "chibis", 
        precio: 90.00, 
        imagenes: ["selfi_1.jpeg",
            "selfi_2.jpeg",
            "selfi_3.jpeg",
            "selfi_4.jpeg",
        ],
        descripcion: "",
        tamaño: "9 cm",
        tiempoProduccion: "",
        material: "Resina"
    },
    { 
        id: 41,
        nombre: "RIKI", 
        categoria: "chibis", 
        precio: 144.00, 
        imagenes: ["riki.jpeg"],
        descripcion: "",
        tamaño: "12 cm",
        tiempoProduccion: "",
        material: "Resina"
    },
  
     { 
        id: 43,
        nombre: "CENTAUR WARRUNNER", 
        categoria: "chibis", 
        precio: 144.00, 
        imagenes: ["CENTA.jpeg"],
        descripcion: "",
        tamaño: "12 cm",
        tiempoProduccion: "",
        material: "Resina"
    },
 
   

    // CATEGORÍA: WAIFUS
    { 
        id: 5, 
        nombre: "queen of pein", 
        categoria: "waifus", 
        precio: 1500.00, 
        imagenes: [
            "qop_1.jpeg",
            "qop_2.jpeg",
            "qop_3.jpeg",
            "qop_4.jpeg",
        ],
        descripcion: "",
        tamaño: "55 cm",
        tiempoProduccion: "20 dias",
        material: "Resina "
    },
    { 
        id: 6, 
        nombre: "MARCI", 
        categoria: "waifus", 
        precio: 440.00, 
        imagenes: [
            "marci_1.jpeg",
            "marci_2.jpeg",
            "marci_3.jpeg",
            "marci_4.jpeg"
        ],
        descripcion: "",
        tamaño: "26.5 cm",
        tiempoProduccion: "14 dias",
        material: "Resina"
    },

    // CATEGORÍA: LLAVEROS
    { 
        id: 7, 
        nombre: "INMORTAL TOP 100", 
        categoria: "llaveros", 
        precio: 30.00, 
        imagenes: [
            "inmortal.jpeg"
        ],
        descripcion: "",
        tamaño: "4.5 cm",
        tiempoProduccion: "2 dias",
        material: "resina"
    },
    { 
        id: 8, 
        nombre: "SAPO ABANICO", 
        categoria: "llaveros", 
        precio: 30.00, 
        imagenes: [
            "abanico.jpeg"
        ],
        descripcion: "",
        tamaño: "4 cm",
        tiempoProduccion: "2 dias",
        material: "Resina"
    },
    { 
        id: 9,
        nombre: "SAPO CON PISTOLA", 
        categoria: "llaveros", 
        precio: 30.00, 
        imagenes: ["psitola.jpeg"],
        descripcion: "",
        tamaño: "4 cm",
        tiempoProduccion: "2 dias",
        material: "Resina"
    },
    { 
        id: 10, 
        nombre: "SAPO TORERO", 
        categoria: "llaveros", 
        precio: 30.00, 
        imagenes: ["torero.jpeg"],
        descripcion: "",
        tamaño: "4 cm",
        tiempoProduccion: "2 dias",
        material: "Resina"
    },
    { 
        id: 11,
        nombre: "SAPO NAVIDEÑO", 
        categoria: "llaveros", 
        precio: 30.00, 
        imagenes: ["navideño.jpeg"],
        descripcion: "",
        tamaño: "4 cm",
        tiempoProduccion: "2 dias",
        material: "Resina"
    },
    { 
        id: 12,
        nombre: "SAPO CON ACORDEON", 
        categoria: "llaveros", 
        precio: 30.00, 
        imagenes: ["acordeon.jpeg"],
        descripcion: "",
        tamaño: "4 cm",
        tiempoProduccion: "2 dias",
        material: "Resina"
    },
    { 
        id: 13,
        nombre: "SAPO CON CAMPANILLAS", 
        categoria: "llaveros", 
        precio: 30.00, 
        imagenes: ["campanillas.jpeg"],
        descripcion: "",
        tamaño: "4 cm",
        tiempoProduccion: "2 dias",
        material: "Resina"
    },
    { 
        id: 14,
        nombre: "SAPITO CON MARACAS", 
        categoria: "llaveros", 
        precio: 30.00, 
        imagenes: ["campanillas_2.jpeg"],
        descripcion: "",
        tamaño: "4 cm",
        tiempoProduccion: "2 dias",
        material: "Resina"
    },
    { 
        id: 15,
        nombre: "SAPITO CON COLLAR DE CAMPANILLA", 
        categoria: "llaveros", 
        precio: 30.00, 
        imagenes: ["collar.jpeg"],
        descripcion: "",
        tamaño: "4 cm",
        tiempoProduccion: "2 dias",
        material: "Resina"
    },
    { 
        id: 16,
        nombre: "FLAUTIN", 
        categoria: "llaveros", 
        precio: 30.00, 
        imagenes: ["flautin.jpeg"],
        descripcion: "",
        tamaño: "4 cm",
        tiempoProduccion: "2 dias",
        material: "Resina"
    },
    { 
        id: 17,
        nombre: "SAPITO LLORON", 
        categoria: "llaveros", 
        precio: 25.00, 
        imagenes: ["lloron.jpeg"],
        descripcion: "Llavero resistente con argolla reforzada.",
        tamaño: "5 cm",
        tiempoProduccion: "2 dias",
        material: "Resina"
    },
    { 
        id: 18,
        nombre: "SAPITO CON ORO", 
        categoria: "llaveros", 
        precio: 30.00, 
        imagenes: ["oro.jpeg"],
        descripcion: "",
        tamaño: "4 cm",
        tiempoProduccion: "2 dias",
        material: "Resina"
    },
    { 
        id: 19,
        nombre: "SAPITO CON PLATILLOS", 
        categoria: "llaveros", 
        precio: 30.00, 
        imagenes: ["platillos.jpeg"],
        descripcion: "",
        tamaño: "4 cm",
        tiempoProduccion: "2 dias",
        material: "Resina"
    },
    { 
        id: 20,
        nombre: "SIN CALIBRAR", 
        categoria: "llaveros", 
        precio: 30.00, 
        imagenes: ["sincalibrar.jpeg"],
        descripcion: "",
        tamaño: "4.5 cm",
        tiempoProduccion: "2 dias",
        material: "Resina"
    },
    { 
        id: 21,
        nombre: "HERALDO", 
        categoria: "llaveros", 
        precio: 30.00, 
        imagenes: ["heraldo.jpeg"],
        descripcion: "",
        tamaño: "4.5 cm",
        tiempoProduccion: "2 dias",
        material: "Resina"
    },
    { 
        id: 22,
        nombre: "GUARDIAN", 
        categoria: "llaveros", 
        precio: 30.00, 
        imagenes: ["guardian.jpeg"],
        descripcion: "",
        tamaño: "4.5 cm",
        tiempoProduccion: "2 dias",
        material: "Resina"
    },
    { 
        id: 23,
        nombre: "CRUZADO", 
        categoria: "llaveros", 
        precio: 30.00, 
        imagenes: ["cruzado.jpeg"],
        descripcion: "",
        tamaño: "4.5 cm",
        tiempoProduccion: "2 dias",
        material: "Resina"
    },
    { 
        id: 24,
        nombre: "ARCONTE", 
        categoria: "llaveros", 
        precio: 30.00, 
        imagenes: ["arconte.jpeg"],
        descripcion: "",
        tamaño: "4.5 cm",
        tiempoProduccion: "2 dias",
        material: "Resina"
    },
    { 
        id: 25,
        nombre: "LEYENDA", 
        categoria: "llaveros", 
        precio: 30.00, 
        imagenes: ["leyenda.jpeg"],
        descripcion: "",
        tamaño: "4.5 cm",
        tiempoProduccion: "2 dias",
        material: "Resina"
    },
    { 
        id: 26,
        nombre: "ANCESTRAL", 
        categoria: "llaveros", 
        precio: 30.00, 
        imagenes: ["ancestral.jpeg"],
        descripcion: "",
        tamaño: "4.5 cm",
        tiempoProduccion: "2 dias",
        material: "Resina"
    },
    { 
        id: 27,
        nombre: "DIVINO", 
        categoria: "llaveros", 
        precio: 30.00, 
        imagenes: ["divino.jpeg"],
        descripcion: "",
        tamaño: "4.5 cm",
        tiempoProduccion: "2 dias",
        material: "Resina"
    },
    { 
        id: 37,
        nombre: "INMORTAL", 
        categoria: "llaveros", 
        precio: 30.00, 
        imagenes: ["inmor.jpeg"],
        descripcion: "",
        tamaño: "4.5 cm",
        tiempoProduccion: "2 dias",
        material: "Resina"
    },{ 
        id: 38,
        nombre: "INMORTAL 25K", 
        categoria: "llaveros", 
        precio: 30.00, 
        imagenes: ["inmortal25k.jpeg"],
        descripcion: "",

        tamaño: "4.5 cm",
        tiempoProduccion: "2 dias",
        material: "Resina"
    },
    
];


let carrito = [];
const CART_KEY = "sunder-cart-v7";
try { const saved=JSON.parse(localStorage.getItem(CART_KEY)||"[]"); if(Array.isArray(saved)) carrito=saved.slice(0,500).map(id=>inventario.find(p=>p.id===id)).filter(Boolean).map(p=>({...p,precio:precioFinal(p)})); } catch(e) {}
let productoActualModal = null;
let cantidadDetalleActual = 1;

function precioFinal(p) { return p.categoria === 'promo' ? Math.round(Number(p.precio) * 80) / 100 : Number(p.precio); }
function escaparHTML(value) { return String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
const etiquetasCategoria = {epicas:'Héroes',chibis:'Chibis',waifus:'Waifus',llaveros:'Llaveros',promo:'Promociones',stock:'En stock'};
const $ = id => document.getElementById(id);
const normalizar = value => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();


function crearCardHTML(p) {
    const imagen = escaparHTML(p.imagenes?.[0] || '');
    const nombre = escaparHTML(p.nombre);
    const promo = p.categoria === 'promo';
    const etiqueta = promo ? '-20%' : p.categoria === 'stock' ? 'EN STOCK' : 'BAJO PEDIDO';
    return `<article class="product-card" onclick="abrirDetalleModal(${p.id})">
        <div class="product-img-box"><img src="${imagen}" alt="${nombre}" loading="lazy" onerror="this.hidden=true;this.parentElement.classList.add('missing-image')"><span class="card-chip">${etiqueta}</span></div>
        <span class="product-category">${escaparHTML(etiquetasCategoria[p.categoria] || p.categoria)}</span>
        <h4 class="product-name"><button type="button" class="product-detail-link" onclick="event.stopPropagation();abrirDetalleModal(${p.id})">${nombre}</button></h4>
        ${promo ? `<div class="promo-pricing"><span class="price-original">S/ ${Number(p.precio).toFixed(2)}</span><span class="price-discount">S/ ${precioFinal(p).toFixed(2)}</span></div>` : `<p class="product-price">S/ ${precioFinal(p).toFixed(2)}</p>`}
        <button class="btn-add" onclick="event.stopPropagation(); agregarAlCarrito(${p.id})">Agregar al carrito</button>
    </article>`;
}

function cambiarCantidadDetalle(delta) {
    cantidadDetalleActual = Math.max(1, cantidadDetalleActual + delta);
    const el = $('detail-qty-value');
    if (el) el.textContent = String(cantidadDetalleActual);
}

let fotoActual=0;
function mostrarFotoZoom(){
    const fotos=productoActualModal?.imagenes || [];
    if(!fotos.length) return;
    const img=$('zoomed-product-img');
    $('zoom-stage').classList.remove('magnified');
    $('zoom-stage').scrollTo(0,0);
    img.src=fotos[fotoActual]; img.alt=productoActualModal.nombre;
    $('zoom-caption').textContent=`${fotoActual+1} / ${fotos.length}`;
    document.querySelectorAll('.zoom-arrow').forEach(b=>b.hidden=fotos.length<2);
}
function abrirZoomImagen(){
    if(!productoActualModal || $('detail-main-img').hidden || !$('detail-main-img').naturalWidth) return;
    mostrarFotoZoom();
    const dialog=$('image-zoom-modal');
    if(!dialog.open) dialog.showModal();
}
function navegarZoom(delta){
    const fotos=productoActualModal?.imagenes||[];
    if(!fotos.length) return;
    fotoActual=(fotoActual+delta+fotos.length)%fotos.length;
    mostrarFotoZoom();
}
function cerrarZoomImagen(){
    const dialog=$('image-zoom-modal');
    if(dialog.open) dialog.close();
}
function abrirDetalleModal(id) {
    const prod = inventario.find(p => p.id === id);
    if (!prod) return;
    productoActualModal = prod;
    cantidadDetalleActual = 1;
    fotoActual=0;
    $('detail-qty-value').textContent = '1';

    $('detail-title').innerText = prod.nombre;
    $('detail-category').innerText = etiquetasCategoria[prod.categoria] || 'Colección';
    $('detail-badge').innerText = prod.categoria === 'promo' ? 'Oferta -20%' : prod.categoria === 'stock' ? 'En stock' : 'Bajo pedido';

    const detailPriceElem = $('detail-price');
    if (prod.categoria === 'promo') {
        const precioConDescuento = precioFinal(prod).toFixed(2);
        const precioOriginal = Number(prod.precio).toFixed(2);
        detailPriceElem.innerHTML = `<div class="promo-pricing-modal"><span class="price-original">S/ ${precioOriginal}</span><span class="price-discount">S/ ${precioConDescuento}</span></div>`;
    } else {
        detailPriceElem.textContent = `S/ ${Number(prod.precio).toFixed(2)}`;
    }

    $('detail-description').innerText = prod.descripcion || 'Figura impresa en 3D con acabados de alta calidad y una presentación premium para coleccionistas.';
    $('detail-size').innerText = prod.tamaño || 'Medida estándar';
    $('detail-time').innerText = prod.tiempoProduccion || 'Consultar plazo';
    $('detail-material').innerText = prod.material || 'PLA Premium / Resina';
    $('row-detail-time').style.display = prod.categoria === 'stock' ? 'none' : 'flex';

    const mainImg = $('detail-main-img');
    const thumbRow = $('detail-thumbnails');
    thumbRow.innerHTML = '';

    function seleccionarFoto(url, index=0) {
        fotoActual=index;
        mainImg.hidden = false;
        $('detail-no-image').hidden = true;
        $('detail-zoom-btn').hidden = false;
        mainImg.alt = prod.nombre;
        mainImg.onerror = () => { mainImg.hidden = true; $('detail-no-image').hidden = false; $('detail-zoom-btn').hidden = true; };
        mainImg.src = url;
        mainImg.onload = () => { mainImg.hidden=false; $('detail-zoom-btn').hidden=false; $('detail-no-image').hidden=true; };
    }
    if (prod.imagenes && prod.imagenes.length > 0) {
        seleccionarFoto(prod.imagenes[0]);

        if (prod.imagenes.length > 1) {
            prod.imagenes.forEach((imgUrl, index) => {
                const thumb = document.createElement('img');
                thumb.src = imgUrl;
                thumb.alt = `${prod.nombre} ${index + 1}`;
                thumb.className = 'thumb-img' + (index === 0 ? ' active' : '');
                thumb.onclick = () => {
                    seleccionarFoto(imgUrl, index);
                    thumbRow.querySelectorAll('.thumb-img').forEach(t => t.classList.remove('active'));
                    thumb.classList.add('active');
                };
                thumbRow.appendChild(thumb);
            });
            thumbRow.style.display = 'flex';
        } else {
            thumbRow.style.display = 'none';
        }
    } else {
        mainImg.removeAttribute('src');
        mainImg.hidden = true;
        $('detail-no-image').hidden = false;
        $('detail-zoom-btn').hidden = true;
        thumbRow.style.display = 'none';
    }

    $('detail-add-btn').onclick = () => {
        agregarAlCarrito(prod.id, cantidadDetalleActual);
        cerrarDetalleModal();
    };

    $('product-detail-modal').style.display = 'block';
    $('product-detail-modal').scrollTop = 0;
    document.body.style.overflow = 'hidden';
}

function cerrarDetalleModal() {
    $('product-detail-modal').style.display = 'none';
    cerrarZoomImagen();
    productoActualModal = null;
    cantidadDetalleActual = 1;
    document.body.style.overflow = '';
}

function agregarAlCarrito(id, cantidad = 1) {
    const item = inventario.find(p => p.id === id);
    if (!item) return;
    const qty = Math.max(1, Number(cantidad) || 1);
    const precioCobrar = precioFinal(item);

    for (let i = 0; i < qty; i++) {
        carrito.push({ ...item, precio: precioCobrar });
    }

    actualizarCarrito();
    mostrarToast(qty > 1 ? `${item.nombre} x${qty} agregado al carrito` : `${item.nombre} agregado al carrito`);
}

function gruposCarrito(){
    const grupos=new Map();
    carrito.forEach(p=>{if(!grupos.has(p.id)) grupos.set(p.id,{...p,cantidad:0}); grupos.get(p.id).cantidad++;});
    return [...grupos.values()];
}
function actualizarCarrito(){
    $('cart-count').textContent=carrito.length;
    const grupos=gruposCarrito();
    $('cart-items').innerHTML=grupos.length?grupos.map(p=>`<li class="cart-item-row"><div class="cart-item-info"><span class="cart-item-name">${escaparHTML(p.nombre)}</span><span class="cart-item-price">S/ ${(p.precio*p.cantidad).toFixed(2)} <small>(S/ ${p.precio.toFixed(2)} c/u)</small></span></div><div class="cart-qty"><button type="button" aria-label="Quitar una unidad" onclick="cambiarCantidadCarrito(${p.id},-1)">−</button><span>${p.cantidad}</span><button type="button" aria-label="Agregar una unidad" onclick="cambiarCantidadCarrito(${p.id},1)">+</button><button type="button" aria-label="Eliminar figura" onclick="eliminarGrupo(${p.id})">×</button></div></li>`).join(''):'<li class="cart-empty">El carrito está vacío.</li>';
    const total=carrito.reduce((sum,p)=>sum+Number(p.precio),0);
    $('cart-total').textContent=total.toFixed(2);
    $('cart-advance').textContent=(total/2).toFixed(2);
    $('finalizar-compra-btn').disabled=!carrito.length;
    try{localStorage.setItem(CART_KEY,JSON.stringify(carrito.map(p=>p.id)));}catch(e){}
}
function cambiarCantidadCarrito(id,delta){
    if(delta>0){agregarAlCarrito(id);return;}
    const index=carrito.findIndex(p=>p.id===id);if(index>=0)carrito.splice(index,1);actualizarCarrito();
}
function eliminarGrupo(id){carrito=carrito.filter(p=>p.id!==id);actualizarCarrito();}
function toggleCartModal() {
    const modal = $('cart-modal');
    const open = modal.style.display === 'block';
    modal.style.display = open ? 'none' : 'block';
    document.body.style.overflow = open ? '' : 'hidden';
}

function enviarPedidoWhatsApp() {
    if (carrito.length === 0) return alert('Tu carrito está vacío.');
    let mensaje = '¡Hola Sunder 3D! Deseo hacer el siguiente pedido:\n\n';
    gruposCarrito().forEach((p,i)=>{ mensaje += `${i+1}. ${p.nombre} x${p.cantidad} - S/ ${(p.precio*p.cantidad).toFixed(2)}\n`; });
    const total = $('cart-total').innerText;
    mensaje += `\n*Total de productos:* S/ ${total}\nAdelanto referencial (50%): S/ ${$('cart-advance').textContent}\nPor favor, confirmar el plazo y la entrega.`;
    const url = `https://api.whatsapp.com/send?phone=51928570482&text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank');
}

let toastTimer = null;
function mostrarToast(mensaje) {
    const toast = $('toast-notificacion');
    if (!toast) return;
    toast.innerHTML = `
        <svg viewBox="0 0 24 24" width="16" height="16" stroke="#ffcc00" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
        </svg>
        <span>${escaparHTML(mensaje)}</span>
    `;
    toast.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('visible'), 2200);
}

function renderizarCatalogo() {
    const query = normalizar($('catalog-query').value);
    const cat = $('catalog-category').value;
    const min = $('catalog-min').value === '' ? 0 : Number($('catalog-min').value);
    const max = $('catalog-max').value === '' ? Infinity : Number($('catalog-max').value);
    const invalido = $('catalog-min').validity.badInput || $('catalog-max').validity.badInput || min < 0 || max < min;

    $('filter-error').hidden = !invalido;
    $('filter-error').textContent = invalido ? 'El precio máximo debe ser mayor o igual al mínimo, y ambos deben ser positivos o cero.' : '';

    const resultados = invalido ? [] : inventario.filter(p => {
        const texto = normalizar(`${p.nombre} ${etiquetasCategoria[p.categoria] || p.categoria}`);
        return (cat === 'all' || p.categoria === cat) && texto.includes(query) && precioFinal(p) >= min && precioFinal(p) <= max;
    });


    $('stock-grid').innerHTML = resultados.map(crearCardHTML).join('');
    $('catalog-count').textContent = `${resultados.length} de ${inventario.length} figuras`;
    $('catalog-empty').hidden = invalido || resultados.length > 0;

    const tags = [];
    if (query) tags.push(`Búsqueda: ${$('catalog-query').value.trim()}`);
    if (cat !== 'all') tags.push(etiquetasCategoria[cat] || cat);
    if ($('catalog-min').value !== '') tags.push(`Desde S/ ${min.toFixed(2)}`);
    if ($('catalog-max').value !== '') tags.push(`Hasta S/ ${max.toFixed(2)}`);

    $('catalog-tags').replaceChildren(...tags.map(texto => {
        const el = document.createElement('span');
        el.textContent = texto;
        return el;
    }));
    $('filter-count').textContent = tags.length ? `(${tags.length})` : '';
}

function resetearFiltros() {
    $('catalog-query').value = '';
    $('catalog-category').value = 'all';
    $('catalog-min').value = '';
    $('catalog-max').value = '';
    aplicarFiltros();
}

function cerrarFiltrosMovil() {
    $('catalog-filters').classList.remove('filters-open');
    $('filter-toggle').setAttribute('aria-expanded', 'false');
}
function actualizarEstadoInterfaz(){
    const header=$('main-header').getBoundingClientRect().height;
    const top=$('section-stock').getBoundingClientRect().top;
    const enTienda=top<=header+90;
    if(!enTienda && document.body.classList.contains('shop-mode')) cerrarFiltrosMovil();
    document.body.classList.toggle('shop-mode',enTienda);
}
function aplicarFiltros(){
    // Volver al comienzo de las coincidencias si el usuario estaba en otra fila.
    const top=$('section-stock').getBoundingClientRect().top;
    const header=$('main-header').offsetHeight;
    if(top<header-40) window.scrollTo({top:window.scrollY+top-header,behavior:'instant'});
    renderizarCatalogo();
    actualizarEstadoInterfaz();
}
document.addEventListener('DOMContentLoaded', () => {
    const filters = $('catalog-filters');

    filters.addEventListener('input', aplicarFiltros);
    filters.addEventListener('change', aplicarFiltros);
    filters.addEventListener('submit', e => e.preventDefault());
    filters.addEventListener('reset', e => { e.preventDefault(); resetearFiltros(); });
    $('filter-reset').addEventListener('click', resetearFiltros);
    $('empty-reset').addEventListener('click', resetearFiltros);
    $('filter-toggle').addEventListener('click', () => {
        const open = filters.classList.toggle('filters-open');
        $('filter-toggle').setAttribute('aria-expanded', String(open));
    });

    renderizarCatalogo();
    actualizarCarrito();

    window.addEventListener('scroll', actualizarEstadoInterfaz, { passive: true });
    window.addEventListener('resize', actualizarEstadoInterfaz);
    document.addEventListener('scroll', actualizarEstadoInterfaz, {passive:true,capture:true});
    window.addEventListener('pageshow',actualizarEstadoInterfaz);
    if ('IntersectionObserver' in window) new IntersectionObserver(actualizarEstadoInterfaz,{threshold:[0,.01]}).observe($('hero-landing'));
    if ('ResizeObserver' in window) new ResizeObserver(actualizarEstadoInterfaz).observe($('hero-landing'));
    document.querySelectorAll('a[href="#section-stock"],a[href="#hero-landing"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault(); if(a.hash==='#hero-landing'){window.scrollTo({top:0,behavior:'smooth'});}else{ $('section-stock').scrollIntoView({behavior:'smooth',block:'start'}); } }));
    actualizarEstadoInterfaz();
    document.addEventListener('click', e => {
        if (!e.target.closest('#header-shop') && $('catalog-filters').classList.contains('filters-open')) cerrarFiltrosMovil();
    });

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
            if ($('image-zoom-modal').open) { e.preventDefault(); cerrarZoomImagen(); }
            else if ($('product-detail-modal').style.display === 'block') cerrarDetalleModal();
            else if ($('cart-modal').style.display === 'block') toggleCartModal();
            else cerrarFiltrosMovil();
        }
    });

    $('product-detail-modal').addEventListener('click', e => { if (e.target === $('product-detail-modal')) cerrarDetalleModal(); });
    $('cart-modal').addEventListener('click', e => { if (e.target === $('cart-modal')) toggleCartModal(); });
    $('image-zoom-modal').addEventListener('close',()=>{ $('zoomed-product-img').removeAttribute('src'); $('zoom-stage').classList.remove('magnified'); if(productoActualModal){ const thumb=$('detail-thumbnails').querySelectorAll('.thumb-img')[fotoActual]; if(thumb) thumb.click(); } });
    $('zoomed-product-img').addEventListener('click',e=>{ const stage=$('zoom-stage');const rect=stage.getBoundingClientRect();const x=(e.clientX-rect.left)/rect.width;const y=(e.clientY-rect.top)/rect.height;const zoom=stage.classList.toggle('magnified');stage.scrollTo(zoom?x*stage.clientWidth:0,zoom?y*stage.clientHeight:0); });
    $('image-zoom-modal').addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();navegarZoom(-1);}if(e.key==='ArrowRight'){e.preventDefault();navegarZoom(1);}});
});
