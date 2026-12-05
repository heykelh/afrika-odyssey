// ===================== MASQUES AFRICAINS =====================
// De vrais types de masques, chacun dans son pays : Dan (Côte d'Ivoire, Liberia), Punu (Gabon), Bwa en planche (Burkina),
// Kanaga dogon (Mali), Fang (Gabon, Cameroun), Mwana Pwo tchokwé (Angola, RDC), Sowei mendé (Sierra Leone), Gèlèdè yoruba (Nigeria, Bénin).
// Tête sculptée (14 lignes) + costume de raphia commun (12 lignes), 16 colonnes.
const MASK_BODY=[
 "...OOOOOOOOOO...","..GGgGGgGGgGGg..",".GGgGGgGGgGGgGG.","GGgGGgGGgGGgGGgG","GgG.GGgGGgGG.GgG","Gg..GgGGgGGg..gG",
 "....GGgGGgGG....","...GGgGGgGGgG...","..GGgGGgGGgGGg..","..Gg.Gg..gG.gG..","....kk....kk....","...kkk....kkk..."];
const MASKS={
 dan:{n:'DAN',pal:{K:'#181010',k:'#2c1c14',B:'#6c4a30',W:'#f0e8d8',R:'#a02818',G:'#c8a050',g:'#8c6c30',O:'#a02818'},r:[
  "....gGgGgGgG....","...gGkkkkkkGg...","..gGkkkkkkkkGg..","..gkkkBkkBkkkg..","..gkkkkkkkkkkg..","..gkWKKkkKKWkg..","..gkkkkBBkkkkg..",
  "..gkkkkBBkkkkg..","...kkkkkkkkkk...","...kkkRRRRkkk...","....kkkkkkkk....","....gkkkkkkg....",".....gGgGgG.....","......gGgG......"]},
 punu:{n:'PUNU',pal:{k:'#2c1c14',K:'#181010',W:'#f4f0e4',w:'#d8d0c0',R:'#b02818',B:'#5c3418',G:'#202020',g:'#5c3418',O:'#b02818'},r:[
  "......KKKK......","....KKKKKKKK....","...KKKKKKKKKK...","..KKKKKKKKKKKK..","..KKWWWWWWWWKK..","..KWWRWRWRWWWK..","..KWWWRWRWWWWK..",
  "..KWKKKWWKKKWK..","..KWwKwWWwKwWK..","..KWWWWWWWWWWK..","...WWWWwwWWWW...","...WWWWWWWWWW...","....WWRRRRWW....",".....WWWWWW....."]},
 bwa:{n:'BWA',pal:{K:'#181010',W:'#f0ece0',R:'#b02818',G:'#3c2414',g:'#6c4a30',O:'#181010',k:'#181010'},r:[
  "......KWWK......","......WKKW......","......KWWK......","......WKKW......","......KWWK......","......WRRW......","......KWWK......","......WKKW......","....KKKKKKKK....","...KWWWWWWWWK...",
  "..KWKKKWWKKKWK..","..KWKWKWWKWKWK..","..KWKKKWWKKKWK..","..KWWWWRRWWWWK..","...KWWWRRWWWK...","....KWRWWRWK....",".....KKKKKK....."]},
 kanaga:{n:'KANAGA',pal:{K:'#181010',Y:'#e8d8b0',R:'#b02818',W:'#f8f8f0',G:'#c83818',g:'#e8a030',O:'#181010',k:'#2c1c14'},r:[
  "..K....KK....K..","..K....KK....K..","..KKKKKKKKKKKK..",".......KK.......",".......KK.......","..KKKKKKKKKKKK..","..K....KK....K..","..K....KK....K..",".......KK.......",
  "....YYYYYYYY....","....YKKYYKKY....","....YKKYYKKY....","....YKKYYKKY....","....YYYRRYYY....","....YYYRRYYY....","....YRWRWRWY....",".....YYYYYY....."]},
 fang:{n:'FANG',pal:{K:'#181010',W:'#f4f0e4',R:'#b02818',G:'#c8a050',g:'#8c6c30',O:'#f4f0e4',k:'#2c1c14'},r:[
  "......KKKK......",".....KKKKKK.....","....KWWWWWWK....","...KWWWWWWWWK...","...KWKKWWKKWK...","...KWWKWWKWWK...","...KWWWKKWWWK...",
  "...KWWKWWKWWK...","....KWWKKWWK....","....KWWKKWWK....",".....KWWWWK.....",".....KWRRWK.....","......KWWK......",".......KK......."]},
 chokwe:{n:'MWANA PWO',pal:{K:'#181010',B:'#8c4a28',Y:'#c88848',W:'#f0e8d8',G:'#3c2414',g:'#8c6c30',k:'#5c3418',O:'#c88848'},r:[
  "...gGgGgGgGgG...","..gGgGgGgGgGgG..","..gBBBBBBBBBBg..","..gBYYBBBBYYBg..","..gBKKBBBBKKBg..","..gBYYBBBBYYBg..","..BBBBBkkBBBBB..",
  "..BKBKBkkBKBKB..","..BBKBBBBBBKBB..","...BBBWWWWBBB...","...BBBBBBBBBB...","....BBBBBBBB....",".....BBBBBB.....","......GGGG......"]},
 sowei:{n:'SOWEI',pal:{K:'#141010',k:'#3c3030',B:'#6c4a30',R:'#a02818',G:'#202020',g:'#3c3030',O:'#141010'},r:[
  "....KKKKKKKK....","...KkKkKkKkKk...","..KKKKKKKKKKKK..","..KkKKKKKKKKkK..","..KKKKKKKKKKKK..","..KKKKKKKKKKKK..","..KKKBKKKKBKKK..",
  "..KKKKKkkKKKKK..","..KKKKKKKKKKKK..","...KKKKRRKKKK...","...kkkkkkkkkk...","...KKKKKKKKKK...","...kkkkkkkkkk...","...KKKKKKKKKK..."]},
 gelede:{n:'GÈLÈDÈ',pal:{K:'#181010',b:'#2848a8',Y:'#e0b060',W:'#f8f8f0',B:'#8c4a28',R:'#b02818',G:'#a01818',g:'#f8b800',O:'#2848a8',k:'#2c1c14'},r:[
  "....bbbbbbbb....","...bYbYbYbYbY...","...bbbbbbbbbbb..","...YYYYYYYYYYY..","...YKKKYYYKKKY..","...YKWKYYYKWKY..","...YKKKYYYKKKY..",
  "...YKYYYYYYYKY..","...YKYYBBYYYKY..","...YYYYBBYYYYY..","....YYRRRRYYY...",".....YYYYYYY....","......YYYYY.....",".......YYY......"]},
};
// quel masque dans quel pays (sinon un masque de la région au hasard)
const MASK_CO={ci:'dan',lr:'sowei',gn:'dan',sl:'sowei',ml:'kanaga',bf:'bwa',ga:'punu',gq:'fang',cm:'fang',cg:'punu',ao:'chokwe',cd:'chokwe',zm:'chokwe',
  ng:'gelede',bj:'gelede',tg:'gelede',gh:'dan',mns:'kanaga',dah:'gelede',edo:'gelede',kgo:'chokwe',sgh:'kanaga',wgd:'kanaga'};
function maskKey(cc){const k=MASK_CO[cc];if(k)return k;const ks=Object.keys(MASKS);let h=0;for(const ch of cc||'x')h=(h*31+ch.charCodeAt(0))>>>0;return ks[h%ks.length];}
for(const [k,m] of Object.entries(MASKS)){const rows=m.r.concat(MASK_BODY),key='mask_'+k;BBMP[key]={pal:m.pal,r:rows};MOB[key]={k:'wk',vx:-20,big:1,pal:m.pal,f:[rows,legs2(rows)]};}
