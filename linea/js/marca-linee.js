/* Le linee della marca Straumann(R) per il filtro "Linea". Per ora l'elenco prodotti reale e' solo quello di Bone Level:
   BLX e Tissue Level / Geass Rock compaiono nel filtro come "in arrivo" e rimandano al sito attuale. */
(function(){
  var L = window.PC_LINE; if (!L) return;
  var LIVE = 'https://www.protesicacompatibile.com/categoria-compatibili/straumann/';
  L.brand = { name: 'Straumann\u00ae', short: 'Straumann', live: LIVE };
  L.lines = [
    { k: 'blx', n: 'BLX', q: 38, ready: false, live: LIVE + 'blx/' },
    { k: 'bone-level', n: 'Bone Level', q: 80, ready: true, live: LIVE + 'straumann-bone-level/' },
    { k: 'tissue-level', n: 'Tissue Level / Geass Rock', q: 102, ready: false, live: LIVE + 'straumann-protesica/' }
  ];
  L.fams.forEach(function(f){ f.v.forEach(function(v){ v.l = v.l || 'bone-level'; }); });
})();
