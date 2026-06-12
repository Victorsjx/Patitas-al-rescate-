// =========================================================================
// 1. BASE DE DATOS LOCAL SIMULADA (MOCK DATA)
// =========================================================================
const reportesRealTime = [
    {
        id: 1,
        titulo: "Gatito atrapado en árbol",
        estado: "Urgente",
        comuna: "Providencia",
        descripcion: "Gato joven no puede bajar desde hace 24 horas. Condell con Marín.",
        coords: [-33.4442, -70.6285],
        fecha: "Hace 10 min"
    },
    {
        id: 2,
        titulo: "Quiltro comunitario herido",
        estado: "Atención",
        comuna: "Santiago Centro",
        descripcion: "Perrito cojea de pata delantera, los vecinos le dan comida pero requiere revisión médica.",
        coords: [-33.4510, -70.6550],
        fecha: "Hace 1 hora"
    },
    {
        id: 3,
        titulo: "Luna busca una familia",
        estado: "adopcion",
        comuna: "Ñuñoa",
        descripcion: "Perrita de 7 meses, esterilizada, muy dócil y juguetona. Ideal para departamento.",
        coords: [-33.4620, -70.6050],
        fecha: "Ayer"
    },
    {
        id: 4,
        titulo: "Perrita abandonada paradero",
        estado: "Urgente",
        comuna: "La Florida",
        descripcion: "Perrita recién abandonada con sus cachorros en caja de cartón cerca de estación Vicuña Mackenna.",
        coords: [-33.5190, -70.5980],
        fecha: "Hace 5 min"
    }
];

// =========================================================================
// 2. DATOS DE REFUGIOS Y VETERINARIAS
// =========================================================================
const lugaresApoyo = [
    // REFUGIOS
    {
        tipo: "refugio",
        nombre: "Refugio Huellitas con Amor",
        descripcion: "Refugio independiente con más de 80 perros y gatos en adopción. Aceptan voluntarios fines de semana.",
        direccion: "Av. Departamental 3450, San Miguel",
        horario: "Sáb y Dom 10:00 – 17:00",
        contacto: "+56 9 8123 4567",
        lat: -33.5012,
        lng: -70.6678
    },
    {
        tipo: "refugio",
        nombre: "Santuario Patitas Libres",
        descripcion: "Especializado en animales rescatados de maltrato. Proceso de adopción responsable con seguimiento.",
        direccion: "Los Aromos 890, La Pintana",
        horario: "Lun a Vie 09:00 – 18:00",
        contacto: "+56 9 7654 3210",
        lat: -33.5780,
        lng: -70.6350
    },
    {
        tipo: "refugio",
        nombre: "Hogar Transitorio AnimalChile",
        descripcion: "Red de hogares de tránsito para perros y gatos rescatados. Siempre necesitan familias temporales.",
        direccion: "Población Los Nogales, Pudahuel",
        horario: "Todos los días 10:00 – 19:00",
        contacto: "+56 9 6543 2109",
        lat: -33.4450,
        lng: -70.7580
    },
    {
        tipo: "refugio",
        nombre: "Refugio El Arcoíris Animal",
        descripcion: "Atienden gatos y perros de todas las edades. Tienen programa de esterilización gratuita mensual.",
        direccion: "Calle Elías Ramírez 2200, Maipú",
        horario: "Mar, Jue y Sáb 10:00 – 17:00",
        contacto: "+56 9 9871 6543",
        lat: -33.5150,
        lng: -70.7650
    },
    // VETERINARIAS
    {
        tipo: "veterinaria",
        nombre: "Clínica Vet San Bernardo",
        descripcion: "Atención de urgencias 24/7. Convenio con Patitas al Rescate: 20% de descuento en consultas para animales rescatados.",
        direccion: "Freire 1200, San Bernardo",
        horario: "24 horas, todos los días",
        contacto: "+56 2 2812 3456",
        lat: -33.5920,
        lng: -70.6990
    },
    {
        tipo: "veterinaria",
        nombre: "Veterinaria Popular Maipú",
        descripcion: "Atención a bajo costo. Vacunas desde $3.500, chip de identificación y esterilización subsidiada.",
        direccion: "Av. 5 de Abril 1980, Maipú",
        horario: "Lun a Sáb 09:00 – 20:00",
        contacto: "+56 2 2534 7890",
        lat: -33.5200,
        lng: -70.7580
    },
    {
        tipo: "veterinaria",
        nombre: "Centro Médico Veterinario Ñuñoa",
        descripcion: "Especialistas en medicina interna y cirugía. Programa de esterilización para animales en adopción.",
        direccion: "Av. Irarrázaval 4510, Ñuñoa",
        horario: "Lun a Vie 08:30 – 20:00 / Sáb 09:00 – 14:00",
        contacto: "+56 2 2274 5678",
        lat: -33.4590,
        lng: -70.5980
    },
    {
        tipo: "veterinaria",
        nombre: "Clínica Veterinaria La Florida",
        descripcion: "Urgencias y cirugía. Colaboran con rescatistas independientes con tarifas preferenciales.",
        direccion: "Av. Vicuña Mackenna 8900, La Florida",
        horario: "Lun a Dom 08:00 – 22:00",
        contacto: "+56 2 2283 1234",
        lat: -33.5150,
        lng: -70.5980
    },
    {
        tipo: "veterinaria",
        nombre: "Vet Providencia Centro",
        descripcion: "Atención integral. Microchip y vacunas obligatorias. Consulta inicial gratis para animales en adopción.",
        direccion: "Av. Providencia 2350, Providencia",
        horario: "Lun a Sáb 09:00 – 19:30",
        contacto: "+56 2 2236 9900",
        lat: -33.4270,
        lng: -70.6090
    }
];

