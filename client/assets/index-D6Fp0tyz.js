const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./viewer-zA-W8qI2.js","./three-BhQXMwNY.js"])))=>i.map(i=>d[i]);
import{S as hs,P as hi,G as ps,M as Ve,a as ms,V as wt,E as pi,C as qo,I as $r,O as jr,b as xt,T as qr,c as io,L as _r,d as gs,B as zr,F as Bs,D as mi,e as Gr,R as Ur,f as Wr,g as Qr,h as gi,i as yi,H as bi,j as Qn,W as vi,k as Zr,m as Yr,l as Xr,n as Jr}from"./three-BhQXMwNY.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function n(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function o(s){if(s.ep)return;s.ep=!0;const i=n(s);fetch(s.href,i)}})();const Ds=`Je souhaite essayer une modification dans ma copie de BadmintonCard. Lis ATELIER.md et AGENTS.md. Travaille uniquement dans ce dossier. Conserve une copie de départ et mes changements précédents. Vérifie que le jeu démarre, puis demande-moi quelle idée je veux essayer. Après mes indications, applique seulement la modification demandée. Lance les tests et ouvre l’atelier local pour que je puisse jouer. Explique-moi comment revenir en arrière. Ne publie rien et ne modifie aucun dépôt distant.
`,Kr=`<main id="stage">
<svg xmlns="http://www.w3.org/2000/svg" id="board" viewBox="0 0 1600 1000" role="group" aria-label="Terrain de badminton">
<defs>@@paper@@@@faces@@</defs>
<g id="surface">
@@hall@@
<g id="guide" pointer-events="none">
 <path id="under" fill="none" stroke="#16373b" stroke-opacity=".37" stroke-width="10" stroke-linecap="round" stroke-dasharray="11 17"/>
 <path id="flight" fill="none" stroke="#fbf8dc" stroke-width="5.6" stroke-linecap="round" stroke-dasharray="11 17"/>
 <path id="direction" d="M-13 -12L7 0L-13 12" fill="none" stroke="#fff4d5" stroke-linejoin="round" stroke-linecap="round" stroke-width="5"/>
 <g id="target">
  <circle r="22" stroke="#fff3d4" fill="none" stroke-width="4"/>
  <circle r="9" stroke="#fff3d4" stroke-width="2.5" id="spot"/>
 </g>
</g>
<g id="jokerTargets" display="none" stroke="#fff4d5" stroke-width="5" fill="#32645c">
  <circle r="22"/><circle r="22"/>
</g>
<ellipse id="shadow" fill="#122d27" opacity=".36" rx="22" ry="9"/>
<g id="shuttle" class="whiteBird"><use href="#birdPrint"/></g>
</g>
@@desk@@
@@head@@
<path class="grain" d="M-500 -200H2100V1280H-500Z" fill="url(#paper)"/>
<g id="prompt" text-anchor="middle" font-family="Barlow" font-size="25" letter-spacing="2" font-weight="700">
 <rect x="-232" y="-25" width="464" height="50" rx="8" fill="transparent"/>
 <text id="status" y="8" fill="#faf0cf"></text>
</g>
</svg>
<div id="model" aria-hidden="true"></div>
<svg id="cardMotion" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"></svg>
<span id="announce" class="sr" aria-live="polite"></span>
</main>
<dialog id="modal" aria-labelledby="modalName">
  <div class="paperBox">
   <button id="close" aria-label="Fermer"><svg viewBox="0 0 32 32" width="28" height="28"><path d="M6 6L26 26M6 26L26 6" fill="none" stroke="currentColor" stroke-width="3.3"/></svg></button>
   <div id="enlarge"><svg viewBox="0 0 360 514"><use id="largeFace"/></svg></div>
   <section><h2 id="modalName"></h2><div id="content"></div></section>
  </div>
</dialog>`,ea=`<!-- Orthographic court and gym floor. Bounds are shared with the animation. -->
<defs>
 <clipPath id="parquet"><rect x="-500" y="75" width="2600" height="580"/></clipPath>
 <pattern id="twine" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 6V0H6" fill="none" stroke="#1b3435" stroke-width="1.8"/></pattern>
 <pattern id="weave" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 0L4 4" stroke="#0a534e" stroke-width=".7" opacity=".27"/></pattern>
 <g id="post">
  <circle cy="4" r="15" fill="#573e2d" opacity=".45"/>
  <circle r="15" fill="#193946"/>
  <circle r="10.8" fill="#efcf8e"/>
  <circle r="6.8" fill="#335b61"/>
 </g>
</defs>
<g clip-path="url(#parquet)">
 <path d="M-500 75H2100V657H-500Z" fill="#ce9d64"/>
 @@PLANKS@@
 <path d="M-500 80H2100V92H-500Z" fill="#a16f45" opacity=".48"/>
</g>
<g transform="translate(800 370)">
 <rect x="-564" y="-234" width="1128" height="496" rx="8" fill="#98623f" opacity=".56"/>
 <rect id="courtBounds" x="-564" y="-241" width="1128" height="496" rx="8" fill="#26594e"/>
 <rect x="-559" y="-236" width="1118" height="486" rx="5" fill="#397f68"/>
 <rect x="-539" y="-219" width="1078" height="452" fill="#498f70"/>
 <path fill="#388469" d="M-539 -219H-410V233H-539ZM-278 -219H-147V233H-278ZM-16 -219H115V233H-16ZM245 -219H376V233H245ZM506 -219H539V233H506Z" opacity=".34"/>
 <rect x="-558" y="-235" width="1116" height="484" fill="url(#weave)"/>
</g>
<g transform="translate(260 150)" stroke-linejoin="round" fill="none">
 <path d="M0 0H1080V454H0ZM64 0V454M1016 0V454M0 34H1080M0 420H1080M379 0V454M701 0V454M0 227H379M701 227H1080" stroke="#f6f2d5" stroke-width="5.2"/>
</g>
<g id="net">
 <path d="M804 142H829V611H804Z" fill="#123d39" opacity=".24"/>
 <path d="M790 144H809V613H790Z" fill="url(#twine)" stroke="#214448" stroke-width="2"/>
 <path d="M799 136V618" stroke="#f7edce" stroke-width="5"/>
 <use href="#post" x="800" y="144"/><use href="#post" x="800" y="611"/>
</g>
`,ta=`<defs>
 <g id="crest">
  <path d="M-65 -43H65V-8Q65 40 0 70Q-65 41 -65 -8Z" fill="none" stroke="currentColor" stroke-width="4"/>
  <path d="M-57 -35H57V-8Q55 34 0 61Q-54 34 -57 -8Z" fill="none" stroke="currentColor" stroke-width="2"/>
  <g transform="translate(-1 0) rotate(32)" fill="currentColor">
   <path d="M-37 -25L-29 -34L-13 13L-16 13ZM-25 -37L-14 -42L-6 13L-11 13ZM-10 -43L0 -47L9 -43L4 13H-3ZM14 -42L25 -37L11 13H6ZM29 -34L37 -25L17 13H14Z"/>
   <path d="M-16 17H16V23H-16ZM-16 26H16Q14 44 0 44Q-15 44 -16 26Z"/>
  </g>
 </g>
 <g id="backClub">
  <rect x="-104" y="-150" width="208" height="300" rx="10" fill="#809a91"/>
  <rect x="-101" y="-147" width="202" height="294" rx="9" fill="#234750"/>
  <rect x="-93" y="-139" width="186" height="278" rx="7" stroke="#688981" stroke-width="2" fill="none"/>
  <path d="M-93 -121H93M-93 121H93M-76 -138V139M76 -138V139" fill="none" stroke="#55746c" stroke-width="1.6"/>
  <path d="M-76 -68H76M-76 70H76M0 -139V-69M0 70V138" fill="none" stroke="#55746c" stroke-width="1.6"/>
  <path d="M-92 0H93" stroke="#77978b" stroke-width="2" stroke-dasharray="3 4"/>
  <g transform="translate(0 -5)">
   <path d="M-66 -43H66V-8Q66 40 0 70Q-66 41 -66 -8Z" fill="#234750"/>
   <use href="#crest" color="#ebdfba"/>
  </g>
 </g>
 <g id="crease">
  <rect x="-104" y="-150" width="208" height="300" rx="10" fill="#e1cfa0" stroke="#283d40" stroke-width="3"/>
 </g>
 <g id="cardBack">
  <use href="#backClub"/>
  <path d="M-89 66H89V101H-89Z" fill="#234750"/>
  <text font-family="Barlow" font-weight="900" font-style="italic" font-size="24" fill="#f3e7c7" text-anchor="middle" y="90">BADMINTON<tspan fill="#edb369">CARD</tspan></text>
 </g>
 <g id="stack">
  <use href="#crease" y="20"/><use href="#crease" y="16"/><use href="#crease" y="12"/><use href="#crease" y="8"/><use href="#crease" y="4"/>
  <use href="#cardBack"/>
 </g>
</defs>
<g id="mat"><path d="M-700 652H2300V1460H-700Z" fill="#132f3b"/>
<path d="M-700 652H2300V667H-700Z" fill="#102936"/>
<path d="M-700 660H2300" stroke="#3b5358" stroke-width="2"/>
</g>
<g id="tray"><g id="hand" class="cutShadow"></g></g>
<g id="previous" class="button" role="button" aria-label="Voir le dernier coup" tabindex="0" transform="translate(119 370)" text-anchor="middle" fill="#172f39">
 <text class="prevHeading" y="-156" font-family="Barlow" font-size="21" font-weight="700" letter-spacing="2.1">DERNIER COUP</text>
 <g id="previousContents">
 <g id="playedCards" class="cutShadow">
  <g id="bonusCard"><use x="-180" y="-257"/></g>
  <g id="playedCard"><use x="-180" y="-257"/></g>
 </g>
 <text id="prevName" font-family="Barlow" font-weight="800" font-size="31" y="146"></text>
 <text id="arrival" y="175" font-family="Atkinson" font-size="19" font-weight="700"></text>
 </g>
</g>
<g id="deck" role="button" class="button" tabindex="0" aria-label="Voir la pioche" transform="translate(1481 369)" text-anchor="middle" fill="#1e3741">
 <rect class="compactDeck" x="-185" y="-65" width="370" height="130" rx="18" fill="#264853" stroke="#547c79" stroke-width="4"/><use id="stackTop" href="#stack" transform="translate(0 -14) rotate(6) scale(.66)" class="cutShadow"/>
 <text id="pileCount" y="143" font-family="Barlow" font-weight="700" font-size="24" letter-spacing="1.7">PIOCHE</text>
</g>
`,na=`<g id="headerBand"><path fill="#142f3a" d="M-750 -450H2350V77H-750Z"/>
<path fill="#28484c" d="M-750 73H2350V80H-750Z"/>
<path fill="#997147" d="M-750 74H2350V77H-750Z"/>
</g>
<g id="rivalHand" role="img" aria-label="Main de l’ordinateur" pointer-events="none"></g>
<g id="mark" aria-label="BadmintonCard" transform="translate(52 37)">
 <g fill="#f3e5c4" transform="rotate(39) scale(.63)">
  <path d="M-35 -20L-26 -34L-12 11H-17ZM-21 -38L-8 -43L-4 11H-9ZM-3 -46H8L4 11H-1ZM13 -43L25 -37L11 11H8ZM29 -33L36 -24L18 11H15ZM-16 16H16V21H-16ZM-16 25H16Q14 42 0 42Q-14 42 -16 25Z"/>
 </g>
 <text x="34" y="13" font-family="Barlow" font-size="39" font-style="italic" font-weight="900" letter-spacing=".25" fill="#fff1d2">BADMINTON<tspan fill="#e8b060">CARD</tspan></text>
</g>
<g id="score" transform="translate(800 -2) scale(.9)" text-anchor="middle" font-family="Barlow" font-weight="700">
 <path fill="#193742" d="M-216 8H216V116Q216 128 204 128H-204Q-216 128 -216 116Z"/>
 <path fill="#122d35" d="M-210 62H210V104H-210Z"/>
 <path fill="#0b222c" d="M-214 113H214V123Q214 132 204 132H-204Q-214 132 -214 122Z"/>
 <path fill="#254851" d="M-216 74H216V113H-216Z"/>
 <g font-size="26" letter-spacing="1.8" fill="#f5e9c9">
  <text x="-148" y="70">VOUS</text><text x="149" y="70" font-size="21" letter-spacing=".1">ORDINATEUR</text>
 </g>
 <path d="M-184 81H-112" stroke="#6fb29b" stroke-width="5"/><path d="M114 81H184" stroke="#d67953" stroke-width="5"/>
 <text y="71" font-size="23" letter-spacing=".5" fill="#e8b66b" id="goal">5</text>
 <g fill="#f3e7c7" font-size="19">
  <text x="-148" y="106" id="sets0"/>
  <text x="149" y="106" id="sets1"/>
 </g>
 <text y="87" font-size="13" letter-spacing="1.6" fill="#ebd5a5">PTS</text>
 @@SCORES@@
</g>
<g id="tools" font-family="Atkinson" font-size="22" fill="#eae6cf">
 <g id="info" class="button" transform="translate(1296 39)" role="button" aria-label="Aide" tabindex="0">
  <rect x="-18" y="-30" width="147" height="60" rx="8" fill="transparent"/>
  <g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"><path d="M0 -12Q6 -14 14 -9Q21 -14 29 -12V10Q21 8 14 13Q7 8 0 10ZM14 -9V13"/></g>
  <text x="42" y="7" font-weight="700">Aide</text>
 </g>
 <path d="M1411 22V54" stroke="#43616a" stroke-width="2"/>
 <g id="audio" class="button" transform="translate(1459 39)" role="button" tabindex="0" aria-pressed="true" aria-label="Couper le son">
  <rect x="-29" y="-29" width="58" height="58" rx="8" fill="transparent"/>
  <g fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
   <path d="M-14 -5H-8L0 -12V12L-8 5H-14Z"/>
   <path id="audible" d="M6 -6Q11 0 6 6M11 -11Q20 0 11 11"/><path id="silent" d="M5 -5L15 5M15 -5L5 5"/>
  </g>
 </g>
 <g id="pause" class="button" transform="translate(1531 39)" role="button" tabindex="0" aria-label="Pause">
  <rect x="-30" y="-30" width="60" height="60" rx="8" fill="transparent"/>
  <path d="M-8 -12V12M7 -12V12" stroke="currentColor" stroke-width="6"/>
 </g>
