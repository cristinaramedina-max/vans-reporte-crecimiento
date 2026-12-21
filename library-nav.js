/*
 * Biblioteca de Reportes — Ukelele Growth Company
 * Barra lateral compartida, incluida en index.html y en cada reporte.
 *
 * Para sumar un reporte nuevo: agregá un objeto al array UKE_LIBRARY_REPORTS.
 * Esa es la ÚNICA edición necesaria — todas las páginas que incluyen este
 * script (<script src="library-nav.js"></script>) muestran la lista actualizada,
 * agrupada automáticamente por marca (campo "cliente").
 *
 * Los grupos se pueden reordenar arrastrándolos (orden guardado en localStorage,
 * key uke_os_group_order, compartido con el index). Editar/eliminar reportes: desde
 * la portada (index.html), vía /api/editar y /api/eliminar.
 */
(function () {
  var UKE_LIBRARY_REPORTS = [
    {
      cliente: 'Vans Argentina',
      titulo: 'Resumen de Crecimiento YTD 2026',
      descripcion: 'Sesiones, pedidos, canales, RFM, recurrencia y compradores por categoría.',
      href: 'Vans_Resumen_Crecimiento_YTD2026.html'
    },
    {
      cliente: 'Total Grupo',
      titulo: 'Histórico Web Grimoldi',
      descripcion: 'Facturación y pares, objetivo vs. logrado por marca. Histórico, Cuotas y Acciones comerciales.',
      href: 'historico_web_grimoldi.html'
    },
    {
      cliente: 'Total Grupo',
      titulo: 'Base & Comunicación — Grimoldi y Hush Puppies',
      descripcion: 'Tamaño de base de contactos, opt-ins y canales de comunicación de Grimoldi y Hush Puppies.',
      href: 'Base_Comunicacion_Grimoldi_HushPuppies_gate.html'
    },
    {
      cliente: 'Vans Argentina',
      titulo: 'Base & Comunicación',
      descripcion: 'Tamaño de base de contactos, opt-ins y canales de comunicación.',
      href: 'Base_Comunicacion_VANS_Argentina.html'
    },
    {
      cliente: 'Vans Argentina',
      titulo: 'Roadmap de Crecimiento',
      descripcion: 'Plan de acción 2026–2027: iniciativas por trimestre, frente estratégico y estado.',
      href: 'Vans_Roadmap_Crecimiento.html'
    },
    {
      cliente: 'Vans Uruguay',
      titulo: 'Dashboard Ecommerce',
      descripcion: 'Ventas, productos y BLM de Vans Uruguay. Datos en vivo desde Google Sheets (con fallback embebido).',
      href: 'BLM_Vans_UY_Ukelele.html'
    },
    {
      cliente: 'Hush Puppies',
      titulo: 'NPS — Presentación',
      descripcion: 'Presentación de Google Slides con los resultados de NPS. Requiere estar logueada con una cuenta de Google con acceso.',
      href: 'https://docs.google.com/presentation/d/137rp5JazG2pJqUKzqPnyylG9d1E-VBbnMkfQxQENhzw/edit?slide=id.p4#slide=id.p4',
      externo: true
    },
    {
      categoria: 'Demografía',
      cliente: 'Vans Argentina',
      titulo: 'Demografía (Looker Studio)',
      descripcion: 'Dashboard externo de Google Looker Studio. Requiere estar logueada con una cuenta de Google con acceso.',
      href: 'https://datastudio.google.com/reporting/38ac95aa-e0ff-4fc7-8d9e-6c68613e6abd/page/eYj8F',
      externo: true
    },
    {
      categoria: 'Demografía',
      cliente: 'Vans Uruguay',
      titulo: 'Demografía (Looker Studio)',
      descripcion: 'Dashboard externo de Google Looker Studio. Requiere estar logueada con una cuenta de Google con acceso.',
      href: 'https://datastudio.google.com/reporting/38ac95aa-e0ff-4fc7-8d9e-6c68613e6abd/page/p_1c5cawkc7d',
      externo: true
    },
    {
      categoria: 'Demografía',
      cliente: 'The North Face',
      titulo: 'Demografía (Looker Studio)',
      descripcion: 'Dashboard externo de Google Looker Studio. Requiere estar logueada con una cuenta de Google con acceso.',
      href: 'https://datastudio.google.com/reporting/b0ae7797-fbe5-4ceb-a238-c3e665eee98f/page/p_53hi760b4d',
      externo: true
    },
    {
      cliente: 'The North Face',
      titulo: 'Looker de Performance',
      descripcion: 'Dashboard externo de Google Looker Studio. Requiere estar logueada con una cuenta de Google con acceso.',
      href: 'https://datastudio.google.com/u/0/reporting/c13847cb-db1a-4d5b-8388-c25d2eb6d428/page/p_lzuzwlqq2d?s=gGdzCq-ttVA',
      externo: true
    },
    {
      cliente: 'The North Face',
      titulo: 'Benchmark Outdoor AR — Beneficios & Bancos',
      descripcion: 'Benchmark competitivo mensual de envío, cuotas y beneficios bancarios entre marcas outdoor.',
      href: 'https://claude.ai/artifact/GhNgxvNocbeWGsfCyyhJQR',
      externo: true
    },
    {
      categoria: 'Demografía',
      cliente: 'Grimoldi',
      titulo: 'Demografía (Looker Studio)',
      descripcion: 'Dashboard externo de Google Looker Studio. Requiere estar logueada con una cuenta de Google con acceso.',
      href: 'https://datastudio.google.com/reporting/5a449d54-3669-4c74-b1bf-4412c0fee505/page/p_dr8sgfy5sd',
      externo: true
    },
    {
      categoria: 'Demografía',
      cliente: 'Hush Puppies',
      titulo: 'Demografía (Looker Studio)',
      descripcion: 'Dashboard externo de Google Looker Studio. Requiere estar logueada con una cuenta de Google con acceso.',
      href: 'https://datastudio.google.com/reporting/f86ff6ed-2bc0-4a2e-86cb-1c8e04c73a30/page/p_dr8sgfy5sd',
      externo: true
    },
    {
      categoria: 'Demografía',
      cliente: 'Cat',
      titulo: 'Demografía (Looker Studio)',
      descripcion: 'Dashboard externo de Google Looker Studio. Requiere estar logueada con una cuenta de Google con acceso.',
      href: 'https://datastudio.google.com/u/0/reporting/226f1437-861a-4424-ba6e-826f0bc6ccb0/page/qkySF',
      externo: true
    },
    {
      categoria: 'Demografía',
      cliente: 'Merrell',
      titulo: 'Demografía (Looker Studio)',
      descripcion: 'Dashboard externo de Google Looker Studio. Requiere estar logueada con una cuenta de Google con acceso.',
      href: 'https://datastudio.google.com/u/0/reporting/226f1437-861a-4424-ba6e-826f0bc6ccb0/page/p_i3710zfryd',
      externo: true
    },
    {
      cliente: 'Hush Puppies',
      titulo: 'Inversión por Segmento de Audiencia (Meta)',
      descripcion: 'Desglose mensual de inversión, alcance y resultados por segmento de audiencia en Meta Ads.',
      href: 'HushPuppies_Segmentos_Meta.html'
    },
    {
      cliente: 'Hush Puppies',
      titulo: 'Experimentos Pauta',
      descripcion: 'Planilla operativa completa: media plan, proyecciones, control de anuncios, raw data y dashboards. Requiere estar logueada con una cuenta de Google con acceso.',
      href: 'https://docs.google.com/spreadsheets/d/1ppxwdtArPzM4JlhOs4oO_2IL5izHTs21irV9iBtTwOc/edit?gid=142714782#gid=142714782',
      externo: true
    },
    {
      cliente: 'Vans Argentina',
      titulo: 'Agosto 2026',
      descripcion: 'Ecommerce traffic, diagnóstico de tráfico & eficiencia de inversión, y reporte de creatividades de agosto 2026.',
      href: 'Vans_ARG_Agosto2026.html'
    },
    {
      cliente: 'The North Face',
      titulo: 'Reporte de Anuncios — Agosto 2026',
      descripcion: 'Performance y branding de anuncios en Meta Ads y Google Ads.',
      href: 'TNF_Reporte_Anuncios_Agosto2026.html'
    },
    {
      cliente: 'Grimoldi',
      titulo: 'Día de la Madre 2025 — Performance Cross-Brand',
      descripcion: 'Resultados de la campaña de Día de la Madre 2025 en Hush Puppies y Vans: tráfico, conversiones, branding e interacción.',
      href: 'https://docs.google.com/presentation/d/1w70y1U21J--Mq0WMDQMLqoUCgijPwWx0jYkbsU9Lkoo/edit?slide=id.p1#slide=id.p1',
      externo: true
    },
    {
      cliente: 'Grimoldi',
      titulo: 'TikTok Ads — Análisis de Creatividades',
      descripcion: 'Análisis de creatividades en TikTok Ads para las marcas del grupo Grimoldi.',
      href: 'https://docs.google.com/presentation/d/13QH539rpjyye8IkqvPsCpibcAeJt8eSe82P2sBIpT2E/edit?slide=id.p1#slide=id.p1',
      externo: true
    },
    {
      cliente: 'Vans Uruguay',
      titulo: 'Rendimiento de Pauta — Octubre 2026',
      descripcion: 'Rendimiento de la pauta de Vans Uruguay, octubre 2026.',
      href: 'Vans_UY_Reporte_Octubre_2026_gate.html'
    },
    {
      cliente: 'Grimoldi',
      titulo: 'Estrategia H2 2026',
      descripcion: 'Presentación de Google Slides con la estrategia del segundo semestre 2026. Requiere estar logueada con una cuenta de Google con acceso.',
      href: 'https://docs.google.com/presentation/d/1FEQla134fGI8JqEmf4l0JwsXcFXq6_aqw255zdsGnUU/edit?slide=id.g3f56bdf9e94_0_13#slide=id.g3f56bdf9e94_0_13',
      externo: true
    },
    {
      cliente: 'Grimoldi',
      titulo: 'Cyber Grimoldi 2025',
      descripcion: 'Semana Cyber 3–9 nov 2025 vs. octubre 2025: conversión, facturación, embudo y ROAS (GA4, Google Ads, Meta).',
      href: 'https://claude.ai/artifact/S3MaP6hJK4964pDMqa17nq',
      externo: true
    },
    {
      cliente: 'Hush Puppies',
      titulo: 'Cyber Hush Puppies 2025',
      descripcion: 'Semana Cyber 3–9 nov 2025 vs. octubre 2025: conversión, facturación, embudo y ROAS (GA4, Google Ads, Meta).',
      href: 'https://claude.ai/artifact/2T4d4wWv9gnZu2WxdH4Esn',
      externo: true
    },
    {
      cliente: 'Vans Argentina',
      titulo: 'Cyber 2025',
      descripcion: 'Cybermonday 3–9 nov 2025 vs. octubre 2025: conversión, facturación, embudo y ROAS (BigQuery, GA4, Meta).',
      href: 'Vans_AR_Cyber_2025.html'
    },
    {
      cliente: "Vans Uruguay",
      titulo: "Cyber 2025",
      descripcion: "",
      href: "Vans_UY_Eventos.html",
      cargado: "2026-10-29"
    },
    {
      cliente: "Cat",
      titulo: "Análisis BS x cat y subcat",
      descripcion: "Análisis de BS por categoría y subcategoría junto análisis de stock y considerando curva de talles",
      href: "CAT_venta_categoria_subcategoria_1.html",
      cargado: "2026-10-30"
    },
    {
      cliente: "Merrell",
      titulo: "Análisis BS x cat y subcat",
      descripcion: "Anáisiis de BS por categoria y subcategoría junto con análisis de stock con curva de talles.",
      href: "Merrell_venta_categoria_subcategoria_1.html",
      cargado: "2026-10-30"
    },
    {
      cliente: "Vans Argentina",
      titulo: "Aviso de stock",
      descripcion: "Pedidos de aviso de stock: reposición del talle pedido, compra del mismo artículo, talles más pedidos y códigos sin cruce con venta.",
      href: "Vans_AR_Aviso_Stock.html",
      cargado: "2026-11-27"
    },
    {
      cliente: "Vans Argentina",
      titulo: "Análisis CX",
      descripcion: "Análisis de atención al cliente de Vans.",
      href: "https://claude.ai/artifact/SP2rbDzTB2yge1PVRVYGPw",
      externo: true,
      cargado: "2026-11-27"
    },
    {
      cliente: "Hush Puppies",
      titulo: "Análisis de Canales NOV26",
      descripcion: "",
      href: "https://claude.ai/artifact/TdPvDHZJTPNC7e3QZSm7PB?sk=d4iJefYgvgLR-SMUv6BGSQ#resumen",
      externo: true,
      cargado: "2026-12-10"
    },
    {
      cliente: "Grimoldi",
      titulo: "Aviso de stock",
      descripcion: "Pedidos de aviso de stock del grupo (Grimoldi, Hush Puppies, TNF, Merrell, Cat) del 28/11 al 9/12: modelos, artículos y talles más pedidos.",
      href: "Grimoldi_Aviso_Stock.html",
      cargado: "2026-12-11"
    },
    {
      cliente: "Total Grupo",
      titulo: "Base_Comunicacion_Grimoldi_HushPuppies_gate",
      descripcion: "",
      href: "Base_Comunicacion_Grimoldi_HushPuppies_gate.html",
      cargado: "2026-12-21"
    },
    // @@UKE_NUEVOS_REPORTES@@
  ];

  window.UKE_LIBRARY_REPORTS = UKE_LIBRARY_REPORTS;

  var SIDEBAR_W = 240; // px, expandido
  var COLLAPSE_KEY = 'uke_lib_sidebar_collapsed';
  var OPEN_GROUPS_KEY = 'uke_lib_groups_open';
  var GROUP_ORDER_KEY = 'uke_os_group_order';
  var PINNED_FIRST = ['Total Grupo'];

  // Orden por defecto: "Total Grupo" primero, resto alfabético.
  function defaultOrder(names) {
    return names.slice().sort(function (a, b) {
      var pa = PINNED_FIRST.indexOf(a), pb = PINNED_FIRST.indexOf(b);
      if (pa !== -1 || pb !== -1) {
        if (pa === -1) return 1;
        if (pb === -1) return -1;
        return pa - pb;
      }
      return a.localeCompare(b, 'es');
    });
  }
  function getGroupOrder() {
    try { return JSON.parse(localStorage.getItem(GROUP_ORDER_KEY) || 'null'); } catch (e) { return null; }
  }
  function setGroupOrder(arr) {
    try { localStorage.setItem(GROUP_ORDER_KEY, JSON.stringify(arr)); } catch (e) {}
  }
  // Aplica el orden guardado (drag & drop) sobre los grupos existentes; los nuevos van al final en orden por defecto.
  function applySavedOrder(names) {
    var base = defaultOrder(names);
    var saved = getGroupOrder();
    if (!saved || !saved.length) return base;
    var out = [];
    saved.forEach(function (g) { if (names.indexOf(g) !== -1 && out.indexOf(g) === -1) out.push(g); });
    base.forEach(function (g) { if (out.indexOf(g) === -1) out.push(g); });
    return out;
  }
  window.ukeGroupOrder = function () {
    var names = [];
    UKE_LIBRARY_REPORTS.forEach(function (r) { if (names.indexOf(r.cliente) === -1) names.push(r.cliente); });
    return applySavedOrder(names);
  };

  // Tipografías (Montserrat display + Lato cuerpo) aunque la página no las cargue.
  if (!document.getElementById('uke-lib-fonts')) {
    var fl = document.createElement('link');
    fl.id = 'uke-lib-fonts';
    fl.rel = 'stylesheet';
    fl.href = 'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800;900&family=Lato:wght@400;700&display=swap';
    document.head.appendChild(fl);
  }

  var css = ''
    + ':root{--uke-lib-w:' + SIDEBAR_W + 'px;}'
    + '#uke-lib-sidebar{position:fixed;top:0;left:0;bottom:0;width:var(--uke-lib-w);'
    + 'background:#FFFFFF;color:#1A1A1A;z-index:9000;overflow-x:hidden;overflow-y:auto;'
    + 'box-sizing:border-box;transition:width .18s ease;border-right:1px solid #E9E9EC;'
    + 'box-shadow:2px 0 14px rgba(0,0,0,.04);'
    + 'font-family:var(--uke-font-body,\'Lato\',\'Helvetica Neue\',Arial,sans-serif);}'
    + '#uke-lib-sidebar .uke-lib-inner{width:' + SIDEBAR_W + 'px;padding:22px 14px;box-sizing:border-box;}'
    + '#uke-lib-sidebar .uke-lib-brand{font-family:var(--uke-font-display,\'Montserrat\',sans-serif);'
    + 'font-weight:900;font-size:13.5px;text-transform:uppercase;letter-spacing:.03em;margin-bottom:3px;'
    + 'color:var(--uke-rojo,#E30233);}'
    + '#uke-lib-sidebar .uke-lib-sub{font-size:10px;color:#8A8A93;margin-bottom:14px;line-height:1.4;}'
    + '#uke-lib-sidebar .uke-lib-add{display:block;text-align:center;font-family:var(--uke-font-display,\'Montserrat\',sans-serif);'
    + 'font-weight:800;font-size:10.5px;text-transform:uppercase;letter-spacing:.04em;text-decoration:none;'
    + 'color:#fff;background:var(--uke-rojo,#E30233);padding:8px 10px;border-radius:999px;margin-bottom:16px;}'
    + '#uke-lib-sidebar .uke-lib-add:hover{background:#C7022D;}'
    + '#uke-lib-sidebar .uke-lib-home{display:block;font-size:10.5px;color:#8A8A93;'
    + 'text-decoration:none;margin-bottom:14px;padding-bottom:14px;border-bottom:1px solid #EDEDF0;}'
    + '#uke-lib-sidebar .uke-lib-home:hover{color:var(--uke-rojo,#E30233);}'
    + '#uke-lib-sidebar .uke-lib-group{border-top:1px solid #EDEDF0;}'
    + '#uke-lib-sidebar .uke-lib-group:first-of-type{border-top:none;}'
    + '#uke-lib-sidebar .uke-lib-group-header{display:flex;align-items:center;justify-content:space-between;'
    + 'width:100%;background:none;border:none;padding:12px 4px;margin:0;cursor:pointer;text-align:left;'
    + 'font-family:var(--uke-font-display,\'Montserrat\',sans-serif);font-weight:800;font-size:11px;'
    + 'text-transform:uppercase;letter-spacing:.05em;color:var(--uke-azul-oscuro,#004E8A);}'
    + '#uke-lib-sidebar .uke-lib-group-header:hover{color:var(--uke-rojo,#E30233);}'
    + '#uke-lib-sidebar .uke-lib-group-header .grp-name{flex:1;text-align:left;}'
    + '#uke-lib-sidebar .uke-lib-group-header .drag-handle{font-size:13px;color:#C8C8D2;margin-right:6px;'
    + 'cursor:grab;user-select:none;line-height:1;flex-shrink:0;}'
    + '#uke-lib-sidebar .uke-lib-group-header .chev{font-size:9px;color:#B4B4BC;transition:transform .18s ease;'
    + 'flex-shrink:0;margin-left:8px;}'
    + '#uke-lib-sidebar .uke-lib-group.open .uke-lib-group-header .chev{transform:rotate(180deg);'
    + 'color:var(--uke-rojo,#E30233);}'
    + '#uke-lib-sidebar .uke-lib-group.dragging{opacity:.35;}'
    + '#uke-lib-sidebar .uke-lib-group.drag-over{box-shadow:inset 0 2.5px 0 #E30233;}'
    + '#uke-lib-sidebar .uke-lib-group-items{max-height:0;overflow:hidden;transition:max-height .22s ease;}'
    + '#uke-lib-sidebar .uke-lib-group.open .uke-lib-group-items{max-height:1600px;padding-bottom:8px;}'
    + '#uke-lib-sidebar a.uke-lib-link{display:block;padding:7px 10px;margin-bottom:3px;border-radius:7px;'
    + 'text-decoration:none;color:#333338;border-left:3px solid transparent;font-size:12px;font-weight:700;'
    + 'line-height:1.3;}'
    + '#uke-lib-sidebar a.uke-lib-link:hover{background:#F4F5F7;color:#111;}'
    + '#uke-lib-sidebar a.uke-lib-link.active{background:#FCEAEC;border-left-color:var(--uke-rojo,#E30233);'
    + 'color:#111;}'
    + '#uke-lib-sidebar a.uke-lib-link .ext{opacity:.55;font-weight:400;}'
    + '#uke-lib-sidebar a.uke-lib-link .tit{display:block;}'
    + '#uke-lib-sidebar a.uke-lib-link .desc{display:block;font-size:10px;font-weight:400;'
    + 'color:#8A8A93;margin-top:2px;line-height:1.35;}'
    + '#uke-lib-sidebar a.uke-lib-link:hover .desc{color:#666;}'
    + '#uke-lib-toggle{position:fixed;top:14px;left:calc(var(--uke-lib-w) - 1px);width:26px;height:34px;'
    + 'z-index:9001;background:#FFFFFF;color:var(--uke-azul-oscuro,#004E8A);border:1px solid #E9E9EC;'
    + 'border-left:none;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:13px;'
    + 'line-height:1;border-radius:0 8px 8px 0;box-shadow:2px 2px 8px rgba(0,0,0,.06);transition:left .18s ease;}'
    + '#uke-lib-toggle:hover{color:var(--uke-rojo,#E30233);}'
    + 'body{margin-left:var(--uke-lib-w) !important;transition:margin-left .18s ease;}'
    + '.sidebar{left:var(--uke-lib-w) !important;transition:left .18s ease;}'
    + '.main{margin-left:calc(var(--sidebar-w,0px) + var(--uke-lib-w)) !important;transition:margin-left .18s ease;}'
    + '.comp-filter-bar{left:calc(var(--sidebar-w,0px) + var(--uke-lib-w)) !important;transition:left .18s ease;}';

  function currentFile() {
    var path = window.location.pathname;
    var parts = path.split('/');
    return parts[parts.length - 1] || 'index.html';
  }

  function getCollapsed() {
    try { return localStorage.getItem(COLLAPSE_KEY) === '1'; } catch (e) { return false; }
  }
  function setCollapsed(val) {
    try { localStorage.setItem(COLLAPSE_KEY, val ? '1' : '0'); } catch (e) {}
  }

  function getOpenGroups() {
    try { return JSON.parse(localStorage.getItem(OPEN_GROUPS_KEY) || '{}'); } catch (e) { return {}; }
  }
  function setOpenGroups(obj) {
    try { localStorage.setItem(OPEN_GROUPS_KEY, JSON.stringify(obj)); } catch (e) {}
  }

  function applyCollapsed(collapsed, sidebarEl, toggleBtn) {
    document.documentElement.style.setProperty('--uke-lib-w', collapsed ? '0px' : SIDEBAR_W + 'px');
    sidebarEl.classList.toggle('uke-lib-collapsed', collapsed);
    toggleBtn.textContent = collapsed ? '›' : '‹'; // › / ‹
    toggleBtn.setAttribute('aria-label', collapsed ? 'Mostrar biblioteca' : 'Ocultar biblioteca');
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function init() {
    var styleEl = document.createElement('style');
    styleEl.textContent = css;
    document.head.appendChild(styleEl);

    var cur = currentFile();
    var nav = document.createElement('div');
    nav.id = 'uke-lib-sidebar';

    // Agrupar reportes por marca (cliente).
    var groups = {};
    var groupNames = [];
    UKE_LIBRARY_REPORTS.forEach(function (r) {
      if (groups[r.cliente] === undefined) {
        groups[r.cliente] = [];
        groupNames.push(r.cliente);
      }
      groups[r.cliente].push(r);
    });
    var groupOrder = applySavedOrder(groupNames);
    window.UKE_GROUP_ORDER = groupOrder.slice();

    var activeGroup = null;
    groupOrder.forEach(function (g) {
      groups[g].forEach(function (r) {
        if (!r.externo && r.href === cur) { activeGroup = g; }
      });
    });

    var openState = getOpenGroups();

    var linksHtml = (cur === 'index.html' || cur === '')
      ? ''
      : '<a class="uke-lib-home" href="index.html">&larr; Biblioteca de Reportes</a>';

    groupOrder.forEach(function (g) {
      var isOpen = (openState[g] !== undefined) ? !!openState[g] : (g === activeGroup);
      linksHtml += '<div class="uke-lib-group' + (isOpen ? ' open' : '') + '" data-group="' + esc(g) + '" draggable="true">'
        + '<button type="button" class="uke-lib-group-header">'
        + '<span class="drag-handle" title="Arrastrá para reordenar">&#8801;</span>'
        + '<span class="grp-name">' + esc(g) + '</span>'
        + '<span class="chev">&#9662;</span>'
        + '</button>'
        + '<div class="uke-lib-group-items">';
      groups[g].forEach(function (r) {
        var activeCls = (!r.externo && r.href === cur) ? ' active' : '';
        var attrs = r.externo ? ' target="_blank" rel="noopener noreferrer"' : '';
        var extMark = r.externo ? ' <span class="ext">&#8599;</span>' : '';
        var descHtml = (r.descripcion && String(r.descripcion).trim())
          ? '<span class="desc">' + esc(r.descripcion) + '</span>'
          : '';
        linksHtml += '<a class="uke-lib-link' + activeCls + '" href="' + esc(r.href) + '"' + attrs + '>'
          + '<span class="tit">' + esc(r.titulo) + extMark + '</span>'
          + descHtml
          + '</a>';
      });
      linksHtml += '</div></div>';
    });

    nav.innerHTML = '<div class="uke-lib-inner">'
      + '<div class="uke-lib-brand">Biblioteca Uke</div>'
      + '<div class="uke-lib-sub">Reportes de todas las cuentas</div>'
      + '<a class="uke-lib-add" href="cargar.html">&#43; Cargar reporte</a>'
      + linksHtml
      + '</div>';

    var toggleBtn = document.createElement('button');
    toggleBtn.id = 'uke-lib-toggle';
    toggleBtn.type = 'button';

    document.body.insertBefore(nav, document.body.firstChild);
    document.body.insertBefore(toggleBtn, nav.nextSibling);

    var collapsed = getCollapsed();
    applyCollapsed(collapsed, nav, toggleBtn);

    toggleBtn.addEventListener('click', function () {
      collapsed = !collapsed;
      applyCollapsed(collapsed, nav, toggleBtn);
      setCollapsed(collapsed);
    });

    var groupEls = nav.querySelectorAll('.uke-lib-group');
    for (var i = 0; i < groupEls.length; i++) {
      (function (el) {
        var header = el.querySelector('.uke-lib-group-header');
        header.addEventListener('click', function () {
          var nowOpen = !el.classList.contains('open');
          el.classList.toggle('open', nowOpen);
          var state = getOpenGroups();
          state[el.getAttribute('data-group')] = nowOpen;
          setOpenGroups(state);
        });
      })(groupEls[i]);
    }

    // ── Drag & drop para reordenar grupos ──
    var dragSrc = null;
    function clearOver() {
      var gs = nav.querySelectorAll('.uke-lib-group');
      for (var k = 0; k < gs.length; k++) gs[k].classList.remove('drag-over');
    }
    for (var d = 0; d < groupEls.length; d++) {
      (function (el) {
        el.addEventListener('dragstart', function (e) {
          dragSrc = el;
          el.classList.add('dragging');
          e.dataTransfer.effectAllowed = 'move';
          try { e.dataTransfer.setData('text/plain', el.getAttribute('data-group')); } catch (err) {}
        });
        el.addEventListener('dragend', function () {
          el.classList.remove('dragging');
          clearOver();
          dragSrc = null;
        });
        el.addEventListener('dragover', function (e) {
          if (!dragSrc) return;
          e.preventDefault();
          if (dragSrc === el) return;
          e.dataTransfer.dropEffect = 'move';
          clearOver();
          el.classList.add('drag-over');
        });
        el.addEventListener('dragleave', function () { el.classList.remove('drag-over'); });
        el.addEventListener('drop', function (e) {
          e.preventDefault();
          e.stopPropagation();
          el.classList.remove('drag-over');
          if (!dragSrc || dragSrc === el) return;
          var parent = dragSrc.parentNode;
          // El grupo destino muestra la línea roja ARRIBA: el grupo arrastrado se inserta antes de él.
          parent.insertBefore(dragSrc, el);
          var newOrder = Array.prototype.slice.call(parent.querySelectorAll('.uke-lib-group')).map(function (g) {
            return g.getAttribute('data-group');
          });
          setGroupOrder(newOrder);
          window.UKE_GROUP_ORDER = newOrder;
        });
      })(groupEls[d]);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
