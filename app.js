// STORAGE KEY
const STORAGE_KEY = 'mi_carrera_academica_v1';

// DATOS INICIALES
const materiasIniciales = [
    { semestre: 1, codigo: "240201500", nombre: "COMPETENCIAS COMUNICATIVAS I", creditos: 2, estado: "Homologada", nota: 4.5 },
    { semestre: 1, codigo: "", nombre: "CONSTITUCIÓN POLÍTICA Y DEMOCRACIA", creditos: 2, estado: "Cursado", nota: 3.6 },
    { semestre: 1, codigo: "210301016", nombre: "CONTABILIDAD GENERAL", creditos: 2, estado: "Homologada", nota: 4.5 },
    { semestre: 1, codigo: "210301016", nombre: "DERECHO COMERCIAL GENERAL", creditos: 2, estado: "Homologada", nota: 4.5 },
    { semestre: 1, codigo: "999999999", nombre: "ELECTIVA LIBRE", creditos: 2, estado: "Homologada", nota: 4.5 },
    { semestre: 1, codigo: "210301004", nombre: "FUNDAMENTOS DE ADMINISTRACIÓN", creditos: 2, estado: "Homologada", nota: 4.5 },
    { semestre: 1, codigo: "210301003", nombre: "FUNDAMENTOS DE ECONOMÍA", creditos: 2, estado: "Homologada", nota: 4.5 },
    { semestre: 1, codigo: "", nombre: "GRANCOLOMBIANIDAD", creditos: 2, estado: "Cursado", nota: 4.0 },
    { semestre: 1, codigo: "210301002", nombre: "RAZONAMIENTO CUANTITATIVO", creditos: 2, estado: "Homologada", nota: 4.5 },
    { semestre: 2, codigo: "", nombre: "CÁLCULO I", creditos: 2, estado: "Cursado", nota: 3.8 },
    { semestre: 2, codigo: "240201500", nombre: "COMPETENCIAS COMUNICATIVAS II", creditos: 2, estado: "Homologada", nota: 4.5 },
    { semestre: 2, codigo: "210301003", nombre: "CONTABILIDAD FINANCIERA I", creditos: 3, estado: "Homologada", nota: 4.5 },
    { semestre: 2, codigo: "", nombre: "HUMANISMO CRISTIANO", creditos: 2, estado: "Cursado", nota: 4.4 },
    { semestre: 2, codigo: "210301002", nombre: "SOCIEDADES Y MODELOS DE NEGOCIO", creditos: 2, estado: "Homologada", nota: 4.5 },
    { semestre: 2, codigo: "210301003", nombre: "TEORÍA CONTABLE", creditos: 2, estado: "Homologada", nota: 4.5 },
    { semestre: 2, codigo: "", nombre: "MICROECONOMÍA", creditos: 2, estado: "Cursado", nota: 4.5 },
    { semestre: 2, codigo: "", nombre: "ANÁLISIS ORGANIZACIONAL", creditos: 2, estado: "Cursado", nota: 4.5 },
    { semestre: 3, codigo: "", nombre: "ANTROPOLOGÍA", creditos: 2, estado: "Cursado", nota: 4.2 },
    { semestre: 3, codigo: "", nombre: "CÁLCULO II", creditos: 2, estado: "Cursado", nota: 3.7 },
    { semestre: 3, codigo: "", nombre: "CONTABILIDAD FINANCIERA II", creditos: 3, estado: "Cursado", nota: 4.1 },
    { semestre: 3, codigo: "240201501", nombre: "ELECTIVA EN ARTE, LÚDICA Y CULTURA", creditos: 2, estado: "Homologada", nota: 4.5 },
    { semestre: 3, codigo: "999999999", nombre: "ELECTIVA LIBRE", creditos: 2, estado: "Homologada", nota: 4.5 },
    { semestre: 3, codigo: "", nombre: "MACROECONOMÍA", creditos: 2, estado: "Cursado", nota: 3.5 },
    { semestre: 3, codigo: "210301021", nombre: "MATEMÁTICA FINANCIERA", creditos: 2, estado: "Homologada", nota: 4.5 },
    { semestre: 3, codigo: "210601007", nombre: "RELACIONES LABORALES", creditos: 2, estado: "Homologada", nota: 4.5 },
    { semestre: 4, codigo: "", nombre: "ALGEBRA Y PROGRAMACIÓN LINEAL", creditos: 2, estado: "Cursado", nota: 4.8 },
    { semestre: 4, codigo: "", nombre: "AXIOLOGÍA", creditos: 2, estado: "Cursado", nota: 4.7 },
    { semestre: 4, codigo: "210301056", nombre: "ELECTIVA EN ARTE, LÚDICA Y CULTURA", creditos: 1, estado: "Homologada", nota: 4.5 },
    { semestre: 4, codigo: "999999999", nombre: "ELECTIVA LIBRE", creditos: 2, estado: "Homologada", nota: 4.5 },
    { semestre: 4, codigo: "", nombre: "FUNDAMENTOS TRIBUTARIOS", creditos: 2, estado: "Cursado", nota: 4.9 },
    { semestre: 4, codigo: "", nombre: "HACIENDA Y FINANZAS PÚBLICAS", creditos: 2, estado: "Cursado", nota: 4.0 },
    { semestre: 4, codigo: "210301016", nombre: "MODELOS DE CONTROL", creditos: 2, estado: "Homologada", nota: 4.5 },
    { semestre: 4, codigo: "", nombre: "CONTABILIDAD DE GRUPOS EMPRESARIALES", creditos: 3, estado: "Cursado", nota: 4.7 },
    { semestre: 4, codigo: "", nombre: "ECONOMÍA AMBIENTAL", creditos: 2, estado: "Cursado", nota: 3.2 },
    { semestre: 5, codigo: "210301016", nombre: "ASEGURAMIENTO Y AUDITORIA", creditos: 2, estado: "Homologada", nota: 4.5 },
    { semestre: 5, codigo: "210601012", nombre: "ELECTIVA EN ARTE, LÚDICA Y CULTURA", creditos: 2, estado: "Homologada", nota: 4.5 },
    { semestre: 5, codigo: "", nombre: "ÉTICA GENERAL", creditos: 2, estado: "Cursado", nota: 4.6 },
    { semestre: 5, codigo: "", nombre: "SISTEMAS DE INFORMACIÓN FINANCIERA Y CONTABLE", creditos: 2, estado: "Pendiente", nota: 0 },
    { semestre: 5, codigo: "", nombre: "TRIBUTACION DIRECTA", creditos: 2, estado: "Cursado", nota: 4.9 },
    { semestre: 5, codigo: "", nombre: "FINANZAS CORPORATIVAS", creditos: 2, estado: "Cursado", nota: 4.6 },
    { semestre: 5, codigo: "", nombre: "PLANEACIÓN PÚBLICA Y SUSTENTABILIDAD", creditos: 2, estado: "Cursando", nota: 0 },
    { semestre: 5, codigo: "", nombre: "ANALÍTICA DE DATOS I", creditos: 2, estado: "Cursado", nota: 4.8 },
    { semestre: 6, codigo: "210301016", nombre: "INTELIGENCIA DE NEGOCIOS (BUSINESS INTELLIGENCE)", creditos: 2, estado: "Homologada", nota: 4.5 },
    { semestre: 6, codigo: "210301016", nombre: "CONTABILIDAD DE GESTIÓN", creditos: 2, estado: "Homologada", nota: 4.5 },
    { semestre: 6, codigo: "", nombre: "FAMILIA Y BIOÉTICA", creditos: 2, estado: "Cursado", nota: 4.5 },
    { semestre: 6, codigo: "999999999", nombre: "ELECTIVA LIBRE", creditos: 2, estado: "Homologada", nota: 4.5 },
    { semestre: 6, codigo: "210301056", nombre: "PROBLEMAS Y METODOLOGÍAS DE INVESTIGACIÓN", creditos: 2, estado: "Homologada", nota: 4.5 },
    { semestre: 6, codigo: "", nombre: "TRIBUTACION INDIRECTA", creditos: 2, estado: "Pendiente", nota: 0 },
    { semestre: 6, codigo: "", nombre: "SISTEMA COMPLIANCE", creditos: 2, estado: "Cursando", nota: 0 },
    { semestre: 6, codigo: "", nombre: "ANALÍTICA DE DATOS II", creditos: 2, estado: "Cursado", nota: 4.7 },
    { semestre: 7, codigo: "", nombre: "CONTABILIDAD GERENCIAL", creditos: 2, estado: "Cursando", nota: 0 },
    { semestre: 7, codigo: "", nombre: "CULTURA SOLIDARIA", creditos: 2, estado: "Cursando", nota: 0 },
    { semestre: 7, codigo: "240201501", nombre: "ELECTIVA LIBRE", creditos: 2, estado: "Homologada", nota: 4.5 },
    { semestre: 7, codigo: "", nombre: "PROCEDIMIENTO Y PLANEACIÓN TRIBUTARIA", creditos: 2, estado: "Pendiente", nota: 0 },
    { semestre: 7, codigo: "", nombre: "TÉCNICAS E INTRUMENTOS DE INVESTIGACIÓN", creditos: 2, estado: "Cursado", nota: 4.3 },
    { semestre: 7, codigo: "", nombre: "NÚCLEOS OPTATIVOS COMUNES (INFORMACIÓN PARA LA SUSTENTABILIDAD)", creditos: 2, estado: "Cursando", nota: 0 },
    { semestre: 7, codigo: "", nombre: "NÚCLEOS OPTATIVOS (LIDERAZGO SOSTENIBLE)", creditos: 2, estado: "Cursando", nota: 0 },
    { semestre: 7, codigo: "", nombre: "PRESUPUESTO y DIRECCIONAMIENTO ESTRATÉGICO", creditos: 2, estado: "Cursado", nota: 4.8 },
    { semestre: 7, codigo: "", nombre: "AUDITORÍA FORENSE", creditos: 2, estado: "Cursando", nota: 0 },
    { semestre: 8, codigo: "", nombre: "CONSULTORIO: INNOVACIÓN PARA LA CONTABILIDAD", creditos: 2, estado: "Pendiente", nota: 0 },
    { semestre: 8, codigo: "", nombre: "CONTEXTO NACIONAL Y GLOBAL", creditos: 1, estado: "Cursado", nota: 4.5 },
    { semestre: 8, codigo: "240201502", nombre: "ELECTIVA LIBRE", creditos: 2, estado: "Homologada", nota: 4.5 },
    { semestre: 8, codigo: "", nombre: "ÉTICA PROFESIONAL", creditos: 1, estado: "Pendiente", nota: 0 },
    { semestre: 8, codigo: "", nombre: "FORMULACIÓN Y EVALUACIÓN DE PROYECTOS", creditos: 2, estado: "Pendiente", nota: 0 },
    { semestre: 8, codigo: "", nombre: "GERENCIA FINANCIERA INTERNACIONAL", creditos: 2, estado: "Pendiente", nota: 0 },
    { semestre: 8, codigo: "", nombre: "NÚCLEOS OPTATIVOS COMUNES ACCOUNTABILITY - Revisoría Fiscal", creditos: 2, estado: "Pendiente", nota: 0 },
    { semestre: 8, codigo: "", nombre: "NÚCLEOS OPTATIVOS COMUNES MODELOS PROSPECTIVOS", creditos: 2, estado: "Pendiente", nota: 0 },
    { semestre: 8, codigo: "", nombre: "OPTIMIZACIÓN Y VISUALIZACIÓN DE DATOS", creditos: 2, estado: "Cursando", nota: 0 }
];

