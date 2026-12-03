/* Pagina linea: elenco di tutti i componenti di una linea, con filtri, ordinamento, scelta misura e carrello. Due layout (A griglia, B righe). */
(function(){
  'use strict';
  var L = window.PC_LINE; if (!L) return;
  function $(s, r){ return (r || document).querySelector(s); }
  function $$(s, r){ return [].slice.call((r || document).querySelectorAll(s)); }
  function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function eur(n){ return '€ ' + n.toFixed(2).replace('.', ','); }
  function img(i){ return 'images/' + i + '.webp'; }

  var TNAME = {}; L.tipi.forEach(function(t){ TNAME[t.k] = t.n; });
  var LN = {}; (L.lines || []).forEach(function(x){ LN[x.k] = x; });
  var BUCKETS = [['p1', 'Fino a 20 €', 0, 20], ['p2', 'Da 20 a 40 €', 20, 40], ['p3', 'Da 40 a 80 €', 40, 80], ['p4', 'Oltre 80 €', 80, 1e9], ['p0', 'Prezzo in scheda', -1, 0]];
  function detail(f){ return { href: '../scheda/index.html?p=' + f.p, ext: false }; }

  /* ---------- filtri: definizione ---------- */
  function price(v){ return v.s || v.p; }
  function bucket(v){ var p = price(v); if (!p) return 'p0'; for (var i = 0; i < 4; i++) if (p >= BUCKETS[i][2] && p < BUCKETS[i][3]) return BUCKETS[i][0]; return 'p4'; }
  function ver(v){ var o = []; if (v.a.rot) o.push(v.a.rot); if (v.a.cap) o.push(v.a.cap); return o; }
  var VF = {   /* faccette a livello di variante: k, etichetta, valori della variante */
    linea: { l: 'Linea', get: function(v){ return [v.l]; } },
    dia: { l: 'Diametro', get: function(v){ return v.a.dia ? [v.a.dia] : []; } },
    ang: { l: 'Angolazione', get: function(v){ return v.a.ang ? [v.a.ang] : []; } },
    ver: { l: 'Versione', get: ver },
    area: { l: 'Area', get: function(v){ return [v.ar]; } },
    prezzo: { l: 'Prezzo', get: function(v){ return [bucket(v)]; } },
    off: { l: 'Offerte', get: function(v){ return v.s ? ['1'] : []; } }
  };
  var ORDER = ['linea', 'tipo', 'dia', 'ang', 'ver', 'area', 'prezzo', 'off'];
  function allVals(k){
    var o = []; L.fams.forEach(function(f){ f.v.forEach(function(v){ VF[k].get(v).forEach(function(x){ if (o.indexOf(x) < 0) o.push(x); }); }); });
    if (k === 'dia' || k === 'ang') o.sort(function(a, b){ return a.length - b.length || (a < b ? -1 : 1); });
    if (k === 'prezzo') o = BUCKETS.map(function(b){ return b[0]; }).filter(function(b){ return o.indexOf(b) > -1; });
    return o;
  }
  var VALS = {}; Object.keys(VF).forEach(function(k){ VALS[k] = allVals(k); });
  VALS.linea = (L.lines || []).map(function(x){ return x.k; });
  function vlabel(k, x){ if (k === 'linea') return LN[x] ? LN[x].n : x; if (k === 'prezzo') return BUCKETS.filter(function(b){ return b[0] === x; })[0][1]; if (k === 'off') return 'In offerta'; return x; }

  /* ---------- logica di una lista ---------- */
  function Listing(root, mode){
    var st = { f: {}, q: '', sort: 'def', shown: mode === 'a' ? 12 : 10, sel: {}, qty: {}, open: false };
    ORDER.forEach(function(k){ st.f[k] = []; });
    var m = location.search.match(/[?&]tipo=(\w+)/); if (m && TNAME[m[1]]) st.f.tipo = [m[1]];
    var ml = location.search.match(/[?&]linea=([\w,-]+)/); if (ml) st.f.linea = ml[1].split(',').filter(function(x, i, a){ return LN[x] && a.indexOf(x) === i; });

    function vOk(v, skip){
      for (var k in VF){ if (k === skip) continue; var sel = st.f[k]; if (!sel.length) continue; var got = VF[k].get(v); if (!got.some(function(x){ return sel.indexOf(x) > -1; })) return false; }
      return true;
    }
    function qOk(f){ var q = st.q.trim().toLowerCase(); if (!q) return true; if (f.n.toLowerCase().indexOf(q) > -1 || TNAME[f.t].toLowerCase().indexOf(q) > -1) return true; return f.v.some(function(v){ return (v.sku || '').toLowerCase().indexOf(q) > -1; }); }
    function fOk(f, skip){
      if (skip !== 'tipo' && st.f.tipo.length && st.f.tipo.indexOf(f.t) < 0) return false;
      return qOk(f) && f.v.some(function(v){ return vOk(v, skip); });
    }
    function vis(f){ return f.v.filter(function(v){ return vOk(v); }); }
    function count(k, x){
      var n = 0;
      L.fams.forEach(function(f){
        if (!fOk(f, k)) return;
        if (k === 'tipo'){ if (f.t === x) n++; return; }
        if (f.v.some(function(v){ return vOk(v, k) && VF[k].get(v).indexOf(x) > -1; })) n++;
      });
      return n;
    }
    function list(){
      var r = L.fams.filter(function(f){ return fOk(f); });
      var pm = function(f){ var p = vis(f).map(price).filter(Boolean); return p.length ? Math.min.apply(null, p) : 1e9; };
      if (st.sort === 'asc') r.sort(function(a, b){ return pm(a) - pm(b); });
      else if (st.sort === 'desc') r.sort(function(a, b){ var x = pm(a), y = pm(b); return (y === 1e9 ? -1 : y) - (x === 1e9 ? -1 : x); });
      else if (st.sort === 'name') r.sort(function(a, b){ return a.n.localeCompare(b.n, 'it'); });
      else if (st.sort === 'off') r.sort(function(a, b){ return vis(b).filter(function(v){ return v.s; }).length - vis(a).filter(function(v){ return v.s; }).length; });
      return r;
    }
    /* selezione effettiva: scelta dell'utente, oppure l'unico valore rimasto tra le varianti visibili */
    function eff(f){
      var vs = vis(f), e = {}, u = st.sel[f.id] || {};
      f.at.forEach(function(a){
        var vals = []; vs.forEach(function(v){ var x = v.a[a.k]; if (x && vals.indexOf(x) < 0) vals.push(x); });
        if (u[a.k] && vals.indexOf(u[a.k]) > -1) e[a.k] = u[a.k]; else if (vals.length === 1) e[a.k] = vals[0];
      });
      return e;
    }
    function pick(f){ var e = eff(f); return vis(f).filter(function(v){ return f.at.every(function(a){ return !v.a[a.k] || v.a[a.k] === e[a.k]; }) && f.at.every(function(a){ return !!e[a.k]; }); })[0]; }
    function missingAttrs(f){ var e = eff(f); return f.at.filter(function(a){ return !e[a.k]; }); }
    function availVal(f, a, x){ var e = eff(f); return vis(f).some(function(v){ return v.a[a.k] === x && f.at.every(function(o){ return o.k === a.k || !e[o.k] || v.a[o.k] === e[o.k]; }); }); }

    function priceHtml(f, withRow){
      var v = pick(f), vs = vis(f);
      if (v){
        var p = price(v); if (!p) return '<b>Prezzo in scheda</b>';
        return (v.s ? '<s>' + eur(v.p) + '</s> ' : '') + '<b>' + eur(p) + '</b><small>Iva esclusa</small>';
      }
      var ps = vs.map(price).filter(Boolean); if (!ps.length) return '<b>Prezzo in scheda</b>';
      var lo = Math.min.apply(null, ps), hi = Math.max.apply(null, ps);
      return (lo !== hi ? '<span class="lc-from">da</span> ' : '') + '<b>' + eur(lo) + '</b><small>Iva esclusa</small>';
    }
    function chips(f){
      var e = eff(f);
      return f.at.map(function(a){
        var cur = e[a.k], many = a.v.length > 1;
        if (!many) return '';
        return '<div class="lc-grp ' + (mode === 'a' ? 'lc-og' : 'lrow-og') + '" data-g="' + f.id + '-' + a.k + '"><' + (mode === 'a' ? 'div class="lc-ol"' : 'span') + '>' + a.l + (mode === 'a' && cur ? ': <b>' + esc(cur) + '</b>' : '') + '</' + (mode === 'a' ? 'div' : 'span') + '><div class="lc-chips" role="radiogroup" aria-label="' + a.l + '">' + a.v.map(function(x){
          return '<button type="button" class="lc-chip" role="radio" aria-checked="' + (cur === x) + '"' + (availVal(f, a, x) ? '' : ' aria-disabled="true"') + ' data-vc="' + f.id + '|' + a.k + '|' + esc(x) + '">' + esc(x) + '</button>';
        }).join('') + '</div></div>';
      }).join('');
    }
    function addBtn(f){
      var vs = vis(f), purch = vs.some(function(v){ return v.sku && price(v); }), d = detail(f), miss = missingAttrs(f), v = pick(f);
      if (!purch) return '<a class="btn btn-line" href="' + d.href + '"' + (d.ext ? ' target="_blank" rel="noopener"' : '') + '>Vedi scheda</a>';
      if (miss.length) return '<button type="button" class="btn btn-orange is-incomplete" data-padd="' + f.id + '">Scegli ' + miss.map(function(a){ return a.l.toLowerCase(); }).join(' e ') + '</button>';
      if (!v || !v.sku || !price(v)) return '<a class="btn btn-line" href="' + d.href + '"' + (d.ext ? ' target="_blank" rel="noopener"' : '') + '>Vedi scheda</a>';
      var q = mode === 'b' ? (st.qty[f.id] || 1) : 1;
      return '<button type="button" class="btn btn-orange" data-padd="' + f.id + '"><i class="ph-bold ph-shopping-cart-simple" aria-hidden="true"></i>Aggiungi' + (mode === 'a' ? ' · ' + eur(price(v)) : (q > 1 ? ' · ' + eur(price(v) * q) : '')) + '</button>';
    }
    function badge(f){ return vis(f).some(function(v){ return v.s; }) ? '<span class="lc-badge">Offerta</span>' : ''; }
    function cardA(f){
      var d = detail(f), v = pick(f) || vis(f)[0];
      return '<article class="lc" data-f="' + f.id + '"><a class="lc-img" href="' + d.href + '"' + (d.ext ? ' target="_blank" rel="noopener"' : '') + ' tabindex="-1" aria-hidden="true"><img src="' + img(v.i) + '" alt="" width="400" height="400" loading="lazy">' + badge(f) + '</a><div class="lc-b"><span class="lc-t">' + esc(TNAME[f.t]) + '</span><h3><a href="' + d.href + '"' + (d.ext ? ' target="_blank" rel="noopener"' : '') + '>' + esc(f.n) + '</a></h3>' + chips(f) + '<div class="lc-pr">' + priceHtml(f) + '</div><div class="lc-act">' + addBtn(f) + '</div></div></article>';
    }
    function rowB(f){
      var d = detail(f), v = pick(f), vs = vis(f), v0 = v || vs[0], q = st.qty[f.id] || 1;
      return '<article class="lrow" data-f="' + f.id + '"><div class="lrow-img"><img src="' + img(v0.i) + '" alt="" width="76" height="76" loading="lazy"></div><div class="lrow-n"><small>' + esc(TNAME[f.t]) + (vs.some(function(x){ return x.s; }) ? ' · Offerta' : '') + '</small><b><a href="' + d.href + '"' + (d.ext ? ' target="_blank" rel="noopener"' : '') + '>' + esc(f.n) + '</a></b><span>' + (v && v.sku ? 'Cod. ' + esc(v.sku) : vs.length + (vs.length === 1 ? ' codice' : ' codici')) + '</span></div><div class="lrow-o">' + (chips(f) || '<span class="lc-ol">Misura unica</span>') + '</div><div class="lrow-p">' + priceHtml(f) + '</div><div class="lrow-a">' +
        (pick(f) && pick(f).sku && price(pick(f)) ? '<div class="pv-qty is-sm" role="group" aria-label="Quantità"><button type="button" data-qd="-1" data-f="' + f.id + '" aria-label="Meno">−</button><input class="pv-bin" data-f="' + f.id + '" type="text" inputmode="numeric" value="' + q + '" aria-label="Quantità"><button type="button" data-qd="1" data-f="' + f.id + '" aria-label="Più">+</button></div>' : '') + addBtn(f) + '</div></article>';
    }

    /* ---------- facce ---------- */
    function facets(){
      var h = '';
      ORDER.forEach(function(k){
        var vals = k === 'tipo' ? L.tipi.map(function(t){ return t.k; }) : VALS[k];
        if (!vals || (vals.length < 2 && k !== 'off' && k !== 'tipo')) return;
        var lab = k === 'tipo' ? 'Tipologia' : VF[k].l, open = (k === 'linea' || k === 'tipo' || k === 'dia' || st.f[k].length) ? ' open' : '';
        h += '<details class="lf-g"' + open + '><summary>' + lab + '</summary><ul>' + vals.map(function(x){
          var n = count(k, x), on = st.f[k].indexOf(x) > -1, txt = k === 'tipo' ? TNAME[x] : vlabel(k, x);
          var soon = k === 'linea' && LN[x] && !LN[x].ready;
          return '<li><label class="lf-o' + (!n && !on && !soon ? ' is-off' : '') + '"><input type="checkbox" data-fk="' + k + '" data-fv="' + esc(x) + '"' + (on ? ' checked' : '') + '><span>' + esc(txt) + '</span>' + (soon ? '<em class="lf-soon">in arrivo</em>' : '<em>' + n + '</em>') + '</label></li>';
        }).join('') + '</ul></details>';
      });
      return h;
    }
    function activeTags(){
      var t = [];
      ORDER.forEach(function(k){ st.f[k].forEach(function(x){ t.push('<span class="lr-tag">' + esc((k === 'tipo' ? TNAME[x] : vlabel(k, x))) + '<button type="button" data-rm="' + k + '|' + esc(x) + '" aria-label="Togli il filtro">×</button></span>'); }); });
      if (st.q.trim()) t.push('<span class="lr-tag">“' + esc(st.q.trim()) + '”<button type="button" data-rmq aria-label="Togli la ricerca">×</button></span>');
      return t.length ? t.join('') + '<button type="button" class="lr-clr" data-clear>Azzera tutto</button>' : '';
    }
    function nFilters(){ return ORDER.reduce(function(n, k){ return n + st.f[k].length; }, 0) + (st.q.trim() ? 1 : 0); }

    /* ---------- struttura ---------- */
    var sortSel = '<label class="lr-sort">Ordina per<select data-sort aria-label="Ordina i prodotti"><option value="def">Predefinito</option><option value="asc">Prezzo crescente</option><option value="desc">Prezzo decrescente</option><option value="name">Nome A–Z</option><option value="off">In offerta prima</option></select></label>';
    var search = '<div class="lf-q"><i class="ph-bold ph-magnifying-glass" aria-hidden="true"></i><input type="search" data-q placeholder="Cerca in ' + esc(L.brand.short) + ': nome o codice" aria-label="Cerca nella linea"></div>';
    var drawer = document.createElement('div'); drawer.className = 'ln-drawer'; drawer.setAttribute('role', 'dialog'); drawer.setAttribute('aria-label', 'Filtri'); drawer.setAttribute('aria-hidden', 'true');
    drawer.innerHTML = '<div class="ln-dh"><h3>Filtri</h3><button type="button" data-dclose aria-label="Chiudi">✕</button></div><div class="ln-db"><div class="lf js-facets"></div></div><div class="ln-df"><button type="button" class="btn btn-line" data-clear>Azzera</button><button type="button" class="btn btn-orange" data-dclose><span class="js-dcount">Mostra i prodotti</span></button></div>';
    var scrim = document.createElement('div'); scrim.className = 'ln-scrim'; scrim.hidden = true;
    document.body.appendChild(drawer); document.body.appendChild(scrim);
    var fbtn = '<button type="button" class="lr-fbtn" data-dopen><i class="ph-bold ph-sliders-horizontal" aria-hidden="true"></i>Filtri <span class="js-fn"></span></button>';

    if (mode === 'a'){
      root.innerHTML = '<div class="la-grid"><aside class="la-side" aria-label="Filtri"><div class="lf"><div class="lf-q-wrap" style="margin-bottom:12px">' + search + '</div><div class="js-facets lf"></div></div></aside><div class="la-main"><div class="lr-bar"><span class="lr-count js-count" role="status" aria-live="polite"></span><div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">' + fbtn + sortSel + '</div></div><div class="lr-act js-act"></div><div class="js-res"></div></div></div>';
    } else {
      root.innerHTML = '<div class="lb-top"><div class="lb-tipi js-tipi" role="group" aria-label="Tipologia"></div><div class="lb-tools">' + search + fbtn + sortSel + '</div></div><div class="lr-bar"><span class="lr-count js-count" role="status" aria-live="polite"></span></div><div class="lr-act js-act"></div><div class="js-res"></div>';
    }

    function syncUrl(){ try { var p = []; if (st.f.linea.length) p.push('linea=' + st.f.linea.join(',')); if (st.f.tipo.length === 1) p.push('tipo=' + st.f.tipo[0]); history.replaceState(null, '', location.pathname + (p.length ? '?' + p.join('&') : '') + location.hash); } catch (x) {} }
    function render(focus){
      syncUrl();
      var r = list(), codes = r.reduce(function(n, f){ return n + vis(f).length; }, 0);
      $$('.js-facets', root).concat($$('.js-facets', drawer)).forEach(function(el){ el.innerHTML = facets(); });
      var tp = $('.js-tipi', root); if (tp) tp.innerHTML = '<button type="button" class="lb-tipo" aria-pressed="' + (!st.f.tipo.length) + '" data-tipo="">Tutte <em>' + r.length + '</em></button>' + L.tipi.map(function(t){ var n = count('tipo', t.k); return '<button type="button" class="lb-tipo" aria-pressed="' + (st.f.tipo.indexOf(t.k) > -1) + '" data-tipo="' + t.k + '"' + (!n && st.f.tipo.indexOf(t.k) < 0 ? ' style="opacity:.45"' : '') + '>' + esc(t.n) + ' <em>' + n + '</em></button>'; }).join('');
      $('.js-count', root).innerHTML = '<b>' + r.length + '</b> ' + (r.length === 1 ? 'prodotto' : 'prodotti') + ' · ' + codes + ' codici';
      $('.js-act', root).innerHTML = activeTags();
      var nf = nFilters(); $$('.js-fn', root).forEach(function(el){ el.textContent = nf ? '(' + nf + ')' : ''; });
      var dc = $('.js-dcount', drawer); dc.textContent = 'Mostra ' + r.length + (r.length === 1 ? ' prodotto' : ' prodotti');
      var res = $('.js-res', root);
      var soonL = st.f.linea.filter(function(x){ return LN[x] && !LN[x].ready; });
      if (!r.length && soonL.length){
        res.innerHTML = '<div class="lc-empty" role="status"><i class="ph-bold ph-hourglass-medium" aria-hidden="true"></i><p><b>I componenti ' + soonL.map(function(x){ return esc(LN[x].n); }).join(' e ') + ' arrivano a breve su questa pagina.</b></p><p>Nel frattempo li trovi sul sito attuale:</p><p>' + soonL.map(function(x){ return '<a class="btn btn-line" href="' + LN[x].live + '" rel="noopener">' + esc(LN[x].n) + '<i class="ph-bold ph-arrow-up-right" aria-hidden="true"></i></a>'; }).join(' ') + '</p><button type="button" class="btn btn-orange" data-clear>Azzera i filtri</button></div>';
      } else if (!r.length){
        res.innerHTML = '<div class="lc-empty" role="status"><i class="ph-bold ph-funnel-x" aria-hidden="true"></i><p><b>Nessun prodotto con questi filtri.</b></p><p>Togli un filtro o chiedi a un tecnico: <a href="tel:+390241408593"><b>02 41408593</b></a>.</p><button type="button" class="btn btn-orange" data-clear>Azzera i filtri</button></div>';
      } else {
        var sh = r.slice(0, st.shown);
        res.innerHTML = (mode === 'a' ? '<div class="lc-grid">' + sh.map(cardA).join('') + '</div>' : '<div class="lb-list">' + sh.map(rowB).join('') + '</div>') +
          (r.length > st.shown ? '<div class="lc-more"><div class="lc-prog" aria-hidden="true"><i style="width:' + Math.round(sh.length / r.length * 100) + '%"></i></div><p class="lr-count">Ne vedi ' + sh.length + ' su ' + r.length + '</p><button type="button" class="btn btn-line btn-lg" data-more>Mostra altri ' + Math.min(r.length - st.shown, mode === 'a' ? 12 : 10) + '</button></div>' : '');
      }
      if (focus){ var el = $(focus, root) || $(focus, drawer); if (el) el.focus({ preventScroll: true }); }
    }

    /* ---------- eventi ---------- */
    function addFrom(id, btn){
      var f = L.fams.filter(function(x){ return x.id === id; })[0], miss = missingAttrs(f), v = pick(f);
      if (miss.length){
        $$('[data-g^="' + id + '-"]', root).forEach(function(g){ var k = g.getAttribute('data-g').split('-')[1]; if (miss.some(function(a){ return a.k === k; })){ g.classList.remove('is-err'); void g.offsetWidth; g.classList.add('is-err'); } });
        var row = btn.closest('.lrow'); if (row){ row.classList.add('is-err'); setTimeout(function(){ row.classList.remove('is-err'); }, 1400); }
        window.PCToast && window.PCToast('Scegli ' + miss.map(function(a){ return a.l.toLowerCase(); }).join(' e ') + ' per aggiungere al carrello.', false, true);
        return;
      }
      var q = mode === 'b' ? (st.qty[id] || 1) : 1;
      window.PCCart.add(v.sku, q);
      window.PCToast && window.PCToast(q + ' × <b>' + esc(f.n + ' ' + f.at.map(function(a){ return v.a[a.k]; }).filter(Boolean).join(' ')) + '</b> aggiunto al carrello', true);
      var t = btn.innerHTML; btn.classList.add('added'); btn.innerHTML = '<i class="ph-bold ph-check" aria-hidden="true"></i>Aggiunto'; setTimeout(function(){ btn.classList.remove('added'); btn.innerHTML = t; }, 1300);
    }
    function openD(o){ st.open = o; drawer.classList.toggle('is-open', o); drawer.setAttribute('aria-hidden', o ? 'false' : 'true'); scrim.hidden = !o; }
    function handle(e){
      var t = e.target, el;
      if ((el = t.closest('[data-vc]'))){ if (el.getAttribute('aria-disabled') === 'true') return; var p = el.getAttribute('data-vc').split('|'); (st.sel[p[0]] = st.sel[p[0]] || {})[p[1]] = p[2]; st.sel[p[0]]._t = 1; return render('[data-vc="' + el.getAttribute('data-vc') + '"]'); }
      if ((el = t.closest('[data-padd]'))) return addFrom(el.getAttribute('data-padd'), el);
      if ((el = t.closest('[data-qd]'))){ var id = el.getAttribute('data-f'); st.qty[id] = Math.max(1, Math.min(999, (st.qty[id] || 1) + parseInt(el.getAttribute('data-qd'), 10))); return render('[data-qd="' + el.getAttribute('data-qd') + '"][data-f="' + id + '"]'); }
      if ((el = t.closest('[data-tipo]'))){ var k = el.getAttribute('data-tipo'); st.f.tipo = k ? [k] : []; st.shown = mode === 'a' ? 12 : 10; return render(); }
      if ((el = t.closest('[data-rm]'))){ var q = el.getAttribute('data-rm').split('|'); st.f[q[0]] = st.f[q[0]].filter(function(x){ return x !== q[1]; }); return render(); }
      if (t.closest('[data-rmq]')){ st.q = ''; $$('[data-q]', root).forEach(function(i){ i.value = ''; }); return render(); }
      if (t.closest('[data-clear]')){ ORDER.forEach(function(k){ st.f[k] = []; }); st.q = ''; $$('[data-q]', root).forEach(function(i){ i.value = ''; }); st.shown = mode === 'a' ? 12 : 10; return render(); }
      if (t.closest('[data-more]')){ st.shown += mode === 'a' ? 12 : 10; return render(); }
      if (t.closest('[data-dopen]')) return openD(true);
    }
    root.addEventListener('click', handle);
    drawer.addEventListener('click', function(e){ if (e.target.closest('[data-dclose]')) return openD(false); if (e.target.closest('[data-clear]')) return handle(e); });
    scrim.addEventListener('click', function(){ openD(false); });
    document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && st.open) openD(false); });
    function onFacet(e){
      var c = e.target.closest && e.target.closest('input[data-fk]'); if (!c) return;
      var k = c.getAttribute('data-fk'), x = c.getAttribute('data-fv'), a = st.f[k], i = a.indexOf(x);
      if (c.checked && i < 0) a.push(x); else if (!c.checked && i > -1) a.splice(i, 1);
      st.shown = mode === 'a' ? 12 : 10; render('input[data-fk="' + k + '"][data-fv="' + x.replace(/"/g, '\\"') + '"]');
    }
    root.addEventListener('change', function(e){ onFacet(e); if (e.target.matches('[data-sort]')){ st.sort = e.target.value; st.shown = mode === 'a' ? 12 : 10; render(); } });
    drawer.addEventListener('change', onFacet);
    var tm; root.addEventListener('input', function(e){
      if (e.target.matches('[data-q]')){ clearTimeout(tm); var v = e.target.value; tm = setTimeout(function(){ st.q = v; st.shown = mode === 'a' ? 12 : 10; render(); }, 160); }
      else if (e.target.classList.contains('pv-bin')){ var id = e.target.getAttribute('data-f'); st.qty[id] = Math.max(1, Math.min(999, parseInt(e.target.value.replace(/\D/g, ''), 10) || 1)); var btn = e.target.closest('.lrow').querySelector('[data-padd]'); if (btn && !btn.classList.contains('is-incomplete')){ var f = L.fams.filter(function(x){ return x.id === id; })[0], v = pick(f); btn.innerHTML = '<i class="ph-bold ph-shopping-cart-simple" aria-hidden="true"></i>Aggiungi' + (st.qty[id] > 1 ? ' · ' + eur(price(v) * st.qty[id]) : ''); } }
    });
    render();
  }

  /* ---------- toast condiviso ---------- */
  var toastEl = $('#pv-toast'), toastT;
  window.PCToast = function(html, withCart, warn){
    clearTimeout(toastT);
    toastEl.innerHTML = '<i class="ph-bold ' + (warn ? 'ph-warning-circle' : 'ph-check-circle') + '"></i><span>' + html + '</span>' + (withCart ? '<button type="button" class="pri" data-opencart>Vedi carrello</button>' : '') + '<button type="button" data-toastx>' + (withCart ? 'Continua' : 'Ok') + '</button>';
    toastEl.classList.add('is-on'); toastT = setTimeout(function(){ toastEl.classList.remove('is-on'); }, warn ? 3500 : 6000);
  };
  document.addEventListener('click', function(e){
    if (e.target.closest('[data-opencart]')){ toastEl.classList.remove('is-on'); if (window.PCCart) window.PCCart.open(); }
    if (e.target.closest('[data-toastx]')) toastEl.classList.remove('is-on');
  });

  function place(){ var st = $('#top-stack'), hd = $('#site-header'), b = Math.max(st ? st.getBoundingClientRect().bottom : 0, hd ? hd.getBoundingClientRect().bottom : 0); document.documentElement.style.setProperty('--stack-b', Math.max(0, Math.round(b)) + 'px'); }
  window.addEventListener('scroll', place, { passive: true }); window.addEventListener('resize', place); place(); setTimeout(place, 400);

  $('#ln-codes').textContent = L.line.codes; $('#ln-fams').textContent = L.fams.length; $('#ln-tipi').textContent = L.tipi.length; $('#ln-lines').textContent = L.lines.length;
  Listing($('#la-root'), 'a');
  document.title = 'Componenti compatibili ' + L.brand.name + ' | Protesica Compatibile';
})();
