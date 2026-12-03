# Protesica Compatibile, anteprima del sito

Anteprima statica (HTML, CSS e JavaScript, senza build) delle pagine dell'e-commerce di Protesica Compatibile.

| Pagina | Percorso |
|---|---|
| Home | `/` |
| Chi siamo | `/chi-siamo/` |
| Marche | `/marche/` |
| Linea (esempio: Straumann Bone Level) | `/linea/` (con `?tipo=moncone` per filtrare) |
| Scheda prodotto | `/scheda/` (con `?p=moncone` per scegliere il prodotto) |

Ogni cartella contiene le proprie `css/`, `js/`, `images/` e `fonts/`, quindi ogni pagina funziona anche da sola. I collegamenti tra le pagine sono relativi: il sito si pubblica in qualsiasi cartella (anche su GitHub Pages in sottopercorso).

Il carrello e' un'anteprima che salva nel browser (`localStorage`, chiave `pc-cart2`); non c'e' ancora un checkout.
