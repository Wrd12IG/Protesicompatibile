/* Scheda prodotto: 3 layout (A classica, B ordine rapido, C configuratore) sugli stessi dati e sullo stesso carrello. */
(function(){
  'use strict';
  var D = window.PC_DATA; if (!D) return;
  var PR = D.PRODUCTS, EX = D.EXTRAS;
  function $(s, r){ return (r || document).querySelector(s); }
  function $$(s, r){ return [].slice.call((r || document).querySelectorAll(s)); }
  function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function eur(n){ return '€ ' + n.toFixed(2).replace('.', ','); }
  function src(i){ return D.IMG + i + '.webp'; }

  var q0 = (location.search.match(/[?&]p=([\w-]+)/) || [])[1];
  var S = { pid: PR[q0] ? q0 : 'moncone', a: {}, c: {}, qa: 1, qc: 1, ga: 0, gc: 0, step: 0, tab: 'desc', bq: {}, bf: {}, bs: '', view: 'all' };
  function P(){ return PR[S.pid]; }
  function resetSel(){
    S.a = {}; S.c = {}; S.qa = 1; S.qc = 1; S.ga = 0; S.gc = 0; S.step = 0; S.bq = {}; S.bf = {}; S.bs = '';
    P().attrs.forEach(function(at){ if (at.v.length === 1){ S.a[at.k] = at.v[0]; S.c[at.k] = at.v[0]; } });
  }

  /* ---------- logica varianti ---------- */
  function findVar(sel){ var p = P(); return p.variants.filter(function(v){ return p.attrs.every(function(at){ return v.a[at.k] === sel[at.k]; }); })[0]; }
  function firstMatch(sel){ var p = P(); return p.variants.filter(function(v){ return p.attrs.every(function(at){ return !sel[at.k] || v.a[at.k] === sel[at.k]; }); })[0]; }
  function missing(sel){ return P().attrs.filter(function(at){ return !sel[at.k]; }); }
  function imgList(){ var o = []; P().variants.forEach(function(v){ if (o.indexOf(v.img) < 0) o.push(v.img); }); return o; }
  function avail(sel, k, val){ var p = P(); return p.variants.some(function(v){ return v.a[k] === val && p.attrs.every(function(at){ return at.k === k || !sel[at.k] || v.a[at.k] === sel[at.k]; }); }); }
  function priced(){ return P().variants.filter(function(v){ return v.price > 0; }); }
  function minPrice(){ var a = priced(); return a.length ? Math.min.apply(null, a.map(function(v){ return v.price; })) : 0; }
  function samePrice(){ var a = priced(); return a.length > 0 && a.every(function(v){ return v.price === a[0].price; }); }
  function buyable(v){ return !!(v && v.sku && v.price > 0); }
  function anyBuyable(){ return P().variants.some(buyable); }
  function priceText(){
    var v = findVar(S.c); if (v) return buyable(v) ? eur(v.price * S.qc) : 'Prezzo su richiesta';
    if (!anyBuyable()) return 'Prezzo su richiesta';
    return (samePrice() ? '' : 'da ') + eur(minPrice());
  }
  function syncGal(who){ var m = firstMatch(S[who]); if (m) S['g' + who] = imgList().indexOf(m.img); }

  /* ---------- pezzi di HTML condivisi ---------- */
  function chipInner(at, v){
    return (at.dot && at.dot[v] ? '<i class="pv-dot" style="background:' + at.dot[v] + '"></i>' : '') + esc(D.val(at, v)) + (at.hint && at.hint[v] ? ' <small>' + at.hint[v] + '</small>' : '');
  }
  function groups(who){
    var p = P(), sel = S[who];
    return p.attrs.map(function(at){
      if (at.v.length === 1) return '<div class="pv-grp"><div class="pv-lab"><span>' + at.l + '</span></div><span class="pv-fixed">' + chipInner(at, at.v[0]) + '</span></div>';
      var cur = sel[at.k];
      return '<div class="pv-grp" data-grp="' + who + '-' + at.k + '"><div class="pv-lab"><span id="lb-' + who + at.k + '">' + at.l + '</span><b>' + (cur ? esc(D.val(at, cur)) : '') + '</b></div>' +
        '<div class="pv-chips" role="radiogroup" aria-labelledby="lb-' + who + at.k + '">' + at.v.map(function(v){
          return '<button type="button" class="pv-chip" role="radio" aria-checked="' + (cur === v) + '"' + (avail(sel, at.k, v) ? '' : ' aria-disabled="true"') + ' data-chip="' + who + '" data-k="' + at.k + '" data-v="' + esc(v) + '">' + chipInner(at, v) + '</button>';
        }).join('') + '</div></div>';
    }).join('');
  }
  function priceHtml(sel){
    var v = findVar(sel);
    if (v){
      if (!buyable(v)) return '<b>Prezzo su richiesta</b>';
      return (v.old ? '<s class="pv-old">' + eur(v.old) + '</s>' : '') + '<b>' + eur(v.price) + '</b><small>Iva esclusa, per pezzo</small>' + (v.old ? '<span class="pv-sale">Offerta</span>' : '');
    }
    if (!anyBuyable()) return '<b>Prezzo su richiesta</b>';
    var off = priced().some(function(x){ return x.old; });
    if (samePrice()) return '<b>' + eur(priced()[0].price) + '</b><small>Iva esclusa, per pezzo</small>' + (off ? '<span class="pv-sale">Offerta</span>' : '');
    return '<span class="pv-from">da</span><b>' + eur(minPrice()) + '</b><small>Iva esclusa, per pezzo</small>' + (off ? '<span class="pv-sale">Offerte su alcune misure</span>' : '');
  }
  function ctaLabel(who){
    var sel = S[who], m = missing(sel);
    if (m.length) return 'Scegli ' + m.map(function(a){ return a.l.toLowerCase(); }).join(' e ');
    var fv = findVar(sel); if (!buyable(fv)) return 'Richiedi prezzo e disponibilità';
    return 'Aggiungi al carrello <span class="pv-addtot">· ' + eur(fv.price * S['q' + who]) + '</span>';
  }
  function qtyBlock(who){
    return '<div class="pv-qty" role="group" aria-label="Quantità"><button type="button" data-qd="-1" data-who="' + who + '" aria-label="Meno">−</button>' +
      '<input class="pv-qin" data-who="' + who + '" type="text" inputmode="numeric" value="' + S['q' + who] + '" aria-label="Quantità"><button type="button" data-qd="1" data-who="' + who + '" aria-label="Più">+</button></div>';
  }
  function quick(who){ return '<div class="pv-quick" aria-label="Quantità rapide">' + [1, 5, 10].map(function(n){ return '<button type="button" data-qset="' + n + '" data-who="' + who + '">' + n + ' pz</button>'; }).join('') + '</div>'; }
  function trust(){
    return '<ul class="pv-trust">' +
      '<li><i class="ph-bold ph-truck"></i><span><b>Spedizione in 24h</b>Spedizioni rapide in tutta Italia</span></li>' +
      '<li><i class="ph-bold ph-headset"></i><span><b>Un tecnico ti risponde</b><a href="' + D.PHONE_HREF + '">' + D.PHONE + '</a></span></li>' +
      '<li><i class="ph-bold ph-seal-check"></i><span><b>Compatibilità dichiarata</b>' + esc(P().compat) + '</span></li>' +
      '<li><i class="ph-bold ph-factory"></i><span><b>Prodotto da Titanium Component</b>Parte di Titanium Group</span></li></ul>';
  }
  function compat(){
    var p = P();
    return '<div class="pv-compat"><i class="ph-bold ph-check-circle"></i>Compatibile con ' + esc(p.compat) + '</div>';
  }
  function metaHtml(who){
    var v = findVar(S[who]), p = P();
    return '<div class="pv-meta"><span>Codice <b>' + (v ? (v.sku || 'su richiesta') : (p.variants.length > 1 ? 'scegli la misura' : (p.variants[0].sku || 'su richiesta'))) + '</b></span><span>' + esc(p.area) + '</span></div>';
  }
  function prov(){ return '<span class="pv-prov" title="Da confermare con il cliente">da confermare</span>'; }

  function specsRows(){
    var p = P(), sel = S.a, rows = [];
    rows.push(['Compatibilità', esc(p.compat)]);
    p.attrs.forEach(function(at){ rows.push([at.l, at.v.map(function(v){ return esc(D.val(at, v)) + (at.hint && at.hint[v] ? ' (' + at.hint[v] + ')' : ''); }).join(' · ')]); });
    rows.push(['Codici', p.variants.map(function(v){ return v.sku; }).filter(Boolean).join(', ') || 'Su richiesta']);
    rows.push(['Linea', esc(p.area)]);
    rows.push(['Materiale', 'Da definire con il cliente ' + prov()]);
    rows.push(['Confezione', '1 pezzo ' + prov()]);
    rows.push(['Produzione', 'Titanium Component S.r.l.']);
    return rows;
  }
  function specsHtml(){ return '<dl class="pv-specs">' + specsRows().map(function(r){ return '<dt>' + r[0] + '</dt><dd>' + r[1] + '</dd>'; }).join('') + '</dl>'; }
  function descHtml(){ var p = P(); return '<p>' + esc(p.lead) + '</p><ul class="pa-bul">' + p.bullets.map(function(b){ return '<li><i class="ph-bold ph-check"></i>' + esc(b) + '</li>'; }).join('') + '</ul><p style="margin-top:12px">' + prov() + ' <small>Sul sito attuale questa scheda non ha una descrizione: testo provvisorio.</small></p>'; }
  function compatHtml(){ return '<p>Prodotto compatibile con <b>' + esc(P().compat) + '</b>. I marchi citati appartengono ai rispettivi proprietari.</p><p><a class="btn btn-line" href="../marche/index.html"><i class="ph-bold ph-magnifying-glass"></i>Trova i componenti per un’altra marca</a></p>'; }
  function docsHtml(){
    return '<ul class="pv-docs"><li><a href="' + D.DOWNLOADS + '" target="_blank" rel="noopener"><i class="ph-bold ph-download-simple"></i><span>Area download<small>Librerie CAD e documenti sul sito attuale</small></span></a></li>' +
      '<li><span class="pv-doc-off"><i class="ph-bold ph-file-pdf"></i><span>Scheda tecnica del componente (PDF)<small>Da fornire dal cliente</small></span></span></li></ul>';
  }
  function shipHtml(){
    return '<p><b>Spedizioni in 24h</b> in tutta Italia, come sul sito attuale.</p><p>Per dubbi di compatibilità chiama <a href="' + D.PHONE_HREF + '"><b>' + D.PHONE + '</b></a> o scrivi a <a href="mailto:' + D.MAIL + '"><b>' + D.MAIL + '</b></a>.</p>' +
      '<p>Resi e garanzia: <a href="#" style="text-decoration:underline">vedi le condizioni di vendita</a> ' + prov() + '</p>';
  }

  /* ---------- carrello, avvisi ---------- */
  var toastEl, toastT;
  function toast(html, withCart){
    clearTimeout(toastT);
    toastEl.innerHTML = '<i class="ph-bold ph-check-circle"></i><span>' + html + '</span>' + (withCart ? '<button type="button" class="pri" data-opencart>Vedi carrello</button>' : '') + '<button type="button" data-toastx>Continua</button>';
    toastEl.classList.add('is-on'); toastT = setTimeout(function(){ toastEl.classList.remove('is-on'); }, 6000);
  }
  function addSku(sku, n, label){ if (window.PCCart) window.PCCart.add(sku, n); toast(n + ' × <b>' + esc(label) + '</b> aggiunto al carrello', true); }
  function flash(btn){ if (!btn) return; var t = btn.innerHTML; btn.classList.add('added'); btn.innerHTML = '<i class="ph-bold ph-check"></i>Aggiunto'; setTimeout(function(){ btn.classList.remove('added'); btn.innerHTML = t; }, 1400); }

  function showErr(who){
    var m = missing(S[who]), err = $('#err-' + who);
    if (!err) return;
    err.textContent = 'Per aggiungere al carrello scegli ' + m.map(function(a){ return a.l.toLowerCase(); }).join(' e ') + '.'; err.hidden = false;
    if (who === 'a'){
      m.forEach(function(a){ var g = $('[data-grp="a-' + a.k + '"]'); if (g){ g.classList.remove('is-err'); void g.offsetWidth; g.classList.add('is-err'); } });
      var g0 = $('[data-grp="a-' + m[0].k + '"]'); if (g0) g0.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      S.step = P().attrs.filter(function(a){ return a.v.length > 1; }).indexOf(m[0]); renderP();
      var st = $('.pc-step.is-open'); if (st) st.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
  function addFrom(who, btn){
    var sel = S[who];
    if (missing(sel).length){ showErr(who); return; }
    var v = findVar(sel), n = S['q' + who];
    if (!buyable(v)){ location.href = 'mailto:' + D.MAIL + '?subject=' + encodeURIComponent('Richiesta prezzo e disponibilità: ' + D.title(P(), v.a)); return; }
    addSku(v.sku, n, D.title(P(), v.a)); flash(btn);
  }
  function updCta(who){
    var b = $('#add-' + who), m = missing(S[who]);
    if (b){ b.innerHTML = ctaLabel(who); b.classList.toggle('is-incomplete', !!m.length); }
    if (who === 'c') updSbar();
  }

  /* ---------- dati strutturati e titolo ---------- */
  function setLD(){
    var p = P(), v = findVar(S.c) || p.variants[0], el = $('#ld-json');
    if (!el){ el = document.createElement('script'); el.type = 'application/ld+json'; el.id = 'ld-json'; document.head.appendChild(el); }
    el.textContent = JSON.stringify([{
      '@context': 'https://schema.org', '@type': 'Product', name: D.title(p, S.c), sku: v.sku || undefined, image: [src(v.img)], brand: { '@type': 'Brand', name: 'Protesica Compatibile' },
      category: p.compat, description: p.lead,
      offers: v.price > 0 ? { '@type': 'Offer', priceCurrency: 'EUR', price: v.price.toFixed(2), availability: 'https://schema.org/InStock', valueAddedTaxIncluded: false } : undefined
    }, { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home' }].concat(p.crumbs.map(function(c, i){ return { '@type': 'ListItem', position: i + 2, name: c[0] }; })) }]);
    document.title = D.title(p, S.c) + ' | Protesica Compatibile';
  }

  /* ---------- galleria ---------- */
  function galHtml(who){
    var p = P(), list = imgList(), i = S['g' + who] || 0, v = findVar(S[who]);
    var alt = v ? D.title(p, v.a) : p.name + ' ' + p.suffix;
    return '<div class="pv-gal"><button type="button" class="pv-gal-main" data-zoom="' + who + '" aria-label="Ingrandisci la foto"><img src="' + src(list[i]) + '" width="450" height="450" alt="' + esc(alt) + '"><span class="pv-gal-hint"><i class="ph-bold ph-magnifying-glass-plus"></i>Ingrandisci</span></button>' +
      (list.length > 1 ? '<div class="pv-thumbs" role="group" aria-label="Altre viste">' + list.map(function(im, k){ return '<button type="button" class="pv-th" data-th="' + who + '" data-i="' + k + '" aria-label="Vista ' + (k + 1) + '"' + (k === i ? ' aria-current="true"' : '') + '><img src="' + src(im) + '" alt="" width="74" height="74" loading="lazy"></button>'; }).join('') + '</div>' : '') + '</div>';
  }

  /* ---------- prodotti abbinati e visti di recente ---------- */
  function crossHtml(){
    var p = P();
    return '<section class="pv-xs" aria-labelledby="xs-t"><h3 id="xs-t">Completa l’ordine</h3><p>Componenti che i nostri clienti ordinano insieme a questo, della stessa linea ' + esc(p.compat) + '.</p><div class="pv-xgrid">' + p.cross.map(function(id){
      if (PR[id]){
        var o = PR[id], im = o.variants[0].img, ps = o.variants.map(function(v){ return v.price; }).filter(function(x){ return x > 0; }), pm = ps.length ? Math.min.apply(null, ps) : 0, multi = o.variants.length > 1;
        return '<a class="pv-x" href="?p=' + id + '" data-go="' + id + '"><img src="' + src(im) + '" alt="" width="450" height="450" loading="lazy"><div class="pv-x-b"><b>' + esc(o.name + ' ' + o.suffix) + '</b><span class="pv-x-p">' + (pm ? (multi ? '<small>da </small>' : '') + eur(pm) + ' <small>Iva escl.</small>' : 'Prezzo su richiesta') + '</span><span class="btn btn-line">' + (multi ? 'Scegli la misura' : 'Vedi il prodotto') + '</span></div></a>';
      }
      var e = EX[id];
      return '<article class="pv-x"><img src="' + src(e.img) + '" alt="" width="450" height="450" loading="lazy"><div class="pv-x-b"><b>' + esc(e.n) + '</b><span class="pv-x-p">' + eur(e.price) + ' <small>Iva escl.</small></span><button type="button" class="btn btn-orange" data-xadd="' + id + '"><i class="ph-bold ph-shopping-cart-simple"></i>Aggiungi</button></div></article>';
    }).join('') + '</div></section>';
  }
  function recentHtml(){
    var r = []; try { r = JSON.parse(localStorage.getItem('pc-recent2') || '[]'); } catch (e) {}
    r = r.filter(function(id){ return id !== S.pid && PR[id]; });
    if (!r.length) return '';
    return '<section class="pv-rec"><h3>Visti di recente</h3><div class="pv-rec-row">' + r.map(function(id){ var o = PR[id]; return '<a href="?p=' + id + '" data-go="' + id + '"><img src="' + src(o.variants[0].img) + '" alt="">' + esc(o.name) + '</a>'; }).join('') + '</div></section>';
  }
  function saveRecent(){
    var r = []; try { r = JSON.parse(localStorage.getItem('pc-recent2') || '[]'); } catch (e) {}
    r = [S.pid].concat(r.filter(function(x){ return x !== S.pid; })).slice(0, 4);
    try { localStorage.setItem('pc-recent2', JSON.stringify(r)); } catch (e) {}
  }

  function tabsHtml(){
    var T = [['desc', 'Descrizione', descHtml], ['spec', 'Specifiche tecniche', specsHtml], ['comp', 'Compatibilità', compatHtml], ['docs', 'Documenti', docsHtml], ['ship', 'Spedizioni e assistenza', shipHtml]];
    return '<div class="pv-tabs"><div class="pv-tablist" role="tablist" aria-label="Informazioni sul prodotto">' + T.map(function(t){
      return '<button type="button" class="pv-tab" role="tab" id="tab-' + t[0] + '" aria-controls="pn-' + t[0] + '" aria-selected="' + (S.tab === t[0]) + '" data-tab="' + t[0] + '">' + t[1] + '</button>';
    }).join('') + '</div>' + T.map(function(t){ return '<div class="pv-panel" role="tabpanel" id="pn-' + t[0] + '" aria-labelledby="tab-' + t[0] + '"' + (S.tab === t[0] ? '' : ' hidden') + '>' + t[2]() + '</div>'; }).join('') + '</div>';
  }

  /* ================= PAGINA: layout A con il configuratore a passi della C ================= */
  function stepAttrs(){ return P().attrs.filter(function(a){ return a.v.length > 1; }); }
  function tileImg(at, v){
    var m = P().variants.filter(function(x){ return x.a[at.k] === v && P().attrs.every(function(o){ return o.k === at.k || !S.c[o.k] || x.a[o.k] === S.c[o.k]; }); })[0] || P().variants.filter(function(x){ return x.a[at.k] === v; })[0];
    return m ? m.img : P().variants[0].img;
  }
  function stepsHtml(){
    var p = P(), sel = S.c, sa = stepAttrs(), n = 0, html = '<ol class="pc-steps">';
    p.attrs.forEach(function(at){
      n++;
      if (at.v.length === 1){
        html += '<li class="pc-step is-done"><div class="pc-sh"><span class="pc-n">✓</span><h3>' + at.l + '</h3><span class="pc-sum">' + chipInner(at, at.v[0]) + '</span></div></li>'; return;
      }
      var i = sa.indexOf(at), cur = sel[at.k], open = S.step === i, st = open ? 'is-open' : (cur ? 'is-done' : 'is-todo');
      html += '<li class="pc-step ' + st + '"><div class="pc-sh"><span class="pc-n">' + (cur && !open ? '✓' : n) + '</span><h3>' + at.l + '</h3>' + (cur && !open ? '<span class="pc-sum">' + esc(D.val(at, cur)) + '<button type="button" data-edit="' + i + '">Modifica</button></span>' : '') + '</div>';
      if (open) html += '<div class="pc-body"><div class="pc-opts" role="radiogroup" aria-label="' + at.l + '">' + at.v.map(function(v){
        return '<button type="button" class="pc-tile" role="radio" aria-checked="' + (cur === v) + '"' + (avail(sel, at.k, v) ? '' : ' aria-disabled="true"') + ' data-chip="c" data-k="' + at.k + '" data-v="' + esc(v) + '"><img src="' + src(tileImg(at, v)) + '" alt="" width="46" height="46"><span>' + chipInner(at, v) + '</span></button>';
      }).join('') + '</div></div>';
      html += '</li>';
    });
    var qOpen = S.step === sa.length, m = missing(sel).length;
    html += '<li class="pc-step ' + (qOpen ? 'is-open' : (m ? 'is-todo' : 'is-done')) + '"><div class="pc-sh"><span class="pc-n">' + (qOpen || m ? n + 1 : '✓') + '</span><h3>Quantità</h3>' + (!qOpen && !m ? '<span class="pc-sum">' + S.qc + ' pz<button type="button" data-edit="' + sa.length + '">Modifica</button></span>' : '') + '</div>';
    if (qOpen) html += '<div class="pc-body"><div class="pv-cta-row" style="align-items:center">' + qtyBlock('c') + quick('c') + '</div></div>';
    return html + '</li></ol>';
  }
  function renderP(){
    var p = P(), sel = S.c, sa = stepAttrs(), total = sa.length + 1;
    if (S.step > sa.length) S.step = sa.length;
    var filled = sa.filter(function(a){ return sel[a.k]; }).length, m = missing(sel).length;
    var pct = Math.round((filled + (m ? 0 : 1)) / total * 100);
    var crumbs = '<nav class="crumbs" aria-label="Percorso"><a href="' + document.body.getAttribute('data-home') + '">Home</a>' + p.crumbs.map(function(c){ return '<i class="ph-bold ph-caret-right" aria-hidden="true"></i>' + (c[1] ? '<a href="' + c[1] + '">' + c[0] + '</a>' : '<span aria-current="page">' + c[0] + '</span>'); }).join('') + '</nav>';
    $('#p-root').innerHTML = crumbs + '<div class="pc-grid"><div class="pc-gal">' + galHtml('c') + '</div><div class="pc-cfg">' + compat() +
      '<h1 class="pv-h1">' + esc(D.title(p, sel)) + '</h1>' + metaHtml('c') + '<div class="pv-price" id="price-c">' + priceHtml(sel) + '</div>' + (anyBuyable() ? '<div class="pv-stock">Disponibile · spedizione in 24h</div>' : '<div class="pv-stock pv-stock-off">Prezzo e disponibilità su richiesta</div>') + '' +
      stepsHtml() +
      '<div class="pc-prog" aria-hidden="true"><i style="width:' + pct + '%"></i></div><p class="pc-help">' + (m ? 'Ti ' + (m === 1 ? 'manca 1 scelta' : 'mancano ' + m + ' scelte') + ' per completare l’ordine.' : 'Configurazione completa: puoi aggiungere al carrello.') + '</p>' +
      '<div class="pv-cta" id="c-cta"><div class="pv-err" id="err-c" role="alert" hidden></div><div class="pv-cta-row"><button type="button" class="btn btn-orange btn-lg pv-add' + (m ? ' is-incomplete' : '') + '" id="add-c" data-padd="c">' + ctaLabel('c') + '</button><a class="btn btn-line pv-sec-act" href="' + D.PHONE_HREF + '"><i class="ph-bold ph-phone"></i>Chiedi a un tecnico</a></div></div>' + trust() +
      '<div class="pv-chk"><label for="chk">Verifica la compatibilità con il tuo impianto</label><select id="chk"><option value="">Scegli la tua marca e linea…</option><option value="ok">Straumann® Bone Level</option><option>Straumann® Tissue Level</option><option>Nobel Biocare Active</option><option>Astra Tech EV</option><option>Zimmer Screw-Vent</option><option>Un’altra marca o linea</option></select><div class="pv-chk-res" id="chk-res" role="status" hidden></div></div>' +
      '</div></div>' + tabsHtml() + crossHtml() + recentHtml();
    setLD(); updSbar(); watchC();
  }

  function updSbar(){
    var sb = $('#pc-sbar'); if (!sb) return; var v = findVar(S.c) || firstMatch(S.c) || P().variants[0], m = missing(S.c).length;
    $('img', sb).src = src(v.img); $('.pc-sbar-t b', sb).textContent = D.title(P(), S.c);
    $('.pc-sbar-t small', sb).textContent = priceText() + (anyBuyable() ? ' · Iva esclusa' : '');
    var b = $('#sbar-add'); b.innerHTML = m ? 'Scegli la misura' : (buyable(findVar(S.c)) ? '<i class="ph-bold ph-shopping-cart-simple"></i>Aggiungi' : 'Richiedi prezzo'); b.classList.toggle('is-incomplete', !!m);
  }
  var secVis = false, ctaVis = false, obs;
  /* la barra fissa sparisce quando si arriva ad Assistenza / Newsletter / footer */
  function sbarShow(){ var a = $('#assistenza'), end = a ? a.getBoundingClientRect().top < window.innerHeight : false; $('#pc-sbar').classList.toggle('is-on', secVis && !ctaVis && !end); }
  window.addEventListener('scroll', function(){ sbarShow(); }, { passive: true });
  function watchC(){
    if (!('IntersectionObserver' in window)) return;
    if (!obs){
      obs = new IntersectionObserver(function(en){ en.forEach(function(e){ if (e.target.id === 'var-p') secVis = e.isIntersecting; else ctaVis = e.isIntersecting; }); sbarShow(); }, { threshold: [0, 0.01] });
      obs.observe($('#var-p'));
    }
    var c = $('#c-cta'); if (c){ if (obs._c) obs.unobserve(obs._c); obs.observe(c); obs._c = c; }
  }

  /* ---------- pagina intera ---------- */
  function renderAll(){ renderP(); var sel = $('#pv-sel'); if (sel) sel.value = S.pid; }
  function fillSelect(){
    var sel = $('#pv-sel'); if (!sel) return;
    sel.innerHTML = D.TIPI.map(function(t){
      var ps = D.ORDER.filter(function(id){ return PR[id].tipo === t.k; });
      return ps.length ? '<optgroup label="' + esc(t.n) + '">' + ps.map(function(id){ return '<option value="' + id + '">' + esc(PR[id].name) + '</option>'; }).join('') + '</optgroup>' : '';
    }).join('');
    sel.addEventListener('change', function(){ goProduct(sel.value, false); });
  }
  function goProduct(id, scroll){
    if (!PR[id]) return; S.pid = id; resetSel(); saveRecent(); renderAll();
    try { history.replaceState(null, '', '?p=' + id + location.hash); } catch (e) {}
    if (scroll){ var t = $('#var-a'); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  }
  function place(){ var st = $('#top-stack'), hd = $('#site-header'), b = Math.max(st ? st.getBoundingClientRect().bottom : 0, hd ? hd.getBoundingClientRect().bottom : 0); document.documentElement.style.setProperty('--stack-b', Math.max(0, Math.round(b)) + 'px'); }

  /* ---------- eventi ---------- */
  function clampQ(n){ n = parseInt(n, 10); return isNaN(n) ? 1 : Math.max(1, Math.min(999, n)); }
  function chipClick(el){
    if (el.getAttribute('aria-disabled') === 'true') return;
    var who = el.getAttribute('data-chip'), k = el.getAttribute('data-k'), v = el.getAttribute('data-v');
    S[who][k] = v; syncGal(who);
    var err = $('#err-' + who); if (err) err.hidden = true;
    if (who === 'c'){
      var sa = stepAttrs(), nxt = sa.findIndex(function(a){ return !S.c[a.k]; }); S.step = nxt < 0 ? sa.length : nxt;
    }
    renderP();
    var f = $('[data-chip="' + who + '"][data-k="' + k + '"][aria-checked="true"]'); if (f && who === 'a') f.focus({ preventScroll: true });
  }
  document.addEventListener('click', function(e){
    var t = e.target, el;
    if ((el = t.closest('[data-chip]'))) return chipClick(el);
    if ((el = t.closest('[data-padd]'))) return addFrom(el.getAttribute('data-padd'), el);
    if ((el = t.closest('#sbar-add'))) return (missing(S.c).length ? (showErr('c'), $('#c-root').scrollIntoView({ behavior: 'smooth' })) : addFrom('c', el));
    if ((el = t.closest('[data-qd]'))){ var w = el.getAttribute('data-who'); S['q' + w] = clampQ(S['q' + w] + parseInt(el.getAttribute('data-qd'), 10)); $('.pv-qin[data-who="' + w + '"]').value = S['q' + w]; return updCta(w); }
    if ((el = t.closest('[data-qset]'))){ var w2 = el.getAttribute('data-who'); S['q' + w2] = parseInt(el.getAttribute('data-qset'), 10); $('.pv-qin[data-who="' + w2 + '"]').value = S['q' + w2]; return updCta(w2); }
    if ((el = t.closest('[data-tab]'))){ S.tab = el.getAttribute('data-tab'); $$('.pv-tab').forEach(function(b){ b.setAttribute('aria-selected', b.getAttribute('data-tab') === S.tab); }); $$('.pv-panel').forEach(function(pn){ pn.hidden = pn.id !== 'pn-' + S.tab; }); return; }
    if ((el = t.closest('[data-th]'))){ var w3 = el.getAttribute('data-th'); S['g' + w3] = parseInt(el.getAttribute('data-i'), 10); return renderP(); }
    if ((el = t.closest('[data-zoom]'))){ var lb = $('#pv-lb'); $('img', lb).src = $('img', el).src; $('img', lb).alt = $('img', el).alt; lb.hidden = false; return $('button', lb).focus(); }
    if ((el = t.closest('#pv-lb')) && (t.closest('button') || t === el)){ el.hidden = true; return; }
    if ((el = t.closest('[data-edit]'))){ S.step = parseInt(el.getAttribute('data-edit'), 10); return renderP(); }
    if ((el = t.closest('[data-go]'))){ e.preventDefault(); return goProduct(el.getAttribute('data-go'), true); }
    if ((el = t.closest('[data-xadd]'))){ var x = EX[el.getAttribute('data-xadd')]; addSku(x.sku, 1, x.n); return flash(el); }
    if (t.closest('[data-opencart]')){ toastEl.classList.remove('is-on'); return window.PCCart && window.PCCart.open(); }
    if (t.closest('[data-toastx]')) return toastEl.classList.remove('is-on');
  });
  document.addEventListener('input', function(e){
    var t = e.target;
    if (t.classList.contains('pv-qin')){ var w = t.getAttribute('data-who'); var n = clampQ(t.value.replace(/\D/g, '')); S['q' + w] = n; updCta(w); }
    else if (t.classList.contains('pv-bin')){ var sk = t.getAttribute('data-sku'); S.bq[sk] = Math.max(0, Math.min(999, parseInt(t.value.replace(/\D/g, ''), 10) || 0)); updB(); }
  });
  document.addEventListener('change', function(e){
    if (e.target.id === 'chk'){
      var r = $('#chk-res'), v = e.target.value, txt = e.target.options[e.target.selectedIndex].text;
      if (!v && e.target.selectedIndex === 0){ r.hidden = true; return; }
      r.hidden = false;
      if (v === 'ok'){ r.className = 'pv-chk-res ok'; r.innerHTML = '<i class="ph-bold ph-check-circle"></i><span>Sì, questo componente è compatibile con ' + esc(txt) + '.</span>'; }
      else { r.className = 'pv-chk-res no'; r.innerHTML = '<i class="ph-bold ph-x-circle"></i><span>Questo componente è per ' + esc(P().compat) + '. <a href="../marche/index.html">Trova i componenti per ' + esc(txt) + '</a>.</span>'; }
    }
  });
  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape'){ var lb = $('#pv-lb'); if (lb && !lb.hidden) lb.hidden = true; }
    if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && e.target.getAttribute && e.target.getAttribute('role') === 'tab'){
      var tabs = $$('.pv-tab'), i = tabs.indexOf(e.target), n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length]; n.focus(); n.click();
    }
  });
  document.addEventListener('mousemove', function(e){
    var g = e.target.closest && e.target.closest('.pv-gal-main');
    $$('.pv-gal-main.is-zoom').forEach(function(x){ if (x !== g) x.classList.remove('is-zoom'); });
    if (g && window.matchMedia('(hover:hover)').matches){ g.classList.add('is-zoom'); var r = g.getBoundingClientRect(); g.firstElementChild.style.transformOrigin = ((e.clientX - r.left) / r.width * 100) + '% ' + ((e.clientY - r.top) / r.height * 100) + '%'; }
  });

  /* ---------- avvio ---------- */
  toastEl = $('#pv-toast');
  fillSelect(); resetSel(); saveRecent(); renderAll();
  window.addEventListener('scroll', place, { passive: true }); window.addEventListener('resize', place); place(); setTimeout(place, 400);
  if (location.hash === '#var-b' || location.hash === '#var-p') setTimeout(function(){ var t = $(location.hash); if (t) t.scrollIntoView(); }, 200);
})();
