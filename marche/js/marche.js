(function(){
  'use strict';
  // ---------- pagina Marche: elenco delle marche implantari compatibili ----------
  // Marche e linee dal menu del sito attuale (32 linee); numero di componenti e tipologie letti dalle categorie del sito live (1 dic 2026). Sigla s = iniziali codice indicate dal cliente.
  var LIVE = 'https://www.protesicacompatibile.com';
  var D = [{"c":"ABT","s":"AB","n":"Alpha Bio Tec","l":"Multineo","f":0,"h":"/categoria-compatibili/alpha-bio-tec-multineo/","q":25,"t":[["Componenti MUA",9,"mua"],["Analoghi",5,"analogo"],["Viti di guarigione",2,"guarigione"],["Locator",2,"locator"],["Calcinabili e UCLA",2,"ucla"],["Provvisori",2,"provvisorio"],["Scan body",1,"scan body"],["Ti-Base",1,"ti base"],["Transfer",1,"transfer"]]},{"c":"AK","s":"AK","n":"Ankylos","l":"C/X","f":0,"h":"/categoria-compatibili/ankylos-c-x/","q":24,"t":[["Componenti MUA",8,"mua"],["Analoghi",5,"analogo"],["Viti di guarigione",2,"guarigione"],["Locator",2,"locator"],["Calcinabili e UCLA",2,"ucla"],["Provvisori",2,"provvisorio"],["Scan body",1,"scan body"],["Ti-Base",1,"ti base"],["Transfer",1,"transfer"]]},{"c":"AX","s":"AA","n":"Anthogyr","l":"Axiom BL","f":0,"h":"/categoria-compatibili/anthogyr-axiom-bl/","q":25,"t":[["Componenti MUA",10,"mua"],["Analoghi",5,"analogo"],["Viti di guarigione",2,"guarigione"],["Locator",2,"locator"],["Provvisori",2,"provvisorio"],["Scan body",1,"scan body"],["Ti-Base",1,"ti base"],["Calcinabili e UCLA",1,"ucla"],["Transfer",1,"transfer"]]},{"c":"EV","s":"AE","n":"Astra Tech","l":"Evolution","f":0,"h":"/categoria-compatibili/astratech-evolution/","q":27,"t":[["Monconi",6,"moncone"],["Componenti MUA",6,"mua"],["Locator",4,"locator"],["Provvisori",4,"provvisorio"],["Viti di guarigione",2,"guarigione"],["Analoghi",2,"analogo"],["Viti",2,"vite"],["Altri componenti",1,""]]},{"c":"TX","s":"AT","n":"Astra Tech","l":"TX / Geass Mix, Extra","f":0,"h":"/categoria-compatibili/astra/","q":90,"t":[["Componenti MUA",18,"mua"],["Calcinabili e UCLA",16,"ucla"],["Monconi",15,"moncone"],["Analoghi",10,"analogo"],["Viti",7,"vite"],["Locator",7,"locator"],["Provvisori",6,"provvisorio"],["Ti-Base",5,"ti base"],["Viti di guarigione",4,"guarigione"],["Scan body",2,"scan body"]]},{"c":"BK","s":"BK","n":"Biotech Dental","l":"Kontact","f":0,"h":"/categoria-compatibili/biotech-dental-kontact/","q":27,"t":[["Componenti MUA",10,"mua"],["Analoghi",5,"analogo"],["Locator",3,"locator"],["Viti di guarigione",2,"guarigione"],["Calcinabili e UCLA",2,"ucla"],["Provvisori",2,"provvisorio"],["Scan body",1,"scan body"],["Ti-Base",1,"ti base"],["Transfer",1,"transfer"]]},{"c":"3C","s":"CT","n":"Biomet 3i","l":"Certain","f":0,"h":"/categoria-compatibili/biomet-3i/3i-certain/","q":53,"t":[["Componenti MUA",13,"mua"],["Analoghi",8,"analogo"],["Monconi",8,"moncone"],["Ti-Base",5,"ti base"],["Viti",4,"vite"],["Calcinabili e UCLA",4,"ucla"],["Viti di guarigione",3,"guarigione"],["Locator",3,"locator"],["Scan body",2,"scan body"],["Provvisori",2,"provvisorio"],["OT Equator",1,"equator"]]},{"c":"3E","s":"ST","n":"Biomet 3i","l":"EX Esterno / Geass Omny Classic","f":0,"h":"/categoria-compatibili/biomet-3i/3i-ex-esterno/","q":49,"t":[["Componenti MUA",12,"mua"],["Monconi",8,"moncone"],["Analoghi",7,"analogo"],["Calcinabili e UCLA",6,"ucla"],["OT Equator",5,"equator"],["Viti",4,"vite"],["Viti di guarigione",2,"guarigione"],["Scan body",2,"scan body"],["Locator",2,"locator"],["Ti-Base",1,"ti base"]]},{"c":"BT","s":"BT","n":"BTI","l":"Interno","f":0,"h":"/categoria-compatibili/bti-interno/","q":30,"t":[["Componenti MUA",9,"mua"],["Analoghi",5,"analogo"],["Calcinabili e UCLA",4,"ucla"],["Viti di guarigione",3,"guarigione"],["Locator",3,"locator"],["Provvisori",2,"provvisorio"],["Scan body",1,"scan body"],["Ti-Base",1,"ti base"],["Monconi",1,"moncone"],["Transfer",1,"transfer"]]},{"c":"DT","s":"DT","n":"Dental Tech","l":"","f":0,"h":"/categoria-compatibili/dental-tech/","q":21,"t":[["Monconi",8,"moncone"],["Analoghi",3,"analogo"],["Viti di guarigione",2,"guarigione"],["Calcinabili e UCLA",2,"ucla"],["Transfer",2,"transfer"],["Ti-Base",1,"ti base"],["Viti",1,"vite"],["Locator",1,"locator"],["Componenti MUA",1,"mua"]]},{"c":"DI","s":"DU","n":"DIO","l":"UFII","f":0,"h":"/categoria-compatibili/dio-ufii/","q":19,"t":[["Monconi",5,"moncone"],["Componenti MUA",4,"mua"],["Viti di guarigione",2,"guarigione"],["Analoghi",2,"analogo"],["Locator",2,"locator"],["Provvisori",2,"provvisorio"],["Viti",1,"vite"],["Altri componenti",1,""]]},{"c":"XV","s":"FX","n":"Frialit","l":"Xive","f":0,"h":"/categoria-compatibili/xive/","q":28,"t":[["Monconi",17,"moncone"],["Viti di guarigione",3,"guarigione"],["Analoghi",3,"analogo"],["Transfer",3,"transfer"],["Locator",2,"locator"]]},{"c":"GH","s":"GH","n":"Ghimas","l":"","f":0,"h":"/categoria-compatibili/ghimas/","q":2,"t":[["Monconi",2,"moncone"]]},{"c":"ID","s":"IE","n":"IDI","l":"Evolution","f":0,"h":"/categoria-compatibili/idi-evolution/","q":81,"t":[["Monconi",21,"moncone"],["Analoghi",10,"analogo"],["Componenti MUA",9,"mua"],["Viti",8,"vite"],["Calcinabili e UCLA",8,"ucla"],["Impianti",7,"impianto"],["Viti di guarigione",5,"guarigione"],["Locator",4,"locator"],["OT Equator",3,"equator"],["Ti-Base",2,"ti base"],["Scan body",1,"scan body"],["Altri componenti",3,""]]},{"c":"AR","s":"AR","n":"Megagen","l":"AnyRidge / JD Icon Plus","f":1,"h":"/categoria-compatibili/megagen/","q":62,"t":[["Monconi",16,"moncone"],["Componenti MUA",11,"mua"],["Analoghi",6,"analogo"],["Locator",6,"locator"],["Ti-Base",5,"ti base"],["Viti di guarigione",4,"guarigione"],["Viti",4,"vite"],["OT Equator",3,"equator"],["Scan body",2,"scan body"],["Calcinabili e UCLA",2,"ucla"],["Provvisori",2,"provvisorio"],["Transfer",1,"transfer"]]},{"c":"AO","s":"MA","n":"Megagen","l":"AnyOne","f":0,"h":"/categoria-compatibili/megagen-any-one-megagen/","q":28,"t":[["Componenti MUA",7,"mua"],["Analoghi",5,"analogo"],["Calcinabili e UCLA",4,"ucla"],["Ti-Base",3,"ti base"],["Monconi",3,"moncone"],["Locator",3,"locator"],["Viti di guarigione",1,"guarigione"],["Scan body",1,"scan body"],["Viti",1,"vite"]]},{"c":"C1","s":"MC","n":"MIS","l":"C1 / V3 SP","f":0,"h":"/categoria-compatibili/mis-c1-v3-sp/","q":25,"t":[["Componenti MUA",8,"mua"],["Analoghi",5,"analogo"],["Calcinabili e UCLA",4,"ucla"],["Viti di guarigione",2,"guarigione"],["Provvisori",2,"provvisorio"],["Ti-Base",1,"ti base"],["Monconi",1,"moncone"],["Locator",1,"locator"],["Transfer",1,"transfer"]]},{"c":"IS","s":"NB","n":"Neobiotech","l":"IS System","f":0,"h":"/categoria-compatibili/neobiotech-is-system/","q":25,"t":[["Componenti MUA",8,"mua"],["Analoghi",5,"analogo"],["Calcinabili e UCLA",3,"ucla"],["Viti di guarigione",2,"guarigione"],["Monconi",2,"moncone"],["Locator",2,"locator"],["Scan body",1,"scan body"],["Ti-Base",1,"ti base"],["Transfer",1,"transfer"]]},{"c":"CM","s":"CM","n":"Neodent","l":"Cone Morse","f":0,"h":"/categoria-compatibili/neodent-cono-morse/","q":31,"t":[["Componenti MUA",10,"mua"],["Analoghi",5,"analogo"],["Calcinabili e UCLA",4,"ucla"],["Monconi",3,"moncone"],["Viti di guarigione",2,"guarigione"],["Locator",2,"locator"],["Provvisori",2,"provvisorio"],["Scan body",1,"scan body"],["Ti-Base",1,"ti base"],["Transfer",1,"transfer"]]},{"c":"GM","s":"GM","n":"Neodent","l":"Grand Morse","f":0,"h":"/categoria-compatibili/neodent-grand-morse/","q":42,"t":[["Componenti MUA",10,"mua"],["Impianti",8,"impianto"],["Analoghi",6,"analogo"],["Monconi",5,"moncone"],["Ti-Base",3,"ti base"],["Locator",3,"locator"],["Viti di guarigione",2,"guarigione"],["Scan body",2,"scan body"],["Transfer",2,"transfer"],["Altri componenti",1,""]]},{"c":"NA","s":"NA","n":"Nobel Biocare","l":"Active / JD Icon","f":1,"h":"/categoria-compatibili/nobel-biocare/nobel-active/","q":51,"t":[["Componenti MUA",12,"mua"],["Monconi",9,"moncone"],["Analoghi",8,"analogo"],["Viti di guarigione",4,"guarigione"],["Locator",4,"locator"],["Calcinabili e UCLA",4,"ucla"],["Ti-Base",3,"ti base"],["Scan body",2,"scan body"],["Viti",2,"vite"],["Provvisori",2,"provvisorio"],["Transfer",1,"transfer"]]},{"c":"NB","s":"BK","n":"Nobel Biocare","l":"Brånemark","f":0,"h":"/categoria-compatibili/nobel-biocare/branemark/","q":72,"t":[["Monconi",23,"moncone"],["Componenti MUA",14,"mua"],["OT Equator",10,"equator"],["Analoghi",8,"analogo"],["Viti di guarigione",4,"guarigione"],["Viti",4,"vite"],["Ti-Base",3,"ti base"],["Scan body",2,"scan body"],["Locator",2,"locator"],["Provvisori",2,"provvisorio"]]},{"c":"NR","s":"RP","n":"Nobel Biocare","l":"Replace","f":1,"h":"/categoria-compatibili/nobel-biocare/replace/","q":32,"t":[["Monconi",12,"moncone"],["Viti di guarigione",4,"guarigione"],["Analoghi",4,"analogo"],["Locator",3,"locator"],["Componenti MUA",3,"mua"],["Transfer",3,"transfer"],["Provvisori",3,"provvisorio"]]},{"c":"NE","s":"RP","n":"Neoss","l":"","f":0,"h":"/categoria-compatibili/neoss/","q":15,"t":[["Monconi",8,"moncone"],["Ti-Base",2,"ti base"],["Viti di guarigione",1,"guarigione"],["Analoghi",1,"analogo"],["Viti",1,"vite"],["Provvisori",1,"provvisorio"],["Altri componenti",1,""]]},{"c":"PH","s":"PH","n":"Phibo","l":"TSH","f":0,"h":"/categoria-compatibili/phibo-tsh/","q":70,"t":[["Monconi",14,"moncone"],["Componenti MUA",11,"mua"],["OT Equator",9,"equator"],["Analoghi",8,"analogo"],["Ti-Base",7,"ti base"],["Calcinabili e UCLA",6,"ucla"],["Viti di guarigione",4,"guarigione"],["Scan body",3,"scan body"],["Viti",3,"vite"],["Locator",3,"locator"],["Provvisori",2,"provvisorio"]]},{"c":"PE","s":"PE","n":"Pitt-Easy","l":"","f":0,"h":"/categoria-compatibili/pitt-easy/","q":31,"t":[["Monconi",16,"moncone"],["Analoghi",5,"analogo"],["Viti di guarigione",4,"guarigione"],["Transfer",4,"transfer"],["OT Equator",2,"equator"]]},{"c":"SM","s":"PK","n":"Sweden & Martina","l":"","f":1,"h":"/categoria-compatibili/sweden-e-martina/","q":123,"t":[["Monconi",29,"moncone"],["Componenti MUA",14,"mua"],["Analoghi",13,"analogo"],["OT Equator",12,"equator"],["Ti-Base",10,"ti base"],["Locator",10,"locator"],["Impianti",9,"impianto"],["Calcinabili e UCLA",8,"ucla"],["Viti di guarigione",5,"guarigione"],["Transfer",5,"transfer"],["Viti",4,"vite"],["Scan body",2,"scan body"],["Provvisori",2,"provvisorio"]]},{"c":"BLX","s":"BL","n":"Straumann","l":"BLX","f":1,"h":"/categoria-compatibili/straumann/blx/","q":38,"t":[["Componenti MUA",10,"mua"],["Analoghi",7,"analogo"],["Monconi",4,"moncone"],["Ti-Base",3,"ti base"],["Viti di guarigione",2,"guarigione"],["Scan body",2,"scan body"],["Locator",2,"locator"],["Calcinabili e UCLA",2,"ucla"],["Transfer",2,"transfer"],["Provvisori",2,"provvisorio"],["Viti",1,"vite"],["Altri componenti",1,""]]},{"c":"BL","s":"BL","n":"Straumann","l":"Bone Level","f":1,"h":"/categoria-compatibili/straumann/straumann-bone-level/","q":80,"t":[["Componenti MUA",13,"mua"],["Monconi",12,"moncone"],["Analoghi",9,"analogo"],["Calcinabili e UCLA",8,"ucla"],["Impianti",7,"impianto"],["Locator",7,"locator"],["OT Equator",6,"equator"],["Ti-Base",5,"ti base"],["Viti",4,"vite"],["Viti di guarigione",3,"guarigione"],["Scan body",2,"scan body"],["Transfer",2,"transfer"],["Provvisori",2,"provvisorio"]]},{"c":"TL","s":"SI","n":"Straumann","l":"Tissue Level / Geass Rock","f":1,"h":"/categoria-compatibili/straumann/straumann-protesica/","q":102,"t":[["Monconi",19,"moncone"],["Analoghi",14,"analogo"],["Calcinabili e UCLA",13,"ucla"],["Impianti",12,"impianto"],["Componenti MUA",9,"mua"],["Locator",6,"locator"],["Transfer",5,"transfer"],["Ti-Base",4,"ti base"],["Viti di guarigione",3,"guarigione"],["Scan body",3,"scan body"],["Viti",3,"vite"],["OT Equator",3,"equator"],["Provvisori",1,"provvisorio"],["Altri componenti",7,""]]},{"c":"WS","s":"WX","n":"Winsix","l":"","f":0,"h":"/categoria-compatibili/winsix/","q":7,"t":[["Ti-Base",6,"ti base"],["Viti",1,"vite"]]},{"c":"SV","s":"PL","n":"Zimmer","l":"Screw-Vent / JD Evolution e Plus / MIS","f":1,"h":"/categoria-compatibili/zimmer-screw-vent/","q":73,"t":[["Monconi",21,"moncone"],["Componenti MUA",11,"mua"],["Analoghi",9,"analogo"],["Viti",6,"vite"],["Locator",6,"locator"],["Calcinabili e UCLA",6,"ucla"],["Viti di guarigione",4,"guarigione"],["OT Equator",4,"equator"],["Ti-Base",3,"ti base"],["Scan body",2,"scan body"],["Transfer",1,"transfer"]]}];
  var $ = function(s, r){ return (r || document).querySelector(s); };
  var $$ = function(s, r){ return [].slice.call((r || document).querySelectorAll(s)); };
  function esc(t){ return String(t).replace(/[&<>"]/g, function(c){ return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]; }); }
  function sup(n){ return esc(n) + '<sup>®</sup>'; }
  function norm(t){ return String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function lineName(b){ return b.l ? esc(b.l) : 'Gamma completa'; }
  function slug(n){ return norm(n).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }
  var LINEA = '../linea/index.html';
  var LK = { 'straumann/blx': 'blx', 'straumann/straumann-bone-level': 'bone-level', 'straumann/straumann-protesica': 'tissue-level' };
  function lkey(h){ return LK[h.replace(/\/$/, '').split('/').slice(-2).join('/')]; }
  function parentOf(h){ var q = h.split('/').filter(Boolean); return q.length >= 3 ? '/' + q.slice(0, 2).join('/') + '/' : h; }

  // raggruppa le linee per casa implantare
  var groups = [];
  D.forEach(function(b){
    var g = groups.filter(function(x){ return x.n === b.n; })[0];
    if (!g){ g = { n: b.n, lines: [], i: norm(b.n).charAt(0).toUpperCase(), id: 'mr' + groups.length }; groups.push(g); }
    g.lines.push(b);
  });
  groups.sort(function(a, b){ return norm(a.n) < norm(b.n) ? -1 : 1; });
  var letters = []; groups.forEach(function(g){ if (letters.indexOf(g.i) < 0) letters.push(g.i); });

  // numeri della testata
  var nb = $('#mk-n-brands'), nl = $('#mk-n-lines'); if (nb) nb.textContent = groups.length; if (nl) nl.textContent = D.length;

  // barra alfabetica A-Z: grigio = lettera con marche (cliccabile), chiaro = nessuna marca, arancio = lettera corrente
  var abc = $('#mk-abc'), AZ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  abc.innerHTML = AZ.map(function(L){
    var n = groups.filter(function(g){ return g.i === L; }).length;
    return n ? '<a href="#lettera-' + L + '" data-l="' + L + '" title="' + n + (n === 1 ? ' marca' : ' marche') + '">' + L + '</a>' : '<span aria-disabled="true" title="Nessuna marca con questa iniziale">' + L + '</span>';
  }).join('');

  // tipologie di componente di una linea: link alla ricerca del sito live limitata alla categoria
  // linee che hanno gia' la nostra pagina "linea" (le altre restano sul sito attuale)
  var TKEY = { 'ti base': 'tibase', 'scan body': 'scanbody' };
  function types(b){
    var T = b.t || [], slug = b.h.replace(/\/$/, '').split('/').pop(), key = lkey(b.h), mine = key ? LINEA + '?linea=' + key : null;
    function chip(t){
      var inner = esc(t[0]) + '<b>' + t[1] + '</b>';
      if (mine && t[2]) return '<a class="ty" href="' + mine + '&tipo=' + encodeURIComponent(TKEY[t[2]] || t[2]) + '">' + inner + '</a>';
      return t[2] ? '<a class="ty" href="' + LIVE + '/?s=' + encodeURIComponent(t[2]) + '&post_type=product&product_cat=' + encodeURIComponent(slug) + '">' + inner + '</a>' : '<span class="ty">' + inner + '</span>';
    }
    var top = T.slice(0, 8), rest = T.slice(8);
    return '<p class="ml-dt">Cosa trovi in questa linea</p><div class="ml-types">' + top.map(chip).join('') +
      (rest.length ? '<button type="button" class="ty ty-more" data-more>+ ' + rest.length + ' altri tipi</button><span class="ml-rest" hidden>' + rest.map(chip).join('') + '</span>' : '') + '</div>' +
      '<a class="ml-go" href="' + (mine || LIVE + b.h) + '">Vedi tutti i ' + (b.q || '') + ' componenti<i class="ph-bold ph-arrow-right" aria-hidden="true"></i></a>';
  }

  // elenco: una riga per marca; dentro, una riga per linea; dentro la linea, le tipologie
  var list = $('#mk-list');
  list.innerHTML = letters.map(function(L){
    var gs = groups.filter(function(g){ return g.i === L; });
    return '<section class="mk-letter" data-i="' + L + '" id="lettera-' + L + '"><h3 class="mk-l"><b>' + L + '</b><span>' + gs.length + (gs.length === 1 ? ' marca' : ' marche') + '</span></h3><div class="mk-rows">' +
      gs.map(function(g){
        var n = g.lines.length, sub = g.lines.map(function(b){ return lineName(b); }).join(' · ');
        return '<article class="mrow" data-id="' + g.id + '">' +
          '<div class="mrow-h">' +
            '<a class="mrow-t" href="' + (g.n === 'Straumann' ? LINEA : LIVE + parentOf(g.lines[0].h)) + '" aria-label="Vedi tutti i componenti ' + esc(g.n) + '"><b>' + sup(g.n) + '<i class="ph-bold ph-arrow-up-right" aria-hidden="true"></i></b><small>' + sub + '</small></a>' +
            '<button type="button" class="mrow-tg" aria-expanded="false" aria-controls="' + g.id + '-b" aria-label="Apri le linee di ' + esc(g.n) + '">' +
              '<span class="mrow-k">' + n + (n === 1 ? ' linea' : ' linee') + '</span><i class="ph-bold ph-caret-down" aria-hidden="true"></i></button>' +
          '</div>' +
          '<ul class="mrow-b" id="' + g.id + '-b" hidden>' + g.lines.map(function(b){
            return '<li data-q="' + esc(norm(b.n + ' ' + b.l + ' ' + b.c + ' ' + b.s)) + '">' +
              '<button type="button" class="mline" data-brand="' + b.c + '" aria-expanded="false">' +
                '<span class="bl-code">' + b.s + '</span><span class="ml-name">' + lineName(b) + '</span>' +
                (b.q ? '<span class="ml-n" title="Componenti nel catalogo">' + b.q + '<small> comp.</small></span>' : '') +
                '<i class="ph-bold ph-caret-down" aria-hidden="true"></i></button>' +
              '<div class="ml-d" hidden>' + types(b) + '</div></li>';
          }).join('') + '</ul></article>';
      }).join('') + '</div></section>';
  }).join('');

  // ---- apri / chiudi ----
  var allBtn = $('#mk-all'), allTxt = $('span', allBtn), allIco = $('i', allBtn), modeAll = false;
  function setRow(row, open){
    var h = $('.mrow-tg', row), b = $('.mrow-b', row);
    row.classList.toggle('is-open', open); h.setAttribute('aria-expanded', open ? 'true' : 'false'); b.hidden = !open;
    if (!open) $$('.mline[aria-expanded="true"]', row).forEach(function(l){ setLine(l, false); });
  }
  function setLine(btn, open){
    btn.setAttribute('aria-expanded', open ? 'true' : 'false'); $('.ml-d', btn.parentNode).hidden = !open;
  }
  function syncAll(){
    var rows = $$('.mrow').filter(function(r){ return !r.hidden; }), open = rows.filter(function(r){ return r.classList.contains('is-open'); }).length;
    var allOpen = rows.length > 0 && open === rows.length;
    allBtn.setAttribute('aria-pressed', allOpen ? 'true' : 'false');
    allTxt.textContent = allOpen ? 'Comprimi tutte' : 'Espandi tutte le linee';
    allIco.className = 'ph-bold ' + (allOpen ? 'ph-caret-double-up' : 'ph-caret-double-down');
  }
  list.addEventListener('click', function(e){
    var more = e.target.closest('[data-more]');
    if (more){ var rest = $('.ml-rest', more.parentNode); rest.hidden = false; more.hidden = true; return; }
    var h = e.target.closest('.mrow-tg');
    if (h){
      var row = h.closest('.mrow'), open = !row.classList.contains('is-open');
      // una sola marca aperta alla volta (salvo "Espandi tutte" o ricerca attiva)
      if (open && !modeAll) $$('.mrow.is-open').forEach(function(r){ if (r !== row) setRow(r, false); });
      setRow(row, open); syncAll(); return;
    }
    var l = e.target.closest('.mline');
    if (l){
      var on = l.getAttribute('aria-expanded') !== 'true';
      if (on) $$('.mline[aria-expanded="true"]', l.closest('.mrow')).forEach(function(x){ if (x !== l) setLine(x, false); });
      setLine(l, on);
    }
  });
  allBtn.addEventListener('click', function(){
    var open = allBtn.getAttribute('aria-pressed') !== 'true';
    modeAll = open;
    $$('.mrow').filter(function(r){ return !r.hidden; }).forEach(function(r){ setRow(r, open); }); syncAll();
  });

  // ---- ricerca: lascia solo le linee che corrispondono e apre le marche trovate ----
  var input = $('#mk-input'), empty = $('#mk-empty'), count = $('#mk-count');
  function apply(){
    var q = norm(input.value.trim()), nLines = 0, nBrands = 0;
    if (q) modeAll = true;
    $$('.mk-letter', list).forEach(function(sec){
      var secBrands = 0;
      $$('.mrow', sec).forEach(function(row){
        var n = 0;
        $$('li', row).forEach(function(li){ var ok = !q || li.getAttribute('data-q').indexOf(q) > -1; li.hidden = !ok; if (ok) n++; });
        row.hidden = !n; if (n){ secBrands++; nBrands++; nLines += n; }
        if (q && n) setRow(row, true);
      });
      sec.hidden = !secBrands;
      var cnt = $('.mk-l span', sec); if (cnt) cnt.textContent = secBrands + (secBrands === 1 ? ' marca' : ' marche');
    });
    $$('#mk-abc a').forEach(function(a){ var s = $('#lettera-' + a.getAttribute('data-l')); a.classList.toggle('is-off', !!(s && s.hidden)); });
    empty.hidden = nLines > 0;
    count.textContent = q ? (nLines + (nLines === 1 ? ' linea' : ' linee') + ' in ' + nBrands + (nBrands === 1 ? ' marca' : ' marche')) : groups.length + ' marche · ' + D.length + ' linee';
    syncAll();
  }
  input.addEventListener('input', function(){ var had = !!input.value.trim(); apply(); if (!had) modeAll = false; });
  // dalla ricerca dell'header: azzera il filtro e apre la marca della linea trovata
  document.addEventListener('mk-reset', function(e){
    input.value = ''; modeAll = false; apply();
    var el = e && e.detail; if (el && el.closest){ var row = el.closest('.mrow'); if (row){ $$('.mrow.is-open').forEach(function(r){ if (r !== row) setRow(r, false); }); setRow(row, true); syncAll(); } }
  });

  // la barra alfabetica resta sotto l'intestazione e segna la lettera corrente
  var stack = $('#top-stack');
  function place(){ var b = stack ? stack.getBoundingClientRect().bottom : 0; document.documentElement.style.setProperty('--stack-b', Math.max(0, Math.round(b)) + 'px'); }
  place(); window.addEventListener('scroll', function(){ requestAnimationFrame(place); }, { passive: true }); window.addEventListener('resize', place);
  if ('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(en){
      en.forEach(function(x){ if (x.isIntersecting){ var L = x.target.getAttribute('data-i'); $$('#mk-abc a').forEach(function(a){ a.classList.toggle('on', a.getAttribute('data-l') === L); }); } });
    }, { rootMargin: '-30% 0px -60% 0px' });
    $$('.mk-letter', list).forEach(function(s){ io.observe(s); });
  }
  apply();
})();