// =========================================================================
// 3. VARIABLES GLOBALES
// =========================================================================
let marcadoresActuales = [];
let marcadoresLugares  = [];
let chatIniciado       = false;
let vistaActual        = 'reportes';

console.log("[Patitas al Rescate] Ecosistema cognitivo e interactivo cargado.");

// =========================================================================
// 4. INICIALIZACIÓN DEL MAPA
// =========================================================================
const mapa = L.map('mapa-interactivo').setView([-33.4560, -70.6300], 11.5);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
}).addTo(mapa);

// --- Iconos de reportes ---
function obtenerIconoPorEstado(estado) {
    let color = "#3d7a4f";
    if (estado === "Urgente")   color = "#dc2626";
    if (estado === "Atención")  color = "#c07a2e";
    return L.divIcon({
        className: 'custom-pin',
        html: `<div style="background:${color};width:15px;height:15px;border-radius:50%;border:2.5px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.25);"></div>`,
        iconSize: [15, 15],
        iconAnchor: [7, 7]
    });
}

// --- Iconos de refugios y veterinarias ---
function crearIconoLugar(tipo) {
    const esr = tipo === 'refugio';
    const bg   = esr ? '#7c3aed' : '#0369a1';
    const brd  = esr ? '#a78bfa' : '#7dd3fc';
    const icn  = esr ? '🏠' : '🏥';
    return L.divIcon({
        className: '',
        html: `<div style="background:${bg};width:36px;height:36px;border-radius:50% 50% 50% 4px;
                    display:flex;align-items:center;justify-content:center;font-size:18px;
                    box-shadow:0 3px 12px ${bg}88;border:2px solid ${brd};
                    transform:rotate(-45deg);">
                 <span style="transform:rotate(45deg);display:block;">${icn}</span>
               </div>`,
        iconSize: [36, 36],
        iconAnchor: [18, 36],
        popupAnchor: [0, -38]
    });
}