let materias = [];
let filtroActual = 'todos';
let ordenActual = 'semestre';
let tipoGrafico = 'doughnut';
let charts = {};
let materiaEditando = null;

// INICIALIZACIÓN
document.addEventListener('DOMContentLoaded', function() {
    cargarDatos();
    inicializarUI();
    setTimeout(() => mostrarToast('¡Sistema cargado!', 'Datos sincronizados', 'success'), 500);
});

// GESTIÓN DE DATOS CON LOCALSTORAGE
function cargarDatos() {
    const datosGuardados = localStorage.getItem(STORAGE_KEY);
    if (datosGuardados) {
        try {
            materias = JSON.parse(datosGuardados);
        } catch (e) {
            materias = [...materiasIniciales];
        }
    } else {
        materias = [...materiasIniciales];
        guardarEnStorage();
    }
}

function guardarEnStorage() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(materias));
        return true;
    } catch (e) {
        mostrarToast('Error', 'No se pudo guardar', 'error');
        return false;
    }
}

function sincronizarDatos() {
    if (guardarEnStorage()) {
        inicializarUI();
        mostrarToast('Sincronizado', 'Datos actualizados', 'success');
    }
}

// CÁLCULOS Y KPIs
function calcularKPIs() {
    let aprobados = 0, cursando = 0, pendientes = 0;
    let sumaNotas = 0, conteoNotas = 0;
    
    materias.forEach(m => {
        const e = m.estado.toLowerCase();
        if (e.includes('cursado') || e.includes('homologada')) {
            aprobados += m.creditos;
            if (m.nota > 0) {
                sumaNotas += m.nota;
                conteoNotas++;
            }
        } else if (e.includes('cursando')) {
            cursando += m.creditos;
        } else if (e.includes('pendiente')) {
            pendientes += m.creditos;
        }
    });
    
    const promedio = conteoNotas > 0 ? (sumaNotas / conteoNotas).toFixed(2) : '0.00';
    const total = aprobados + cursando + pendientes;
    const porcentaje = total > 0 ? Math.round((aprobados / total) * 100) : 0;
    
    return { aprobados, cursando, pendientes, promedio, porcentaje, total, conteoNotas };
}

