// ==========================================================================
// NEO-TECH // CORE JAVASCRIPT ENGINE CON FONDO 3D ANIMADO Y LOCALSTORAGE
// Universidad de Panamá 2026 - Proyecto Final
// ==========================================================================

const productosBase = [
    // COMPUTADORAS (10)
    { id: 1, nombre: "Laptop Lenovo IdeaPad", precio: 650, categoria: "computadoras", descripcion: "Computadora portátil ultra liviana para estudio y trabajo dinámico.", imagen: "imágenes/computadoras/Laptop Lenovo IdeaPad.jpg", icono: "fa-laptop-code" },
    { id: 2, nombre: "Laptop HP 15", precio: 720, categoria: "computadoras", descripcion: "Laptop moderna de alto rendimiento con procesamiento multinúcleo.", imagen: "imágenes/computadoras/Laptop HP 15.jpg", icono: "fa-laptop" },
    { id: 3, nombre: "PC de Escritorio", precio: 580, categoria: "computadoras", descripcion: "Estación de trabajo optimizada para multitarea, oficina y hogar.", imagen: "imágenes/computadoras/PC de Escritorio.jpg", icono: "fa-desktop" },
    { id: 16, nombre: "Laptop ASUS VivoBook", precio: 690, categoria: "computadoras", descripcion: "Pantalla NanoEdge Full HD con diseño delgado y batería de carga rápida.", imagen: "imágenes/computadoras/Laptop ASUS VivoBook.jpg", icono: "fa-laptop-code" },
    { id: 17, nombre: "Laptop Dell Inspiron", precio: 740, categoria: "computadoras", descripcion: "Equipo empresarial confiable con almacenamiento SSD NVMe de alta velocidad.", imagen: "imágenes/computadoras/Laptop Dell Inspiron.jpg", icono: "fa-laptop" },
    { id: 18, nombre: "MacBook Air M2", precio: 1050, categoria: "computadoras", descripcion: "Chasis unibody de aluminio con chip Apple M2 y pantalla Liquid Retina.", imagen: "imágenes/computadoras/MacBook Air M2.jpg", icono: "fa-laptop" },
    { id: 19, nombre: "PC All-in-One 24", precio: 820, categoria: "computadoras", descripcion: "Computadora todo en uno de 24 pulgadas con diseño minimalista sin cables.", imagen: "imágenes/computadoras/PC All-in-One 24.jpg", icono: "fa-desktop" },
    { id: 20, nombre: "Mini PC Ryzen", precio: 460, categoria: "computadoras", descripcion: "Potencia compacta de bolsillo con doble salida 4K y conectividad Wi-Fi 6.", imagen: "imágenes/computadoras/Mini PC Ryzen.jpg", icono: "fa-microchip" },
    { id: 21, nombre: "Laptop Acer Aspire", precio: 590, categoria: "computadoras", descripcion: "Portátil versátil con teclado numérico completo y sistema de enfriamiento dual.", imagen: "imágenes/computadoras/Laptop Acer Aspire.jpg", icono: "fa-laptop" },
    { id: 22, nombre: "Estación de Trabajo Pro", precio: 1350, categoria: "computadoras", descripcion: "Torre profesional diseñada para renderizado 3D, desarrollo y análisis de datos.", imagen: "imágenes/computadoras/Estación de Trabajo Pro.jpg", icono: "fa-server" },

    // CELULARES (10)
    { id: 4, nombre: "Samsung Galaxy A55", precio: 420, categoria: "celulares", descripcion: "Smartphone con pantalla Super AMOLED y triple cámara IA.", imagen: "imágenes/celulares/Samsung Galaxy A55.jpg", icono: "fa-mobile-screen" },
    { id: 5, nombre: "iPhone 15", precio: 799, categoria: "celulares", descripcion: "Dispositivo de última generación con Chip A16 Bionic.", imagen: "imágenes/celulares/iPhone 15.jpg", icono: "fa-apple" },
    { id: 6, nombre: "Xiaomi Redmi Note", precio: 280, categoria: "celulares", descripcion: "Smartphone potente, batería de larga duración y carga ultra rápida.", imagen: "imágenes/celulares/Xiaomi Redmi Note.jpg", icono: "fa-mobile-retro" },
    { id: 23, nombre: "Samsung Galaxy S24", precio: 850, categoria: "celulares", descripcion: "Buque insignia con Galaxy AI, pantalla Dynamic AMOLED 2X de 120Hz.", imagen: "imágenes/celulares/Samsung Galaxy S24.jpg", icono: "fa-mobile-screen-button" },
    { id: 24, nombre: "iPhone 14", precio: 640, categoria: "celulares", descripcion: "Sistema avanzado de doble cámara con modo Cine y detección de choques.", imagen: "imágenes/celulares/iPhone 14.jpg", icono: "fa-mobile-screen" },
    { id: 25, nombre: "Motorola Edge", precio: 490, categoria: "celulares", descripcion: "Pantalla pOLED curva sin bordes y carga TurboPower de 68W.", imagen: "imágenes/celulares/Motorola Edge.jpg", icono: "fa-mobile-screen" },
    { id: 26, nombre: "Realme GT", precio: 410, categoria: "celulares", descripcion: "Procesador Snapdragon de alto desempeño con refrigeración por cámara de vapor.", imagen: "imágenes/celulares/Realme GT.jpg", icono: "fa-mobile-retro" },
    { id: 27, nombre: "Honor Magic Lite", precio: 350, categoria: "celulares", descripcion: "Pantalla AMOLED ultra resistente de 1.5K y batería de 5300 mAh.", imagen: "imágenes/celulares/Honor Magic Lite.jpg", icono: "fa-mobile-screen" },
    { id: 28, nombre: "Google Pixel 8a", precio: 520, categoria: "celulares", descripcion: "Fotografía computacional impulsada por chip Google Tensor G3.", imagen: "imágenes/celulares/Google Pixel 8a.jpg", icono: "fa-mobile-screen-button" },
    { id: 29, nombre: "Samsung Galaxy A15", precio: 195, categoria: "celulares", descripcion: "Pantalla Super AMOLED brillante de 90Hz con cámara principal de 50MP.", imagen: "imágenes/celulares/Samsung Galaxy A15.jpg", icono: "fa-mobile-retro" },

    // AUDIO (10)
    { id: 7, nombre: "Audífonos Bluetooth", precio: 45, categoria: "audio", descripcion: "Audífonos ergonómicos inalámbricos con cancelación activa de ruido.", imagen: "imágenes/audio/Audífonos Bluetooth.jpg", icono: "fa-headphones" },
    { id: 8, nombre: "Parlante Bluetooth", precio: 65, categoria: "audio", descripcion: "Altavoz portátil HD resistente al agua con grave reforzado.", imagen: "imágenes/audio/Parlante Bluetooth.jpg", icono: "fa-volume-high" },
    { id: 9, nombre: "Micrófono USB", precio: 55, categoria: "audio", descripcion: "Condensador de alta fidelidad ideal para streaming y podcast.", imagen: "imágenes/audio/Micrófono USB.jpg", icono: "fa-microphone-lines" },
    { id: 30, nombre: "Earbuds Inalámbricos", precio: 50, categoria: "audio", descripcion: "Auriculares true wireless con estuche de carga rápida y 30h de autonomía.", imagen: "imágenes/audio/Earbuds Inalámbricos.jpg", icono: "fa-headphones" },
    { id: 31, nombre: "Barra de Sonido", precio: 140, categoria: "audio", descripcion: "Sistema acústico envolvente con subwoofer integrado y Bluetooth 5.3.", imagen: "imágenes/audio/Barra de Sonido.jpg", icono: "fa-volume-high" },
    { id: 32, nombre: "Audífonos ANC Pro", precio: 120, categoria: "audio", descripcion: "Cancelación híbrida de ruido de estudio con soporte de audio Hi-Res.", imagen: "imágenes/audio/Audífonos ANC Pro.jpg", icono: "fa-headphones-simple" },
    { id: 33, nombre: "Parlante Portátil Mini", precio: 35, categoria: "audio", descripcion: "Altavoz ultracompacto con certificación IP67 contra agua y polvo.", imagen: "imágenes/audio/Parlante Portátil Mini.jpg", icono: "fa-volume-low" },
    { id: 34, nombre: "Micrófono de Solapa", precio: 28, categoria: "audio", descripcion: "Sistema inalámbrico doble para entrevistas y grabación en exteriores.", imagen: "imágenes/audio/Micrófono de Solapa.jpg", icono: "fa-microphone" },
    { id: 35, nombre: "Interfaz de Audio USB", precio: 110, categoria: "audio", descripcion: "Preamplificador profesional de 24-bit/192kHz para grabación musical.", imagen: "imágenes/audio/Interfaz de Audio USB.jpg", icono: "fa-sliders" },
    { id: 36, nombre: "Monitores de Estudio", precio: 185, categoria: "audio", descripcion: "Par de altavoces de referencia plana para mezcla y edición multimedia.", imagen: "imágenes/audio/Monitores de Estudio.jpg", icono: "fa-volume-high" },

    // ACCESORIOS (10)
    { id: 10, nombre: "Teclado Mecánico", precio: 75, categoria: "accesorios", descripcion: "Switches mecánicos táctiles con respuesta ultra veloz.", imagen: "imágenes/accesorios/Teclado Mecánico.jpg", icono: "fa-keyboard" },
    { id: 11, nombre: "Mouse Inalámbrico", precio: 30, categoria: "accesorios", descripcion: "Diseño óptico ergonómico de precisión dual.", imagen: "imágenes/accesorios/Mouse Inalámbrico.jpg", icono: "fa-mouse" },
    { id: 12, nombre: "Memoria USB 128GB", precio: 20, categoria: "accesorios", descripcion: "Almacenamiento portátil de alta velocidad USB 3.2.", imagen: "imágenes/accesorios/Memoria USB 128GB.jpg", icono: "fa-hard-drive" },
    { id: 37, nombre: "Hub USB-C 7 en 1", precio: 38, categoria: "accesorios", descripcion: "Adaptador multipuerto con salida HDMI 4K, lector SD y carga rápida PD.", imagen: "imágenes/accesorios/Hub USB-C 7 en 1.jpg", icono: "fa-plug" },
    { id: 38, nombre: "SSD Externo 1TB", precio: 95, categoria: "accesorios", descripcion: "Unidad portátil de estado sólido con transferencias de hasta 1050 MB/s.", imagen: "imágenes/accesorios/SSD Externo 1TB.jpg", icono: "fa-hard-drive" },
    { id: 39, nombre: "Base Refrigerante Laptop", precio: 32, categoria: "accesorios", descripcion: "Soporte ergonómico con ventiladores silenciosos y altura ajustable.", imagen: "imágenes/accesorios/Base Refrigerante Laptop.jpg", icono: "fa-fan" },
    { id: 40, nombre: "Webcam Full HD 1080p", precio: 48, categoria: "accesorios", descripcion: "Cámara web con enfoque automático, corrección de luz y tapa de privacidad.", imagen: "imágenes/accesorios/Webcam Full HD 1080p.jpg", icono: "fa-video" },
    { id: 41, nombre: "Cargador Rápido 65W", precio: 29, categoria: "accesorios", descripcion: "Adaptador compacto tecnología GaN con triple puerto USB-C y USB-A.", imagen: "imágenes/accesorios/Cargador Rápido 65W.jpg", icono: "fa-bolt" },
    { id: 42, nombre: "Mousepad XL Antideslizante", precio: 18, categoria: "accesorios", descripcion: "Alfombrilla extendida de microfibra impermeable con bordes cosidos.", imagen: "imágenes/accesorios/Mousepad XL Antideslizante.jpg", icono: "fa-border-all" },
    { id: 43, nombre: "Mochila Porta Laptop 16", precio: 42, categoria: "accesorios", descripcion: "Diseño antirrobo resistente al agua con puerto de carga USB integrado.", imagen: "imágenes/accesorios/Mochila Porta Laptop 16.jpg", icono: "fa-briefcase" },

    // GAMING (10)
    { id: 13, nombre: "Control Gamer", precio: 60, categoria: "gaming", descripcion: "Gamepad pro inalámbrico con motores hápticos.", imagen: "imágenes/gaming/Control Gamer.jpg", icono: "fa-gamepad" },
    { id: 14, nombre: "Mouse Gamer RGB", precio: 50, categoria: "gaming", descripcion: "Sensor de 16,000 DPI con retroiluminación espectral.", imagen: "imágenes/gaming/Mouse Gamer RGB.jpg", icono: "fa-computer-mouse" },
    { id: 15, nombre: "Audífonos Gamer", precio: 85, categoria: "gaming", descripcion: "Sonido envolvente 7.1 espacial con micrófono omnidireccional.", imagen: "imágenes/gaming/Audífonos Gamer.jpg", icono: "fa-headset" },
    { id: 44, nombre: "Teclado Gaming RGB", precio: 90, categoria: "gaming", descripcion: "Formato compacto 75% con switches lineales rojos y anti-ghosting completo.", imagen: "imágenes/gaming/Teclado Gaming RGB.jpg", icono: "fa-keyboard" },
    { id: 45, nombre: "Monitor Gamer 165Hz", precio: 240, categoria: "gaming", descripcion: "Panel IPS de 27 pulgadas con tiempo de respuesta de 1ms y FreeSync.", imagen: "imágenes/gaming/Monitor Gamer 165Hz.jpg", icono: "fa-display" },
    { id: 46, nombre: "Silla Gamer Ergonómica", precio: 210, categoria: "gaming", descripcion: "Soporte lumbar ajustable, reposabrazos 4D y reclinación de hasta 165°.", imagen: "imágenes/gaming/Silla Gamer Ergonómica.jpg", icono: "fa-chair" },
    { id: 47, nombre: "Webcam Streaming Pro", precio: 80, categoria: "gaming", descripcion: "Transmisión fluida a 1080p 60fps con aro de luz LED integrado.", imagen: "imágenes/gaming/Webcam Streaming Pro.jpg", icono: "fa-video" },
    { id: 48, nombre: "Capturadora HDMI 4K", precio: 115, categoria: "gaming", descripcion: "Tarjeta de captura externa USB 3.0 de latencia ultrabaja para consolas y PC.", imagen: "imágenes/gaming/Capturadora HDMI 4K.jpg", icono: "fa-tv" },
    { id: 49, nombre: "Luz LED RGB Setup", precio: 25, categoria: "gaming", descripcion: "Barras de iluminación ambiental sincronizables con el audio del juego.", imagen: "imágenes/gaming/Luz LED RGB Setup.jpg", icono: "fa-lightbulb" },
    { id: 50, nombre: "Soporte Audífonos RGB", precio: 22, categoria: "gaming", descripcion: "Base iluminada con 2 puertos USB integrados y base antideslizante.", imagen: "imágenes/gaming/Soporte Audífonos RGB.jpg", icono: "fa-headset" }
];