// --- Leyenda del mapa (tono claro) ---
const leyenda = L.control({ position: 'bottomleft' });
leyenda.onAdd = () => {
    const div = L.DomUtil.create('div');
    div.innerHTML = `
        <div style="background:rgba(255,255,255,0.95);border:1.5px solid #d9d0c0;border-radius:12px;
                    padding:10px 14px;font-size:12px;color:#5c5646;font-family:'Nunito','Segoe UI',sans-serif;
                    line-height:1.9;box-shadow:0 2px 10px rgba(61,50,30,0.12);">
            <div style="font-weight:800;color:#2d2a22;margin-bottom:5px;">Referencias</div>
            <div>🔴 Urgente</div>
            <div>🟡 En atención</div>
            <div>🟢 En adopción</div>
            <div><span style="color:#7c3aed;">🏠</span> Refugio</div>
            <div><span style="color:#0369a1;">🏥</span> Veterinaria</div>
        </div>`;
    return div;
};
leyenda.addTo(mapa);

// =========================================================================
// 5. RENDERIZADO DE REPORTES (feed lateral + pins del mapa)
// =========================================================================
function renderizarPlataforma(filtro = "todos") {
    marcadoresActuales.forEach(m => mapa.removeLayer(m));
    marcadoresActuales = [];

    const contenedorFeed  = document.getElementById("rescates-container");
    const contadorEl      = document.getElementById("contador-rescates");
    let htmlFeed = "";
    let contador = 0;

    reportesRealTime.forEach(reporte => {
        if (filtro !== "todos" && reporte.estado !== filtro) return;
        contador++;

        const marker = L.marker(reporte.coords, { icon: obtenerIconoPorEstado(reporte.estado) })
            .addTo(mapa)
            .bindPopup(`
                <b style="color:#2d2a22;font-size:14px;font-family:'Nunito','Segoe UI',sans-serif;">${reporte.titulo}</b><br>
                <span style="color:#8c8070;font-size:11px;">📍 ${reporte.comuna}</span><br>
                <p style="margin-top:6px;font-size:12px;color:#5c5646;line-height:1.5;">${reporte.descripcion}</p>
            `);
        marcadoresActuales.push(marker);

        let tagClass = "green-t", textoEstado = "🟢 En Adopción";
        if (reporte.estado === "Urgente")  { tagClass = "red-t";    textoEstado = "🔴 Urgente"; }
        if (reporte.estado === "Atención") { tagClass = "orange-t"; textoEstado = "🟡 Atención"; }

        htmlFeed += `
            <div class="item-feed" onclick="enfocarMarcador(${reporte.coords[0]}, ${reporte.coords[1]})">
                <div class="item-feed-header">
                    <h4>${reporte.titulo}</h4>
                    <span class="tag-feat ${tagClass}">${textoEstado}</span>
                </div>
                <p>${reporte.descripcion}</p>
                <div class="item-feed-meta">
                    <span>📍 ${reporte.comuna}</span>
                    <span>${reporte.fecha}</span>
                </div>
            </div>`;
    });

    if (contadorEl) contadorEl.innerText = contador;
    if (contenedorFeed) {
        contenedorFeed.innerHTML = contador === 0
            ? `<div class="feed-vacio"><p>🛰️ Sin reportes para este filtro.</p></div>`
            : htmlFeed;
    }
}