</g>
`,oa=""+new URL("grain-DU9pqaDB.png",import.meta.url).href,sa=""+new URL("bird-5P7l3XEl.webp",import.meta.url).href;class wi{constructor(t,n,o=!1){this.isPlayable=!1,this.id=t,this.type=n,this.isPlayable=o}getId(){return this.id}getType(){return this.type}setId(t){this.id=t}setType(t){this.type=t}toJSON(){return{id:this.id,type:this.type,isPlayable:this.isPlayable,class:"Card"}}}const ys={short_serv:["drive","block","lob","attack"],long_serv:["clear","drop","slice","smash"],drop:["netDrop","spin","lift","rush","drive"],netDrop:["netDrop","spin","lift","rush","drive"],spin:["netDrop","spin","lift","rush"],lift:["clear","drop","slice","smash"],lob:["clear","drop","slice","smash"],drive:["drive","block","lob","attack","defense","drop"],block:["netDrop","spin","lift","rush"],clear:["clear","slice","smash","drop"],slice:["netDrop","spin","lift","drive"],smash:["defense","block","lob","lift"],rush:["block","lob","lift","defense","drive"],attack:["block","lob","lift","defense","drive"],defense:["clear","drop","slice","smash"]};function _o(e,t){const n=ys[e];return(n==null?void 0:n.includes(t))??!1}class q extends wi{constructor(t,n,o,s,i,r,a,c,l){super(t,n,o),this.first_position=s,this.second_position=i,this.first_target=r,this.second_target=a,this.first_shot=c,this.second_shot=l}canPlayOnTechnical(t){const n=t.current_shot??"";return this.first_position===t.target&&_o(n,this.first_shot)||this.second_position===t.target&&_o(n,this.second_shot)}getfirstPosition(){return this.first_position}getsecondPosition(){return this.second_position}getfirstTarget(){return this.first_target}getsecondTarget(){return this.second_target}getfirstShot(){return this.first_shot}getsecondShot(){return this.second_shot}getCurrentShot(){return this.current_shot??""}setCurrentShot(t){this.current_shot=t}setfirstPosition(t){this.first_position=t}setsecondPosition(t){this.second_position=t}setfirstTarget(t){this.first_target=t}setsecondTarget(t){this.second_target=t}setfirstShot(t){this.first_shot=t}setsecondShot(t){this.second_shot=t}setWinningShot(t){this.current_shot=t}toJSON(){return{id:this.id,type:this.type,isPlayable:this.isPlayable,class:"TechnicalShot",first_position:this.first_position,second_position:this.second_position,first_target:this.first_target,second_target:this.second_target,first_shot:this.first_shot,second_shot:this.second_shot,current_shot:this.current_shot,target:this.target}}}class Xe extends wi{constructor(t,n,o,s){super(t,n,o),this.description=s}isCardPlayable(t){if(t instanceof Xe)return this.description==="calledOut"&&(t.description==="winPoint"||t.description==="winningSmash");if(t instanceof q){if(this.getDescription()==="serveOut")return t.getType()==="serve";if(this.getDescription()==="winningSmash")return t.current_shot==="clear"||t.current_shot==="lob"||t.current_shot==="lift"||t.current_shot==="defense"||t.current_shot==="long_serv";if(this.getDescription()==="joker")return t.getType()==="technical"||t.getType()==="serve";if(this.getDescription()==="challenge")return t.getType()==="technical";if(this.getDescription()==="winPoint")return!1}return!1}getDescription(){return this.description}setDescription(t){this.description=t}effectActivated(){console.log("Effect activated")}toJSON(){return{id:this.id,type:this.type,isPlayable:this.isPlayable,description:this.description,class:"SpecialCard"}}}const Mi=[new q(1,"serve",!1,"midLeft","midRight","midLeft","midRight","short_serv","short_serv"),new q(2,"serve",!1,"midLeft","midRight","longLeft","longRight","long_serv","long_serv"),new q(3,"serve",!1,"midLeft","midRight","midLeft","longRight","short_serv","long_serv"),new q(4,"serve",!1,"midLeft","midRight","longLeft","midRight","long_serv","short_serv"),new q(5,"technical",!1,"longLeft","longRight","shortLeft","shortRight","slice","slice"),new q(6,"technical",!1,"longLeft","longRight","longLeft","shortLeft","clear","drop"),new q(7,"technical",!1,"shortLeft","midRight","shortRight","midLeft","spin","attack"),new q(8,"technical",!1,"shortRight","midRight","shortRight","midLeft","netDrop","drop"),new q(9,"technical",!1,"longLeft","longRight","longLeft","longRight","clear","clear"),new q(10,"technical",!1,"shortLeft","shortRight","longLeft","longRight","lift","lift"),new q(11,"technical",!1,"midLeft","midRight","midRight","longLeft","smash","smash"),new q(12,"technical",!1,"longLeft","midRight","midLeft","longRight","smash","smash"),new q(13,"technical",!1,"shortLeft","longRight","shortLeft","longRight","netDrop","clear"),new q(14,"technical",!1,"midLeft","midRight","shortLeft","midRight","block","drive"),new q(15,"technical",!1,"longLeft","longRight","midLeft","longRight","defense","defense"),new q(16,"technical",!1,"midLeft","longRight","longLeft","shortLeft","lob","drop"),new q(17,"technical",!1,"shortLeft","midRight","midRight","midLeft","rush","attack"),new q(18,"technical",!1,"midLeft","midRight","longRight","longLeft","lob","defense"),new q(19,"technical",!1,"shortLeft","shortRight","shortLeft","midRight","netDrop","drive"),new q(20,"technical",!1,"longLeft","longRight","shortLeft","midRight","drop","drive"),new q(21,"technical",!1,"longLeft","midRight","midLeft","shortRight","slice","block"),new q(22,"technical",!1,"midLeft","shortRight","midRight","shortLeft","attack","netDrop"),new q(23,"technical",!1,"midLeft","shortRight","shortLeft","midLeft","block","drive"),new q(24,"technical",!1,"longLeft","longRight","longRight","shortLeft","clear","drop"),new q(25,"technical",!1,"longLeft","shortRight","midRight","shortRight","drop","spin"),new q(26,"technical",!1,"longLeft","midRight","midLeft","shortRight","slice","block"),new q(27,"technical",!1,"shortLeft","longRight","midRight","midLeft","drive","drop"),new q(28,"technical",!1,"longLeft","longRight","longRight","midLeft","defense","defense"),new q(29,"technical",!1,"longLeft","longRight","shortRight","longLeft","drop","clear"),new q(30,"technical",!1,"midLeft","midRight","shortRight","shortLeft","drop","drop"),new q(31,"technical",!1,"midLeft","shortRight","midLeft","longLeft","drive","lift"),new q(32,"technical",!1,"shortLeft","shortRight","midLeft","shortLeft","rush","spin"),new q(33,"technical",!1,"shortLeft","shortRight","longRight","midLeft","lift","drive"),new q(34,"technical",!1,"midLeft","midRight","longLeft","longRight","lob","lob"),new q(35,"technical",!1,"shortLeft","shortRight","midLeft","longRight","rush","lift"),new q(36,"technical",!1,"midLeft","midRight","midLeft","shortLeft","defense","block"),new q(37,"technical",!1,"longRight","shortRight","midRight","longLeft","slice","rush"),new q(38,"technical",!1,"longLeft","midRight","shortRight","midRight","drop","smash"),new q(39,"technical",!1,"longLeft","shortRight","shortRight","longRight","drop","lift"),new q(40,"technical",!1,"longLeft","shortRight","longRight","midRight","clear","drive"),new q(41,"technical",!1,"shortLeft","shortRight","longRight","longLeft","rush","lift"),new q(42,"technical",!1,"midLeft","midRight","midRight","shortLeft","defense","block"),new q(43,"technical",!1,"shortLeft","longLeft","shortLeft","midLeft","spin","slice"),new q(44,"technical",!1,"longRight","midRight","longRight","midLeft","clear","drive"),new q(45,"technical",!1,"shortLeft","midLeft","shortRight","shortLeft","netDrop","block"),new Xe(46,"special",!1,"winPoint"),new Xe(47,"special",!1,"winPoint"),new Xe(48,"special",!1,"challenge"),new Xe(49,"special",!1,"calledOut"),new Xe(50,"special",!1,"calledOut"),new Xe(51,"special",!1,"joker"),new Xe(52,"special",!1,"serveOut"),new Xe(53,"special",!1,"winningSmash")],Cn={short_serv:"Service court",long_serv:"Service long",drop:"Amorti",netDrop:"Contre-amorti",spin:"Spin",clear:"Dégagé",lob:"Lob",lift:"Lift",block:"Bloc",smash:"Smash",defense:"Défense",drive:"Mi-court",rush:"Rush",slice:"Slice",attack:"Attaque",serveOut:"Faute de service",winningSmash:"Smash gagnant",winPoint:"Point gagnant",calledOut:"Challenge OUT",challenge:"Challenge",joker:"Joker"},po={winPoint:"Gardez cette carte pour plus tard ou ajoutez-la à votre coup technique. Vous marquez, sauf si l’adversaire joue Challenge OUT.",calledOut:"Contrez un coup accompagné de Point gagnant ou la carte Smash gagnant. Vous devez déjà avoir OUT en main. Vous marquez et prenez le service.",challenge:"Contestez un coup technique ordinaire. L’arbitre répond au hasard, une chance sur deux. OUT, vous marquez. IN, votre adversaire marque.",winningSmash:"Sur un dégagé, un lob, un lift, une défense ou un service long, vous marquez sauf si l’adversaire joue Challenge OUT.",serveOut:"Le service adverse finit dans le filet. Vous marquez le point et prenez le service.",joker:"Sur un service ou un coup technique ordinaire, vous imposez un retour technique depuis le mi-court gauche ou droit."};function Et(e,t,n){const o=Cn[e];return n===void 0?o:o+(e==="defense"||e==="attack"?" gagnante":" gagnant")}const zo=Cn,nn={beginner:{name:"Débutant",detail:"Il renvoie souvent des coups faciles et tente peu de combinaisons."},intermediate:{name:"Intermédiaire",detail:"Il combine ses cartes et garde son Joker en réserve."},expert:{name:"Expert",detail:"Il mémorise les cartes jouées et anticipe vos retours."}};function ia(e,t){const n=new Set([...e.hand,...e.pile]);let o=e.stock;for(let s=e.history.length-1;s>=0;s--){const i=e.history[s];if(!(i.move!=="point"&&i.move!=="let")){if(i.set!==e.set||!i.played||i.played.length>o)break;for(const r of i.played)n.add(r);o-=i.played.length}}return{unseen:new Set(t.filter(s=>!n.has(s))),unknownStock:o}}function $s(e,t,n){if(!t)return 1;if(n>e-t)return 0;let o=1;for(let s=0;s<n;s++)o*=1-t/(e-s);return o}function ra(e,t){const n=Object.values(e).filter(([l])=>l.move!=="short_serv"&&l.move!=="long_serv"),o=n.map(([l])=>l.id),s=n.flat(),i=new Map(s.map(l=>[l,s.filter(d=>t(l,d))])),r=s.filter(l=>l.move==="calledOut");function a(l){const d=l.moves.filter(h=>h.from),f=d.map(h=>new Set(i.get(h).map(m=>m.id).filter(m=>!l.hand.includes(m))).size),u=Math.max(...f);return d.filter((h,m)=>f[m]===u)}function c(l){const{unseen:d,unknownStock:f}=ia(l,o),u=new Set(l.hand),h=r.filter(g=>d.has(g.id)).length,m=$s(d.size,h,l.opposingCount),w=l.decisive?0:.1,v=h?m-w:1;let y=-1/0,S={face:l.moves[0]};for(const g of l.moves){if(g.move==="winningSmash"){m>y&&(y=m,S={face:g});continue}if(g.move==="challenge"){const O=.5-w;O>y&&(y=O,S={face:g});continue}const p=i.get(g).filter(O=>d.has(O.id)),b=new Set(p.map(O=>O.id)).size,M=$s(d.size,b,l.opposingCount+Math.min(3,f)),T=p.filter(O=>i.get(O).some(x=>x.id!==g.id&&x.move!=="challenge"&&u.has(x.id))).length/Math.max(1,p.length),E=M+(1-M)*(.18+.48*T)-(g.move==="joker"?w:0);E>y&&(y=E,S={face:g}),g.from&&l.bonus!==void 0&&v>y&&(y=v,S={face:g,bonus:l.bonus})}return S}return(l,d,f)=>{const u=v=>v[Math.floor(f()*v.length)];if(d==="beginner"){const v=f()<.5?a(l):[],y=u(v.length?v:l.moves);return{face:y,bonus:y.from&&f()<.1?l.bonus:void 0}}const h=l.moves.find(v=>v.move==="calledOut"||v.move==="serveOut");if(h)return{face:h};if(d==="expert")return c(l);const m=l.moves.find(v=>v.move==="winningSmash");if(m)return{face:m};const w=l.moves.filter(v=>v.from);return w.length?{face:u(w),bonus:l.bonus}:{face:l.moves.find(v=>v.move!=="challenge")??l.moves[0]}}}const En=[5,8,15],aa={5:10,8:15,15:21},Rn=e=>aa[e]??21,_t=1,$e={shortLeft:"Filet gauche",shortRight:"Filet droit",midLeft:"Mi-court gauche",midRight:"Mi-court droit",longLeft:"Fond gauche",longRight:"Fond droit"},K={};for(const e of Mi){const t=e.id;"first_shot"in e?K[t]=[{id:t,move:e.first_shot,from:e.first_position,to:e.first_target},{id:t,move:e.second_shot,from:e.second_position,to:e.second_target}]:K[t]=[{id:t,move:e.description}]}function Zn(e){const t=[...e];for(let n=t.length-1;n>0;n--){const o=Math.floor(Math.random()*(n+1));[t[n],t[o]]=[t[o],t[n]]}return t}const Ut=e=>e===0?1:0,Oo=e=>e.move==="short_serv"||e.move==="long_serv",cn=e=>e.winPoint!==void 0||e.move==="winningSmash",ut=e=>e==="calledOut"||e==="challenge";function bs(e,t){var n;if(Oo(t)||t.move==="winPoint")return!1;if(cn(e))return t.move==="calledOut";if(e.move==="joker")return!!((n=t.from)!=null&&n.startsWith("mid"));if(!e.to)return!1;switch(t.move){case"serveOut":return Oo(e);case"calledOut":return!1;case"challenge":return!Oo(e);case"joker":return!0;case"winningSmash":return["clear","lob","lift","defense","long_serv"].includes(e.move);default:return t.from===e.to&&_o(e.move,t.move)}}function Nn(e,t){return K[t].filter(n=>bs(e.top,n))}function Hn(e){return e.hands[e.turn].flatMap(t=>Nn(e,t))}function mo(e){return e.hands[e.turn].find(t=>K[t][0].move==="winPoint")}function vs(e){return e.phase!=="rally"||mo(e)===void 0?[]:Hn(e).filter(t=>t.from!==void 0)}function Ti(e){const t=e.services.shift();e.services.push(t),e.top=K[t][e.scores[e.server]%2===0?1:0],e.turn=Ut(e.server),e.draws=0,e.phase="rally",e.pointReason="",e.history.push({player:e.server,move:e.top.move,from:e.top.from,zone:e.top.to}),Go(e)}function go(e=15,t=!1,n=1){const o=t?[9,15,12,16,5,46,51]:[],s=Mi.filter(c=>c.type!=="serve").map(c=>c.id),i=Zn(s.filter(c=>!o.includes(c))),a={hands:[t?o:i.splice(0,7),i.splice(0,7)],deck:i,services:t?[2,...Zn([1,3,4])]:Zn([1,2,3,4]),pile:[],scores:[0,0],sets:[],goal:e,turn:0,top:K[2][1],draws:0,lets:[_t,_t],server:n,phase:"rally",pointReason:"",history:[]};return Ti(a),a}function ws(e){return Math.max(0,Math.min(3-e.draws,e.deck.length))}function yo(e){const t=[0,0];for(const[n,o]of e)t[n>o?0:1]++;return t}function on(e){return e.sets.length+(e.phase==="over"||e.phase==="set"?0:1)}function Bt(e,t,n){return e>=n&&(e-t>=2||e>=Rn(n))}function Mn(e,t,n){e.scores[t]++,e.server=t,e.pointReason=n,e.history.push({player:t,move:"point",score:e.scores.join(" – "),set:e.sets.length+1,played:e.pile}),e.phase="point",Bt(e.scores[t],e.scores[Ut(t)],e.goal)&&(e.sets=[...e.sets,e.scores],e.phase=yo(e.sets)[t]===2?"over":"set")}function la(e,t){e.lets[e.turn]--,e.pointReason=t+" · Let",e.history.push({player:e.turn,move:"let",score:e.scores.join(" – "),set:e.sets.length+1,played:e.pile}),e.phase="let"}function Go(e){if(!Hn(e).length){if(cn(e.top))Mn(e,Ut(e.turn),Et(e.top.move,e.top.from,e.top.winPoint)+" · Aucun Challenge OUT");else if(ws(e)===0){const t=e.draws===3?"Trois pioches sans réponse":"Pioche épuisée";e.lets[e.turn]>0?la(e,t):Mn(e,Ut(e.turn),t)}}}function js(e,t){for(;e.length<7&&t.length;)e.push(t.shift())}function Uo(e,t,n=Math.random){var r,a;if(t.type==="next"&&e.phase==="set"){const c=go(e.goal,!1,e.server);return{...c,sets:e.sets,history:[...e.history,...c.history]}}const o={...e,scores:[...e.scores],hands:[[...e.hands[0]],[...e.hands[1]]],deck:[...e.deck],services:[...e.services],pile:[...e.pile],history:[...e.history],lets:[...e.lets??[_t,_t]]};if(t.type==="next"){if(o.phase!=="point"&&o.phase!=="let")return e;o.deck.push(...Zn(o.pile)),o.pile=[];for(const c of o.hands)js(c,o.deck);return Ti(o),o}if(o.phase!=="rally")return e;const s=o.turn,i=o.hands[s];if(t.type==="draw"){if(Hn(o).length||!ws(o))return e;i.push(o.deck.shift()),o.draws++,o.history.push({player:s,move:"draw"}),Go(o)}else if(t.type==="play"){const c=i.indexOf(t.card),l=(r=K[t.card])==null?void 0:r[t.face];if(c===-1||!l||!bs(o.top,l))return e;const d=t.winPoint;if(d!==void 0&&(!i.includes(d)||((a=K[d])==null?void 0:a[0].move)!=="winPoint"||!l.from))return e;i.splice(c,1),o.pile.push(l.id),d!==void 0&&(i.splice(i.indexOf(d),1),o.pile.push(d));const f=l.move!=="challenge"?void 0:n()<.5?"out":"in";switch(o.top=l.move==="winningSmash"?{...l,smashFrom:e.top.to}:f?{...l,call:f}:d===void 0?l:{...l,winPoint:d},o.history.push({player:s,move:l.move,from:l.from,zone:l.to,winPoint:d,...f&&{call:f}}),js(i,o.deck),o.turn=Ut(s),o.draws=0,l.move){case"serveOut":Mn(o,s,"Faute de service");break;case"calledOut":Mn(o,s,"Challenge OUT sur "+Et(e.top.move,e.top.from,e.top.winPoint).toLowerCase());break;case"challenge":Mn(o,f==="out"?s:Ut(s),"Challenge sur "+Et(e.top.move).toLowerCase()+" · "+f.toUpperCase());break;default:Go(o)}}return o}function Wt(e,t){return{type:"play",card:e.id,face:K[e.id].indexOf(e),winPoint:t}}const ca=ra(K,bs);function da(e,t="intermediate",n=Math.random){const o=Hn(e);if(!o.length)return{type:"draw"};const s=e.turn,i=Ut(s),[r,a]=[e.scores[s],e.scores[i]],{face:c,bonus:l}=ca({moves:o,hand:e.hands[s],bonus:mo(e),opposingCount:e.hands[i].length,stock:e.deck.length,pile:e.pile,history:e.history,set:on(e),decisive:Bt(r+1,a,e.goal)||Bt(a+1,r,e.goal)},t,n);return Wt(c,l)}function Ms(e,t){const n=e.startsWith("short")?.415:e.startsWith("mid")?.254:.093,o=e.endsWith("Left")?.255:.745;return t===0?{x:n,y:o}:{x:1-n,y:1-o}}function ua(e,t){const{x:n,y:o}=Ms(e,t);return{x:o*100,y:(1-n)*140}}const Pt=[1,2,3,4,5,6,46,7,8,45,9,10,11,12,49,13,14,15,16,47,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,48,50,52,53,39,40,41,42,43,44,51];let qs=121419;const Io=()=>(qs=Math.imul(qs,1664525)+1013904223>>>0)/4294967296,Wo=(e,t)=>Array.from({length:e},(n,o)=>t(o)).join(""),fa=Wo(27,e=>{let t="",n=-892+Math.round(Io()*306),o=75+e*22;for(;n<2100;){const s=216+Math.round(Io()*163);t+='<rect x="'+n+'" y="'+o+'" width="'+s+'" height="22" fill="'+["#d39e67","#deae73","#dfb277","#d49e67","#d5a26c","#e0ad71"][Math.floor(Io()*6)]+'" stroke="#b2855d" stroke-opacity=".62" stroke-width="1"/>',t+='<path d="M'+(n+20)+" "+(o+7)+"q"+s*.2+" -3 "+s*.65+" 1l-"+s*.21+' -.3" fill="none" stroke="#885235" stroke-opacity=".19"/>',n+=s}return t}),ha=[0,0].map((e,t)=>'<g transform="translate('+(t?63:-63)+' 67)"><rect x="-37" y="-42" width="74" height="92" rx="8" fill="#10232a"/><rect x="-35" y="-42" width="70" height="87" rx="7" fill="#f3e7c7"/><path d="M-35 2h70v37q0 6 -6 6h-58q-6 0 -6 -6Z" fill="#e1d7bc"/><text id="score'+t+'" y="28" font-size="80" font-weight="800" fill="#142f3a">'+e+'</text><path d="M-35 2H35" stroke="#685f4a" opacity=".6" stroke-width="1.8"/><path d="M-18 -47v12M18 -47v12" stroke="#102231" stroke-width="8" stroke-linecap="round"/><path d="M-19 -47v10M17 -47v10" stroke="#a9b5a7" stroke-width="3" stroke-linecap="round"/></g>').join(""),_s=(e,t)=>{const n=ua(e,t);return[n.x*2.98,n.y*2.94]};function zs(e){const t=e.map(({from:n,to:o})=>{const[s,i]=_s(n,0),[r,a]=_s(o,1),c=n.endsWith("Left")?"#113faa":"#c73335",l=Math.atan2(r-s,i-a)*180/Math.PI;return{path:'<path d="M'+s+" "+i+"L"+r+" "+a+'" fill="none" stroke="'+c+'" stroke-dasharray="8 12" stroke-linecap="round" stroke-width="7.5"/>',ends:'<g transform="translate('+s+" "+i+") rotate("+l+')"><path d="M-25 -14Q-27 21 0 21Q27 21 25 -14" fill="none" stroke="'+c+'" stroke-width="9" stroke-linecap="round"/><circle r="16" stroke="#f6f1d8" stroke-width="3" fill="'+c+'"/></g><g transform="translate('+r+" "+a+") rotate("+l+')" class="whiteBird"><use href="#birdPrint"/></g>'}});return'<rect width="298" height="412" rx="3" fill="#66b67d"/><path d="M0 0H298V412H0ZM23 0V412M275 0V412M0 24H298M0 388H298M149 0V144M149 268V412M0 144H298M0 268H298" stroke="#fffde8" stroke-width="4" fill="none"/><path d="M0 206H298" stroke="#f8f6dd" stroke-dasharray="9 6" stroke-width="5"/><path d="M-3 197V215M301 197V215" stroke-width="7" stroke="#263641"/>'+t.map(n=>n.path).join("")+t.map(n=>n.ends).join("")}const pa=["shortLeft","midLeft","longLeft","shortRight","midRight","longRight"].map(e=>({from:e,to:e.endsWith("Left")?"midRight":"midLeft"})),Ue=e=>Et(e.move,e.from,e.winPoint),kn=e=>[...new Set(K[e].map(Ue))].join(" / ");function ma(e){const t={winPoint:"POINT",winningSmash:"SMASH",calledOut:"OUT !",challenge:"IN / OUT",serveOut:"FAUTE"}[e],n={winPoint:"GAGNANT",winningSmash:"GAGNANT",calledOut:"CHALLENGE",challenge:"CHALLENGE",serveOut:"DE SERVICE"}[e],o=`<g transform="translate(152 55) skewY(-15)">
    <path d="M0 0H120V158H0Z" fill="#12172c"/>
    <g fill="none" stroke="#9e9bd7" stroke-width="3">
      ${Wo(7,r=>`<path d="M${r*19} 0q${(7-r)*5} 65 0 157"/>`)}
      ${Wo(8,r=>`<path d="M0 ${r*19}h120"/>`)}
    </g>
    <path d="M-4 0H123" stroke="#f8f6ff" stroke-width="14"/>
  </g><g class="whiteBird" transform="translate(109 114) rotate(77) scale(2.03)"><use href="#birdPrint"/></g>`;return'<rect width="298" height="412" rx="4" fill="#41876f"/>'+(e==="winPoint"?'<path fill="none" stroke="#f8d182" stroke-width="14" d="M92 57H55Q48 134 133 136M206 57H243Q251 134 165 136"/><path fill="#f3bf52" d="M86 34H212Q210 144 160 148V177H191V192H107V177H139V148Q87 142 86 34Z"/><path d="M104 47H117Q116 111 139 133Q106 119 104 47" fill="#fff1be"/>':e==="winningSmash"?'<path d="M18 45L207 119L139 123L177 156Z" fill="#e05236"/><g transform="translate(193 139) rotate(126) scale(2.5)" class="whiteBird"><use href="#birdPrint"/></g>':e==="serveOut"?o:e==="challenge"?`<path d="M0 0H298V68L0 184Z" fill="#a33a4c"/><circle cx="149" cy="126" r="67" fill="#10232a" fill-opacity=".24"/>
    <path d="M0 184L298 68" stroke="#fff5da" stroke-width="14"/><circle cx="149" cy="126" r="67" fill="none" stroke="#ffda82" stroke-width="7" stroke-dasharray="26 15"/>
    <circle cx="136" cy="131" r="13" fill="#182f39"/><g class="whiteBird" transform="translate(163 111) rotate(-118) scale(1.6)"><use href="#birdPrint"/></g>`:'<path d="M0 184L298 68" stroke="#fff5da" stroke-width="14"/><circle cx="127" cy="93" r="13" fill="#182f39"/><g class="whiteBird" transform="translate(163 79) rotate(-118) scale(1.86)"><use href="#birdPrint"/></g>')+'<g font-family="Barlow" font-weight="900" font-style="italic" text-anchor="middle" transform="rotate(-6 149 274)"><text x="149" y="280" font-size="'+(t.length>6?68:80)+'" fill="#fff4d8">'+t+'</text><text x="149" y="341" font-size="56" fill="#ffda82">'+n+"</text></g>"}function ga(e){const t=K[e],n=t[0],o=t.every(l=>l.move==="smash"),s=n.from?kn(e).toUpperCase():n.move==="joker"?"JOKER":"SPÉCIALE",i=n.from?zs(t):n.move==="joker"?zs(pa):ma(n.move),r=e<=4?"#b5463c":"#795087",a=o?61:Math.min(51,Math.floor(583/s.length));return'<g id="face-'+e+'"><rect y="6" width="360" height="514" rx="15" fill="#a58f73"/><rect width="360" height="514" rx="15" fill="'+r+'"/><rect x="5" y="5" width="350" height="504" rx="11" fill="none" stroke="#f1cbbd" stroke-opacity=".44" stroke-width="2.5"/>'+(o?'<path d="M37 24H70L62 36H79L47 60L52 44H35L44 33H31Z" fill="#ffcc72"/>':"")+'<text x="180" y="'+(39+a*.33)+'" font-family="Barlow" font-size="'+a+'" font-weight="'+(o?900:800)+'" font-style="'+(o?"italic":"normal")+'" text-anchor="middle" fill="'+(n.from?"#fff3d4":"#ffdc8d")+'">'+s+'</text><g transform="translate(31 77)">'+i+'</g><rect width="360" height="514" rx="15" fill="url(#paper)" opacity=".07"/></g>'}function ya(e){const n={paper:'<pattern id="paper" patternUnits="userSpaceOnUse" width="192" height="192"><image href="'+oa+'" width="192" height="192"/></pattern><image id="birdPrint" x="-35" y="-35" width="70" height="70" href="'+sa+'"/>',faces:Pt.map(ga).join(""),hall:ea.replace("@@PLANKS@@",fa),desk:ta,head:na.replace("@@SCORES@@",ha)};e.innerHTML=Kr.replace(/@@(\w+)@@/g,(o,s)=>n[s])}const st=(e,t,n)=>e+(t-e)*n;function Ts(e){return e=Math.max(0,Math.min(1,e)),e*e*(3-2*e)}function ba(e,t,n,o,s){const i=Ts(Math.hypot(t,n)/(180*e.scale)),r=Math.tanh(t/(500*e.scale)),a=s?0:i;return{pose:{x:e.x+t,y:e.y+n-(o?148*i:14*a)*e.scale,scale:e.scale,angle:st(e.angle,-2.5*r,a),pitch:-9*a,yaw:12*r*a},lift:a}}function va(e,t,n,o){const s=Ts(o),i=4*s*(1-s)*n,r=Math.tanh((t.x-e.x)/300);return{pose:{x:st(e.x,t.x,s),y:st(e.y,t.y,s)-36*i,scale:st(e.scale,t.scale,s),angle:st(e.angle,t.angle,s)+4*i*r,pitch:e.pitch*(1-s)+6*i,yaw:e.yaw*(1-s)-14*i*r},lift:n*(1-s)}}function wa(e,t,n,o,s){const r=Math.abs(t.y-e.y)>160*e.scale?0:.16*o/Math.max(1,s-1),a=Ts((n-r)/(1-r)),c=4*a*(1-a)*Math.tanh((t.x-e.x)/160);return{x:st(e.x,t.x,a),y:st(e.y,t.y,a)-9*Math.abs(c),scale:st(e.scale,t.scale,a),angle:st(e.angle,t.angle,a)+1.65*c}}const{lerp:ke,smoothstep:Oe}=Ve,Ct=Math.PI/180,mt=.063,Ma=360;function Ta(e,t,n,o){const{x:s,y:i,z:r}=t.position,a=o/(n.position.z-r),c=a*mt*t.scale.x/Ma;e.makeRotationFromQuaternion(t.quaternion);const l=e.elements;for(const d of[0,4,8]){const f=d===4?-c:c;l[d]*=f,l[d+1]*=-f,l[d+2]*=f,l[d+3]=-l[d+2]/o}return e.setPosition(s*a,-i*a,0),e}const La=1.96,Qo=.4,Gs=1.52+Qo;function Aa(){const e=t=>Array.from({length:7},(n,o)=>({x:800+(o-3)*(t?77:160),y:t?60:825,width:t?68:144,angle:(o-3)*(t?-1.35:1.04),kind:t?"rival":"hand",index:o}));return[...e(!0),...e(!1),{kind:"deck",x:1500,y:380,width:137,angle:6},{kind:"serve",x:100,y:380,width:151,angle:-3.5}]}function Sa(e=Aa(),t=1600,n=1e3,o=!1){const s=new hs,i=new hi(43,t/n,.005,5),r=e.map(f=>{const u=new ps;return u.name=f.kind+(f.index??""),s.add(u),u});let a;function c(f,u,h,m=u/2){i.aspect=f/u,i.updateProjectionMatrix();const w=u/(2*Math.tan(i.fov*Ct/2)),v=h.find(y=>y.kind==="hand").width/mt;a={w:f,h:u,slots:h,netY:m,focal:w,unit:v,distance:w/v}}c(t,n,e);function l(f){const{w:u,h,slots:m,netY:w,unit:v,distance:y}=a,S=Ve.clamp((f-.46)/Qo,0,1),g=f-S*Qo;i.position.z=i.focus=y,r.forEach((p,b)=>{const{kind:M,index:A,angle:T,x:E,y:O,width:x,hidden:C}=m[b],k=A!==void 0,F=M==="serve",B=M==="rival"?-1:1,P=k?(A-3)/3:F?-1:1,H=b/r.length,D=b%2?1:-1,z=Oe(S,0,.4)-Oe(S,.4+H*.27,.71+H*.29),G=k?(B>0?A:6-A)*.024:0,W=Oe(g,G*.55,.38+G*.52),Y=k?.46+G:F?.79:.54,ee=k?(B>0?1.29:1.16)+G:F?1.5:1.18,J=Oe(g,Y,ee),se=W-J,ye=Math.sin(Math.PI*J),Ze=Math.sin(Math.PI*W),tt=F||M==="hand"&&!C?Oe(g,Y+.12,ee-.1):0,fn=k?Math.min(u*(u<h?.1:.19),h*.34)*P:0,R=se*(.025+H*.012)+Ze*.033+ye*(.035+.016*H)+z*.012,V=Math.min(u,h)*(k?-B*(.07-P**2*.08):-.08),j=(1-R/y)/v;p.position.set(((E-u/2)*(1-se)+fn*ye)*j+se*(H-.5)*.006+D*z*mt*.77,(h/2-ke(O,w,se)+V*ye)*j,R),p.scale.setScalar(ke(x/(mt*v),1.13,se)),p.rotation.set(B*(Ze*24-ye*20)*Ct,Math.PI*tt+(P*(ye*24-Ze*14)+D*z*15)*Ct,(ke(-T,-9+12*H,se)+P*(Ze*18-ye*23)-D*z*10)*Ct,"ZXY"),p.userData.lift=se+ye*.3})}function d(f){const{w:u,h,slots:m,focal:w,unit:v,distance:y}=a,S=Math.min(u,h),g=Math.min(u*.55,h*.414),p=Oe(f,.12,1.5),b=Oe(f,0,.32),M=w*mt/g+.035;i.position.z=ke(M,y,p),i.focus=ke(w*mt/g,y,Oe(f,.45,1.78)),r.forEach((A,T)=>{const E=m[T],{kind:O,index:x}=E,C=O==="rival",k=O==="serve",F=C||O==="hand",B=F?(x-3)/3:k?-1:1,P=C?-1:1,H=r.length-1-T,D=F?(C?6-x:x)*.041:0,z=F?(C?1.245:1.472)+D:k?1.905:1.41,G=F?.13+D*.56:k?.33:.31,W=F?.735+D*.44:k?.99:.78,Y=Oe(f,G,W),ee=Oe(f,W-.092,z),J=Math.sin(Math.PI*Oe(f,G,z)),se=Math.sin(Math.PI*2*(f-G)/(z-G))*J,ye=Math.sin(Math.PI*Oe(f,z-.078,z+.048)),Ze=k?Oe(f,1.015,1.443):O==="hand"&&!E.hidden?Oe(f,.747+D,1.199+D):0,tt=F?.5+B*.329+P*(.029+.011*Math.cos(x*3)):k?.45:.855,fn=F?.47+P*(.251-.077*B**2+.029*Math.cos(x*2.45)):k?.458:.457,R=F?Math.sin(2.4*x+P):0,V=S*se,j=ke(ke(u*.5+S*(.037*(1-b)-.0016*H),u*tt,Y),E.x,ee)+V*(F?.061*P:-.048)+S*(k?-.092:.018*R)*Math.sin(ee*Math.PI),le=ke(ke(h*.5+S*(.074*(1-b)+.0021*H),h*fn,Y),E.y,ee)+V*(F?.036*R:.029)-S*(k?.104:.013)*Math.sin(ee*Math.PI)-ye*E.width*.017,Re=F?Math.min(u*.139,h*.189)*(1+.17*R):S*(k?.234:.157),Le=g*(.84+.16*b)/(1+H*.008),nt=ke(ke(Le,Re,Y),E.width,ee)*(1+.022*ye),Vs=ke(1,E.width/(v*mt),ee),ko=w*mt*Vs/nt;A.position.set((j-u/2)*ko/w,(h/2-le)*ko/w,i.position.z-ko),A.scale.setScalar(Vs);const Fr=F?-B*32-P*16+9*R:k?9:-21,Vr=ke(ke(-13+19*b+H*.55,Fr,Y),-E.angle,ee),Br=(-18+24*b)*(1-Y)+J*(F?20*P+12*R:-8),Dr=(24-33*b)*(1-Y)+J*(F?-B*37+19*R:k?-9:32);A.rotation.set(Br*Ct,Dr*Ct+Ze*Math.PI,(Vr+se*(F?34:-13))*Ct,"ZXY"),A.userData.lift=1-ee})}return{scene:s,camera:i,items:r,at:o?l:d,resize:c,duration:o?Gs:La,fps:60,keys:o?[0,.21,.45,.62,.74,.86,1.18,1.48,1.75,Gs]:[0,.24,.46,.74,.98,1.22,1.52,1.78,1.96]}}function Pn(e){return e==="Vous"?"vous":e==="Ordinateur"?"l’ordinateur":/^Joueur [12]$/.test(e)?"le "+e.toLowerCase():e}function xa(e,t,n,o){const s=e===1?"Premier set":"Deuxième set",i=Pn(t);return{set:s,who:i,title:s+" remporté par "+i,points:[n[o],n[1-o]]}}const we=(e,t,n)=>{const o=Math.min(1,Math.max(0,(e-t)/(n-t)));return o*o*(3-2*o)};function Ea(e,t,n,o,s=!1){const i=document.createElement("div");i.id="setBanner",i.setAttribute("role","status"),i.innerHTML=`<div class="setRibbon">
    <div class="setHeading"><strong></strong> <span>remporté par</span></div>
    <div class="setLine"><strong></strong><b></b><b></b></div>
  </div>`;const r=i.firstElementChild,[a,c]=r.children,[l,d,f]=c.children;a.firstElementChild.textContent=t.set,l.textContent=t.who,d.textContent=t.points[0],f.textContent=t.points[1],i.setAttribute("aria-label",t.title+", "+t.points.join(" à ")),e.inert=!0,e.after(i);let u=!1;function h(w){const v=we(w,.865,1),y=we(w,0,.155),S=we(w,.075,.26),g=we(w,.19,.32);i.style.opacity=1-v,a.style.opacity=y,a.style.transform=`translateX(${-12*(1-y)+8*v}%)`,c.style.clipPath=`inset(0 ${100*(1-S)}% 0 ${100*v}%)`,c.style.transform=`translateX(${6*(1-S)}%) skewX(-9deg)`;for(const p of[d,f])p.style.transform=`translateY(${100*(1-g)}%)`;!s&&!u&&w>=.08&&(u=!0,n("paper",{rate:.76,pan:-.15}))}function m(w=!1){i.remove(),e.inert=!1,w||o()}return s?(h(.5),{ms:2e3,finish:m}):(h(0),{ms:2460,render:h,finish:m})}function Ra(e){return we(e,-.27,.01)*(1-we(e,.66,.93))}function ka(e,t,n,o){const s=document.createElement("div");s.id="moneytime",s.setAttribute("role","status"),s.innerHTML=`<div class="moneyBoard">
    <div class="tieScore"><b>${t[0]}</b><span>Égalité</span><b>${t[1]}</b></div>
    <strong>Money<em>time</em></strong>
    <div class="tieRule">Deux points d’écart pour gagner</div>
  </div>`,s.setAttribute("aria-label","Égalité "+t.join(" à ")+". Moneytime. Deux points d’écart pour gagner.");const[i,r,a]=s.firstElementChild.children;e.inert=!0,e.after(s);function c(d){const f=we(d,0,.13),u=we(d,.055,.22),h=we(d,.16,.3),m=we(d,.87,1);s.style.opacity=f*(1-m),i.style.transform=`translateY(${-60*(1-f)}%)`,r.style.transform=`scale(${.77+.23*u+.06*Math.sin(u*Math.PI)})`,r.style.opacity=u,a.style.transform=`translateY(${45*(1-h)}%)`,a.style.opacity=h}function l(d=!1){s.remove(),e.inert=!1,d||o()}return c(n?.5:0),{ms:n?1800:2540,render:n?void 0:c,finish:l}}const Dt=e=>document.getElementById(e);function Us(e){function t(n,o,s,i,r){const{a,b:c,e:l,f:d}=n.getScreenCTM();return{kind:o,index:r,face:i,hidden:!i,x:l,y:d,width:s*Math.hypot(a,c),angle:Math.atan2(c,a)*180/Math.PI}}return[...Array.from(Dt("rivalHand").children,(n,o)=>t(n,"rival",208*1.73,null,o)),...Array.from(Dt("hand").children,(n,o)=>t(n,"hand",360,n.dataset.id,o)),t(Dt("stackTop"),"deck",208),t(Dt("playedCard"),"serve",360,e)]}function Li(e){const t=document.createElement("div");t.className="dealPaper",t.dataset.slot=e.kind;const n='<svg viewBox="-104 -150 208 300"><use href="#newBack"/></svg>',o=e.face?'<svg viewBox="0 0 360 520"><use href="#face-'+e.face+'"/></svg>':n,s=r=>"<div>"+r+'<span class="foil"></span><span class="tint"></span></div>',i=e.kind==="moving"?2:4;return t.innerHTML=s(n)+s(o)+"<i></i>".repeat(i),{paper:t,foil:t.querySelectorAll(".foil"),tint:t.querySelectorAll(".tint")}}function Oa(e,t,n,o,s=""){const i=!!s,r=Us(t),a=Dt("deck"),c=Dt("previous"),l=Sa(r,innerWidth,innerHeight,i),d=document.createElement("div");d.id="deal",d.setAttribute("aria-hidden","true");const f=document.createElement("div");f.className=i?"dealCourt":"dealGym",d.prepend(f);const u=r.map(Li);for(const{paper:x}of u)d.append(x);e.append(d);const h=new ms;let m;const w=new wt,v=new wt,y=new wt(-.44,.6,.9).normalize(),S=i?[[.05,"hand0",.86],[.18,"rival1",.96],[.42,"deck",.75],[.57,"rival6",1.11],[.67,"rival5",1.38],[.75,"hand3",1.24],[.84,"serve",.92],[1.01,"rival6",1.11],[1.18,"hand2",1.02],[1.41,"hand5",1.16],[1.65,"hand6",1.24],[1.82,"serve",.94]]:[[.035,"serve",.73],[.185,"deck",.86],[.36,"hand0",.95],[.51,"rival6",1.09],[.765,"rival1",.84],[.924,"hand0",1.07],[1.104,"hand4",1.19],[1.274,"rival2",.96],[1.415,"deck",1.14],[1.535,"hand3",1.27],[1.665,"hand6",1.17],[1.825,"serve",.91]],g=new wt;let p=0;const b=l.duration+(i?.93:0);let M,A=!1;i&&(M=document.createElement("strong"),M.id="newSet",M.textContent=s,M.setAttribute("role","status"),e.after(M));function T(x=Us(t)){A=!1;const C=Dt("courtBounds").getBoundingClientRect();M&&(M.style.top=C.top+C.height/2+"px"),l.resize(innerWidth,innerHeight,x,C.top+C.height/2),m=l.camera.projectionMatrix.elements[5]*innerHeight/2}function E(x){const C=x*b,k=Math.min(l.duration,C),F=k/l.duration;if(M){const P=Ra(C-l.duration);if(M.style.opacity=P,M.style.transform=`translate(-50%, -50%) skewX(-9deg) scale(${.9+P*.1})`,A)return;A=k===l.duration}l.at(k);const B=Ve.smoothstep(k,.38,1.49);a.style.opacity=i?Ve.smoothstep(k,1.5,1.66):Ve.smoothstep(k,1.31,1.55),c.style.opacity=Ve.smoothstep(k,l.duration-.2,l.duration),f.style.opacity=i?.42*Math.sin(Math.PI*F):1-B,i||(f.style.transform="scale("+(1.04+.14*B)+")");for(const[P,H]of l.items.entries()){const{foil:D,tint:z,paper:G}=u[P];w.set(0,0,1).applyQuaternion(H.quaternion);const W=w.dot(v.subVectors(l.camera.position,H.position))<0;G.classList.toggle("faceUp",W),W&&w.negate();const Y=w.dot(y),ee=H.userData.lift,J=(Math.max(0,Y)**9*.55*ee).toFixed(3),se=r[P],ye=se.kind==="hand"&&se.face?.46*Ve.smoothstep(k,l.duration-.38,l.duration):0,Ze=(Math.max(0,.66-Y)*.44*ee+ye).toFixed(3),tt=W?1:0;D[tt].style.opacity=J,z[tt].style.opacity=Ze,Ta(h,H,l.camera,m),G.style.transform=`matrix3d(${h.elements.join(",")})`}if(p<S.length&&k>=S[p][0]){const[,P,H]=S[p++],D=l.scene.getObjectByName(P);l.camera.updateMatrixWorld();const z=g.copy(D.position).project(l.camera).x*.66;n("paper",{pan:z,rate:H})}}function O(x=!1){M==null||M.remove(),d.remove(),a.style.removeProperty("opacity"),c.style.removeProperty("opacity"),e.inert=!1,x||o()}return e.inert=!0,T(r),E(0),{render:E,resize:T,finish:O,ms:b*1e3}}const{lerp:hn,smoothstep:Ws,DEG2RAD:Co}=Ve,Tn=.79;function Ia(e,t,n,o,s,i=1){const r=Math.min(1,n/Tn),a=Ws(r,0,1),c=4*r*(1-r),l=s?(1-r*r)*hn(i,1,a):c,d=(n-Tn)/(1-Tn),f=d<=0?1:(1-d)**2*Math.cos(5.2*d),u=Math.sin(Math.PI*r)*(s?.55:1);return{pose:{x:hn(e.x,t.x,a)-(o?74:32)*c+5*a*f,y:hn(e.y,t.y,a)-(o?8:54)*c-4*a*f,angle:hn(e.angle,t.angle,a)-u*(o?7:12)+2.4*a*f,scale:hn(e.scale,t.scale,a),pitch:(e.pitch||0)*(1-a)+u*(o?-18:19)+7*a*f,yaw:(e.yaw||0)*(1-a)+29*Math.sin(2*Math.PI*r)*u-5*a*f},lift:l,flip:o?Ws(n,.05,.55):1}}function Ca(){const e=new pi,t=new ms,n=1540;return(o,s,i,r,a)=>{const{x:c,y:l,angle:d,scale:f,pitch:u=-10*s,yaw:h=0}=o;e.set(u*Co,h*Co-i*Math.PI,d*Co,"ZXY"),t.makeRotationFromEuler(e);const m=t.elements,w=c-800,v=l-a+3*f,S=f*(Math.abs(m[2])*180+Math.abs(m[6])*260)+s*184,g=1-S/n,p=f*r,b=D=>m[D+2]-(m[D]*w+m[D+1]*v)/n,M=b(8)<0,A=M?-1:1,T=b(0)>0?180:-180,E=b(4)>0?260:-260,O=A*m[8],x=A*m[9],C=A*m[10],k=-.37*O-.46*x+.806*C,F=Math.max(0,k),B=(O+w/n*.4)*.82-x*.46,P=[p*(m[0]+.24*m[2]),p*(m[1]+.34*m[2]),p*(m[4]+.24*m[6]),p*(m[5]+.34*m[6]),(w+.24*S)*r,(v+.34*S+6)*r];for(const D of[0,4,8])m[D]=(m[D]+w*m[D+2]/n)*p/g,m[D+1]=(m[D+1]+v*m[D+2]/n)*p/g;function H(D,z,G,W,Y=1){const ee=w*r+W*m[G],J=v*r+W*m[G+1];return`matrix(${Y*m[D]},${Y*m[D+1]},${m[z]},${m[z+1]},${ee},${J})`}return{transform:H(0,4,8,A*3,A),longEdge:H(8,4,0,T),shortEdge:H(0,8,4,E),shadow:`matrix(${P.join(",")})`,faceUp:M,reflection:s*(.22+.59*F**5),sweep:312*B,shade:s*.34*(1-F)}}}function Na(){const e=document.createElement("div");e.id="cardMotion",e.setAttribute("aria-hidden","true"),document.getElementById("cardMotion").replaceWith(e);const t=new Map;let n,o;function s(c){n=c.unit,o=c.midY}function i(c){const{paper:l,foil:d,tint:f}=Li({kind:"moving",face:c}),u=document.createElement("div");u.className="cardCast",e.append(u,l);const[h,m]=l.querySelectorAll("i"),w=Ca();return(v,y,S=1)=>{const g=w(v,y,S,n,o),p=g.faceUp?1:0;l.classList.toggle("faceUp",g.faceUp),l.children[p].style.transform=g.transform,h.style.transform=g.longEdge,m.style.transform=g.shortEdge,u.style.transform=g.shadow,u.style.opacity=.52-.32*y,d[p].style.transform=`translateX(${g.sweep}px)`,d[p].style.opacity=g.reflection,f[p].style.opacity=g.shade}}function r(c,l){let d=t.get(c);if(!d){d=document.createElement("div"),d.className="slidingCard";const y=c.dataset.id;d.innerHTML=y?`<svg viewBox="0 0 360 520"><use href="#face-${y}"/><rect width="360" height="514" rx="20" fill="#02142b" opacity=".46"/></svg>`:'<svg viewBox="-104 -150 208 300"><use href="#newBack"/></svg>',e.insertBefore(d,e.querySelector(".cardCast")),t.set(c,d),c.style.visibility="hidden"}const{x:f,y:u,angle:h,scale:m}=l,w=(f-800)*n,v=(u-o+(c.dataset.id?3*m:0))*n;d.style.transform=`translate3d(${w}px,${v}px,0) rotate(${h}deg) scale(${m*n})`}function a(){for(const c of t.keys())c.style.removeProperty("visibility");t.clear()}return{resize:s,slide:r,clear:a,sprite:i,placement:Ia,handPose:wa}}function Ha(e){const t=document.createElement("div");t.id="safeArea",document.body.append(t);const n=()=>{const{paddingTop:o,paddingBottom:s,paddingLeft:i,paddingRight:r}=getComputedStyle(t),[a,c,l,d]=[o,s,i,r].map(parseFloat);return{top:a,bottom:c,side:Math.max(l,d)}};return new ResizeObserver(e).observe(t,{box:"border-box"}),n}function Pa(e,t,{top:n,bottom:o,side:s}){return{width:e-2*s,height:t-n-o}}function Fa({boardWidth:e,baseHeight:t},n,{top:o,bottom:s,side:i}){const r=Math.min(n.width/e,n.height/t);return{unit:r,midY:(t+(s-o)/r)/2,viewBox:[800-e/2-i/r,-o/r,e+2*i/r,t+(o+s)/r].join(" ")}}const{clamp:Qs,smoothstep:Va}=Ve,pn=Math.PI,Mt=.042,Ba=.0038,gn=.12,Ln=1.64,Yn=2.03;function Da(e,t=crypto.getRandomValues(new Uint8Array(1))[0]){const n=t&1;return{face:n,server:n===e?0:1}}const Zo=({picker:e,seat:t,choice:n})=>e===t?n:1-n;function Zs(e,t,n){const o=t?1:-1,s=Qs((e-gn)/(Ln-gn),0,1),i=Qs((e-Ln)/(Yn-Ln),0,1),r=4*s*(1-s),a=e<gn?Math.sin(pn*Math.max(e/gn,0)):0,c=Math.sin(i*3*pn)*(1-i)**2,l=1+.34*r+.23*Va(s,0,1)-.045*a,d=s+.048*Math.sin(2*pn*s),u=pn*(t+(n===t?8:9)*d)-.17+.12*s+.28*c,h=o*(-.33*(1-s)+.38*r*Math.sin(3*pn*s)+.17*c),m=o*(.075*(1-s)-.3*r+.04*c),w=new ms().makeRotationFromEuler(new pi(u,h,m,"ZYX")),v=Mt*(.8*r+.09*Math.abs(c)-.04*a);return{rotation:w,zoom:l,lift:v,x:Mt*o*.64*(1-s),y:-v+Mt*.045*s}}const Xn=Math.PI,Fn=2*Xn,Ai=240,$a=[["#cf9bff","#914aec","#5927b6","#351171","#1d0b48"],["#ffd193","#ff912f","#dc500f","#942810","#561508"]];function yn(e,t){return t.forEach((n,o)=>e.addColorStop(o/(t.length-1),n)),e}function ft(e,t,n){e.fillStyle=n,e.beginPath(),e.arc(0,0,t,0,Fn),e.fill()}function ja(e,t,n){const o=[...document.querySelectorAll("#bc-crest path")].map(s=>new Path2D(s.getAttribute("d")));e.save(),e.rotate(.7),e.translate(0,15),e.scale(1.48,1.48);for(const[s,i]of o.entries())e.fillStyle=s===4?n:t,e.fill(i);e.restore()}function qa(e,t){e.save(),e.rotate(.67),e.translate(0,-49),e.lineCap="round",e.strokeStyle=e.fillStyle=t,e.lineWidth=10,e.beginPath(),e.moveTo(0,71),e.lineTo(0,177),e.stroke(),e.fill(new Path2D("M-16 70H16L5 92H-5Z M-9 123H9L14 183Q0 189-14 183Z")),e.lineWidth=16,e.beginPath(),e.ellipse(0,0,60,75,0,0,Fn),e.stroke(),e.clip(),e.lineWidth=4,e.beginPath();for(let n=-70;n<=70;n+=14)e.moveTo(n,-80),e.lineTo(n,80),e.moveTo(-65,n),e.lineTo(65,n);e.stroke(),e.restore()}function _a(e,t,n,o){e.fillStyle=n,e.font="850 31px Outfit, sans-serif",e.textAlign="center";const s="BADMINTONCARD",i=[...s].map(a=>e.measureText(a).width+4),r=i.reduce((a,c)=>a+c)/412;e.save(),e.rotate(-r);for(const[a,c]of[...s].entries()){const l=i[a]/412;e.rotate(l),e.fillText(c,0,-195),e.rotate(l)}e.restore(),e.strokeStyle=n,e.lineWidth=4;for(const a of[-1,1])e.save(),e.scale(a,1),e.beginPath(),e.arc(0,0,205,-.57,1.3),e.stroke(),e.restore();e.fill(new Path2D("M0 191L11 205L0 219L-11 205Z M18 195L37 192L24 211H14Z M-18 195L-37 192L-24 211H-14Z")),t?qa(e,n):ja(e,n,o)}function za(e){const t=document.createElement("canvas");t.width=t.height=768;const n=t.getContext("2d");n.translate(384,384),n.scale(1.6,1.6);const[o,s,i,r,a]=$a[e],c=yn(n.createLinearGradient(-115,-195,91,220),["#ffffff","#b6b5d8","#777690","#efeafc","#9795ac","#ffffff"]),l=yn(n.createLinearGradient(-55,-196,86,220),[s,i,r]);ft(n,240,"#292338"),ft(n,238,c),ft(n,227,a),ft(n,224,l),ft(n,186,a),ft(n,183,c),ft(n,179,r),ft(n,173,yn(n.createRadialGradient(-60,-125,0,12,4,202),[o,s,i,r])),n.save(),n.beginPath(),n.arc(0,0,173,0,Fn),n.clip(),n.rotate(-.49),n.strokeStyle="#ffffff22",n.lineWidth=3,n.stroke(new Path2D("M-140-174V174 M-123-170V174 M123-175V174 M140-174V174 M-180-104H180 M-180 104H180 M0-170V-104 M0 104V175")),n.restore();const d=yn(n.createLinearGradient(-24,-127,43,107),["#fff","#e3e3fa","#fff","#b1b2d8","#faf7ff"]);for(const[f,u]of[[7,a],[4,"#88839f"],[0,d]])n.save(),n.translate(0,f),_a(n,e,u,a),n.restore();return t}function Ga(e,t,n,o,s,i){e.save(),e.rotate(Math.atan2(n,t)-Xn/2);const r=Ai,a=r*o;e.beginPath(),e.ellipse(0,s,r,a,0,0,Xn),e.ellipse(0,-s,r,a,0,Xn,0,!0),e.closePath(),e.fillStyle=yn(e.createLinearGradient(-r,0,r,0),["#3b3151","#a8a4c7","#fafbff","#8683a5","#4b4561","#b2acc9","#534868"]),e.fill(),e.clip();for(let c=0;c<104;c++){const l=c/104*Fn+i,d=Math.cos(l);if(d<.05)continue;const f=r*Math.sin(l),u=a*d;e.fillStyle="#17172d8c",e.fillRect(f,u-s*.83,5*d,s*1.66),e.fillStyle="#ffffffaf",e.fillRect(f+5*d,u-s*.83,2*d,s*1.66)}e.restore()}function Ys(e,t,n){const o=e.getContext("2d"),s=n.rotation.elements,i=s[10]<0?-1:1,r=s[8]*i,a=s[9]*i,c=Math.abs(s[10]),l=Ai*Ba/Mt;o.clearRect(0,0,e.width,e.height),o.save(),o.translate(e.width/2,e.height/2),o.scale(e.width/504,e.height/504),c<.999&&Ga(o,-r,-a,c,l*Math.hypot(r,a),Math.atan2(s[2],s[6])),o.transform(s[0],s[1],i*s[4],i*s[5],r*l,a*l),o.drawImage(t[i===1?0:1],-240,-240,480,480),o.beginPath(),o.arc(0,0,238,0,Fn),o.clip();const d=(r+a*.65)*295,f=o.createLinearGradient(-280+d,-143,280+d,143);f.addColorStop(0,"#fff0"),f.addColorStop(.36,"#ffffff08"),f.addColorStop(.49,"#ffffff4a"),f.addColorStop(.5,"#ffffff0d"),f.addColorStop(.73,"#fff0"),f.addColorStop(1,"#1b0c391c"),o.fillStyle=f,o.fillRect(-240,-240,480,480),o.restore()}const Zt=["Violet","Orange"];function Si({duo:e,reduced:t,cue:n,online:o,choose:s,leave:i},r){const a=document.createElement("dialog");a.id="toss",a.setAttribute("aria-labelledby","tossTitle"),a.setAttribute("aria-describedby","tossHint"),a.innerHTML=`
    <button class="leaveToss" aria-label="Retour">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 5L19 19M5 19L19 5"/></svg>
    </button>
    <div class="tossTitle" role="status" aria-atomic="true">
      <div>Tirage au sort</div>
      <h2 id="tossTitle">Qui sert en premier ?</h2>
      <p id="tossHint"></p>
    </div>
    <div class="tokens"></div>
    <div class="tossReadout"></div>`;const c=a.querySelector("h2"),l=a.querySelector("p"),d=a.querySelector(".leaveToss"),f=a.querySelector(".tokens"),u=a.querySelector(".tossReadout");l.textContent=e?"Joueur 1, choisissez une couleur. Si elle sort, vous servez.":"Choisissez une couleur. Si elle sort, vous servez.";const h=Zt.map((y,S)=>za(S)),m=Zt.map((y,S)=>{const g=document.createElement("button");return g.className="tokenPick",g.dataset.side=S,g.innerHTML='<i></i><canvas width="640" height="640" aria-hidden="true"></canvas><span></span>',g.querySelector("span").textContent=y,g.setAttribute("aria-label",y+(S?" · Raquette":" · Volant")),Ys(g.querySelector("canvas"),h,Zs(0,S,S)),g.onclick=async()=>{if(!o)return v(S);for(const p of m)p.disabled=!0;if(await s(S),!a.dataset.state&&a.open)for(const p of m)p.disabled=!1},f.append(g),g});document.body.append(a),a.showModal(),a.focus({preventScroll:!0});function w(){a.close(),a.remove()}if(d.onclick=w,a.oncancel=y=>{y.preventDefault(),!o&&!a.dataset.state&&w()},o){const y=o.seat?o.host:o.guest,S=o.picker===o.seat;if(c.textContent=S?"Choisissez votre couleur":y+" choisit sa couleur",l.textContent=S?y+" recevra l’autre couleur. La face tirée donne le service.":"Vous recevrez l’autre couleur. La face tirée donne le service.",!S)for(const g of m)g.disabled=!0;return a.classList.toggle("awaitColor",!S),d.setAttribute("aria-label","Quitter le match"),d.onclick=()=>{d.textContent="Confirmer le départ",d.onclick=i},{close:w,reveal(g){o=g,a.classList.remove("awaitColor"),v(g.choice)}}}function v(y){if(a.dataset.state)return;const{face:S,server:g}=o?{face:o.face,server:o.game.server}:Da(y);a.dataset.state="air",d.hidden=!0;for(const x of m)x.disabled=!0;a.focus({preventScroll:!0});const p=m[y];p.classList.add("picked");const b=p.querySelector("canvas"),M=p.querySelector("i");u.textContent=o?"Vous · "+Zt[Zo(o)]+"   /   "+(o.seat?o.host:o.guest)+" · "+Zt[1-Zo(o)]:(e?"Joueur 1":"Votre choix")+" · "+Zt[y];let A=t?Yn:0,T=performance.now();const E=[[gn,"flip"],[Ln,"land"],[Ln+.13,"rock"]];function O(x){if(!a.open)return;const C=document.hidden?0:Math.min(.08,(x-T)/1e3);if(T=x,A+=Math.max(C,0),!t&&E.length&&A>=E[0][0]&&n(E.shift()[1]),a.dataset.state==="air"){const k=Zs(A,y,S),F=100*(k.x/Mt+(y?-.64:.64));if(Ys(b,h,k),b.style.transform=`translate3d(${F}%, ${100*k.y/Mt}%, 0) scale(${k.zoom})`,M.style.transform=`translateX(${F}%) scale(${k.zoom+k.lift/Mt})`,M.style.opacity=Math.max(.14,1-k.lift/Mt),A>=Yn){const B=e?"Le joueur "+(g+1)+" sert":g?"L’ordinateur sert":"Vous servez !";if(c.textContent=B,l.textContent=e?"Le joueur "+(2-g)+" reçoit le service.":g?"À vous de jouer le retour.":"L’ordinateur joue le retour.",o){const P=o.seat?o.host:o.guest;c.textContent=g?P+" sert":"Vous servez !",l.textContent=g?"À vous de jouer le retour.":P+" joue le retour."}u.textContent=Zt[S],u.dataset.side=S,a.dataset.state="result",t&&n("land")}}A<Yn+1.8?requestAnimationFrame(O):(w(),r(g,o,y))}O(T)}}const ze={serve:950,launch:420,think:1250,draw:800,again:900,place:620,read:700,still:900},Ua=1.25,bn=Math.PI*2,{sin:An,cos:ro}=Math;function Wa(){const e=[],t=[],n=[],o=[[16,.3],[18,1.9],[21,3.8],[26,5],[38,6.1],[52,7.15],[62,7.55],[65,7.2],[67.5,6.1],[69.7,4.3],[71.2,2.1],[72,.16]],s=[-1,-.75,-.5,-.25,-.07,0,.07,.25,.5,.75,1];for(let a=0;a<16;a++)for(const[c,[l,d]]of o.entries()){const f=a*bn/16+l*.0016;for(const[u,h]of s.entries()){const m=d*h,w=9.7+(l-7)*.342+m*.215-1.22*h*h+.32*(1-Math.min(1,Math.abs(h)*12)),v=e.length/3,y=v-s.length;e.push(w*An(f)+m*ro(f),l+.32*An(a*4.85),w*ro(f)-m*An(f)),t.push((h+1)*.5,l/72),c&&u&&n.push(y-1,y,v,v,v-1,y-1)}}const i=new zr;i.setAttribute("position",new Bs(e,3)),i.setAttribute("uv",new Bs(t,2)),i.setIndex(n),i.computeVertexNormals();const r=new io({color:16251903,roughness:.61,side:mi});return r.onBeforeCompile=a=>{a.vertexShader=`varying vec2 vane;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vane=uv;`),a.fragmentShader=`varying vec2 vane;
