(function(){
  'use strict';
  // ---------- dati di esempio (da collegare al catalogo reale) ----------
  // Elenco dal menu del sito originale (32 voci). Le sigle sono provvisorie, da allineare alla nomenclatura interna. f = in evidenza nella selezione rapida.
  var BRANDS = [
    { c:'ABT', s:'AB', n:'Alpha Bio Tec', l:'Multineo' }, { c:'AK', s:'AK', n:'Ankylos', l:'C/X' }, { c:'AX', s:'AA', n:'Anthogyr', l:'Axiom BL' },
    { c:'EV', s:'AE', n:'Astra Tech', l:'Evolution' }, { c:'TX', s:'AT', n:'Astra Tech', l:'TX / Geass Mix, Extra' },
    { c:'BK', s:'BK', n:'Biotech Dental', l:'Kontact' }, { c:'3C', s:'CT', n:'Biomet 3i', l:'Certain' }, { c:'3E', s:'ST', n:'Biomet 3i', l:'EX Esterno / Geass Omny Classic' },
    { c:'BT', s:'BT', n:'BTI', l:'Interno' }, { c:'DT', s:'DT', n:'Dental Tech', l:'' }, { c:'DI', s:'DU', n:'DIO', l:'UFII' }, { c:'XV', s:'FX', n:'Frialit', l:'Xive' },
    { c:'GH', s:'GH', n:'Ghimas', l:'' }, { c:'ID', s:'IE', n:'IDI', l:'Evolution' }, { c:'AR', s:'AR', n:'Megagen', l:'AnyRidge / JD Icon Plus', f:1 },
    { c:'AO', s:'MA', n:'Megagen', l:'AnyOne' }, { c:'C1', s:'MC', n:'MIS', l:'C1 / V3 SP' }, { c:'IS', s:'NB', n:'Neobiotech', l:'IS System' },
    { c:'CM', s:'CM', n:'Neodent', l:'Cone Morse' }, { c:'GM', s:'GM', n:'Neodent', l:'Grand Morse' },
    { c:'NA', s:'NA', n:'Nobel Biocare', l:'Active / JD Icon', f:1 }, { c:'NB', s:'BK', n:'Nobel Biocare', l:'Brånemark' }, { c:'NR', s:'RP', n:'Nobel Biocare', l:'Replace', f:1 },
    { c:'NE', s:'RP', n:'Neoss', l:'' }, { c:'PH', s:'PH', n:'Phibo', l:'TSH' }, { c:'PE', s:'PE', n:'Pitt-Easy', l:'' }, { c:'SM', s:'PK', n:'Sweden & Martina', l:'', f:1 },
    { c:'BLX', s:'BL', n:'Straumann', l:'BLX', f:1 }, { c:'BL', s:'BL', n:'Straumann', l:'Bone Level', f:1 }, { c:'TL', s:'SI', n:'Straumann', l:'Tissue Level / Geass Rock', f:1 },
    { c:'WS', s:'WX', n:'Winsix', l:'' }, { c:'SV', s:'PL', n:'Zimmer', l:'Screw-Vent / JD Evolution e Plus / MIS', f:1 }
  ];
  var FEATURED = ['BL','BLX','TL','NA','NR','SV','AR','SM'].map(function(c){ return BRANDS.filter(function(b){ return b.c === c; })[0]; });
  function bname(b){ return b.n + (b.l ? ' ' + b.l : ''); }
  var TYPES = [
    { k:'dritti', n:'Monconi dritti', s:'Protesi avvitata', i:'type-moncone-dritto.jpg' },
    { k:'angolati', n:'Monconi angolati', s:'Correzione d’asse', i:'type-moncone-angolato.jpg' },
    { k:'analoghi', n:'Analoghi 3D', s:'Laboratorio', i:'type-analogo.jpg' },
    { k:'tibase', n:'Ti-Base', s:'Soluzioni digitali', i:'type-tibase.jpg' },
    { k:'mua', n:'Componentistica MUA', s:'Protesi su più impianti', i:'type-mua.jpg' },
    { k:'scanbody', n:'Scan body', s:'Flusso digitale', i:'type-scanbody.jpg' },
    { k:'viti', n:'Viti protesiche', s:'Fissaggio', i:'type-vite.jpg' },
    { k:'guarigione', n:'Viti di guarigione', s:'Guarigione gengivale', i:'type-viti-guarigione.jpg' }
  ];
  // Prodotti, misure, codici e prezzi (Iva esclusa) di ESEMPIO: da collegare al catalogo reale.
  var PRODUCTS = [
    { id:'p1', n:'Ti-Base compatibile Straumann® Bone Level', sku:'TC-TB-BL', tag:'BL', k:'tibase', i:'type-tibase.jpg', price:29, opts:[ { n:'Connessione', v:['NC','RC'] }, { n:'Altezza gengivale', v:['1,0 mm','2,0 mm','3,0 mm'] } ] },
    { id:'p2', n:'Moncone angolato 17° compatibile Nobel Active', sku:'TC-MA-NA', tag:'NA', k:'angolati', i:'type-moncone-angolato.jpg', price:24, old:30, opts:[ { n:'Piattaforma', v:['NP','RP','WP'] }, { n:'Altezza gengivale', v:['1,5 mm','3,0 mm'] } ] },
    { id:'p3', n:'Scan body compatibile Zimmer Screw-Vent', sku:'TC-SB-SV', tag:'SV', k:'scanbody', i:'type-scanbody.jpg', price:16, opts:[ { n:'Piattaforma', v:['Ø 3,5','Ø 4,5','Ø 5,7'] } ] },
    { id:'p4', n:'Analogo 3D compatibile Sweden & Martina', sku:'TC-AN-SM', tag:'SM', k:'analoghi', i:'type-analogo.jpg', price:9, opts:[ { n:'Piattaforma', v:['Standard','Large'] } ] },
    { id:'p5', n:'MUA dritto compatibile Astra Tech® EV', sku:'TC-MUA-EV', tag:'EV', k:'mua', i:'type-mua.jpg', price:34, opts:[ { n:'Piattaforma', v:['3.6','4.2','4.8'] }, { n:'Altezza gengivale', v:['1,5 mm','2,5 mm'] } ] },
    { id:'p6', n:'Vite clinica compatibile Megagen® AnyRidge', sku:'TC-VC-AR', tag:'AR', k:'viti', i:'type-vite.jpg', price:6, opts:[ { n:'Lunghezza', v:['8 mm','10 mm'] } ] },
    { id:'p7', n:'Vite di guarigione compatibile Straumann® Bone Level', sku:'TC-VG-BL', tag:'BL', k:'guarigione', i:'type-viti-guarigione.jpg', price:14, opts:[ { n:'Connessione', v:['NC','RC'] }, { n:'Altezza', v:['3 mm','4 mm','5 mm'] } ] },
    { id:'p8', n:'Moncone dritto compatibile Nobel Active', sku:'TC-MD-NA', tag:'NA', k:'dritti', i:'type-moncone-dritto.jpg', price:22, old:27, opts:[ { n:'Piattaforma', v:['NP','RP','WP'] }, { n:'Altezza gengivale', v:['1,0 mm','2,0 mm','3,0 mm'] } ] }
  ];
  // Impianti a marchio Titanium, foto delle scatole fornite dal cliente (dic 2026). Nomi e linee dalle foto; prezzi, codici e diametri di ESEMPIO: da collegare al catalogo reale.
  var OFFERS = [
    { id:'i1', n:'Impianto Giada One tipo Sweden & Martina®', line:'Giada One', sku:'IMP-GIA', tag:'PK', i:'imp-giada-one.jpg', price:52, opts:[ { n:'Diametro', v:['Ø 3,3','Ø 3,8','Ø 4,25'] } ] },
    { id:'i2', n:'Impianto Iron TG tipo IDI Evolution®', line:'Iron TG', sku:'IMP-IRT', tag:'IE', i:'imp-iron-tg.jpg', price:52, opts:[ { n:'Diametro', v:['Ø 3,3','Ø 3,75','Ø 4,2'] } ] },
    { id:'i3', n:'Impianto Ruby GM tipo Neodent® Grand Morse', line:'Ruby GM', sku:'IMP-RGM', tag:'GM', i:'imp-ruby-gm.jpg', price:48, old:58, opts:[ { n:'Diametro', v:['Ø 3,5','Ø 3,75','Ø 4,0','Ø 4,3'] } ] },
    { id:'i4', n:'Impianto Silver tipo Straumann® Tissue Level', line:'Silver', sku:'IMP-SIL', tag:'SI', i:'imp-silver-tl.jpg', price:50, old:61, opts:[ { n:'Diametro', v:['Ø 3,3','Ø 4,1','Ø 4,8'] } ] }
  ];
  var ALL = PRODUCTS.concat(OFFERS);
  function eur(n){ return '€ ' + n.toFixed(2).replace('.', ','); }
  function code(v){ return String(v).replace(/Ø\s?/g, '').replace(/\s?mm/g, '').replace(/[^0-9A-Za-z]+/g, ''); }
  var HOME = document.body.getAttribute('data-home') || '';
  var $ = function(s, r){ return (r || document).querySelector(s); };
  var $$ = function(s, r){ return [].slice.call((r || document).querySelectorAll(s)); };
  function esc(t){ return String(t).replace(/[&<>"]/g, function(c){ return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]; }); }
  function sup(n){ return esc(n) + '<sup>®</sup>'; }

  // ---------- griglie ----------
  var chev = '<svg class="serie-arrow" width="22" height="16" viewBox="0 0 22 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 2l6 6-6 6"/><path d="M11 2l6 6-6 6"/></svg>';
  if ($('#serie-grid')){
  $('#serie-grid').innerHTML = FEATURED.map(function(b){
    return '<a href="#" class="serie rv" data-brand="' + b.c + '"><span class="serie-ghost">' + b.s + '</span>' +
      '<span class="serie-logo">' + sup(b.n) + '</span>' +
      '<span class="serie-meta"><span><b>Compatibile</b><span>' + sup(b.n) + (b.l ? ' ' + esc(b.l) : '') + '</span></span>' + chev + '</span></a>';
  }).join('');

  // indice completo: filtro testuale + iniziale, elenco compatto che si apre su richiesta
  var biList = $('#bi-list'), biInput = $('#bi-input'), biMore = $('#bi-more'), biEmpty = $('#bi-empty'), biLetters = $('#bi-letters'), biBox = $('#brand-index');
  var letter = '', expanded = false;
  function normBi(t){ return String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  biList.innerHTML = BRANDS.map(function(b){
    return '<a href="#" class="bl" data-brand="' + b.c + '" data-q="' + esc(normBi(bname(b) + ' ' + b.c + ' ' + b.s)) + '" data-i="' + esc(normBi(b.n).charAt(0).toUpperCase()) + '"><span class="bl-code">' + b.s + '</span><span class="bl-name"><b>' + sup(b.n) + '</b>' + (b.l ? '<small>' + esc(b.l) + '</small>' : '') + '</span>' + '<i class="ph-bold ph-arrow-right" aria-hidden="true"></i></a>';
  }).join('');
  $('#bi-total').textContent = '(' + BRANDS.length + ')';
  var initials = []; BRANDS.forEach(function(b){ var i = normBi(b.n).charAt(0).toUpperCase(); if (initials.indexOf(i) < 0) initials.push(i); }); initials.sort();
  biLetters.innerHTML = '<button type="button" class="on" data-l="">Tutte</button>' + initials.map(function(i){ return '<button type="button" data-l="' + i + '">' + i + '</button>'; }).join('');
  function applyBi(){
    var COLLAPSED = window.matchMedia('(max-width:640px)').matches ? 6 : 12;
    var q = normBi(biInput.value.trim()), filtering = !!(q || letter), n = 0, shown = 0;
    $$('.bl', biList).forEach(function(a){
      var ok = (!q || a.getAttribute('data-q').indexOf(q) > -1) && (!letter || a.getAttribute('data-i') === letter);
      if (ok) n++;
      var vis = ok && (filtering || expanded || n <= COLLAPSED);
      a.hidden = !vis; if (vis) shown++;
    });
    biEmpty.hidden = n > 0;
    var canToggle = !filtering && BRANDS.length > COLLAPSED;
    biMore.hidden = !canToggle;
    biBox.classList.toggle('is-collapsed', canToggle && !expanded);
    biMore.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    $('#bi-more-txt').textContent = expanded ? 'Mostra meno' : 'Mostra tutte le ' + BRANDS.length + ' marche';
  }
  function setExpanded(v){ expanded = v; applyBi(); }
  biInput.addEventListener('input', applyBi);
  biMore.addEventListener('click', function(){ setExpanded(!expanded); });
  biLetters.addEventListener('click', function(e){
    var bt = e.target.closest('button'); if (!bt) return;
    letter = bt.getAttribute('data-l'); $$('button', biLetters).forEach(function(x){ x.classList.toggle('on', x === bt); }); applyBi();
  });
  applyBi();
  }

  function tcard(t){
    return '<a href="#" class="type rv" data-type="' + t.k + '"><span class="type-img"><img src="images/' + t.i + '" alt="" width="86" height="86" loading="lazy" /></span>' +
      '<span class="type-txt"><b>' + esc(t.n) + '</b><small>' + esc(t.s) + '</small></span></a>';
  }
    if ($('#type-grid')) $('#type-grid').innerHTML = TYPES.map(tcard).join('');

  function cardHtml(p){
    var media = p.tile ? '<div class="prod-img prod-tile tile-' + p.tile + '"><i>Ø</i><b>' + esc(p.line) + '</b><span>impianto compatibile</span></div>'
      : '<div class="prod-img"><img src="images/' + p.i + '" alt="" width="300" height="300" loading="lazy" /></div>';
    var opts = p.opts.map(function(o){
      return '<div class="opt-row"><span class="opt-l">' + esc(o.n) + '</span><div class="opt-v" role="group" aria-label="' + esc(o.n) + '">' +
        o.v.map(function(v){ return '<button type="button" class="opt" data-v="' + esc(v) + '" aria-pressed="false">' + esc(v) + '</button>'; }).join('') + '</div></div>';
    }).join('');
    return '<article class="prod rv" id="' + p.id + '" data-sku="' + p.sku + '"><span class="prod-tag">' + esc(p.tag) + '</span>' + (p.old ? '<span class="prod-sale">In offerta</span>' : '<span class="prod-stock">Disponibile</span>') + media +
      '<h3>' + esc(p.n) + '</h3><p class="prod-sku">Cod. <span class="sku-v">' + p.sku + '</span></p><div class="opts">' + opts + '</div>' +
      '<p class="prod-price"><b>' + eur(p.price) + '</b>' + (p.old ? '<s>' + eur(p.old) + '</s>' : '') + '<small>Iva esclusa</small></p>' +
      '<div class="prod-buy"><span class="qty"><button type="button" data-qty="-1" aria-label="Meno">−</button><b>1</b><button type="button" data-qty="1" aria-label="Più">+</button></span>' +
      '<button class="btn btn-orange" type="button" data-add="' + p.id + '" disabled>Scegli la misura</button></div></article>';
  }
  if ($('#prod-grid')) $('#prod-grid').innerHTML = PRODUCTS.map(cardHtml).join('');
  if ($('#offer-grid')) $('#offer-grid').innerHTML = OFFERS.map(cardHtml).join('');
  document.addEventListener('click', function(e){
    var o = e.target.closest('.opt');
    if (o){
      var card = o.closest('.prod'), row = o.closest('.opt-v');
      $$('.opt', row).forEach(function(x){ var on = x === o && !x.classList.contains('on'); x.classList.toggle('on', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      syncCard(card); return;
    }
    var qb = e.target.closest('[data-qty]');
    if (qb){ var q = $('.qty b', qb.parentNode); q.textContent = Math.max(1, Math.min(99, parseInt(q.textContent, 10) + parseInt(qb.getAttribute('data-qty'), 10))); }
  });
  function picked(card){ return $$('.opt-row', card).map(function(r){ var on = $('.opt.on', r); return on ? on.getAttribute('data-v') : null; }); }
  function syncCard(card){
    var p = ALL.filter(function(x){ return x.id === card.id; })[0], v = picked(card), ok = v.every(function(x){ return x; });
    $('.sku-v', card).textContent = p.sku + v.map(function(x){ return '-' + (x ? code(x) : '…'); }).join('');
    var b = $('[data-add]', card); b.disabled = !ok; b.innerHTML = ok ? '<i class="ph-bold ph-shopping-cart-simple" aria-hidden="true"></i>Aggiungi' : 'Scegli la misura';
  }

  // finder a tre passi: marca, connessione, componente. Connessioni indicative per le marche principali; le altre da catalogo.
  var CONN = { BL:['NC (Ø 3,3)','RC (Ø 4,1 / 4,8)'], BLX:['RB','WB'], TL:['NN (Ø 3,5)','RN (Ø 4,8)','WN (Ø 6,5)'], NA:['NP','RP','WP'], NR:['NP','RP','WP'], SV:['Ø 3,5','Ø 4,5','Ø 5,7'] };
  var CONN_DEF = ['Piattaforma stretta','Piattaforma standard','Piattaforma larga'];
  var fb = $('#finder-brand') || document.createElement('select'), fc = $('#finder-conn') || document.createElement('select'), ft = $('#finder-type') || document.createElement('select');
  BRANDS.forEach(function(b){ fb.insertAdjacentHTML('beforeend', '<option value="' + b.c + '">' + esc(bname(b)) + '</option>'); });
  function fill(sel, ph, items, valFn, txtFn){ sel.innerHTML = '<option value="">' + ph + '</option>' + items.map(function(x, i){ return '<option value="' + esc(valFn(x, i)) + '">' + esc(txtFn(x, i)) + '</option>'; }).join(''); }
  function stepState(){
    var sum = $('#finder-sum'), go = $('#finder-go'); if (!sum) return;
    $('#fs-conn').classList.toggle('is-off', !fb.value); fc.disabled = !fb.value;
    $('#fs-type').classList.toggle('is-off', !fc.value); ft.disabled = !fc.value;
    var done = fb.value && fc.value && ft.value; go.disabled = !done;
    if (done){
      var br = BRANDS.filter(function(b){ return b.c === fb.value; })[0], ty = TYPES.filter(function(t){ return t.k === ft.value; })[0], h = 0, key = fb.value + fc.value + ft.value;
      for (var i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) % 997;
      finderCount = 6 + h % 38;
      sum.innerHTML = '<b>' + esc(bname(br)) + ' · ' + esc(fc.value) + ' · ' + esc(ty.n) + '</b>: ' + finderCount + ' componenti disponibili';
    } else sum.textContent = !fb.value ? 'Scegli la tua marca per iniziare.' : !fc.value ? 'Ora scegli la connessione.' : 'Infine scegli il componente.';
  }
  var finderCount = 0;
  fb.addEventListener('change', function(){
    var l = CONN[fb.value] || CONN_DEF;
    fill(fc, fb.value ? 'Scegli la connessione' : 'Prima la marca', fb.value ? l : [], function(x){ return x; }, function(x){ return x; });
    fill(ft, 'Prima la connessione', [], null, null); stepState();
  });
  fc.addEventListener('change', function(){ fill(ft, fc.value ? 'Scegli il componente' : 'Prima la connessione', fc.value ? TYPES : [], function(t){ return t.k; }, function(t){ return t.n; }); stepState(); });
  ft.addEventListener('change', stepState);
  TYPES.forEach(function(t){});

  // ---------- navigazione verso un elemento con evidenza ----------
  function goTo(spec){
    var parts = spec.split(':'), kind = parts[0], key = parts[1], el = null, fallback = '#marche';
    if (kind === 'brand'){ el = $('.serie[data-brand="' + key + '"]') || $('.bl[data-brand="' + key + '"]') || $('.mline[data-brand="' + key + '"]'); fallback = '#marche'; if (el && el.classList.contains('mline') && el.closest('[hidden]')){ document.dispatchEvent(new CustomEvent('mk-reset', { detail: el })); } if (el && el.classList.contains('bl') && el.hidden){ letter = ''; biInput.value = ''; $$('button', biLetters).forEach(function(x){ x.classList.toggle('on', !x.getAttribute('data-l')); }); setExpanded(true); } }
    else if (kind === 'type'){ el = $('[data-type="' + key + '"]'); fallback = '#tipologie'; }
    else if (kind === 'prod'){ el = document.getElementById(key); fallback = '#prodotti'; }
    var target = el || $(fallback);
    if (!target){ window.location.href = HOME + fallback; return; }
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (el){ el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); }
  }
  document.addEventListener('click', function(e){
    var a = e.target.closest('[data-go]'); if (a){ e.preventDefault(); goTo(a.getAttribute('data-go')); closeMega(); closeMenu(); return; }
    var b = e.target.closest('.serie, .type, .bl'); if (b && !b.hasAttribute('data-ext')){ e.preventDefault(); goTo(b.hasAttribute('data-brand') ? 'brand:' + b.getAttribute('data-brand') : 'type:' + b.getAttribute('data-type')); }
  });
  if ($('#finder')) $('#finder').addEventListener('submit', function(e){
    e.preventDefault(); if (!ft.value) return;
    var n = $('#prod-note'); n.hidden = false;
    n.innerHTML = '<i class="ph-bold ph-info" aria-hidden="true"></i>Anteprima: nel catalogo qui compare l’elenco filtrato (' + finderCount + ' componenti) con tutte le misure. Nel mock-up vedi i componenti più richiesti.';
    $('#prodotti').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // ---------- ricerca ----------
  var si = $('#search-input'), sr = $('#search-results');
  function norm(t){ return String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function runSearch(){
    var q = norm(si.value.trim()); if (!q){ sr.hidden = true; sr.innerHTML = ''; return; }
    var b = BRANDS.filter(function(x){ return norm(bname(x) + ' ' + x.c + ' ' + x.s).indexOf(q) > -1; }).slice(0, 5);
    var t = TYPES.filter(function(x){ return norm(x.n + ' ' + x.s).indexOf(q) > -1; }).slice(0, 4);
    var p = ALL.filter(function(x){ return norm(x.n + ' ' + x.sku).indexOf(q) > -1; }).slice(0, 4);
    var h = '';
    if (b.length) h += '<div class="sr-group">Marche</div>' + b.map(function(x){ return '<button type="button" class="sr-item" data-go="brand:' + x.c + '">' + sup(x.n) + (x.l ? ' ' + esc(x.l) : '') + '<small>' + x.s + '</small></button>'; }).join('');
    if (t.length) h += '<div class="sr-group">Tipologie</div>' + t.map(function(x){ return '<button type="button" class="sr-item" data-go="type:' + x.k + '">' + esc(x.n) + '</button>'; }).join('');
    if (p.length) h += '<div class="sr-group">Codici e prodotti</div>' + p.map(function(x){ return '<button type="button" class="sr-item" data-go="prod:' + x.id + '">' + esc(x.n) + '<small>' + x.sku + '</small></button>'; }).join('');
    sr.innerHTML = h || '<div class="sr-empty">Nessun risultato. Prova con la marca (es. Straumann) o con un codice.</div>';
    sr.hidden = false;
  }
  si.addEventListener('input', runSearch);
  si.addEventListener('focus', runSearch);
  $('#search').addEventListener('submit', function(e){ e.preventDefault(); var f = $('.sr-item', sr); if (f) f.click(); });
  document.addEventListener('click', function(e){ if (!e.target.closest('#search')) sr.hidden = true; });
  sr.addEventListener('click', function(){ sr.hidden = true; });

  // ---------- menu del catalogo: stesse voci e sottovoci del sito attuale (www.protesicacompatibile.com) ----------
  var LIVE = 'https://www.protesicacompatibile.com';
  var MENU = [{"l":"Protesica compatibile","h":"","c":[{"l":"Alpha Bio Tec® Multineo®","h":"/categoria-compatibili/alpha-bio-tec-multineo/"},{"l":"Ankylos® C/X®","h":"/categoria-compatibili/ankylos-c-x/"},{"l":"Anthogyr® Axiom® BL","h":"/categoria-compatibili/anthogyr-axiom-bl/"},{"l":"Astratech Evolution®","h":"/categoria-compatibili/astratech-evolution/"},{"l":"Astratech TX® / Geass Mix/Extra","h":"/categoria-compatibili/astra/"},{"l":"Biotech® Dental Kontact®","h":"/categoria-compatibili/biotech-dental-kontact/"},{"l":"Biomet 3i® Certain","h":"/categoria-compatibili/biomet-3i/3i-certain/"},{"l":"Biomet 3i® EX Esterno / Geass Omny Classic","h":"/categoria-compatibili/biomet-3i/3i-ex-esterno/"},{"l":"BTI® Interno","h":"/categoria-compatibili/bti-interno/"},{"l":"Dental Tech®","h":"/categoria-compatibili/dental-tech/"},{"l":"DIO® UFII®","h":"/categoria-compatibili/dio-ufii/"},{"l":"Frialit Xive®","h":"/categoria-compatibili/xive/"},{"l":"Ghimas®","h":"/categoria-compatibili/ghimas/"},{"l":"IDI Evolution® comp. stone","h":"/categoria-compatibili/idi-evolution/"},{"l":"Megagen AnyRidge® / JD Icon Plus®","h":"/categoria-compatibili/megagen/"},{"l":"Megagen AnyOne","h":"/categoria-compatibili/megagen-any-one-megagen/"},{"l":"MIS® C1/V3 SP","h":"/categoria-compatibili/mis-c1-v3-sp/"},{"l":"Neobiotech® IS System","h":"/categoria-compatibili/neobiotech-is-system/"},{"l":"Neodent® Cono Morse®","h":"/categoria-compatibili/neodent-cono-morse/"},{"l":"Neodent® Grand Morse®","h":"/categoria-compatibili/neodent-grand-morse/"},{"l":"Nobel Active® / JD Icon®","h":"/categoria-compatibili/nobel-biocare/nobel-active/"},{"l":"Nobel Biocare – Branemark®","h":"/categoria-compatibili/nobel-biocare/branemark/"},{"l":"Nobel Biocare Replace®","h":"/categoria-compatibili/nobel-biocare/replace/"},{"l":"Neoss®","h":"/categoria-compatibili/neoss/"},{"l":"Phibo TSH®","h":"/categoria-compatibili/phibo-tsh/"},{"l":"Pitt-Easy®","h":"/categoria-compatibili/pitt-easy/"},{"l":"Sweden & Martina®","h":"/categoria-compatibili/sweden-e-martina/"},{"l":"Straumann® BLX","h":"/categoria-compatibili/straumann/blx/"},{"l":"Straumann® Bone level","h":"/categoria-compatibili/straumann/straumann-bone-level/"},{"l":"Straumann® Tissue Level / Geass Rock","h":"/categoria-compatibili/straumann/straumann-protesica/"},{"l":"Winsix®","h":"/categoria-compatibili/winsix/"},{"l":"Zimmer Screw-Vent® / JD Evolution® e Plus® /MIS","h":"/categoria-compatibili/zimmer-screw-vent/"}]},{"l":"Componenti Locator","h":"/categoria-compatibili/componenti-locator/","c":[{"l":"Locator","h":"/categoria-compatibili/componenti-locator/locator/","c":[{"l":"3I ESA EST","h":"/categoria-compatibili/componenti-locator/locator/locator-3i-esa-est/"},{"l":"Ankylos® C/X® Line","h":"/categoria-compatibili/componenti-locator/locator/ankylos-c-x-line-locator/"},{"l":"Astratech TX","h":"/categoria-compatibili/componenti-locator/locator/locator-astratech/"},{"l":"Biotech Dental Kontact","h":"/categoria-compatibili/componenti-locator/locator/biotech-dental-kontact-locator/"},{"l":"Branemark","h":"/categoria-compatibili/componenti-locator/locator/locator-branemark/"},{"l":"Certain","h":"/categoria-compatibili/componenti-locator/locator/locator-certain/"},{"l":"Frialit Xive","h":"/categoria-compatibili/componenti-locator/locator/locator-frialit-xive/"},{"l":"IDI Evolution","h":"/categoria-compatibili/componenti-locator/locator/locator-idi-evolution/"},{"l":"Megagen AnyOne","h":"/categoria-compatibili/componenti-locator/locator/megagen-any-one/"},{"l":"Megagen AnyRidge® / JD Icon®","h":"/categoria-compatibili/componenti-locator/locator/locator-megagen-any-ridge/"},{"l":"Mis® seven","h":"/categoria-compatibili/componenti-locator/locator/mis-seven/"},{"l":"Neodent Cono Morse","h":"/categoria-compatibili/componenti-locator/locator/neodent-cono-morse-locator/"},{"l":"Neodent Grand Morse","h":"/categoria-compatibili/componenti-locator/locator/locator-neodent-grand-morse/"},{"l":"Nobel Active","h":"/categoria-compatibili/componenti-locator/locator/locato-nobel-active/"},{"l":"Phibo","h":"/categoria-compatibili/componenti-locator/locator/locator-phibo/"},{"l":"Replace®","h":"/categoria-compatibili/componenti-locator/locator/replace-locator/"},{"l":"Sweden&Martina","h":"/categoria-compatibili/componenti-locator/locator/locator-swedenmartina/"},{"l":"Straumann BLX","h":"/categoria-compatibili/componenti-locator/locator/straumann-blx/"},{"l":"Straumann Bone Level","h":"/categoria-compatibili/componenti-locator/locator/locator-straumann-bone-level/"},{"l":"Straumann Tissue Level","h":"/categoria-compatibili/componenti-locator/locator/locator-straumann-tissue-level/"},{"l":"Zimmer Screw-Vent® / JD Evolution® e Plus® / MIS®","h":"/categoria-compatibili/componenti-locator/locator/locator-zimmer-screw-vent/"}]},{"l":"Set Locator","h":"/categoria-compatibili/componenti-locator/set-locator/"}]},{"l":"Prod. complementari e laboratorio","h":"","c":[{"l":"Prodotti Lasertech","h":"/categoria-compatibili/complementarilaboratorio/prodotti-lasertech/"},{"l":"Prodotti Rhein83®","h":"/categoria-compatibili/complementarilaboratorio/prodotti-rhein83/","c":[{"l":"Cappette OT CAP","h":"/categoria-compatibili/complementarilaboratorio/prodotti-rhein83/cappette-ot-cap/"},{"l":"Cappette OT Equator","h":"/categoria-compatibili/complementarilaboratorio/prodotti-rhein83/cappette-ot-equator/"},{"l":"Sphero Flex","h":"/categoria-compatibili/complementarilaboratorio/prodotti-rhein83/spero-flex/"},{"l":"OT Equator","h":"/categoria-compatibili/complementarilaboratorio/prodotti-rhein83/ot-equator/","c":[{"l":"Biomet 3i ESA EST","h":"/categoria-compatibili/complementarilaboratorio/prodotti-rhein83/ot-equator/biomet-3i-esa-est/"},{"l":"Branemark","h":"/categoria-compatibili/complementarilaboratorio/prodotti-rhein83/ot-equator/branemark-ot-equator/"},{"l":"Certain","h":"/categoria-compatibili/complementarilaboratorio/prodotti-rhein83/ot-equator/certain/"},{"l":"IDI Evolution Stone®","h":"/categoria-compatibili/complementarilaboratorio/prodotti-rhein83/ot-equator/idi-evolution-stone/"},{"l":"Megagen AnyRidge","h":"/categoria-compatibili/complementarilaboratorio/prodotti-rhein83/ot-equator/megagen-any-ridge/"},{"l":"Pitt-Easy","h":"/categoria-compatibili/complementarilaboratorio/prodotti-rhein83/ot-equator/pitt-easy-ot-equator/"},{"l":"Phibo","h":"/categoria-compatibili/complementarilaboratorio/prodotti-rhein83/ot-equator/phibo-tsh-ot-equator/"},{"l":"Straumann Bone Level","h":"/categoria-compatibili/complementarilaboratorio/prodotti-rhein83/ot-equator/straumann-bone-level-ot-equator/"},{"l":"Straumann Tissue Level","h":"/categoria-compatibili/complementarilaboratorio/prodotti-rhein83/ot-equator/straumann-tissue-level/"},{"l":"Sweden&Martina","h":"/categoria-compatibili/complementarilaboratorio/prodotti-rhein83/ot-equator/swedenmartina/"},{"l":"Zimmer Screw-Vent","h":"/categoria-compatibili/complementarilaboratorio/prodotti-rhein83/ot-equator/zimmer-screw-vent-ot-equator/"}]}]},{"l":"Viti di connessione","h":"/categoria-compatibili/viti-di-connessione/","c":[{"l":"Astratech TX viti","h":"/categoria-compatibili/viti-di-connessione/astratech-viti/"},{"l":"Biomet 3i Certain viti","h":"/categoria-compatibili/viti-di-connessione/biomet-3i-certain-viti/"},{"l":"Biomet 3i ESA EST viti","h":"/categoria-compatibili/viti-di-connessione/biomet-3i-esa-est-viti/"},{"l":"Bone Level viti","h":"/categoria-compatibili/viti-di-connessione/bone-level-viti/"},{"l":"Brånemark viti","h":"/categoria-compatibili/viti-di-connessione/branemark-viti/"},{"l":"IDI Evolution viti","h":"/categoria-compatibili/viti-di-connessione/idi-evolution-viti/"},{"l":"Megagen AnyRidge viti","h":"/categoria-compatibili/viti-di-connessione/megagen-any-ridge-viti/"},{"l":"Neodent Grand Morse viti","h":"/categoria-compatibili/viti-di-connessione/neodent-grand-morse-viti/"},{"l":"Nobel Active viti","h":"/categoria-compatibili/viti-di-connessione/nobel-active-viti/"},{"l":"Pitt Easy viti","h":"/categoria-compatibili/viti-di-connessione/pitt-easy-viti/"},{"l":"Straumann BLX viti","h":"/categoria-compatibili/viti-di-connessione/straumann-blx-viti/"},{"l":"Straumann Tissue Level Viti","h":"/categoria-compatibili/viti-di-connessione/straumann-tissue-level-viti-di-connessione/"},{"l":"Sweden&Martina Viti","h":"/categoria-compatibili/viti-di-connessione/swedenmartina-viti/"},{"l":"Winsix viti","h":"/categoria-compatibili/viti-di-connessione/winsix-viti/"},{"l":"Zimmer Viti","h":"/categoria-compatibili/viti-di-connessione/zimmer-viti/"}]},{"l":"Viti MUA","h":"/categoria-compatibili/complementarilaboratorio/viti-mua/","c":[{"l":"Viti MUA Biomet 3i","h":"/categoria-compatibili/complementarilaboratorio/viti-mua/viti-mua-biomet-3i/"},{"l":"Viti MUA Bone Level","h":"/categoria-compatibili/complementarilaboratorio/viti-mua/viti-mua-bone-level/"},{"l":"Viti MUA Branemark","h":"/categoria-compatibili/complementarilaboratorio/viti-mua/viti-mua-branemark/"},{"l":"Viti MUA Certain","h":"/categoria-compatibili/complementarilaboratorio/viti-mua/viti-mua-certain/"},{"l":"Viti MUA IDI Evolution","h":"/categoria-compatibili/complementarilaboratorio/viti-mua/viti-mua-idi-evolution/"},{"l":"Viti MUA Megagen AnyRidge","h":"/categoria-compatibili/complementarilaboratorio/viti-mua/viti-mua-megagen-any-ridge/"},{"l":"Viti MUA Nobel Biocare","h":"/categoria-compatibili/complementarilaboratorio/viti-mua/viti-nobel-biocare/"},{"l":"Viti MUA Sweden&Martina","h":"/categoria-compatibili/complementarilaboratorio/viti-mua/viti-mua-swedenmartina/"},{"l":"Viti MUA Tissue Level","h":"/categoria-compatibili/complementarilaboratorio/viti-mua/viti-mua-tissue-level/"},{"l":"Viti MUA Zimmer","h":"/categoria-compatibili/complementarilaboratorio/viti-mua/viti-mua-zimmer/"}]},{"l":"Viti di guarigione","h":""},{"l":"Kit per Implantologia","h":"/categoria-compatibili/strumentario/kit-per-implantologia/"},{"l":"CAD CAM","h":"/categoria-compatibili/cad-cam/","c":[{"l":"Ti Base","h":"/categoria-compatibili/cad-cam/ti-base/"},{"l":"Scan Body","h":"/categoria-compatibili/cad-cam/scan-body/"}]}]},{"l":"Strumentario/DPI prot.","h":"/categoria-compatibili/strumentario/","c":[{"l":"Cricchetti","h":"/categoria-compatibili/strumentario/cricchetti/"},{"l":"Driver","h":"/categoria-compatibili/strumentario/chiavi/"},{"l":"Filo per sutura","h":"/categoria-compatibili/sutura/"},{"l":"Frese","h":"/categoria-compatibili/strumentario/frese/"},{"l":"Manipolo – Contrangolo NSK","h":"/categoria-compatibili/strumentario/manipolo-contragolo-nsk/"},{"l":"Occhiali per screening","h":"/categoria-compatibili/strumentario/occhiali-per-screening/"},{"l":"Kit per Implantologia","h":"/categoria-compatibili/strumentario/kit-per-implantologia/"},{"l":"Scanner per lastre per imaging","h":"/categoria-compatibili/strumentario/scanner-per-lastre-per-imaging/"},{"l":"Strumentario chirurgico","h":"/categoria-compatibili/strumentario/strumentario-chirurgico/"},{"l":"Punte ablatore","h":"/categoria-compatibili/ablatore/"},{"l":"DPI protezioni e gel disinfettanti","h":"/categoria-compatibili/strumentario/dispositivi-protezione/protezioni-e-gel/"}]},{"l":"Bio materiali","h":"/categoria-compatibili/bio-materiali/","c":[{"l":"Membrane riassorbili in pericardio","h":"/categoria-compatibili/bio-materiali/membrane-riassorbili-in-pericardio/"},{"l":"Hydrogel collagenico","h":"/categoria-compatibili/bio-materiali/hydrogel-collagenico/"},{"l":"Sostituti ossei calcinati","h":"/categoria-compatibili/bio-materiali/sostituti-ossei-calcinati/"},{"l":"Sostituti ossei naturali e membrane","h":"/categoria-compatibili/bio-materiali/sostituti-ossei-naturali-e-membrane/"},{"l":"Sostituti ossei collagenici","h":"/categoria-compatibili/bio-materiali/sostituti-ossei-collagenici/"}]},{"l":"Impianti compatibili","h":"/categoria-compatibili/impianti-compatibili/","c":[{"l":"Mini Impianti comp. Intra-Lock","h":"/categoria-compatibili/mini-impianti/"},{"l":"Bronze impianto compatibile Dentaltech","h":"/categoria-compatibili/bronze-impianto-compatibile-dentaltech/"},{"l":"Giada One – comp. Sweden&Martina® Premium One®","h":"/categoria-compatibili/sweden-e-martina/giada-one-tipo-sweden-premium-one/"},{"l":"Giada One – comp. Sweden&Martina Shelta®","h":"/categoria-compatibili/sweden-e-martina/giada-one-shelta/"},{"l":"Silver impianto compatibile Straumann TL","h":"/categoria-compatibili/straumann/straumann-impianti/"},{"l":"Bone Level® Silver BL tipo Straumann Bone Level","h":"/categoria-compatibili/bone-level-tipo-straumann-bone-level/"},{"l":"Bone Level® Silver BLT Conical comp. Straumann Bone Level","h":"/categoria-compatibili/bone-level-silver-but-conical-comp/"},{"l":"Ruby GM tipo Neodent® Grand Morse®","h":"/categoria-compatibili/neodent-grand-morse/ruby-gm-tipo-neodent-grand-morse/"},{"l":"Iron / Iron-TG impianto compatibile Idi","h":"/categoria-compatibili/idi-evolution/impianto-dentale-idi-evolution-compatibile/"}]}];
  var SOL = [ ['Impianti Gold Evolution', '#'], ['Protocollo digitale CAD/CAM', '../chi-siamo/index.html#protocollo'], ['Librerie CAD gratuite', '#'], ['Produzione su misura', '#'], ['Chi siamo', '../chi-siamo/index.html'], ['Assistenza', '#assistenza'] ];
  MENU[0].pg = '../marche/index.html'; MENU[0].pgl = 'Vedi tutte le marche';
    // pagine nostre gia' rifatte (le altre linee restano sul sito attuale) e pagina "marca" con tutte le linee
  var LINEA = '../linea/index.html';
  var LK = { 'straumann/blx': 'blx', 'straumann/straumann-bone-level': 'bone-level', 'straumann/straumann-protesica': 'tissue-level' };
  function lkey(h){ return LK[h.replace(/\/$/, '').split('/').slice(-2).join('/')]; }
  function mhref(n){ if (!n.h) return '#'; var k = lkey(n.h); return k ? LINEA + '?linea=' + k : LIVE + n.h; }
  function parentOf(h){ var q = h.split('/').filter(Boolean); return q.length >= 3 ? '/' + q.slice(0, 2).join('/') + '/' : h; }
  function bhref(g, ls){ return g.s === 'straumann' ? LINEA : LIVE + parentOf(ls[0].h); }
  function mlink(n, label){ return '<a href="' + mhref(n) + '">' + esc(label || n.l) + '</a>'; }
  function mlist(items){ return '<ul>' + items.map(function(n){ return '<li>' + mlink(n) + (n.c ? mlist(n.c) : '') + '</li>'; }).join('') + '</ul>'; }
  // menu "Protesica compatibile": le linee della stessa marca sono racchiuse sotto la marca, apribili
  var BR = [
    { n:'Astratech®', s:'astra-tech', re:/^Astratech/, sub:['Evolution®', 'TX® / Geass Mix/Extra'] },
    { n:'Biomet 3i®', s:'biomet-3i', re:/^Biomet 3i/, sub:['Certain', 'EX Esterno / Geass Omny Classic'] },
    { n:'Megagen', s:'megagen', re:/^Megagen/, sub:['AnyRidge® / JD Icon Plus®', 'AnyOne'] },
    { n:'Neodent®', s:'neodent', re:/^Neodent/, sub:['Cono Morse®', 'Grand Morse®'] },
    { n:'Nobel Biocare', s:'nobel-biocare', re:/^Nobel/, sub:['Active® / JD Icon®', 'Brånemark®', 'Replace®'] },
    { n:'Straumann®', s:'straumann', re:/^Straumann/, sub:['BLX', 'Bone Level', 'Tissue Level / Geass Rock'] }
  ];
  function brandList(t){
    var done = {}, h = '<div class="mp-flat mp-brands"><ul>';
    t.c.forEach(function(n){
      var g = BR.filter(function(b){ return b.re.test(n.l); })[0];
      if (!g){ h += '<li>' + mlink(n) + '</li>'; return; }
      if (done[g.s]) return; done[g.s] = 1;
      var lines = t.c.filter(function(x){ return g.re.test(x.l); });
      h += '<li class="mb"><div class="mb-row"><a href="' + bhref(g, lines) + '">' + esc(g.n) + '</a>' +
        '<button type="button" class="mb-tg" aria-expanded="false" aria-label="Mostra le linee di ' + esc(g.n) + '">' + lines.length + ' linee</button></div>' +
        '<ul class="mb-sub" hidden>' + lines.map(function(x, i){ return '<li>' + mlink(x, g.sub[i]) + '</li>'; }).join('') +
        '<li class="mb-all"><a href="' + bhref(g, lines) + '">Tutti i componenti ' + esc(g.n) + '<i class="ph-bold ph-arrow-right" aria-hidden="true"></i></a></li></ul></li>';
    });
    return h + '</ul></div>';
  }
  function tg(l){ return '<button type="button" class="mp-tg" aria-expanded="false" aria-label="Mostra le voci di ' + esc(l) + '"></button>'; }
  function mpanel(t){
    var kids = t.c || [], groups = kids.filter(function(k){ return k.c && k.c.length; }), singles = kids.filter(function(k){ return !(k.c && k.c.length); }), h = '';
    if (t === MENU[0]) h = brandList(t);
    else if (!groups.length) h = '<div class="mp-flat">' + mlist(singles) + '</div>';
    else {
      groups.forEach(function(g){ h += '<div class="mp-group' + (g.c.length > 12 ? ' mp-wide' : '') + '"><div class="mp-title">' + mlink(g) + tg(g.l) + '</div>' + mlist(g.c) + '</div>'; });
      if (singles.length) h += '<div class="mp-group"><div class="mp-title"><span>Altri prodotti</span>' + tg('Altri prodotti') + '</div>' + mlist(singles) + '</div>';
    }
    if (t.pg) h += '<a class="mp-all" href="' + t.pg + '">' + esc(t.pgl) + '<i class="ph-bold ph-arrow-right" aria-hidden="true"></i></a>';
    if (t.h) h += '<a class="mp-all" href="' + LIVE + t.h + '">Vedi tutto in ' + esc(t.l) + '<i class="ph-bold ph-arrow-right" aria-hidden="true"></i></a>';
    return h;
  }
  var nav = $('#main-nav');
  function navItem(label, i, inner){ return '<div class="nav-item"><button type="button" class="nav-top" aria-expanded="false" aria-controls="mp' + i + '">' + esc(label) + '<i class="ph-bold ph-caret-down caret" aria-hidden="true"></i></button><div class="mpanel" id="mp' + i + '" hidden><div class="mp-in">' + inner + '</div></div></div>'; }
  nav.innerHTML = MENU.map(function(t, i){ return navItem(t.l, i, mpanel(t)); }).join('') +
    navItem('Soluzioni', 'S', '<div class="mp-flat mp-sol"><ul>' + SOL.map(function(s){ return '<li><a href="' + s[1] + '">' + esc(s[0]) + '</a></li>'; }).join('') + '</ul></div>');
  var navTops = $$('.nav-top'), burger = $('#burger'), navRow = $('#nav-row');
  function closeMega(){ navTops.forEach(function(b){ b.setAttribute('aria-expanded', 'false'); b.nextElementSibling.hidden = true; }); }
  function openTop(b){ closeMega(); b.setAttribute('aria-expanded', 'true'); b.nextElementSibling.hidden = false; }
  function closeMenu(){ navRow.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); }
  navTops.forEach(function(b){ b.addEventListener('click', function(e){ e.stopPropagation(); var open = b.getAttribute('aria-expanded') === 'true'; closeMega(); if (!open) openTop(b); }); });
  var hoverOK = window.matchMedia('(hover:hover) and (pointer:fine) and (min-width:1201px)'), hT;
  $$('.nav-item').forEach(function(it){
    it.addEventListener('mouseenter', function(){ if (!hoverOK.matches) return; clearTimeout(hT); hT = setTimeout(function(){ openTop($('.nav-top', it)); }, 90); });
    it.addEventListener('mouseleave', function(){ if (!hoverOK.matches) return; clearTimeout(hT); hT = setTimeout(closeMega, 220); });
  });
  nav.addEventListener('click', function(e){
    var mt = e.target.closest('.mb-tg'); if (mt){ var sb = mt.closest('.mb').querySelector('.mb-sub'), on2 = sb.hidden; sb.hidden = !on2; mt.setAttribute('aria-expanded', on2 ? 'true' : 'false'); return; }
    var t = e.target.closest('.mp-tg'); if (t){ var g = t.closest('.mp-group'), on = !g.classList.contains('is-open'); g.classList.toggle('is-open', on); t.setAttribute('aria-expanded', on ? 'true' : 'false'); return; }
    if (e.target.closest('.mpanel a')){ closeMega(); closeMenu(); }
  });
  document.addEventListener('click', function(e){ if (!e.target.closest('.nav-item')) closeMega(); });
  burger.addEventListener('click', function(){ var open = !navRow.classList.contains('is-open'); navRow.classList.toggle('is-open', open); burger.setAttribute('aria-expanded', open ? 'true' : 'false'); });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape'){ closeMega(); closeCart(); sr.hidden = true; closeLang(); } });

  // ---------- lingua del sito: stesse lingue del sito attuale (IT EN FR DE ES RU JA), tradotte con Google Traduttore ----------
  var LANGS = [ ['it', 'Italiano'], ['en', 'English'], ['fr', 'Français'], ['de', 'Deutsch'], ['es', 'Español'], ['ru', 'Русский'], ['zh-CN', '中文'], ['ja', '日本語'] ];
  var FLAGS = {
    it: '<svg viewBox="0 0 3 2"><rect width="1" height="2" fill="#009246"/><rect x="1" width="1" height="2" fill="#fff"/><rect x="2" width="1" height="2" fill="#CE2B37"/></svg>',
    fr: '<svg viewBox="0 0 3 2"><rect width="1" height="2" fill="#0055A4"/><rect x="1" width="1" height="2" fill="#fff"/><rect x="2" width="1" height="2" fill="#EF4135"/></svg>',
    de: '<svg viewBox="0 0 3 2"><rect width="3" height="2" fill="#FFCE00"/><rect width="3" height="1.34" fill="#DD0000"/><rect width="3" height=".67" fill="#000"/></svg>',
    es: '<svg viewBox="0 0 3 2"><rect width="3" height="2" fill="#AA151B"/><rect y=".5" width="3" height="1" fill="#F1BF00"/></svg>',
    ru: '<svg viewBox="0 0 3 2"><rect width="3" height="2" fill="#D52B1E"/><rect width="3" height="1.34" fill="#0039A6"/><rect width="3" height=".67" fill="#fff"/></svg>',
    'zh-CN': '<svg viewBox="0 0 3 2"><rect width="3" height="2" fill="#DE2910"/><path d="M.5 .2l.1.3h.3l-.25.18.1.3-.25-.2-.25.2.1-.3L.1.5h.3z" fill="#FFDE00"/></svg>',
    ja: '<svg viewBox="0 0 3 2"><rect width="3" height="2" fill="#fff"/><circle cx="1.5" cy="1" r=".6" fill="#BC002D"/></svg>',
    en: '<svg viewBox="0 0 60 40" preserveAspectRatio="none"><rect width="60" height="40" fill="#012169"/><path d="M0 0L60 40M60 0L0 40" stroke="#fff" stroke-width="8"/><path d="M0 0L60 40M60 0L0 40" stroke="#C8102E" stroke-width="3"/><path d="M30 0V40M0 20H60" stroke="#fff" stroke-width="13"/><path d="M30 0V40M0 20H60" stroke="#C8102E" stroke-width="8"/></svg>'
  };
  var langBtn = $('#lang-btn'), langList = $('#lang-list');
  function curLang(){ var m = document.cookie.match(/(?:^|; )googtrans=\/[a-zA-Z-]+\/([a-zA-Z-]+)/); return m ? m[1] : 'it'; }
  function paintLang(){
    var c = curLang(); $('#lang-flag').innerHTML = FLAGS[c] || FLAGS.it; $('#lang-code').textContent = c.toUpperCase();
    langList.innerHTML = LANGS.map(function(l){ return '<li role="none"><button type="button" role="option" data-lang="' + l[0] + '" aria-selected="' + (l[0] === c) + '"><span class="flag">' + FLAGS[l[0]] + '</span>' + l[1] + '</button></li>'; }).join('');
  }
  function closeLang(){ langList.hidden = true; langBtn.setAttribute('aria-expanded', 'false'); }
  function setCookie(v){ var d = location.hostname, past = 'Thu, 01 Jan 1970 00:00:00 GMT'; [ '', '; domain=' + d, '; domain=.' + d ].forEach(function(x){ document.cookie = 'googtrans=' + (v || '') + '; path=/' + x + (v ? '' : '; expires=' + past); }); }
  function loadGT(){
    if (window.__gt) return; window.__gt = 1;
    window.googleTranslateElementInit = function(){ new google.translate.TranslateElement({ pageLanguage: 'it', includedLanguages: 'it,en,fr,de,es,ru,zh-CN,ja', autoDisplay: false }, 'gt-el'); };
    var s = document.createElement('script'); s.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit'; document.head.appendChild(s);
  }
  langBtn.addEventListener('click', function(e){ e.stopPropagation(); var open = langList.hidden; langList.hidden = !open; langBtn.setAttribute('aria-expanded', open ? 'true' : 'false'); });
  langList.addEventListener('click', function(e){
    var b = e.target.closest('[data-lang]'); if (!b) return; var c = b.getAttribute('data-lang');
    setCookie(c === 'it' ? '' : '/it/' + c); location.reload();
  });
  document.addEventListener('click', function(e){ if (!e.target.closest('#lang')) closeLang(); });
  paintLang(); if (curLang() !== 'it') loadGT();

  var header = $('#top-stack');
  var lastY = 0;
  window.addEventListener('scroll', function(){
    var y = window.scrollY; header.classList.toggle('is-stuck', y > 4);
    if (window.innerWidth > 860 && Math.abs(y - lastY) > 6){
      var hide = y > lastY && y > 260;
      if (hide !== header.classList.contains('bar-hidden')) header.classList.toggle('bar-hidden', hide);
      lastY = y;
    }
    if (y < 120) header.classList.remove('bar-hidden');
  }, { passive: true });

  // ---------- carrello (anteprima) ----------
  var cart = [], cartEl = $('#cart'), scrim = $('#cart-scrim');
  try { cart = JSON.parse(localStorage.getItem('pc-cart2') || '[]'); } catch (e) { cart = []; }
  function save(){ try { localStorage.setItem('pc-cart2', JSON.stringify(cart)); } catch (e) {} }
  function find(id){ return ALL.concat(window.PC_EXTRA || []).filter(function(x){ return x.id === id; })[0]; }
  function render(){
    var n = 0, tot = 0;
    var rows = cart.filter(function(c){ return find(c.id); });
    rows.forEach(function(c){ n += c.q; tot += c.q * find(c.id).price; });
    $('#cart-count').textContent = n; $('#cart-head-count').textContent = '(' + n + ')'; $('#cart-total').textContent = eur(tot);
    $('#cart-body').innerHTML = rows.length ? rows.map(function(c){
      var p = find(c.id), thumb = p.tile ? '<span class="ci-ph tile-' + p.tile + '">Ø</span>' : '<img src="images/' + p.i + '" alt="" width="64" height="64" />';
      return '<div class="ci">' + thumb + '<div><b>' + esc(p.n) + '</b><small>' + esc(c.vars.join(' · ')) + '</small><small>Cod. ' + p.sku + c.vars.map(function(v){ return '-' + code(v); }).join('') + '</small>' +
        '<div class="ci-row"><div class="ci-qty"><button type="button" data-q="-1:' + esc(c.key) + '" aria-label="Meno">−</button><span>' + c.q + '</span><button type="button" data-q="1:' + esc(c.key) + '" aria-label="Più">+</button></div><span class="ci-price">' + eur(c.q * p.price) + '</span></div></div>' +
        '<button class="ci-rm" type="button" data-rm="' + esc(c.key) + '" aria-label="Rimuovi"><i class="ph-bold ph-trash" aria-hidden="true"></i></button></div>';
    }).join('') : '<div class="cart-empty"><i class="ph-bold ph-shopping-cart-simple" aria-hidden="true"></i>Il carrello è vuoto.<br>Aggiungi un componente dal catalogo.</div>';
  }
  function openCart(){ cartEl.classList.add('is-open'); cartEl.setAttribute('aria-hidden', 'false'); scrim.hidden = false; }
  function closeCart(){ cartEl.classList.remove('is-open'); cartEl.setAttribute('aria-hidden', 'true'); scrim.hidden = true; }
  $('#cart-btn').addEventListener('click', openCart); $('#cart-close').addEventListener('click', closeCart); scrim.addEventListener('click', closeCart);
  document.addEventListener('click', function(e){
    var add = e.target.closest('[data-add]');
    if (add){
      var card = add.closest('.prod'), id = add.getAttribute('data-add'), vars = picked(card), q = parseInt($('.qty b', card).textContent, 10) || 1, key = id + '|' + vars.join('|');
      var it = cart.filter(function(c){ return c.key === key; })[0]; if (it) it.q += q; else cart.push({ key: key, id: id, vars: vars, q: q });
      save(); render(); var cc = $('#cart-count'); cc.classList.add('pop'); setTimeout(function(){ cc.classList.remove('pop'); }, 260);
      var t = add.innerHTML; add.classList.add('added'); add.innerHTML = '<i class="ph-bold ph-check" aria-hidden="true"></i>Aggiunto'; setTimeout(function(){ add.classList.remove('added'); add.innerHTML = t; }, 1300);
      return;
    }
    var q2 = e.target.closest('[data-q]'); if (q2 && q2.closest('.ci')){ var sp = q2.getAttribute('data-q').split(':'), d = parseInt(sp[0], 10), k = sp.slice(1).join(':'); cart.forEach(function(c){ if (c.key === k) c.q = Math.max(1, c.q + d); }); save(); render(); return; }
    var rm = e.target.closest('[data-rm]'); if (rm){ cart = cart.filter(function(c){ return c.key !== rm.getAttribute('data-rm'); }); save(); render(); }
  });
  render();
  // API per la scheda prodotto: aggiunge un codice al carrello condiviso (stesso localStorage 'pc-cart2')
  window.PCCart = {
    add: function(id, q){
      q = Math.max(1, q | 0); var key = id + '|';
      var it = cart.filter(function(c){ return c.key === key; })[0]; if (it) it.q += q; else cart.push({ key: key, id: id, vars: [], q: q });
      save(); render(); var cc = $('#cart-count'); cc.classList.add('pop'); setTimeout(function(){ cc.classList.remove('pop'); }, 260);
    },
    open: openCart,
    count: function(){ return cart.reduce(function(n, c){ return n + c.q; }, 0); },
    total: function(){ return cart.reduce(function(t, c){ var p = find(c.id); return t + (p ? p.price * c.q : 0); }, 0); }
  };

  // ---------- newsletter ----------
  if ($('#news-form')) $('#news-form').addEventListener('submit', function(e){
    e.preventDefault(); var i = $('input', this);
    if (!i.value || i.value.indexOf('@') < 1){ i.focus(); return; }
    $('#news-ok').hidden = false; i.value = '';
  });

  // ---------- librerie CAD ----------
  var DLS = [ { n:'Exocad®', s:'Matematiche DentalCAD per linea' }, { n:'3Shape®', s:'File Dental System per linea' }, { n:'DentalWings®', s:'Librerie DWOS per linea' } ];
  var dlOpts = '<option value="">Scegli la linea implantare…</option>' + BRANDS.map(function(b){ return '<option>' + esc(bname(b)) + '</option>'; }).join('') + '<option>Tutta la libreria (.zip completo)</option>';
  if ($('#dl-grid')) $('#dl-grid').innerHTML = DLS.map(function(d){
    return '<div class="dl-card"><span class="dl-ico"><i class="ph-bold ph-download-simple" aria-hidden="true"></i></span><b>' + d.n + '</b><small>' + d.s + '</small>' +
      '<select aria-label="Linea implantare per ' + esc(d.n) + '">' + dlOpts + '</select><button class="btn btn-orange" type="button" disabled>Scarica</button></div>';
  }).join('');
  if ($('#dl-grid')) $$('.dl-card').forEach(function(c){
    var sel = $('select', c), bt = $('.btn', c);
    sel.addEventListener('change', function(){ bt.disabled = !sel.value; });
    bt.addEventListener('click', function(){ var t = bt.textContent; bt.textContent = 'Download in preparazione…'; bt.disabled = true; setTimeout(function(){ bt.textContent = t; bt.disabled = !sel.value; }, 1800); });
  });

  // ---------- domande frequenti ----------
  var FAQ = [
    { q:'I componenti sono originali o compatibili?', a:'Sono componenti compatibili, prodotti da Titanium Component S.r.l. e non componenti originali delle case madri. Rispettano le stesse geometrie di innesto e sono certificati come dispositivi medici secondo il regolamento MDR 2017/745.' },
    { q:'Quali marche di impianti sono coperte?', a:'Oltre 30 piattaforme implantari, tra cui Straumann®, Nobel Biocare®, Zimmer®, Sweden & Martina®, Astra Tech®, Megagen® e Neodent®. Il motore di ricerca in home ti indica subito i componenti disponibili per la tua piattaforma.' },
    { q:'In quanto tempo ricevo l’ordine?', a:'Gli articoli a magazzino partono da Milano con corriere espresso entro 24/48 ore. Per le lavorazioni custom su disegno o campione i tempi medi sono di 3-5 giorni lavorativi.' },
    { q:'Le librerie CAD sono davvero gratuite?', a:'Sì. Le librerie native per Exocad®, 3Shape® e DentalWings® sono scaricabili gratuitamente e senza costi di licenza, aggiornate costantemente per tutti i nostri monconi e Ti-Base compatibili.' },
    { q:'Posso richiedere un componente su misura?', a:'Sì, tramite il nostro reparto di prototipazione a Milano: inviaci un disegno CAD (.step/.stl) o un campione fisico e ti proponiamo uno studio di fattibilità gratuito.' },
    { q:'Come funziona l’Area B2B per laboratori e studi?', a:'Registrandoti all’Area B2B accedi a prezzi riservati con scaglioni quantità, fatturazione elettronica e uno storico ordini dedicato per il tuo laboratorio o studio.' }
  ];
  if ($('#faq-list')) $('#faq-list').innerHTML = FAQ.map(function(f, i){
    return '<div class="faq-item"><button type="button" class="faq-q" aria-expanded="false" aria-controls="fa' + i + '"><span>' + esc(f.q) + '</span><i class="ph-bold ph-plus" aria-hidden="true"></i></button><div class="faq-a" id="fa' + i + '" role="region"><div><p>' + esc(f.a) + '</p></div></div></div>';
  }).join('');
  if ($('#faq-list')) $('#faq-list').addEventListener('click', function(e){
    var q = e.target.closest('.faq-q'); if (!q) return;
    var open = q.getAttribute('aria-expanded') !== 'true';
    q.setAttribute('aria-expanded', open ? 'true' : 'false'); q.parentNode.classList.toggle('is-open', open);
  });

  // ---------- modulo contatti ----------
  if ($('#contact-form')) $('#contact-form').addEventListener('submit', function(e){
    e.preventDefault(); var em = $('input[name="email"]', this);
    if (!em.value || em.value.indexOf('@') < 1){ em.focus(); em.classList.add('bad'); return; }
    em.classList.remove('bad'); $('#contact-ok').hidden = false; this.reset();
  });

  // ---------- hero: le forme si fermano quando non sono visibili ----------
  var heroEl = $('.hero');
  if (heroEl && 'IntersectionObserver' in window){ new IntersectionObserver(function(en){ heroEl.classList.toggle('is-off', !en[0].isIntersecting); }).observe(heroEl); }

  // ---------- comparsa a scorrimento ----------
  var rvEls = $$('.sec-head, .why, .support-main, .news-in > *, .trust-in > div, .grp-title, .brand-index, .own-lines, .about > *, .gold-grid > *, .step, .libs-grid > *, .custom-photo, .cta-band, .custom-tiles li, .faq-item, .contact-grid > *, .teaser, .assist-in > *, .stat, .vcard, .split > *, .page-head > *').concat($$('.rv'));
  rvEls.forEach(function(el, i){ el.classList.add('rv'); el.style.transitionDelay = (Math.min(i % 8, 7) * 50) + 'ms'; });
  if ('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(en){ en.forEach(function(x){ if (x.isIntersecting){ x.target.classList.add('in'); io.unobserve(x.target); } }); }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    rvEls.forEach(function(el){ io.observe(el); });
  } else { rvEls.forEach(function(el){ el.classList.add('in'); }); }
})();