// =========================================================================
// 6. RENDERIZADO DE REFUGIOS Y VETERINARIAS
// =========================================================================
function mostrarLugares(tipo) {
    marcadoresLugares.forEach(m => mapa.removeLayer(m));
    marcadoresLugares = [];

    const filtrados = lugaresApoyo.filter(l => l.tipo === tipo);
    const esR  = tipo === 'refugio';
    const color = esR ? '#7c3aed' : '#0369a1';
    const label = esR ? 'Refugio'  : 'Veterinaria';
    const emoji = esR ? '🏠'       : '🏥';

    filtrados.forEach((lugar, i) => {
        const marker = L.marker([lugar.lat, lugar.lng], { icon: crearIconoLugar(tipo) })
            .addTo(mapa)
            .bindPopup(`
                <div style="font-family:'Nunito','Segoe UI',sans-serif;min-width:220px;">
                    <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
                        <span style="font-size:20px;">${emoji}</span>
                        <div>
                            <strong style="font-size:14px;color:#2d2a22;">${lugar.nombre}</strong><br>
                            <span style="font-size:11px;background:${color}18;color:${color};
                                padding:2px 8px;border-radius:100px;font-weight:700;">${label}</span>
                        </div>
                    </div>
                    <p style="font-size:12px;color:#5c5646;line-height:1.5;margin-bottom:8px;">${lugar.descripcion}</p>
                    <div style="font-size:11px;color:#8c8070;display:flex;flex-direction:column;gap:4px;">
                        <span>📍 ${lugar.direccion}</span>
                        <span>🕐 ${lugar.horario}</span>
                        <span>📞 <a href="tel:${lugar.contacto}" style="color:${color};text-decoration:none;font-weight:700;">${lugar.contacto}</a></span>
                    </div>
                </div>`
            , { maxWidth: 280 });
        marcadoresLugares.push(marker);
    });

    const tituloFeed = document.getElementById("feed-titulo");
    const contenedor = document.getElementById("rescates-container");

    if (tituloFeed) tituloFeed.textContent = `${emoji} ${label}es (${filtrados.length})`;

    contenedor.innerHTML = filtrados.map((l, i) => `
        <div class="item-feed item-feed-lugar" onclick="centrarLugar(${i},'${tipo}')"
             style="border-left:3px solid ${color};">
            <div class="item-feed-header">
                <h4>${emoji} ${l.nombre}</h4>
                <span class="tag-feat" style="background:${color}18;color:${color};border:1.5px solid ${color}33;font-size:11px;font-weight:700;padding:4px 10px;border-radius:100px;">${label}</span>
            </div>
            <p>${l.descripcion}</p>
            <div class="item-feed-meta"><span>📍 ${l.direccion}</span></div>
            <div class="item-feed-meta" style="margin-top:3px;">
                <span>🕐 ${l.horario}</span>
                <span>📞 ${l.contacto}</span>
            </div>
        </div>`).join('');
}

function centrarLugar(index, tipo) {
    const filtrados = lugaresApoyo.filter(l => l.tipo === tipo);
    const lugar = filtrados[index];
    if (!lugar) return;
    mapa.setView([lugar.lat, lugar.lng], 15, { animate: true, duration: 0.8 });
    marcadoresLugares.forEach(m => {
        const ll = m.getLatLng();
        if (Math.abs(ll.lat - lugar.lat) < 0.0001 && Math.abs(ll.lng - lugar.lng) < 0.0001) {
            m.openPopup();
        }
    });
}

// =========================================================================
// 7. FILTROS DEL MAPA
// =========================================================================
function setFiltroActivo(id) {
    document.querySelectorAll('.btn-filtro').forEach(b => b.classList.remove('active'));
    const el = document.getElementById(id);
    if (el) el.classList.add('active');
}

function filtrarMapa(tipo) {
    marcadoresLugares.forEach(m => mapa.removeLayer(m));
    marcadoresLugares = [];

    const tituloFeed = document.getElementById("feed-titulo");
    if (tituloFeed) tituloFeed.textContent = `Reportes Activos (${reportesRealTime.length})`;

    vistaActual = 'reportes';

    if (tipo === 'todos')     setFiltroActivo('btn-filtro-todos');
    if (tipo === 'Urgente')   setFiltroActivo('btn-filtro-urgente');
    if (tipo === 'Atención')  setFiltroActivo('btn-filtro-atencion');
    if (tipo === 'adopcion')  setFiltroActivo('btn-filtro-adopcion');

    renderizarPlataforma(tipo);
    window.location.hash = "mapa-seccion";
}

