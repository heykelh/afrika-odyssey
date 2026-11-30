# Ajouter une ville ou un lieu détaillé

Les lieux réels se décrivent dans **`src/lieux.js`**, sans toucher au moteur du jeu.
Les décors (styles de rues et monuments) se dessinent dans **`src/decor.js`**.

## 1. Ajouter un lieu à un pays

Dans `LIEUX`, sous le code du pays (`tn`, `sn`, `ma`…) :

```js
{ville:'Nabeul', p:'Nabeul · rue des potiers', t:'souk', sty:'nabeul',
 mon:[['poterie','Rue des potiers'],['jarre','La Jarre de Nabeul']],
 txt:'Texte affiché en français…',
 en:['Nabeul · potters’ street','English text…'],
 o:'s a=camel'}
```

| Champ | Rôle |
|---|---|
| `ville` | ville du lieu (sert au regroupement) |
| `p` | nom affiché (bandeau, passeport) |
| `t` | type de décor : `city`, `souk`, `medina`, `village`, `river`, `beach`, `island`, `desert`, `oasis`, `forest`, `falls`, `mountain`, `highland`, `lake`, `wetland`… |
| `mon` | monuments dessinés en fond : `[forme, étiquette]` (formes dans `world.js` et `decor.js`) |
| `sty` | style de rue de `decor.js` (façades + accessoires) |
| `txt` / `en` | textes FR et EN (nom EN, texte EN) |
| `o` | `n` nuit, `s` coucher de soleil, `f` fête, `a=animal1,animal2` animaux du décor |

Les étiquettes de monuments en anglais vont dans `MON_EN_PLUS`.

## 2. Retoucher un lieu existant

```js
const LIEUX_FIX = { tn: { 'Sidi Bou Saïd': { sty:'sbs', mon:[…], txt:'…' } } };
```

## 3. Créer un style de rue (decor.js → `STYLES`)

```js
nabeul:{ walls:['#f3e7d2','#ffffff'], door:'#1f8a70', win:'#2a6fb0',
         plates:1, jars:1, awning:['#c0392b','#f8f0e0'], studs:1,
         h0:36, hv:34, sp:50, props:['jars','plates','orange'] }
```

Options des façades : `walls`, `door`, `win`, `dome` + `domeP`, `flowers` (bougainvillier), `jasmine`, `studs` (portes cloutées), `mash` (moucharabieh), `plates` (céramiques), `jars`, `awning`, `arches`, `steps`, `rampart`, `tiers:2` (village étagé), `far` (arrière-plan : `sea`, `hills`, `water`…).
Accessoires (`props`) : `planters`, `cat`, `bench`, `jars`, `plates`, `orange`, `reeds`, `eucalyptus`, `jasmine`, `parasols`, `boat`, `palm`.

## 4. Nouveau monument

Ajoute une fonction dans `Object.assign(MON,{…})` de `decor.js` : `nom(c,x,g){…}` dessine sur ~150 px de large, `g` = ligne du sol. Utilise `fd(couleur)` pour la profondeur.

Puis `npm run build` et teste.