const CLAVE_ADMIN_PASS = "barsa101112";
const CLAVE_STORAGE_PRODUCTOS = "neotech_productos_v1";
const CLAVE_STORAGE_PLAN = "neotech_plan_suscripcion";
const TASA_ITBMS = 0.07; // 7% ITBMS Panamá
let adminAutenticado = false;
let productos = [];
let categoriaActual = "todos";
let ultimaFacturaGenerada = null;

// Promociones con descuento (id, porcentaje de descuento)
const promocionesConfig = [
    { id: 1, descuento: 15 },
    { id: 4, descuento: 12 },
    { id: 13, descuento: 20 }
];

// Productos más vendidos
const idsMasVendidos = [5, 10, 7];

function cargarProductosGuardados() {
    const guardados = localStorage.getItem(CLAVE_STORAGE_PRODUCTOS);
    if (guardados) {
        try {
            const parseados = JSON.parse(guardados);
            if (Array.isArray(parseados) && parseados.length > 0) {
                productos = parseados;
                return;
            }
        } catch (e) {
            console.error("Error leyendo productos de localStorage:", e);
        }
    }
    productos = productosBase.map(p => ({ ...p }));
    guardarProductosCatalogo();
}

function guardarProductosCatalogo() {
    localStorage.setItem(CLAVE_STORAGE_PRODUCTOS, JSON.stringify(productos));
}