function filtrarLugares(tipo) {
    marcadoresActuales.forEach(m => mapa.removeLayer(m));
    vistaActual = tipo;
    setFiltroActivo(tipo === 'refugio' ? 'btn-filtro-refugio' : 'btn-filtro-vet');
    mostrarLugares(tipo);
    window.location.hash = "mapa-seccion";
}

function mostrarTodosLosReportes() {
    filtrarMapa('todos');
}

function enfocarMarcador(lat, lng) {
    mapa.setView([lat, lng], 14, { animate: true, duration: 1 });
}

renderizarPlataforma();

// =========================================================================
// 8. MODALES
// =========================================================================
function abrirModalLogin()   { document.getElementById("modal-login").classList.add("open"); cambiarVistaModal('login'); }
function abrirModalReporte() { document.getElementById("modal-reporte").classList.add("open"); }
function cerrarModales()     { document.querySelectorAll(".modal-overlay").forEach(m => m.classList.remove("open")); }

function cambiarVistaModal(seccion) {
    document.getElementById("login-section").style.display    = seccion === 'login'    ? "block" : "none";
    document.getElementById("registro-section").style.display = seccion === 'registro' ? "block" : "none";
}

function manejarLogin(event) {
    event.preventDefault();
    mostrarToast("🔐 ¡Sesión iniciada correctamente!");
    cerrarModales();
    document.querySelector(".btn-login").innerText = "👋 Mi Perfil";
}

function manejarRegistro(event) {
    event.preventDefault();
    mostrarToast("🎉 ¡Bienvenido a la comunidad de Patitas al Rescate!");
    cerrarModales();
}

function crearNuevoReporte(event) {
    event.preventDefault();
    const titulo = document.getElementById("rep-titulo").value;
    const estado = document.getElementById("rep-estado").value;
    const comuna = document.getElementById("rep-comuna").value;
    const desc   = document.getElementById("rep-desc").value;

    const latBase = -33.4560 + (Math.random() - 0.5) * 0.1;
    const lngBase = -70.6300 + (Math.random() - 0.5) * 0.1;

    reportesRealTime.unshift({
        id: reportesRealTime.length + 1,
        titulo, estado, comuna,
        descripcion: desc,
        coords: [latBase, lngBase],
        fecha: "Ahora mismo"
    });

    renderizarPlataforma();
    cerrarModales();
    mostrarToast("📍 ¡Reporte publicado en el mapa!");
    window.location.hash = "mapa-seccion";
    enfocarMarcador(latBase, lngBase);
}

function irAInicio() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function abrirGuiaTenencia() {
    toggleChat();
    const input = document.getElementById("chatbot-input");
    if (input) { input.value = "Háblame de la ley cholito"; enviarMensajeUsuario(); }
}

// =========================================================================
// 9. TOAST DE NOTIFICACIONES
// =========================================================================
function mostrarToast(mensaje) {
    const existing = document.getElementById('toast-patitas');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.id = 'toast-patitas';
    toast.innerHTML = mensaje;
    toast.style.cssText = `
        position:fixed; bottom:100px; right:28px; z-index:9999;
        background:#ffffff; border:1.5px solid #3d7a4f; border-left:4px solid #3d7a4f;
        color:#2d2a22; padding:14px 20px; border-radius:14px;
        font-size:14px; font-weight:600; font-family:'Nunito','Segoe UI',sans-serif;
        box-shadow:0 8px 24px rgba(61,50,30,0.15);
        transform:translateY(20px); opacity:0;
        transition:all 0.3s cubic-bezier(0.16,1,0.3,1);
        max-width:300px; line-height:1.4;
    `;
    document.body.appendChild(toast);
    requestAnimationFrame(() => {
        toast.style.transform = 'translateY(0)';
        toast.style.opacity   = '1';
    });
    setTimeout(() => {
        toast.style.transform = 'translateY(20px)';
        toast.style.opacity   = '0';
        setTimeout(() => toast.remove(), 350);
    }, 3500);
}