// UI INITIALIZATION
function inicializarUI() {
    renderizarFiltros();
    renderizarKPIs();
    actualizarHeroStats();
    actualizarProgressCircle();
    renderizarMaterias();
    inicializarGraficos();
}

function actualizarHeroStats() {
    const kpis = calcularKPIs();
    animarContador('hero-materias', materias.length);
    animarContador('hero-creditos', kpis.total);
    document.getElementById('hero-promedio').textContent = kpis.promedio;
    document.getElementById('hero-progreso').textContent = kpis.porcentaje + '%';
}

function animarContador(id, valor) {
    const el = document.getElementById(id);
    if (!el) return;
    let cont = 0;
    const inc = valor / 30;
    const int = setInterval(() => {
        cont += inc;
        if (cont >= valor) {
            el.textContent = valor;
            clearInterval(int);
        } else {
            el.textContent = Math.round(cont);
        }
    }, 20);
}

// FILTROS
function renderizarFiltros() {
    const container = document.getElementById('filters-grid');
    const filtros = [
        { id: 'todos', icon: '👁️', label: 'Todos', gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: '#667eea' },
        { id: 'cursando', icon: '📖', label: 'Cursando', gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', color: '#f5576c' },
        { id: 'pendiente', icon: '⏳', label: 'Pendientes', gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)', color: '#fa709a' },
        { id: 'cursado', icon: '✅', label: 'Cursados', gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', color: '#4facfe' },
        { id: 'homologada', icon: '🎓', label: 'Homologadas', gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', color: '#43e97b' }
    ];
    
    container.innerHTML = filtros.map(f => {
        const count = materias.filter(m => f.id === 'todos' || m.estado.toLowerCase().includes(f.id)).length;
        return `
            <div class="filter-card ${f.id === filtroActual ? 'active' : ''}" 
                 style="--filter-gradient: ${f.gradient}; --filter-color: ${f.color}; position: relative;"
                 onclick="aplicarFiltro('${f.id}')">
                <span class="filter-icon">${f.icon}</span>
                <div class="filter-label">${f.label}</div>
                <div class="filter-count">${count}</div>
            </div>
        `;
    }).join('');
}

function aplicarFiltro(filtro) {
    filtroActual = filtro;
    renderizarFiltros();
    renderizarMaterias();
    mostrarToast('Filtro aplicado', `Mostrando: ${filtro}`, 'info');
}

// KPIs
function renderizarKPIs() {
    const kpis = calcularKPIs();
    const container = document.getElementById('kpi-grid');
    
    const cards = [
        { icon: '✅', label: 'Aprobados', value: kpis.aprobados, gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', color: '#4facfe' },
        { icon: '📖', label: 'Cursando', value: kpis.cursando, gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)', color: '#fa709a' },
        { icon: '⏳', label: 'Pendientes', value: kpis.pendientes, gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', color: '#f5576c' },
        { icon: '📊', label: 'Promedio', value: kpis.promedio, gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: '#667eea' },
        { icon: '🎯', label: 'Progreso', value: kpis.porcentaje + '%', gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', color: '#43e97b' }
    ];
    
    container.innerHTML = cards.map(card => `
        <div class="kpi-card" style="--kpi-gradient: ${card.gradient}; --kpi-color: ${card.color};">
            <div class="kpi-icon">${card.icon}</div>
            <div class="kpi-value">${card.value}</div>
            <div class="kpi-label">${card.label}</div>
        </div>
    `).join('');
}

// PROGRESS CIRCLE
function actualizarProgressCircle() {
    const kpis = calcularKPIs();
    const circle = document.getElementById('progress-circle-fill');
    const radius = 140;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (kpis.porcentaje / 100) * circumference;
    
    circle.style.strokeDasharray = circumference;
    circle.style.strokeDashoffset = circumference;
    
    setTimeout(() => {
        circle.style.strokeDashoffset = offset;
    }, 500);
    
    document.getElementById('progress-percentage').textContent = kpis.porcentaje + '%';
    document.getElementById('prog-aprobados').textContent = kpis.aprobados;
    document.getElementById('prog-cursando').textContent = kpis.cursando;
    document.getElementById('prog-pendientes').textContent = kpis.pendientes;
}

// GRÁFICOS
function inicializarGraficos() {
    crearGraficoDistribucion();
    crearGraficoTendencia();
}

function crearGraficoDistribucion() {
    const ctx = document.getElementById('chart-distribucion');
    const kpis = calcularKPIs();
    
    if (charts.distribucion) charts.distribucion.destroy();
    
    charts.distribucion = new Chart(ctx, {
        type: tipoGrafico,
        data: {
            labels: ['Aprobados', 'Cursando', 'Pendientes'],
            datasets: [{
                data: [kpis.aprobados, kpis.cursando, kpis.pendientes],
                backgroundColor: ['rgba(79, 172, 254, 0.8)', 'rgba(247, 112, 154, 0.8)', 'rgba(239, 68, 68, 0.8)'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { color: '#f3f4f6', padding: 15, font: { size: 11, weight: 600 } }
                }
            }
        }
    });
}

function cambiarGrafico() {
    tipoGrafico = tipoGrafico === 'doughnut' ? 'bar' : 'doughnut';
    crearGraficoDistribucion();
    mostrarToast('Vista actualizada', `Gráfico: ${tipoGrafico}`, 'info');
}

function crearGraficoTendencia() {
    const ctx = document.getElementById('chart-tendencia');
    const datosSemestre = calcularPromediosPorSemestre();
    
    if (charts.tendencia) charts.tendencia.destroy();
    
    charts.tendencia = new Chart(ctx, {
        type: 'line',
        data: {
            labels: datosSemestre.labels,
            datasets: [{
                label: 'Promedio',
                data: datosSemestre.data,
                borderColor: '#667eea',
                backgroundColor: 'rgba(102, 126, 234, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointRadius: 5,
                pointBackgroundColor: '#667eea',
                pointBorderColor: '#fff',
                pointBorderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 5,
                    ticks: { color: '#f3f4f6', font: { size: 11 } },
                    grid: { color: 'rgba(255,255,255,0.05)' }
                },
                x: {
                    ticks: { color: '#f3f4f6', font: { size: 11 } },
                    grid: { display: false }
                }
            }
        }
    });
}

function calcularPromediosPorSemestre() {
    const map = new Map();
    
    materias.forEach(m => {
        if (m.nota > 0 && (m.estado.toLowerCase().includes('cursado') || m.estado.toLowerCase().includes('homologada'))) {
            if (!map.has(m.semestre)) {
                map.set(m.semestre, { suma: 0, count: 0 });
            }
            const data = map.get(m.semestre);
            data.suma += m.nota;
            data.count++;
        }
    });
    
    const sems = Array.from(map.keys()).sort((a, b) => a - b);
    const proms = sems.map(s => {
        const data = map.get(s);
        return parseFloat((data.suma / data.count).toFixed(2));
    });
    
    return {
        labels: sems.map(s => `Sem ${s}`),
        data: proms
    };
}

// RENDERIZAR MATERIAS
function renderizarMaterias() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    
    let materiasFiltradas = materias.filter(m => {
        const coincideEstado = filtroActual === 'todos' || m.estado.toLowerCase().includes(filtroActual);
        const coincideBusqueda = !searchTerm || 
            m.nombre.toLowerCase().includes(searchTerm) ||
            m.codigo.toLowerCase().includes(searchTerm);
        return coincideEstado && coincideBusqueda;
    });
    
    if (ordenActual === 'semestre') {
        materiasFiltradas.sort((a, b) => a.semestre - b.semestre);
    } else if (ordenActual === 'nota') {
        materiasFiltradas.sort((a, b) => b.nota - a.nota);
    }
    
    renderizarTabla(materiasFiltradas);
    renderizarCards(materiasFiltradas);
    
    document.getElementById('materias-count').textContent = 
        `${materiasFiltradas.length} ${materiasFiltradas.length === 1 ? 'materia' : 'materias'}`;
}

function renderizarTabla(materiasFiltradas) {
    const tbody = document.getElementById('materias-tbody');
    
    tbody.innerHTML = materiasFiltradas.map((m, i) => {
        const estadoClass = 'badge-' + m.estado.toLowerCase();
        const notaDisplay = m.nota > 0 ? m.nota.toFixed(1) : '-';
        let notaClass = '';
        if (m.nota >= 4.5) notaClass = 'nota-excelente';
        else if (m.nota >= 4.0) notaClass = 'nota-buena';
        else if (m.nota >= 3.5) notaClass = 'nota-regular';
        else if (m.nota > 0) notaClass = 'nota-baja';
        
        const indiceReal = materias.findIndex(mat => 
            mat.nombre === m.nombre && mat.semestre === m.semestre
        );
        
        return `
            <tr onclick="abrirModalEdicion(${indiceReal})">
                <td><strong>${m.semestre}</strong></td>
                <td><small>${m.codigo || '-'}</small></td>
                <td><strong>${m.nombre}</strong></td>
                <td>${m.creditos}</td>
                <td><span class="badge ${estadoClass}">${m.estado}</span></td>
                <td><span class="nota-display ${notaClass}">${notaDisplay}</span></td>
            </tr>
        `;
    }).join('');
}

function renderizarCards(materiasFiltradas) {
    const container = document.getElementById('materias-cards');
    
    container.innerHTML = materiasFiltradas.map((m, i) => {
        const estadoClass = 'badge-' + m.estado.toLowerCase();
        const notaDisplay = m.nota > 0 ? m.nota.toFixed(1) : '-';
        let notaClass = '';
        if (m.nota >= 4.5) notaClass = 'nota-excelente';
        else if (m.nota >= 4.0) notaClass = 'nota-buena';
        else if (m.nota >= 3.5) notaClass = 'nota-regular';
        else if (m.nota > 0) notaClass = 'nota-baja';
        
        const indiceReal = materias.findIndex(mat => 
            mat.nombre === m.nombre && mat.semestre === m.semestre
        );
        
        return `
            <div class="materia-card" onclick="abrirModalEdicion(${indiceReal})">
                <div class="materia-card-header">
                    <div class="materia-card-title">${m.nombre}</div>
                    <div class="materia-card-sem">Sem ${m.semestre}</div>
                </div>
                <div class="materia-card-info">
                    <span style="color:var(--text-muted);font-weight:500">Código:</span>
                    <span>${m.codigo || '-'}</span>
                    <span style="color:var(--text-muted);font-weight:500">Créditos:</span>
                    <span>${m.creditos}</span>
                </div>
                <div class="materia-card-footer">
                    <span class="badge ${estadoClass}">${m.estado}</span>
                    <span class="nota-display ${notaClass}">${notaDisplay}</span>
                </div>
            </div>
        `;
    }).join('');
}

function buscarMaterias() {
    renderizarMaterias();
}

function ordenar(tipo) {
    ordenActual = tipo;
    document.querySelectorAll('.sort-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    renderizarMaterias();
}

// MODAL DE EDICIÓN
function abrirModalEdicion(indice) {
    const materia = materias[indice];
    materiaEditando = indice;
    
    document.getElementById('modal-materia-nombre').textContent = materia.nombre;
    
    const modalInfo = document.getElementById('modal-info');
    modalInfo.innerHTML = `
        <div class="modal-info-row">
            <span style="color:var(--text-muted);font-weight:500">Semestre:</span>
            <span style="font-weight:700">${materia.semestre}</span>
        </div>
        <div class="modal-info-row">
            <span style="color:var(--text-muted);font-weight:500">Código:</span>
            <span style="font-weight:700">${materia.codigo || '-'}</span>
        </div>
        <div class="modal-info-row">
            <span style="color:var(--text-muted);font-weight:500">Créditos:</span>
            <span style="font-weight:700">${materia.creditos}</span>
        </div>
    `;
    
    const estadoSelector = document.getElementById('estado-selector');
    const estados = [
        { id: 'Pendiente', icon: '⏳', color: '#ef4444', bg: 'rgba(239, 68, 68, 0.2)' },
        { id: 'Cursando', icon: '📖', color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.2)' },
        { id: 'Cursado', icon: '✅', color: '#4facfe', bg: 'rgba(79, 172, 254, 0.2)' },
        { id: 'Homologada', icon: '🎓', color: '#10b981', bg: 'rgba(16, 185, 129, 0.2)' }
    ];
    
    estadoSelector.innerHTML = estados.map(e => `
        <div class="estado-btn ${materia.estado === e.id ? 'active' : ''}" 
             style="--estado-color: ${e.color}; --estado-bg: ${e.bg};"
             onclick="seleccionarEstado('${e.id}')">
            <span class="estado-icon">${e.icon}</span>
            <span>${e.id}</span>
        </div>
    `).join('');
    
    document.getElementById('nota-input').value = materia.nota > 0 ? materia.nota.toFixed(1) : '';
    
    document.getElementById('modal-overlay').classList.add('active');
    document.getElementById('modal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function seleccionarEstado(estado) {
    document.querySelectorAll('.estado-btn').forEach(btn => btn.classList.remove('active'));
    event.currentTarget.classList.add('active');
}

function cerrarModal() {
    document.getElementById('modal-overlay').classList.remove('active');
    document.getElementById('modal').classList.remove('active');
    document.body.style.overflow = '';
    materiaEditando = null;
}

function guardarCambios() {
    if (materiaEditando === null) return;
    
    const estadoBtn = document.querySelector('.estado-btn.active');
    if (!estadoBtn) {
        mostrarToast('Error', 'Selecciona un estado', 'error');
        return;
    }
    
    const nuevoEstado = estadoBtn.textContent.trim();
    const nuevaNota = parseFloat(document.getElementById('nota-input').value) || 0;
    
    if (nuevaNota < 0 || nuevaNota > 5) {
        mostrarToast('Error', 'Nota debe estar entre 0 y 5', 'error');
        return;
    }
    
    materias[materiaEditando].estado = nuevoEstado;
    materias[materiaEditando].nota = nuevaNota;
    
    if (guardarEnStorage()) {
        inicializarUI();
        cerrarModal();
        mostrarToast('Guardado', 'Cambios aplicados', 'success');
    }
}

// EXPORTAR Y REPORTES
function exportarDatos() {
    const dataStr = JSON.stringify(materias, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `mi-carrera-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
    mostrarToast('Exportado', 'Archivo descargado', 'success');
}

function generarReporte() {
    const kpis = calcularKPIs();
    const ventana = window.open('', '_blank');
    ventana.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Mi Reporte Académico</title>
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <style>
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&display=swap');
                body { font-family: 'Inter', sans-serif; padding: 2rem; max-width: 1000px; margin: 0 auto; background: #f9fafb; }
                h1 { color: #3b82f6; font-size: 2rem; border-bottom: 4px solid #3b82f6; padding-bottom: 1rem; }
                .kpi-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1rem; margin: 2rem 0; }
                .kpi { background: white; padding: 1.5rem; border-radius: 12px; text-align: center; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
                .kpi-value { font-size: 2rem; font-weight: 900; color: #3b82f6; }
                .kpi-label { color: #6b7280; font-size: 0.75rem; text-transform: uppercase; margin-top: 0.5rem; }
                table { width: 100%; border-collapse: collapse; margin: 2rem 0; background: white; border-radius: 12px; overflow: hidden; }
                th, td { padding: 1rem; text-align: left; border-bottom: 1px solid #e5e7eb; }
                th { background: #3b82f6; color: white; font-size: 0.75rem; text-transform: uppercase; }
            </style>
        </head>
        <body>
            <h1>📊 MI REPORTE ACADÉMICO</h1>
            <p style="color: #6b7280;">Generado: ${new Date().toLocaleString('es-CO')}</p>
            
            <h2 style="color: #10b981; margin-top: 3rem;">Métricas</h2>
            <div class="kpi-grid">
                <div class="kpi"><div class="kpi-value">${kpis.aprobados}</div><div class="kpi-label">Créditos Aprobados</div></div>
                <div class="kpi"><div class="kpi-value">${kpis.cursando}</div><div class="kpi-label">Cursando</div></div>
                <div class="kpi"><div class="kpi-value">${kpis.pendientes}</div><div class="kpi-label">Pendientes</div></div>
                <div class="kpi"><div class="kpi-value">${kpis.promedio}</div><div class="kpi-label">Promedio</div></div>
                <div class="kpi"><div class="kpi-value">${kpis.porcentaje}%</div><div class="kpi-label">Progreso</div></div>
            </div>
            
            <h2 style="color: #10b981;">Materias</h2>
            <table>
                <thead><tr><th>Sem</th><th>Código</th><th>Materia</th><th>Créd</th><th>Estado</th><th>Nota</th></tr></thead>
                <tbody>
                    ${materias.map(m => `
                        <tr>
                            <td><strong>${m.semestre}</strong></td>
                            <td><small>${m.codigo || '-'}</small></td>
                            <td><strong>${m.nombre}</strong></td>
                            <td>${m.creditos}</td>
                            <td>${m.estado}</td>
                            <td><strong>${m.nota > 0 ? m.nota.toFixed(1) : '-'}</strong></td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </body>
        </html>
    `);
    ventana.document.close();
    mostrarToast('Reporte generado', 'Nueva ventana abierta', 'success');
}

// TOAST NOTIFICATIONS
function mostrarToast(titulo, mensaje, tipo = 'info') {
    const container = document.getElementById('toast-container');
    const id = 'toast-' + Date.now();
    
    const iconos = { success: '✅', error: '❌', info: 'ℹ️' };
    
    const toast = document.createElement('div');
    toast.className = `toast ${tipo}`;
    toast.id = id;
    toast.innerHTML = `
        <div class="toast-icon">${iconos[tipo]}</div>
        <div class="toast-content">
            <div class="toast-title">${titulo}</div>
            <div class="toast-message">${mensaje}</div>
        </div>
    `;
    
    container.appendChild(toast);
    setTimeout(() => cerrarToast(id), 3000);
}

function cerrarToast(id) {
    const toast = document.getElementById(id);
    if (toast) {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(100%)';
        setTimeout(() => toast.remove(), 300);
    }
}
