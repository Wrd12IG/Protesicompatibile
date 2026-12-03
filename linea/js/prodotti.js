/* Dati delle schede prodotto di esempio. Fonte: sito attuale protesicacompatibile.com (letto il 1 dic 2026):
   titoli, codici (SKU), prezzi Iva esclusa, foto, varianti (altezza vite) e prodotti correlati sono VERI.
   Sul sito attuale ogni misura del moncone e' una scheda separata: qui le 4 schede (PC-BL-MA0001..0004) sono raggruppate in un solo prodotto con varianti.
   Testi descrittivi, specifiche tecniche non presenti nei titoli e documenti: segnaposto (flag "prov" = da confermare con il cliente). */
(function(){
  var IMG = 'images/prod/';

  var PRODUCTS = {
    moncone: {
      id: 'moncone', short: 'Moncone angolato', name: 'Moncone angolato', suffix: 'tipo Bone Level',
      compat: 'Straumann® Bone Level', area: 'Protesica',
      crumbs: [['Straumann®', '#'], ['Bone Level', '#'], ['Monconi angolati', null]],
      attrs: [
        { k: 'ang', l: 'Angolazione', v: ['15°', '25°'] },
        { k: 'dia', l: 'Diametro', v: ['Ø3,3', 'Ø4,1'], hint: { 'Ø3,3': 'NC', 'Ø4,1': 'RC' }, dot: { 'Ø3,3': '#E2C84A', 'Ø4,1': '#7C4FD1' } }
      ],
      variants: [
        { sku: 'PC-BL-MA0001', a: { ang: '15°', dia: 'Ø3,3' }, price: 41, img: 'ma-15-33' },
        { sku: 'PC-BL-MA0002', a: { ang: '25°', dia: 'Ø3,3' }, price: 41, img: 'ma-25-33' },
        { sku: 'PC-BL-MA0003', a: { ang: '15°', dia: 'Ø4,1' }, price: 41, img: 'ma-15-41' },
        { sku: 'PC-BL-MA0004', a: { ang: '25°', dia: 'Ø4,1' }, price: 41, img: 'ma-25-41' }
      ],
      lead: 'Per correggere l’asse protesico sugli impianti Straumann® Bone Level senza rinunciare a una finestra gengivale pulita. Scegli angolazione e diametro in base alla posizione dell’impianto.',
      bullets: ['Angolazione 15° o 25°', 'Due diametri: Ø3,3 (NC) e Ø4,1 (RC)', 'Un codice per ogni misura, niente confusioni in ordine'],
      cross: ['vite', 'analogo', 'transfer', 'anamon55']
    },
    vite: {
      id: 'vite', short: 'Vite di guarigione', name: 'Vite di guarigione', suffix: 'tipo Bone Level',
      compat: 'Straumann® Bone Level', area: 'Protesica',
      crumbs: [['Straumann®', '#'], ['Bone Level', '#'], ['Viti di guarigione', null]],
      attrs: [
        { k: 'dia', l: 'Diametro', v: ['Ø3,3', 'Ø4,1'], hint: { 'Ø3,3': 'NC', 'Ø4,1': 'RC' }, dot: { 'Ø3,3': '#E2C84A', 'Ø4,1': '#7C4FD1' } },
        { k: 'alt', l: 'Altezza gengivale', v: ['3 mm', '5 mm', '7 mm'], pre: 'H ' }
      ],
      variants: [
        { sku: 'PC-BL-VG0001/3', a: { dia: 'Ø3,3', alt: '3 mm' }, price: 16, img: 'vg-33' },
        { sku: 'PC-BL-VG0001/5', a: { dia: 'Ø3,3', alt: '5 mm' }, price: 16, img: 'vg-33' },
        { sku: 'PC-BL-VG0001/7', a: { dia: 'Ø3,3', alt: '7 mm' }, price: 16, img: 'vg-33' },
        { sku: 'PC-BL-VG0002/3', a: { dia: 'Ø4,1', alt: '3 mm' }, price: 16, img: 'vg-41' },
        { sku: 'PC-BL-VG0002/5', a: { dia: 'Ø4,1', alt: '5 mm' }, price: 16, img: 'vg-41' },
        { sku: 'PC-BL-VG0002/7', a: { dia: 'Ø4,1', alt: '7 mm' }, price: 16, img: 'vg-41' }
      ],
      lead: 'Per condizionare i tessuti molli dopo la seconda fase chirurgica. Scegli il diametro in base all’impianto e l’altezza in base allo spessore gengivale.',
      bullets: ['Diametro Ø3,3 (NC) o Ø4,1 (RC)', 'Altezza 3, 5 o 7 mm', 'Sei codici disponibili, tutti allo stesso prezzo'],
      cross: ['moncone', 'analogo', 'transfer', 'mdritto']
    },
    analogo: {
      id: 'analogo', short: 'Analogo', name: 'Analogo', suffix: 'tipo Bone Level',
      compat: 'Straumann® Bone Level', area: 'Laboratorio',
      crumbs: [['Straumann®', '#'], ['Bone Level', '#'], ['Analoghi', null]],
      attrs: [ { k: 'dia', l: 'Diametro', v: ['Ø3,3'], hint: { 'Ø3,3': 'NC' }, dot: { 'Ø3,3': '#E2C84A' } } ],
      variants: [ { sku: 'PC-BL-AN0001', a: { dia: 'Ø3,3' }, price: 19, img: 'an-1' } ],
      lead: 'L’analogo per riprodurre sul modello in gesso la posizione dell’impianto Straumann® Bone Level, con la stessa connessione del componente originale.',
      bullets: ['Diametro Ø3,3 (NC)', 'Per il laboratorio: modelli e lavorazioni', 'Codice unico, disponibile e spedito in 24h'],
      cross: ['vite', 'moncone', 'transfer', 'anamon55']
    }
  };

  /* prodotti correlati reali (stesso sito), schede a misura unica */
  var EXTRAS = {
    transfer: { sku: 'PC-SI-TR0001', n: 'Transfer RN Ø3,3 Ø4,1 Ø4,8 tipo Straumann®', price: 29, img: 'transfer' },
    anamon55: { sku: 'PC-SI-AM0001/5', n: 'Analogo per moncone pieno RN Ø3,3 Ø4,1 Ø4,8 H 5,5 tipo Straumann®', price: 29, img: 'anamon55' },
    mdritto:  { sku: 'PC-SI-MD0001', n: 'Moncone dritto con vite passante RN tipo Straumann®', price: 31, img: 'moncone-dritto' }
  };

  function val(at, v){ return (at.pre || '') + v; }
  function title(p, sel){
    var parts = [p.name];
    p.attrs.forEach(function(at){ var v = sel && sel[at.k]; if (v) parts.push(val(at, v)); });
    parts.push(p.suffix);
    return parts.join(' ');
  }

  window.PC_DATA = {
    PRODUCTS: PRODUCTS, EXTRAS: EXTRAS, IMG: IMG, title: title, val: val,
    PHONE: '02 41408593', PHONE_HREF: 'tel:+390241408593', MAIL: 'info@titaniumcomponent.com',
    DOWNLOADS: 'https://www.protesicacompatibile.com/area-download/'
  };

  /* registra ogni codice nel carrello condiviso (main.js legge window.PC_EXTRA) */
  var X = [];
  Object.keys(PRODUCTS).forEach(function(id){
    var p = PRODUCTS[id];
    p.variants.forEach(function(v){ X.push({ id: v.sku, n: title(p, v.a), sku: v.sku, price: v.price, i: 'prod/' + v.img + '.webp' }); });
  });
  Object.keys(EXTRAS).forEach(function(id){ var e = EXTRAS[id]; X.push({ id: e.sku, n: e.n, sku: e.sku, price: e.price, i: 'prod/' + e.img + '.webp' }); });
  window.PC_EXTRA = X;
})();