function obtenerEtiquetaCategoria(cat) {
    const etiquetas = {
        computadoras: "Computadoras",
        celulares: "Celulares",
        audio: "Audio",
        accesorios: "Accesorios",
        gaming: "Gaming"
    };
    return etiquetas[cat] || cat;
}

function crearTarjetaProductoHTML(prod, opciones = {}) {
    const { descuento = 0, esMasVendido = false } = opciones;
    const precioBase = Number(prod.precio);
    const tieneDescuento = descuento > 0;
    const precioFinal = tieneDescuento
        ? Number((precioBase * (1 - descuento / 100)).toFixed(2))
        : precioBase;

    const card = document.createElement("div");
    card.className = "producto-card";
    card.setAttribute("data-categoria", prod.categoria);
    card.setAttribute("data-nombre", prod.nombre);
    card.setAttribute("data-descripcion", prod.descripcion || "");

    const badgeExtra = tieneDescuento
        ? `<span class="promo-badge-tag">-${descuento}% OFF</span>`
        : (esMasVendido ? `<span class="top-badge-tag"><i class="fa-solid fa-fire"></i> MÁS VENDIDO</span>` : "");

    const precioHTML = tieneDescuento
        ? `<div class="precio-box">
               <span class="precio-anterior">B/. ${precioBase.toFixed(2)}</span>
               <span class="precio">B/. ${precioFinal.toFixed(2)}</span>
           </div>`
        : `<span class="precio">B/. ${precioFinal.toFixed(2)}</span>`;

    card.innerHTML = `
        <div class="imagen-producto">
            <img src="${prod.imagen}" alt="${prod.nombre}" onerror="this.onerror=null; this.parentNode.innerHTML='<span class=\\'cat-tag\\'>${obtenerEtiquetaCategoria(prod.categoria)}</span>${badgeExtra.replace(/"/g, '&quot;')}<i class=\\'fa-solid ${prod.icono || 'fa-box'}\\'></i>';">
            <span class="cat-tag">${obtenerEtiquetaCategoria(prod.categoria)}</span>
            ${badgeExtra}
        </div>
        <h3>${prod.nombre}</h3>
        <p>${prod.descripcion || "Dispositivo tecnológico de alto rendimiento."}</p>
        <div class="card-footer">
            ${precioHTML}
            <button class="btn-add" onclick="agregarCarrito(${prod.id}, ${precioFinal})"><i class="fa-solid fa-cart-plus"></i> Agregar</button>
        </div>
    `;
    return card;
}

// RENDERIZAR PROMOCIONES EN DESCUENTO EN index.html
function renderizarPromociones() {
    const grid = document.getElementById("productosPromocionesGrid");
    if (!grid) return;

    grid.innerHTML = "";
    promocionesConfig.forEach(itemPromo => {
        const prod = productos.find(p => p.id === itemPromo.id) || productos[0];
        if (prod) {
            grid.appendChild(crearTarjetaProductoHTML(prod, { descuento: itemPromo.descuento }));
        }
    });
}

// RENDERIZAR PRODUCTOS MÁS VENDIDOS EN index.html
function renderizarMasVendidos() {
    const grid = document.getElementById("productosMasVendidosGrid");
    if (!grid) return;

    let topProds = productos.filter(p => idsMasVendidos.includes(p.id));
    if (topProds.length === 0) {
        topProds = productos.slice(0, 3);
    }

    grid.innerHTML = "";
    topProds.forEach(prod => {
        grid.appendChild(crearTarjetaProductoHTML(prod, { esMasVendido: true }));
    });
}

// RENDERIZAR CATÁLOGO EN productos.html
function renderizarCatalogoProductos() {
    const grid = document.getElementById("listaProductos");
    if (!grid) return;

    const totalTexto = document.getElementById("totalCatalogoTexto");
    if (totalTexto) totalTexto.textContent = productos.length;

    grid.innerHTML = "";
    productos.forEach(prod => {
        grid.appendChild(crearTarjetaProductoHTML(prod));
    });
}