// =========================================================================
// 10. CHATBOT IA
// =========================================================================
document.addEventListener("DOMContentLoaded", () => {
    const c = document.getElementById("chatbot-messages");
    if (c) { mostrarSaludoConBotones(); chatIniciado = true; }
});

function toggleChat() {
    const widget = document.getElementById("chatbot-widget");
    widget.classList.toggle("open");
    if (widget.classList.contains("open") && !chatIniciado) {
        mostrarSaludoConBotones();
        chatIniciado = true;
    }
}

function mostrarSaludoConBotones() {
    const contenedor = document.getElementById("chatbot-messages");
    if (!contenedor) return;
    contenedor.innerHTML = "";

    const saludo = document.createElement("div");
    saludo.className = "msg-bot";
    saludo.innerHTML = "¡Hola! 🐾 Soy tu <strong>Asistente Patitas 24/7</strong>.<br><br>Selecciona una opción o escribe tu consulta:";
    contenedor.appendChild(saludo);

    const menu = document.createElement("div");
    menu.style.cssText = "display:flex;flex-direction:column;gap:6px;margin-top:8px;width:100%;max-width:250px;";

    [
        { texto: "🍖 Guía de Alimentación", clave: "alimentacion" },
        { texto: "🩺 Cuidados y Vacunas",   clave: "vacunas" },
        { texto: "📜 Ley Cholito (Chile)",  clave: "ley" },
        { texto: "🏠 Encontrar un Refugio", clave: "refugio" },
        { texto: "🏥 Veterinarias cercanas",clave: "veterinaria" }
    ].forEach(opc => {
        const btn = document.createElement("button");
        btn.innerText = opc.texto;
        btn.style.cssText = "background:#f7f4ef;border:1.5px solid #d9d0c0;color:#3d7a4f;padding:8px 12px;border-radius:10px;text-align:left;font-size:12px;cursor:pointer;font-weight:700;font-family:'Nunito','Segoe UI',sans-serif;transition:all 0.2s;";
        btn.onmouseenter = () => { btn.style.background = "#3d7a4f"; btn.style.color = "#fff"; btn.style.borderColor = "#3d7a4f"; };
        btn.onmouseleave = () => { btn.style.background = "#f7f4ef"; btn.style.color = "#3d7a4f"; btn.style.borderColor = "#d9d0c0"; };
        btn.onclick = () => seleccionarOpcionGuiada(opc.clave);
        menu.appendChild(btn);
    });

    contenedor.appendChild(menu);
    contenedor.scrollTop = contenedor.scrollHeight;
}

function seleccionarOpcionGuiada(clave) {
    if (clave === 'refugio' || clave === 'veterinaria') {
        renderizarMensaje(`Buscando ${clave === 'refugio' ? 'refugios 🏠' : 'veterinarias 🏥'} en el mapa...`, 'user');
        setTimeout(() => {
            filtrarLugares(clave);
            document.querySelector('.chatbot-widget').classList.remove('open');
            renderizarMensaje(`¡Listo! Activé el filtro de <strong>${clave === 'refugio' ? 'Refugios' : 'Veterinarias'}</strong> en el mapa. Haz scroll hacia abajo para verlos 📍`, 'bot');
        }, 400);
        return;
    }

    const textos = { alimentacion: "alimentacion", vacunas: "vacunas", ley: "ley cholito" };
    renderizarMensaje("Consultando: " + clave.toUpperCase(), 'user');
    setTimeout(() => {
        renderizarMensaje(analizarMensaje(textos[clave] || clave), 'bot');
        const contenedor = document.getElementById("chatbot-messages");
        const volver = document.createElement("div");
        volver.innerHTML = `<span style="color:#3d7a4f;font-size:11px;cursor:pointer;text-decoration:underline;display:block;margin-top:5px;font-weight:700;">← Ver otras opciones</span>`;
        volver.onclick = () => mostrarSaludoConBotones();
        contenedor.appendChild(volver);
        contenedor.scrollTop = contenedor.scrollHeight;
    }, 400);
}