`+a.fragmentShader.replace("#include <color_fragment>",`
      float edge = abs(vane.x*2.0-1.0);
      float barbs = 6.28318 * (vane.y*71.0-edge*5.7-edge*edge);
      float grooves = (0.075*sin(barbs)+0.024*cos(1.97*barbs))*(1.0-smoothstep(0.5,3.8,fwidth(barbs)));
      vec3 shade = mix(vec3(0.44,0.55,0.68), vec3(0.92,0.97,1.0),smoothstep(0.22,0.66,vane.y));
      shade *= 1.0 - 0.22*smoothstep(0.63,1.0,1.0-vane.x) + grooves;
      diffuseColor.rgb *= mix(vec3(1.05),shade,smoothstep(0.02,0.07,edge));
    `)},new xt(i,r)}function Qa(e){const t=new ps;t.name="Volant",t.scale.setScalar(.001);const n=(u,h=.43)=>new io({color:u,roughness:h}),o=n(16775658,.69),s=n(2235451,.32),i=n(10048498,.28),r=n(15002098);o.bumpMap=e,o.bumpScale=13e-5;function a(u,h){t.add(new xt(new _r(u.map(m=>new gs(...m)),96),h))}const c=Array.from({length:33},(u,h)=>[13*ro((h-32)*bn/128),13*An((h-32)*bn/128)]);a([...c,[13,1.6],[12.95,2],[13,2.3],[13,7.6],[12.7,8],[0,8]],o),a([[12.96,2.5],[13.17,2.7],[13.17,3.8],[13,3.8],[13,6.65],[13.17,6.65],[13.17,7.6],[12.85,8.05],[12.35,8.1],[12.32,7.95]],s),a([[13.18,3.8],[13.19,6.65]],i),a([[13,1.28],[13.05,1.95]],s),t.add(Wa());const l=new qo(.38,.85,41,10),d=new $r(l,r,16),f=new jr;for(let u=0;u<16;u++){const h=u*bn/16+.043;f.position.set(16.45*An(h),26.6,16.45*ro(h)),f.rotation.set(0,h,0),f.rotateX(.33),f.updateMatrix(),d.setMatrixAt(u,f.matrix)}t.add(d);for(const u of[14.2,20.2,23.1]){const h=10.4+(u-7)*.342;a([[h-.8,u-.82],[h+.07,u-.72],[h+.51,u+.62],[h+.29,u+.85],[h-.89,u+.85],[h-1.4,u-.82]],r);const m=new xt(new qr(h+.39,.23,6,96),r);m.position.y=u,m.rotation.x=bn/4,t.add(m)}return t}function Za(){let e=4311;const t=new Uint8Array(256*256*4);for(let o=0;o<t.length;o+=4)e=Math.imul(e,1664525)+1013904223>>>0,t[o]=t[o+1]=t[o+2]=e>>>24,t[o+3]=255;const n=new Gr(t,256,256);return n.wrapS=n.wrapT=Ur,n.generateMipmaps=!0,n.magFilter=Wr,n.minFilter=Qr,n.needsUpdate=!0,n}function Ya(e,t,n,o,s,i=!1){const r=new gi({defines:i?{AT_NET:1}:{},uniforms:{stands:{value:s||e},cork:{value:t},skirt:{value:n},grain:{value:e},mark:{value:0},hit:{value:o},focal:{value:1}},depthWrite:!1,depthTest:!1,vertexShader:`
      varying vec3 ray;
      void main(){
        gl_Position=vec4(position.xy,1.0,1.0);
        ray=vec3(position.x/projectionMatrix[0][0],position.y/projectionMatrix[1][1],-1.)*mat3(viewMatrix);
      }
    `,fragmentShader:`
      varying vec3 ray;
      uniform vec3 cork,skirt;
      uniform vec2 hit;
      uniform float mark,focal;
      uniform sampler2D grain,stands;
      float shade(vec2 p,vec3 centre,float radius){
        vec2 shift=centre.xz+centre.y*vec2(.55,-.48);
        float blur=centre.y*.52;
        float d=length((shift-p)*vec2(.89,1.));
        return (1.-smoothstep(radius-blur,radius+blur,d))*radius/(radius+blur);
      }
      void main(){
        float depth=cameraPosition.y/max(-ray.y,0.00001);
        vec2 p=cameraPosition.xz+ray.xz*depth;
        float focus=abs(depth-focal);
        float blur=min(.015, .068*focus*focus + .002*focus);
        float pixel=max(fwidth(p.x),0.00003);
        float edge=pixel*0.52+blur;
        float fine=texture2D(grain,p*13.8).r-.5;
        float emboss=texture2D(grain,p*5.8).r-.5;
        float relief=(fine*.14+emboss*.09)*(1.0-smoothstep(.0001,.0012,blur));
        // A 40 mm painted stripe. White is in-bounds, positive X is out.
        float line=1.-smoothstep(.020-edge,.020+edge,abs(p.x+.020+fine*.00012));
        float distanceFromLamp=length((p-vec2(.005,-.045))*vec2(1.7,1.));
        #ifdef AT_NET
          line=1.-smoothstep(.020-edge,.020+edge,abs(abs(p.x)-1.98));
          distanceFromLamp=.52*length(p-vec2(-.22,.045));
        #endif
        float pool=exp(-3.85*distanceFromLamp);
        vec3 floorColor=mix(vec3(.016,.273,.245),vec3(.035,.65,.525),pool);
        floorColor*=1.-smoothstep(.0,.13,p.x)*.115;
        floorColor+=vec3(.01,.015,.022)*texture2D(grain,p*.25).r;
        vec3 paint=mix(vec3(.40,.63,.66),vec3(1.,1.,.959),.32+.68*pool);
        vec3 col=mix(floorColor,paint,line);
        float incidence=1.-clamp(-normalize(ray).y,0.,1.);
        float spec=pow(incidence,4.)*(.36+.09*cos(9.*p.x+1.5*p.y));
        col+=vec3(.32,.43,.47)*spec*(1.-line*.65);
        col+=relief*(.75+spec)*(1.-line*.4);
        // Faint lanes in the distance and a defocused courtside barrier.
        #ifdef AT_NET
        float farLine=1.-smoothstep(.01,.09,abs(p.y+2.6));
        #else
        float farLine=1.-smoothstep(.01,.09,abs(p.y+.68));
        #endif
        col=mix(col,vec3(.59,.77,.78),farLine*.29);
        float horizon=ray.y+.085;
        // Only the seating tiers and floodlights of the existing Blender hall.
        vec2 uv=vec2(.52+ray.x*.59,.42+horizon*2.00);
        #ifdef AT_NET
          uv=vec2(.48+ray.x*.52,.49+horizon*1.07);
        #endif
        vec3 wall=texture2D(stands,clamp(uv,.01,.99),4.3).rgb;
        col=mix(col,wall,smoothstep(-.021,.009,horizon));
        float shadow=shade(p,cork,.013);
        shadow=max(shadow,.7*shade(p,mix(cork,skirt,.54),.019));
        shadow=max(shadow,.79*shade(p,skirt,.03));
        col*=1.-vec3(.61,.53,.42)*shadow;
        float gap=max(cork.y-.013,0.);
        float occlusion=exp(-length(p-cork.xz)*114.-gap*95.);
        col*=1.-.94*occlusion;
        float d=length((p-hit)*vec2(.89,1.0));
        float radius=.0074*mark;
        float spot=1.-smoothstep(radius-pixel,radius+pixel,d);
        float border=1.-smoothstep(.00054-pixel*.6,.00054+pixel*.6,abs(d-radius-.00165));
        col=mix(col,vec3(.008,.010,.014),spot*mark);
        col=mix(col,vec3(1.,.98,.93),border*mark);
        gl_FragColor=vec4(col,1.);
      }
    `}),a=new xt(new yi(2,2),r);return a.name="Tapis",a.renderOrder=-10,a.frustumCulled=!1,a}const{lerp:vn,smoothstep:Xt}=Ve,Yo=4.65,_e=3.12,Jn=3.68,Kn=[.12,.84,1.49,2.06,2.56],xi=.14,ao=.013,bo=.017,Ei=-.013;function Ri(e,t,n=bo){const o=Math.max(0,1-e/_e)*2.32,s=o*(1+.12*o**2),i=Math.max(0,e-_e)/1.24,a=["lift","clear","lob","netDrop","spin","drop","defense"].includes(t)?.051:t==="smash"?.12:.087,c=a*(1+.32*s),l=.157+.029*s,d=Ve.clamp(i/.63,0,1),f=d*(.45+.55*d),u=Xt(i,.63,.95),h=Math.sin(u*Math.PI),m=n-c*s+.083*(f*(1.16-.16*f))+.023*u,w=ao+l*s+.073*f*(1-f)+.0022*h,v=-.024*s-.017*f-.004*u,y=Math.atan2(a*(1+.64*s),.157+.058*s),S=vn(y,-1.295,Xt(i,0,.72))+.064*h,g=(t==="slice"||t==="spin"?8.6:4.7)*(-s+.35*f);return{x:m,y:w,z:v,tilt:S,spin:g,descent:l*s}}function Ls(e,t=!1){const n=new hs,o=new hi(29,16/9,.025,t?9:3),s=Za(),i=Qa(s),r=new wt,a=new gs(bo,0),c=Ya(s,i.position,r,a,e,t),l=new bi(15659007,7446957,1.87),d=new Qn(16774371,2.45);d.position.set(-.55,1,.48);const f=new Qn(13229311,2.6);f.position.set(.66,.34,-.88);const u=new Qn(15658495,.82);return u.position.set(.56,.29,1),n.add(c,i,l,d,f,u),{scene:n,camera:o,bird:i,mat:c,skirt:r}}function Xa(e){const{scene:t,camera:n,bird:o,mat:s,skirt:i}=Ls(e),r=new wt;function a(c,l="lift",d=!1){const f=d?Ei:bo,{x:u,y:h,z:m,tilt:w,spin:v,descent:y}=Ri(c,l,f);s.material.uniforms.hit.value.x=f,o.position.set(u,h,m),o.rotation.set(-.14,0,w,"XZY"),o.rotateY(v),i.set(0,.061,0).applyQuaternion(o.quaternion).add(o.position);const S=Xt(c,0,_e+.13),g=Xt(c,_e+.18,Jn+.58),p=Xt(c,Jn-.22,Yo),b=1-Xt(c,_e-.5,_e),M=.945*y+.016*Math.expm1(-y/.018);r.set(vn(.007,.012,g)+(u-f)*.91*b,vn(.046,.001,g)+M,.003+m*b);const A=vn(-.31,.22,S)+.26*g+.045*p,T=vn(.065,.405,S)+.59*g+.08*p,E=(.296+.55*y-.134*g-.012*p)*Math.max(1,1.09/n.aspect);n.position.setFromSphericalCoords(E,Math.PI/2-T,A).add(r),n.lookAt(r),n.focus=E,s.material.uniforms.focal.value=E,s.material.uniforms.mark.value=c>=_e?1:0}return a(0),{scene:t,camera:n,at:a,duration:Yo,fps:60,keys:[0,.2,1,1.8,2.68,_e-.017,_e,_e+.017,3.37,Jn,3.93,4.4]}}const ki=Object.freeze(Object.defineProperty({__proto__:null,beats:Kn,build:Xa,duration:Yo,goodLanding:Ei,impact:_e,landing:bo,motion:Ri,radius:ao,replayStage:Ls,revealTime:xi,verdict:Jn},Symbol.toStringTag,{value:"Module"})),{smoothstep:$t,lerp:Oi,clamp:Xs}=Ve,Ce=1.06,Ne=Ce+.26,it=Ne+1.32,Ii=it+.22,Xo=3.78,As=1.395,Ci=.058,No=Math.PI*Ci/(Ne-Ce);function Ss(e){if(e<=Ce)return 0;const t=(e-Ce)*Math.PI/(Ne-Ce);return Ci*Math.sin(t)*Math.exp(-7*Math.max(0,e-Ne))}function Ni(e,t="short_serv"){const n=Math.max(0,Ce-e),o=$t(e,Ce,Ne),s=Math.max(0,e-Ne),i=Xs(s/(it-Ne),0,1),r=Math.min(1,i*i*(2.7-1.7*i)),a=Xs((e-it)/.34,0,1),c=$t(e,it+.08,it+.54),l=t==="long_serv"?.18:.08,d=-ao+(e<=Ne?Ss(e)-No*n*(1+.33*n):-.21*(1-Math.exp(-No*s/.21))-.046*a),f=Oi(As-.009*o,ao,r)-n*(l*No+.077*n)+.068*a*(1-a),u=-.074*n+.032*i+.008*a,h=Math.PI/2+l+.19*n-.37*o-(1.32+l)*$t(s,0,.54)+.22*Math.sin(10*s)*Math.exp(-2.2*s)+1.4*c,m=-5.2*n+.73*o+2.4*i+.6*a;return{x:d,y:f,z:u,tilt:h,spin:m,down:r}}function Ja(){const e=new yi(6.1,.76,340,76);e.rotateY(-Math.PI/2),e.translate(0,1.524-.38,0);const t=new gi({side:mi,uniforms:{bend:{value:0},elapsed:{value:0},centre:{value:new gs(As,0)},cork:{value:new wt}},vertexShader:`
      uniform float bend, elapsed;
      uniform vec2 centre;
      varying vec3 world;
      varying vec2 weave;
      void main() {
        vec3 p=position;
        weave=vec2(p.z,1.524-p.y);
        float d=length((p.yz-centre)*vec2(1.15,1.0));
        float incoming=elapsed-d*0.84;
        float wave=0.005*sin(incoming*22.)*exp(-5.*max(incoming,0.)-2.8*d)
          *smoothstep(0.,0.07,incoming)*smoothstep(.055,.15,d);
        float pin=smoothstep(.0,.105,weave.y);
        p.x+=pin*(bend*exp(-d*d*95.)+wave);
        p.y+=.027*pow(p.z/3.05,2.);
        world=p;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }
    `,fragmentShader:`
      varying vec3 world;
      varying vec2 weave;
      uniform vec3 cork;
      void main() {
        vec2 cell=weave/0.018;
        vec2 fw=max(fwidth(cell),vec2(.0001));
        vec2 dist=abs(fract(cell+.5)-.5);
        vec2 yarn=1.-smoothstep(vec2(.051)-fw*.5,vec2(.051)+fw*.5,dist);
        float knot=1.-smoothstep(.066,.099,length(dist));
        float cover=max(knot,max(yarn.x,yarn.y));
        float tube=1.-smoothstep(.0,.055,min(dist.x,dist.y));
        float fibre=0.5+.5*sin(6.283*(cell.x+cell.y)*12.)*(1.-smoothstep(.01,.08,length(fw)));
        vec3 color=mix(vec3(.032,.024,.083),vec3(.135,.153,.245),tube*(.65+.35*fibre));
        color+=.05*knot;
        if(weave.y<.0375 || weave.y>.755) {
          cover=1.;
          float edge=min(weave.y,.0375-weave.y);
          float seam=1.-smoothstep(.00022,.0007,abs(edge-.003));
          float stitch=step(.24,fract(weave.x*245.));
          color=mix(vec3(.54,.56,.67),vec3(.965,.961,.99),smoothstep(.0,.0021,edge));
          color-=.145*seam*(.4+.6*stitch);
          color+=.024*fibre;
        }
        vec3 n=normalize(cross(dFdx(world),dFdy(world)));
        color*=.88+.12*abs(dot(n,normalize(vec3(-1.,1.,.3))));
        color*=1.-.51*exp(-50.*max(0.,length(world-cork)-.013));
        gl_FragColor=vec4(color,cover);
      }`,transparent:!0,depthWrite:!1}),n=new xt(e,t);return n.name="Filet",n}function Ka(e){const{scene:t,camera:n,bird:o,skirt:s,mat:i}=Ls(e,!0),r=Ja();t.add(r);const a=new xt(new qo(.026,.03,1.555,24),new io({color:3416418,roughness:.48}));a.position.set(0,.7775,-3.06);const c=new xt(new qo(.027,.027,.018,24),new io({color:12297197}));c.position.y=.775,a.add(c),t.add(a);const l=r.material.uniforms,d=new wt;function f(u,h){const{x:m,y:w,z:v,tilt:y,spin:S,down:g}=Ni(u,h);o.position.set(m,w,v),o.rotation.set(-.09,0,y,"XZY"),o.rotateY(S),s.set(0,.061,0).applyQuaternion(o.quaternion).add(o.position),l.cork.value.copy(o.position),l.bend.value=Ss(u),l.elapsed.value=u-Ce,l.centre.value.set(As-.009*$t(u,Ce,Ne),0);const p=$t(u,0,Ce+.14),b=$t(u,Ne,it),M=$t(u,it-.05,Xo),A=Math.max(1,1.14/n.aspect),T=(Oi(.94,.46,p)+.25*Math.sin(b*Math.PI)-.1*M)*A,E=.07+.13*p+.19*b+.23*M,O=-.13-.62*p+.47*b+.24*M;d.set(m+(.183-.209*p)/A,w+.024+.033*g,v),n.position.setFromSphericalCoords(T,Math.PI/2-E,O).add(d),n.lookAt(d),n.focus=T,i.material.uniforms.focal.value=T}return f(0),{scene:t,camera:n,at:f,duration:Xo,fps:60,keys:[0,.45,Ce,Ce+.13,Ne,1.86,2.3,it,Ii,3.55]}}const Hi=Object.freeze(Object.defineProperty({__proto__:null,build:Ka,deflection:Ss,duration:Xo,ground:it,impact:Ce,motion:Ni,release:Ne,verdict:Ii},Symbol.toStringTag,{value:"Module"}));function el(e,t){const{phase:n,top:o,turn:s,server:i}=e;return n==="let"?{kind:"let",side:s,who:t[s],reason:"Gêne extérieure",title:"Let",effect:"Point à rejouer"}:!["point","set","over"].includes(n)||cn(o)||ut(o.move)||o.move==="serveOut"?null:{kind:"fault",side:1-i,who:t[1-i],reason:"Mauvais retour",title:"Faute",effect:"Point pour "+Pn(t[i])}}const tl={let:1900,fault:2500},qn={let:3600,fault:4400},bt=.2;function Ho(e){const t=Math.min(1,e/bt),n=Math.sin(Math.PI*Math.min(1,Math.max(0,(e-bt)/.1))),o=Math.min(1,Math.max(0,(e-bt-.05)/.21)),s=-330+311*t+9*n-46*we(o,0,1),i=-92-210*t*(1-t)+57*o*o,r=Math.atan2(-210*(1-2*t),311)*(180/Math.PI);return{x:s,y:i,angle:r+(104-r)*we(o,0,.8),push:n,approach:t}}function nl(e,t,n,o,s){const i=document.createElement("div");i.id="rallyCall",i.dataset.kind=t.kind,i.dataset.side=t.side,i.setAttribute("role","status"),i.setAttribute("aria-label",t.title+". "+t.effect+". "+t.who+" · "+t.reason),i.innerHTML=`<div class="callBoard" aria-hidden="true">
    <div class="callWho"><b></b><span></span></div>
    ${t.kind==="let"?'<svg class="callLoop" viewBox="-60 -60 120 120"><path d="M-33 -33A47 47 0 1 1 -47 9" pathLength="1"/><path d="M-37 -57V-30H-10"/></svg>':`<svg class="callNet" viewBox="-350 -170 700 170">
            <path class="callTail"/>
            <path class="callMesh"/><path class="callTape"/>
            <g class="callBird"><g class="whiteBird" transform="rotate(90)"><use href="#birdPrint"/></g></g>
          </svg>`}
    <strong></strong>
    <div class="callEffect"></div>
  </div>`;const r=p=>i.querySelector(p),[a,c,l]=[".callWho","strong",".callEffect"].map(r),[d,f,u,h,m]=[".callLoop",".callTail",".callMesh",".callTape",".callBird"].map(r);a.firstElementChild.textContent=t.who,a.lastElementChild.textContent=t.reason,c.textContent=t.title,l.textContent=t.effect,t.side&&!d&&(r(".callNet").style.transform="scaleX(-1)"),e.inert=!0,e.after(i);let w=!1,v;function y(){if(w=!0,t.kind==="let")return n("click");v=n("serviceFault",Ce-.02),v||n(t.lost?"lose":"win")}function S(p){const b=p*qn[t.kind],M=b/tl[t.kind],A=d?0:bt,T=we(M,0,.08),E=we(M,A,A+.11),O=we(M,A+.17,A+.3);if(i.style.opacity=T*(1-we(b,qn[t.kind]-230,qn[t.kind])),a.style.transform=`translateY(${-50*(1-T)}%)`,c.style.opacity=E,c.style.transform=`skewX(-11deg) scale(${1.35-.35*E})`,l.style.opacity=O,l.style.transform=`translateY(${45*(1-O)}%)`,d){const x=we(M,.03,.4);d.style.transform=`rotate(${-360*(1-x)}deg)`,d.firstElementChild.style.strokeDashoffset=1-x}else{const{x,y:C,angle:k,push:F,approach:B}=Ho(M);m.setAttribute("transform",`translate(${x} ${C}) rotate(${k})`),u.setAttribute("d",`M0 -150Q${36*F} -84 0 0`),h.setAttribute("d",`M0 -154Q${7*F} -147 ${7*F} -139`);const P=Ho(bt*Math.max(0,B-.62)),H=Ho(bt*Math.max(0,B-.31)),D=2*H.x-(P.x+x)/2,z=2*H.y-(P.y+C)/2;f.setAttribute("d",`M${P.x} ${P.y}Q${D} ${z-11} ${x} ${C-13}V${C+13}Q${D} ${z+11} ${P.x} ${P.y}Z`),f.style.opacity=.8*(1-we(M,bt,bt+.05))}!w&&M>=A&&y()}function g(p=!1){v==null||v(),i.remove(),e.inert=!1,p||s()}return S(o?.8:0),{ms:qn[t.kind],render:o?void 0:S,finish:g}}function ol(e,t){const n=document.createElement("button");n.id="kickoff",n.type="button",n.textContent="Jouer",n.onclick=t,e.append(n);function o(s){const i=document.getElementById("origin").lastElementChild.getBoundingClientRect(),r=e.getBoundingClientRect();n.dataset.side=s,n.style.left=i.x+i.width/2-r.x+"px",n.style.top=i.y+i.height/2-r.y+"px",n.style.setProperty("--size",sl(i.width)+"px")}return{place:o,focus:()=>n.focus({preventScroll:!0})}}function sl(e){return Math.max(68,Math.min(132,e*4))}function il(e,t){return!t&&e.phase==="rally"&&e.history.length===1}const rl=""+new URL("gymnase-BOnuhqdk.webp",import.meta.url).href,{smoothstep:Po}=Ve;let Jt;function al(){const e=document.createElement("canvas"),t=e.getContext("webgl2",{antialias:!0,alpha:!1});if(!t)return null;const n=new vi({canvas:e,context:t}),o=new Zr().load(rl);return e.addEventListener("webglcontextlost",()=>{Jt=null}),n.setSize(16,16,!1),{renderer:n,hall:o,plans:new Map}}function xs(e){if(Jt===void 0&&(Jt=al()),!Jt)return null;const{renderer:t,hall:n,plans:o}=Jt,s=e==="serveOut"?Hi:ki;if(!o.has(s)){const i=s.build(n);t.render(i.scene,i.camera),o.set(s,{renderer:t,...i})}return o.get(s)}const ll=1.3;function cl(e,t,n,o,s,i,r){const a=xs(i);if(!a)return null;const c=i==="serveOut",{renderer:l,camera:d,scene:f,at:u,duration:h}=a,{impact:m,verdict:w}=c?Hi:ki,v=h+(r?ll:0),y=document.createElement("div");if(y.id="review",y.dataset.move=i,y.setAttribute("role","status"),y.setAttribute("aria-label","Arbitrage vidéo. Espace pour passer."),y.innerHTML=`
    <div class="replayFlag">
      <b><svg viewBox="0 0 24 24"><path d="M5 9A8 8 0 1 1 5 16M5 3V9H11" stroke="currentColor" stroke-width="2.4" fill="none"/><path d="M10 8.6V16L16 12Z" fill="currentColor"/></svg>Challenge</b>
      <span></span>
    </div>
    <svg class="replayBrand" viewBox="0 0 882 338"><g fill="currentColor" transform="translate(49 61) rotate(-3.9) skewX(-12) scale(.955 1)">
      <use href="#bc-top"/><use href="#bc-card"/><use href="#bc-crest" transform="translate(117 189) skewX(12) rotate(5) scale(.94)"/>
    </g></svg>
    <div class="decision" aria-hidden="true"><b>OUT</b></div>`,c&&(y.querySelector(".replayFlag b").lastChild.textContent="Ralenti",y.querySelector(".decision b").textContent="Faute de service"),r){y.dataset.call=r.call,y.querySelector(".decision b").textContent=r.call;const P=document.createElement("span");P.textContent=r.effect,y.querySelector(".decision").append(P)}y.querySelector(".replayFlag span").textContent=t,y.prepend(l.domElement),y.onclick=s;const S=()=>{C(),y.hidden=!0};l.domElement.addEventListener("webglcontextlost",S),e.inert=!0,document.body.append(y);const g=y.querySelector(".decision");let p,b,M=0,A,T,E=!1,O=!1,x=!1;function C(){A==null||A(),A=void 0}function k(P){if(document.hidden||P>=h)return C();const H=performance.now()/1e3-P;A&&Math.abs(H-T)<.09||(C(),A=o("serviceFault",P),T=H)}c&&document.addEventListener("visibilitychange",C);function F(P){if(!Jt)return;if(p!==innerWidth||b!==innerHeight){p=innerWidth,b=innerHeight,d.aspect=p/b,d.updateProjectionMatrix();const W=Math.min(devicePixelRatio,2,Math.sqrt(2304e3/(p*b)));l.setSize(Math.round(p*W),Math.round(b*W),!1)}const H=P*v;u(Math.min(H,h),n,(r==null?void 0:r.call)==="in"),l.render(f,d);const D=110*(1-Po(H,0,.165)),z=110*(1-Po(H,v-.18,v));y.style.clipPath=`polygon(${D-10}% 100%, ${D}% 0, ${z}% 0, ${z-10}% 100%)`;const G=Po(H,w,w+xi);for(g.style.opacity=G,g.style.transform=`translateY(${(1-G)*25}%) skewX(-11deg)`,c&&(k(H),A&&H>=Ne&&H<Ne+.4&&(E=!0));!c&&M<Kn.length&&H>=Kn[M];)!document.hidden&&H-Kn[M]<.11&&(A=o("heartbeat",M)),M++;if(!c&&!O&&H>=m&&(O=!0,C()),!x&&H>=w){x=!0,c||C();const W=(r==null?void 0:r.call)==="in"?"Volant bon":"Volant dehors";y.setAttribute("aria-label",c?"Faute de service":r?W+". "+r.effect:W)}}function B(){return C(),c&&document.removeEventListener("visibilitychange",C),l.domElement.removeEventListener("webglcontextlost",S),y.remove(),e.inert=!1,l.setSize(16,16,!1),E}return F(0),{ms:v*1e3,render:F,silence:C,finish:B}}const dl=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 882 338" fill-rule="evenodd" role="img" aria-label="BadmintonCard">
<title>BadmintonCard</title>
<defs>
 <linearGradient id="bc-silver" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".48" stop-color="#f8fdff"/><stop offset="1" stop-color="#ddd8f5"/></linearGradient>
 <linearGradient id="bc-violet" x2=".12" y2="1"><stop stop-color="#efe4ff"/><stop offset=".26" stop-color="#ceafff"/><stop offset=".65" stop-color="#ad77ff"/><stop offset="1" stop-color="#8650e4"/></linearGradient>
 <g id="bc-glyphs">
  <path id="bc-b" d="M0 0H63Q88 0 88 22V31Q88 44 76 48Q90 50 90 66V77Q90 100 65 100H0ZM30 21V39H53Q59 39 59 34V27Q59 21 53 21ZM30 59V79H54Q60 79 60 73V65Q60 59 54 59Z"/>
  <path id="bc-a" d="M-1 100L29 0H72L102 100H70L66 82H34L29 100ZM39 61H61L50 21Z"/>
  <path id="bc-d" d="M0 0H59Q92 0 92 32V68Q92 100 59 100H0ZM31 24V76H49Q61 76 61 65V35Q61 24 49 24Z"/>
  <path id="bc-m" d="M0 0H40L58 53L77 0H116V100H87V40L67 100H47L28 40V100H0Z"/>
  <path id="bc-n" d="M0 0H32L66 54V0H95V100H64L29 45V100H0Z"/>
  <path id="bc-c" d="M92 38H61V32Q61 23 51 23H41Q31 23 31 34V66Q31 77 41 77H51Q61 77 61 68V61H92V73Q92 101 62 101H30Q0 101 0 71V29Q0-1 30-1H62Q92-1 92 27Z"/>
  <path id="bc-r" d="M0 0H63Q90 0 90 24V42Q90 58 76 63L95 100H60L45 68H31V100H0ZM31 23V46H52Q60 46 60 38V31Q60 23 52 23Z"/>
 </g>
 <g id="bc-top">
  <use href="#bc-b"/><use href="#bc-a" x="92"/><use href="#bc-d" x="198"/><use href="#bc-m" x="296"/>
  <path d="M420 0H451V100H420Z"/>
  <use href="#bc-n" x="459"/><path d="M560 0H649V25H620V100H589V25H560Z"/>
  <path d="M685-1H719Q749-1 749 29V71Q749 101 719 101H685Q655 101 655 71V29Q655-1 685-1ZM696 23Q686 23 686 34V66Q686 77 696 77H708Q718 77 718 66V34Q718 23 708 23Z"/>
  <use href="#bc-n" x="756"/>
 </g>
 <g id="bc-card" transform="translate(219 109) scale(1.605 1.48)"><use href="#bc-c"/><use href="#bc-a" x="96"/><use href="#bc-r" x="204"/><use href="#bc-d" x="304"/></g>
 <g id="bc-crest" transform="rotate(42)">
  <path d="M-62-49L-45-49L-24 19H-33Q-39 19-42 14L-72-31Q-80-43-68-47Z" fill="url(#bc-violet)"/>
  <path d="M62-49L45-49L24 19H33Q39 19 42 14L72-31Q80-43 68-47Z" fill="url(#bc-violet)"/>
  <path d="M-43-63L-24-69L-12 18H-20L-50-50Q-54-60-43-63ZM43-63L24-69L12 18H20L50-50Q54-60 43-63Z" fill="url(#bc-silver)"/>
  <path d="M-10-78Q-20-78-19-66L-7 18H7L19-66Q20-78 10-78Z" fill="url(#bc-silver)"/>
  <path d="M0-58L8-47L0-36L-8-47Z" fill="#7445bc"/>
  <path d="M-32 25H32V37H-32Z" fill="url(#bc-violet)"/>
  <path d="M-31 44H31Q30 74 0 74Q-29 74-31 44Z" fill="url(#bc-silver)"/>
 </g>
</defs>
<g id="bc-logo" transform="translate(49 61) rotate(-3.9) skewX(-12) scale(.955 1)">
 <g class="brandTop">
  <use href="#bc-top" fill="#160e26" stroke="#160e26" stroke-width="14" stroke-linejoin="round" y="6"/>
  <use href="#bc-top" fill="#7d7199" y="5"/>
  <use href="#bc-top" fill="url(#bc-silver)"/>
 </g>
 <g class="brandBase">
  <use href="#bc-card" fill="#160e26" stroke="#160e26" stroke-width="14" stroke-linejoin="round" y="6"/>
  <use href="#bc-card" fill="#4b249b" y="6"/>
  <use href="#bc-card" fill="url(#bc-violet)"/>
 </g>
 <g class="brandBird">
  <use href="#bc-crest" transform="translate(117 189) skewX(12) rotate(5) scale(.94)"/>
 </g>
</g></svg>
`,ul=`<defs>
 <linearGradient id="endFalloff">
  <stop stop-color="#fff" stop-opacity=".85"/>
  <stop offset="1" stop-color="#fff" stop-opacity="0"/>
 </linearGradient>
 <mask id="endMask"><rect width="100" height="464" x="-4" y="-232" fill="url(#endFalloff)"/></mask>
 <g id="endLight" fill="currentColor">
  <path mask="url(#endMask)" opacity=".22" d="M-3 -190L96 -229V229L-3 190Z"/>
  <path d="M-3 -178V178" fill="none" stroke="currentColor" stroke-width="8" stroke-dasharray="65 8" stroke-linecap="round"/>
  <path d="M-3 -178V178" fill="none" stroke="#fff" stroke-opacity=".65" stroke-width="2.5" stroke-dasharray="65 8"/>
 </g>
 <radialGradient id="matchLight" r="68%">
  <stop stop-color="#110b28" stop-opacity=".05"/>
  <stop offset=".54" stop-color="#110b28" stop-opacity=".18"/>
  <stop offset="1" stop-color="#08051b" stop-opacity=".58"/>
 </radialGradient>
 <linearGradient id="award" x2=".2" y2="1"><stop stop-color="#fff1a1"/><stop offset=".56" stop-color="#ffc243"/><stop offset="1" stop-color="#f68d16"/></linearGradient>
 <linearGradient id="glass" x2=".14" y2="1"><stop stop-color="#2d2545"/><stop offset="1" stop-color="#151022"/></linearGradient>
 <linearGradient id="forest" x2=".35" y2="1"><stop stop-color="#32bc91"/><stop offset=".6" stop-color="#1ba97e"/><stop offset="1" stop-color="#0f906b"/></linearGradient>
 <linearGradient id="amethyst" x2=".8" y2="1"><stop stop-color="#9363f3"/><stop offset=".29" stop-color="#6437b6"/><stop offset=".75" stop-color="#381978"/><stop offset="1" stop-color="#8450d6"/></linearGradient>
 <linearGradient id="red" x2=".85" y2="1"><stop stop-color="#ff7966"/><stop offset=".26" stop-color="#e93332"/><stop offset=".74" stop-color="#991732"/><stop offset="1" stop-color="#f34340"/></linearGradient>
 <linearGradient id="night" x2=".8" y2="1"><stop stop-color="#623aac"/><stop offset=".34" stop-color="#382267"/><stop offset=".7" stop-color="#21113f"/><stop offset="1" stop-color="#5a3198"/></linearGradient>
 <linearGradient id="clubBack" x2=".8" y2="1"><stop stop-color="#623aac"/><stop offset=".34" stop-color="#382267"/><stop offset=".7" stop-color="#21113f"/><stop offset="1" stop-color="#5a3198"/></linearGradient>
 <linearGradient id="foil" x2=".82" y2="1"><stop stop-color="#b0a4ca"/><stop offset=".14" stop-color="white"/><stop offset=".29" stop-color="#9376e3"/><stop offset=".43" stop-color="#d6c6ff"/><stop offset=".57" stop-color="#60499c"/><stop offset=".84" stop-color="#e8d8ff"/><stop offset="1" stop-color="#8e5fd6"/></linearGradient>
 <linearGradient id="varnish" x2=".95" y2=".64"><stop stop-color="white" stop-opacity=".42"/><stop offset=".22" stop-color="white" stop-opacity="0"/><stop offset=".44" stop-color="white" stop-opacity="0"/><stop offset=".48" stop-color="white" stop-opacity=".15"/><stop offset=".6" stop-color="white" stop-opacity="0"/><stop offset=".96" stop-color="white" stop-opacity="0"/><stop offset="1" stop-color="#a673ff" stop-opacity=".29"/></linearGradient>
 <linearGradient id="courtLight" x2=".08" y2="1"><stop stop-color="#0c907e"/><stop offset=".55" stop-color="#08856e"/><stop offset="1" stop-color="#086a5f"/></linearGradient>
 <radialGradient id="flood" r=".7"><stop stop-color="#49e89c" stop-opacity=".2"/><stop offset=".69" stop-color="#053a43" stop-opacity=".03"/><stop offset="1" stop-color="#042538" stop-opacity=".38"/></radialGradient>
 <linearGradient id="floor" x2="0" y2="1"><stop stop-color="#06141e" stop-opacity=".76"/><stop offset=".5" stop-color="#022236" stop-opacity=".28"/><stop offset="1" stop-color="#02131d" stop-opacity=".85"/></linearGradient>
 <pattern id="strings" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
  <path d="M0 6V0H6" fill="none" stroke="#d9b8ff" stroke-width=".34" stroke-opacity=".35"/>
 </pattern>
 <pattern id="lines" width="125" height="443" patternUnits="userSpaceOnUse">
  <path fill="#66dfa8" opacity=".045" d="M0 0H63V443H0Z"/>
 </pattern>
 <pattern id="timber" width="550" height="95" patternUnits="userSpaceOnUse" patternTransform="rotate(90)">
  <rect width="550" height="95" fill="#163340"/>
  <path fill="#2f4146" d="M0 0H550V23H0ZM0 49H550V71H0Z"/>
  <path d="M0 0H550M0 24H550M0 48H550M0 72H550M291 0V24M70 24V48M497 48V72M165 72V95" stroke="#021622" opacity=".6" stroke-width="1.2"/>
 </pattern>
 <!-- Nacre · the same shuttle is printed on the routes and on special cards. -->
 <linearGradient id="pearl" x2="1" y2=".24">
  <stop stop-color="#bdbed9"/><stop offset=".18" stop-color="#fff"/><stop offset=".45" stop-color="#fff"/><stop offset="1" stop-color="#c5cee9"/>
 </linearGradient>
 <linearGradient id="tape" x2="1" y2=".12">
  <stop stop-color="#372552"/><stop offset=".32" stop-color="#9777ec"/><stop offset=".6" stop-color="#7149ca"/><stop offset="1" stop-color="#48257e"/>
 </linearGradient>
 <linearGradient id="foilLine" x1="0" y1=".1" x2="1" y2=".2">
  <stop stop-color="#896ec5"/><stop offset=".12" stop-color="#dad0ff"/><stop offset=".32" stop-color="#fff"/><stop offset=".52" stop-color="#afa3eb"/><stop offset=".72" stop-color="#f0e2ff"/><stop offset="1" stop-color="#957ccb"/>
 </linearGradient>
 <radialGradient id="cap" cx=".28" cy=".24" r=".88"><stop stop-color="white"/><stop offset=".55" stop-color="#f6f7ff"/><stop offset="1" stop-color="#acb6dc"/></radialGradient>
 <g id="nacre" stroke-linejoin="round">
  <path d="M-12-11V-19A12 12 0 0 1 12-19V-11L27 20Q30 27 23 27L17 27Q16 32 8 30Q0 37-8 30Q-16 32-17 27H-23Q-30 27-27 20Z" fill="#cad2eb" stroke="#181935" stroke-width="4.3"/>
  <g id="leftFeathers">
   <path d="M-11-10L-27 20Q-29 25-24 26L-17 27L-5-3Z" fill="url(#pearl)"/>
   <path d="M-8-10L-18 25Q-18 31-9 30L-4 28V0Z" fill="url(#pearl)" stroke="#97a5ce" stroke-width="1.2"/>
   <path d="M-7 0L-14 25M-12 0L-22 21" stroke="#fff" stroke-width="1.35"/>
  </g>
  <use href="#leftFeathers" transform="scale(-1 1)"/>
  <path d="M-4-7L-8 27Q-7 33 0 33Q7 33 8 27L4-7Z" stroke="#929ac0" stroke-width="1.3" fill="url(#pearl)"/>
  <path d="M-1 0L-2 28" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
  <path d="M-16 1Q0 6 16 1L14-4Q0 0-14-4Z" fill="#8999bb"/>
  <path d="M-16 0Q0 4 16 0L14-4Q0-1-14-4Z" fill="#fff"/>
  <path d="M-12-18A12 12 0 0 1 12-18V-14Q0-10-12-14Z" fill="url(#cap)"/>
  <path d="M-12-18Q0-15 12-18V-9Q0-6-12-9Z" fill="url(#tape)" stroke="#372558" stroke-width="1.5"/>
  <path d="M-12-12Q0-9 12-12V-9Q0-6-12-9Z" fill="url(#award)"/>
 </g>
 <g id="etch">
  <path d="M-91-109H91M-91-80H91M0-136V-80M-77-136V-67M77-136V-67" stroke="#bd9feb" stroke-width=".7" opacity=".46" fill="none"/>
  <path d="M-92-118L-51-77H51L92-118V-86L62-56H-62L-92-86Z" fill="#6139ad" opacity=".46"/>
  <path d="M-93-109L-51-67H51L93-109M-93-90L-61-58H61L93-90" stroke="url(#foil)" stroke-width="1.1" fill="none" opacity=".72"/>
 </g>
 <g id="newBack">
  <rect x="-104" y="-150" width="208" height="300" rx="13" fill="url(#foil)"/>
  <rect x="-102" y="-148" width="204" height="296" rx="11" fill="url(#clubBack)"/>
  <rect x="-99" y="-145" width="198" height="290" rx="10" fill="url(#strings)"/>
  <rect x="-94" y="-138" width="188" height="276" rx="7" stroke="url(#foil)" stroke-width="1.25" fill="none"/>
  <use href="#etch"/><use href="#etch" transform="translate(0 11) rotate(180) scale(1 .92)"/>
  <g transform="translate(0 -22) scale(.62)"><use href="#bc-crest"/></g>
  <g transform="translate(-79 28) rotate(-4) skewX(-11) scale(.187 .21)">
   <use href="#bc-top" fill="url(#bc-silver)"/>
   <use href="#bc-card" transform="translate(-109 9) scale(1.05 1)" fill="url(#bc-violet)"/>
  </g>
  <rect x="-103" y="-149" width="206" height="298" rx="12" opacity=".38" fill="url(#varnish)"/>
 </g>
</defs>
`,Pi=""+new URL("trophy-DeDc90BK.webp",import.meta.url).href,fl={online:'<circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c-5.8 5-5.8 14 0 19 5.8-5 5.8-14 0-19Z"/>',lock:'<rect x="4" y="10" width="16" height="11" rx="3"/><path d="M7 10V7a5 5 0 0 1 10 0v3M12 15v2"/>',clock:'<circle cx="12" cy="13.5" r="8.5"/><path d="M10 2h4M12 2v3M18 7l2-2M12 9v5l3 2"/>',cards:'<path d="M7 16 4 15a2 2 0 0 1-1.3-2.5l3-9A2 2 0 0 1 8.3 2L15 4"/><rect x="8" y="6" width="13" height="16" rx="2.5"/><path d="m14.5 10 3 4-3 4-3-4z"/>',book:'<path d="M2 4q6-2 10 1 4-3 10-1v16q-6-2-10 1-4-3-10-1zM12 5v16"/>',volume:'<path d="M2 9h4l5-5v16l-5-5H2ZM15 8q4 4 0 8M18 5q7 7 0 14"/>',mute:'<path d="M2 9h4l5-5v16l-5-5H2ZM16 9l6 6m-6 0 6-6"/>',gear:'<circle cx="12" cy="12" r="3.3"/><path d="M10 2h4l.7 2.4 2 .9 2.2-1.2 2.5 3.8-1.8 1.8.2 2.3 2 1.7-1.9 4.1-2.5-.3-1.7 1.3-.1 2.4-4.4.9-1.2-2.3-2.1-.7-2 1.1-3.1-3.5L4 14.5l-.5-2.1-2-1.5 1.4-4.1 2.6.1 1.7-1.5-.1-2.1z"/>',play:'<path fill="currentColor" stroke="none" d="M5 4.3Q5 .9 8.1 2.7l13.1 7.6q2.8 1.7 0 3.4L8 21.3Q5 23 5 19.7Z"/>',resume:'<path d="M3 11a9 9 0 1 1 2 7M3 4v7h6M12 7v5l3 2"/>',duo:'<circle cx="9" cy="8" r="3.8"/><path d="M2 21v-2a6 5 0 0 1 6-5h2a6 5 0 0 1 6 5v2M16 4.4a3.8 3.8 0 0 1 0 7.2M18 14a5 5 0 0 1 4 5v2"/>',target:'<path d="M20.7 10a9 9 0 1 1-7-7M16.5 11a5 5 0 1 1-4-4M12 12l5-5m0 0V4l4-3v3h3l-4 3z"/>',next:'<path d="m9 5 7 7-7 7" stroke-width="2.4"/>',envelope:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>'};function de(e){return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+fl[e]+"</svg>"}function hl(){for(const r of document.querySelectorAll("i[data-icon]"))r.innerHTML=de(r.dataset.icon);const e=document.getElementById("home"),t=e.querySelector(".fan");let n=0,o=0,s=0;function i(){n=0,t.style.transform=`rotateX(${s*-4}deg) rotateY(${o*4}deg)`,t.style.setProperty("--shine-offset",(o*64-8)*.73+"%")}document.addEventListener("visibilitychange",()=>e.classList.toggle("hiddenTab",document.hidden)),e.addEventListener("pointerleave",()=>{o=s=0,n||(n=requestAnimationFrame(i))}),e.addEventListener("pointermove",r=>{r.pointerType!=="mouse"||document.body.classList.contains("still")||e.hidden||(o=r.clientX/innerWidth-.5,s=r.clientY/innerHeight-.5,n||(n=requestAnimationFrame(i)))})}const Ie=e=>document.getElementById(e),qe=(e,t)=>{e.innerHTML=t};function Js(e,t,n){const o=e.cloneNode();o.setAttribute("stroke","#fff"),o.setAttribute("stroke-width",t),o.setAttribute("opacity",n),e.before(o)}function pl(e,t){e.firstElementChild.setAttribute("fill",t?"url(#forest)":"url(#night)");const n=[...e.querySelectorAll(".whiteBird")];for(const o of n)o.removeAttribute("class"),o.firstElementChild.setAttribute("href","#nacre");if(n.length===2){const[o,s]=n.map(r=>r.transform.baseVal.getItem(0).matrix),i=Math.hypot(o.e-s.e,o.f-s.f);if(i<80)for(const r of n)r.firstElementChild.setAttribute("transform",`scale(${i/80})`)}if(t){for(const o of e.querySelectorAll('path[stroke-linecap="round"][stroke-dasharray]'))o.setAttribute("stroke-width",8.3),o.setAttribute("stroke-dasharray","8 14"),Js(o,11,.58);for(const o of e.querySelectorAll("circle"))Js(o.previousElementSibling,13,.8),o.setAttribute("r",15),o.setAttribute("stroke","#fff"),o.setAttribute("stroke-width",3.5),o.insertAdjacentHTML("afterend",'<rect x="-10" y="-10" width="20" height="10" rx="5" fill="#fff" opacity=".19"/>')}}function ml(e){const t=Ie("face-"+e),n=t.querySelector("text"),o=t.querySelector('g[transform="translate(31 77)"]'),s=K[e][0].move,i=e<5?"red":"amethyst",r=n.textContent,a=Math.min(48,Math.floor(640/r.length)),c=s==="smash"&&r==="SMASH",l=s==="joker",d=l?"night":i;s==="winPoint"?qe(o,`<rect width="298" height="412" rx="6" fill="#21123f"/>
       <path d="M0 6Q0 0 6 0H292Q298 0 298 6V137L186 199H112L0 137Z" fill="url(#night)"/>
       <path d="M0 109L112 171H186L298 109V137L186 199H112L0 137Z" fill="#7651c6" opacity=".27"/>
       <path d="M0 137L112 199H186L298 137" fill="none" stroke="url(#foil)" stroke-width="2" opacity=".6"/>
       <image x="19" y="12" width="260" height="234" href="${Pi}"/>
       <g font-family="Barlow" font-size="70" font-style="italic" font-weight="900" text-anchor="middle">
         <text x="149" y="311" fill="url(#bc-silver)">POINT</text>
         <text x="149" y="375" fill="url(#award)">GAGNANT</text>
       </g>`):pl(o,!!K[e][0].from||l),qe(t,`<rect y="6" width="360" height="514" rx="20" fill="#716492"/>
   <rect y="4" width="360" height="514" rx="20" fill="#392754"/>
   <rect y="2.5" width="360" height="514" rx="20" fill="url(#foilLine)"/>
   <rect width="360" height="514" rx="20" fill="url(#${d})"/>
   <rect x="3" y="3" width="354" height="508" rx="18" stroke="url(#foilLine)" stroke-width="4" stroke-opacity=".95" fill="none"/>
   <path d="M11 45V28Q11 11 28 11H110M350 468V488Q350 505 331 505H249" fill="none" stroke="#fff" stroke-opacity=".52" stroke-width="2"/>
   ${c?'<path d="M47 22H72L63 37H79L47 67L53 47H36Z" fill="url(#award)"/>':""}
   <g font-family="Barlow" font-size="${c?55:a}" font-weight="900" font-style="italic" text-anchor="middle" letter-spacing=".8">
     <text x="180" y="62" fill="#1b093e" opacity=".72" aria-hidden="true">${r}</text>
     <text x="180" y="59" fill="${l?"url(#award)":"url(#bc-silver)"}">${r}</text>
   </g>
   <rect x="22" y="69" width="316" height="428" rx="9" stroke="url(#foil)" stroke-width="2.8" fill="#170f32"/>
   ${o.outerHTML}
   <rect width="360" height="514" rx="20" fill="url(#varnish)" opacity=".37"/>`)}function gl(){ya(Ie("root")),hl();const e=Ie("board"),t=new DOMParser().parseFromString(dl,"image/svg+xml");e.prepend(document.importNode(t.querySelector("defs"),!0)),document.querySelector("#home h1 svg").append(document.importNode(t.getElementById("bc-logo"),!0)),e.insertAdjacentHTML("afterbegin",ul),Pt.forEach(ml),qe(Ie("backClub"),'<use href="#newBack"/>'),qe(Ie("cardBack"),'<use href="#newBack"/>'),qe(Ie("crease"),'<rect x="-104" y="-150" width="208" height="300" rx="13" fill="url(#foilLine)" stroke="#372856" stroke-width="2"/>'),qe(Ie("mark"),'<use href="#bc-top" transform="translate(18 -14) skewX(-11) scale(.216 .264)" fill="url(#bc-silver)"/><use href="#bc-card" transform="translate(177 -44) skewX(-11) scale(.133 .213)" fill="url(#bc-violet)"/><use href="#bc-crest" transform="translate(-13 0) scale(.29)"/>'),qe(Ie("headerBand"),'<path d="M-750 -450H2350V77H-750Z" fill="#130f20"/><path d="M-750 77H2350" stroke="#413250" stroke-width="2"/>'),qe(Ie("mat"),'<path d="M-750 652H2350V2700H-750Z" fill="#130f20"/><path d="M-750 652H2350" stroke="#413250" stroke-width="2"/>'),qe(Ie("score"),`<g font-family="Outfit" font-variant-numeric="tabular-nums">
      <g font-size="17" font-weight="650" fill="#ddd5eb">
        <text id="setsLabel" x="70" y="18">SETS</text>
        <text x="141" y="18"><tspan id="goal">5</tspan><tspan> PTS</tspan></text>
      </g>
      ${[0,1].map(s=>`<g transform="translate(0 ${25+53*s})">
        <path d="M-168 0H105V51H-168Q-176 51 -176 43V8Q-176 0 -168 0" fill="#f3f1fa"/>
        <path d="M-168 0H-163V51H-168Q-176 51 -176 43V8Q-176 0 -168 0" style="fill:var(--player${s})"/>
        <text id="name${s}" x="-147" y="35" text-anchor="start" font-size="27" font-weight="680" fill="#19132b"/>
        <g class="setTotal">
          <path d="M43 0H105V51H43Z" fill="#373049"/>
          <text id="sets${s}" x="73" y="36" font-size="30" font-weight="600" fill="#efe9ff"/>
        </g>
        <path d="M105 0H168Q176 0 176 8V43Q176 51 168 51H105Z" fill="#7345c4"/>
        <text id="score${s}" x="140" y="39" font-size="39" font-weight="790" fill="#fff">0</text>
      </g>`).join("")}
    </g>`);const n=Ie("surface").querySelector("[clip-path]");qe(n,`<rect x="-500" y="75" width="2600" height="580" fill="url(#timber)"/>
     <rect x="-500" y="75" width="2600" height="580" fill="url(#floor)"/>
     <rect class="matchShade" x="-500" y="75" width="2600" height="580" fill="#080515" fill-opacity=".64"/>`);const o=Ie("courtBounds").parentElement;qe(o,`<rect x="-565" y="-238" width="1130" height="502" rx="10" fill="#00141e" opacity=".65"/>
   <rect id="courtBounds" x="-564" y="-241" width="1128" height="496" rx="8" fill="#054642" stroke="#368579" stroke-width="2"/>
   <rect x="-561" y="-238" width="1122" height="490" rx="6" fill="url(#courtLight)"/>
   <rect x="-539" y="-219" width="1078" height="452" fill="url(#lines)"/>
   <rect x="-560" y="-238" width="1120" height="490" rx="6" fill="url(#flood)"/>
   <rect x="-560" y="-238" width="1120" height="490" fill="url(#weave)" opacity=".57"/>
   <rect class="matchShade" x="-564" y="-241" width="1128" height="496" rx="8" fill="url(#matchLight)"/>
   <g class="endLights">
     <use href="#endLight" x="-567" y="7" color="#bd8aff"/>
     <use href="#endLight" transform="translate(567 7) scale(-1 1)" color="#ff9d55"/>
   </g>`),o.nextElementSibling.firstElementChild.setAttribute("stroke","#def9e9"),o.nextElementSibling.firstElementChild.setAttribute("stroke-width",4.4),Ie("post").children[2].setAttribute("fill","#86d1ce"),Ie("post").children[0].setAttribute("fill","#01191b")}function Fi(e,t){const n=document.createElement("table");n.className="setTable",n.setAttribute("aria-label","Score par set");const o=n.createTHead().insertRow(),s=(r,a,c)=>{const l=document.createElement("th");l.scope=c,l.textContent=a,r.append(l)};s(o,"Joueur","col");for(let r=1;r<=3;r++)s(o,"Set "+r,"col");const i=n.createTBody();return e.forEach((r,a)=>{const c=i.insertRow();s(c,r,"row");for(let l=0;l<3;l++){const d=t[l],f=c.insertCell();f.textContent=d?d[a]:"–",d&&d[a]>d[1-a]&&(f.className="leading")}}),n}function Vi(e,t){const{top:n,server:o,history:s}=e,i=m=>m==="Ordinateur"?"L’ordinateur":m,r=e.phase==="let",a=r?e.turn:1-o,c=i(t[a]),l=c==="Vous",d=s.slice(0,-2).findLast(m=>m.move!=="draw"&&m.move!=="point"),f=d&&Et(d.move,d.from,d.winPoint),u=Et(n.move,n.from),h=m=>({ids:[n.id],title:u,detail:m});if(n.winPoint!==void 0)return{ids:[n.id,n.winPoint],title:u+" + Point gagnant",detail:c+(l?" n’aviez":" n’avait")+" pas de Challenge OUT pour contrer ce coup."};switch(n.move){case"calledOut":return h(f?(t[o]==="Vous"?"Vous avez":i(t[o])+" a")+" contré « "+f+" » en annonçant le volant dehors.":e.pointReason);case"challenge":{const m=n.call==="out",w=t[m?o:1-o];return{ids:[n.id],title:"Challenge · "+n.call.toUpperCase(),detail:(w==="Vous"?"Vous avez":i(w)+" a")+" contesté"+(f?" « "+f+" »":" le coup")+(m?". L’arbitre annonce OUT, le volant était dehors.":". L’arbitre annonce IN, le volant était bon et "+Pn(t[o])+(t[o]==="Vous"?" marquez.":" marque."))}}case"serveOut":return h("Le volant touche le filet et retombe côté serveur. Le réceptionneur marque le point.");case"winningSmash":return h((f?"Après « "+f+" », cette":"Cette")+" carte spéciale remporte le point en l’absence de Challenge OUT.");default:return e.draws===3||!e.deck.length?h((e.draws===3?c+(l?" n’avez":" n’a")+" trouvé aucun retour en trois pioches.":"La pioche est vide et aucun retour n’est possible.")+(r?(l?" Votre":" Son")+" Let du set est utilisé et personne ne marque.":"")):h(e.pointReason)}}function yl(e,t,n,o,s){const{mode:i,goal:r,time:a,points:c,breakdown:l}=e;o.setAttribute("role","group"),o.setAttribute("aria-label","Dernier point"),o.append(s);const d=document.createElement("div");d.className="finalMeta",d.innerHTML=`<span>${i} · ${r} points</span><span>${de("clock")}<span class="sr">Durée du match</span>${a}</span>`,n.before(d);const f=document.createElement("div");f.className="pointStrip",f.setAttribute("role","img"),f.setAttribute("aria-label","Points dans l’ordre du match. "+c.map(g=>t[g]).join(", "));let u=[0,0],h=0;for(const g of c){u[g]++;const p=document.createElement("span");p.dataset.side=g,p.dataset.set=h+1,p.title="Set "+(h+1)+" · "+t[g]+" · "+u.join(" – "),u.every((b,M)=>e.sets[h][M]===b)&&(u=[0,0],h++,h<e.sets.length&&(p.className="setBreak")),f.append(p)}const m=document.createElement("div");m.className="figures";const w=(g,p,b)=>{const M=document.createElement("div");M.title=b,M.setAttribute("role","group"),M.setAttribute("aria-label",`${g}. ${t[0]} ${p[0]}, ${t[1]} ${p[1]}.`),M.innerHTML=`<b>${p[0]}</b><span>${g}</span><b>${p[1]}</b>`,m.append(M)},v=document.createElement("div");v.className="rallyRecord";const y=document.createElement("div");y.className="statPeriod",y.setAttribute("role","group"),y.setAttribute("aria-label","Statistiques du match ou par set"),m.setAttribute("aria-live","polite");function S(g){const{hits:p,winners:b,outs:M,longest:A,smashes:T,faults:E}=g===0?e:l[g-1];Array.from(y.children).forEach((O,x)=>O.setAttribute("aria-pressed",String(g===x)));for(const O of f.children)O.style.opacity=g&&Number(O.dataset.set)!==g?"0.18":"1";m.replaceChildren(),w(p[0]+p[1]+" coups joués",p,"Services compris. Un coup avec Point gagnant compte une seule fois."),w("Points gagnants",b,"Combinaisons gagnantes non contrées et Smash gagnant"),w("Smashs décisifs",T,"Smashs ayant remporté l’échange, avec ou sans bonus"),w("Challenges réussis",M,"Challenge OUT, et Challenge quand l’arbitre annonce OUT"),w("Fautes de service",E,"Fautes commises au service"),v.innerHTML=`Plus long échange · <b>${A} coup${A>1?"s":""}</b>`}for(let g=0;g<=l.length;g++){const p=document.createElement("button");p.textContent=g?"Set "+g:"Match",p.onclick=()=>S(g),y.append(p)}S(0),n.after(Fi(t,e.sets),f,y,m,v)}function bl(e,t,n,o,s,i,r){var v,y;const a=e.querySelector(".paperBox"),c=document.createElement("div");c.id="pointCards",c.setAttribute("role","img"),c.setAttribute("aria-label",t.title),c.classList.toggle("combination",t.ids.length===2);for(const[S,g]of t.ids.entries()){if(S){const b=document.createElement("span");b.textContent="+",c.append(b)}const p=document.createElement("div");p.className="decisive",p.innerHTML='<svg viewBox="0 0 360 520" aria-hidden="true"><use href="#face-'+g+'"/></svg>',c.append(p)}a.prepend(c);const l=e.querySelector("#content"),d=document.createElement("div");d.className="pointScore",n.forEach((S,g)=>{const p=document.createElement("div");g===s&&(p.className="winner");const b=document.createElement("strong");b.textContent=o[g],p.append(S,b),d.append(p)});const f=document.createElement("div");f.className="pointInfo";const u=document.createElement("strong");u.textContent=t.title;const h=document.createElement("p");if(h.textContent=t.detail,f.append(u,h),l.prepend(d,f),r&&yl(r,n,d,c,f),!i||!c.animate)return;for(const[S,g]of c.querySelectorAll(".decisive").entries()){const b=document.getElementById(S?"bonusCard":"playedCard").getBoundingClientRect(),M=g.getBoundingClientRect(),A=b.x+b.width/2-M.x-M.width/2,T=b.y+b.height/2-M.y-M.height/2,E=b.height/M.height,O=S?8:-3.5;g.animate([{transform:`translate(${A}px,${T}px) rotate(${O}deg) scale(${E})`},{transform:`translate(${A*.35}px,${T*.4-Math.min(60,M.height*.14)}px) rotate(${O*1.6}deg) scale(${.74+.26*E})`,offset:.52},{transform:"translateY(-3px) scale(1.025)",offset:.86},{transform:"none"}],{duration:720,delay:110*S,fill:"backwards",easing:"cubic-bezier(.27,.08,.23,1)"})}const m=t.ids.length===2,w={delay:m?420:310,duration:320,fill:"backwards",easing:"ease-out"};a.querySelector("section").animate([{opacity:0,transform:"translateY(12px)"},{opacity:1,transform:"none"}],w),(v=c.querySelector("span"))==null||v.animate([{opacity:0},{opacity:1}],w),r&&(f.animate([{opacity:0},{opacity:1}],{...w,delay:w.delay+210}),l.querySelector(".pointStrip").animate([{clipPath:"inset(0 100% 0 0)"},{clipPath:"inset(0 0 0 0)"}],{...w,delay:w.delay+360,duration:530})),(y=d.querySelector(".winner strong"))==null||y.animate([{transform:"translateY(10px) scale(.8)",opacity:0},{transform:"scale(1.14)",opacity:1,offset:.6},{transform:"none",opacity:1}],{delay:m?760:640,duration:330,fill:"backwards",easing:"ease-out"})}function vl({move:e,from:t,zone:n},o){var i,r;const s=a=>a.move===e&&a.from===t&&a.to===n;return(i=K[o])!=null&&i.some(s)?o:((r=Object.values(K).flat().find(s))==null?void 0:r.id)??o}function wl(e){const{played:t=[]}=e.at(-1),n=[];let o=0,s;for(const i of e.slice(0,-1)){const{player:r,move:a,from:c,zone:l,winPoint:d,call:f}=i;if(a==="draw"){const m=n.at(-1);m!=null&&m.draws?m.draws++:n.push({player:r,draws:1});continue}const u=vl(i,a==="short_serv"||a==="long_serv"?void 0:t[o++]);d!==void 0&&o++;const h={id:u,move:a,from:c,to:l,winPoint:d,call:f};a==="winningSmash"&&(h.smashFrom=s.to),n.push({player:r,face:h,previous:s}),s=h}return n}function Ml({history:e,sets:t}){var i;const n=[];let o=[],s=[0,0];for(const r of e){if(o.push(r),r.move==="point"){r.set!==((i=n.at(-1))==null?void 0:i.set)&&(s=[0,0]);const a=s;s=a.map((c,l)=>c+ +(l===r.player)),n.push({set:r.set,rank:s[0]+s[1],sets:t.slice(0,r.set-1),before:a,score:s,winner:r.player,steps:wl(o),entries:o})}(r.move==="point"||r.move==="let")&&(o=[])}return n}function Bi({steps:e,entries:t,winner:n},o){const s=e.findLast(r=>r.face).face,i=e.at(-1).draws??0;return Vi({top:s,server:n,history:t,phase:"point",draws:i,deck:[]},o)}const Tl=({steps:e})=>e.filter(({face:t})=>t&&(t.from||t.move==="winningSmash")).length,ve=(e,t,n="")=>{const o=document.createElement(e);return t&&(o.className=t),o.textContent=n,o},Di=({winner:e},t)=>"Point pour "+Pn(t[e]);function Ll(e,t,n,o){var l;const s=ve("div","pointList"),i=ve("div","statPeriod");i.setAttribute("role","group"),i.setAttribute("aria-label","Points par set");const r=ve("ol","points"),a=(d,f)=>{const u=ve("li"),h=ve("button","sub"),m=Tl(d);h.dataset.side=d.winner,h.append(ve("b","",d.score.join(" – ")));const w=ve("span");return w.append(ve("strong","",Bi(d,t).title),ve("small","",Di(d,t)+" · "+m+(m>1?" coups":" coup"))),h.append(w),h.onclick=()=>o(f),u.append(h),u};function c(d){for(const f of i.children)f.setAttribute("aria-pressed",String(Number(f.dataset.set)===d));r.replaceChildren(...e.flatMap((f,u)=>f.set===d?[a(f,u)]:[])),r.scrollTop=0}for(const d of e.filter((f,u)=>{var h;return f.set!==((h=e[u+1])==null?void 0:h.set)})){const f=ve("button","","Set "+d.set+" · "+d.score.join(" – "));f.dataset.set=d.set,f.onclick=()=>c(d.set),i.append(f)}return c(((l=e[n])==null?void 0:l.set)??1),s.append(i,r),s}function Al({player:e,face:t,draws:n},o){const s=o[e];return t?s+" · "+Ue(t)+(t.to?" → "+$e[t.to]:""):(s==="Vous"?"Vous piochez":(s==="Ordinateur"?"L’ordinateur":s)+" pioche")+(n>1?" "+n+" cartes":" une carte")}function Sl(e,t,n,{list:o,again:s,next:i}){const r=ve("div");r.id="rally",r.setAttribute("role","region"),r.setAttribute("aria-label","Revoir un point");const a=ve("h2","","Set "+t.set+" · Point "+t.rank),c=ve("ol");for(const v of t.steps){const y=ve("li","",v.face?Ue(v.face):v.draws>1?v.draws+" pioches":"Pioche");y.dataset.side=v.player,c.append(y)}const l=ve("p");l.setAttribute("role","status");const d=ve("nav"),f=(v,y,S)=>{const g=ve("button",S,v);return g.onclick=y,d.append(g),g};f("Liste des points",o);const u=f("Revoir",s),h=i&&f("Point suivant",i,"confirm");r.append(a,c,l,d),e.inert=!0,e.after(r);function m(v){Array.from(c.children).forEach((S,g)=>{S.classList.toggle("played",g<v),g===v?S.setAttribute("aria-current","step"):S.removeAttribute("aria-current")});const y=c.children[v];y&&(c.scrollTop=y.offsetTop-(c.clientHeight-y.offsetHeight)/2,c.scrollLeft=y.offsetLeft-(c.clientWidth-y.offsetWidth)/2,l.textContent=Al(t.steps[v],n))}function w(){m(t.steps.length),l.replaceChildren(ve("strong","",Di(t,n))," · "+Bi(t,n).detail),(h??u).focus({preventScroll:!0})}return{mark:m,end:w,place:v=>r.style.top=v+"px",remove:()=>r.remove()}}function xl(e,t){const[n,o]=e;if(Bt(n,o,t)||Bt(o,n,t))return"";const s=Bt(n+1,o,t),i=Bt(o+1,n,t);return s&&i?"both":s?"left":i?"right":""}function $i(e,t){const n=xl(e,t);return!n&&e[0]===e[1]&&e[0]>=t-1?"deuce":n}function El(e,t){return e[0]===t-1&&e[1]===t-1&&t<Rn(t)}function Rl(e,t){return e==="deuce"?"Égalité":e==="both"?"Point décisif":e?t[e==="left"?0:1]?"Volant de match":"Volant de set":""}function Es(e,t,n,o){if(!e)return"";if(e==="deuce")return"Égalité · Deux points d’écart pour gagner";if(e==="both")return"Point décisif · Le premier à "+Rn(o)+" gagne";const s=t[e==="left"?0:1],i=s==="Vous"?"vous":s==="Ordinateur"?"l’ordinateur":/^Joueur [12]$/.test(s)?"le "+s.toLowerCase():s;return Rl(e,n)+" pour "+i}function ji(e){const t=[0,0],n=[0,0],o=[0,0],s=[0,0],i=[0,0],r=[];let a=0,c=0,l;for(const d of e){const{player:f,move:u}=d;if(u!=="draw"){if(u==="point"){(l==null?void 0:l.player)===f&&(ut(l.move)&&o[f]++,(l.move==="winningSmash"||l.move==="smash")&&s[f]++,l.move==="serveOut"&&i[1-f]++,(l.winPoint!==void 0||l.move==="winningSmash")&&n[f]++),r.push(f),c=Math.max(c,a),a=0,l=void 0;continue}if(u==="let"){c=Math.max(c,a),a=0,l=void 0;continue}(d.from||u==="winningSmash")&&(t[f]++,a++),l=d}}return{hits:t,winners:n,outs:o,smashes:s,faults:i,points:r,longest:c}}function kl(e){const t=[];let n=0;return e.forEach((o,s)=>{if(o.move!=="point")return;const i=o.set-1;t[i]??(t[i]=[]),t[i].push(...e.slice(n,s+1)),n=s+1}),t.map(ji)}function qi(e=0){let t=e,n;return{run(o,s=performance.now()){o&&n===void 0&&(n=s),!o&&n!==void 0&&(t+=s-n,n=void 0)},elapsed(o=performance.now()){return t+(n===void 0?0:Math.max(0,o-n))},display(){const o=Math.floor(t/1e3),s=[Math.floor(o/60)%60,o%60];return o>=3600&&s.unshift(Math.floor(o/3600)),s.map(i=>String(i).padStart(2,"0")).join(":")}}}function Ol(e,t){const n=document.createElement("fieldset");n.className="difficulty";const o=document.createElement("legend");o.className="modeNote",o.textContent="Niveau de l’ordinateur";const s=document.createElement("div"),i=document.createElement("p");i.setAttribute("aria-live","polite"),n.append(o,s,i),e.append(n);let r;function a(c){r=c;for(const l of s.children)l.setAttribute("aria-pressed",String(l.dataset.level===r));i.textContent=nn[r].detail}for(const[c,l]of Object.entries(nn)){const d=document.createElement("button");d.type="button",d.className="sub",d.dataset.level=c,d.textContent=l.name,d.onclick=()=>a(c),s.append(d)}return a(t),()=>r}const Il=""+new URL("intro-CfGV-1Vi.mp4",import.meta.url).href,Cl=""+new URL("intro-cover-DpYmWb31.webp",import.meta.url).href,_i="bc-opening-premier-vol";function Ks(e){try{return sessionStorage.getItem(e?"bc-unwrapped":_i)==="1"}catch{return!1}}function Nl({gift:e=null,audible:t,manual:n=!1,onGesture:o,onPlaying:s,finish:i}){if(document.querySelector("#premiere"))return;const r=document.createElement("dialog");r.id="premiere",r.setAttribute("aria-label",(e==null?void 0:e.title)||"Ouverture de BadmintonCard"),r.innerHTML=`
    <div class="filmFrame">
      <video playsinline disablepictureinpicture preload="none"></video>
      <section class="filmNote" hidden><h2></h2><p></p><strong></strong></section>
    </div>
    <div class="filmCover" hidden><button class="launchFilm"></button></div>
    <div class="projectionTools">
      <button class="projectionSound"></button>
      <button class="skipFilm">Passer ${de("next")}</button>
    </div>`;const a=T=>r.querySelector(T),c=a("video"),l=a(".filmCover"),d=a(".launchFilm"),f=a(".filmNote"),u=a(".skipFilm"),h=a(".projectionSound");let m=0,w=!1,v=!1;function y(){if(!w){w=!0,clearTimeout(m),document.removeEventListener("visibilitychange",p),window.removeEventListener("hashchange",y),c.pause(),c.removeAttribute("src"),c.load(),r.close(),r.remove();try{sessionStorage.setItem(e?"bc-unwrapped":_i,"1")}catch{}location.hash==="#intro"&&history.replaceState(null,"",location.pathname+location.search),i()}}function S(){!e||!f.hidden||(f.hidden=!1,r.classList.add("reading"),u.textContent="Découvrir le jeu")}function g(){if(!(w||v)){if(!e)return y();v=!0,clearTimeout(m),c.pause(),c.removeAttribute("src"),c.poster=e.end,h.hidden=!0,S()}}function p(){v||w||!l.hidden||(document.hidden?(clearTimeout(m),c.pause()):c.play().catch(g))}function b(){h.setAttribute("aria-label",c.muted?"Activer le son du film":"Couper le son du film"),h.innerHTML=de(c.muted?"mute":"volume")}function M(){!w&&!v&&!document.hidden&&(clearTimeout(m),m=setTimeout(g,e?5e3:3e3))}function A(){l.hidden=!0,h.hidden=!1,c.muted=!t,c.src=(e==null?void 0:e.movie)||Il,b(),M(),c.play().catch(()=>{w||v||document.hidden||(c.muted=!0,b(),c.play().catch(g))})}if(e){l.classList.add("wrapGift");const T=document.createElement("h2");l.prepend(T),T.textContent=f.querySelector("h2").textContent=e.title,f.querySelector("p").textContent=e.message,f.querySelector("strong").textContent=e.signoff||"",l.style.backgroundImage='url("'+e.cover+'")',d.classList.add("openGift"),d.textContent="Ouvrir le cadeau"}else n||(l.classList.add("arenaCover"),l.style.backgroundImage='url("'+Cl+'")',d.innerHTML=de("play")+"Jouer");o&&r.addEventListener("click",o,{capture:!0,once:!0}),s&&c.addEventListener("playing",s,{once:!0}),l.hidden=n,h.hidden=!n,d.onclick=A,c.ontimeupdate=()=>{e&&c.currentTime>=9.64&&S(),M()},c.onended=y,c.onerror=g,h.onclick=()=>{c.muted=!c.muted,b()},r.oncancel=T=>{T.preventDefault(),y()},u.onclick=y,r.onkeydown=T=>{T.key===" "&&!T.target.matches("button")&&(T.preventDefault(),y())},document.body.append(r),r.showModal(),r.focus({preventScroll:!0}),document.addEventListener("visibilitychange",p),window.addEventListener("hashchange",y),n?A():d.focus({preventScroll:!0})}function Hl(e){const t=document.getElementById("info");t.insertAdjacentHTML("afterend",`
    <g id="chatSwitch" class="button" transform="translate(1296 39)" role="button"
       tabindex="0" aria-label="Chat du match" aria-controls="duelChat" aria-expanded="false" style="display:none">
      <rect x="-18" y="-30" width="130" height="60" rx="8" fill="transparent"/>
      <path d="M4 -12H24Q29 -12 29 -7V4Q29 9 24 9H12L4 15V9Q0 9 0 4V-7Q0 -12 4 -12Z M7 -4H22M7 2H16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
      <text x="40" y="7" font-weight="700">Chat</text>
      <circle cx="27" cy="-10" r="7" fill="#ffb05e" stroke="#181224" stroke-width="2" visibility="hidden"/>
    </g>`);const n=document.getElementById("chatSwitch"),o=n.querySelector("circle"),s=document.createElement("aside");s.id="duelChat",s.hidden=!0,s.setAttribute("aria-label","Chat du match"),s.innerHTML=`
    <header><strong></strong><button class="silence" aria-pressed="false">Masquer</button><button class="chatClose" aria-label="Fermer le chat">×</button></header>
    <div class="chatLog" role="log" aria-live="polite"></div>
    <div class="chatQuick"><button>Bien joué !</button><button>Merci !</button><button>Quel échange !</button></div>
    <form><input type="text" placeholder="Votre message" maxlength="160" autocomplete="off" aria-label="Votre message" required>
    <button aria-label="Envoyer"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M3 4L21 12L3 20L6 12ZM6 12H20"/></svg></button></form>
    <small role="status"></small>`,document.body.append(s);const i=s.querySelector(".chatLog"),r=s.querySelector("input"),a=s.querySelector("small"),c=s.querySelector(".silence");let l,d,f=[],u=0,h=!1,m=!1,w=0;function v(){if(i.replaceChildren(),h||!f.length){const p=document.createElement("p");p.textContent=h?"Discussion masquée pour ce match.":"Seuls les deux joueurs voient cette discussion.",i.append(p)}else for(const p of f){const b=document.createElement("div");b.className=p.seat===l?"mine":"theirs",b.textContent=p.text,b.setAttribute("aria-label",(p.seat===l?"Vous":d)+" · "+p.text),i.append(b)}i.scrollTop=i.scrollHeight}function y(p){s.hidden=!p,n.setAttribute("aria-expanded",String(p)),p&&(o.setAttribute("visibility","hidden"),v(),!h&&matchMedia("(pointer: fine)").matches&&r.focus({preventScroll:!0}))}n.onclick=()=>y(s.hidden),n.onkeydown=p=>{(p.key===" "||p.key==="Enter")&&(p.preventDefault(),y(s.hidden))},s.querySelector(".chatClose").onclick=()=>y(!1),s.onkeydown=p=>{p.key==="Escape"&&(p.preventDefault(),y(!1),n.focus())},document.addEventListener("pointerdown",p=>{!s.hidden&&!s.contains(p.target)&&!n.contains(p.target)&&y(!1)});function S(p){h=p,c.textContent=h?"Afficher":"Masquer",c.setAttribute("aria-pressed",String(h)),s.classList.toggle("muted",h),v()}c.onclick=()=>S(!h);async function g(p,b){if(!p.trim()||m||h)return;const M=w;m=!0,a.textContent="";try{await e(p),M===w&&b&&r.value===p&&(r.value="")}catch(A){M===w&&(a.textContent=A.message)}finally{M===w&&(m=!1)}}s.querySelector("form").onsubmit=p=>{p.preventDefault(),g(r.value,!0)};for(const p of s.querySelectorAll(".chatQuick button"))p.onclick=()=>g(p.textContent,!1);return{start(p){l=p.seat,d=l?p.host:p.guest,s.querySelector("strong").textContent=d,t.style.display="none",n.style.display=""},update(p){var M;const b=(M=p==null?void 0:p.at(-1))==null?void 0:M.id;!b||b<=u||(s.hidden&&!h&&p.some(A=>A.id>u&&A.seat!==l)&&o.setAttribute("visibility","visible"),f=p,u=b,s.hidden||v())},reset(){w++,y(!1),r.value=a.textContent="",t.style.display="",n.style.display="none",o.setAttribute("visibility","hidden"),f=[],u=0,m=!1,S(!1)}}}const ei=e=>e.match(/.{1,4}/g).join(" "),ti=e=>e.trim().toUpperCase().replace(/[\s-]/g,""),Pl=()=>Array.from(crypto.getRandomValues(new Uint8Array(32)),e=>e.toString(16).padStart(2,"0")).join("");function _n(e,t){try{t?sessionStorage.setItem(e,JSON.stringify(t)):sessionStorage.removeItem(e)}catch{}}function ni(e){try{return JSON.parse(sessionStorage.getItem(e))}catch{return null}}async function Ye(e,t={}){const n=new AbortController,o=setTimeout(()=>n.abort(),9500);try{const s=await fetch("/api/duel",{method:"POST",headers:{"Content-Type":"application/json"},cache:"no-store",body:JSON.stringify({op:e,protocol:3,...t}),signal:n.signal}),i=await s.json();if(!s.ok)throw Object.assign(new Error(i.error),{status:s.status});return i}catch(s){throw s.status?s:new Error("Connexion au salon impossible. Réessayez dans un instant.")}finally{clearTimeout(o)}}function Fl(e){const t=document.createElement("dialog");t.id="club",t.setAttribute("aria-labelledby","clubTitle"),t.innerHTML=`
    <div class="clubTop">
      <div class="clubMark">${de("online")}</div><h2 id="clubTitle">Salons de test</h2>
      <button class="clubClose" aria-label="Fermer">×</button>
    </div>
    <div class="clubBody">
      <form class="clubSetup">
        <label class="clubName">Votre pseudo
          <input id="clubNick" autocomplete="nickname" maxlength="12" required placeholder="Ex. Camille">
        </label>
        <div class="clubTabs">
          <button type="button" class="tabCreate" aria-pressed="true">Créer</button>
          <button type="button" class="tabJoin" aria-pressed="false">Rejoindre</button>
        </div>
        <div class="clubCreate">
          <h3>Créer un match</h3>
          <fieldset><legend>Visibilité</legend><div class="options">
            <label><input type="radio" name="privacy" value="private" checked><span>${de("lock")}Privé</span></label>
            <label><input type="radio" name="privacy" value="public"><span>${de("online")}Public</span></label>
          </div></fieldset>
          <p class="visibilityNote"></p>
          <fieldset><legend>Points par set</legend><div class="options">
            ${En.map(R=>'<label><input type="radio" name="goal" value="'+R+'" '+(R===En[0]?"checked":"")+"><span>"+R+"</span></label>").join("")}
          </div></fieldset>
          <button type="submit" class="clubPrimary" id="createRoom">Créer le match ${de("next")}</button>
        </div>
      </form>
      <section class="clubBrowser">
        <form class="clubCode"><label for="roomCode">Avec une invitation</label>
          <div><input id="roomCode" autocomplete="off" autocapitalize="characters" spellcheck="false" required placeholder="Code ou lien du match">
          <button type="submit">Rejoindre</button></div>
        </form>
        <div class="clubBar"><h3>Matchs publics</h3>
          <button class="refresh" title="Actualiser" aria-label="Actualiser les matchs">${de("resume")}</button>
        </div>
        <div class="clubList"></div>
      </section>
      <form class="clubInvite">
        <div class="clubPict"><svg viewBox="-45 -45 90 90"><use href="#nacre"/></svg></div>
        <h3>Invitation reçue</h3><span></span>
        <button class="clubPrimary" type="submit">Rejoindre le match</button>
        <button class="allRooms" type="button">Voir tous les matchs</button>
      </form>
      <div class="clubWait">
        <div class="clubPict"><svg viewBox="-45 -45 90 90"><use href="#nacre"/></svg></div>
        <h3>En attente d’un adversaire</h3><p class="clubDetails"></p>
        <p class="codeLabel">Code du match</p><strong class="shareCode"></strong>
        <div class="actions">
          <button class="clubPrimary share">Copier le lien</button>
          <button class="copyCode">Copier le code</button>
        </div>
        <input aria-label="Lien à partager" class="linkBackup" readonly hidden>
        <p class="clubHelp"></p>
        <button class="cancelRoom">Annuler le match</button>
      </div>
    </div>
    <p class="clubFeedback" role="status"></p>`,document.body.append(t);const n=R=>t.querySelector(R),o=n(".clubSetup"),s=n("#clubNick"),i=n("#roomCode"),r=n(".clubFeedback"),a=n(".clubList"),c=document.createElement("div");c.id="clubNotice",c.setAttribute("role","status"),document.body.append(c);const l=Hl(async R=>{if(!u||!(h!=null&&h.game))return;const V=u;try{const j=await Ye("chat",{...V,text:R});u===V&&l.update(j.chat)}catch(j){if(u!==V)return;if(j.status===410||j.status===403)se(j);else throw j}});let d,f,u,h,m,w=!1,v=!1,y=0,S;const g=()=>{clearTimeout(m),y++},p=R=>{if(t.open)r.textContent=R;else{const V=document.querySelector("#toss[open], #modal[open]")||document.body;c.parentNode!==V&&V.append(c),c.textContent=R}};function b(){g(),l.reset(),d=null,f==null||f.close(),f=null,v=!1,_n("bc-seat",null),u=h=null,c.textContent="",document.body.append(c)}function M(){g(),t.close(),location.hash&&history.replaceState(null,"",location.pathname+location.search)}function A(R){g(),c.textContent=r.textContent="",t.dataset.screen=R,t.scrollTop=0,n(".clubClose").hidden=R==="wait",t.open||t.showModal(),R!=="wait"&&n(".clubClose").focus({preventScroll:!0})}function T(R){w=R,t.toggleAttribute("aria-busy",R),t.querySelectorAll("button:not([data-full])").forEach(V=>{V.disabled=R})}function E(){n(".visibilityNote").textContent=o.elements.privacy.value==="private"?"Sur invitation uniquement. Match invisible dans la liste.":"Visible dans la liste. Tout le monde peut vous rejoindre."}o.onchange=E,E();async function O(){if(!t.open||t.dataset.screen!=="browse")return;const R=y;clearTimeout(m),n(".refresh").disabled=!0,n(".refresh").classList.add("spin");try{const{matches:V}=await Ye("list");if(R!==y)return;const j=JSON.stringify(V);if(j===S)return;S=j,a.replaceChildren(),V.length||(a.innerHTML=`<div class="clubEmpty">
        <svg viewBox="0 0 170 76" aria-hidden="true">
          <path d="M12 61Q54 -6 109 34" stroke="#afa1d0" stroke-width="2.8" stroke-dasharray="6 7" fill="none"/>
          <use href="#nacre" transform="translate(126 40) rotate(119) scale(.8)"/>
        </svg>
        <strong>Aucun match public</strong>
        <p>Créez un match public pour accueillir un adversaire.</p></div>`);for(const le of V){const Re=le.status==="open",Le=document.createElement("div");Le.className="clubRow",Le.innerHTML="<div><strong></strong><small></small></div><button></button>",Le.querySelector("strong").textContent=Re?le.host:le.host+" · "+le.guest,Le.querySelector("small").textContent=le.goal+" pts · "+(Re?"1 place libre":"Complet");const nt=Le.querySelector("button");nt.textContent=Re?"Rejoindre":"En jeu",Re||(nt.dataset.full="true"),nt.disabled=!Re||w,Re&&(nt.onclick=()=>H(le.code)),a.append(Le)}}catch(V){R===y&&!S&&(a.textContent=V.message)}finally{R===y&&(n(".refresh").disabled=w,n(".refresh").classList.remove("spin"),m=setTimeout(O,document.hidden?16e3:4500))}}function x(R){t.classList.toggle("joinTab",R),n(".tabJoin").setAttribute("aria-pressed",String(R)),n(".tabCreate").setAttribute("aria-pressed",String(!R)),r.textContent=""}n(".tabCreate").onclick=()=>x(!1),n(".tabJoin").onclick=()=>x(!0);function C(){x(!1),A("browse"),S="",i.value="",a.textContent="Recherche des matchs…",O()}function k(R){if(s.value=ni("bc-name")||"",!R)return C();A("invite"),i.value=R,n(".clubInvite span").textContent=ei(R)}function F(){return ti(i.value.split("#match=").at(-1))}function B(){A("wait"),n(".clubDetails").textContent=h.host+" · "+(h.private?"Privé":"Public")+" · Deux sets gagnants de "+h.goal+" points",n(".shareCode").textContent=ei(h.code),n(".clubHelp").textContent=h.private?"Envoyez le lien ou le code à votre adversaire. Gardez cette page ouverte.":"Votre match apparaît dans la liste publique. Gardez cette page ouverte.",n(".linkBackup").hidden=!0,J()}async function P(R,V){try{await navigator.clipboard.writeText(R),p(V)}catch{const j=n(".linkBackup");j.hidden=!1,j.value=R,j.select(),p("Copiez le texte sélectionné pour le partager.")}}n(".share").onclick=()=>P(location.origin+location.pathname+"#match="+h.code,"Lien copié"),n(".copyCode").onclick=()=>P(h.code,"Code copié");async function H(R){if(w)return;if(!s.value.trim())return s.focus(),p("Entrez votre pseudo pour jouer.");if(R!==void 0&&!/^[A-HJ-NP-Z2-9]{12}$/.test(R))return p("Vérifiez les 12 caractères du code ou collez le lien complet.");T(!0),r.textContent="";const V=Pl(),j=s.value.trim();try{const le=R?{code:R,name:j,token:V}:{name:j,token:V,goal:Number(o.elements.goal.value),private:o.elements.privacy.value==="private"},Re=()=>Ye(R?"join":"create",le),Le=await Re().catch(nt=>{if(nt.status)throw nt;return Re()});u={code:Le.code,token:V},_n("bc-name",j),_n("bc-seat",u),W(Le,!0)}catch(le){p(le.message)}finally{T(!1)}}o.onsubmit=R=>{R.preventDefault(),t.dataset.screen==="invite"?H(F()):n(".clubCreate").offsetWidth?H():i.focus()},n(".clubInvite").onsubmit=n(".clubCode").onsubmit=R=>{R.preventDefault(),H(F())},n(".allRooms").onclick=()=>{C(),x(!0)},n(".refresh").onclick=O,n(".clubClose").onclick=M,t.oncancel=R=>{R.preventDefault(),!w&&!u&&M()},n(".cancelRoom").onclick=async()=>{T(!0);try{await Ye("leave",u),b(),C()}catch(R){R.status===410?(b(),C()):p(R.message)}finally{T(!1)}};function D(R){if(!d)return;const{button:V,other:j}=d;V.disabled=R==="closed"||R==="waiting"||v,V.textContent=R==="closed"?j+" a quitté le match":R==="waiting"?"En attente de "+j+"…":R==="invited"?"Accepter la revanche de "+j:"Revanche",R==="closed"&&(clearTimeout(m),_n("bc-seat",null))}function z(R,V){l.reset(),d={button:R,other:V},D(h.rematch),J()}async function G(){if(!u||!d||v)return;g();const R=y;v=!0,D(h.rematch);try{const V=await Ye("rematch",{...u,since:h.revision});R===y&&(v=!1,W(V))}catch(V){if(R!==y)return;v=!1,D(h.rematch),se(V)}}function W(R,V=!1){if(d){if(R.status==="done")return h.rematch=R.rematch,D(R.rematch),J();d=null,e.exit(),h=null}const j=!(h!=null&&h.game),le=h==null?void 0:h.accepted;if(R.game){if(!f&&!V&&j&&!R.action&&Y(R),j&&l.start(R),l.update(R.chat),f)return h=R,f.reveal(R),J();h=R,c.textContent="",V||j||!R.action?(M(),e.begin(R,!0)):e.apply(R.action,R.game)}else R.status==="open"?(h=R,V&&B()):R.pending?(h=R,f||Y(R)):R.accepted&&!le&&(h.accepted=!0,e.wait());J()}function Y(R){M(),f=e.toss(R,ee,tt,V=>{f=null,e.begin(V,!1)})}async function ee(R){if(!h||v)return;g(),v=!0;const V=y;try{const j=await Ye("choose",{...u,choice:R,since:h.revision});V===y&&W(j)}catch(j){V===y&&se(j)}finally{V===y&&(v=!1)}}function J(){var V,j;if(clearTimeout(m),!h||((V=h.game)==null?void 0:V.phase)==="over"&&(!d||h.rematch==="closed"))return;const R=((j=h.game)==null?void 0:j.turn)===0&&h.game.phase==="rally";m=setTimeout(ye,document.hidden?1e4:R?2200:1050)}function se(R){if(R.status===410||R.status===403){if(d){h.rematch="closed",D("closed");return}const V=!!(h!=null&&h.game);b(),V&&e.exit(),C(),p(R.message);return}p(R.message),J()}async function ye(){if(!u)return;if(w||v||document.hidden&&(h==null?void 0:h.status)==="live")return J();const R=!!(!d&&(h!=null&&h.game)&&!e.canSync()),V=y;try{const j=await Ye("watch",{...u,since:h==null?void 0:h.revision,presenceOnly:R});if(V!==y||v||(j.away?p("Adversaire déconnecté · reprise possible pendant "+j.away+" s"):c.textContent="",!d&&(h!=null&&h.game)&&(l.update(j.chat),R||!e.canSync())))return;W(j,!h)}catch(j){V===y&&se(j)}finally{V===y&&J()}}async function Ze(R){if(!h||v)return;g(),v=!0;const V=y,j=setTimeout(()=>p("Envoi du coup…"),1200);try{const le=await Ye("move",{...u,since:h.revision,action:R});if(V!==y)return;v=!1,c.textContent="",W(le)}catch(le){if(V!==y)return;v=!1,e.retry(),se(le)}finally{clearTimeout(j)}}async function tt(R=!1){if(v||!u)return;const V=u;b(),e.exit(),R===!0&&k();try{await Ye("leave",V)}catch{}}document.addEventListener("visibilitychange",()=>{!document.hidden&&u&&h&&!v&&(g(),ye())});function fn(){const R=document.getElementById("online");if(location.protocol==="file:")return;R.hidden=!1,R.onclick=()=>k();const V=ti(location.hash.split("#match=")[1]||"");if(u=ni("bc-seat"),u!=null&&u.code){A("restore"),n(".clubClose").hidden=!1,n(".clubTop h2").textContent="Reconnexion au match…";const j=()=>{n(".clubTop h2").textContent="Salons de test",n(".clubClose").onclick=M};n(".clubClose").onclick=()=>{j(),b(),M()};const le=y,Re=async()=>{if(!(!u||y!==le))try{const Le=await Ye("watch",u);u&&y===le&&(j(),W(Le,!0))}catch(Le){if(le!==y)return;Le.status===403||Le.status===410?(j(),b(),k(V),p(Le.message)):(p("Reconnexion en cours…"),m=setTimeout(Re,2400))}};Re()}else(V.length===12||location.hash==="#en-ligne")&&k(V)}return{init:fn,send:Ze,leave:tt,open:k,final:z,rematch:G,busy:()=>v}}const at=[{title:"L’amorti",task:"Le service arrive au fond à droite. Choisissez Lob / Amorti et gardez Point gagnant pour plus tard.",hint:"Jouez un amorti au filet",move:"drop",answer:"Le volant a franchi le filet et il est retombé tout près. Suivez toujours le tracé qui part de la zone de réception."},{title:"Le slice gagnant",task:"Choisissez Slice puis « Oui, jouer les deux cartes » pour ajouter Point gagnant.",hint:"Associez Slice et Point gagnant",move:"slice",answer:"Les deux cartes forment un seul coup. L’ordinateur n’avait aucun Challenge OUT pour le contrer."},{title:"Le contre",task:"L’ordinateur a ajouté Point gagnant à son lift. Vous avez déjà la seule carte qui peut la contrer. À vous de la trouver.",hint:"Contrez le lift gagnant",move:"calledOut",answer:"Challenge OUT annule le coup gagnant et vous donne le point. Il faut déjà avoir cette carte en main."}];function Vl(e){let t=go(5,!0);const n=[...t.hands[1],...t.deck];return t.hands[1]=[10,7,8,11,14,18,47],t.deck=n.filter(o=>!t.hands[1].includes(o)),e===2&&(t.deck[t.deck.indexOf(49)]=46,t.hands[0][5]=49,t=Uo(t,Wt(K[16][1])),t=Uo(t,Wt(K[10][0],47))),t}function Bl(e,t){return t.move===at[e].move&&e===1==(t.winPoint!==void 0)}const Dl=`Copyright 2021 The Outfit Project Authors (https://github.com/Outfitio/Outfit-Fonts)

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
`,$l=""+new URL("shuttle-nacre-D_5M2l-1.glb",import.meta.url).href;function jl(e){const t=new Map;e.updateMatrixWorld(!0),e.traverse(o=>{o.isMesh&&(t.has(o.material)||t.set(o.material,[]),t.get(o.material).push(o.geometry.clone().applyMatrix4(o.matrixWorld)))});const n=new ps;for(const[o,s]of t){const i=s.length===1?s[0]:Yr(s);if(!i)return e;n.add(new xt(i,o))}return n}function ql(e,t,n,o,s){let i,r,a,c,l,d;const f=new hs,u=new Xr(-2.2,2.2,2.2,-2.2,.1,100);u.position.z=12;const h=new Qn(16775404,2.7);h.position.set(-3,6,9),f.add(h,new bi(16777215,11323342,2.2));try{i=new vi({antialias:!0,alpha:!0,powerPreference:"low-power"}),i.setSize(196,196,!1),i.setClearColor(0,0),e.append(i.domElement),i.domElement.addEventListener("webglcontextlost",()=>{r=null,t.style.display="",e.hidden=!0,o()}),new Jr().load(s,m=>{r=jl(m.scene),f.add(r),t.style.display="none",o()},void 0,()=>{e.hidden=!0})}catch{e.hidden=!0}return(m,w,v,y,S,g,p)=>{const b=1+y*.28;if(!r){t.setAttribute("transform",`translate(${m} ${w}) rotate(${90+v*180/Math.PI}) scale(${b} ${b/Math.hypot(1,g*.67)})`);return}const M=p??n.getScreenCTM(),A=M.a*m+M.e,T=M.d*w+M.f,E=83*M.a;E!==d&&(d=E,e.style.width=e.style.height=E+"px");const O=E*b/2;e.style.transform=`translate3d(${A-O}px,${T-O}px,0) scale(${b})`,!(v===a&&S===c&&g===l)&&(a=v,c=S,l=g,r.rotation.set(Math.atan(g),S,Math.PI/2-v,"ZXY"),i.render(f,u))}}const Ae=e=>document.getElementById(e);function _l(e,t){const n=Ms(e,t);return[260+n.x*1080,150+n.y*454]}function zt(e,t,n,o=0){e.setAttribute("transform","translate("+t+" "+n+") rotate("+o*180/Math.PI+")")}function zl(e,t,n,o,s,i,r){const[a,c]=e,l=t[0]-a,d=t[1]-c,f=i??"M"+a+" "+c+"l"+l*n+" "+d*n;Ae("under").setAttribute("d",f),Ae("flight").setAttribute("d",f),Ae("flight").setAttribute("stroke",o),Ae("under").setAttribute("stroke","#fff5d5"),Ae("under").setAttribute("stroke-opacity",".94"),Ae("guide").style.display="",Ae("guide").style.opacity=n<1?".7":"1",Ae("direction").style.display=n===1?"":"none",Ae("direction").setAttribute("stroke",o);const u=e[0]<800?.68:.65;r?zt(Ae("direction"),r.x,r.y,r.angle):zt(Ae("direction"),a+l*u,c+d*u,Math.atan2(d,l)),Ae("target").style.display="",zt(Ae("target"),...t),Ae("spot").setAttribute("fill",o)}function Fo(e){Ae("jokerTargets").setAttribute("display","inline");const t=Ae("jokerTargets").children;["midLeft","midRight"].forEach((n,o)=>zt(t[o],..._l(n,e)))}const Gl={short_serv:{time:690,height:.19,rise:24,drag:1.15,spin:.85},long_serv:{time:990,height:.86,rise:92,drag:1.58,spin:1.75},clear:{time:1090,height:1,rise:104,drag:1.65,spin:2},lob:{time:980,height:.91,rise:96,drag:1.45,spin:1.8},lift:{time:945,height:.96,rise:98,drag:1.33,spin:1.6},defense:{time:865,height:.74,rise:78,drag:1.35,spin:1.75},drop:{time:845,height:.32,rise:78,falls:!0,drag:2.5,spin:1.05},netDrop:{time:620,height:.21,rise:30,drag:2.15,spin:.7},spin:{time:620,height:.21,rise:30,drag:2.15,spin:5},block:{time:610,height:.16,rise:20,drag:1.66,spin:.8},drive:{time:525,height:.07,drag:.48,spin:1.6},attack:{time:495,height:.14,drag:.85,spin:1.55},rush:{time:435,height:.09,drag:.75,spin:1.55},smash:{time:435,height:.15,drag:1.14,spin:2.5},winningSmash:{time:385,height:.13,drag:1.25,spin:2.6},slice:{time:800,height:.32,rise:52,falls:!0,drag:1.84,spin:4.75}},oi=44;function si(e,t){const{x:n,y:o}=Ms(e,t);return[260+(e.startsWith("long")?t?1080-oi:oi:n*1080),150+o*454]}function Gt(e,t,n){const o=e.move;if(ut(o))return{kind:o,ms:0,challenged:Gt(n,1-t)};if(o==="serveOut"&&n){const y=Gt(n,1-t),[S,g]=y.start,p=(800-S)/(y.end[0]-S),b=[800+Math.sign(S-800)*48,g+p*(y.end[1]-g)];return{kind:o,ms:0,failedService:{...y,end:b}}}const s=Gl[o];if(!s)return{kind:o,receiver:t,ms:0};const i=o==="smash"||o==="winningSmash",r=e.from??e.smashFrom??n.to,a=e.to??(r.endsWith("Left")?"midRight":"midLeft"),c=si(r,1-t),l=si(a,t),d=o==="slice"?c[1]<377?65:-65:0,f=i?135:0,u=cn(e),h=i?u?2:1:0,m=Math.hypot(l[0]-c[0],l[1]-c[1]),w=Math.max(-1,Math.min(1,(m-570)/310)),v=Math.round(Ua*s.time*(1+.075*w));return{kind:o,...s,player:1-t,time:v,start:c,end:l,curve:d,impact:f,fire:h,golden:u,ms:v+f}}function Kt({start:e,end:t,curve:n},o){const s=t[0]-e[0],i=t[1]-e[1],r=e[0]+s*o,a=e[1]+i*o+4*n*o*(1-o),c=Math.atan2(i+4*n*(1-2*o),s),l=n?`M${e}Q${e[0]+s*o/2} ${e[1]+(i/2+2*n)*o} ${r} ${a}`:`M${e}L${r} ${a}`;return{x:r,y:a,angle:c,path:l}}function zi({drag:e},t){return t>=1?1:Math.log1p(Math.expm1(e)*Math.max(0,t))/e}const Gi=({kind:e,height:t,impact:n})=>n?.5:e==="netDrop"||e==="spin"?.45:t*.29;function Ui(e,t){if(e.falls)return(1-Math.exp(-11*t))*(1-t**2.6);const n=Math.expm1(e.drag*t)/Math.expm1(e.drag);return 4*n*(1-n)*(1+Gi(e)*(1-2*n))}function Vn(e,t){const{rise:n=0}=e,o=Kt(e,t);if(!n)return{x:o.x,y:o.y,angle:o.angle};const s=c=>Kt(e,c).y-n*Ui(e,c),[i,r]=[Math.max(0,t-.002),Math.min(1,t+.002)],a=Math.atan2(s(r)-s(i),Kt(e,r).x-Kt(e,i).x);return{x:o.x,y:s(t),angle:a}}function Vo(e,t){const{time:n,ms:o,drag:s,height:i,spin:r,impact:a,kind:c,falls:l}=e,d=Math.min(1,t*o/n),f=Math.expm1(s),u=zi(e,d),h=f/(s*(1+f*d)),m=Kt(e,u),w=e.end[0]-e.start[0],v=e.end[1]-e.start[1]+4*e.curve*(1-2*u),y=h*Math.hypot(w,v),S=c==="drop"||c==="netDrop"||c==="spin",g=i*Ui(e,u),p=Gi(e),b=l?-i*2.6*u**1.6*h:i*(4*(1-2*d)*(1+p*(1-2*d))-8*p*d*(1-d)),M=a?.5+.27*u:-b*168/y,A=1.35*Math.tanh(M/1.35),T=Math.max(0,(d-.84)/.16),E=a?.54:.19+.27*i+(S?.28:0),O=A+(E-A)*T*T*(3-2*T),x=(.66*u+.34*d)*Math.PI*2*r*(e.curve<0?-1:1),C=c==="spin"?.62*Math.sin(d*Math.PI*5)*(1-d):0,k=a?Math.max(0,(t*o-n)/a):0,F=Math.sin(k*Math.PI*4)*(1-k)**2*(c==="winningSmash"?4.8:3.4);return{...m,t:d,u,seen:Vn(e,u),altitude:g,pitch:O,roll:x,tumble:C,shake:F}}const Ul=330,Wi=(e,t,n)=>Array.from({length:e+1},(o,s)=>t+(n-t)*s/e);function Jo(e,t,n){const o=t.map(i=>Vn(e,i)),s=i=>o.map(({x:r,y:a,angle:c},l)=>{const d=i*n(l/(o.length-1));return(r-Math.sin(c)*d).toFixed(1)+" "+(a+Math.cos(c)*d).toFixed(1)});return"M"+[...s(1),...s(-1).reverse()].join("L")+"Z"}function Wl(e,t){if(e.golden||!t||t.u<=0||t.u>=1)return null;const n=Ul/e.time*Math.min(1,(1-t.t)*6),o=zi(e,t.t-n),s=Math.hypot(e.end[0]-e.start[0],e.end[1]-e.start[1]),i=(e.kind==="spin"?8:18)*Math.min(1,(t.u-o)*s/70);return{from:o,to:t.u,width:i}}const Qi={gold:["#ffcf46","#ffe48c"],fire:["#f3411b","#ffb52e","#ffd75c","#fff7dd"]};function Ko(e,t,n=[]){t.forEach((o,s)=>{e.children[s].style.stopColor=o,n[s]!==void 0&&(e.children[s].style.stopOpacity=n[s])})}function Zi(e,t,n){for(const[o,s]of Object.entries({x1:t.x,y1:t.y,x2:n.x,y2:n.y}))e.setAttribute(o,s)}const es=(e,t)=>`<linearGradient id="${e}" gradientUnits="userSpaceOnUse">${t.map(n=>`<stop offset="${n}"/>`).join("")}</linearGradient>`;function Ql(e){e.insertAdjacentHTML("beforeend",`${es("traceInk",[0,.28,.8])}<path id="trace" fill="url(#traceInk)" stroke="#0d2b2b" stroke-opacity=".45" stroke-width="2.5" paint-order="stroke"/>`);const[t,n]=[...e.children].slice(-2);return(o,s)=>{if(n.style.display=o&&s>0?"":"none",!o||s<=0)return;const i=`var(--player${o.player})`;Ko(t,[i,i,o.golden?Qi.gold[0]:"#fff7dd"]),Zi(t,{x:o.start[0],y:o.start[1]},{x:o.end[0],y:o.end[1]}),n.setAttribute("d",Jo(o,Wi(36,0,s),r=>1.6+3.2*r)),n.style.opacity=s<1?".75":"1"}}function Zl(e){e.insertAdjacentHTML("beforebegin",`<g id="comet" display="none" pointer-events="none">
      ${es("cometGlow",[0,.6,1])}${es("cometCore",[0,.55,1])}
      <path fill="url(#cometGlow)"/><path fill="url(#cometCore)"/>
    </g>`);const t=e.previousElementSibling,[n,o,s,i]=t.children;let r=!1;return(a,c)=>{const l=Wl(a,c);if(r!==!!l&&(r=!!l,t.setAttribute("display",r?"inline":"none")),!l)return;const d=`var(--player${a.player})`,f=`var(--player${a.player}-soft)`,[u,h,m,w]=Qi.fire;Ko(n,a.fire?[u,u,h]:[d,d,f],[0,.55,.9]),Ko(o,a.fire?[h,m,w]:[d,f,"#fffaf0"],[0,.75,1]);const{from:v,to:y,width:S}=l;for(const p of[n,o])Zi(p,Vn(a,v),c.seen);const g=Wi(22,v,y);s.setAttribute("d",Jo(a,g,p=>S*p**.7)),i.setAttribute("d",Jo(a,g,p=>S*.52*p**.7))}}function Yl(e,t){if(!t||!e.fire||t.u<=0||t.u>=1)return null;const n=Math.hypot(t.x-e.start[0],t.y-e.start[1]),o=e.fire===2,s=t.roll*1.55,i=Math.min(1,t.u*7,(1-t.u)*7),r=Math.min(n-18,(o?193:91)*(1+.07*Math.cos(s))*i);return r<=0?null:{length:r,width:(o?1.5:.92)*Math.sqrt(i)*(1+Math.sin(s)*.065),curl:Math.cos(s*.74)*5,flick:Math.sin(s)*8}}function Xl(e){e.insertAdjacentHTML("beforebegin",`
    <g id="smashFire" display="none" pointer-events="none" aria-hidden="true">
      <path/><path/><path/>
      <path fill="#ffffcd"/>
    </g>`);const t=e.previousElementSibling,[n,o,s,i]=t.children;let r;return(a,c)=>{const l=Yl(a,c);if(!l){t.setAttribute("display","none");return}const{length:d,width:f,curl:u,flick:h}=l;r!==a.golden&&(r=a.golden,n.setAttribute("fill",r?"#ff8311":"#f3411b"),o.setAttribute("fill",r?"#ffc020":"#ff9515"),s.setAttribute("fill",r?"#ffeb73":"#ffdf4b")),t.removeAttribute("display"),t.setAttribute("transform",`translate(${c.seen.x} ${c.seen.y}) rotate(${c.seen.angle*180/Math.PI}) translate(-18 0) scale(${d/100} ${f})`),n.setAttribute("d",`M4 0 Q1 -16 -18 -17 Q-33 -18 -51 ${-23+u} Q-47 -15 -33 -11
      C-53 -13 -64 ${h-4} -92 ${h-6} Q-82 ${h+1} -62 ${u+4} Q-49 5 -46 10
      Q-55 13 -67 ${14-u} Q-57 ${20-u} -34 17 Q0 21 4 0Z
      M-78 ${13-u} l-13 -2 q7 5 13 2 M-62 ${-18+u} l-16 -5 q8 8 16 5`),o.setAttribute("d",`M3 0 Q-1 -14 -18 -14 L-36 ${-16+u/2} L-26 -8
      C-52 -11 -62 ${h} -100 ${h-5} Q-82 ${h+3} -59 ${u+4} Q-42 6 -33 10
      L-53 ${15-u/2} Q-4 20 3 0Z`),s.setAttribute("d",`M2 0 Q-5 -12 -32 -8 L-23 -4 Q-34 -6 -66 ${h/2} Q-35 2 -25 6
      L-36 11 Q-3 15 2 0Z`),i.setAttribute("d",`M1 0 Q-4 -9 -24 -5 L-18 -2 L-46 ${u/2} Q-32 1 -21 5 Q-3 10 1 0Z`)}}function Jl(e,t){if(!e.golden||!t||t.u<=0||t.u>=1)return null;const{u:n}=t,o=Math.hypot(e.end[0]-e.start[0],e.end[1]-e.start[1]),s=Math.min(1,(1-n)*7),i=e.fire?385:265,r=Math.min(n,i/o*Math.sqrt(s)),a=(e.fire?13:17)*Math.min(1,r*o/100)*s;return Array.from({length:21},(c,l)=>{const d=l/20,{x:f,y:u,angle:h}=Vn(e,n-r*(1-d));return{k:d,x:f,y:u,nx:-Math.sin(h)*a,ny:Math.cos(h)*a}})}function Kl(e){e.insertAdjacentHTML("beforebegin",`<g id="goldTrail" display="none" pointer-events="none">
      <path fill="#f69712"/><path fill="#ffd33c"/><path fill="#fff5b0"/><path fill="#ffdc56"/>
    </g>`);const t=e.previousElementSibling,[n,o,s,i]=t.children;let r=!1;return(a,c)=>{const l=Jl(a,c);if(r!==!!l&&(r=!!l,t.setAttribute("display",r?"inline":"none")),!l)return;const{roll:d}=c,f=(m,w)=>l.map(({k:v,x:y,y:S,nx:g,ny:p})=>{const b=2*v*(1-v)*m+v*v*w;return y+g*b+" "+(S+p*b)}),u=(m,w,v,y)=>"M"+[...f(v,m),...f(y,w).reverse()].join("L")+"Z",h=.13*Math.sin(d*.6);n.setAttribute("d",u(-1,1,-.31,.31)),o.setAttribute("d",u(-.88,.63,-.26,.18)),s.setAttribute("d",u(-.52,.08,-.11+h,.07+h)),i.setAttribute("d",a.fire?"":u(-.86,-.86,-1.65+h,-1.33+h)+u(.9,.9,1.02+h,1.25+h))}}function ec(e,t){if(e.kind!=="spin"||!t||t.u<=0||t.u>=1)return null;const n=Math.hypot(e.end[0]-e.start[0],e.end[1]-e.start[1]),o=Math.min(1,(1-t.u)*5),s=Math.min(t.u,165/n*o),i=17*Math.min(1,s*n/70);return[1,-1].map(r=>Array.from({length:25},(a,c)=>{const l=c/24,{x:d,y:f,angle:u}=Vn(e,t.u-s*(1-l)),h=t.roll*.45+l*s*n/62*Math.PI*2,m=r*i*Math.sqrt(l)*Math.sin(h);return[d-Math.sin(u)*m,f+Math.cos(u)*m]}))}function tc(e){e.insertAdjacentHTML("beforebegin",`<g id="spinSwirl" display="none" fill="none" stroke-linecap="round" stroke-linejoin="round" pointer-events="none">
      <path stroke-width="3.4" opacity=".6"/><path stroke-width="4.2" opacity=".95"/>
    </g>`);const t=e.previousElementSibling,[n,o]=t.children;let s=!1;return(i,r)=>{const a=ec(i,r);s!==!!a&&(s=!!a,t.setAttribute("display",s?"inline":"none")),a&&(n.setAttribute("stroke",i.golden?"#f69712":"#cdbdff"),o.setAttribute("stroke",i.golden?"#ffd33c":"#fff7dd"),a.forEach((c,l)=>[o,n][l].setAttribute("d","M"+c.map(d=>d.join(" ")).join("L"))))}}const re=e=>document.getElementById(e);function nc(){const e=re("model"),t=re("shuttle"),n=re("shadow"),o=re("surface"),s=re("courtBounds").parentElement,i=s.nextElementSibling,r=document.createElementNS(o.namespaceURI,"g");o.insertBefore(r,s),r.append(s,i,re("net"));const a=Ql(re("guide"));re("guide").insertAdjacentHTML("beforeend",`<g id="origin">
      <circle r="17" cx="2" cy="4" fill="#02131f" fill-opacity=".4"/>
      <circle r="15" stroke="#fff7dd" stroke-width="4"/>
    </g>`);const c=Zl(n),l=Kl(n),d=tc(n),f=Xl(n),u=document.createElementNS(o.namespaceURI,"svg"),h=document.createElementNS(o.namespaceURI,"g");u.id="flightLayer",u.setAttribute("aria-hidden","true"),u.append(h),e.before(u),h.append(re("guide"),re("jokerTargets"),n),h.append(re("comet"),re("goldTrail"),re("spinSwirl"),re("smashFire"),t),t.firstElementChild.setAttribute("href","#nacre"),t.classList.remove("whiteBird"),u.insertAdjacentHTML("afterbegin",`<defs>
    <radialGradient id="contactShadow">
      <stop stop-color="#02131f"/>
      <stop offset=".54" stop-color="#02131f" stop-opacity=".85"/>
      <stop offset="1" stop-color="#02131f" stop-opacity="0"/>
    </radialGradient>
  </defs>`),n.setAttribute("fill","url(#contactShadow)");let m,w,v,y;const S=()=>{m&&g(...m,w)},g=ql(e,t,o,S,$l);function p(T,E,O){for(const x of["under","flight","direction","target"])re(x).style.display=O?"":"none";if(O){const x=O.from.endsWith("Left")?"#1949ce":"#c73335",C=T.curve?Kt(T,.67):null;zl(T.start,T.end,E.u,x,!0,E.path,C),a(null)}else a(T,E.u);re("guide").style.display="",zt(re("origin"),...T.start),re("origin").style.fill="var(--player"+T.player+")"}function b(T,E){v=null;const O=ut(T.kind),x=O?T.challenged:T.failedService??T,C=!!x.start;if(e.style.visibility=t.style.visibility=n.style.visibility=C?"visible":"hidden",re("jokerTargets").setAttribute("display","none"),r.removeAttribute("transform"),!C){c(x),l(x),d(x),f(x),m=null,re("guide").style.display="none",x.kind==="joker"&&Fo(x.receiver);return}const k=Vo(x,O?1:E),{x:F,y:B,altitude:P,seen:H,shake:D}=k,z=Math.sign(x.end[0]-x.start[0]);D&&zt(r,z*D,D*.55),zt(n,F+5+P*9,B+10+P*8,k.angle),n.setAttribute("rx",34-4*P),n.setAttribute("ry",14+4*P),n.setAttribute("opacity",.55-.28*P),m=[H.x,H.y,H.angle+k.tumble,.22+P*1.32,k.roll,k.pitch],S(),p(x,k,!1),c(x,k),l(x,k),d(x,k),f(x,k)}function M(T,E,O=1,x){if(!(O===1&&v===T&&y===E))b(Gt(T,E),O),O===1&&(v=T,y=E);else if(re("jokerTargets").setAttribute("display","none"),!(x!=null&&x.from)&&(x==null?void 0:x.move)!=="joker"){const k=Gt(T,E);k.start?p(k,Vo(k,1),!1):(re("guide").style.display="none",k.kind==="joker"&&Fo(E))}if(x!=null&&x.from){const k=Gt(x,1-E);p(k,Vo(k,1),x)}else(x==null?void 0:x.move)==="joker"&&(re("guide").style.display="none",Fo(1-E))}function A(){u.setAttribute("viewBox",o.ownerSVGElement.getAttribute("viewBox")),h.setAttribute("transform",o.getAttribute("transform")),w=o.getScreenCTM(),S()}return{show:M,paint:b,resize:A}}function Bo(e,t,n=0){const o=t.multiply(e.getScreenCTM()).translate(0,n);return{x:o.e,y:o.f,scale:Math.hypot(o.a,o.b),angle:Math.atan2(o.b,o.a)*180/Math.PI}}function oc({hand:e,court:t,ready:n,preview:o,drop:s,cardSprite:i,reduced:r}){const a=e.ownerSVGElement,c=document.getElementById("cardMotion");let l=null,d=null,f=0,u=!1;function h(g){if(g.pointerId!==(l==null?void 0:l.pointer))return;const{clientX:p,clientY:b}=g;if(!l.paint){if(Math.hypot(p-l.x,b-l.y)<8)return;u=!0,l.paint=i(l.id),l.node.classList.add("carried"),a.classList.add("dragging")}const M=new DOMPoint(p,b).matrixTransform(l.inverse),{left:A,right:T,top:E,bottom:O}=l.bounds,x=p>=A&&p<=T&&b>=E&&b<=O,{start:C,origin:k,touch:F}=l,B=ba(C,M.x-k.x,M.y-k.y,F,r());l.frame=B,l.paint(B.pose,B.lift),l.over!==x&&(l.over=x,a.classList.toggle("overCourt",x),o(l.id,x))}function m(){if(!l)return;const{node:g,pointer:p,paint:b}=l;b&&(d=l),l=null,g.hasPointerCapture(p)&&g.releasePointerCapture(p),b&&(a.classList.remove("dragging","overCourt"),o(null))}function w(){m(),d&&(cancelAnimationFrame(f),f=0,c.replaceChildren(),d.node.classList.remove("carried"),d=null)}function v(g){const p=d&&!f?{id:d.id,...d.frame,dragged:!0}:null;if(w(),p||!g||r())return p;const b=e.querySelector(`[data-id="${g}"] .lift`);return b&&{id:g,pose:Bo(b,a.getScreenCTM().inverse()),dragged:!1}}function y(){if(!d||f)return;if(r())return w();const{paint:g,frame:p,home:b}=d,M=performance.now(),A=Math.hypot(p.pose.x-b.x,p.pose.y-b.y),T=155+Math.min(120,A*.18);function E(O){const x=(O-M)/T;if(x>=1)return w();const C=va(p.pose,b,p.lift,x);g(C.pose,C.lift),f=requestAnimationFrame(E)}f=requestAnimationFrame(E)}window.addEventListener("pointerdown",()=>{f&&w(),u=!1},!0),window.addEventListener("click",g=>{u&&g.detail&&(g.preventDefault(),g.stopPropagation(),u=!1)},!0),e.addEventListener("pointerdown",g=>{const p=g.target.closest(".handCard.playable");if(!p||!g.isPrimary||g.button!==0||l||d||!n())return;const b=a.getScreenCTM().inverse(),{clientX:M,clientY:A,pointerId:T}=g;l={node:p,pointer:T,x:M,y:A,inverse:b,id:Number(p.dataset.id),width:innerWidth,height:innerHeight,bounds:t.getBoundingClientRect(),origin:new DOMPoint(M,A).matrixTransform(b),start:Bo(p.querySelector(".lift"),b),home:Bo(p,b,-21),touch:g.pointerType==="touch"},p.setPointerCapture(T)}),e.addEventListener("pointermove",h),e.addEventListener("pointerup",g=>{if((l==null?void 0:l.pointer)===g.pointerId){if(innerWidth!==l.width||innerHeight!==l.height)return w();h(g),m(),d&&(d.over&&n()?s(d.id):y())}});const S=g=>{g.pointerId===(l==null?void 0:l.pointer)&&w()};return e.addEventListener("pointercancel",S),e.addEventListener("lostpointercapture",S),window.addEventListener("keydown",()=>{f&&w()}),window.addEventListener("blur",w),document.addEventListener("visibilitychange",w),{cancel:w,take:v,restore:y,active:()=>!!(l!=null&&l.paint)}}function sc(e,t){var i;const n=K[t][0].move==="winPoint",o=n?vs(e):Nn(e,t),s=!n&&((i=o[0])!=null&&i.from)?mo(e):void 0;return{faces:o,isBonus:n,bonus:s}}function Yi(e,t,n){if(!n||mo(e)!==void 0)return;const o=Nn(e,t);if(o.length===1&&o[0].from)return o[0]}function ic(e,t){return t.type==="draw"&&e.draws===2}function mn(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const ts=2160;function rc(e,t,n,o,s){const i=o*ts,r=mn(s?o/.34:i/420),a=mn(s?(o-.61)/.39:(i-1820)/(ts-1820)),c=Math.max(0,Math.min(1,(i-600)/900)),l=(f,u,h)=>f*(1-r)+u*(r-a)+h*a,d=Math.sin(Math.PI*o);return{pose:{x:l(e.x,n.x,t.x),y:l(e.y,n.y,t.y)-16*d,angle:l(e.angle,-3+3*mn((o-.32)/.36),t.angle),scale:l(e.scale,.62,t.scale)*(1+.06*d)},lift:r-a,flip:s?0:c+.04*Math.sin(2*Math.PI*c)}}const Fe=e=>document.getElementById(e),zn=(e,t,n)=>e+(t-e)*n,eo=e=>Math.min(1,Math.max(0,e));function ht(e){return e=eo(e),e*e*(3-2*e)}function Gn(e,t,n){return{x:zn(e.x,t.x,n),y:zn(e.y,t.y,n),angle:zn(e.angle,t.angle,n),scale:zn(e.scale,t.scale,n)}}function gt(e,{x:t,y:n,angle:o,scale:s}){e.setAttribute("transform",`translate(${t} ${n}) rotate(${o}) scale(${s})`)}function ac(e,t="cardBack"){const n=document.createElementNS("http://www.w3.org/2000/svg","g");n.innerHTML=`<rect x="-180" y="-257" width="360" height="520" rx="15" fill="#0b2228"/>
    <g><use href="#${t}" transform="scale(1.73 1.715)"/>${e?'<use x="-180" y="-257" href="#face-'+e+'"/>':""}</g>`,Fe("cardMotion").append(n);const[o,s]=n.children,[i,r]=s.children;return(a,c,l=1)=>{gt(n,a);const d=Math.max(.018,Math.abs(Math.cos(l*Math.PI))),f=Math.sin(l*Math.PI)*5;s.setAttribute("transform",`skewY(${f}) scale(${d} 1)`),i.style.display=l<.5?"":"none",r&&(r.style.display=l<.5?"none":""),o.setAttribute("transform",`translate(${c*13} ${14+c*31}) scale(${d} 1)`),o.setAttribute("opacity",.38-c*.18)}}const ns=.18;function lc(e){const t=(e==null?void 0:e.sprite)??ac,n=(e==null?void 0:e.slide)??gt,o=Fe("hand"),s=Fe("rivalHand");let i,r,a;function c(p){i=p,e==null||e.resize(i);const{left:b,right:M,narrow:A}=i;gt(Fe("previous"),b),gt(Fe("deck"),M),Fe("stackTop").setAttribute("transform",A?"translate(-120 0) rotate(5) scale(.34)":"translate(0 -14) rotate(6) scale(.66)"),r&&m(r),f(),w(a)}function l(p,b){const{narrow:M,baseHeight:A,boardWidth:T,trayTop:E}=i;if(M||b>10){const F=A-E-(i.tall?104:M?75:60),B=M?1165:T-94;let P=0,H=b;for(let G=1;G<=b;G++){const W=Math.ceil(b/G),Y=Math.min(B/(W*392),F/(G*590));if(Y>P&&(P=Y,H=W),F/(G*590)<=P)break}const D=Math.floor(p/H),z=Math.min(H,b-D*H);return{x:800+(p%H-(z-1)/2)*P*392,y:E+F/2+(D-(Math.ceil(b/H)-1)/2)*P*590,angle:0,scale:P}}const O=A-E,x=Math.min((O-92)/520,(T-94)/(b*392),.595),C=x*397,k=p-(b-1)/2;return{x:800+k*C,y:E+(O-45)/2+k*k*.93,angle:k*(b>8?.57:1.04),scale:x}}function d(p,b){const{header:M,headerTop:A=140,boardWidth:T,tall:E,narrow:O}=i,x=E?T-108:O?T-718:T-902,C=Math.min(E?(M-A-16)/545:.19,x/(b*345)),k=p-(b-1)/2,F=Math.min(C*405,(x-380*C)/Math.max(1,b-1)),B=k*Math.min(1,9/Math.max(1,b-1));return{x:800+k*F,y:(E?(M+A)/2:64)-B*B*.39,angle:-B*1.35,scale:C}}function f(p=s.children.length,b=s.children.length,M=1){const A=p===b?gt:n;Array.from(s.children).forEach((T,E)=>{const O=d(E+Math.max(0,p-b),p);A(T,Gn(O,d(E,b),M))})}function u(p){s.children.length!==p&&(s.innerHTML='<g><use href="#backClub" transform="scale(1.73 1.715)"/></g>'.repeat(p),s.setAttribute("aria-label",`Main de l’ordinateur · ${p} cartes face cachée`),f())}function h(p,b){const{narrow:M,strip:A}=i,T=M?Math.min(.435,(A-20)/565):p?.399:.42;return{x:p?(b?44:-21)*T:0,y:(M?0:-14)-(b?T*18:0),angle:b?8:-3.5,scale:T}}function m(p){r=p;const b=Fe("bonusCard"),M=Fe("playedCard");b.style.display=p.winPoint?"":"none",p.winPoint&&(b.firstElementChild.setAttribute("href","#face-"+p.winPoint),gt(b,h(!0,!0))),M.firstElementChild.setAttribute("href","#face-"+p.id),gt(M,h(!!p.winPoint,!1)),Fe("prevName").setAttribute("font-size",Math.min(i.narrow?48:32,(i.narrow?830:345)/Fe("prevName").textContent.length))}function w(p=o.children.length){a=p,Array.from(o.children).forEach((b,M)=>gt(b,l(M,p)))}function v(p,b,M,A,T){for(const E of o.children){const O=Number(E.dataset.id),x=p.indexOf(O),C=b.indexOf(O);if(A===T&&x===C)continue;const k=l(x,A),F=l(C,T);n(E,e?e.handPose(k,F,M,C,b.length):Gn(k,F,ht(M)))}}function y(){e==null||e.clear(),Fe("cardMotion").replaceChildren(),Fe("previousContents").style.removeProperty("opacity")}function S(p,b,M,A,T){const E=p.winPoint?[p.winPoint,p.id]:[p.id],O=E.map(x=>t(x,"backClub"));return x=>{Fe("previousContents").style.opacity=1-ht((x-.57)/.3);const C=ht((x-.18)/.7),k=s.children.length;A?f(k+O.length,k,C):v(b,M,(x-.18)/.7,b.length,a),O.forEach((F,B)=>{const{left:P}=i,H=h(E.length===2,E.length===2&&B===0),D={...H,x:P.x+H.x*P.scale,y:P.y+H.y*P.scale,scale:H.scale*P.scale},z=(T==null?void 0:T.id)===E[B],G=z?T.pose:A?d(B,k+O.length):l(b.indexOf(E[B]),b.length);!A&&!z&&(G.y-=21*G.scale);const W=E.length===2?ns:0,Y=eo((x-W*B)/(1-W));if(e){const ye=e.placement(G,D,Y,A,z&&T.dragged,T==null?void 0:T.lift);F(ye.pose,ye.lift,ye.flip);return}const ee=ht(Y/.89),J=Math.sin(ee*Math.PI),se=Gn(G,D,ee);se.x-=(A?78:35)*J,se.y-=(A?10:48)*J,se.angle+=J*(A?-6:-9),se.scale*=1+.17*J-.022*Math.sin(Math.PI*eo((Y-.86)/.14)),F(se,J,A?ht((Y-.08)/.54):1)})}}function g(p,b,M,A){const T=b.filter(O=>!p.includes(O)),E=M?Array.from({length:M},()=>t(void 0,"backClub")):T.map(O=>t(O));return O=>{const x=ht(O/.77),C=s.children.length+M;M?f(s.children.length,C,x):v(p,b,O/.77,a,b.length),E.forEach((k,F)=>{const{right:B,narrow:P}=i,H=P?{x:B.x-120*B.scale,y:B.y,angle:5,scale:.34*B.scale/1.73}:{x:B.x,y:B.y-14*B.scale,angle:6,scale:.66*B.scale/1.73},D=M?d(s.children.length+F,C):l(b.indexOf(T[F]),b.length),z=E.length>1?.23:0,G=eo((O-F*z)/(1-z*(E.length-1)));if(A){const J=A(H,D,G);k(J.pose,J.lift,M?0:J.flip);return}const W=ht(G),Y=Math.sin(W*Math.PI),ee=Gn(H,D,W);ee.x+=Y*(M?38:-66),ee.y-=Y*24,ee.scale*=1+.16*Y,ee.angle+=Y*(M?5:-9),k(ee,Y,M?0:ht((G-.15)/.58))})}}return{configure:c,show:m,showRival:u,arrange:w,place:S,deal:g,clear:y}}const cc=""+new URL("attack-C7Mxm5pC.wav",import.meta.url).href,dc=""+new URL("clear-CwqDZkqV.wav",import.meta.url).href,uc=""+new URL("draw-CvH1HXtO.wav",import.meta.url).href,fc=""+new URL("flat-BV18q6uY.wav",import.meta.url).href,hc=""+new URL("long-DquXi2VH.wav",import.meta.url).href,pc=""+new URL("net-CJX-tmeU.wav",import.meta.url).href,mc=""+new URL("overhead-DCTd96jn.wav",import.meta.url).href,gc=""+new URL("place-C7oXp1j4.wav",import.meta.url).href,yc=""+new URL("service-fault-BNGZosH2.mp3",import.meta.url).href,bc=""+new URL("service-B8uMALgr.wav",import.meta.url).href,vc=""+new URL("slice-a-69DaCR1K.wav",import.meta.url).href,wc=""+new URL("slice-b-BBPG65Td.wav",import.meta.url).href,Mc=""+new URL("slide-nm37FZ3Y.wav",import.meta.url).href,Tc=""+new URL("smash-DRW9Lvzn.wav",import.meta.url).href,Lc=""+new URL("touch-A21cUdSv.wav",import.meta.url).href;function Ac(e,t,n){const o=n?4.7:2.1;for(let s=0;s<e.length;s++){const i=e[s]*o,r=Math.abs(i)-.43;t[s]=r<=0?i:Math.sign(i)*(.43-.4*Math.expm1(-r/.4))}}function Sc(e,t){let n=7521,o=0,s=0,i=0;for(let r=0;r<e.length;r++){const a=r/e.length,c=r/t;n=Math.imul(n,1664525)+1013904223>>>0;const l=n/2147483648-1,d=Math.exp(-(((a-.39)/.19)**2));s+=(1-Math.exp(-2*Math.PI*(940+3200*d)/t))*(l-s),o+=(1-Math.exp(-2*Math.PI*355/t))*(s-o),i+=(1-Math.exp(-2*Math.PI*102/t))*(o-i);const f=Math.sin(2*Math.PI*(148*c-96*c*c))*Math.exp(-12*c),u=(s-o)*.48+(o-i)*2.4+i*1.7;e[r]=Math.tanh(u+f)*Math.sin(Math.PI*a)**2*(1.2-a)}}function xc(e,t,n=!1){return t?0:Math.min(100,Math.max(0,e))*.00185*(n?.68:1)}function Ec(e,t){const n={play:1,set:1.4,over:1.65,moneytime:1.85}[t]??0;return Math.min(100,Math.max(0,e))*.0015*n}function Rc(e){return Xi(e,96,.022,.008)}function kc(e){return Xi(e,22,.25,.08)}function Xi(e,t,n,o){const s=t*e.sampleRate,i=Math.min(Math.round(n*e.sampleRate),e.length-s);if(i<=0)return{start:0,end:e.duration};const r=Math.min(i,Math.round(o*e.sampleRate));for(let a=0;a<e.numberOfChannels;a++){const c=e.getChannelData(a);for(let l=i-r;l<i;l++){const d=(i-l-1)/r;c[s+l]=c[s+l]*d+c[l]*(1-d)}}return{start:i/e.sampleRate,end:(s+i)/e.sampleRate}}function Oc(e,t,n){let o=3405;const s=2*Math.PI;for(let i=0;i<e.length;i++){const r=i/t,a=s*r;o=Math.imul(o,1664525)+1013904223>>>0;const c=(o/2147483648-1)*.6*Math.exp(-530*r),l=.14*Math.sin(a*2482)+.12*Math.sin(a*2517+.2),d=.16*Math.sin(a*4163)+.09*Math.sin(a*6588),f=.41*Math.sin(a*287)+.29*Math.sin(a*758),u=Math.exp(-(n?15:83)*r),h=c+f*(n?.25:1)*Math.exp(-140*r);e[i]=.75*(1-Math.exp(-4e3*r))*(h+u*(l+d*Math.exp(-34*r)))}}const Ic=.37;function Cc(e,t){function n(o,s,i,r){const a=Math.round(o*t),c=Math.round((o+s)*t)-a;for(let l=0;l<c;l++){const d=l/t,f=d/s,u=(1-Math.exp(-d*180))**2*(1-f)**3,h=2*Math.PI*i*(d+.011*(1-Math.exp(-d*41))),m=Math.sin(h)+.38*Math.sin(1.43*h+.8),w=.45*Math.sin(2.18*h-.55)+.23*Math.sin(3.21*h);e[a+l]+=r*u*(m+(1-f)*w)}}n(0,.19,53,.84),n(.205,.165,68,.61)}const Nc=""+new URL("club-hall-DZXuNbqW.mp3",import.meta.url).href;let Ft,Sn,Do,ot,xn=0;function Hc(e,t){Ft=e,Sn=Ft.createGain(),Sn.gain.value=0,Sn.connect(t),Rs()}function Pc(e,t){const n=Ec(e,t);n!==xn&&(xn=n,Rs())}function Rs(){if(Ft){if(ot){const e=xn?.24:document.hidden?.01:.075;Sn.gain.setTargetAtTime(xn,Ft.currentTime,e);return}!xn||Do||(Do=fetch(Nc,{priority:"low"}).then(e=>e.arrayBuffer()).then(e=>Ft.decodeAudioData(e)).then(e=>{const{start:t,end:n}=kc(e);ot=Ft.createBufferSource(),ot.buffer=e,ot.loop=!0,ot.loopStart=t,ot.loopEnd=n,ot.connect(Sn),ot.start(Ft.currentTime,t),Rs()}).catch(()=>{Do=null,ot=null}))}}const Fc=""+new URL("courtside-cards-BAVjKO4C.mp3",import.meta.url).href;let Be,to,jt,Vt,$o,no,pt,os=0,Ji=!1,lo=!1;function sn(){if(!Be)return;const e=document.hidden?0:xc(os,Ji,lo);if(to.gain.setTargetAtTime(e,Be.currentTime,os&&!document.hidden?.09:.012),!e||pt)return;if(!no)return Ki();pt=Be.createBufferSource();const{start:t,end:n}=Rc(no);pt.buffer=no,pt.loopStart=t,pt.loopEnd=n,pt.loop=!0,pt.connect(jt),pt.start(Be.currentTime)}function Ki(){!Be||$o||($o=fetch(Fc,{priority:"low"}).then(e=>e.arrayBuffer()).then(e=>Be.decodeAudioData(e)).then(e=>{no=e,sn()}).catch(()=>{$o=null}))}function Vc(e,t){Be=e,jt=Be.createGain(),to=Be.createGain(),to.gain.value=0,Vt=Be.createBiquadFilter(),Vt.type="lowpass",Vt.Q.value=-3,Vt.frequency.value=lo?820:2e4,jt.connect(Vt).connect(to).connect(t),document.addEventListener("visibilitychange",sn),sn()}function er(e){os=e,sn()}function tr(e){Ji=e,sn()}function Bc(e){lo!==e&&(lo=e,Vt&&Vt.frequency.setTargetAtTime(e?820:2e4,Be.currentTime,e?.13:.22),sn())}function Dc(e){if(!jt)return;const t=Be.currentTime;jt.gain.cancelScheduledValues(t),jt.gain.setTargetAtTime(e?.32:.63,t,.006),jt.gain.setTargetAtTime(1,t+(e?.21:.12),.15)}let en;function $c(){if(window.AudioContext)return en??(en=new AudioContext),en.state==="suspended"&&en.resume(),en}let Un;function jc(e,t){if(!Un){Un=e.createBuffer(1,Math.round(e.sampleRate*.16),e.sampleRate);const i=Un.getChannelData(0);let r=1933;for(let a=0;a<i.length;++a)r=Math.imul(1664525,r)+1013904223,i[a]=((r>>>0)/2147483648-1)*Math.sin(Math.PI*a/i.length)**2}const n=e.createBufferSource(),o=e.createBiquadFilter(),s=e.createGain();if(n.buffer=Un,o.type="bandpass",o.frequency.setValueAtTime(2400,e.currentTime),o.frequency.exponentialRampToValueAtTime(750,e.currentTime+.16),s.gain.value=.095,n.connect(o).connect(s),t&&e.createStereoPanner){n.playbackRate.value=t.rate;const i=e.createStereoPanner();i.pan.value=t.pan,s.connect(i).connect(e.destination)}else s.connect(e.destination);n.start(e.currentTime)}function ii(e,t){if(!en)return;const n=en;if(e==="paper")return jc(n,t);({hit:[740],click:[480],win:[554,740,988],lose:[370,294]})[e].forEach((s,i)=>{const r=n.currentTime+i*.108,a=n.createOscillator(),c=n.createGain();a.type=e==="hit"?"triangle":"sine",a.frequency.setValueAtTime(s,r),e==="hit"&&a.frequency.exponentialRampToValueAtTime(160,r+.078),c.gain.setValueAtTime(1e-4,r),c.gain.exponentialRampToValueAtTime(.12,r+.003),c.gain.exponentialRampToValueAtTime(1e-4,r+(e==="click"?.058:.22)),a.connect(c),c.connect(n.destination),a.start(r),a.stop(r+.24)})}const qc=Object.assign({"./media/sounds/attack.wav":cc,"./media/sounds/clear.wav":dc,"./media/sounds/draw.wav":uc,"./media/sounds/flat.wav":fc,"./media/sounds/long.wav":hc,"./media/sounds/net.wav":pc,"./media/sounds/overhead.wav":mc,"./media/sounds/place.wav":gc,"./media/sounds/service-fault.mp3":yc,"./media/sounds/service.wav":bc,"./media/sounds/slice-a.wav":vc,"./media/sounds/slice-b.wav":wc,"./media/sounds/slide.wav":Mc,"./media/sounds/smash.wav":Tc,"./media/sounds/touch.wav":Lc}),Je=new Map;let Q,Tt;function vo(){const e=$c();if(!e||Q)return;Q=e,Tt=Q.createGain(),Tt.connect(Q.destination);const t=Q.createBuffer(1,Math.round(Q.sampleRate*Ic),Q.sampleRate);Cc(t.getChannelData(0),Q.sampleRate),Je.set("heartbeat",t);const n=Q.createBuffer(1,Math.round(Q.sampleRate*.385),Q.sampleRate);Sc(n.getChannelData(0),Q.sampleRate),Je.set("smashAir",n);for(const[o,s]of Object.entries(qc)){const i=o.split("/").pop().split(".")[0];fetch(s).then(r=>r.arrayBuffer()).then(r=>Q.decodeAudioData(r)).then(r=>zc(i,r)).catch(()=>{})}Vc(Q,Tt),Hc(Q,Tt)}function _c(e){Tt&&Tt.gain.setTargetAtTime(e?0:1,Q.currentTime,.006)}function Yt(e,t,n=1,o=0,s=o,i=0){if(!Je.has(e))return;const r=Q.createBufferSource(),a=Q.createGain();if(r.buffer=Je.get(e),r.playbackRate.value=n,a.gain.value=t,r.connect(a),Q.createStereoPanner){const c=Q.createStereoPanner();c.pan.setValueAtTime(o,Q.currentTime),s!==o&&c.pan.linearRampToValueAtTime(s,Q.currentTime+r.buffer.duration/n),a.connect(c).connect(Tt)}else a.connect(Tt);return i>0&&(a.gain.setValueAtTime(0,Q.currentTime),a.gain.linearRampToValueAtTime(t,Q.currentTime+.006)),r.start(Q.currentTime,i),()=>{a.gain.setTargetAtTime(0,Q.currentTime,.003),r.stop(Q.currentTime+.018)}}function zc(e,t){Je.set(e,t);for(const n of["","power:"]){const o=n+e;if(!Gc.has(o))continue;const s=Q.createBuffer(1,t.length,t.sampleRate);Ac(t.getChannelData(0),s.getChannelData(0),n!==""),Je.set(o,s)}}const nr={short_serv:[.37,"touch","net"],long_serv:[.57,"service","long"],drive:[.66,"flat","attack"],attack:[.72,"attack","overhead"],rush:[.66,"overhead","flat"],smash:[.97,"power:smash","power:attack"],winningSmash:[1,"power:smash"],clear:[.76,"clear","long"],lob:[.59,"long","service"],lift:[.65,"service","clear"],defense:[.56,"flat","clear"],slice:[.53,"slice-a","slice-b"],drop:[.38,"net","touch"],netDrop:[.26,"touch","net"],spin:[.26,"touch","net"],block:[.43,"touch","flat"]},Gc=new Set(Object.values(nr).flatMap(([,...e])=>e)),ri=new Map;function Uc(e){if(!Q)return;const t=e==="flip",n=t?"token-air":"token-contact";if(!Je.has(n)){const o=Q.createBuffer(1,Math.round(Q.sampleRate*(t?.47:.14)),Q.sampleRate);Oc(o.getChannelData(0),Q.sampleRate,t),Je.set(n,o)}Yt(n,e==="rock"?.085:t?.21:.26,e==="rock"?.92:1)}function Wc(e,t){if(["flip","land","rock"].includes(e))return Uc(e);if(e==="serviceFault")return Yt("service-fault",.98,1,0,0,t);if(e==="racket"){const n=t.fire===2,o=n?"winningSmash":t.kind,[s,...i]=nr[o],r=ri.get(o)??0;ri.set(o,(r+1)%i.length),Dc(!!t.impact);const a=(t.start[0]-800)/1040;Yt(i[r],s,1,a),n&&Je.has("smashAir")&&Yt("smashAir",.52,Je.get("smashAir").duration*1e3/t.time,(t.start[0]-800)/700,(t.end[0]-800)/700);return}if(e==="heartbeat")return Yt("heartbeat",.39+.045*t,1+.009*t);if(e==="paper"||e==="draw"||e==="place"){const n=e==="paper"?"slide":e,o=e==="draw"?.4:e==="place"?.22:t?.14:.38,s=(t==null?void 0:t.pan)??(e==="draw"?.48:e==="place"?-.52:0);Yt(n,o,(t==null?void 0:t.rate)??1,s)||ii("paper",t);return}ii(e)}const Qc=`Frappes · Badminton klub Ljubljana
« Zmagovalna točka Kaje Stanković za tretji naslov slovenske prvakinje »
6 février 2017, sous licence Creative Commons Attribution 3.0
https://creativecommons.org/licenses/by/3.0/
https://www.youtube.com/watch?v=IoDl6OirN1A
https://commons.wikimedia.org/wiki/File:Zmagovalna_to%C4%8Dka_Kaje_Stankovi%C4%87_za_tretji_naslov_slovenske_prvakinje.webm
Extraits sonores découpés, filtrés, équilibrés et convertis en PCM mono.
Les deux sons de slice sont des adaptations de frappes du même échange.
Faute de service · frappe de service du même échange ralentie et mixée avec
le contact du filet et deux notes descendantes synthétisés pour BadmintonCard.
Ambiance du gymnase · fragments du même match entre les frappes,
superposés, filtrés et spatialisés en boucle stéréo.
Le club ne participe pas à la réalisation du jeu.

Challenge OUT · battements de cœur synthétisés pour BadmintonCard.

Bruits de cartes · Kenney Vleugels · Casino Audio 1.1
https://kenney.nl/assets/casino-audio
Creative Commons Zero 1.0 · https://creativecommons.org/publicdomain/zero/1.0/
card-slide-4, card-shove-3 et card-place-1, extraits montés en PCM mono.

Générique · Premier vol
Thème original de BadmintonCard. La frappe de Badminton klub Ljubljana
est superposée à une version ralentie de la même frappe, avec les bruits
de cartes de Kenney Vleugels.

Musique du menu et des parties · Courtside Cards
Piste instrumentale fournie pour BadmintonCard, créée avec ElevenLabs.
`,Zc=`three

The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.


react

MIT License

Copyright (c) Meta Platforms, Inc. and affiliates.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.


react-dom

MIT License

Copyright (c) Meta Platforms, Inc. and affiliates.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.


scheduler

MIT License

Copyright (c) Meta Platforms, Inc. and affiliates.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.


lucide-react

ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The following Lucide icons are derived from the Feather project:

airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out

The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.


@fontsource/nunito

Copyright 2014 The Nunito Project Authors (https://github.com/googlefonts/nunito) Nunito-Italic[wght].ttf: Copyright 2014 The Nunito Project Authors (https://github.com/googlefonts/nunito)

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.


@fontsource/lilita-one

Copyright (c) 2011 Juan Montoreano (juan@remolacha.biz), with Reserved Font Names "Lilita One"

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
`,Yc=`Copyright 2020 Braille Institute of America, Inc. AtkinsonHyperlegible-Italic.ttf: Copyright 2020 Braille Institute of America, Inc. AtkinsonHyperlegible-Bold.ttf: Copyright 2020 Braille Institute of America, Inc. AtkinsonHyperlegible-BoldItalic.ttf: Copyright 2020 Braille Institute of America, Inc.

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
`,Xc=`Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-ThinItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-ExtraLight.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-ExtraLightItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-Light.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-LightItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-Regular.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-Italic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-Medium.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-MediumItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-SemiBold.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-SemiBoldItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-Bold.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-BoldItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-ExtraBold.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-ExtraBoldItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-Black.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-BlackItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow)

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
`,He=[{title:"Tournoi de Pamiers",rank:"Pamiers",level:"beginner",goal:5},{title:"Coupe régionale",rank:"Région",level:"intermediate",goal:8},{title:"Championnat national",rank:"National",level:"intermediate",goal:15},{title:"Open international",rank:"International",level:"expert",goal:15},{title:"Championnat du monde",rank:"Mondial",level:"expert",goal:15}],ai="badminton-career-v1";function Jc(e){let t=[],n=!0;function o(){try{const i=JSON.parse(e().getItem(ai)||"[]");Array.isArray(i)&&i.length<=He.length&&i.every(r=>r===0||r===1)&&i.length>t.length&&(t=i)}catch{n=!1}return{records:[...t],persistent:n}}function s(i,r){if(o(),!(r[0]!==2||![0,1].includes(r[1])||i!==t.length||i>=He.length)){t.push(r[1]);try{e().setItem(ai,JSON.stringify(t))}catch{n=!1}}}return{read:o,finish:s}}const ss="badminton-match-v1",or=e=>Array.isArray(e)&&e.length===2,jo=(e,t)=>or(e)&&e.every(n=>Number.isInteger(n)&&n>=0&&n<=t);function Kc(e){var t,n,o,s,i;try{const r=JSON.parse(e().getItem(ss));if(!r||!["solo","duo","career"].includes(r.mode)||!Object.hasOwn(nn,r.difficulty))return null;const{game:a,round:c,elapsed:l}=r;if(!Number.isFinite(l)||l<0||!En.includes(a.goal)||r.mode==="career"&&(!Number.isInteger(c)||((t=He[c])==null?void 0:t.goal)!==a.goal)||!["rally","let","point","set","over"].includes(a.phase)||![0,1].includes(a.server)||![0,1].includes(a.turn)||!or(a.hands)||!a.hands.every(Array.isArray)||!Array.isArray(a.deck)||!Array.isArray(a.pile)||!Array.isArray(a.services)||(a.lets??(a.lets=[_t,_t]),!jo(a.lets,_t)))return null;a.top.move==="netDrop"&&((n=K[a.top.id])!=null&&n.some(u=>u.move==="spin"&&u.from===a.top.from))&&(a.top.move="spin");const d=a.top.winPoint;if(((o=K[d])==null?void 0:o[0].move)==="challenge"){const u=h=>h===d?46:h===46?d:h;a.top.winPoint=46,a.hands=a.hands.map(h=>h.map(u)),a.deck=a.deck.map(u),a.pile=a.pile.map(u);for(const h of a.history)h.played&&(h.played=h.played.map(u))}for(const u of a.history)((s=K[u.winPoint])==null?void 0:s[0].move)==="challenge"&&(u.winPoint=46);if(a.top.move==="challenge"&&!["in","out"].includes(a.top.call))return null;const f=a.hands.flat().concat(a.deck,a.pile,a.services);return f.length!==53||new Set(f).size!==53||!f.every(u=>Number.isInteger(u)&&K[u])||!((i=K[a.top.id])!=null&&i.some(u=>u.move===a.top.move))||!jo(a.scores,Rn(a.goal))||!a.sets.every(u=>jo(u,Rn(a.goal)))||!a.history.length||!Array.isArray(a.history)?null:r}catch{return null}}function sr(e,t){try{return t?e().setItem(ss,JSON.stringify(t)):e().removeItem(ss),!0}catch{return!1}}const ed="modulepreload",td=function(e,t){return new URL(e,t).href},li={},nd=function(t,n,o){let s=Promise.resolve();if(n&&n.length>0){const r=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),c=(a==null?void 0:a.nonce)||(a==null?void 0:a.getAttribute("nonce"));s=Promise.allSettled(n.map(l=>{if(l=td(l,o),l in li)return;li[l]=!0;const d=l.endsWith(".css"),f=d?'[rel="stylesheet"]':"";if(!!o)for(let m=r.length-1;m>=0;m--){const w=r[m];if(w.href===l&&(!d||w.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${l}"]${f}`))return;const h=document.createElement("link");if(h.rel=d?"stylesheet":ed,d||(h.as="script"),h.crossOrigin="",h.href=l,c&&h.setAttribute("nonce",c),document.head.appendChild(h),d)return new Promise((m,w)=>{h.addEventListener("load",m),h.addEventListener("error",()=>w(new Error(`Unable to preload CSS for ${l}`)))})}))}function i(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return s.then(r=>{for(const a of r||[])a.status==="rejected"&&i(a.reason);return t().catch(i)})},Ht=[{slug:"pamiers",city:"Pamiers",area:"Ariège · France",lat:43.116,lon:1.611,angle:17,elevation:28},{slug:"toulouse",city:"Toulouse",area:"Occitanie · France",lat:43.604,lon:1.444,angle:-14,elevation:28},{slug:"paris",city:"Paris",area:"Île-de-France · France",lat:48.857,lon:2.352,angle:19,elevation:43},{slug:"kuala-lumpur",city:"Kuala Lumpur",area:"Malaisie",lat:3.14,lon:101.69,angle:103,elevation:16},{slug:"tokyo",city:"Tokyo",area:"Japon",lat:35.68,lon:139.69,angle:128,elevation:24}],Wn=Math.PI/180;function wd(e,t){const n=Math.cos(t*Wn);return[n*Math.sin(e*Wn),Math.sin(t*Wn),n*Math.cos(e*Wn)]}const Md=(e,t)=>e+((t-e)%360+540)%360-180,oo=e=>Ht.findIndex(({slug:t})=>e==="#"+t);function od({records:e,back:t,play:n,reduced:o,city:s=-1,hasSave:i=!1}){const r=document.createElement("dialog");r.id="tour",r.setAttribute("aria-label","Carte du monde · Carrière");const a=Math.min(e.length,Ht.length-1);r.innerHTML=`
 <div class="tourGrid">
 <div class="tourTop">
  <button class="tourReturn">${de("next")} Solo</button>
  <div class="tourView" role="group" aria-label="Vue de la carte">
   <button>${de("online")}Monde</button><button><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round"><path d="M2 21H22M4 20V10L9 5L14 10V20M14 13L20 9V20M8 21V15H11V21M9 10V12"/></svg>Ville</button>
  </div>
  <div class="tourCount"><b>${e.length} / ${Ht.length}</b> <span>titres</span></div>
 </div>
 <div class="tourList">
   <div class="tourKicker">BADMINTON<span>CARD</span></div>
   <h2>WORLD <em>TOUR</em></h2>
   <nav aria-label="Étapes de la carrière"></nav>
 </div>
 <div class="tourStage">
   <div class="tourScene">
     <canvas tabindex="0" aria-label="Carte interactive. Faites glisser ou utilisez les flèches pour tourner. Plus et moins pour zoomer."></canvas>
     <div class="tourPins"></div>
   </div>
   <div class="tourCamera">
    <button aria-label="Zoom avant">+</button>
    <button aria-label="Zoom arrière">−</button>
    <button title="Recentrer" aria-label="Recentrer">${de("target")}</button>
   </div>
 </div>
 <section class="tourEvent" aria-live="polite">
   <div class="tourInfo"><div class="tourPlace"></div><h3></h3><div class="tourLevel"></div></div>
   <button class="tourPlay"></button>
 </section>
 </div>`;const c=T=>r.querySelector(T),l=c("nav"),d=c(".tourPins"),f=c(".tourPlay");let u=s>=0?s:a,h=s>=0,m;function w(){const T=oo(location.hash);T>=0?M(T,!0):location.hash==="#monde"&&M(a)}window.addEventListener("hashchange",w);const v=[],y=[];function S(){window.removeEventListener("hashchange",w),m==null||m.dispose(),r.close(),r.remove(),(location.hash==="#monde"||oo(location.hash)>=0)&&history.replaceState(null,"",location.pathname+location.search)}function g(){S(),t()}const p=Array.from(r.querySelectorAll(".tourView button"));function b(T){h&&u===T&&T<=e.length&&(f.disabled=!1)}function M(T,E=!1){const O=E&&(!h||u!==T);delete f.dataset.confirmed,u=T,h=E;const x=He[T],C=Ht[T],k=T>e.length,F=T<e.length;r.dataset.scene=h?"town":"world";const B=h?"#"+C.slug:"#monde";location.protocol!=="file:"&&location.hash!==B&&(!location.hash||location.hash==="#monde"||oo(location.hash)>=0)&&history.replaceState(null,"",B),p[1].title="Visiter "+C.city,p[0].setAttribute("aria-pressed",String(!h)),p[1].setAttribute("aria-pressed",String(h)),v.forEach((P,H)=>{P.setAttribute("aria-pressed",String(T===H)),y[H].classList.toggle("chosen",T===H)}),l.scrollWidth>l.clientWidth&&(l.scrollLeft=v[T].offsetLeft-(l.clientWidth-v[T].offsetWidth)/2),h?(c(".tourPlace").textContent=C.city+" · "+C.area,c("h3").textContent=x.title,c(".tourLevel").textContent=k?"Gagnez à "+Ht[T-1].city+" pour débloquer ce tournoi.":nn[x.level].name+" · "+x.goal+" points · Deux sets gagnants",f.disabled=k||(O||!m)&&!r.classList.contains("noWebGL"),f.innerHTML=k?de("lock")+"Verrouillé":(F?"Rejouer":"Jouer")+de("play"),f.title=!k&&i?"Un nouveau match remplacera la partie locale en pause.":""):(c(".tourPlace").textContent="Étape "+(T+1)+" sur "+Ht.length,c("h3").textContent=C.city,c(".tourLevel").textContent=C.area,f.disabled=!1,f.textContent="Entrer",f.title="Visiter "+C.city),m==null||m.focus(u,h)}Ht.forEach(({city:T},E)=>{const O=E<e.length,x=E>e.length,C=document.createElement("button");C.className=O?"won":x?"locked":"available",C.innerHTML=`<i>${O?"✓":String(E+1).padStart(2,"0")}</i><span><b>${T}</b><small>${He[E].rank==="Pamiers"?"Club":He[E].rank}</small></span><strong>${x?de("lock"):O?"2 – "+e[E]:de("next")}</strong>`,C.onclick=()=>M(E,h||u===E),v.push(C),l.append(C);const k=document.createElement("button");k.className="worldPin"+(x?" locked":""),k.setAttribute("aria-label","Visiter "+T),k.innerHTML=`<span>${T}${de("next")}</span><b>${x?de("lock"):O?"✓":'<svg class="tourBird" viewBox="-45 -45 90 90"><use href="#nacre" transform="rotate(42)"/></svg>'}</b>`,k.hidden=!0,k.onclick=()=>M(E,!0),y.push(k),d.append(k)}),p[0].onclick=()=>M(u),p[1].onclick=()=>M(u,!0);const A=r.querySelectorAll(".tourCamera button");A[0].onclick=()=>m==null?void 0:m.changeZoom(1.2),A[1].onclick=()=>m==null?void 0:m.changeZoom(1/1.2),A[2].onclick=()=>m==null?void 0:m.focus(u,h),r.oncancel=T=>{T.preventDefault(),g()},c(".tourReturn").onclick=g,f.onclick=()=>{if(!h)return M(u,!0);if(!(u>e.length)){if(i&&!f.dataset.confirmed){f.dataset.confirmed="true",f.textContent="Remplacer la partie ?";return}n(u,S)}},document.body.append(r),r.showModal(),r.focus({preventScroll:!0}),M(u,h),nd(async()=>{const{viewer:T}=await import("./viewer-zA-W8qI2.js");return{viewer:T}},__vite__mapDeps([0,1]),import.meta.url).then(({viewer:T})=>{r.open&&(m=T(c(".tourScene"),y,o,b),m.focus(u,h))}).catch(T=>{if(console.warn("Vue 3D indisponible",T),!r.open)return;r.classList.add("noWebGL"),b(u);const E=document.createElement("p");E.textContent="La 3D est indisponible sur cet appareil. Les tournois restent accessibles depuis la liste.",c(".tourScene").append(E)})}const ir={violet:"Violet",red:"Rouge",blue:"Bleu",jade:"Jade"};function rr(e){const t=Object.hasOwn(ir,e)?e:"violet";return document.documentElement.dataset.theme=t,t}function sd(e,t){const n=document.createElement("div");n.className="themePicker",n.setAttribute("role","group"),n.setAttribute("aria-label","Couleur du club");for(const[o,s]of Object.entries(ir)){const i=document.createElement("button");i.type="button",i.dataset.theme=o,i.setAttribute("aria-pressed",String(o===e)),i.textContent=s,i.onclick=()=>{t(rr(o));for(const r of n.children)r.setAttribute("aria-pressed",String(r===i))},n.append(i)}return n}const N=e=>document.getElementById(e);gl();const Pe=nc(),ar=Na(),We=lc(ar),Z=N("modal"),oe=N("stage"),vt=N("hand"),lt=N("content"),rn=N("home");let U=["Vous","Ordinateur"],Qe="solo",ne=0,is=0,Se=0,Te=!0,dn=!1;const wo=Jc(()=>localStorage),qt=()=>Qe==="career";let Lt=0;const ks=()=>localStorage;let pe=Kc(ks);function Bn(e=!1){Te||Ee()||ue()||L.phase==="over"&&e!==!0||(pe={mode:Qe,difficulty:ct,game:L,round:Lt,color:is,elapsed:Lo.elapsed()},sr(ks,pe))}window.addEventListener("pagehide",Bn);document.addEventListener("visibilitychange",()=>{document.hidden&&Bn()});const Ee=()=>Qe==="online",Os=()=>Ee()?U[1]:"l’ordinateur",lr=()=>me()?U[L.server]+" sert":L.server===0?"Vous servez":(Ee()?U[1]:"L’ordinateur")+" sert",me=()=>Qe==="duo",ue=()=>Qe==="training",Mo=()=>qt()?"Carrière · "+He[Lt].rank:Ee()?"Duel en ligne":me()?"Duel local":ue()?"Entraînement":"Solo · "+nn[ct].name,Ke=id();let rs=rr(Ke.theme);function id(){try{return JSON.parse(localStorage.getItem("badminton-options"))||{}}catch{return{}}}function tn(){document.body.classList.toggle("still",X),X&&rn.classList.remove("welcome");try{localStorage.setItem("badminton-options",JSON.stringify({theme:rs,sound:be,music:Qt,musicVolume:co,ambience:On,ambienceVolume:To,quick:In,reduced:X,difficulty:ct}))}catch{}}function cr(e,t){return Number.isFinite(e)?Math.max(1,Math.min(100,e)):t}let L=go(5,!0),ct=Object.hasOwn(nn,Ke.difficulty)?Ke.difficulty:"intermediate",be=Ke.sound??!0,Qt=Ke.music??!0,co=cr(Ke.musicVolume,45),On=Ke.ambience??!0,To=cr(Ke.ambienceVolume,20),In=Ke.quick??!0,X=Ke.reduced??matchMedia("(prefers-reduced-motion: reduce)").matches,ce="waiting",xe=null,yt=0,dr,as,wn,Lo=qi(),_=null,De=null,ie=null,et=0,ls=0;const je=()=>!Te&&ce==="ready"&&(!Ee()||!rt.busy())&&L.phase==="rally"&&L.turn===ne,At=()=>je()&&!Hn(L).length,fe=(e,t)=>{if(be)return Wc(e,t)},Nt=(e,t)=>N(e).setAttribute("transform",t);let cs=null;const ds=ol(oe,yr),Ge=oc({cardSprite:ar.sprite,reduced:()=>X,hand:vt,court:N("courtBounds"),ready:()=>je()&&!Z.open,drop:Eo,preview(e,t){if(xe=e,Rt(),e===null)return;const n=Yi(L,e,In)?"jouer":"choisir";te(t?"Relâchez pour "+n:"Déposez la carte sur le terrain")}}),rd=Ha(()=>Ao());function Ao(){var O;Ge.cancel();const e=rd(),t=Pa(innerWidth,innerHeight,e),n=t.width/t.height,o=n<1.12,s=n<.79,i=o?1240:Math.min(2400,Math.max(1550,n*1e3)),r=Math.min(2850,Math.max(1e3,i/n)),a=800-i/2,{unit:c,midY:l,viewBox:d}=Fa({boardWidth:i,baseHeight:r},t,e);oe.classList.toggle("compact",o),N("board").setAttribute("viewBox",d);const f=s?Math.min(392,Math.max(262,r*.15)):122,u=f+16,h=o?(i-84)/1128:Math.min((i-370)/1128,(r-302-u-18)/503),m=1128*h;dr={x:800,y:u+h*248};const w=u+503*h+18;Nt("headerBand",`translate(0 ${f-77})`),Nt("surface",`translate(800 ${u}) scale(${h}) translate(-800 -129)`),Nt("mat",`translate(0 ${w-652})`);const v=s?96:60,y=s?305:o?173:Math.min(i*.147,287),S=s?1.4:o?.84:.86,g=s?1.42:o?.91:1,p=1600-a-y;Nt("score",`translate(${a+176*S+(s?24:34)} ${v-65*S}) scale(${S})`),Nt("mark",`translate(${p-98*g} ${v-26*g}) scale(${g*.81})`),Nt("tools",`translate(${p} ${v+31*g}) scale(${g*.94}) translate(-1420 -39)`),Nt("prompt",`translate(800 ${r-(s?55:o?38:29)}) scale(${s?1.44:o?1.15:1})`);const b=(i-m)/2,M=m/2+Math.min(b/2,174),A=o?s?Math.min(290,r*.14):Math.min(176,(r-w)*.32):0;as=w+A;const T=o?w+A/2+4:u+h*248,E=Math.min(1.04,b/225);We.configure({narrow:o,tall:s,boardWidth:i,baseHeight:r,unit:c,midY:l,header:f,headerTop:s?190:0,strip:A,trayTop:as,left:{x:o?310:800-M,y:T,angle:0,scale:o?1:E},right:{x:o?1143:800+M,y:T,angle:0,scale:o?s?1.23:.92:Math.min(1.09,b/205)}}),N("prevName").textContent&&ur(),(O=_==null?void 0:_.resize)==null||O.call(_),Pe.resize(),ce==="kickoff"&&ds.place(L.server),ie!=null&&ie.render&&ie.render(Math.min(1,ie.elapsed/ie.ms))}function ad(e){const t=document.createElementNS(vt.namespaceURI,"g");t.dataset.id=e,t.setAttribute("role","button"),t.classList.add("handCard","button"),t.innerHTML=`<rect x="-180" y="-257" width="360" height="514" fill="transparent"/>
    <g class="lift"><g transform="translate(-180 -257)">
      <rect class="edge" x="-5" y="-5" width="370" height="527" rx="22"/>
      <use href="#face-${e}"/>
      <rect class="shade" width="360" height="514" rx="20"/>
      <rect class="glint" width="360" height="514" rx="20" fill="url(#varnish)"/>
    </g></g>`;let n;const o=()=>{je()&&!Z.open&&!Ge.active()&&xe!==e&&(xe=e,Rt())},s=()=>{n=null,xe===e&&!Ge.active()&&(xe=null,Rt())};return t.addEventListener("mouseenter",o),t.addEventListener("mouseleave",s),t.addEventListener("focus",o),t.addEventListener("blur",s),t.onpointermove=i=>{if(X||Ge.active()||i.pointerType!=="mouse")return;n??(n=t.getBoundingClientRect());const r=4*((i.clientX-n.x)/n.width-.5);t.style.setProperty("--tip",Math.max(-2,Math.min(2,r))+"deg")},t.onclick=()=>Eo(e),t}function ld(e,t){const n=je();for(const o of Array.from(vt.children))e.includes(Number(o.dataset.id))||o.remove();e.forEach((o,s)=>{let i=vt.children[s];Number(i==null?void 0:i.dataset.id)!==o&&(i=vt.querySelector(`[data-id="${o}"]`)??ad(o),vt.insertBefore(i,vt.children[s]??null));const r=K[o][0].move==="winPoint",a=n&&(r?vs(L):Nn(L,o)).length>0;i.classList.toggle("playable",a),i.classList.toggle("muted",!a);const c=a?r?"à associer à un coup technique":"jouable":"indisponible";i.setAttribute("aria-label",`${s+1} · ${kn(o)}, ${c}`),i.setAttribute("tabindex",n?0:-1)}),We.arrange(t)}function ur(){const e=N("prevName").textContent,t=oe.classList.contains("compact");N("prevName").setAttribute("font-size",Math.min(t?43:27,(t?755:258)/e.length))}function cd({top:e=L.top,handIds:t=L.hands[ne],slots:n=t.length,rivalCount:o=L.hands[1-ne].length,stock:s=L.deck.length,scores:i=L.scores,sets:r}={}){const a=ue()||ce==="point"?"":$i(i,L.goal),c=r?r.length:on(L)-1,l=yo(r??(ce==="point"?L.sets:L.sets.slice(0,c)));oe.dataset.match=a,oe.toggleAttribute("data-extra",!ue()&&Math.min(...i)>=L.goal-1),N("score").classList.toggle("practice",ue());const d=ue()?"":"Set "+(c+1)+". Sets gagnés "+l.join(" à ")+".";N("board").setAttribute("aria-label",`${U[0]} ${i[0]}, ${U[1]} ${i[1]}. ${Mo()}. ${d} ${Es(a,U,l,L.goal)}`.trim()),i.forEach((h,m)=>{const w=N("name"+m);w.textContent=U[m],w.setAttribute("font-size",Ee()&&m===1?Math.min(27,245/U[m].length):27),N("sets"+m).textContent=l[m],N("score"+m).textContent=h}),N("goal").textContent=ue()?Se+1:L.goal,N("goal").nextElementSibling.textContent=ue()?" / 3":" PTS";const f=Ue(e);N("prevName").textContent=f,We.show(e),We.showRival(o),N("rivalHand").setAttribute("aria-label",U[1-ne]+" · "+o+" cartes face cachée"),ur();const u=e.to?$e[e.to]:e.move==="joker"?"Mi-court":"Spéciale";N("arrival").textContent=u,N("arrival").setAttribute("font-size",u.length>13?18:21),N("previous").setAttribute("aria-label","Dernier coup, "+f+", "+u),N("pileCount").textContent=(At()?"PIOCHER":"PIOCHE")+" · "+s,N("deck").classList.toggle("available",At()),N("deck").setAttribute("aria-label",At()?"Piocher":"Voir la pioche"),ld(t,n)}function te(e,t=!1){const n=N("prompt");if(N("status").textContent=e.toUpperCase(),n.classList.toggle("button",t),t)n.setAttribute("role","button"),n.setAttribute("tabindex","0"),n.setAttribute("aria-label",e);else for(const o of["role","tabindex","aria-label"])n.removeAttribute(o);N("announce").textContent!==e&&(N("announce").textContent=e)}function Rt(){var t;if(!je()||Z.open)return;const e=xe===null?null:Nn(L,xe)[0];if(Pe.show(L.top,L.turn,1,e),At()){const n=ws(L),o=n+(n===1?" essai restant":" essais restants"),s=(t=L.lets)!=null&&t[ne]?"Dernier essai avant Let":"Dernière chance";te("Piocher · "+(L.draws===2?s:o),!0)}else cn(L.top)?te(Ue(L.top)+" · Jouez Challenge OUT"):L.top.move==="joker"&&xe===null?te("Joker · Repartez du mi-court gauche ou droit"):xe!==null&&K[xe][0].move==="winPoint"?te(vs(L).length?"Associez Point gagnant à votre coup":"Aucun coup technique à associer"):te(e?Ue(e)+(e.to?" → "+$e[e.to]:""):xe!==null?"Cette carte ne répond pas au coup":ue()?at[Se].hint:me()?U[ne]+" · "+(ne?"Camp droit":"Camp gauche")+" · À vous de jouer":"Jouez une carte dorée par clic ou glisser-déposer")}let uo;function Dn(){const e=Z.open&&!["card","bonus"].includes(Z.dataset.view),t=!["moneytime","replay"].includes(ce)&&(ut(L.top.move)||L.top.move==="serveOut"),n=!Te&&!ue()&&!e&&!t&&!["opening","waiting","handoff","challenge"].includes(ce)&&!oe.classList.contains("lastDraw"),o=be&&On&&!document.hidden&&(n||uo),s=ce==="point"&&["set","over"].includes(L.phase),i=ce==="moneytime"?"moneytime":s?L.phase:"play";Pc(o?To:0,n?i:"play")}function an(){clearTimeout(uo),uo=null}function un(){an(),Dn();const e=!Te&&!ue()&&!document.hidden&&!["opening","kickoff","point","moneytime","handoff","waiting","replay"].includes(ce)&&(!Z.open||["card","bonus"].includes(Z.dataset.view));Lo.run(e),Bc(!Te&&!!oe.dataset.match)}document.addEventListener("visibilitychange",un);function ae(e,t){ce=e,oe.dataset.phase=e,oe.classList.remove("lastDraw"),oe.classList.toggle("flight",ce==="flight"),oe.classList.toggle("interactive",ce==="ready"),xe=null,cd(t),un()}function fr(){return ie&&!Te&&(!Z.open||Z.hasAttribute("data-set"))}function Me(e,t,n){cancelAnimationFrame(et),ie={ms:e,elapsed:0,done:t,render:n},Is()}function Is(){cancelAnimationFrame(et),fr()&&(ls=performance.now(),et=requestAnimationFrame(hr))}function hr(e){var n;if(!fr())return;ie.elapsed+=Math.max(0,Math.min(100,e-ls)),X&&ie.render&&(ie.elapsed=ie.ms),ls=e;const t=Math.min(1,ie.elapsed/ie.ms);if((n=ie.render)==null||n.call(ie,t),t<1)et=requestAnimationFrame(hr);else{const o=ie.done;ie=null,o()}}function ci(){if(ue()||!El(L.scores,L.goal))return Ot(!0);ae("moneytime"),te(""),_=ka(oe,L.scores,X,()=>{_=null,ae("point"),Ot(!0)}),Me(_.ms,_.finish,_.render)}function ln(e=!1){if(ue()&&L.turn===1){ae("point"),te("");const n=Bl(Se,L.top);fe(n?"win":"click"),Me(X?30:350,()=>yd(n));return}const t=el(L,U);if(t){ae("point"),te(""),t.lost=!me()&&t.side===0,_=nl(oe,t,fe,X,()=>{_=null,t.kind==="let"?Ot(!0):ci()}),Me(_.ms,_.finish,_.render);return}L.phase!=="rally"?(ae("point"),te(me()?"Point pour "+U[L.server]:L.server===0?"Point pour vous":"Point pour "+Os()),e||fe(me()||L.server===0?"win":"lose"),Me(X?50:680,ci)):me()&&L.turn!==ne?jn():Ee()&&L.turn===1?(ae("opponent"),te(L.draws?U[1]+" pioche…":"Au tour de "+U[1])):!me()&&L.turn===1?(ae("opponent"),te(L.draws?"L’ordinateur pioche…":"Au tour de l’ordinateur"),Me(L.draws?ze.draw:X?ze.still:ze.think,()=>dt(da(L,qt()?He[Lt].level:ct)))):(ae("ready"),Rt())}function So(){if(!De)return;const e=De.finish();return De=null,tr(!1),e}function pr(){if(!De||Z.open)return;cancelAnimationFrame(et);const e=ie.done;ie=null,e()}function mr(e){const t=1-L.turn,n=e.move==="short_serv"||e.move==="long_serv";return t===ne&&!n?e.winPoint!==void 0?Ue(e):"":U[t]+" · "+Ue(e)+(e.to?" → "+$e[e.to]:"")}function gr(e){if(!il(L,ue()))return e();Pe.show(L.top,L.turn,0),ae("kickoff"),te(lr()+" · Appuyez sur Jouer"),cs=e,ds.place(L.server),ds.focus()}function yr(){if(ce!=="kickoff"||Te||Z.open)return;fe("click");const e=cs;cs=null,e()}function br(e,t,n,o,s){const i=t.kind==="serveOut";if(X||!(i||ut(t.kind)))return!1;i||Pe.paint(t,1),te("");const r=i?n.move:t.challenged.kind,a=e.call&&{call:e.call,effect:"Point pour "+Pn(U[o])};return De=cl(oe,Ue(n),r,fe,pr,t.kind,a),De?(tr(!0),Me(De.ms,()=>{const c=So();i&&Pe.paint(t,1),s(c)},De.render),!0):!1}function xo(e=ln,t,n){const o=ce==="kickoff"?ze.launch:ze.serve;ae("flight",t);const s=L.top,i=Gt(s,L.turn,n),r=l=>Pe.paint(i,l);if(br(s,i,n,L.server,e))return;const a=()=>{i.start?fe("racket",i):i.kind==="joker"&&fe("click")};if(!i.ms||X){a(),r(1),e();return}te(mr(s)),r(0);const c=()=>{a(),Me(i.ms,e,r)};s.move==="short_serv"||s.move==="long_serv"?Me(o,c):c()}function us(e,t,n){t(0),Me(e,()=>{We.clear(),n()},t)}function vr(){wn==null||wn(),wn=void 0}function dd(e,t,n){oe.classList.add("lastDraw"),Dn(),te(n?"Dernière pioche de "+Os():"Dernière pioche");const o=We.deal(e,t,n,(r,a,c)=>rc(r,a,dr,c,!!n)),s=n?.18:.25;let i=!1;us(n?980:ts,r=>{o(r),!i&&r>=s&&r<.4&&(i=!0,wn=fe("heartbeat",0))},()=>{vr(),ln()})}function dt(e){if(Ee())return rt.send(e);wr(e,Uo(L,e))}function wr(e,t){const n=L;if(t===n)return;const o=Ge.take(n.turn===ne?e.card:void 0);if(ge(!1),L=t,Bn(!0),n.phase==="set"){Tr();return}const s=n.hands[ne],i=L.hands[ne],r=s.filter(A=>i.includes(A)),a=e.type==="play"?i.length:r.length,c=i.length-r.length,l=e.type==="play"?e.winPoint?2:1:0,d=n.turn!==ne&&e.type!=="next"?Math.max(0,L.hands[1-ne].length-n.hands[1-ne].length+l):0,f=L.hands[1-ne].length-d,u={handIds:r,slots:a,rivalCount:f,stock:e.type==="next"?L.deck.length:n.deck.length,scores:n.scores};function h(A=!1){if(X||!(c||d)){ln(A);return}if(ae("drawing",{handIds:r,slots:a,rivalCount:f,scores:n.scores}),L.top.move!=="serveOut"&&fe("draw"),ic(n,e)){dd(r,i,d);return}te(d?(Ee()?U[1]:"L’ordinateur")+" pioche…":"");const T=(e.type==="draw"?550:d?310:425)+(c+d-1)*130;us(T,We.deal(r,i,d),()=>ln(A))}if(me()&&e.type==="next"&&L.turn!==ne){jn(!0,n.scores);return}if(e.type==="draw"){X&&fe("click"),h();return}function m(){xo(h,u,n.top)}if(X||e.type==="next"){m();return}const w=ut(L.top.move)||L.top.move==="serveOut";ae("placing",{...u,top:n.top}),te(""),fe("paper"),Pe.show(n.top,n.turn,1);const v=n.turn!==ne,y=v?ze.place:o!=null&&o.dragged?365:540,S=w?600:y+(L.top.winPoint?110:0),g=We.place(L.top,s,r,v,o),p=(1-ns)*Tn,b=L.top.winPoint?[p,ns+p]:[Tn];let M=0;us(S,A=>{g(A),M<b.length&&A>=b[M]&&(M++,fe("place",{rate:M===1&&b.length===2?1.16:1}))},()=>{if(!w&&v){ae("flight",u),te(mr(L.top)),Me(ze.read,m);return}if(!w||X)return m();ae("challenge",u),xs(L.top.move),Me(L.top.move==="serveOut"?770:1050,m)})}function kt(e,t=Qe,n=0,o=ct,s){if(t==="training")return fo(Vl(n),t,n);Si({duo:t==="duo",reduced:X,cue:fe},(i,r,a)=>{s==null||s(),t==="career"?Lt=n:(ct=o,tn()),fo(go(e,!1,i),t,0,void 0,!1,0,a)})}function fo(e,t,n,o,s=!1,i=0,r=0){if(So(),ie=null,cancelAnimationFrame(et),We.clear(),ge(!1),Qe=t,Se=n,ne=0,is=r===1?1:0,document.documentElement.dataset.colors=is?"orange":"violet",U=me()?["Joueur 1","Joueur 2"]:["Vous","Ordinateur"],o&&(U[1]=o.seat?o.host:o.guest),L=e,Lo=qi(i),Ir(),Bn(),s)return ae("waiting",me()?{handIds:[]}:void 0),Mr(),o!=null&&o.accepted?Hr():me()&&L.phase==="rally"?jn():L.phase==="rally"?ln():(ae("point",me()?{handIds:[]}:void 0),Ot());if(ue())return gd();Tr()}function Mr(){ut(L.top.move)?Pe.paint({kind:"waiting"},1):Pe.show(L.top,L.turn)}function Tr(){const e=()=>{_=null,me()?jn(!0):gr(xo)};if(X)return e();Pe.show(L.top,L.turn,0),ae("opening",me()?{handIds:[]}:{}),me()&&(vt.innerHTML="<g></g>".repeat(L.hands[ne].length),We.arrange()),te("");const t=L.sets.length?L.sets.length===1?"Deuxième set":"Set décisif":"";_=Oa(oe,L.top.id,fe,e,t),Me(_.ms,_.finish,_.render)}function Eo(e){if(!je()||Z.open||!L.hands[ne].includes(e))return;const t=Yi(L,e,In);t?dt(Wt(t)):ud(e)}function Lr(){je()&&(At()?dt({type:"draw"}):xe!==null&&Eo(xe))}function he(e,t,n){var o;cancelAnimationFrame(et),De==null||De.silence(),e!=="card"&&e!=="bonus"&&Ge.cancel(),vr(),(o=N("pointCards"))==null||o.remove(),Z.dataset.view=e,Z.toggleAttribute("data-set",e==="point"&&L.phase==="set"),Z.toggleAttribute("data-final",e==="point"&&L.phase==="over"),N("modalName").textContent=t,N("close").hidden=["point","handoff","brief","result","gift"].includes(e),N("enlarge").hidden=!n,n&&N("largeFace").setAttribute("href","#face-"+n),lt.replaceChildren(),Z.open||Z.showModal(),Z.scrollTop=0,un()}function ge(e=!0){var t,n,o;Z.open&&(Z.close(),e&&Ge.restore(),an(),Te&&Dn(),(t=N("pointCards"))==null||t.remove(),(o=(n=Z.querySelector("section")).getAnimations)==null||o.call(n).forEach(s=>s.cancel()),e&&!Te&&(un(),xe=null,je()&&Rt(),Is()))}function I(e,t,n=lt){const o=document.createElement(e);return o.textContent=t,n.appendChild(o),o}function $(e,t,n="confirm",o=lt){const s=I("button",e,o);return s.className=n,s.onclick=t,s}function Ar(e){return $e[e.from]+" → "+$e[e.to]}function di(e,t){he("bonus","Jouer Point gagnant ?",t);const n=I("p","");n.className="selectedShot",I("strong",Cn[e.move],n),I("span",Ar(e),n),I("p","Seul un Challenge OUT peut contrer un coup gagnant.").className="hint",$("Oui, jouer les deux cartes",()=>dt(Wt(e,t))),$("Non, garder Point gagnant",()=>dt(Wt(e)),"sub"),Z.focus({preventScroll:!0})}function ud(e){var r;const{faces:t,isBonus:n,bonus:o}=sc(L,e);if(t.length===1&&o!==void 0)return di(t[0],o);const[s]=K[e];he("card",kn(e),e),s.from&&cn(L.top)?I("p","Seul un Challenge OUT déjà en main peut contrer ce coup."):s.from?I("p","Réception · "+(L.top.to?$e[L.top.to]:"Mi-court au choix")):I("p",po[s.move]);const i=t.map(a=>{const c=n?e:void 0,d=$("",()=>o!==void 0?di(a,o):dt(Wt(a,c)),"choice");return I("strong",(o!==void 0?"Choisir":"Jouer")+" · "+Et(a.move,a.from,c),d),a.from&&(d.dataset.color=a.from.endsWith("Left")?"blue":"red",I("span",Ar(a),d)),d});t.length||(I("p",At()?"Aucun retour possible dans votre main. Piochez pour continuer.":n?"Vous n’avez aucun coup technique valable à associer.":"Cette carte ne permet pas de répondre à ce coup.").className="hint",At()?$("Piocher",()=>dt({type:"draw"})):$("Retour à la main",()=>ge(),"sub")),(r=i[0])==null||r.focus({preventScroll:!0})}function Ot(e=!1){const t=L.server===0,n=L.phase==="over",o=L.phase==="set",s=L.phase==="let",i=yo(L.sets);let r=t?"Point pour vous !":"Point pour "+Os();n&&!Ee()&&!ue()&&(pe=null,sr(ks,null)),n&&(r=t?"Victoire !":"Défaite");const a=n&&t&&qt()&&Lt===He.length-1;if(N("modalName").classList.toggle("worldTitle",a),n&&qt()&&(wo.finish(Lt,i),a&&(r="Champion du monde !")),me()){const u=U[L.server];r=n?u+" gagne !":"Point pour le "+u.toLowerCase()}const c=o&&xa(L.sets.length,U[L.server],L.scores,L.server);if(o&&(r=t&&!me()?"Point gagné !":"Point gagné par "+c.who),s&&(r="Let, point à rejouer"),he("point",r),!n){const u=$i(L.scores,L.goal),h=I("div","");h.className="nextServe",u&&I("strong",Es(u,U,i,L.goal),h),h.append(lr()+(s?" de nouveau.":o?" au début du prochain set.":" au prochain échange."))}const l=()=>{_=null,dt({type:"next"})};let d;const f=()=>{It(!1),Fs()};if(o||(n?Ee()?(d=$("Revanche",rt.rematch),d.setAttribute("aria-live","polite"),rt.final(d,U[1])):qt()?d=t?$(a?"Voir mon palmarès":"Étape suivante",f):$("Retenter cette étape",()=>Cr(Lt)):d=$("Revanche",()=>kt(L.goal)):d=$(s?"Rejouer l’échange":"Échange suivant",l)),n){const u=I("div","");u.className="finalActions",$("Revoir les points",()=>Sr(),"sub",u),Ee()?$("Voir les matchs",()=>rt.leave(!0),"sub",u):qt()?t||$("Mon parcours",f,"sub",u):$("Changer de format",()=>kr(!0),"sub",u),$("Menu principal",()=>Ee()?rt.leave():It(!1),"sub",u)}if(bl(Z,Vi(L,U),U,n?i:L.scores,s?void 0:L.server,e===!0&&!X,n?{...ji(L.history),breakdown:kl(L.history),time:Lo.display(),mode:Mo(),goal:L.goal,sets:L.sets}:null),!o)return d.focus({preventScroll:!0});Me(3200,()=>{ge(!1),te(""),_=Ea(oe,c,fe,l,X),Me(_.ms,_.finish,_.render)})}function Sr(e){var n,o;const t=Ml(L);he("points","Revoir les points"),lt.append(Ll(t,U,e,s=>xr(t,s))),$("Retour au bilan",()=>Ot(),"sub"),(o=lt.querySelectorAll(".points button")[((n=t[e])==null?void 0:n.rank)-1])==null||o.focus()}function xr(e,t){var d;const n=e[t],o=(f,u)=>ae("replay",{top:f,handIds:[],rivalCount:0,stock:0,scores:u,sets:n.sets});ge(!1);const s=f=>()=>{_.finish(!0),xr(e,f)},i=Sl(oe,n,U,{list:()=>_.finish(),again:s(t),next:e[t+1]&&s(t+1)});_={stays:!0,resize:()=>{const{d:f,f:u}=N("board").getScreenCTM();i.place(as*f+u)},finish(f=!1){cancelAnimationFrame(et),ie=null,So(),i.remove(),oe.inert=!1,_=null,!f&&(ae("point"),Mr(),Sr(t))}},_.resize(),te("");let r=0;const a=f=>{oe.inert=!0,o(n.steps.findLast(u=>u.face).face,n.score),f||fe(me()||n.winner===0?"win":"lose"),i.end()},c=()=>{const f=n.steps[r];if(!f)return a();if(i.mark(r++),f.draws)return fe("draw"),Me(ze.draw,c);const{face:u,previous:h}=f,m=Gt(u,1-f.player,h);o(u,n.before),h?fe("place",{rate:1}):Pe.paint(m,0),Me(h?ze.again:ze.serve,()=>{if(!br(u,m,h,n.winner,a)){if(m.start&&fe("racket",m),m.ms&&!X)return Me(m.ms,c,w=>Pe.paint(m,w));Pe.paint(m,1),Me(ze.still,c)}})},l=(d=n.steps.at(-1).face)==null?void 0:d.move;!X&&(ut(l)||l==="serveOut")&&xs(l),c()}function fd(){if(ce==="placing"||ce==="drawing")return;const e=L.top;he("last",Ue(e),e.id),I("p",U[1-L.turn]+" · "+(e.from?$e[e.from]+" → "+$e[e.to]:Cn[e.move])),e.winPoint!==void 0?I("p","Carte Point gagnant ajoutée. Seule la carte Challenge OUT peut contrer ce coup."):e.from?I("p","Retours possibles selon la zone · "+ys[e.move].map(t=>zo[t].toLowerCase()).join(", ")+"."):I("p",po[e.move]),$("Retour au match",()=>ge()),$("Historique",Er,"sub")}function hd(){if(!(ce==="placing"||ce==="drawing")){if(At()){dt({type:"draw"});return}he("pile","Pioche"),I("p",L.deck.length+" cartes en réserve. Les quatre services circulent dans un paquet séparé."),I("p","Vous pouvez piocher quand aucune carte de votre main ne permet de répondre. Vous avez alors jusqu’à trois essais."),L.lets&&!ue()&&I("p","Let restant dans ce set · "+U.map((e,t)=>e+" "+L.lets[t]).join(" · ")),$("Retour au match",()=>ge())}}function Er(){he("log","Historique");const e=I("ol","");e.className="history";for(const t of L.history.slice().reverse()){const n=t.move==="point"?"Set "+t.set+" · "+t.score:t.move==="draw"?"Pioche":t.move==="let"?"Let · échange rejoué":Et(t.move,t.from,t.winPoint)+(t.zone?" · "+$e[t.zone]:""),o=I("li","",e);I("b",U[t.player],o),I("span",n,o)}$("Retour au match",()=>ge())}function St(e=0){yt=(e+Pt.length)%Pt.length;const t=Pt[yt],n=K[t];he("gallery",kn(t),t),I("p","Carte "+(yt+1)+" sur "+Pt.length);for(const i of n)if(i.from){const r=I("p",Ue(i)+" · "+$e[i.from]+" → "+$e[i.to]);r.className="printRow "+(i.from.endsWith("Left")?"blue":"red")}else I("p",po[i.move]);const o=I("div","");o.className="pages",$("← Précédente",()=>St(yt-1),"sub",o),$("Suivante →",()=>St(yt+1),"sub",o);const s=I("select","");s.setAttribute("aria-label","Aller à la carte"),Pt.forEach((i,r)=>{const a=I("option",r+1+" · "+kn(i),s);a.value=r}),s.value=yt,s.onchange=()=>St(Number(s.value))}function Cs(){he("help","Comment jouer"),I("p","En solo et en ligne, vous êtes à gauche. En duel local, le joueur 1 est à gauche et le joueur 2 à droite. Sur la carte, suivez les pointillés du pion jusqu’au volant blanc."),I("p","Survolez une carte dorée pour voir la cible. Cliquez dessus ou glissez-la sur le terrain. Un coup simple se joue directement par défaut. Vous confirmez les cartes spéciales, les combinaisons et les coups à plusieurs trajectoires possibles."),I("p","Sans retour possible, piochez jusqu’à trois fois. Si vous restez bloqué, votre Let annule l’échange et on le rejoue sans marquer de point. Vous avez un seul Let par set. Ensuite, c’est une faute et votre adversaire marque."),I("p","Gagnez deux sets de 5, 8 ou 15 points. Il faut deux points d’avance. Le score maximum est de 10–9 en 5 points, 15–14 en 8 points et 21–20 en 15 points. Le vainqueur du set sert en premier après une nouvelle distribution."),I("p","Pour jouer un slice gagnant, choisissez Slice puis « Oui, jouer les deux cartes ». Seul un Challenge OUT déjà en main peut le contrer.");const e=I("details","");I("summary","Cartes spéciales",e);for(const[s,i]of Object.entries(po)){const r=I("p","",e);I("b",Cn[s]+" · ",r),r.append(i)}const t=I("details","");I("summary","Service et pioche",t),I("p","Avant le match, choisissez la face violette ou orange du jeton. En duel, le joueur 1 choisit. Si la face choisie apparaît, vous servez, sinon votre adversaire sert. Le service est automatique. Ensuite, le gagnant de l’échange sert. Le service part à droite si son score est pair, à gauche s’il est impair. Les quatre cartes de service ont leur propre pioche.",t),I("p","Après un coup, le jeu complète votre main uniquement si elle passe sous sept cartes. Sans retour possible, piochez jusqu’à trois fois, même avec dix cartes ou plus. Arrêtez dès que vous pouvez jouer.",t),I("p","Vous gardez toutes vos cartes en main d’un échange à l’autre. Si vous terminez avec neuf cartes, vous reprenez avec neuf. Seules les cartes jouées retournent sous leurs pioches respectives.",t);const n=I("details","");I("summary","Table des retours",n);for(const[s,i]of Object.entries(ys))I("p",zo[s]+" → "+i.map(r=>zo[r]).join(", "),n);I("p","Touches 1 à 9 puis 0 pour les cartes. Espace pour passer la distribution, piocher ou poursuivre. Échap pour la pause. Pour retrouver le menu, mettez le jeu en pause au moment de choisir une carte.").className="hint";const o=I("details","");I("summary","Licences",o),I("pre",[Zc.split(`
react
`)[0],Yc,Xc,Dl,Qc].join(`
`),o),$(Te?"Retour au menu":"Retour au match",()=>ge()),$("Voir les 53 cartes",()=>St(),"sub")}function so(e,t,n,o=lt){const s=I("label",e,o),i=I("input","",s);return i.type="checkbox",i.checked=t,i.onchange=()=>n(i.checked),i}function Rr(e){if(e!=="solo")return n=>kt(n,e);const t=Ol(lt,ct);return n=>kt(n,e,0,t())}function kr(e=!1){he("formats","Nouvelle partie"),e?N("close").hidden=!0:I("p","Choisissez la durée du match. La partie en cours sera remplacée.");const t=Rr(Qe),n=I("div","");n.className="pages";for(const o of En)$(o+" points",()=>t(o),"sub",n);$("Annuler",e?Ot:Ns,"sub")}function Ns(){he("pause","Temps mort"),I("p",ue()?at[Se].title:Mo()+" · Set "+on(L)+" · "+L.goal+" points"),ue()||lt.append(Fi(U,[...L.sets.slice(0,on(L)-1),L.scores])),Or(),$("Reprendre",()=>ge());const e=I("div","");if(e.className="pages",$("Historique",Er,"sub",e),$("Collection",()=>St(),"sub",e),Ee()){$("Aide",Cs,"sub",e),$("Quitter le match",()=>{he("quit","Quitter le match ?"),I("p","La partie se terminera aussi pour "+U[1]+"."),$("Reprendre",()=>ge()),$("Confirmer le départ",()=>rt.leave(),"sub")},"sub");return}ue()?$("Recommencer le défi",()=>kt(5,Qe,Se),"sub"):je()&&!qt()&&$("Nouvelle partie",()=>kr(),"sub"),je()&&$("Menu principal",()=>It(!0),"sub")}function Hs(){if(!["point","gift","handoff","brief","result"].includes(Z.dataset.view)){if(["formats","points"].includes(Z.dataset.view)&&L.phase==="over"){Ot();return}ge()}}Z.addEventListener("cancel",e=>{e.preventDefault(),Hs()});Z.addEventListener("click",e=>{e.target===Z&&Hs()});N("close").onclick=Hs;N("info").onclick=Cs;N("pause").onclick=Ns;N("deck").onclick=hd;N("previous").onclick=fd;N("prompt").onclick=Lr;N("audio").onclick=()=>{Ps()};document.addEventListener("pointerdown",e=>{var t,n;be&&!((n=(t=e.target).closest)!=null&&n.call(t,"#premiere"))&&vo()});window.addEventListener("keydown",e=>{var t,n,o,s;if(!((n=(t=e.target).closest)!=null&&n.call(t,"#duelChat, #chatSwitch, #tour, #premiere"))&&!(e.altKey||e.metaKey||e.ctrlKey||e.repeat)){if(Ee()&&rt.busy()){e.preventDefault();return}if(be&&vo(),Z.open){Z.dataset.view==="gallery"&&!e.target.matches("select")&&(e.key==="ArrowRight"&&St(yt+1),e.key==="ArrowLeft"&&St(yt-1));return}if(!Te){if(Ge.active()){e.key==="Escape"&&(e.preventDefault(),Ge.cancel());return}if(De&&e.key===" "){e.preventDefault(),pr();return}if(_){(e.key==="Escape"||e.key===" "&&!_.stays)&&(e.preventDefault(),cancelAnimationFrame(et),ie=null,_.finish());return}if(e.key==="Escape"){e.preventDefault(),Ns();return}if((e.key===" "||e.key==="Enter")&&e.target.matches("[role=button]")){e.preventDefault(),(s=(o=e.target).onclick)==null||s.call(o);return}if(ce==="kickoff"&&(e.key===" "||e.key==="Enter")){e.preventDefault(),yr();return}if(je()&&(e.key===" "&&(e.preventDefault(),Lr()),/^\d$/.test(e.key))){const i=L.hands[ne][(Number(e.key)||10)-1];i&&Eo(i)}}}});function ui(e,t,n,o,s){const i=I("div","");i.className="musicSetting";const r=(f,u)=>{s(f,u),$n(),tn()},a=so(t,o,f=>r(f),i);a.id=e+"Enabled";const c=I("div","",i);c.className="musicVolume";const l=I("input","",c);l.type="range",l.id=e+"Volume",l.min=0,l.max=100,l.setAttribute("aria-label",n);const d=I("output","",c);d.id=e+"Percent",d.setAttribute("for",l.id),l.oninput=()=>r(l.valueAsNumber>0,l.valueAsNumber)}function Or(){lt.append(sd(rs,e=>{rs=e,tn()})),so("Son du jeu",be,Ps),ui("music","Musique d’ambiance","Volume de la musique",Qt,(e,t)=>{Qt=e,t&&(co=t)}),ui("ambience","Ambiance du gymnase","Volume du gymnase",On,(e,t)=>{On=e,t&&(To=t),an(),e&&(uo=setTimeout(()=>{an(),Dn()},2800))}),$n(),so("Jouer les coups simples en un clic",In,e=>{In=e,tn()}),so("Réduire les animations",X,e=>{X=e,tn()})}function fi(e,t,n){const o=N(e+"Enabled");if(!o)return;const s=N(e+"Volume");o.disabled=s.disabled=!be,o.checked=t,s.value=t?n:0,N(e+"Percent").textContent=s.value+" %"}function $n(){er(be&&Qt?co:0),be||an(),Dn(),fi("music",Qt,co),fi("ambience",On,To);for(const e of["music","audio"])N(e).setAttribute("aria-pressed",String(be)),N(e).setAttribute("aria-label",be?"Couper le son":"Activer le son");N("music").firstElementChild.innerHTML=de(be?"volume":"mute")}function Ps(){be=!be,_c(!be),$n(),tn(),be&&(vo(),fe("click"))}function Ir(){Te=!1,dn=!1,rn.classList.remove("welcome"),rn.hidden=!0,oe.inert=!1,oe.removeAttribute("aria-hidden"),Ao()}function It(e){e&&Bn(),cancelAnimationFrame(et),dn=e,Te=!0,un(),ge(!1),xe=null,oe.inert=!0,oe.setAttribute("aria-hidden","true"),rn.hidden=!1;const t=!!(e||pe);if(N("resumeGame").hidden=!t,N("solo").classList.toggle("primary",!t),N("resumeGame").classList.toggle("primary",t),!e&&pe){const n=pe.mode==="duo"?"Duel local":pe.mode==="career"?He[pe.round].title:"Solo";N("resumeGame").querySelector("small").textContent=n+" · Set "+on(pe.game)+" · "+pe.game.scores.join(" – ")}e?(N("resumeGame").querySelector("small").textContent=ue()?at[Se].title:Mo()+" · Set "+on(L)+" · "+L.scores.join(" – "),N("resumeGame").focus({preventScroll:!0})):(ie=null,We.clear())}function pd(){if(!dn&&pe)return ct=pe.difficulty,Lt=pe.round,fo(pe.game,pe.mode,0,null,!0,pe.elapsed,pe.color);Ir(),me()&&ce==="ready"?jn():je()?Rt():Is(),un()}function Ro(){he("solo","Jouer en solo");const{records:e,persistent:t}=wo.read(),n=e.length===0?"De Pamiers au Mondial":e.length===He.length?"Champion du monde":e.length+" / "+He.length+" titres remportés";function o(a,c,l){const d=$("",l,"soloChoice");d.setAttribute("aria-label",a);const f=I("span","",d);f.className="soloArt",f.setAttribute("aria-hidden","true");const u=I("span","",d);return I("strong",a,u),I("small",c,u),I("i","",d).innerHTML=de("next"),f}const s=o("Mode carrière",n,()=>Fs()),i=I("img","",s);i.src=Pi,i.alt="";const r=o("Jouer contre l’ordinateur","Niveau et format au choix",()=>Nr("solo"));r.innerHTML=`
    <svg viewBox="0 0 96 84" fill="none">
      <path d="M37 69h22l3 9H34Z" fill="#8478ad"/>
      <rect x="25" y="77" width="46" height="4" rx="2" fill="#d2c8f7"/>
      <rect x="2" y="5" width="92" height="65" rx="7" fill="#443659" stroke="#afa8da" stroke-width="2"/>
      <rect x="6" y="9" width="84" height="54" rx="4" fill="#161428"/>
      <path d="M11 13h74v46H11z" fill="#169879"/>
      <path d="M14 16h68v40H14zM14 20h68M14 52h68M36 16v40m24 0V16M14 36h22m24 0h22" stroke="#ebfffa" stroke-width="1.5"/>
      <path d="M48 13v46" stroke="#15372f" stroke-width="3"/>
      <path d="M48 13v46" stroke="white" stroke-dasharray="3 2" stroke-width="2"/>
      <path d="m22 46 37-16" stroke="#ff977f" stroke-width="3" stroke-dasharray="4 3"/>
      <use href="#nacre" transform="translate(66 27) rotate(67) scale(.27)"/>
      <circle cx="48" cy="66" r="1.4" fill="white"/>
    </svg>`,t||(I("p","Progression conservée dans cet onglet uniquement.").className="hint")}function Fs(e=-1){ge(!1),od({records:wo.read().records,back:Ro,play:Cr,reduced:X,city:e,hasSave:!!(dn||pe)})}function Cr(e,t){e>wo.read().records.length||!He[e]||kt(He[e].goal,"career",e,ct,t)}function Nr(e){he("start",e==="solo"?"Match libre":"Duel local"),e==="duo"&&I("p","Joueur 1 à gauche, joueur 2 à droite. Passez-vous l’écran entre les tours, les mains seront masquées.");const t=Rr(e);I("strong","Deux sets gagnants").className="modeNote";for(const[n,o]of En.entries()){const s=["Match express","Match club","Match classique"][n],i=$("",()=>t(o),n===0?"pickSize confirm":"pickSize sub");I("b",s,i),I("span",o+" points",i)}e==="solo"&&(I("p","Premier service au tirage au sort. Deux points d’écart pour gagner. Score maximum 10–9, 15–14 ou 21–20 selon le format.").className="hint"),(dn||pe)&&(I("p","Un nouveau match remplacera la partie en pause.").className="hint"),e==="solo"&&$("Retour",Ro,"sub soloBack")}function jn(e=!1,t=L.scores){ne=L.turn,ae("handoff",{handIds:[],rivalCount:0,scores:t}),te(""),he("handoff",U[ne]),oe.dataset.match&&(I("strong",Es(oe.dataset.match,U,yo(L.sets),L.goal)).className="modeNote"),I("p","Passez l’écran au joueur "+(ne+1)+". Votre camp est à "+(ne?"droite.":"gauche.")),$("Voir ma main",()=>{ge(!1),e?gr(()=>xo(ln,{scores:t})):(ae("ready"),Rt())}).focus({preventScroll:!0})}function md(){he("training","Entraînement"),I("p","Trois situations du jeu papier. Trouvez le bon coup pour réussir chaque défi."),at.forEach(({title:e},t)=>{const n=$("",()=>kt(5,"training",t),t?"pickSize sub":"pickSize confirm");I("b",e,n),I("span","Défi "+(t+1),n)}),dn&&(I("p","Un défi remplacera la partie en pause.").className="hint")}function gd(){ae("brief"),te(""),Pe.show(L.top,L.turn,0),he("brief",at[Se].title),I("div","Défi "+(Se+1)+" sur 3").className="modeNote",I("p",at[Se].task),$("À moi de jouer",()=>{ge(!1),xo()}).focus({preventScroll:!0}),$("Menu principal",()=>It(!1),"sub")}function yd(e){he("result",e?"Bien joué !":"Encore un essai ?"),I("div","Défi "+(Se+1)+" sur 3").className="modeNote",I("p",e?at[Se].answer:at[Se].task),e?Se<2?$("Défi suivant",()=>kt(5,Qe,Se+1)):$("Jouer en solo",()=>{It(!1),Ro()}):$("Réessayer",()=>kt(5,Qe,Se)),$("Menu principal",()=>It(!1),"sub")}function Hr(){ge(!1),ae("between"),te("En attente de "+U[1]+"…")}const rt=Fl({toss(e,t,n,o){return Si({online:e,reduced:X,cue:fe,choose:t,leave:n},(s,i)=>o(i))},begin(e,t){fo(e.game,"online",0,e,t,0,Zo(e))},canSync:()=>!Te&&Ee()&&!Z.open&&!_&&["ready","opponent","between"].includes(ce),apply:wr,wait:Hr,retry(){ce==="point"&&!Z.open?Ot():Z.open||(Ge.cancel(),Rt())},exit(){Te||(_==null||_.finish(!0),_=null,So(),Ge.cancel(),It(!1))}});N("solo").onclick=Ro;N("duo").onclick=()=>Nr("duo");N("training").onclick=md;N("collection").onclick=()=>St(13);N("help").onclick=Cs;N("openWorkshop").onclick=()=>{he("workshop","Modifier ma copie"),I("p","1. Télécharge le projet et décompresse le fichier ZIP sur ton ordinateur.");const e=I("a","Télécharger le projet");e.className="download",e.href="https://github.com/fliiwyk/badminton-card-game/archive/refs/heads/atelier.zip",e.target="_blank",e.rel="noopener noreferrer",I("p","2. Ouvre le dossier dans ton assistant de programmation. Colle cette consigne, puis explique ton idée.");const t=$("Copier la consigne pour mon IA",async()=>{try{await navigator.clipboard.writeText(Ds.trim()),t.textContent="Consigne copiée"}catch{const n=I("textarea",Ds.trim());n.readOnly=!0,n.setAttribute("aria-label","Consigne à copier"),t.replaceWith(n),n.focus(),n.select()}},"sub");I("p","Tes essais restent sur ton ordinateur. Si tu es collaborateur, un envoi sur la branche atelier publie tes changements ici après les tests. Voir ATELIER.md.").className="hint"};N("music").onclick=Ps;N("resumeGame").onclick=pd;N("prefs").onclick=()=>{he("settings","Réglages"),Or(),$("Revoir la cinématique",()=>{ge(),ho(null,!0)},"sub"),$("Terminé",()=>ge())};window.addEventListener("resize",Ao);Ao();It(!1);$n();rt.init();function Pr(){const e=oo(location.hash);Te&&(location.hash==="#monde"||e>=0)&&!document.querySelector("#tour,#club[open],#toss[open],#modal[data-view=gift][open]")&&Fs(e)}Pr();window.addEventListener("hashchange",Pr);document.body.classList.toggle("still",X);function fs(){X||rn.classList.add("welcome")}function ho(e,t=!1){rn.classList.remove("welcome"),an(),er(0),Nl({gift:e,audible:be&&Qt,manual:t,onGesture:be?vo:null,onPlaying:be&&Qt?Ki:null,finish(){$n(),fs()}})}function bd(){if(!Te||document.querySelector("dialog[open]"))return;const e=N("keepsake");if(e){let o=function(s){if(t.movie&&(!X||s))return ho(t,s);he("gift",t.title),I("p",[t.message,t.signoff].filter(Boolean).join(`

`)),$("Découvrir le jeu",()=>{ge(),fs();try{sessionStorage.setItem("bc-unwrapped","1")}catch{}}).focus({preventScroll:!0})};const t=JSON.parse(e.textContent),n=N("letter");if(n.hidden=!1,n.querySelector("span").textContent=t.title,n.onclick=()=>o(!!t.movie&&!X),!Ks(!0)&&!location.hash)return o(!1)}if(location.hash==="#intro"||!e&&!pe&&!location.hash&&!X&&!Ks(!1))return ho(null);fs()}bd();window.addEventListener("hashchange",()=>{location.hash==="#intro"&&Te&&!document.querySelector("dialog[open]")&&ho(null)});export{Md as c,wd as d,Wn as r,Ht as s};