// RENDERIZAR PRODUCTOS DESTACADOS EN index.html
function renderizarProductosDestacados() {
    const grid = document.getElementById("productosDestacadosGrid");
    if (!grid) return;

    const idsDestacados = [18, 23, 32, 38, 45, 5];
    let destacados = productos.filter(p => idsDestacados.includes(p.id));
    if (destacados.length === 0) {
        destacados = productos.slice(0, 6);
    }

    grid.innerHTML = "";
    destacados.forEach(prod => {
        grid.appendChild(crearTarjetaProductoHTML(prod));
    });
}

// MODAL DE PLANES (ESTÁNDAR, MEDIUM, PREMIUM)
function abrirModalPlanes() {
    const modal = document.getElementById("modalPlanes");
    if (!modal) return;
    modal.style.display = "flex";

    const confirmBox = document.getElementById("confirmacionPlanBox");
    const planGuardado = localStorage.getItem(CLAVE_STORAGE_PLAN);
    if (confirmBox) {
        if (planGuardado) {
            confirmBox.style.display = "block";
            confirmBox.innerHTML = `<strong>Plan activo guardado:</strong> ${planGuardado}. Puedes cambiarlo eligiendo otro plan arriba.`;
        } else {
            confirmBox.style.display = "none";
        }
    }
}

function cerrarModalPlanes() {
    const modal = document.getElementById("modalPlanes");
    if (modal) modal.style.display = "none";
}

function seleccionarPlan(nombrePlan, precioMensual) {
    const textoPlan = `Plan ${nombrePlan} (B/. ${Number(precioMensual).toFixed(2)}/mes)`;
    localStorage.setItem(CLAVE_STORAGE_PLAN, textoPlan);

    const confirmBox = document.getElementById("confirmacionPlanBox");
    if (confirmBox) {
        confirmBox.style.display = "block";
        confirmBox.innerHTML = `
            <i class="fa-solid fa-circle-check"></i>
            <strong>¡Suscripción registrada!</strong> Has seleccionado el <strong>${textoPlan}</strong>.
        `;
    }
}

// BUSCAR DESDE PÁGINA PRINCIPAL
function buscarDesdeInicio(event) {
    event.preventDefault();
    const input = document.getElementById("buscadorInicio");
    const termino = input ? input.value.trim() : "";
    if (termino) {
        window.location.href = `productos.html?q=${encodeURIComponent(termino)}`;
    } else {
        window.location.href = "productos.html";
    }
}

// NAVEGAR A CATEGORÍA DESDE EL MENÚ LATERAL
function irACategoriaMenu(categoria, event) {
    const filtrosContainer = document.querySelector(".filtros-container");
    if (filtrosContainer) {
        if (event) event.preventDefault();
        filtrarCategoria(categoria);
        filtrosContainer.scrollIntoView({ behavior: "smooth", block: "center" });
    }
}

// OBTENER CARRITO
function obtenerCarrito() {
    let carrito = localStorage.getItem("carrito");
    if (carrito) {
        try {
            const parseado = JSON.parse(carrito);
            return Array.isArray(parseado) ? parseado : [];
        } catch (e) {
            return [];
        }
    }
    return [];
}