function evaluarEnter(event) {
    if (event.key === "Enter") enviarMensajeUsuario();
}

function enviarMensajeUsuario() {
    const input  = document.getElementById("chatbot-input");
    const texto  = input.value.trim();
    if (!texto) return;
    renderizarMensaje(texto, 'user');
    input.value = "";
    setTimeout(() => renderizarMensaje(analizarMensaje(texto), 'bot'), 500);
}

function renderizarMensaje(texto, remitente) {
    const contenedor = document.getElementById("chatbot-messages");
    if (!contenedor) return;
    const globo = document.createElement("div");
    globo.className = remitente === 'user' ? 'msg-user' : 'msg-bot';
    globo.innerHTML = texto;
    contenedor.appendChild(globo);
    contenedor.scrollTop = contenedor.scrollHeight;
}

function analizarMensaje(msg) {
    msg = msg.toLowerCase();
    if (msg.includes("hola") || msg.includes("buenos") || msg.includes("buenas"))
        return "¡Hola! 🐾 ¿Cómo te puedo asistir hoy?";
    if (msg.includes("alimentacion") || msg.includes("comida") || msg.includes("comer") || msg.includes("alimento"))
        return "🍖 <strong>Guía de Alimentación Responsable:</strong><br><br>• <strong>Cachorros:</strong> Pellet de crecimiento alto en proteínas, 3 a 4 veces al día.<br>• <strong>Adultos:</strong> Dos porciones reguladas según su peso.<br>• <strong>Tóxicos letales:</strong> Chocolate, uvas, cebolla, ajo y huesos cocidos.";
    if (msg.includes("cuidado") || msg.includes("salud") || msg.includes("vacuna") || msg.includes("veterinario"))
        return "🩺 <strong>Cuidados y Salud Preventiva:</strong><br><br>• <strong>Perros:</strong> Vacuna Óctuple/Séxtuple y Antirrábica anual.<br>• <strong>Gatos:</strong> Vacuna Triple Felina y Antirrábica.<br>• <strong>Parásitos:</strong> Antipulgas mensual, desparasitación interna cada 3 meses.";
    if (msg.includes("tenencia") || msg.includes("ley") || msg.includes("cholito") || msg.includes("legal"))
        return "📜 <strong>Ley de Tenencia Responsable (Ley Cholito):</strong><br><br>• <strong>Microchip:</strong> Obligatorio antes de los 6 meses e inscripción en Registro Nacional.<br>• <strong>Obligaciones:</strong> Alimentación, albergue y buen trato. El dueño responde por daños civiles.<br>• <strong>Delito:</strong> El abandono y maltrato se castigan con multas y cárcel.";
    if (msg.includes("refugio") || msg.includes("shelter"))
        return "🏠 Activando filtro de <strong>Refugios</strong> en el mapa. ¡Cierra el chat y haz scroll!";
    if (msg.includes("veterinaria") || msg.includes("clinica") || msg.includes("clínica"))
        return "🏥 Activando filtro de <strong>Veterinarias</strong> en el mapa. ¡Cierra el chat y haz scroll!";
    if (msg.includes("gracias") || msg.includes("adios") || msg.includes("chao"))
        return "¡Un placer ayudarte! Proteger a quienes no tienen voz es tarea de todos. 🐾❤️";
    return "🤖 No logré entender del todo. Prueba con: <strong>'alimentación'</strong>, <strong>'vacunas'</strong>, <strong>'ley cholito'</strong>, <strong>'refugio'</strong> o <strong>'veterinaria'</strong>.";
}