// GUARDAR CARRITO
function guardarCarrito(carrito) {
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

// AGREGAR PRODUCTO AL CARRITO
function agregarCarrito(id, precioPersonalizado = null) {
    let carrito = obtenerCarrito();
    let producto = productos.find(p => p.id === id);

    if (!producto) return;

    const precioAplicado = (precioPersonalizado !== null && !isNaN(Number(precioPersonalizado)))
        ? Number(precioPersonalizado)
        : Number(producto.precio);

    let productoExistente = carrito.find(p => p.id === id && Number(p.precio) === precioAplicado);

    if (productoExistente) {
        productoExistente.cantidad = Number(productoExistente.cantidad || 0) + 1;
    } else {
        carrito.push({
            id: producto.id,
            nombre: producto.nombre,
            precio: precioAplicado,
            imagen: producto.imagen,
            icono: producto.icono,
            cantidad: 1
        });
    }

    guardarCarrito(carrito);
    actualizarContador();
    alert("¡" + producto.nombre + " se ha añadido con éxito a tu carrito de compras!");
}

// ACTUALIZAR CONTADOR (NAVBAR Y SIDEBAR)
function actualizarContador() {
    let carrito = obtenerCarrito();
    let cantidad = 0;
    carrito.forEach(producto => {
        cantidad += Number(producto.cantidad || 0);
    });

    let contador = document.getElementById("contadorCarrito");
    if (contador) {
        contador.textContent = cantidad;
    }

    let contadorSide = document.getElementById("contadorCarritoSide");
    if (contadorSide) {
        contadorSide.textContent = cantidad;
    }
}

// CALCULAR SUBTOTAL, ITBMS 7% Y TOTAL
function calcularMontosCarrito() {
    let carrito = obtenerCarrito();
    let subtotal = 0;
    carrito.forEach(producto => {
        const precioNum = Number(producto.precio) || 0;
        const cantidadNum = Number(producto.cantidad) || 0;
        subtotal += precioNum * cantidadNum;
    });
    let impuesto = subtotal * TASA_ITBMS;
    let total = subtotal + impuesto;
    return { subtotal, impuesto, total };
}

// MOSTRAR CARRITO
function mostrarCarrito() {
    let contenedor = document.getElementById("carritoContenido");
    if (!contenedor) return;

    let carrito = obtenerCarrito();
    contenedor.innerHTML = "";

    if (carrito.length === 0) {
        contenedor.innerHTML = `
            <div style="text-align: center; padding: 40px 20px;">
                <i class="fa-solid fa-cart-flatbed" style="font-size: 60px; color: #cbd5e1; margin-bottom: 15px;"></i>
                <h2 style="font-family: var(--font-heading); color: var(--text-dark); margin-bottom: 10px;">Tu carrito está vacío</h2>
                <p style="color: var(--text-muted); margin-bottom: 20px;">Explora nuestro catálogo y añade tecnología.</p>
                <a href="productos.html" class="btn-futuristic primary"><i class="fa-solid fa-microchip"></i> Ver Productos</a>
            </div>
        `;
        actualizarTotal();
        return;
    }

    carrito.forEach(producto => {
        const precioUnitario = Number(producto.precio) || 0;
        const cantidadItem = Number(producto.cantidad) || 0;
        let subtotalItem = precioUnitario * cantidadItem;
        let elemento = document.createElement("div");
        elemento.className = "item-carrito";
        elemento.innerHTML = `
            <div class="item-img-placeholder" style="width: 70px; height: 70px; border-radius: 8px; overflow: hidden; background: #f8fafc; display:flex; align-items:center; justify-content:center;">
                <img src="${producto.imagen}" alt="${producto.nombre}" style="width: 100%; height: 100%; object-fit: cover;" onerror="this.onerror=null; this.parentNode.innerHTML='<i class=\\'fa-solid ${producto.icono || 'fa-box'}\\'></i>';">
            </div>
            <div class="item-info">
                <h3>${producto.nombre}</h3>
                <p>Precio Unitario: B/. ${precioUnitario.toFixed(2)}</p>
            </div>
            <div class="cantidad-controls">
                <button onclick="cambiarCantidad(${producto.id}, -1, ${precioUnitario})">-</button>
                <strong>${cantidadItem}</strong>
                <button onclick="cambiarCantidad(${producto.id}, 1, ${precioUnitario})">+</button>
            </div>
            <div style="text-align: right;">
                <div class="subtotal-text">B/. ${subtotalItem.toFixed(2)}</div>
                <button class="btn-danger" style="padding: 6px 12px; font-size: 12px; margin-top: 8px;" onclick="eliminarProducto(${producto.id}, ${precioUnitario})">
                    <i class="fa-solid fa-trash"></i> Eliminar
                </button>
            </div>
        `;
        contenedor.appendChild(elemento);
    });

    actualizarTotal();
}

function cambiarCantidad(id, cambio, precioUnitario = null) {
    let carrito = obtenerCarrito();
    let producto = carrito.find(p => p.id === id && (precioUnitario === null || Number(p.precio) === Number(precioUnitario)));

    if (!producto) return;

    producto.cantidad = Number(producto.cantidad || 0) + Number(cambio);

    if (producto.cantidad <= 0) {
        carrito = carrito.filter(p => !(p.id === id && (precioUnitario === null || Number(p.precio) === Number(precioUnitario))));
    }

    guardarCarrito(carrito);
    mostrarCarrito();
    actualizarContador();
}

function eliminarProducto(id, precioUnitario = null) {
    let confirmar = confirm("¿Desea eliminar este producto del carrito?");
    if (!confirmar) return;

    let carrito = obtenerCarrito();
    carrito = carrito.filter(producto => !(producto.id === id && (precioUnitario === null || Number(p.precio) === Number(precioUnitario))));

    guardarCarrito(carrito);
    mostrarCarrito();
    actualizarContador();
}

function vaciarCarrito() {
    let carrito = obtenerCarrito();
    if (carrito.length === 0) {
        alert("El carrito ya está vacío.");
        return;
    }

    let confirmar = confirm("¿Está seguro de que desea vaciar todo el carrito?");
    if (confirmar) {
        localStorage.removeItem("carrito");
        mostrarCarrito();
        actualizarContador();
    }
}

function actualizarTotal() {
    const { subtotal, impuesto, total } = calcularMontosCarrito();

    const elSubtotal = document.getElementById("subtotal") || document.getElementById("subtotalCarrito");
    if (elSubtotal) elSubtotal.textContent = `B/. ${subtotal.toFixed(2)}`;

    const elImpuesto = document.getElementById("impuestos") || document.getElementById("impuestoCarrito");
    if (elImpuesto) elImpuesto.textContent = `B/. ${impuesto.toFixed(2)}`;

    const elTotal = document.getElementById("totalPagar") || document.getElementById("totalCarrito");
    if (elTotal) elTotal.textContent = `B/. ${total.toFixed(2)}`;
}

function irAContacto() {
    window.location.href = "contacto.html";
}

function aplicarFiltrosCombinados() {
    let input = document.getElementById("buscador");
    let texto = input ? input.value.toLowerCase().trim() : "";
    let productosHTML = document.querySelectorAll("#listaProductos .producto-card");

    productosHTML.forEach(producto => {
        let nombre = (producto.getAttribute("data-nombre") || "").toLowerCase();
        let descripcion = (producto.getAttribute("data-descripcion") || "").toLowerCase();
        let categoriaProducto = producto.getAttribute("data-categoria");

        let coincideTexto = !texto || nombre.includes(texto) || descripcion.includes(texto);
        let coincideCategoria = categoriaActual === "todos" || categoriaProducto === categoriaActual;

        producto.style.display = (coincideTexto && coincideCategoria) ? "flex" : "none";
    });
}

function filtrarProductos() {
    aplicarFiltrosCombinados();
}

function filtrarCategoria(categoria) {
    categoriaActual = categoria;
    let botones = document.querySelectorAll(".filter-btn");

    botones.forEach(btn => {
        if (btn.getAttribute("onclick").includes(`'${categoria}'`)) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });

    aplicarFiltrosCombinados();
}

function mostrarResumenPrevioCheckout() {
    const box = document.getElementById("resumenCheckoutLateral") || document.getElementById("resumenCheckoutPrevio");
    if (!box) return;

    const carrito = obtenerCarrito();
    if (carrito.length === 0) {
        box.innerHTML = `<p style="color: var(--text-muted); font-size: 14px;">No hay productos en el carrito todavía.</p>`;
        return;
    }

    const totalItems = carrito.reduce((s, p) => s + Number(p.cantidad || 0), 0);
    const { subtotal, impuesto, total } = calcularMontosCarrito();

    const itemsHTML = carrito.map(item => {
        const cant = Number(item.cantidad || 0);
        const sub = (Number(item.precio) || 0) * cant;
        return `<div style="display:flex; justify-content:space-between; gap:8px; font-size:13px; margin-bottom:6px;">
            <span>${cant}x ${item.nombre}</span>
            <strong>B/. ${sub.toFixed(2)}</strong>
        </div>`;
    }).join("");

    box.innerHTML = `
        <div style="margin-top:12px; padding-top:10px; border-top:1px solid rgba(148,163,184,0.25);">
            <p style="font-size:13px; margin-bottom:8px;"><strong>Ítems (${totalItems}):</strong></p>
            ${itemsHTML}
            <hr style="margin:10px 0; opacity:0.25;">
            <div style="display:flex; justify-content:space-between; font-size:14px;"><span>Subtotal:</span><strong>B/. ${subtotal.toFixed(2)}</strong></div>
            <div style="display:flex; justify-content:space-between; font-size:14px;"><span>ITBMS (7%):</span><strong>B/. ${impuesto.toFixed(2)}</strong></div>
            <div style="display:flex; justify-content:space-between; font-size:16px; font-weight:700; margin-top:6px;"><span>Total a Pagar:</span><span>B/. ${total.toFixed(2)}</span></div>
        </div>
    `;
}

function construirHTMLFactura(factura) {
    const filasProductos = factura.items.map(item => {
        const cant = Number(item.cantidad || 0);
        const precio = Number(item.precio || 0);
        const importe = precio * cant;
        return `
            <tr>
                <td style="padding:8px; border-bottom:1px solid #e2e8f0;">${item.nombre}</td>
                <td style="padding:8px; border-bottom:1px solid #e2e8f0; text-align:center;">${cant}</td>
                <td style="padding:8px; border-bottom:1px solid #e2e8f0; text-align:right;">B/. ${precio.toFixed(2)}</td>
                <td style="padding:8px; border-bottom:1px solid #e2e8f0; text-align:right;">B/. ${importe.toFixed(2)}</td>
            </tr>
        `;
    }).join("");

    return `
        <div id="facturaDocumento" style="background:#ffffff; color:#0f172a; padding:24px; border-radius:14px; border:1px solid #cbd5e1; box-shadow:0 10px 25px rgba(15,23,42,0.08);">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px; border-bottom:2px solid #2563eb; padding-bottom:14px; margin-bottom:16px;">
                <div>
                    <h2 style="margin:0; font-family:var(--font-heading); color:#2563eb;">NEO-TECH VIRTUAL STORE</h2>
                    <p style="margin:4px 0 0; font-size:13px; color:#475569;">Factura Electrónica / Comprobante de Orden</p>
                </div>
                <div style="text-align:right; font-size:13px;">
                    <div><strong>N° Orden:</strong> ${factura.numeroOrden}</div>
                    <div><strong>Fecha:</strong> ${factura.fecha}</div>
                </div>
            </div>

            <div style="background:#f8fafc; padding:12px 14px; border-radius:10px; font-size:13px; margin-bottom:16px; line-height:1.5;">
                <div><strong>Cliente:</strong> ${factura.nombre}</div>
                <div><strong>Correo:</strong> ${factura.correo} · <strong>Teléfono:</strong> ${factura.telefono}</div>
                <div><strong>Dirección:</strong> ${factura.direccion}</div>
                <div><strong>Método de Pago:</strong> ${factura.metodoPago}</div>
                ${factura.notas ? `<div><strong>Notas:</strong> ${factura.notas}</div>` : ""}
            </div>

            <table style="width:100%; border-collapse:collapse; font-size:13px; margin-bottom:16px;">
                <thead>
                    <tr style="background:#eff6ff; color:#1e293b;">
                        <th style="padding:8px; text-align:left;">Producto</th>
                        <th style="padding:8px; text-align:center;">Cant.</th>
                        <th style="padding:8px; text-align:right;">P. Unit.</th>
                        <th style="padding:8px; text-align:right;">Total</th>
                    </tr>
                </thead>
                <tbody>
                    ${filasProductos}
                </tbody>
            </table>

            <div style="margin-left:auto; max-width:260px; font-size:14px;">
                <div style="display:flex; justify-content:space-between; padding:4px 0;">
                    <span>Subtotal:</span>
                    <strong>B/. ${factura.subtotal.toFixed(2)}</strong>
                </div>
                <div style="display:flex; justify-content:space-between; padding:4px 0;">
                    <span>ITBMS (7%):</span>
                    <strong>B/. ${factura.impuesto.toFixed(2)}</strong>
                </div>
                <div style="display:flex; justify-content:space-between; padding:8px 0; margin-top:6px; border-top:2px solid #0f172a; font-size:16px; font-weight:800; color:#2563eb;">
                    <span>Total a Pagar:</span>
                    <span>B/. ${factura.total.toFixed(2)}</span>
                </div>
            </div>

            <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:20px; padding-top:14px; border-top:1px dashed #cbd5e1;">
                <button type="button" onclick="imprimirFactura()" class="btn-futuristic primary" style="cursor:pointer;">
                    <i class="fa-solid fa-print"></i> Imprimir Factura
                </button>
                <button type="button" onclick="descargarFactura()" class="btn-add" style="padding:10px 16px; border-radius:10px; cursor:pointer;">
                    <i class="fa-solid fa-download"></i> Descargar Factura
                </button>
            </div>
        </div>
    `;
}

function imprimirFactura() {
    if (!ultimaFacturaGenerada) return;
    const ventana = window.open("", "_blank", "width=800,height=650");
    if (!ventana) {
        alert("Permite las ventanas emergentes para imprimir la factura.");
        return;
    }
    ventana.document.write(`
        <!DOCTYPE html>
        <html lang="es">
        <head>
            <meta charset="UTF-8">
            <title>Factura ${ultimaFacturaGenerada.numeroOrden}</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 24px; color: #0f172a; }
                button { display: none !important; }
            </style>
        </head>
        <body>
            ${construirHTMLFactura(ultimaFacturaGenerada)}
            <script>
                window.onload = function() {
                    window.print();
                };
            <\/script>
        </body>
        </html>
    `);
    ventana.document.close();
}

function descargarFactura() {
    if (!ultimaFacturaGenerada) return;
    const f = ultimaFacturaGenerada;
    const lineasItems = f.items.map(item => {
        const cant = Number(item.cantidad || 0);
        const precio = Number(item.precio || 0);
        return `- ${item.nombre} | Cant: ${cant} | P. Unit: B/. ${precio.toFixed(2)} | Subtotal: B/. ${(cant * precio).toFixed(2)}`;
    }).join("\n");

    const contenidoTexto = [
        "==========================================",
        "           NEO-TECH VIRTUAL STORE         ",
        "        COMPROBANTE / FACTURA DE ORDEN    ",
        "==========================================",
        `N° de Orden : ${f.numeroOrden}`,
        `Fecha       : ${f.fecha}`,
        "------------------------------------------",
        `Cliente     : ${f.nombre}`,
        `Correo      : ${f.correo}`,
        `Teléfono    : ${f.telefono}`,
        `Dirección   : ${f.direccion}`,
        `Método Pago : ${f.metodoPago}`,
        f.notas ? `Notas       : ${f.notas}` : null,
        "------------------------------------------",
        "PRODUCTOS:",
        lineasItems,
        "------------------------------------------",
        `Subtotal    : B/. ${f.subtotal.toFixed(2)}`,
        `ITBMS (7%)  : B/. ${f.impuesto.toFixed(2)}`,
        `TOTAL PAGADO: B/. ${f.total.toFixed(2)}`,
        "=========================================="
    ].filter(Boolean).join("\n");

    const blob = new Blob([contenidoTexto], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const enlace = document.createElement("a");
    enlace.href = url;
    enlace.download = `Factura_${f.numeroOrden}.txt`;
    document.body.appendChild(enlace);
    enlace.click();
    document.body.removeChild(enlace);
    URL.revokeObjectURL(url);
}

function procesarCompra(event) {
    if (event) event.preventDefault();

    const carrito = obtenerCarrito();
    if (carrito.length === 0) {
        alert("No puedes confirmar una orden porque el carrito está vacío.");
        return;
    }

    const nombre = (document.getElementById("nombre")?.value || "").trim();
    const correo = (document.getElementById("correo")?.value || "").trim();
    const telefono = (document.getElementById("telefono")?.value || "").trim();
    const direccion = (document.getElementById("direccion")?.value || "").trim();
    const metodoPago = document.getElementById("metodoPago")?.value || "Yappy / Transferencia";
    const notas = (document.getElementById("mensaje")?.value || "").trim();

    if (!nombre || !correo || !telefono || !direccion) {
        alert("Por favor completa todos los campos obligatorios de facturación y envío.");
        return;
    }

    const { subtotal, impuesto, total } = calcularMontosCarrito();
    const numeroOrden = `NEO-${Math.floor(100000 + Math.random() * 900000)}`;
    const fecha = new Date().toLocaleString("es-PA");

    ultimaFacturaGenerada = {
        numeroOrden,
        fecha,
        nombre,
        correo,
        telefono,
        direccion,
        metodoPago,
        notas,
        items: carrito.map(item => ({ ...item })),
        subtotal,
        impuesto,
        total
    };

    const contenedorConfirmacion = document.getElementById("confirmacionCompra");
    if (contenedorConfirmacion) {
        contenedorConfirmacion.innerHTML = construirHTMLFactura(ultimaFacturaGenerada);
        contenedorConfirmacion.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    localStorage.removeItem("carrito");
    actualizarContador();
    mostrarResumenPrevioCheckout();

    const formulario = document.getElementById("formularioCompra");
    if (formulario) formulario.reset();
}

function configurarFormulario() {
    mostrarResumenPrevioCheckout();
    const formulario = document.getElementById("formularioCompra");
    if (formulario && !formulario.getAttribute("onsubmit")) {
        formulario.addEventListener("submit", procesarCompra);
    }
}

function calcularTotal() {
    return calcularMontosCarrito().total;
}

function verificarFiltroURL() {
    const urlParams = new URLSearchParams(window.location.search);
    const cat = urlParams.get('cat');
    const q = urlParams.get('q');

    if (q) {
        const input = document.getElementById("buscador");
        if (input) input.value = q;
    }

    if (cat) {
        filtrarCategoria(cat);
    } else if (q) {
        aplicarFiltrosCombinados();
    }
}

// ==========================================================================
// MÓDULO DE ADMINISTRACIÓN (CONTRASEÑA: barsa101112 + CRUD EN LOCALSTORAGE)
// ==========================================================================
function abrirModalAdmin() {
    const modal = document.getElementById("modalAdmin");
    if (!modal) return;
    modal.style.display = "flex";

    const loginBox = document.getElementById("adminLoginBox");
    const panelBox = document.getElementById("adminPanelBox");
    const errorMsg = document.getElementById("adminErrorMsg");
    const passInput = document.getElementById("adminPasswordInput");

    if (errorMsg) errorMsg.textContent = "";

    if (adminAutenticado) {
        if (loginBox) loginBox.style.display = "none";
        if (panelBox) panelBox.style.display = "block";
        renderizarListaAdmin();
    } else {
        if (loginBox) loginBox.style.display = "block";
        if (panelBox) panelBox.style.display = "none";
        if (passInput) {
            passInput.value = "";
            setTimeout(() => passInput.focus(), 50);
        }
    }
}

function cerrarModalAdmin() {
    const modal = document.getElementById("modalAdmin");
    if (modal) modal.style.display = "none";
    limpiarFormularioAdmin();
}

function validarPasswordAdmin() {
    const input = document.getElementById("adminPasswordInput");
    const errorMsg = document.getElementById("adminErrorMsg");
    if (!input) return;

    if (input.value === CLAVE_ADMIN_PASS) {
        adminAutenticado = true;
        if (errorMsg) errorMsg.textContent = "";
        document.getElementById("adminLoginBox").style.display = "none";
        document.getElementById("adminPanelBox").style.display = "block";
        renderizarListaAdmin();
    } else {
        if (errorMsg) errorMsg.textContent = "Contraseña incorrecta. Intenta de nuevo.";
    }
}

function guardarProductoAdmin(event) {
    event.preventDefault();
    if (!adminAutenticado) return;

    const idInput = document.getElementById("adminProdId").value;
    const nombre = document.getElementById("adminProdNombre").value.trim();
    const precio = parseFloat(document.getElementById("adminProdPrecio").value);
    const categoria = document.getElementById("adminProdCategoria").value;
    const imagen = document.getElementById("adminProdImagen").value.trim();
    const descripcion = document.getElementById("adminProdDescripcion").value.trim();

    if (!nombre || isNaN(precio) || precio < 0 || !imagen) return;

    const iconoPorCategoria = {
        computadoras: "fa-laptop-code",
        celulares: "fa-mobile-screen",
        audio: "fa-headphones",
        accesorios: "fa-plug",
        gaming: "fa-gamepad"
    };

    if (idInput) {
        const idNum = parseInt(idInput, 10);
        const idx = productos.findIndex(p => p.id === idNum);
        if (idx !== -1) {
            productos[idx] = {
                ...productos[idx],
                nombre,
                precio,
                categoria,
                imagen,
                descripcion: descripcion || productos[idx].descripcion,
                icono: iconoPorCategoria[categoria] || productos[idx].icono || "fa-box"
            };
        }
    } else {
        const maxId = productos.reduce((max, p) => (p.id > max ? p.id : max), 0);
        productos.push({
            id: maxId + 1,
            nombre,
            precio,
            categoria,
            imagen,
            descripcion: descripcion || "Dispositivo tecnológico de alto rendimiento.",
            icono: iconoPorCategoria[categoria] || "fa-box"
        });
    }

    guardarProductosCatalogo();
    renderizarListaAdmin();
    renderizarPromociones();
    renderizarMasVendidos();
    renderizarProductosDestacados();
    limpiarFormularioAdmin();
    alert("Cambios guardados correctamente.");
}

function editarProductoAdmin(id) {
    const prod = productos.find(p => p.id === id);
    if (!prod) return;

    document.getElementById("adminProdId").value = prod.id;
    document.getElementById("adminProdNombre").value = prod.nombre;
    document.getElementById("adminProdPrecio").value = prod.precio;
    document.getElementById("adminProdCategoria").value = prod.categoria;
    document.getElementById("adminProdImagen").value = prod.imagen;
    document.getElementById("adminProdDescripcion").value = prod.descripcion || "";
    document.getElementById("adminFormTitulo").innerHTML = `<i class="fa-solid fa-pen-to-square"></i> Editando: ${prod.nombre}`;
}

function eliminarProductoAdmin(id) {
    if (!confirm("¿Deseas eliminar este producto del catálogo?")) return;
    const idx = productos.findIndex(p => p.id === id);
    if (idx !== -1) {
        productos.splice(idx, 1);
        guardarProductosCatalogo();
        renderizarListaAdmin();
        renderizarPromociones();
        renderizarMasVendidos();
        renderizarProductosDestacados();
    }
}

function limpiarFormularioAdmin() {
    const form = document.getElementById("formAdminProducto");
    if (form) form.reset();
    const idField = document.getElementById("adminProdId");
    if (idField) idField.value = "";
    const titulo = document.getElementById("adminFormTitulo");
    if (titulo) titulo.innerHTML = `<i class="fa-solid fa-plus-circle"></i> Agregar Nuevo Producto`;
}

function restablecerProductosDefault() {
    if (!confirm("¿Restablecer los 50 productos originales y borrar cambios personalizados?")) return;
    localStorage.removeItem(CLAVE_STORAGE_PRODUCTOS);
    location.reload();
}

function renderizarListaAdmin() {
    const contenedor = document.getElementById("adminListaProductos");
    const contador = document.getElementById("adminTotalProductos");
    if (!contenedor) return;

    if (contador) contador.textContent = productos.length;
    contenedor.innerHTML = "";

    productos.forEach(prod => {
        const fila = document.createElement("div");
        fila.className = "admin-item-fila";
        fila.innerHTML = `
            <div class="admin-item-info">
                <strong>${prod.nombre}</strong>
                <span>${obtenerEtiquetaCategoria(prod.categoria)} · B/. ${Number(prod.precio).toFixed(2)}</span>
                <small>${prod.imagen}</small>
            </div>
            <div class="admin-item-btns">
                <button type="button" class="btn-add" style="padding: 7px 12px; font-size: 12px;" onclick="editarProductoAdmin(${prod.id})">
                    <i class="fa-solid fa-pen"></i> Editar
                </button>
                <button type="button" class="btn-danger" style="padding: 7px 12px; font-size: 12px;" onclick="eliminarProductoAdmin(${prod.id})">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        `;
        contenedor.appendChild(fila);
    });
}

// ==========================================================================
// SUBMENÚ DE 5 PRODUCTOS RECOMENDADOS POR CATEGORÍA EN MENÚ LATERAL
// ==========================================================================
function inicializarSubmenusSidebar() {
    const lista = document.querySelector(".side-cat-list");
    if (!lista) return;

    const enlaces = Array.from(lista.querySelectorAll(":scope > a"));
    enlaces.forEach(enlace => {
        const href = enlace.getAttribute("href") || "";
        const match = href.match(/cat=([^&]+)/);
        if (!match) return;

        const categoria = match[1];
        const iconoClase = enlace.querySelector("i")?.className || "fa-solid fa-tag";
        const sugeridos = productos.filter(p => p.categoria === categoria).slice(0, 5);

        const wrapper = document.createElement("div");
        wrapper.className = "side-cat-item-wrap";
        enlace.parentNode.insertBefore(wrapper, enlace);
        wrapper.appendChild(enlace);

        const submenu = document.createElement("div");
        submenu.className = "side-submenu";

        const itemsHTML = sugeridos.map(prod => {
            return `
                <a href="productos.html?cat=${encodeURIComponent(categoria)}&q=${encodeURIComponent(prod.nombre)}" class="side-submenu-prod">
                    <div class="side-submenu-prod-left">
                        <img src="${prod.imagen}" alt="${prod.nombre}" onerror="this.style.display='none'">
                        <span class="side-submenu-prod-nombre">${prod.nombre}</span>
                    </div>
                </a>
            `;
        }).join("");

        submenu.innerHTML = `
            <div class="side-submenu-banner">
                <i class="${iconoClase}"></i>
                <span>${obtenerEtiquetaCategoria(categoria)}</span>
            </div>
            <div class="side-submenu-list">
                ${itemsHTML || '<p style="padding:12px 14px;font-size:12px;color:#64748b;">Sin productos recomendados.</p>'}
            </div>
            <a href="productos.html?cat=${encodeURIComponent(categoria)}" class="side-submenu-ver-todo">
                Ver toda la categoría &rarr;
            </a>
        `;

        wrapper.appendChild(submenu);
    });
}

// ==========================================================================
// MOTOR DE FONDO 3D ANIMADO EN MOVIMIENTO CONTINUO (CANVAS RED CIBERNÉTICA)
// ==========================================================================
function inicializarFondo3D() {
    let canvas = document.getElementById("fondo3dCanvas");
    if (!canvas) {
        canvas = document.createElement("canvas");
        canvas.id = "fondo3dCanvas";
        document.body.prepend(canvas);
    }

    const ctx = canvas.getContext("2d");
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener("resize", () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const numParticles = 75;

    class Particle3D {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = (Math.random() - 0.5) * width * 1.5;
            this.y = (Math.random() - 0.5) * height * 1.5;
            this.z = Math.random() * 500 + 100;
            this.vx = (Math.random() - 0.5) * 0.9;
            this.vy = (Math.random() - 0.5) * 0.9;
            this.vz = (Math.random() - 0.5) * 0.9;
            this.radius = Math.random() * 2.5 + 1;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;
            this.z += this.vz;

            if (this.z < 50 || this.z > 600) this.vz *= -1;
            if (this.x < -width || this.x > width) this.vx *= -1;
            if (this.y < -height || this.y > height) this.vy *= -1;
        }

        draw() {
            const fov = 300;
            const scale = fov / (fov + this.z);
            const x2d = width / 2 + this.x * scale;
            const y2d = height / 2 + this.y * scale;

            if (x2d >= 0 && x2d <= width && y2d >= 0 && y2d <= height) {
                const alpha = Math.min(1, scale * 0.8);
                ctx.beginPath();
                ctx.arc(x2d, y2d, this.radius * scale * 2, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(37, 99, 235, ${alpha})`;
                ctx.fill();
            }
        }
    }

    for (let i = 0; i < numParticles; i++) {
        particles.push(new Particle3D());
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();

            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dz = particles[i].z - particles[j].z;
                const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

                if (dist < 130) {
                    const fov = 300;
                    const scale1 = fov / (fov + particles[i].z);
                    const scale2 = fov / (fov + particles[j].z);
                    const x1 = width / 2 + particles[i].x * scale1;
                    const y1 = height / 2 + particles[i].y * scale1;
                    const x2 = width / 2 + particles[j].x * scale2;
                    const y2 = height / 2 + particles[j].y * scale2;

                    ctx.beginPath();
                    ctx.moveTo(x1, y1);
                    ctx.lineTo(x2, y2);
                    ctx.strokeStyle = `rgba(6, 182, 212, ${0.25 * (1 - dist / 130)})`;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }
        }

        requestAnimationFrame(animate);
    }

    animate();
}

document.addEventListener("DOMContentLoaded", function() {
    cargarProductosGuardados();
    inicializarSubmenusSidebar();
    renderizarPromociones();
    renderizarMasVendidos();
    renderizarCatalogoProductos();
    renderizarProductosDestacados();
    actualizarContador();
    mostrarCarrito();
    configurarFormulario();
    verificarFiltroURL();
    inicializarFondo3D();
});