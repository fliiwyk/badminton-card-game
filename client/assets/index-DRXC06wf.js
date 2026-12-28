const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./viewer-C934Q-v9.js","./three-BhQXMwNY.js"])))=>i.map(i=>d[i]);
import{S as ts,P as ni,G as ns,M as Ne,a as os,V as pt,E as oi,C as No,I as vr,O as wr,b as wt,T as Mr,c as Kn,L as Tr,d as ss,B as Lr,F as Es,D as si,e as Ar,R as Sr,f as xr,g as Er,h as ii,i as ri,H as ai,j as _n,W as li,k as Rr,m as Or,l as Ir,n as kr}from"./three-BhQXMwNY.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function n(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function o(s){if(s.ep)return;s.ep=!0;const i=n(s);fetch(s.href,i)}})();const Rs=`Je souhaite essayer une modification dans ma copie de BadmintonCard. Lis ATELIER.md et AGENTS.md. Travaille uniquement dans ce dossier. Conserve une copie de départ et mes changements précédents. Vérifie que le jeu démarre, puis demande-moi quelle idée je veux essayer. Après mes indications, applique seulement la modification demandée. Lance les tests et ouvre l’atelier local pour que je puisse jouer. Explique-moi comment revenir en arrière. Ne publie rien et ne modifie aucun dépôt distant.
`,Cr=`<main id="stage">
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
</dialog>`,Nr=`<!-- Orthographic court and gym floor. Bounds are shared with the animation. -->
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
`,Hr=`<defs>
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
`,Pr=`<g id="headerBand"><path fill="#142f3a" d="M-750 -450H2350V77H-750Z"/>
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
`,Fr=""+new URL("grain-DU9pqaDB.png",import.meta.url).href,Vr=""+new URL("bird-5P7l3XEl.webp",import.meta.url).href;class ci{constructor(t,n,o=!1){this.isPlayable=!1,this.id=t,this.type=n,this.isPlayable=o}getId(){return this.id}getType(){return this.type}setId(t){this.id=t}setType(t){this.type=t}toJSON(){return{id:this.id,type:this.type,isPlayable:this.isPlayable,class:"Card"}}}const is={short_serv:["drive","block","lob","attack"],long_serv:["clear","drop","slice","smash"],drop:["netDrop","spin","lift","rush","drive"],netDrop:["netDrop","spin","lift","rush","drive"],spin:["netDrop","spin","lift","rush"],lift:["clear","drop","slice","smash"],lob:["clear","drop","slice","smash"],drive:["drive","block","lob","attack","defense","drop"],block:["netDrop","spin","lift","rush"],clear:["clear","slice","smash","drop"],slice:["netDrop","spin","lift","drive"],smash:["defense","block","lob","lift"],rush:["block","lob","lift","defense","drive"],attack:["block","lob","lift","defense","drive"],defense:["clear","drop","slice","smash"]};function Ho(e,t){const n=is[e];return(n==null?void 0:n.includes(t))??!1}class _ extends ci{constructor(t,n,o,s,i,r,a,c,l){super(t,n,o),this.first_position=s,this.second_position=i,this.first_target=r,this.second_target=a,this.first_shot=c,this.second_shot=l}canPlayOnTechnical(t){const n=t.current_shot??"";return this.first_position===t.target&&Ho(n,this.first_shot)||this.second_position===t.target&&Ho(n,this.second_shot)}getfirstPosition(){return this.first_position}getsecondPosition(){return this.second_position}getfirstTarget(){return this.first_target}getsecondTarget(){return this.second_target}getfirstShot(){return this.first_shot}getsecondShot(){return this.second_shot}getCurrentShot(){return this.current_shot??""}setCurrentShot(t){this.current_shot=t}setfirstPosition(t){this.first_position=t}setsecondPosition(t){this.second_position=t}setfirstTarget(t){this.first_target=t}setsecondTarget(t){this.second_target=t}setfirstShot(t){this.first_shot=t}setsecondShot(t){this.second_shot=t}setWinningShot(t){this.current_shot=t}toJSON(){return{id:this.id,type:this.type,isPlayable:this.isPlayable,class:"TechnicalShot",first_position:this.first_position,second_position:this.second_position,first_target:this.first_target,second_target:this.second_target,first_shot:this.first_shot,second_shot:this.second_shot,current_shot:this.current_shot,target:this.target}}}class Ue extends ci{constructor(t,n,o,s){super(t,n,o),this.description=s}isCardPlayable(t){if(t instanceof Ue)return this.description==="calledOut"&&(t.description==="winPoint"||t.description==="winningSmash");if(t instanceof _){if(this.getDescription()==="serveOut")return t.getType()==="serve";if(this.getDescription()==="winningSmash")return t.current_shot==="clear"||t.current_shot==="lob"||t.current_shot==="lift"||t.current_shot==="defense"||t.current_shot==="long_serv";if(this.getDescription()==="joker")return t.getType()==="technical"||t.getType()==="serve";if(this.getDescription()==="winPoint")return!1}return!1}getDescription(){return this.description}setDescription(t){this.description=t}effectActivated(){console.log("Effect activated")}toJSON(){return{id:this.id,type:this.type,isPlayable:this.isPlayable,description:this.description,class:"SpecialCard"}}}const di=[new _(1,"serve",!1,"midLeft","midRight","midLeft","midRight","short_serv","short_serv"),new _(2,"serve",!1,"midLeft","midRight","longLeft","longRight","long_serv","long_serv"),new _(3,"serve",!1,"midLeft","midRight","midLeft","longRight","short_serv","long_serv"),new _(4,"serve",!1,"midLeft","midRight","longLeft","midRight","long_serv","short_serv"),new _(5,"technical",!1,"longLeft","longRight","shortLeft","shortRight","slice","slice"),new _(6,"technical",!1,"longLeft","longRight","longLeft","shortLeft","clear","drop"),new _(7,"technical",!1,"shortLeft","midRight","shortRight","midLeft","spin","attack"),new _(8,"technical",!1,"shortRight","midRight","shortRight","midLeft","netDrop","drop"),new _(9,"technical",!1,"longLeft","longRight","longLeft","longRight","clear","clear"),new _(10,"technical",!1,"shortLeft","shortRight","longLeft","longRight","lift","lift"),new _(11,"technical",!1,"midLeft","midRight","midRight","longLeft","smash","smash"),new _(12,"technical",!1,"longLeft","midRight","midLeft","longRight","smash","smash"),new _(13,"technical",!1,"shortLeft","longRight","shortLeft","longRight","netDrop","clear"),new _(14,"technical",!1,"midLeft","midRight","shortLeft","midRight","block","drive"),new _(15,"technical",!1,"longLeft","longRight","midLeft","longRight","defense","defense"),new _(16,"technical",!1,"midLeft","longRight","longLeft","shortLeft","lob","drop"),new _(17,"technical",!1,"shortLeft","midRight","midRight","midLeft","rush","attack"),new _(18,"technical",!1,"midLeft","midRight","longRight","longLeft","lob","defense"),new _(19,"technical",!1,"shortLeft","shortRight","shortLeft","midRight","netDrop","drive"),new _(20,"technical",!1,"longLeft","longRight","shortLeft","midRight","drop","drive"),new _(21,"technical",!1,"longLeft","midRight","midLeft","shortRight","slice","block"),new _(22,"technical",!1,"midLeft","shortRight","midRight","shortLeft","attack","netDrop"),new _(23,"technical",!1,"midLeft","shortRight","shortLeft","midLeft","block","drive"),new _(24,"technical",!1,"longLeft","longRight","longRight","shortLeft","clear","drop"),new _(25,"technical",!1,"longLeft","shortRight","midRight","shortRight","drop","spin"),new _(26,"technical",!1,"longLeft","midRight","midLeft","shortRight","slice","block"),new _(27,"technical",!1,"shortLeft","longRight","midRight","midLeft","drive","drop"),new _(28,"technical",!1,"longLeft","longRight","longRight","midLeft","defense","defense"),new _(29,"technical",!1,"longLeft","longRight","shortRight","longLeft","drop","clear"),new _(30,"technical",!1,"midLeft","midRight","shortRight","shortLeft","drop","drop"),new _(31,"technical",!1,"midLeft","shortRight","midLeft","longLeft","drive","lift"),new _(32,"technical",!1,"shortLeft","shortRight","midLeft","shortLeft","rush","spin"),new _(33,"technical",!1,"shortLeft","shortRight","longRight","midLeft","lift","drive"),new _(34,"technical",!1,"midLeft","midRight","longLeft","longRight","lob","lob"),new _(35,"technical",!1,"shortLeft","shortRight","midLeft","longRight","rush","lift"),new _(36,"technical",!1,"midLeft","midRight","midLeft","shortLeft","defense","block"),new _(37,"technical",!1,"longRight","shortRight","midRight","longLeft","slice","rush"),new _(38,"technical",!1,"longLeft","midRight","shortRight","midRight","drop","smash"),new _(39,"technical",!1,"longLeft","shortRight","shortRight","longRight","drop","lift"),new _(40,"technical",!1,"longLeft","shortRight","longRight","midRight","clear","drive"),new _(41,"technical",!1,"shortLeft","shortRight","longRight","longLeft","rush","lift"),new _(42,"technical",!1,"midLeft","midRight","midRight","shortLeft","defense","block"),new _(43,"technical",!1,"shortLeft","longLeft","shortLeft","midLeft","spin","slice"),new _(44,"technical",!1,"longRight","midRight","longRight","midLeft","clear","drive"),new _(45,"technical",!1,"shortLeft","midLeft","shortRight","shortLeft","netDrop","block"),new Ue(46,"special",!1,"winPoint"),new Ue(47,"special",!1,"winPoint"),new Ue(48,"special",!1,"winPoint"),new Ue(49,"special",!1,"calledOut"),new Ue(50,"special",!1,"calledOut"),new Ue(51,"special",!1,"joker"),new Ue(52,"special",!1,"serveOut"),new Ue(53,"special",!1,"winningSmash")],En={short_serv:"Service court",long_serv:"Service long",drop:"Amorti",netDrop:"Contre-amorti",spin:"Spin",clear:"Dégagé",lob:"Lob",lift:"Lift",block:"Bloc",smash:"Smash",defense:"Défense",drive:"Mi-court",rush:"Rush",slice:"Slice",attack:"Attaque",serveOut:"Faute de service",winningSmash:"Smash gagnant",winPoint:"Point gagnant",calledOut:"Challenge OUT",joker:"Joker"},lo={winPoint:"Gardez cette carte pour plus tard ou ajoutez-la à votre coup technique. Vous marquez, sauf si l’adversaire joue Challenge OUT.",calledOut:"Contrez un coup accompagné de Point gagnant ou la carte Smash gagnant. Vous devez déjà avoir OUT en main. Vous marquez et prenez le service.",winningSmash:"Sur un dégagé, un lob, un lift, une défense ou un service long, vous marquez sauf si l’adversaire joue Challenge OUT.",serveOut:"Le service adverse finit dans le filet. Vous marquez le point et prenez le service.",joker:"Sur un service ou un coup technique ordinaire, vous imposez un retour technique depuis le mi-court gauche ou droit."};function Bt(e,t,n){const o=En[e];return n===void 0?o:o+(e==="defense"||e==="attack"?" gagnante":" gagnant")}const Po=En,Jt={beginner:{name:"Débutant",detail:"Il renvoie souvent des coups faciles et tente peu de combinaisons."},intermediate:{name:"Intermédiaire",detail:"Il combine ses cartes et garde son Joker en réserve."},expert:{name:"Expert",detail:"Il mémorise les cartes jouées et anticipe vos retours."}};function Dr(e,t){const n=new Set([...e.hand,...e.pile]);let o=e.stock;for(let s=e.history.length-1;s>=0;s--){const i=e.history[s];if(!(i.move!=="point"&&i.move!=="let")){if(i.set!==e.set||!i.played||i.played.length>o)break;for(const r of i.played)n.add(r);o-=i.played.length}}return{unseen:new Set(t.filter(s=>!n.has(s))),unknownStock:o}}function Os(e,t,n){if(!t)return 1;if(n>e-t)return 0;let o=1;for(let s=0;s<n;s++)o*=1-t/(e-s);return o}function Br(e,t){const n=Object.values(e).filter(([l])=>l.move!=="short_serv"&&l.move!=="long_serv"),o=n.map(([l])=>l.id),s=n.flat(),i=new Map(s.map(l=>[l,s.filter(d=>t(l,d))])),r=s.filter(l=>l.move==="calledOut");function a(l){const d=l.moves.filter(f=>f.from),h=d.map(f=>new Set(i.get(f).map(m=>m.id).filter(m=>!l.hand.includes(m))).size),u=Math.max(...h);return d.filter((f,m)=>h[m]===u)}function c(l){const{unseen:d,unknownStock:h}=Dr(l,o),u=new Set(l.hand),f=r.filter(g=>d.has(g.id)).length,m=Os(d.size,f,l.opposingCount),b=l.decisive?0:.1,M=f?m-b:1;let v=-1/0,A={face:l.moves[0]};for(const g of l.moves){if(g.move==="winningSmash"){m>v&&(v=m,A={face:g});continue}const p=i.get(g).filter(I=>d.has(I.id)),y=new Set(p.map(I=>I.id)).size,w=Os(d.size,y,l.opposingCount+Math.min(3,h)),T=p.filter(I=>i.get(I).some(E=>E.id!==g.id&&u.has(E.id))).length/Math.max(1,p.length),R=w+(1-w)*(.18+.48*T)-(g.move==="joker"?b:0);R>v&&(v=R,A={face:g}),g.from&&l.bonus!==void 0&&M>v&&(v=M,A={face:g,bonus:l.bonus})}return A}return(l,d,h)=>{const u=M=>M[Math.floor(h()*M.length)];if(d==="beginner"){const M=h()<.5?a(l):[],v=u(M.length?M:l.moves);return{face:v,bonus:v.from&&h()<.1?l.bonus:void 0}}const f=l.moves.find(M=>M.move==="calledOut"||M.move==="serveOut");if(f)return{face:f};if(d==="expert")return c(l);const m=l.moves.find(M=>M.move==="winningSmash");if(m)return{face:m};const b=l.moves.filter(M=>M.from);return b.length?{face:u(b),bonus:l.bonus}:{face:l.moves[0]}}}const Tn=[5,8,15],jr={5:10,8:15,15:21},Ln=e=>jr[e]??21,Ft=1,$e={shortLeft:"Filet gauche",shortRight:"Filet droit",midLeft:"Mi-court gauche",midRight:"Mi-court droit",longLeft:"Fond gauche",longRight:"Fond droit"},se={};for(const e of di){const t=e.id;"first_shot"in e?se[t]=[{id:t,move:e.first_shot,from:e.first_position,to:e.first_target},{id:t,move:e.second_shot,from:e.second_position,to:e.second_target}]:se[t]=[{id:t,move:e.description}]}function Gn(e){const t=[...e];for(let n=t.length-1;n>0;n--){const o=Math.floor(Math.random()*(n+1));[t[n],t[o]]=[t[o],t[n]]}return t}const Kt=e=>e===0?1:0,Is=e=>e.move==="short_serv"||e.move==="long_serv",Rn=e=>e.winPoint!==void 0||e.move==="winningSmash";function rs(e,t){var n;if(Is(t)||t.move==="winPoint")return!1;if(Rn(e))return t.move==="calledOut";if(e.move==="joker")return!!((n=t.from)!=null&&n.startsWith("mid"));if(!e.to)return!1;switch(t.move){case"serveOut":return Is(e);case"calledOut":return!1;case"joker":return!0;case"winningSmash":return["clear","lob","lift","defense","long_serv"].includes(e.move);default:return t.from===e.to&&Ho(e.move,t.move)}}function On(e,t){return se[t].filter(n=>rs(e.top,n))}function In(e){return e.hands[e.turn].flatMap(t=>On(e,t))}function co(e){return e.hands[e.turn].find(t=>se[t][0].move==="winPoint")}function as(e){return e.phase!=="rally"||co(e)===void 0?[]:In(e).filter(t=>t.from!==void 0)}function ui(e){const t=e.services.shift();e.services.push(t),e.top=se[t][e.scores[e.server]%2===0?1:0],e.turn=Kt(e.server),e.draws=0,e.phase="rally",e.pointReason="",e.history.push({player:e.server,move:e.top.move,from:e.top.from,zone:e.top.to}),Fo(e)}function uo(e=15,t=!1,n=1){const o=t?[9,15,12,16,5,46,51]:[],s=di.filter(c=>c.type!=="serve").map(c=>c.id),i=Gn(s.filter(c=>!o.includes(c))),a={hands:[t?o:i.splice(0,7),i.splice(0,7)],deck:i,services:t?[2,...Gn([1,3,4])]:Gn([1,2,3,4]),pile:[],scores:[0,0],sets:[],goal:e,turn:0,top:se[2][1],draws:0,lets:[Ft,Ft],server:n,phase:"rally",pointReason:"",history:[]};return ui(a),a}function ls(e){return Math.max(0,Math.min(3-e.draws,e.deck.length))}function fo(e){const t=[0,0];for(const[n,o]of e)t[n>o?0:1]++;return t}function en(e){return e.sets.length+(e.phase==="over"||e.phase==="set"?0:1)}function kt(e,t,n){return e>=n&&(e-t>=2||e>=Ln(n))}function eo(e,t,n){e.scores[t]++,e.server=t,e.pointReason=n,e.history.push({player:t,move:"point",score:e.scores.join(" – "),set:e.sets.length+1,played:e.pile}),e.phase="point",kt(e.scores[t],e.scores[Kt(t)],e.goal)&&(e.sets=[...e.sets,e.scores],e.phase=fo(e.sets)[t]===2?"over":"set")}function $r(e,t){e.lets[e.turn]--,e.pointReason=t+" · Let",e.history.push({player:e.turn,move:"let",score:e.scores.join(" – "),set:e.sets.length+1,played:e.pile}),e.phase="let"}function Fo(e){if(!In(e).length){if(Rn(e.top))eo(e,Kt(e.turn),Bt(e.top.move,e.top.from,e.top.winPoint)+" · Aucun Challenge OUT");else if(ls(e)===0){const t=e.draws===3?"Trois pioches sans réponse":"Pioche épuisée";e.lets[e.turn]>0?$r(e,t):eo(e,Kt(e.turn),t)}}}function ks(e,t){for(;e.length<7&&t.length;)e.push(t.shift())}function Vo(e,t){var i,r;if(t.type==="next"&&e.phase==="set"){const a=uo(e.goal,!1,e.server);return{...a,sets:e.sets,history:[...e.history,...a.history]}}const n={...e,scores:[...e.scores],hands:[[...e.hands[0]],[...e.hands[1]]],deck:[...e.deck],services:[...e.services],pile:[...e.pile],history:[...e.history],lets:[...e.lets??[Ft,Ft]]};if(t.type==="next"){if(n.phase!=="point"&&n.phase!=="let")return e;n.deck.push(...Gn(n.pile)),n.pile=[];for(const a of n.hands)ks(a,n.deck);return ui(n),n}if(n.phase!=="rally")return e;const o=n.turn,s=n.hands[o];if(t.type==="draw"){if(In(n).length||!ls(n))return e;s.push(n.deck.shift()),n.draws++,n.history.push({player:o,move:"draw"}),Fo(n)}else if(t.type==="play"){const a=s.indexOf(t.card),c=(i=se[t.card])==null?void 0:i[t.face];if(a===-1||!c||!rs(n.top,c))return e;const l=t.winPoint;if(l!==void 0&&(!s.includes(l)||((r=se[l])==null?void 0:r[0].move)!=="winPoint"||!c.from))return e;switch(s.splice(a,1),n.pile.push(c.id),l!==void 0&&(s.splice(s.indexOf(l),1),n.pile.push(l)),n.top=c.move==="winningSmash"?{...c,smashFrom:e.top.to}:l===void 0?c:{...c,winPoint:l},n.history.push({player:o,move:c.move,from:c.from,zone:c.to,winPoint:l}),ks(s,n.deck),n.turn=Kt(o),n.draws=0,c.move){case"serveOut":eo(n,o,"Faute de service");break;case"calledOut":eo(n,o,"Challenge OUT sur "+Bt(e.top.move,e.top.from,e.top.winPoint).toLowerCase());break;default:Fo(n)}}return n}function jt(e,t){return{type:"play",card:e.id,face:se[e.id].indexOf(e),winPoint:t}}const _r=Br(se,rs);function Gr(e,t="intermediate",n=Math.random){const o=In(e);if(!o.length)return{type:"draw"};const s=e.turn,i=Kt(s),[r,a]=[e.scores[s],e.scores[i]],{face:c,bonus:l}=_r({moves:o,hand:e.hands[s],bonus:co(e),opposingCount:e.hands[i].length,stock:e.deck.length,pile:e.pile,history:e.history,set:en(e),decisive:kt(r+1,a,e.goal)||kt(a+1,r,e.goal)},t,n);return jt(c,l)}function cs(e,t){const n=e.startsWith("short")?.415:e.startsWith("mid")?.254:.093,o=e.endsWith("Left")?.255:.745;return t===0?{x:n,y:o}:{x:1-n,y:1-o}}function qr(e,t){const{x:n,y:o}=cs(e,t);return{x:o*100,y:(1-n)*140}}const Rt=[1,2,3,4,5,6,46,7,8,45,9,10,11,12,49,13,14,15,16,47,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,48,50,52,53,39,40,41,42,43,44,51];let Cs=121419;const Lo=()=>(Cs=Math.imul(Cs,1664525)+1013904223>>>0)/4294967296,Do=(e,t)=>Array.from({length:e},(n,o)=>t(o)).join(""),zr=Do(27,e=>{let t="",n=-892+Math.round(Lo()*306),o=75+e*22;for(;n<2100;){const s=216+Math.round(Lo()*163);t+='<rect x="'+n+'" y="'+o+'" width="'+s+'" height="22" fill="'+["#d39e67","#deae73","#dfb277","#d49e67","#d5a26c","#e0ad71"][Math.floor(Lo()*6)]+'" stroke="#b2855d" stroke-opacity=".62" stroke-width="1"/>',t+='<path d="M'+(n+20)+" "+(o+7)+"q"+s*.2+" -3 "+s*.65+" 1l-"+s*.21+' -.3" fill="none" stroke="#885235" stroke-opacity=".19"/>',n+=s}return t}),Ur=[0,0].map((e,t)=>'<g transform="translate('+(t?63:-63)+' 67)"><rect x="-37" y="-42" width="74" height="92" rx="8" fill="#10232a"/><rect x="-35" y="-42" width="70" height="87" rx="7" fill="#f3e7c7"/><path d="M-35 2h70v37q0 6 -6 6h-58q-6 0 -6 -6Z" fill="#e1d7bc"/><text id="score'+t+'" y="28" font-size="80" font-weight="800" fill="#142f3a">'+e+'</text><path d="M-35 2H35" stroke="#685f4a" opacity=".6" stroke-width="1.8"/><path d="M-18 -47v12M18 -47v12" stroke="#102231" stroke-width="8" stroke-linecap="round"/><path d="M-19 -47v10M17 -47v10" stroke="#a9b5a7" stroke-width="3" stroke-linecap="round"/></g>').join(""),Ns=(e,t)=>{const n=qr(e,t);return[n.x*2.98,n.y*2.94]};function Hs(e){const t=e.map(({from:n,to:o})=>{const[s,i]=Ns(n,0),[r,a]=Ns(o,1),c=n.endsWith("Left")?"#113faa":"#c73335",l=Math.atan2(r-s,i-a)*180/Math.PI;return{path:'<path d="M'+s+" "+i+"L"+r+" "+a+'" fill="none" stroke="'+c+'" stroke-dasharray="8 12" stroke-linecap="round" stroke-width="7.5"/>',ends:'<g transform="translate('+s+" "+i+") rotate("+l+')"><path d="M-25 -14Q-27 21 0 21Q27 21 25 -14" fill="none" stroke="'+c+'" stroke-width="9" stroke-linecap="round"/><circle r="16" stroke="#f6f1d8" stroke-width="3" fill="'+c+'"/></g><g transform="translate('+r+" "+a+") rotate("+l+')" class="whiteBird"><use href="#birdPrint"/></g>'}});return'<rect width="298" height="412" rx="3" fill="#66b67d"/><path d="M0 0H298V412H0ZM23 0V412M275 0V412M0 24H298M0 388H298M149 0V144M149 268V412M0 144H298M0 268H298" stroke="#fffde8" stroke-width="4" fill="none"/><path d="M0 206H298" stroke="#f8f6dd" stroke-dasharray="9 6" stroke-width="5"/><path d="M-3 197V215M301 197V215" stroke-width="7" stroke="#263641"/>'+t.map(n=>n.path).join("")+t.map(n=>n.ends).join("")}const Wr=["shortLeft","midLeft","longLeft","shortRight","midRight","longRight"].map(e=>({from:e,to:e.endsWith("Left")?"midRight":"midLeft"})),nt=e=>Bt(e.move,e.from,e.winPoint),An=e=>[...new Set(se[e].map(nt))].join(" / ");function Qr(e){const t={winPoint:"POINT",winningSmash:"SMASH",calledOut:"OUT !",serveOut:"FAUTE"}[e],n={winPoint:"GAGNANT",winningSmash:"GAGNANT",calledOut:"CHALLENGE",serveOut:"DE SERVICE"}[e],o=`<g transform="translate(152 55) skewY(-15)">
    <path d="M0 0H120V158H0Z" fill="#12172c"/>
    <g fill="none" stroke="#9e9bd7" stroke-width="3">
      ${Do(7,i=>`<path d="M${i*19} 0q${(7-i)*5} 65 0 157"/>`)}
      ${Do(8,i=>`<path d="M0 ${i*19}h120"/>`)}
    </g>
    <path d="M-4 0H123" stroke="#f8f6ff" stroke-width="14"/>
  </g><g class="whiteBird" transform="translate(109 114) rotate(77) scale(2.03)"><use href="#birdPrint"/></g>`;return'<rect width="298" height="412" rx="4" fill="#41876f"/>'+(e==="winPoint"?'<path fill="none" stroke="#f8d182" stroke-width="14" d="M92 57H55Q48 134 133 136M206 57H243Q251 134 165 136"/><path fill="#f3bf52" d="M86 34H212Q210 144 160 148V177H191V192H107V177H139V148Q87 142 86 34Z"/><path d="M104 47H117Q116 111 139 133Q106 119 104 47" fill="#fff1be"/>':e==="winningSmash"?'<path d="M18 45L207 119L139 123L177 156Z" fill="#e05236"/><g transform="translate(193 139) rotate(126) scale(2.5)" class="whiteBird"><use href="#birdPrint"/></g>':e==="serveOut"?o:'<path d="M0 184L298 68" stroke="#fff5da" stroke-width="14"/><circle cx="127" cy="93" r="13" fill="#182f39"/><g class="whiteBird" transform="translate(163 79) rotate(-118) scale(1.86)"><use href="#birdPrint"/></g>')+'<g font-family="Barlow" font-weight="900" font-style="italic" text-anchor="middle" transform="rotate(-6 149 274)"><text x="149" y="280" font-size="80" fill="#fff4d8">'+t+'</text><text x="149" y="341" font-size="56" fill="#ffda82">'+n+"</text></g>"}function Zr(e){const t=se[e],n=t[0],o=t.every(l=>l.move==="smash"),s=n.from?An(e).toUpperCase():n.move==="joker"?"JOKER":"SPÉCIALE",i=n.from?Hs(t):n.move==="joker"?Hs(Wr):Qr(n.move),r=e<=4?"#b5463c":"#795087",a=o?61:Math.min(51,Math.floor(583/s.length));return'<g id="face-'+e+'"><rect y="6" width="360" height="514" rx="15" fill="#a58f73"/><rect width="360" height="514" rx="15" fill="'+r+'"/><rect x="5" y="5" width="350" height="504" rx="11" fill="none" stroke="#f1cbbd" stroke-opacity=".44" stroke-width="2.5"/>'+(o?'<path d="M37 24H70L62 36H79L47 60L52 44H35L44 33H31Z" fill="#ffcc72"/>':"")+'<text x="180" y="'+(39+a*.33)+'" font-family="Barlow" font-size="'+a+'" font-weight="'+(o?900:800)+'" font-style="'+(o?"italic":"normal")+'" text-anchor="middle" fill="'+(n.from?"#fff3d4":"#ffdc8d")+'">'+s+'</text><g transform="translate(31 77)">'+i+'</g><rect width="360" height="514" rx="15" fill="url(#paper)" opacity=".07"/></g>'}function Yr(e){const n={paper:'<pattern id="paper" patternUnits="userSpaceOnUse" width="192" height="192"><image href="'+Fr+'" width="192" height="192"/></pattern><image id="birdPrint" x="-35" y="-35" width="70" height="70" href="'+Vr+'"/>',faces:Rt.map(Zr).join(""),hall:Nr.replace("@@PLANKS@@",zr),desk:Hr,head:Pr.replace("@@SCORES@@",Ur)};e.innerHTML=Cr.replace(/@@(\w+)@@/g,(o,s)=>n[s])}const Ke=(e,t,n)=>e+(t-e)*n;function ds(e){return e=Math.max(0,Math.min(1,e)),e*e*(3-2*e)}function Xr(e,t,n,o,s){const i=ds(Math.hypot(t,n)/(180*e.scale)),r=Math.tanh(t/(500*e.scale)),a=s?0:i;return{pose:{x:e.x+t,y:e.y+n-(o?148*i:14*a)*e.scale,scale:e.scale,angle:Ke(e.angle,-2.5*r,a),pitch:-9*a,yaw:12*r*a},lift:a}}function Jr(e,t,n,o){const s=ds(o),i=4*s*(1-s)*n,r=Math.tanh((t.x-e.x)/300);return{pose:{x:Ke(e.x,t.x,s),y:Ke(e.y,t.y,s)-36*i,scale:Ke(e.scale,t.scale,s),angle:Ke(e.angle,t.angle,s)+4*i*r,pitch:e.pitch*(1-s)+6*i,yaw:e.yaw*(1-s)-14*i*r},lift:n*(1-s)}}function Kr(e,t,n,o,s){const r=Math.abs(t.y-e.y)>160*e.scale?0:.16*o/Math.max(1,s-1),a=ds((n-r)/(1-r)),c=4*a*(1-a)*Math.tanh((t.x-e.x)/160);return{x:Ke(e.x,t.x,a),y:Ke(e.y,t.y,a)-9*Math.abs(c),scale:Ke(e.scale,t.scale,a),angle:Ke(e.angle,t.angle,a)+1.65*c}}const{lerp:xe,smoothstep:Ee}=Ne,St=Math.PI/180,dt=.063,ea=360;function ta(e,t,n,o){const{x:s,y:i,z:r}=t.position,a=o/(n.position.z-r),c=a*dt*t.scale.x/ea;e.makeRotationFromQuaternion(t.quaternion);const l=e.elements;for(const d of[0,4,8]){const h=d===4?-c:c;l[d]*=h,l[d+1]*=-h,l[d+2]*=h,l[d+3]=-l[d+2]/o}return e.setPosition(s*a,-i*a,0),e}const na=1.96,Bo=.4,Ps=1.52+Bo;function oa(){const e=t=>Array.from({length:7},(n,o)=>({x:800+(o-3)*(t?77:160),y:t?60:825,width:t?68:144,angle:(o-3)*(t?-1.35:1.04),kind:t?"rival":"hand",index:o}));return[...e(!0),...e(!1),{kind:"deck",x:1500,y:380,width:137,angle:6},{kind:"serve",x:100,y:380,width:151,angle:-3.5}]}function sa(e=oa(),t=1600,n=1e3,o=!1){const s=new ts,i=new ni(43,t/n,.005,5),r=e.map(h=>{const u=new ns;return u.name=h.kind+(h.index??""),s.add(u),u});let a;function c(h,u,f,m=u/2){i.aspect=h/u,i.updateProjectionMatrix();const b=u/(2*Math.tan(i.fov*St/2)),M=f.find(v=>v.kind==="hand").width/dt;a={w:h,h:u,slots:f,netY:m,focal:b,unit:M,distance:b/M}}c(t,n,e);function l(h){const{w:u,h:f,slots:m,netY:b,unit:M,distance:v}=a,A=Ne.clamp((h-.46)/Bo,0,1),g=h-A*Bo;i.position.z=i.focus=v,r.forEach((p,y)=>{const{kind:w,index:x,angle:T,x:R,y:I,width:E,hidden:C}=m[y],O=x!==void 0,F=w==="serve",H=w==="rival"?-1:1,V=O?(x-3)/3:F?-1:1,D=y/r.length,j=y%2?1:-1,G=Ee(A,0,.4)-Ee(A,.4+D*.27,.71+D*.29),z=O?(H>0?x:6-x)*.024:0,X=Ee(g,z*.55,.38+z*.52),U=O?.46+z:F?.79:.54,J=O?(H>0?1.29:1.16)+z:F?1.5:1.18,Y=Ee(g,U,J),te=X-Y,he=Math.sin(Math.PI*Y),qe=Math.sin(Math.PI*X),Ye=F||w==="hand"&&!C?Ee(g,U+.12,J-.1):0,ln=O?Math.min(u*(u<f?.1:.19),f*.34)*V:0,S=te*(.025+D*.012)+qe*.033+he*(.035+.016*D)+G*.012,P=Math.min(u,f)*(O?-H*(.07-V**2*.08):-.08),B=(1-S/v)/M;p.position.set(((R-u/2)*(1-te)+ln*he)*B+te*(D-.5)*.006+j*G*dt*.77,(f/2-xe(I,b,te)+P*he)*B,S),p.scale.setScalar(xe(E/(dt*M),1.13,te)),p.rotation.set(H*(qe*24-he*20)*St,Math.PI*Ye+(V*(he*24-qe*14)+j*G*15)*St,(xe(-T,-9+12*D,te)+V*(qe*18-he*23)-j*G*10)*St,"ZXY"),p.userData.lift=te+he*.3})}function d(h){const{w:u,h:f,slots:m,focal:b,unit:M,distance:v}=a,A=Math.min(u,f),g=Math.min(u*.55,f*.414),p=Ee(h,.12,1.5),y=Ee(h,0,.32),w=b*dt/g+.035;i.position.z=xe(w,v,p),i.focus=xe(b*dt/g,v,Ee(h,.45,1.78)),r.forEach((x,T)=>{const R=m[T],{kind:I,index:E}=R,C=I==="rival",O=I==="serve",F=C||I==="hand",H=F?(E-3)/3:O?-1:1,V=C?-1:1,D=r.length-1-T,j=F?(C?6-E:E)*.041:0,G=F?(C?1.245:1.472)+j:O?1.905:1.41,z=F?.13+j*.56:O?.33:.31,X=F?.735+j*.44:O?.99:.78,U=Ee(h,z,X),J=Ee(h,X-.092,G),Y=Math.sin(Math.PI*Ee(h,z,G)),te=Math.sin(Math.PI*2*(h-z)/(G-z))*Y,he=Math.sin(Math.PI*Ee(h,G-.078,G+.048)),qe=O?Ee(h,1.015,1.443):I==="hand"&&!R.hidden?Ee(h,.747+j,1.199+j):0,Ye=F?.5+H*.329+V*(.029+.011*Math.cos(E*3)):O?.45:.855,ln=F?.47+V*(.251-.077*H**2+.029*Math.cos(E*2.45)):O?.458:.457,S=F?Math.sin(2.4*E+V):0,P=A*te,B=xe(xe(u*.5+A*(.037*(1-y)-.0016*D),u*Ye,U),R.x,J)+P*(F?.061*V:-.048)+A*(O?-.092:.018*S)*Math.sin(J*Math.PI),re=xe(xe(f*.5+A*(.074*(1-y)+.0021*D),f*ln,U),R.y,J)+P*(F?.036*S:.029)-A*(O?.104:.013)*Math.sin(J*Math.PI)-he*R.width*.017,Se=F?Math.min(u*.139,f*.189)*(1+.17*S):A*(O?.234:.157),be=g*(.84+.16*y)/(1+D*.008),Xe=xe(xe(be,Se,U),R.width,J)*(1+.022*he),xs=xe(1,R.width/(M*dt),J),To=b*dt*xs/Xe;x.position.set((B-u/2)*To/b,(f/2-re)*To/b,i.position.z-To),x.scale.setScalar(xs);const mr=F?-H*32-V*16+9*S:O?9:-21,gr=xe(xe(-13+19*y+D*.55,mr,U),-R.angle,J),yr=(-18+24*y)*(1-U)+Y*(F?20*V+12*S:-8),br=(24-33*y)*(1-U)+Y*(F?-H*37+19*S:O?-9:32);x.rotation.set(yr*St,br*St+qe*Math.PI,(gr+te*(F?34:-13))*St,"ZXY"),x.userData.lift=1-J})}return{scene:s,camera:i,items:r,at:o?l:d,resize:c,duration:o?Ps:na,fps:60,keys:o?[0,.21,.45,.62,.74,.86,1.18,1.48,1.75,Ps]:[0,.24,.46,.74,.98,1.22,1.52,1.78,1.96]}}function ia(e,t,n,o){const s=e===1?"Premier set":"Deuxième set",i=t==="Vous"?"vous":t==="Ordinateur"?"l’ordinateur":/^Joueur [12]$/.test(t)?"le "+t.toLowerCase():t;return{set:s,who:i,title:s+" remporté par "+i,points:[n[o],n[1-o]]}}const We=(e,t,n)=>{const o=Math.min(1,Math.max(0,(e-t)/(n-t)));return o*o*(3-2*o)};function ra(e,t,n,o,s=!1){const i=document.createElement("div");i.id="setBanner",i.setAttribute("role","status"),i.innerHTML=`<div class="setRibbon">
    <div class="setHeading"><strong></strong> <span>remporté par</span></div>
    <div class="setLine"><strong></strong><b></b><b></b></div>
  </div>`;const r=i.firstElementChild,[a,c]=r.children,[l,d,h]=c.children;a.firstElementChild.textContent=t.set,l.textContent=t.who,d.textContent=t.points[0],h.textContent=t.points[1],i.setAttribute("aria-label",t.title+", "+t.points.join(" à ")),e.inert=!0,e.after(i);let u=!1;function f(b){const M=We(b,.865,1),v=We(b,0,.155),A=We(b,.075,.26),g=We(b,.19,.32);i.style.opacity=1-M,a.style.opacity=v,a.style.transform=`translateX(${-12*(1-v)+8*M}%)`,c.style.clipPath=`inset(0 ${100*(1-A)}% 0 ${100*M}%)`,c.style.transform=`translateX(${6*(1-A)}%) skewX(-9deg)`;for(const p of[d,h])p.style.transform=`translateY(${100*(1-g)}%)`;!s&&!u&&b>=.08&&(u=!0,n("paper",{rate:.76,pan:-.15}))}function m(b=!1){i.remove(),e.inert=!1,b||o()}return s?(f(.5),{ms:2e3,finish:m}):(f(0),{ms:2460,render:f,finish:m})}function aa(e){return We(e,-.27,.01)*(1-We(e,.66,.93))}function la(e,t,n,o){const s=document.createElement("div");s.id="moneytime",s.setAttribute("role","status"),s.innerHTML=`<div class="moneyBoard">
    <div class="tieScore"><b>${t[0]}</b><span>Égalité</span><b>${t[1]}</b></div>
    <strong>Money<em>time</em></strong>
    <div class="tieRule">Deux points d’écart pour gagner</div>
  </div>`,s.setAttribute("aria-label","Égalité "+t.join(" à ")+". Moneytime. Deux points d’écart pour gagner.");const[i,r,a]=s.firstElementChild.children;e.inert=!0,e.after(s);function c(d){const h=We(d,0,.13),u=We(d,.055,.22),f=We(d,.16,.3),m=We(d,.87,1);s.style.opacity=h*(1-m),i.style.transform=`translateY(${-60*(1-h)}%)`,r.style.transform=`scale(${.77+.23*u+.06*Math.sin(u*Math.PI)})`,r.style.opacity=u,a.style.transform=`translateY(${45*(1-f)}%)`,a.style.opacity=f}function l(d=!1){s.remove(),e.inert=!1,d||o()}return c(n?.5:0),{ms:n?1800:2540,render:n?void 0:c,finish:l}}const Ct=e=>document.getElementById(e);function Fs(e){function t(n,o,s,i,r){const{a,b:c,e:l,f:d}=n.getScreenCTM();return{kind:o,index:r,face:i,hidden:!i,x:l,y:d,width:s*Math.hypot(a,c),angle:Math.atan2(c,a)*180/Math.PI}}return[...Array.from(Ct("rivalHand").children,(n,o)=>t(n,"rival",208*1.73,null,o)),...Array.from(Ct("hand").children,(n,o)=>t(n,"hand",360,n.dataset.id,o)),t(Ct("stackTop"),"deck",208),t(Ct("playedCard"),"serve",360,e)]}function fi(e){const t=document.createElement("div");t.className="dealPaper",t.dataset.slot=e.kind;const n='<svg viewBox="-104 -150 208 300"><use href="#newBack"/></svg>',o=e.face?'<svg viewBox="0 0 360 520"><use href="#face-'+e.face+'"/></svg>':n,s=r=>"<div>"+r+'<span class="foil"></span><span class="tint"></span></div>',i=e.kind==="moving"?2:4;return t.innerHTML=s(n)+s(o)+"<i></i>".repeat(i),{paper:t,foil:t.querySelectorAll(".foil"),tint:t.querySelectorAll(".tint")}}function ca(e,t,n,o,s=""){const i=!!s,r=Fs(t),a=Ct("deck"),c=Ct("previous"),l=sa(r,innerWidth,innerHeight,i),d=document.createElement("div");d.id="deal",d.setAttribute("aria-hidden","true");const h=document.createElement("div");h.className=i?"dealCourt":"dealGym",d.prepend(h);const u=r.map(fi);for(const{paper:E}of u)d.append(E);e.append(d);const f=new os;let m;const b=new pt,M=new pt,v=new pt(-.44,.6,.9).normalize(),A=i?[[.05,"hand0",.86],[.18,"rival1",.96],[.42,"deck",.75],[.57,"rival6",1.11],[.67,"rival5",1.38],[.75,"hand3",1.24],[.84,"serve",.92],[1.01,"rival6",1.11],[1.18,"hand2",1.02],[1.41,"hand5",1.16],[1.65,"hand6",1.24],[1.82,"serve",.94]]:[[.035,"serve",.73],[.185,"deck",.86],[.36,"hand0",.95],[.51,"rival6",1.09],[.765,"rival1",.84],[.924,"hand0",1.07],[1.104,"hand4",1.19],[1.274,"rival2",.96],[1.415,"deck",1.14],[1.535,"hand3",1.27],[1.665,"hand6",1.17],[1.825,"serve",.91]],g=new pt;let p=0;const y=l.duration+(i?.93:0);let w,x=!1;i&&(w=document.createElement("strong"),w.id="newSet",w.textContent=s,w.setAttribute("role","status"),e.after(w));function T(E=Fs(t)){x=!1;const C=Ct("courtBounds").getBoundingClientRect();w&&(w.style.top=C.top+C.height/2+"px"),l.resize(innerWidth,innerHeight,E,C.top+C.height/2),m=l.camera.projectionMatrix.elements[5]*innerHeight/2}function R(E){const C=E*y,O=Math.min(l.duration,C),F=O/l.duration;if(w){const V=aa(C-l.duration);if(w.style.opacity=V,w.style.transform=`translate(-50%, -50%) skewX(-9deg) scale(${.9+V*.1})`,x)return;x=O===l.duration}l.at(O);const H=Ne.smoothstep(O,.38,1.49);a.style.opacity=i?Ne.smoothstep(O,1.5,1.66):Ne.smoothstep(O,1.31,1.55),c.style.opacity=Ne.smoothstep(O,l.duration-.2,l.duration),h.style.opacity=i?.42*Math.sin(Math.PI*F):1-H,i||(h.style.transform="scale("+(1.04+.14*H)+")");for(const[V,D]of l.items.entries()){const{foil:j,tint:G,paper:z}=u[V];b.set(0,0,1).applyQuaternion(D.quaternion);const X=b.dot(M.subVectors(l.camera.position,D.position))<0;z.classList.toggle("faceUp",X),X&&b.negate();const U=b.dot(v),J=D.userData.lift,Y=(Math.max(0,U)**9*.55*J).toFixed(3),te=r[V],he=te.kind==="hand"&&te.face?.46*Ne.smoothstep(O,l.duration-.38,l.duration):0,qe=(Math.max(0,.66-U)*.44*J+he).toFixed(3),Ye=X?1:0;j[Ye].style.opacity=Y,G[Ye].style.opacity=qe,ta(f,D,l.camera,m),z.style.transform=`matrix3d(${f.elements.join(",")})`}if(p<A.length&&O>=A[p][0]){const[,V,D]=A[p++],j=l.scene.getObjectByName(V);l.camera.updateMatrixWorld();const G=g.copy(j.position).project(l.camera).x*.66;n("paper",{pan:G,rate:D})}}function I(E=!1){w==null||w.remove(),d.remove(),a.style.removeProperty("opacity"),c.style.removeProperty("opacity"),e.inert=!1,E||o()}return e.inert=!0,T(r),R(0),{render:R,resize:T,finish:I,ms:y*1e3}}const{lerp:cn,smoothstep:Vs,DEG2RAD:Ao}=Ne,yn=.79;function da(e,t,n,o,s,i=1){const r=Math.min(1,n/yn),a=Vs(r,0,1),c=4*r*(1-r),l=s?(1-r*r)*cn(i,1,a):c,d=(n-yn)/(1-yn),h=d<=0?1:(1-d)**2*Math.cos(5.2*d),u=Math.sin(Math.PI*r)*(s?.55:1);return{pose:{x:cn(e.x,t.x,a)-(o?74:32)*c+5*a*h,y:cn(e.y,t.y,a)-(o?8:54)*c-4*a*h,angle:cn(e.angle,t.angle,a)-u*(o?7:12)+2.4*a*h,scale:cn(e.scale,t.scale,a),pitch:(e.pitch||0)*(1-a)+u*(o?-18:19)+7*a*h,yaw:(e.yaw||0)*(1-a)+29*Math.sin(2*Math.PI*r)*u-5*a*h},lift:l,flip:o?Vs(n,.05,.55):1}}function ua(){const e=new oi,t=new os,n=1540;return(o,s,i,r,a)=>{const{x:c,y:l,angle:d,scale:h,pitch:u=-10*s,yaw:f=0}=o;e.set(u*Ao,f*Ao-i*Math.PI,d*Ao,"ZXY"),t.makeRotationFromEuler(e);const m=t.elements,b=c-800,M=l-a+3*h,A=h*(Math.abs(m[2])*180+Math.abs(m[6])*260)+s*184,g=1-A/n,p=h*r,y=j=>m[j+2]-(m[j]*b+m[j+1]*M)/n,w=y(8)<0,x=w?-1:1,T=y(0)>0?180:-180,R=y(4)>0?260:-260,I=x*m[8],E=x*m[9],C=x*m[10],O=-.37*I-.46*E+.806*C,F=Math.max(0,O),H=(I+b/n*.4)*.82-E*.46,V=[p*(m[0]+.24*m[2]),p*(m[1]+.34*m[2]),p*(m[4]+.24*m[6]),p*(m[5]+.34*m[6]),(b+.24*A)*r,(M+.34*A+6)*r];for(const j of[0,4,8])m[j]=(m[j]+b*m[j+2]/n)*p/g,m[j+1]=(m[j+1]+M*m[j+2]/n)*p/g;function D(j,G,z,X,U=1){const J=b*r+X*m[z],Y=M*r+X*m[z+1];return`matrix(${U*m[j]},${U*m[j+1]},${m[G]},${m[G+1]},${J},${Y})`}return{transform:D(0,4,8,x*3,x),longEdge:D(8,4,0,T),shortEdge:D(0,8,4,R),shadow:`matrix(${V.join(",")})`,faceUp:w,reflection:s*(.22+.59*F**5),sweep:312*H,shade:s*.34*(1-F)}}}function fa(){const e=document.createElement("div");e.id="cardMotion",e.setAttribute("aria-hidden","true"),document.getElementById("cardMotion").replaceWith(e);const t=new Map;let n,o;function s({boardWidth:c,baseHeight:l}){n=Math.min(innerWidth/c,innerHeight/l),o=l/2}function i(c){const{paper:l,foil:d,tint:h}=fi({kind:"moving",face:c}),u=document.createElement("div");u.className="cardCast",e.append(u,l);const[f,m]=l.querySelectorAll("i"),b=ua();return(M,v,A=1)=>{const g=b(M,v,A,n,o),p=g.faceUp?1:0;l.classList.toggle("faceUp",g.faceUp),l.children[p].style.transform=g.transform,f.style.transform=g.longEdge,m.style.transform=g.shortEdge,u.style.transform=g.shadow,u.style.opacity=.52-.32*v,d[p].style.transform=`translateX(${g.sweep}px)`,d[p].style.opacity=g.reflection,h[p].style.opacity=g.shade}}function r(c,l){let d=t.get(c);if(!d){d=document.createElement("div"),d.className="slidingCard";const v=c.dataset.id;d.innerHTML=v?`<svg viewBox="0 0 360 520"><use href="#face-${v}"/><rect width="360" height="514" rx="20" fill="#02142b" opacity=".46"/></svg>`:'<svg viewBox="-104 -150 208 300"><use href="#newBack"/></svg>',e.insertBefore(d,e.querySelector(".cardCast")),t.set(c,d),c.style.visibility="hidden"}const{x:h,y:u,angle:f,scale:m}=l,b=(h-800)*n,M=(u-o+(c.dataset.id?3*m:0))*n;d.style.transform=`translate3d(${b}px,${M}px,0) rotate(${f}deg) scale(${m*n})`}function a(){for(const c of t.keys())c.style.removeProperty("visibility");t.clear()}return{resize:s,slide:r,clear:a,sprite:i,placement:da,handPose:Kr}}const{clamp:Ds,smoothstep:ha}=Ne,dn=Math.PI,mt=.042,pa=.0038,fn=.12,bn=1.64,qn=2.03;function ma(e,t=crypto.getRandomValues(new Uint8Array(1))[0]){const n=t&1;return{face:n,server:n===e?0:1}}const jo=({picker:e,seat:t,choice:n})=>e===t?n:1-n;function Bs(e,t,n){const o=t?1:-1,s=Ds((e-fn)/(bn-fn),0,1),i=Ds((e-bn)/(qn-bn),0,1),r=4*s*(1-s),a=e<fn?Math.sin(dn*Math.max(e/fn,0)):0,c=Math.sin(i*3*dn)*(1-i)**2,l=1+.34*r+.23*ha(s,0,1)-.045*a,d=s+.048*Math.sin(2*dn*s),u=dn*(t+(n===t?8:9)*d)-.17+.12*s+.28*c,f=o*(-.33*(1-s)+.38*r*Math.sin(3*dn*s)+.17*c),m=o*(.075*(1-s)-.3*r+.04*c),b=new os().makeRotationFromEuler(new oi(u,f,m,"ZYX")),M=mt*(.8*r+.09*Math.abs(c)-.04*a);return{rotation:b,zoom:l,lift:M,x:mt*o*.64*(1-s),y:-M+mt*.045*s}}const zn=Math.PI,kn=2*zn,hi=240,ga=[["#cf9bff","#914aec","#5927b6","#351171","#1d0b48"],["#ffd193","#ff912f","#dc500f","#942810","#561508"]];function hn(e,t){return t.forEach((n,o)=>e.addColorStop(o/(t.length-1),n)),e}function at(e,t,n){e.fillStyle=n,e.beginPath(),e.arc(0,0,t,0,kn),e.fill()}function ya(e,t,n){const o=[...document.querySelectorAll("#bc-crest path")].map(s=>new Path2D(s.getAttribute("d")));e.save(),e.rotate(.7),e.translate(0,15),e.scale(1.48,1.48);for(const[s,i]of o.entries())e.fillStyle=s===4?n:t,e.fill(i);e.restore()}function ba(e,t){e.save(),e.rotate(.67),e.translate(0,-49),e.lineCap="round",e.strokeStyle=e.fillStyle=t,e.lineWidth=10,e.beginPath(),e.moveTo(0,71),e.lineTo(0,177),e.stroke(),e.fill(new Path2D("M-16 70H16L5 92H-5Z M-9 123H9L14 183Q0 189-14 183Z")),e.lineWidth=16,e.beginPath(),e.ellipse(0,0,60,75,0,0,kn),e.stroke(),e.clip(),e.lineWidth=4,e.beginPath();for(let n=-70;n<=70;n+=14)e.moveTo(n,-80),e.lineTo(n,80),e.moveTo(-65,n),e.lineTo(65,n);e.stroke(),e.restore()}function va(e,t,n,o){e.fillStyle=n,e.font="850 31px Outfit, sans-serif",e.textAlign="center";const s="BADMINTONCARD",i=[...s].map(a=>e.measureText(a).width+4),r=i.reduce((a,c)=>a+c)/412;e.save(),e.rotate(-r);for(const[a,c]of[...s].entries()){const l=i[a]/412;e.rotate(l),e.fillText(c,0,-195),e.rotate(l)}e.restore(),e.strokeStyle=n,e.lineWidth=4;for(const a of[-1,1])e.save(),e.scale(a,1),e.beginPath(),e.arc(0,0,205,-.57,1.3),e.stroke(),e.restore();e.fill(new Path2D("M0 191L11 205L0 219L-11 205Z M18 195L37 192L24 211H14Z M-18 195L-37 192L-24 211H-14Z")),t?ba(e,n):ya(e,n,o)}function wa(e){const t=document.createElement("canvas");t.width=t.height=768;const n=t.getContext("2d");n.translate(384,384),n.scale(1.6,1.6);const[o,s,i,r,a]=ga[e],c=hn(n.createLinearGradient(-115,-195,91,220),["#ffffff","#b6b5d8","#777690","#efeafc","#9795ac","#ffffff"]),l=hn(n.createLinearGradient(-55,-196,86,220),[s,i,r]);at(n,240,"#292338"),at(n,238,c),at(n,227,a),at(n,224,l),at(n,186,a),at(n,183,c),at(n,179,r),at(n,173,hn(n.createRadialGradient(-60,-125,0,12,4,202),[o,s,i,r])),n.save(),n.beginPath(),n.arc(0,0,173,0,kn),n.clip(),n.rotate(-.49),n.strokeStyle="#ffffff22",n.lineWidth=3,n.stroke(new Path2D("M-140-174V174 M-123-170V174 M123-175V174 M140-174V174 M-180-104H180 M-180 104H180 M0-170V-104 M0 104V175")),n.restore();const d=hn(n.createLinearGradient(-24,-127,43,107),["#fff","#e3e3fa","#fff","#b1b2d8","#faf7ff"]);for(const[h,u]of[[7,a],[4,"#88839f"],[0,d]])n.save(),n.translate(0,h),va(n,e,u,a),n.restore();return t}function Ma(e,t,n,o,s,i){e.save(),e.rotate(Math.atan2(n,t)-zn/2);const r=hi,a=r*o;e.beginPath(),e.ellipse(0,s,r,a,0,0,zn),e.ellipse(0,-s,r,a,0,zn,0,!0),e.closePath(),e.fillStyle=hn(e.createLinearGradient(-r,0,r,0),["#3b3151","#a8a4c7","#fafbff","#8683a5","#4b4561","#b2acc9","#534868"]),e.fill(),e.clip();for(let c=0;c<104;c++){const l=c/104*kn+i,d=Math.cos(l);if(d<.05)continue;const h=r*Math.sin(l),u=a*d;e.fillStyle="#17172d8c",e.fillRect(h,u-s*.83,5*d,s*1.66),e.fillStyle="#ffffffaf",e.fillRect(h+5*d,u-s*.83,2*d,s*1.66)}e.restore()}function js(e,t,n){const o=e.getContext("2d"),s=n.rotation.elements,i=s[10]<0?-1:1,r=s[8]*i,a=s[9]*i,c=Math.abs(s[10]),l=hi*pa/mt;o.clearRect(0,0,e.width,e.height),o.save(),o.translate(e.width/2,e.height/2),o.scale(e.width/504,e.height/504),c<.999&&Ma(o,-r,-a,c,l*Math.hypot(r,a),Math.atan2(s[2],s[6])),o.transform(s[0],s[1],i*s[4],i*s[5],r*l,a*l),o.drawImage(t[i===1?0:1],-240,-240,480,480),o.beginPath(),o.arc(0,0,238,0,kn),o.clip();const d=(r+a*.65)*295,h=o.createLinearGradient(-280+d,-143,280+d,143);h.addColorStop(0,"#fff0"),h.addColorStop(.36,"#ffffff08"),h.addColorStop(.49,"#ffffff4a"),h.addColorStop(.5,"#ffffff0d"),h.addColorStop(.73,"#fff0"),h.addColorStop(1,"#1b0c391c"),o.fillStyle=h,o.fillRect(-240,-240,480,480),o.restore()}const Gt=["Violet","Orange"];function pi({duo:e,reduced:t,cue:n,online:o,choose:s,leave:i},r){const a=document.createElement("dialog");a.id="toss",a.setAttribute("aria-labelledby","tossTitle"),a.setAttribute("aria-describedby","tossHint"),a.innerHTML=`
    <button class="leaveToss" aria-label="Retour">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 5L19 19M5 19L19 5"/></svg>
    </button>
    <div class="tossTitle" role="status" aria-atomic="true">
      <div>Tirage au sort</div>
      <h2 id="tossTitle">Qui sert en premier ?</h2>
      <p id="tossHint"></p>
    </div>
    <div class="tokens"></div>
    <div class="tossReadout"></div>`;const c=a.querySelector("h2"),l=a.querySelector("p"),d=a.querySelector(".leaveToss"),h=a.querySelector(".tokens"),u=a.querySelector(".tossReadout");l.textContent=e?"Joueur 1, choisissez une couleur. Si elle sort, vous servez.":"Choisissez une couleur. Si elle sort, vous servez.";const f=Gt.map((v,A)=>wa(A)),m=Gt.map((v,A)=>{const g=document.createElement("button");return g.className="tokenPick",g.dataset.side=A,g.innerHTML='<i></i><canvas width="640" height="640" aria-hidden="true"></canvas><span></span>',g.querySelector("span").textContent=v,g.setAttribute("aria-label",v+(A?" · Raquette":" · Volant")),js(g.querySelector("canvas"),f,Bs(0,A,A)),g.onclick=async()=>{if(!o)return M(A);for(const p of m)p.disabled=!0;if(await s(A),!a.dataset.state&&a.open)for(const p of m)p.disabled=!1},h.append(g),g});document.body.append(a),a.showModal(),a.focus({preventScroll:!0});function b(){a.close(),a.remove()}if(d.onclick=b,a.oncancel=v=>{v.preventDefault(),!o&&!a.dataset.state&&b()},o){const v=o.seat?o.host:o.guest,A=o.picker===o.seat;if(c.textContent=A?"Choisissez votre couleur":v+" choisit sa couleur",l.textContent=A?v+" recevra l’autre couleur. La face tirée donne le service.":"Vous recevrez l’autre couleur. La face tirée donne le service.",!A)for(const g of m)g.disabled=!0;return a.classList.toggle("awaitColor",!A),d.setAttribute("aria-label","Quitter le match"),d.onclick=()=>{d.textContent="Confirmer le départ",d.onclick=i},{close:b,reveal(g){o=g,a.classList.remove("awaitColor"),M(g.choice)}}}function M(v){if(a.dataset.state)return;const{face:A,server:g}=o?{face:o.face,server:o.game.server}:ma(v);a.dataset.state="air",d.hidden=!0;for(const E of m)E.disabled=!0;a.focus({preventScroll:!0});const p=m[v];p.classList.add("picked");const y=p.querySelector("canvas"),w=p.querySelector("i");u.textContent=o?"Vous · "+Gt[jo(o)]+"   /   "+(o.seat?o.host:o.guest)+" · "+Gt[1-jo(o)]:(e?"Joueur 1":"Votre choix")+" · "+Gt[v];let x=t?qn:0,T=performance.now();const R=[[fn,"flip"],[bn,"land"],[bn+.13,"rock"]];function I(E){if(!a.open)return;const C=document.hidden?0:Math.min(.08,(E-T)/1e3);if(T=E,x+=Math.max(C,0),!t&&R.length&&x>=R[0][0]&&n(R.shift()[1]),a.dataset.state==="air"){const O=Bs(x,v,A),F=100*(O.x/mt+(v?-.64:.64));if(js(y,f,O),y.style.transform=`translate3d(${F}%, ${100*O.y/mt}%, 0) scale(${O.zoom})`,w.style.transform=`translateX(${F}%) scale(${O.zoom+O.lift/mt})`,w.style.opacity=Math.max(.14,1-O.lift/mt),x>=qn){const H=e?"Le joueur "+(g+1)+" sert":g?"L’ordinateur sert":"Vous servez !";if(c.textContent=H,l.textContent=e?"Le joueur "+(2-g)+" reçoit le service.":g?"À vous de jouer le retour.":"L’ordinateur joue le retour.",o){const V=o.seat?o.host:o.guest;c.textContent=g?V+" sert":"Vous servez !",l.textContent=g?"À vous de jouer le retour.":V+" joue le retour."}u.textContent=Gt[A],u.dataset.side=A,a.dataset.state="result",t&&n("land")}}x<qn+1.8?requestAnimationFrame(I):(b(),r(g,o,v))}I(T)}}const Zt={serve:950,think:1250,draw:800,place:620,read:700,still:900},Ta=1.25,pn=Math.PI*2,{sin:vn,cos:to}=Math;function La(){const e=[],t=[],n=[],o=[[16,.3],[18,1.9],[21,3.8],[26,5],[38,6.1],[52,7.15],[62,7.55],[65,7.2],[67.5,6.1],[69.7,4.3],[71.2,2.1],[72,.16]],s=[-1,-.75,-.5,-.25,-.07,0,.07,.25,.5,.75,1];for(let a=0;a<16;a++)for(const[c,[l,d]]of o.entries()){const h=a*pn/16+l*.0016;for(const[u,f]of s.entries()){const m=d*f,b=9.7+(l-7)*.342+m*.215-1.22*f*f+.32*(1-Math.min(1,Math.abs(f)*12)),M=e.length/3,v=M-s.length;e.push(b*vn(h)+m*to(h),l+.32*vn(a*4.85),b*to(h)-m*vn(h)),t.push((f+1)*.5,l/72),c&&u&&n.push(v-1,v,M,M,M-1,v-1)}}const i=new Lr;i.setAttribute("position",new Es(e,3)),i.setAttribute("uv",new Es(t,2)),i.setIndex(n),i.computeVertexNormals();const r=new Kn({color:16251903,roughness:.61,side:si});return r.onBeforeCompile=a=>{a.vertexShader=`varying vec2 vane;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vane=uv;`),a.fragmentShader=`varying vec2 vane;
`+a.fragmentShader.replace("#include <color_fragment>",`
      float edge = abs(vane.x*2.0-1.0);
      float barbs = 6.28318 * (vane.y*71.0-edge*5.7-edge*edge);
      float grooves = (0.075*sin(barbs)+0.024*cos(1.97*barbs))*(1.0-smoothstep(0.5,3.8,fwidth(barbs)));
      vec3 shade = mix(vec3(0.44,0.55,0.68), vec3(0.92,0.97,1.0),smoothstep(0.22,0.66,vane.y));
      shade *= 1.0 - 0.22*smoothstep(0.63,1.0,1.0-vane.x) + grooves;
      diffuseColor.rgb *= mix(vec3(1.05),shade,smoothstep(0.02,0.07,edge));
    `)},new wt(i,r)}function Aa(e){const t=new ns;t.name="Volant",t.scale.setScalar(.001);const n=(u,f=.43)=>new Kn({color:u,roughness:f}),o=n(16775658,.69),s=n(2235451,.32),i=n(10048498,.28),r=n(15002098);o.bumpMap=e,o.bumpScale=13e-5;function a(u,f){t.add(new wt(new Tr(u.map(m=>new ss(...m)),96),f))}const c=Array.from({length:33},(u,f)=>[13*to((f-32)*pn/128),13*vn((f-32)*pn/128)]);a([...c,[13,1.6],[12.95,2],[13,2.3],[13,7.6],[12.7,8],[0,8]],o),a([[12.96,2.5],[13.17,2.7],[13.17,3.8],[13,3.8],[13,6.65],[13.17,6.65],[13.17,7.6],[12.85,8.05],[12.35,8.1],[12.32,7.95]],s),a([[13.18,3.8],[13.19,6.65]],i),a([[13,1.28],[13.05,1.95]],s),t.add(La());const l=new No(.38,.85,41,10),d=new vr(l,r,16),h=new wr;for(let u=0;u<16;u++){const f=u*pn/16+.043;h.position.set(16.45*vn(f),26.6,16.45*to(f)),h.rotation.set(0,f,0),h.rotateX(.33),h.updateMatrix(),d.setMatrixAt(u,h.matrix)}t.add(d);for(const u of[14.2,20.2,23.1]){const f=10.4+(u-7)*.342;a([[f-.8,u-.82],[f+.07,u-.72],[f+.51,u+.62],[f+.29,u+.85],[f-.89,u+.85],[f-1.4,u-.82]],r);const m=new wt(new Mr(f+.39,.23,6,96),r);m.position.y=u,m.rotation.x=pn/4,t.add(m)}return t}function Sa(){let e=4311;const t=new Uint8Array(256*256*4);for(let o=0;o<t.length;o+=4)e=Math.imul(e,1664525)+1013904223>>>0,t[o]=t[o+1]=t[o+2]=e>>>24,t[o+3]=255;const n=new Ar(t,256,256);return n.wrapS=n.wrapT=Sr,n.generateMipmaps=!0,n.magFilter=xr,n.minFilter=Er,n.needsUpdate=!0,n}function xa(e,t,n,o,s,i=!1){const r=new ii({defines:i?{AT_NET:1}:{},uniforms:{stands:{value:s||e},cork:{value:t},skirt:{value:n},grain:{value:e},mark:{value:0},hit:{value:o},focal:{value:1}},depthWrite:!1,depthTest:!1,vertexShader:`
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
    `}),a=new wt(new ri(2,2),r);return a.name="Tapis",a.renderOrder=-10,a.frustumCulled=!1,a}const{lerp:mn,smoothstep:zt}=Ne,$o=4.65,Be=3.12,Un=3.68,Wn=[.12,.84,1.49,2.06,2.56],mi=.14,no=.013,ho=.017;function gi(e,t){const n=Math.max(0,1-e/Be)*2.32,o=n*(1+.12*n**2),s=Math.max(0,e-Be)/1.24,r=["lift","clear","lob","netDrop","spin","drop","defense"].includes(t)?.051:t==="smash"?.12:.087,a=r*(1+.32*o),c=.157+.029*o,l=Ne.clamp(s/.63,0,1),d=l*(.45+.55*l),h=zt(s,.63,.95),u=Math.sin(h*Math.PI),f=ho-a*o+.083*(d*(1.16-.16*d))+.023*h,m=no+c*o+.073*d*(1-d)+.0022*u,b=-.024*o-.017*d-.004*h,M=Math.atan2(r*(1+.64*o),.157+.058*o),v=mn(M,-1.295,zt(s,0,.72))+.064*u,A=(t==="slice"||t==="spin"?8.6:4.7)*(-o+.35*d);return{x:f,y:m,z:b,tilt:v,spin:A,descent:c*o}}function us(e,t=!1){const n=new ts,o=new ni(29,16/9,.025,t?9:3),s=Sa(),i=Aa(s),r=new pt,a=new ss(ho,0),c=xa(s,i.position,r,a,e,t),l=new ai(15659007,7446957,1.87),d=new _n(16774371,2.45);d.position.set(-.55,1,.48);const h=new _n(13229311,2.6);h.position.set(.66,.34,-.88);const u=new _n(15658495,.82);return u.position.set(.56,.29,1),n.add(c,i,l,d,h,u),{scene:n,camera:o,bird:i,mat:c,skirt:r}}function Ea(e){const{scene:t,camera:n,bird:o,mat:s,skirt:i}=us(e),r=new pt;function a(c,l="lift"){const{x:d,y:h,z:u,tilt:f,spin:m,descent:b}=gi(c,l);o.position.set(d,h,u),o.rotation.set(-.14,0,f,"XZY"),o.rotateY(m),i.set(0,.061,0).applyQuaternion(o.quaternion).add(o.position);const M=zt(c,0,Be+.13),v=zt(c,Be+.18,Un+.58),A=zt(c,Un-.22,$o),g=1-zt(c,Be-.5,Be),p=.945*b+.016*Math.expm1(-b/.018);r.set(mn(.007,.012,v)+(d-ho)*.91*g,mn(.046,.001,v)+p,.003+u*g);const y=mn(-.31,.22,M)+.26*v+.045*A,w=mn(.065,.405,M)+.59*v+.08*A,x=(.296+.55*b-.134*v-.012*A)*Math.max(1,1.09/n.aspect);n.position.setFromSphericalCoords(x,Math.PI/2-w,y).add(r),n.lookAt(r),n.focus=x,s.material.uniforms.focal.value=x,s.material.uniforms.mark.value=c>=Be?1:0}return a(0),{scene:t,camera:n,at:a,duration:$o,fps:60,keys:[0,.2,1,1.8,2.68,Be-.017,Be,Be+.017,3.37,Un,3.93,4.4]}}const yi=Object.freeze(Object.defineProperty({__proto__:null,beats:Wn,build:Ea,duration:$o,impact:Be,landing:ho,motion:gi,radius:no,replayStage:us,revealTime:mi,verdict:Un},Symbol.toStringTag,{value:"Module"})),{smoothstep:Nt,lerp:bi,clamp:$s}=Ne,He=1.06,Ie=He+.26,et=Ie+1.32,vi=et+.22,_o=3.78,fs=1.395,wi=.058,So=Math.PI*wi/(Ie-He);function hs(e){if(e<=He)return 0;const t=(e-He)*Math.PI/(Ie-He);return wi*Math.sin(t)*Math.exp(-7*Math.max(0,e-Ie))}function Mi(e,t="short_serv"){const n=Math.max(0,He-e),o=Nt(e,He,Ie),s=Math.max(0,e-Ie),i=$s(s/(et-Ie),0,1),r=Math.min(1,i*i*(2.7-1.7*i)),a=$s((e-et)/.34,0,1),c=Nt(e,et+.08,et+.54),l=t==="long_serv"?.18:.08,d=-no+(e<=Ie?hs(e)-So*n*(1+.33*n):-.21*(1-Math.exp(-So*s/.21))-.046*a),h=bi(fs-.009*o,no,r)-n*(l*So+.077*n)+.068*a*(1-a),u=-.074*n+.032*i+.008*a,f=Math.PI/2+l+.19*n-.37*o-(1.32+l)*Nt(s,0,.54)+.22*Math.sin(10*s)*Math.exp(-2.2*s)+1.4*c,m=-5.2*n+.73*o+2.4*i+.6*a;return{x:d,y:h,z:u,tilt:f,spin:m,down:r}}function Ra(){const e=new ri(6.1,.76,340,76);e.rotateY(-Math.PI/2),e.translate(0,1.524-.38,0);const t=new ii({side:si,uniforms:{bend:{value:0},elapsed:{value:0},centre:{value:new ss(fs,0)},cork:{value:new pt}},vertexShader:`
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
      }`,transparent:!0,depthWrite:!1}),n=new wt(e,t);return n.name="Filet",n}function Oa(e){const{scene:t,camera:n,bird:o,skirt:s,mat:i}=us(e,!0),r=Ra();t.add(r);const a=new wt(new No(.026,.03,1.555,24),new Kn({color:3416418,roughness:.48}));a.position.set(0,.7775,-3.06);const c=new wt(new No(.027,.027,.018,24),new Kn({color:12297197}));c.position.y=.775,a.add(c),t.add(a);const l=r.material.uniforms,d=new pt;function h(u,f){const{x:m,y:b,z:M,tilt:v,spin:A,down:g}=Mi(u,f);o.position.set(m,b,M),o.rotation.set(-.09,0,v,"XZY"),o.rotateY(A),s.set(0,.061,0).applyQuaternion(o.quaternion).add(o.position),l.cork.value.copy(o.position),l.bend.value=hs(u),l.elapsed.value=u-He,l.centre.value.set(fs-.009*Nt(u,He,Ie),0);const p=Nt(u,0,He+.14),y=Nt(u,Ie,et),w=Nt(u,et-.05,_o),x=Math.max(1,1.14/n.aspect),T=(bi(.94,.46,p)+.25*Math.sin(y*Math.PI)-.1*w)*x,R=.07+.13*p+.19*y+.23*w,I=-.13-.62*p+.47*y+.24*w;d.set(m+(.183-.209*p)/x,b+.024+.033*g,M),n.position.setFromSphericalCoords(T,Math.PI/2-R,I).add(d),n.lookAt(d),n.focus=T,i.material.uniforms.focal.value=T}return h(0),{scene:t,camera:n,at:h,duration:_o,fps:60,keys:[0,.45,He,He+.13,Ie,1.86,2.3,et,vi,3.55]}}const Ti=Object.freeze(Object.defineProperty({__proto__:null,build:Oa,deflection:hs,duration:_o,ground:et,impact:He,motion:Mi,release:Ie,verdict:vi},Symbol.toStringTag,{value:"Module"})),Ia=""+new URL("gymnase-BOnuhqdk.webp",import.meta.url).href,{smoothstep:xo}=Ne;let Ut;function ka(){const e=document.createElement("canvas"),t=e.getContext("webgl2",{antialias:!0,alpha:!1});if(!t)return null;const n=new li({canvas:e,context:t}),o=new Rr().load(Ia);return e.addEventListener("webglcontextlost",()=>{Ut=null}),n.setSize(16,16,!1),{renderer:n,hall:o,plans:new Map}}function Li(e){if(Ut===void 0&&(Ut=ka()),!Ut)return null;const{renderer:t,hall:n,plans:o}=Ut,s=e==="serveOut"?Ti:yi;if(!o.has(s)){const i=s.build(n);t.render(i.scene,i.camera),o.set(s,{renderer:t,...i})}return o.get(s)}function Ca(e,t,n,o,s,i){const r=Li(i);if(!r)return null;const a=i==="serveOut",{renderer:c,camera:l,scene:d,at:h,duration:u}=r,{impact:f,verdict:m}=a?Ti:yi,b=document.createElement("div");b.id="review",b.dataset.move=i,b.setAttribute("role","status"),b.setAttribute("aria-label","Arbitrage vidéo. Espace pour passer."),b.innerHTML=`
    <div class="replayFlag">
      <b><svg viewBox="0 0 24 24"><path d="M5 9A8 8 0 1 1 5 16M5 3V9H11" stroke="currentColor" stroke-width="2.4" fill="none"/><path d="M10 8.6V16L16 12Z" fill="currentColor"/></svg>Challenge</b>
      <span></span>
    </div>
    <svg class="replayBrand" viewBox="0 0 882 338"><g fill="currentColor" transform="translate(49 61) rotate(-3.9) skewX(-12) scale(.955 1)">
      <use href="#bc-top"/><use href="#bc-card"/><use href="#bc-crest" transform="translate(117 189) skewX(12) rotate(5) scale(.94)"/>
    </g></svg>
    <div class="decision" aria-hidden="true"><b>OUT</b></div>`,a&&(b.querySelector(".replayFlag b").lastChild.textContent="Ralenti",b.querySelector(".decision b").textContent="Faute de service"),b.querySelector("span").textContent=t,b.prepend(c.domElement),b.onclick=s;const M=()=>{I(),b.hidden=!0};c.domElement.addEventListener("webglcontextlost",M),e.inert=!0,document.body.append(b);const v=b.querySelector(".decision");let A,g,p=0,y,w,x=!1,T=!1,R=!1;function I(){y==null||y(),y=void 0}function E(F){if(document.hidden||F>=u)return I();const H=performance.now()/1e3-F;y&&Math.abs(H-w)<.09||(I(),y=o("serviceFault",F),w=H)}a&&document.addEventListener("visibilitychange",I);function C(F){if(!Ut)return;if(A!==innerWidth||g!==innerHeight){A=innerWidth,g=innerHeight,l.aspect=A/g,l.updateProjectionMatrix();const G=Math.min(devicePixelRatio,2,Math.sqrt(2304e3/(A*g)));c.setSize(Math.round(A*G),Math.round(g*G),!1)}const H=F*u;h(H,n),c.render(d,l);const V=110*(1-xo(H,0,.165)),D=110*(1-xo(H,u-.18,u));b.style.clipPath=`polygon(${V-10}% 100%, ${V}% 0, ${D}% 0, ${D-10}% 100%)`;const j=xo(H,m,m+mi);for(v.style.opacity=j,v.style.transform=`translateY(${(1-j)*25}%) skewX(-11deg)`,a&&(E(H),y&&H>=Ie&&H<Ie+.4&&(x=!0));!a&&p<Wn.length&&H>=Wn[p];)!document.hidden&&H-Wn[p]<.11&&(y=o("heartbeat",p)),p++;!a&&!T&&H>=f&&(T=!0,I()),!R&&H>=m&&(R=!0,a||I(),b.setAttribute("aria-label",a?"Faute de service":"Volant dehors"))}function O(){return I(),a&&document.removeEventListener("visibilitychange",I),c.domElement.removeEventListener("webglcontextlost",M),b.remove(),e.inert=!1,c.setSize(16,16,!1),x}return C(0),{ms:u*1e3,render:C,silence:I,finish:O}}const Na=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 882 338" fill-rule="evenodd" role="img" aria-label="BadmintonCard">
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
`,Ha=`<defs>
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
`,Ai=""+new URL("trophy-DeDc90BK.webp",import.meta.url).href,Pa={online:'<circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c-5.8 5-5.8 14 0 19 5.8-5 5.8-14 0-19Z"/>',lock:'<rect x="4" y="10" width="16" height="11" rx="3"/><path d="M7 10V7a5 5 0 0 1 10 0v3M12 15v2"/>',clock:'<circle cx="12" cy="13.5" r="8.5"/><path d="M10 2h4M12 2v3M18 7l2-2M12 9v5l3 2"/>',cards:'<path d="M7 16 4 15a2 2 0 0 1-1.3-2.5l3-9A2 2 0 0 1 8.3 2L15 4"/><rect x="8" y="6" width="13" height="16" rx="2.5"/><path d="m14.5 10 3 4-3 4-3-4z"/>',book:'<path d="M2 4q6-2 10 1 4-3 10-1v16q-6-2-10 1-4-3-10-1zM12 5v16"/>',volume:'<path d="M2 9h4l5-5v16l-5-5H2ZM15 8q4 4 0 8M18 5q7 7 0 14"/>',mute:'<path d="M2 9h4l5-5v16l-5-5H2ZM16 9l6 6m-6 0 6-6"/>',gear:'<circle cx="12" cy="12" r="3.3"/><path d="M10 2h4l.7 2.4 2 .9 2.2-1.2 2.5 3.8-1.8 1.8.2 2.3 2 1.7-1.9 4.1-2.5-.3-1.7 1.3-.1 2.4-4.4.9-1.2-2.3-2.1-.7-2 1.1-3.1-3.5L4 14.5l-.5-2.1-2-1.5 1.4-4.1 2.6.1 1.7-1.5-.1-2.1z"/>',play:'<path fill="currentColor" stroke="none" d="M5 4.3Q5 .9 8.1 2.7l13.1 7.6q2.8 1.7 0 3.4L8 21.3Q5 23 5 19.7Z"/>',resume:'<path d="M3 11a9 9 0 1 1 2 7M3 4v7h6M12 7v5l3 2"/>',duo:'<circle cx="9" cy="8" r="3.8"/><path d="M2 21v-2a6 5 0 0 1 6-5h2a6 5 0 0 1 6 5v2M16 4.4a3.8 3.8 0 0 1 0 7.2M18 14a5 5 0 0 1 4 5v2"/>',target:'<path d="M20.7 10a9 9 0 1 1-7-7M16.5 11a5 5 0 1 1-4-4M12 12l5-5m0 0V4l4-3v3h3l-4 3z"/>',next:'<path d="m9 5 7 7-7 7" stroke-width="2.4"/>',envelope:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>'};function ae(e){return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+Pa[e]+"</svg>"}function Fa(){for(const r of document.querySelectorAll("i[data-icon]"))r.innerHTML=ae(r.dataset.icon);const e=document.getElementById("home"),t=e.querySelector(".fan");let n=0,o=0,s=0;function i(){n=0,t.style.transform=`rotateX(${s*-4}deg) rotateY(${o*4}deg)`,t.style.setProperty("--shine-offset",(o*64-8)*.73+"%")}document.addEventListener("visibilitychange",()=>e.classList.toggle("hiddenTab",document.hidden)),e.addEventListener("pointerleave",()=>{o=s=0,n||(n=requestAnimationFrame(i))}),e.addEventListener("pointermove",r=>{r.pointerType!=="mouse"||document.body.classList.contains("still")||e.hidden||(o=r.clientX/innerWidth-.5,s=r.clientY/innerHeight-.5,n||(n=requestAnimationFrame(i)))})}const Re=e=>document.getElementById(e),De=(e,t)=>{e.innerHTML=t};function _s(e,t,n){const o=e.cloneNode();o.setAttribute("stroke","#fff"),o.setAttribute("stroke-width",t),o.setAttribute("opacity",n),e.before(o)}function Va(e,t){e.firstElementChild.setAttribute("fill",t?"url(#forest)":"url(#night)");const n=[...e.querySelectorAll(".whiteBird")];for(const o of n)o.removeAttribute("class"),o.firstElementChild.setAttribute("href","#nacre");if(n.length===2){const[o,s]=n.map(r=>r.transform.baseVal.getItem(0).matrix),i=Math.hypot(o.e-s.e,o.f-s.f);if(i<80)for(const r of n)r.firstElementChild.setAttribute("transform",`scale(${i/80})`)}if(t){for(const o of e.querySelectorAll('path[stroke-linecap="round"][stroke-dasharray]'))o.setAttribute("stroke-width",8.3),o.setAttribute("stroke-dasharray","8 14"),_s(o,11,.58);for(const o of e.querySelectorAll("circle"))_s(o.previousElementSibling,13,.8),o.setAttribute("r",15),o.setAttribute("stroke","#fff"),o.setAttribute("stroke-width",3.5),o.insertAdjacentHTML("afterend",'<rect x="-10" y="-10" width="20" height="10" rx="5" fill="#fff" opacity=".19"/>')}}function Da(e){const t=Re("face-"+e),n=t.querySelector("text"),o=t.querySelector('g[transform="translate(31 77)"]'),s=se[e][0].move,i=e<5?"red":"amethyst",r=n.textContent,a=Math.min(48,Math.floor(640/r.length)),c=s==="smash"&&r==="SMASH",l=s==="joker",d=l?"night":i;s==="winPoint"?De(o,`<rect width="298" height="412" rx="6" fill="#21123f"/>
       <path d="M0 6Q0 0 6 0H292Q298 0 298 6V137L186 199H112L0 137Z" fill="url(#night)"/>
       <path d="M0 109L112 171H186L298 109V137L186 199H112L0 137Z" fill="#7651c6" opacity=".27"/>
       <path d="M0 137L112 199H186L298 137" fill="none" stroke="url(#foil)" stroke-width="2" opacity=".6"/>
       <image x="19" y="12" width="260" height="234" href="${Ai}"/>
       <g font-family="Barlow" font-size="70" font-style="italic" font-weight="900" text-anchor="middle">
         <text x="149" y="311" fill="url(#bc-silver)">POINT</text>
         <text x="149" y="375" fill="url(#award)">GAGNANT</text>
       </g>`):Va(o,!!se[e][0].from||l),De(t,`<rect y="6" width="360" height="514" rx="20" fill="#716492"/>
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
   <rect width="360" height="514" rx="20" fill="url(#varnish)" opacity=".37"/>`)}function Ba(){Yr(Re("root")),Fa();const e=Re("board"),t=new DOMParser().parseFromString(Na,"image/svg+xml");e.prepend(document.importNode(t.querySelector("defs"),!0)),document.querySelector("#home h1 svg").append(document.importNode(t.getElementById("bc-logo"),!0)),e.insertAdjacentHTML("afterbegin",Ha),Rt.forEach(Da),De(Re("backClub"),'<use href="#newBack"/>'),De(Re("cardBack"),'<use href="#newBack"/>'),De(Re("crease"),'<rect x="-104" y="-150" width="208" height="300" rx="13" fill="url(#foilLine)" stroke="#372856" stroke-width="2"/>'),De(Re("mark"),'<use href="#bc-top" transform="translate(18 -14) skewX(-11) scale(.216 .264)" fill="url(#bc-silver)"/><use href="#bc-card" transform="translate(177 -44) skewX(-11) scale(.133 .213)" fill="url(#bc-violet)"/><use href="#bc-crest" transform="translate(-13 0) scale(.29)"/>'),De(Re("headerBand"),'<path d="M-750 -450H2350V77H-750Z" fill="#130f20"/><path d="M-750 77H2350" stroke="#413250" stroke-width="2"/>'),De(Re("mat"),'<path d="M-750 652H2350V2700H-750Z" fill="#130f20"/><path d="M-750 652H2350" stroke="#413250" stroke-width="2"/>'),De(Re("score"),`<g font-family="Outfit" font-variant-numeric="tabular-nums">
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
    </g>`);const n=Re("surface").querySelector("[clip-path]");De(n,`<rect x="-500" y="75" width="2600" height="580" fill="url(#timber)"/>
     <rect x="-500" y="75" width="2600" height="580" fill="url(#floor)"/>
     <rect class="matchShade" x="-500" y="75" width="2600" height="580" fill="#080515" fill-opacity=".64"/>`);const o=Re("courtBounds").parentElement;De(o,`<rect x="-565" y="-238" width="1130" height="502" rx="10" fill="#00141e" opacity=".65"/>
   <rect id="courtBounds" x="-564" y="-241" width="1128" height="496" rx="8" fill="#054642" stroke="#368579" stroke-width="2"/>
   <rect x="-561" y="-238" width="1122" height="490" rx="6" fill="url(#courtLight)"/>
   <rect x="-539" y="-219" width="1078" height="452" fill="url(#lines)"/>
   <rect x="-560" y="-238" width="1120" height="490" rx="6" fill="url(#flood)"/>
   <rect x="-560" y="-238" width="1120" height="490" fill="url(#weave)" opacity=".57"/>
   <rect class="matchShade" x="-564" y="-241" width="1128" height="496" rx="8" fill="url(#matchLight)"/>
   <g class="endLights">
     <use href="#endLight" x="-567" y="7" color="#bd8aff"/>
     <use href="#endLight" transform="translate(567 7) scale(-1 1)" color="#ff9d55"/>
   </g>`),o.nextElementSibling.firstElementChild.setAttribute("stroke","#def9e9"),o.nextElementSibling.firstElementChild.setAttribute("stroke-width",4.4),Re("post").children[2].setAttribute("fill","#86d1ce"),Re("post").children[0].setAttribute("fill","#01191b")}function Si(e,t){const n=document.createElement("table");n.className="setTable",n.setAttribute("aria-label","Score par set");const o=n.createTHead().insertRow(),s=(r,a,c)=>{const l=document.createElement("th");l.scope=c,l.textContent=a,r.append(l)};s(o,"Joueur","col");for(let r=1;r<=3;r++)s(o,"Set "+r,"col");const i=n.createTBody();return e.forEach((r,a)=>{const c=i.insertRow();s(c,r,"row");for(let l=0;l<3;l++){const d=t[l],h=c.insertCell();h.textContent=d?d[a]:"–",d&&d[a]>d[1-a]&&(h.className="leading")}}),n}function ja(e,t){const{top:n,server:o,history:s}=e,i=m=>m==="Ordinateur"?"L’ordinateur":m,r=e.phase==="let",a=r?e.turn:1-o,c=i(t[a]),l=c==="Vous",d=s.slice(0,-2).findLast(m=>m.move!=="draw"&&m.move!=="point"),h=d&&Bt(d.move,d.from,d.winPoint),u=Bt(n.move,n.from),f=m=>({ids:[n.id],title:u,detail:m});if(n.winPoint!==void 0)return{ids:[n.id,n.winPoint],title:u+" + Point gagnant",detail:c+(l?" n’aviez":" n’avait")+" pas de Challenge OUT pour contrer ce coup."};switch(n.move){case"calledOut":return f(h?(t[o]==="Vous"?"Vous avez":i(t[o])+" a")+" contré « "+h+" » en annonçant le volant dehors.":e.pointReason);case"serveOut":return f("Le volant touche le filet et retombe côté serveur. Le réceptionneur marque le point.");case"winningSmash":return f((h?"Après « "+h+" », cette":"Cette")+" carte spéciale remporte le point en l’absence de Challenge OUT.");default:return e.draws===3||!e.deck.length?f((e.draws===3?c+(l?" n’avez":" n’a")+" trouvé aucun retour en trois pioches.":"La pioche est vide et aucun retour n’est possible.")+(r?(l?" Votre":" Son")+" Let du set est utilisé et personne ne marque.":"")):f(e.pointReason)}}function $a(e,t,n,o,s){const{mode:i,goal:r,time:a,points:c,breakdown:l}=e;o.setAttribute("role","group"),o.setAttribute("aria-label","Dernier point"),o.append(s);const d=document.createElement("div");d.className="finalMeta",d.innerHTML=`<span>${i} · ${r} points</span><span>${ae("clock")}<span class="sr">Durée du match</span>${a}</span>`,n.before(d);const h=document.createElement("div");h.className="pointStrip",h.setAttribute("role","img"),h.setAttribute("aria-label","Points dans l’ordre du match. "+c.map(g=>t[g]).join(", "));let u=[0,0],f=0;for(const g of c){u[g]++;const p=document.createElement("span");p.dataset.side=g,p.dataset.set=f+1,p.title="Set "+(f+1)+" · "+t[g]+" · "+u.join(" – "),u.every((y,w)=>e.sets[f][w]===y)&&(u=[0,0],f++,f<e.sets.length&&(p.className="setBreak")),h.append(p)}const m=document.createElement("div");m.className="figures";const b=(g,p,y)=>{const w=document.createElement("div");w.title=y,w.setAttribute("role","group"),w.setAttribute("aria-label",`${g}. ${t[0]} ${p[0]}, ${t[1]} ${p[1]}.`),w.innerHTML=`<b>${p[0]}</b><span>${g}</span><b>${p[1]}</b>`,m.append(w)},M=document.createElement("div");M.className="rallyRecord";const v=document.createElement("div");v.className="statPeriod",v.setAttribute("role","group"),v.setAttribute("aria-label","Statistiques du match ou par set"),m.setAttribute("aria-live","polite");function A(g){const{hits:p,winners:y,outs:w,longest:x,smashes:T,faults:R}=g===0?e:l[g-1];Array.from(v.children).forEach((I,E)=>I.setAttribute("aria-pressed",String(g===E)));for(const I of h.children)I.style.opacity=g&&Number(I.dataset.set)!==g?"0.18":"1";m.replaceChildren(),b(p[0]+p[1]+" coups joués",p,"Services compris. Un coup avec Point gagnant compte une seule fois."),b("Points gagnants",y,"Combinaisons gagnantes non contrées et Smash gagnant"),b("Smashs décisifs",T,"Smashs ayant remporté l’échange, avec ou sans bonus"),b("Challenges OUT",w,"Challenges OUT réussis"),b("Fautes de service",R,"Fautes commises au service"),M.innerHTML=`Plus long échange · <b>${x} coup${x>1?"s":""}</b>`}for(let g=0;g<=l.length;g++){const p=document.createElement("button");p.textContent=g?"Set "+g:"Match",p.onclick=()=>A(g),v.append(p)}A(0),n.after(Si(t,e.sets),h,v,m,M)}function _a(e,t,n,o,s,i,r){var M,v;const a=e.querySelector(".paperBox"),c=document.createElement("div");c.id="pointCards",c.setAttribute("role","img"),c.setAttribute("aria-label",t.title),c.classList.toggle("combination",t.ids.length===2);for(const[A,g]of t.ids.entries()){if(A){const y=document.createElement("span");y.textContent="+",c.append(y)}const p=document.createElement("div");p.className="decisive",p.innerHTML='<svg viewBox="0 0 360 520" aria-hidden="true"><use href="#face-'+g+'"/></svg>',c.append(p)}a.prepend(c);const l=e.querySelector("#content"),d=document.createElement("div");d.className="pointScore",n.forEach((A,g)=>{const p=document.createElement("div");g===s&&(p.className="winner");const y=document.createElement("strong");y.textContent=o[g],p.append(A,y),d.append(p)});const h=document.createElement("div");h.className="pointInfo";const u=document.createElement("strong");u.textContent=t.title;const f=document.createElement("p");if(f.textContent=t.detail,h.append(u,f),l.prepend(d,h),r&&$a(r,n,d,c,h),!i||!c.animate)return;for(const[A,g]of c.querySelectorAll(".decisive").entries()){const y=document.getElementById(A?"bonusCard":"playedCard").getBoundingClientRect(),w=g.getBoundingClientRect(),x=y.x+y.width/2-w.x-w.width/2,T=y.y+y.height/2-w.y-w.height/2,R=y.height/w.height,I=A?8:-3.5;g.animate([{transform:`translate(${x}px,${T}px) rotate(${I}deg) scale(${R})`},{transform:`translate(${x*.35}px,${T*.4-Math.min(60,w.height*.14)}px) rotate(${I*1.6}deg) scale(${.74+.26*R})`,offset:.52},{transform:"translateY(-3px) scale(1.025)",offset:.86},{transform:"none"}],{duration:720,delay:110*A,fill:"backwards",easing:"cubic-bezier(.27,.08,.23,1)"})}const m=t.ids.length===2,b={delay:m?420:310,duration:320,fill:"backwards",easing:"ease-out"};a.querySelector("section").animate([{opacity:0,transform:"translateY(12px)"},{opacity:1,transform:"none"}],b),(M=c.querySelector("span"))==null||M.animate([{opacity:0},{opacity:1}],b),r&&(h.animate([{opacity:0},{opacity:1}],{...b,delay:b.delay+210}),l.querySelector(".pointStrip").animate([{clipPath:"inset(0 100% 0 0)"},{clipPath:"inset(0 0 0 0)"}],{...b,delay:b.delay+360,duration:530})),(v=d.querySelector(".winner strong"))==null||v.animate([{transform:"translateY(10px) scale(.8)",opacity:0},{transform:"scale(1.14)",opacity:1,offset:.6},{transform:"none",opacity:1}],{delay:m?760:640,duration:330,fill:"backwards",easing:"ease-out"})}function Ga(e,t){const[n,o]=e;if(kt(n,o,t)||kt(o,n,t))return"";const s=kt(n+1,o,t),i=kt(o+1,n,t);return s&&i?"both":s?"left":i?"right":""}function xi(e,t){const n=Ga(e,t);return!n&&e[0]===e[1]&&e[0]>=t-1?"deuce":n}function qa(e,t){return e[0]===t-1&&e[1]===t-1&&t<Ln(t)}function za(e,t){return e==="deuce"?"Égalité":e==="both"?"Point décisif":e?t[e==="left"?0:1]?"Volant de match":"Volant de set":""}function ps(e,t,n,o){if(!e)return"";if(e==="deuce")return"Égalité · Deux points d’écart pour gagner";if(e==="both")return"Point décisif · Le premier à "+Ln(o)+" gagne";const s=t[e==="left"?0:1],i=s==="Vous"?"vous":s==="Ordinateur"?"l’ordinateur":/^Joueur [12]$/.test(s)?"le "+s.toLowerCase():s;return za(e,n)+" pour "+i}function Ei(e){const t=[0,0],n=[0,0],o=[0,0],s=[0,0],i=[0,0],r=[];let a=0,c=0,l;for(const d of e){const{player:h,move:u}=d;if(u!=="draw"){if(u==="point"){(l==null?void 0:l.player)===h&&(l.move==="calledOut"&&o[h]++,(l.move==="winningSmash"||l.move==="smash")&&s[h]++,l.move==="serveOut"&&i[1-h]++,(l.winPoint!==void 0||l.move==="winningSmash")&&n[h]++),r.push(h),c=Math.max(c,a),a=0,l=void 0;continue}if(u==="let"){c=Math.max(c,a),a=0,l=void 0;continue}(d.from||u==="winningSmash")&&(t[h]++,a++),l=d}}return{hits:t,winners:n,outs:o,smashes:s,faults:i,points:r,longest:c}}function Ua(e){const t=[];let n=0;return e.forEach((o,s)=>{if(o.move!=="point")return;const i=o.set-1;t[i]??(t[i]=[]),t[i].push(...e.slice(n,s+1)),n=s+1}),t.map(Ei)}function Ri(e=0){let t=e,n;return{run(o,s=performance.now()){o&&n===void 0&&(n=s),!o&&n!==void 0&&(t+=s-n,n=void 0)},elapsed(o=performance.now()){return t+(n===void 0?0:Math.max(0,o-n))},display(){const o=Math.floor(t/1e3),s=[Math.floor(o/60)%60,o%60];return o>=3600&&s.unshift(Math.floor(o/3600)),s.map(i=>String(i).padStart(2,"0")).join(":")}}}function Wa(e,t){const n=document.createElement("fieldset");n.className="difficulty";const o=document.createElement("legend");o.className="modeNote",o.textContent="Niveau de l’ordinateur";const s=document.createElement("div"),i=document.createElement("p");i.setAttribute("aria-live","polite"),n.append(o,s,i),e.append(n);let r;function a(c){r=c;for(const l of s.children)l.setAttribute("aria-pressed",String(l.dataset.level===r));i.textContent=Jt[r].detail}for(const[c,l]of Object.entries(Jt)){const d=document.createElement("button");d.type="button",d.className="sub",d.dataset.level=c,d.textContent=l.name,d.onclick=()=>a(c),s.append(d)}return a(t),()=>r}const Qa=""+new URL("intro-CfGV-1Vi.mp4",import.meta.url).href,Za=""+new URL("intro-cover-DpYmWb31.webp",import.meta.url).href,Oi="bc-opening-premier-vol";function Gs(e){try{return sessionStorage.getItem(e?"bc-unwrapped":Oi)==="1"}catch{return!1}}function Ya({gift:e=null,audible:t,manual:n=!1,onGesture:o,onPlaying:s,finish:i}){if(document.querySelector("#premiere"))return;const r=document.createElement("dialog");r.id="premiere",r.setAttribute("aria-label",(e==null?void 0:e.title)||"Ouverture de BadmintonCard"),r.innerHTML=`
    <div class="filmFrame">
      <video playsinline disablepictureinpicture preload="none"></video>
      <section class="filmNote" hidden><h2></h2><p></p><strong></strong></section>
    </div>
    <div class="filmCover" hidden><button class="launchFilm"></button></div>
    <div class="projectionTools">
      <button class="projectionSound"></button>
      <button class="skipFilm">Passer ${ae("next")}</button>
    </div>`;const a=T=>r.querySelector(T),c=a("video"),l=a(".filmCover"),d=a(".launchFilm"),h=a(".filmNote"),u=a(".skipFilm"),f=a(".projectionSound");let m=0,b=!1,M=!1;function v(){if(!b){b=!0,clearTimeout(m),document.removeEventListener("visibilitychange",p),window.removeEventListener("hashchange",v),c.pause(),c.removeAttribute("src"),c.load(),r.close(),r.remove();try{sessionStorage.setItem(e?"bc-unwrapped":Oi,"1")}catch{}location.hash==="#intro"&&history.replaceState(null,"",location.pathname+location.search),i()}}function A(){!e||!h.hidden||(h.hidden=!1,r.classList.add("reading"),u.textContent="Découvrir le jeu")}function g(){if(!(b||M)){if(!e)return v();M=!0,clearTimeout(m),c.pause(),c.removeAttribute("src"),c.poster=e.end,f.hidden=!0,A()}}function p(){M||b||!l.hidden||(document.hidden?(clearTimeout(m),c.pause()):c.play().catch(g))}function y(){f.setAttribute("aria-label",c.muted?"Activer le son du film":"Couper le son du film"),f.innerHTML=ae(c.muted?"mute":"volume")}function w(){!b&&!M&&!document.hidden&&(clearTimeout(m),m=setTimeout(g,e?5e3:3e3))}function x(){l.hidden=!0,f.hidden=!1,c.muted=!t,c.src=(e==null?void 0:e.movie)||Qa,y(),w(),c.play().catch(()=>{b||M||document.hidden||(c.muted=!0,y(),c.play().catch(g))})}if(e){l.classList.add("wrapGift");const T=document.createElement("h2");l.prepend(T),T.textContent=h.querySelector("h2").textContent=e.title,h.querySelector("p").textContent=e.message,h.querySelector("strong").textContent=e.signoff||"",l.style.backgroundImage='url("'+e.cover+'")',d.classList.add("openGift"),d.textContent="Ouvrir le cadeau"}else n||(l.classList.add("arenaCover"),l.style.backgroundImage='url("'+Za+'")',d.innerHTML=ae("play")+"Jouer");o&&r.addEventListener("click",o,{capture:!0,once:!0}),s&&c.addEventListener("playing",s,{once:!0}),l.hidden=n,f.hidden=!n,d.onclick=x,c.ontimeupdate=()=>{e&&c.currentTime>=9.64&&A(),w()},c.onended=v,c.onerror=g,f.onclick=()=>{c.muted=!c.muted,y()},r.oncancel=T=>{T.preventDefault(),v()},u.onclick=v,r.onkeydown=T=>{T.key===" "&&!T.target.matches("button")&&(T.preventDefault(),v())},document.body.append(r),r.showModal(),r.focus({preventScroll:!0}),document.addEventListener("visibilitychange",p),window.addEventListener("hashchange",v),n?x():d.focus({preventScroll:!0})}function Xa(e){const t=document.getElementById("info");t.insertAdjacentHTML("afterend",`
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
    <small role="status"></small>`,document.body.append(s);const i=s.querySelector(".chatLog"),r=s.querySelector("input"),a=s.querySelector("small"),c=s.querySelector(".silence");let l,d,h=[],u=0,f=!1,m=!1,b=0;function M(){if(i.replaceChildren(),f||!h.length){const p=document.createElement("p");p.textContent=f?"Discussion masquée pour ce match.":"Seuls les deux joueurs voient cette discussion.",i.append(p)}else for(const p of h){const y=document.createElement("div");y.className=p.seat===l?"mine":"theirs",y.textContent=p.text,y.setAttribute("aria-label",(p.seat===l?"Vous":d)+" · "+p.text),i.append(y)}i.scrollTop=i.scrollHeight}function v(p){s.hidden=!p,n.setAttribute("aria-expanded",String(p)),p&&(o.setAttribute("visibility","hidden"),M(),!f&&matchMedia("(pointer: fine)").matches&&r.focus({preventScroll:!0}))}n.onclick=()=>v(s.hidden),n.onkeydown=p=>{(p.key===" "||p.key==="Enter")&&(p.preventDefault(),v(s.hidden))},s.querySelector(".chatClose").onclick=()=>v(!1),s.onkeydown=p=>{p.key==="Escape"&&(p.preventDefault(),v(!1),n.focus())},document.addEventListener("pointerdown",p=>{!s.hidden&&!s.contains(p.target)&&!n.contains(p.target)&&v(!1)});function A(p){f=p,c.textContent=f?"Afficher":"Masquer",c.setAttribute("aria-pressed",String(f)),s.classList.toggle("muted",f),M()}c.onclick=()=>A(!f);async function g(p,y){if(!p.trim()||m||f)return;const w=b;m=!0,a.textContent="";try{await e(p),w===b&&y&&r.value===p&&(r.value="")}catch(x){w===b&&(a.textContent=x.message)}finally{w===b&&(m=!1)}}s.querySelector("form").onsubmit=p=>{p.preventDefault(),g(r.value,!0)};for(const p of s.querySelectorAll(".chatQuick button"))p.onclick=()=>g(p.textContent,!1);return{start(p){l=p.seat,d=l?p.host:p.guest,s.querySelector("strong").textContent=d,t.style.display="none",n.style.display=""},update(p){var w;const y=(w=p==null?void 0:p.at(-1))==null?void 0:w.id;!y||y<=u||(s.hidden&&!f&&p.some(x=>x.id>u&&x.seat!==l)&&o.setAttribute("visibility","visible"),h=p,u=y,s.hidden||M())},reset(){b++,v(!1),r.value=a.textContent="",t.style.display="",n.style.display="none",o.setAttribute("visibility","hidden"),h=[],u=0,m=!1,A(!1)}}}const qs=e=>e.match(/.{1,4}/g).join(" "),zs=e=>e.trim().toUpperCase().replace(/[\s-]/g,""),Ja=()=>Array.from(crypto.getRandomValues(new Uint8Array(32)),e=>e.toString(16).padStart(2,"0")).join("");function Vn(e,t){try{t?sessionStorage.setItem(e,JSON.stringify(t)):sessionStorage.removeItem(e)}catch{}}function Us(e){try{return JSON.parse(sessionStorage.getItem(e))}catch{return null}}async function ze(e,t={}){const n=new AbortController,o=setTimeout(()=>n.abort(),9500);try{const s=await fetch("/api/duel",{method:"POST",headers:{"Content-Type":"application/json"},cache:"no-store",body:JSON.stringify({op:e,protocol:2,...t}),signal:n.signal}),i=await s.json();if(!s.ok)throw Object.assign(new Error(i.error),{status:s.status});return i}catch(s){throw s.status?s:new Error("Connexion au salon impossible. Réessayez dans un instant.")}finally{clearTimeout(o)}}function Ka(e){const t=document.createElement("dialog");t.id="club",t.setAttribute("aria-labelledby","clubTitle"),t.innerHTML=`
    <div class="clubTop">
      <div class="clubMark">${ae("online")}</div><h2 id="clubTitle">Salons de test</h2>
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
            <label><input type="radio" name="privacy" value="private" checked><span>${ae("lock")}Privé</span></label>
            <label><input type="radio" name="privacy" value="public"><span>${ae("online")}Public</span></label>
          </div></fieldset>
          <p class="visibilityNote"></p>
          <fieldset><legend>Points par set</legend><div class="options">
            ${Tn.map(S=>'<label><input type="radio" name="goal" value="'+S+'" '+(S===Tn[0]?"checked":"")+"><span>"+S+"</span></label>").join("")}
          </div></fieldset>
          <button type="submit" class="clubPrimary" id="createRoom">Créer le match ${ae("next")}</button>
        </div>
      </form>
      <section class="clubBrowser">
        <form class="clubCode"><label for="roomCode">Avec une invitation</label>
          <div><input id="roomCode" autocomplete="off" autocapitalize="characters" spellcheck="false" required placeholder="Code ou lien du match">
          <button type="submit">Rejoindre</button></div>
        </form>
        <div class="clubBar"><h3>Matchs publics</h3>
          <button class="refresh" title="Actualiser" aria-label="Actualiser les matchs">${ae("resume")}</button>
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
    <p class="clubFeedback" role="status"></p>`,document.body.append(t);const n=S=>t.querySelector(S),o=n(".clubSetup"),s=n("#clubNick"),i=n("#roomCode"),r=n(".clubFeedback"),a=n(".clubList"),c=document.createElement("div");c.id="clubNotice",c.setAttribute("role","status"),document.body.append(c);const l=Xa(async S=>{if(!u||!(f!=null&&f.game))return;const P=u;try{const B=await ze("chat",{...P,text:S});u===P&&l.update(B.chat)}catch(B){if(u!==P)return;if(B.status===410||B.status===403)te(B);else throw B}});let d,h,u,f,m,b=!1,M=!1,v=0,A;const g=()=>{clearTimeout(m),v++},p=S=>{if(t.open)r.textContent=S;else{const P=document.querySelector("#toss[open], #modal[open]")||document.body;c.parentNode!==P&&P.append(c),c.textContent=S}};function y(){g(),l.reset(),d=null,h==null||h.close(),h=null,M=!1,Vn("bc-seat",null),u=f=null,c.textContent="",document.body.append(c)}function w(){g(),t.close(),location.hash&&history.replaceState(null,"",location.pathname+location.search)}function x(S){g(),c.textContent=r.textContent="",t.dataset.screen=S,t.scrollTop=0,n(".clubClose").hidden=S==="wait",t.open||t.showModal(),S!=="wait"&&n(".clubClose").focus({preventScroll:!0})}function T(S){b=S,t.toggleAttribute("aria-busy",S),t.querySelectorAll("button:not([data-full])").forEach(P=>{P.disabled=S})}function R(){n(".visibilityNote").textContent=o.elements.privacy.value==="private"?"Sur invitation uniquement. Match invisible dans la liste.":"Visible dans la liste. Tout le monde peut vous rejoindre."}o.onchange=R,R();async function I(){if(!t.open||t.dataset.screen!=="browse")return;const S=v;clearTimeout(m),n(".refresh").disabled=!0,n(".refresh").classList.add("spin");try{const{matches:P}=await ze("list");if(S!==v)return;const B=JSON.stringify(P);if(B===A)return;A=B,a.replaceChildren(),P.length||(a.innerHTML=`<div class="clubEmpty">
        <svg viewBox="0 0 170 76" aria-hidden="true">
          <path d="M12 61Q54 -6 109 34" stroke="#afa1d0" stroke-width="2.8" stroke-dasharray="6 7" fill="none"/>
          <use href="#nacre" transform="translate(126 40) rotate(119) scale(.8)"/>
        </svg>
        <strong>Aucun match public</strong>
        <p>Créez un match public pour accueillir un adversaire.</p></div>`);for(const re of P){const Se=re.status==="open",be=document.createElement("div");be.className="clubRow",be.innerHTML="<div><strong></strong><small></small></div><button></button>",be.querySelector("strong").textContent=Se?re.host:re.host+" · "+re.guest,be.querySelector("small").textContent=re.goal+" pts · "+(Se?"1 place libre":"Complet");const Xe=be.querySelector("button");Xe.textContent=Se?"Rejoindre":"En jeu",Se||(Xe.dataset.full="true"),Xe.disabled=!Se||b,Se&&(Xe.onclick=()=>D(re.code)),a.append(be)}}catch(P){S===v&&!A&&(a.textContent=P.message)}finally{S===v&&(n(".refresh").disabled=b,n(".refresh").classList.remove("spin"),m=setTimeout(I,document.hidden?16e3:4500))}}function E(S){t.classList.toggle("joinTab",S),n(".tabJoin").setAttribute("aria-pressed",String(S)),n(".tabCreate").setAttribute("aria-pressed",String(!S)),r.textContent=""}n(".tabCreate").onclick=()=>E(!1),n(".tabJoin").onclick=()=>E(!0);function C(){E(!1),x("browse"),A="",i.value="",a.textContent="Recherche des matchs…",I()}function O(S){if(s.value=Us("bc-name")||"",!S)return C();x("invite"),i.value=S,n(".clubInvite span").textContent=qs(S)}function F(){return zs(i.value.split("#match=").at(-1))}function H(){x("wait"),n(".clubDetails").textContent=f.host+" · "+(f.private?"Privé":"Public")+" · Deux sets gagnants de "+f.goal+" points",n(".shareCode").textContent=qs(f.code),n(".clubHelp").textContent=f.private?"Envoyez le lien ou le code à votre adversaire. Gardez cette page ouverte.":"Votre match apparaît dans la liste publique. Gardez cette page ouverte.",n(".linkBackup").hidden=!0,Y()}async function V(S,P){try{await navigator.clipboard.writeText(S),p(P)}catch{const B=n(".linkBackup");B.hidden=!1,B.value=S,B.select(),p("Copiez le texte sélectionné pour le partager.")}}n(".share").onclick=()=>V(location.origin+location.pathname+"#match="+f.code,"Lien copié"),n(".copyCode").onclick=()=>V(f.code,"Code copié");async function D(S){if(b)return;if(!s.value.trim())return s.focus(),p("Entrez votre pseudo pour jouer.");if(S!==void 0&&!/^[A-HJ-NP-Z2-9]{12}$/.test(S))return p("Vérifiez les 12 caractères du code ou collez le lien complet.");T(!0),r.textContent="";const P=Ja(),B=s.value.trim();try{const re=S?{code:S,name:B,token:P}:{name:B,token:P,goal:Number(o.elements.goal.value),private:o.elements.privacy.value==="private"},Se=()=>ze(S?"join":"create",re),be=await Se().catch(Xe=>{if(Xe.status)throw Xe;return Se()});u={code:be.code,token:P},Vn("bc-name",B),Vn("bc-seat",u),X(be,!0)}catch(re){p(re.message)}finally{T(!1)}}o.onsubmit=S=>{S.preventDefault(),t.dataset.screen==="invite"?D(F()):n(".clubCreate").offsetWidth?D():i.focus()},n(".clubInvite").onsubmit=n(".clubCode").onsubmit=S=>{S.preventDefault(),D(F())},n(".allRooms").onclick=()=>{C(),E(!0)},n(".refresh").onclick=I,n(".clubClose").onclick=w,t.oncancel=S=>{S.preventDefault(),!b&&!u&&w()},n(".cancelRoom").onclick=async()=>{T(!0);try{await ze("leave",u),y(),C()}catch(S){S.status===410?(y(),C()):p(S.message)}finally{T(!1)}};function j(S){if(!d)return;const{button:P,other:B}=d;P.disabled=S==="closed"||S==="waiting"||M,P.textContent=S==="closed"?B+" a quitté le match":S==="waiting"?"En attente de "+B+"…":S==="invited"?"Accepter la revanche de "+B:"Revanche",S==="closed"&&(clearTimeout(m),Vn("bc-seat",null))}function G(S,P){l.reset(),d={button:S,other:P},j(f.rematch),Y()}async function z(){if(!u||!d||M)return;g();const S=v;M=!0,j(f.rematch);try{const P=await ze("rematch",{...u,since:f.revision});S===v&&(M=!1,X(P))}catch(P){if(S!==v)return;M=!1,j(f.rematch),te(P)}}function X(S,P=!1){if(d){if(S.status==="done")return f.rematch=S.rematch,j(S.rematch),Y();d=null,e.exit(),f=null}const B=!(f!=null&&f.game),re=f==null?void 0:f.accepted;if(S.game){if(!h&&!P&&B&&!S.action&&U(S),B&&l.start(S),l.update(S.chat),h)return f=S,h.reveal(S),Y();f=S,c.textContent="",P||B||!S.action?(w(),e.begin(S,!0)):e.apply(S.action,S.game)}else S.status==="open"?(f=S,P&&H()):S.pending?(f=S,h||U(S)):S.accepted&&!re&&(f.accepted=!0,e.wait());Y()}function U(S){w(),h=e.toss(S,J,Ye,P=>{h=null,e.begin(P,!1)})}async function J(S){if(!f||M)return;g(),M=!0;const P=v;try{const B=await ze("choose",{...u,choice:S,since:f.revision});P===v&&X(B)}catch(B){P===v&&te(B)}finally{P===v&&(M=!1)}}function Y(){var P,B;if(clearTimeout(m),!f||((P=f.game)==null?void 0:P.phase)==="over"&&(!d||f.rematch==="closed"))return;const S=((B=f.game)==null?void 0:B.turn)===0&&f.game.phase==="rally";m=setTimeout(he,document.hidden?1e4:S?2200:1050)}function te(S){if(S.status===410||S.status===403){if(d){f.rematch="closed",j("closed");return}const P=!!(f!=null&&f.game);y(),P&&e.exit(),C(),p(S.message);return}p(S.message),Y()}async function he(){if(!u)return;if(b||M||document.hidden&&(f==null?void 0:f.status)==="live")return Y();const S=!!(!d&&(f!=null&&f.game)&&!e.canSync()),P=v;try{const B=await ze("watch",{...u,since:f==null?void 0:f.revision,presenceOnly:S});if(P!==v||M||(B.away?p("Adversaire déconnecté · reprise possible pendant "+B.away+" s"):c.textContent="",!d&&(f!=null&&f.game)&&(l.update(B.chat),S||!e.canSync())))return;X(B,!f)}catch(B){P===v&&te(B)}finally{P===v&&Y()}}async function qe(S){if(!f||M)return;g(),M=!0;const P=v,B=setTimeout(()=>p("Envoi du coup…"),1200);try{const re=await ze("move",{...u,since:f.revision,action:S});if(P!==v)return;M=!1,c.textContent="",X(re)}catch(re){if(P!==v)return;M=!1,e.retry(),te(re)}finally{clearTimeout(B)}}async function Ye(S=!1){if(M||!u)return;const P=u;y(),e.exit(),S===!0&&O();try{await ze("leave",P)}catch{}}document.addEventListener("visibilitychange",()=>{!document.hidden&&u&&f&&!M&&(g(),he())});function ln(){const S=document.getElementById("online");if(location.protocol==="file:")return;S.hidden=!1,S.onclick=()=>O();const P=zs(location.hash.split("#match=")[1]||"");if(u=Us("bc-seat"),u!=null&&u.code){x("restore"),n(".clubClose").hidden=!1,n(".clubTop h2").textContent="Reconnexion au match…";const B=()=>{n(".clubTop h2").textContent="Salons de test",n(".clubClose").onclick=w};n(".clubClose").onclick=()=>{B(),y(),w()};const re=v,Se=async()=>{if(!(!u||v!==re))try{const be=await ze("watch",u);u&&v===re&&(B(),X(be,!0))}catch(be){if(re!==v)return;be.status===403||be.status===410?(B(),y(),O(P),p(be.message)):(p("Reconnexion en cours…"),m=setTimeout(Se,2400))}};Se()}else(P.length===12||location.hash==="#en-ligne")&&O(P)}return{init:ln,send:qe,leave:Ye,open:O,final:G,rematch:z,busy:()=>M}}const ot=[{title:"L’amorti",task:"Le service arrive au fond à droite. Choisissez Lob / Amorti et gardez Point gagnant pour plus tard.",hint:"Jouez un amorti au filet",move:"drop",answer:"Le volant a franchi le filet et il est retombé tout près. Suivez toujours le tracé qui part de la zone de réception."},{title:"Le slice gagnant",task:"Choisissez Slice puis « Oui, jouer les deux cartes » pour ajouter Point gagnant.",hint:"Associez Slice et Point gagnant",move:"slice",answer:"Les deux cartes forment un seul coup. L’ordinateur n’avait aucun Challenge OUT pour le contrer."},{title:"Le contre",task:"L’ordinateur a ajouté Point gagnant à son lift. Vous avez déjà la seule carte qui peut la contrer. À vous de la trouver.",hint:"Contrez le lift gagnant",move:"calledOut",answer:"Challenge OUT annule le coup gagnant et vous donne le point. Il faut déjà avoir cette carte en main."}];function el(e){let t=uo(5,!0);const n=[...t.hands[1],...t.deck];return t.hands[1]=[10,7,8,11,14,18,47],t.deck=n.filter(o=>!t.hands[1].includes(o)),e===2&&(t.deck[t.deck.indexOf(49)]=46,t.hands[0][5]=49,t=Vo(t,jt(se[16][1])),t=Vo(t,jt(se[10][0],47))),t}function tl(e,t){return t.move===ot[e].move&&e===1==(t.winPoint!==void 0)}const nl=`Copyright 2021 The Outfit Project Authors (https://github.com/Outfitio/Outfit-Fonts)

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
`,ol=""+new URL("shuttle-nacre-D_5M2l-1.glb",import.meta.url).href;function sl(e){const t=new Map;e.updateMatrixWorld(!0),e.traverse(o=>{o.isMesh&&(t.has(o.material)||t.set(o.material,[]),t.get(o.material).push(o.geometry.clone().applyMatrix4(o.matrixWorld)))});const n=new ns;for(const[o,s]of t){const i=s.length===1?s[0]:Or(s);if(!i)return e;n.add(new wt(i,o))}return n}function il(e,t,n,o,s){let i,r,a,c,l,d;const h=new ts,u=new Ir(-2.2,2.2,2.2,-2.2,.1,100);u.position.z=12;const f=new _n(16775404,2.7);f.position.set(-3,6,9),h.add(f,new ai(16777215,11323342,2.2));try{i=new li({antialias:!0,alpha:!0,powerPreference:"low-power"}),i.setSize(196,196,!1),i.setClearColor(0,0),e.append(i.domElement),i.domElement.addEventListener("webglcontextlost",()=>{r=null,t.style.display="",e.hidden=!0,o()}),new kr().load(s,m=>{r=sl(m.scene),h.add(r),t.style.display="none",o()},void 0,()=>{e.hidden=!0})}catch{e.hidden=!0}return(m,b,M,v,A,g,p)=>{const y=1+v*.28;if(!r){t.setAttribute("transform",`translate(${m} ${b}) rotate(${90+M*180/Math.PI}) scale(${y} ${y/Math.hypot(1,g*.67)})`);return}const w=p??n.getScreenCTM(),x=w.a*m+w.e,T=w.d*b+w.f,R=83*w.a;R!==d&&(d=R,e.style.width=e.style.height=R+"px");const I=R*y/2;e.style.transform=`translate3d(${x-I}px,${T-I}px,0) scale(${y})`,!(M===a&&A===c&&g===l)&&(a=M,c=A,l=g,r.rotation.set(Math.atan(g),A,Math.PI/2-M,"ZXY"),i.render(h,u))}}const we=e=>document.getElementById(e);function rl(e,t){const n=cs(e,t);return[260+n.x*1080,150+n.y*454]}function Vt(e,t,n,o=0){e.setAttribute("transform","translate("+t+" "+n+") rotate("+o*180/Math.PI+")")}function al(e,t,n,o,s,i,r){const[a,c]=e,l=t[0]-a,d=t[1]-c,h=i??"M"+a+" "+c+"l"+l*n+" "+d*n;we("under").setAttribute("d",h),we("flight").setAttribute("d",h),we("flight").setAttribute("stroke",o),we("under").setAttribute("stroke","#fff5d5"),we("under").setAttribute("stroke-opacity",".94"),we("guide").style.display="",we("guide").style.opacity=n<1?".7":"1",we("direction").style.display=n===1?"":"none",we("direction").setAttribute("stroke",o);const u=e[0]<800?.68:.65;r?Vt(we("direction"),r.x,r.y,r.angle):Vt(we("direction"),a+l*u,c+d*u,Math.atan2(d,l)),we("target").style.display="",Vt(we("target"),...t),we("spot").setAttribute("fill",o)}function Eo(e){we("jokerTargets").setAttribute("display","inline");const t=we("jokerTargets").children;["midLeft","midRight"].forEach((n,o)=>Vt(t[o],...rl(n,e)))}const ll={short_serv:{time:690,height:.19,rise:24,drag:1.15,spin:.85},long_serv:{time:990,height:.86,rise:92,drag:1.58,spin:1.75},clear:{time:1090,height:1,rise:104,drag:1.65,spin:2},lob:{time:980,height:.91,rise:96,drag:1.45,spin:1.8},lift:{time:945,height:.96,rise:98,drag:1.33,spin:1.6},defense:{time:865,height:.74,rise:78,drag:1.35,spin:1.75},drop:{time:845,height:.32,rise:78,falls:!0,drag:2.5,spin:1.05},netDrop:{time:620,height:.21,rise:30,drag:2.15,spin:.7},spin:{time:620,height:.21,rise:30,drag:2.15,spin:5},block:{time:610,height:.16,rise:20,drag:1.66,spin:.8},drive:{time:525,height:.07,drag:.48,spin:1.6},attack:{time:495,height:.14,drag:.85,spin:1.55},rush:{time:435,height:.09,drag:.75,spin:1.55},smash:{time:435,height:.15,drag:1.14,spin:2.5},winningSmash:{time:385,height:.13,drag:1.25,spin:2.6},slice:{time:800,height:.32,rise:52,falls:!0,drag:1.84,spin:4.75}},Ws=44;function Qs(e,t){const{x:n,y:o}=cs(e,t);return[260+(e.startsWith("long")?t?1080-Ws:Ws:n*1080),150+o*454]}function Yt(e,t,n){const o=e.move;if(o==="calledOut")return{kind:o,ms:0,challenged:Yt(n,1-t)};if(o==="serveOut"&&n){const v=Yt(n,1-t),[A,g]=v.start,p=(800-A)/(v.end[0]-A),y=[800+Math.sign(A-800)*48,g+p*(v.end[1]-g)];return{kind:o,ms:0,failedService:{...v,end:y}}}const s=ll[o];if(!s)return{kind:o,receiver:t,ms:0};const i=o==="smash"||o==="winningSmash",r=e.from??e.smashFrom??n.to,a=e.to??(r.endsWith("Left")?"midRight":"midLeft"),c=Qs(r,1-t),l=Qs(a,t),d=o==="slice"?c[1]<377?65:-65:0,h=i?135:0,u=Rn(e),f=i?u?2:1:0,m=Math.hypot(l[0]-c[0],l[1]-c[1]),b=Math.max(-1,Math.min(1,(m-570)/310)),M=Math.round(Ta*s.time*(1+.075*b));return{kind:o,...s,player:1-t,time:M,start:c,end:l,curve:d,impact:h,fire:f,golden:u,ms:M+h}}function Wt({start:e,end:t,curve:n},o){const s=t[0]-e[0],i=t[1]-e[1],r=e[0]+s*o,a=e[1]+i*o+4*n*o*(1-o),c=Math.atan2(i+4*n*(1-2*o),s),l=n?`M${e}Q${e[0]+s*o/2} ${e[1]+(i/2+2*n)*o} ${r} ${a}`:`M${e}L${r} ${a}`;return{x:r,y:a,angle:c,path:l}}function Ii({drag:e},t){return t>=1?1:Math.log1p(Math.expm1(e)*Math.max(0,t))/e}const ki=({kind:e,height:t,impact:n})=>n?.5:e==="netDrop"||e==="spin"?.45:t*.29;function Ci(e,t){if(e.falls)return(1-Math.exp(-11*t))*(1-t**2.6);const n=Math.expm1(e.drag*t)/Math.expm1(e.drag);return 4*n*(1-n)*(1+ki(e)*(1-2*n))}function Cn(e,t){const{rise:n=0}=e,o=Wt(e,t);if(!n)return{x:o.x,y:o.y,angle:o.angle};const s=c=>Wt(e,c).y-n*Ci(e,c),[i,r]=[Math.max(0,t-.002),Math.min(1,t+.002)],a=Math.atan2(s(r)-s(i),Wt(e,r).x-Wt(e,i).x);return{x:o.x,y:s(t),angle:a}}function Ro(e,t){const{time:n,ms:o,drag:s,height:i,spin:r,impact:a,kind:c,falls:l}=e,d=Math.min(1,t*o/n),h=Math.expm1(s),u=Ii(e,d),f=h/(s*(1+h*d)),m=Wt(e,u),b=e.end[0]-e.start[0],M=e.end[1]-e.start[1]+4*e.curve*(1-2*u),v=f*Math.hypot(b,M),A=c==="drop"||c==="netDrop"||c==="spin",g=i*Ci(e,u),p=ki(e),y=l?-i*2.6*u**1.6*f:i*(4*(1-2*d)*(1+p*(1-2*d))-8*p*d*(1-d)),w=a?.5+.27*u:-y*168/v,x=1.35*Math.tanh(w/1.35),T=Math.max(0,(d-.84)/.16),R=a?.54:.19+.27*i+(A?.28:0),I=x+(R-x)*T*T*(3-2*T),E=(.66*u+.34*d)*Math.PI*2*r*(e.curve<0?-1:1),C=c==="spin"?.62*Math.sin(d*Math.PI*5)*(1-d):0,O=a?Math.max(0,(t*o-n)/a):0,F=Math.sin(O*Math.PI*4)*(1-O)**2*(c==="winningSmash"?4.8:3.4);return{...m,t:d,u,seen:Cn(e,u),altitude:g,pitch:I,roll:E,tumble:C,shake:F}}const cl=330,Ni=(e,t,n)=>Array.from({length:e+1},(o,s)=>t+(n-t)*s/e);function Go(e,t,n){const o=t.map(i=>Cn(e,i)),s=i=>o.map(({x:r,y:a,angle:c},l)=>{const d=i*n(l/(o.length-1));return(r-Math.sin(c)*d).toFixed(1)+" "+(a+Math.cos(c)*d).toFixed(1)});return"M"+[...s(1),...s(-1).reverse()].join("L")+"Z"}function dl(e,t){if(e.golden||!t||t.u<=0||t.u>=1)return null;const n=cl/e.time*Math.min(1,(1-t.t)*6),o=Ii(e,t.t-n),s=Math.hypot(e.end[0]-e.start[0],e.end[1]-e.start[1]),i=(e.kind==="spin"?8:18)*Math.min(1,(t.u-o)*s/70);return{from:o,to:t.u,width:i}}const Hi={gold:["#ffcf46","#ffe48c"],fire:["#f3411b","#ffb52e","#ffd75c","#fff7dd"]};function qo(e,t,n=[]){t.forEach((o,s)=>{e.children[s].style.stopColor=o,n[s]!==void 0&&(e.children[s].style.stopOpacity=n[s])})}function Pi(e,t,n){for(const[o,s]of Object.entries({x1:t.x,y1:t.y,x2:n.x,y2:n.y}))e.setAttribute(o,s)}const zo=(e,t)=>`<linearGradient id="${e}" gradientUnits="userSpaceOnUse">${t.map(n=>`<stop offset="${n}"/>`).join("")}</linearGradient>`;function ul(e){e.insertAdjacentHTML("beforeend",`${zo("traceInk",[0,.28,.8])}<path id="trace" fill="url(#traceInk)" stroke="#0d2b2b" stroke-opacity=".45" stroke-width="2.5" paint-order="stroke"/>`);const[t,n]=[...e.children].slice(-2);return(o,s)=>{if(n.style.display=o&&s>0?"":"none",!o||s<=0)return;const i=`var(--player${o.player})`;qo(t,[i,i,o.golden?Hi.gold[0]:"#fff7dd"]),Pi(t,{x:o.start[0],y:o.start[1]},{x:o.end[0],y:o.end[1]}),n.setAttribute("d",Go(o,Ni(36,0,s),r=>1.6+3.2*r)),n.style.opacity=s<1?".75":"1"}}function fl(e){e.insertAdjacentHTML("beforebegin",`<g id="comet" display="none" pointer-events="none">
      ${zo("cometGlow",[0,.6,1])}${zo("cometCore",[0,.55,1])}
      <path fill="url(#cometGlow)"/><path fill="url(#cometCore)"/>
    </g>`);const t=e.previousElementSibling,[n,o,s,i]=t.children;let r=!1;return(a,c)=>{const l=dl(a,c);if(r!==!!l&&(r=!!l,t.setAttribute("display",r?"inline":"none")),!l)return;const d=`var(--player${a.player})`,h=`var(--player${a.player}-soft)`,[u,f,m,b]=Hi.fire;qo(n,a.fire?[u,u,f]:[d,d,h],[0,.55,.9]),qo(o,a.fire?[f,m,b]:[d,h,"#fffaf0"],[0,.75,1]);const{from:M,to:v,width:A}=l;for(const p of[n,o])Pi(p,Cn(a,M),c.seen);const g=Ni(22,M,v);s.setAttribute("d",Go(a,g,p=>A*p**.7)),i.setAttribute("d",Go(a,g,p=>A*.52*p**.7))}}function hl(e,t){if(!t||!e.fire||t.u<=0||t.u>=1)return null;const n=Math.hypot(t.x-e.start[0],t.y-e.start[1]),o=e.fire===2,s=t.roll*1.55,i=Math.min(1,t.u*7,(1-t.u)*7),r=Math.min(n-18,(o?193:91)*(1+.07*Math.cos(s))*i);return r<=0?null:{length:r,width:(o?1.5:.92)*Math.sqrt(i)*(1+Math.sin(s)*.065),curl:Math.cos(s*.74)*5,flick:Math.sin(s)*8}}function pl(e){e.insertAdjacentHTML("beforebegin",`
    <g id="smashFire" display="none" pointer-events="none" aria-hidden="true">
      <path/><path/><path/>
      <path fill="#ffffcd"/>
    </g>`);const t=e.previousElementSibling,[n,o,s,i]=t.children;let r;return(a,c)=>{const l=hl(a,c);if(!l){t.setAttribute("display","none");return}const{length:d,width:h,curl:u,flick:f}=l;r!==a.golden&&(r=a.golden,n.setAttribute("fill",r?"#ff8311":"#f3411b"),o.setAttribute("fill",r?"#ffc020":"#ff9515"),s.setAttribute("fill",r?"#ffeb73":"#ffdf4b")),t.removeAttribute("display"),t.setAttribute("transform",`translate(${c.seen.x} ${c.seen.y}) rotate(${c.seen.angle*180/Math.PI}) translate(-18 0) scale(${d/100} ${h})`),n.setAttribute("d",`M4 0 Q1 -16 -18 -17 Q-33 -18 -51 ${-23+u} Q-47 -15 -33 -11
      C-53 -13 -64 ${f-4} -92 ${f-6} Q-82 ${f+1} -62 ${u+4} Q-49 5 -46 10
      Q-55 13 -67 ${14-u} Q-57 ${20-u} -34 17 Q0 21 4 0Z
      M-78 ${13-u} l-13 -2 q7 5 13 2 M-62 ${-18+u} l-16 -5 q8 8 16 5`),o.setAttribute("d",`M3 0 Q-1 -14 -18 -14 L-36 ${-16+u/2} L-26 -8
      C-52 -11 -62 ${f} -100 ${f-5} Q-82 ${f+3} -59 ${u+4} Q-42 6 -33 10
      L-53 ${15-u/2} Q-4 20 3 0Z`),s.setAttribute("d",`M2 0 Q-5 -12 -32 -8 L-23 -4 Q-34 -6 -66 ${f/2} Q-35 2 -25 6
      L-36 11 Q-3 15 2 0Z`),i.setAttribute("d",`M1 0 Q-4 -9 -24 -5 L-18 -2 L-46 ${u/2} Q-32 1 -21 5 Q-3 10 1 0Z`)}}function ml(e,t){if(!e.golden||!t||t.u<=0||t.u>=1)return null;const{u:n}=t,o=Math.hypot(e.end[0]-e.start[0],e.end[1]-e.start[1]),s=Math.min(1,(1-n)*7),i=e.fire?385:265,r=Math.min(n,i/o*Math.sqrt(s)),a=(e.fire?13:17)*Math.min(1,r*o/100)*s;return Array.from({length:21},(c,l)=>{const d=l/20,{x:h,y:u,angle:f}=Cn(e,n-r*(1-d));return{k:d,x:h,y:u,nx:-Math.sin(f)*a,ny:Math.cos(f)*a}})}function gl(e){e.insertAdjacentHTML("beforebegin",`<g id="goldTrail" display="none" pointer-events="none">
      <path fill="#f69712"/><path fill="#ffd33c"/><path fill="#fff5b0"/><path fill="#ffdc56"/>
    </g>`);const t=e.previousElementSibling,[n,o,s,i]=t.children;let r=!1;return(a,c)=>{const l=ml(a,c);if(r!==!!l&&(r=!!l,t.setAttribute("display",r?"inline":"none")),!l)return;const{roll:d}=c,h=(m,b)=>l.map(({k:M,x:v,y:A,nx:g,ny:p})=>{const y=2*M*(1-M)*m+M*M*b;return v+g*y+" "+(A+p*y)}),u=(m,b,M,v)=>"M"+[...h(M,m),...h(v,b).reverse()].join("L")+"Z",f=.13*Math.sin(d*.6);n.setAttribute("d",u(-1,1,-.31,.31)),o.setAttribute("d",u(-.88,.63,-.26,.18)),s.setAttribute("d",u(-.52,.08,-.11+f,.07+f)),i.setAttribute("d",a.fire?"":u(-.86,-.86,-1.65+f,-1.33+f)+u(.9,.9,1.02+f,1.25+f))}}function yl(e,t){if(e.kind!=="spin"||!t||t.u<=0||t.u>=1)return null;const n=Math.hypot(e.end[0]-e.start[0],e.end[1]-e.start[1]),o=Math.min(1,(1-t.u)*5),s=Math.min(t.u,165/n*o),i=17*Math.min(1,s*n/70);return[1,-1].map(r=>Array.from({length:25},(a,c)=>{const l=c/24,{x:d,y:h,angle:u}=Cn(e,t.u-s*(1-l)),f=t.roll*.45+l*s*n/62*Math.PI*2,m=r*i*Math.sqrt(l)*Math.sin(f);return[d-Math.sin(u)*m,h+Math.cos(u)*m]}))}function bl(e){e.insertAdjacentHTML("beforebegin",`<g id="spinSwirl" display="none" fill="none" stroke-linecap="round" stroke-linejoin="round" pointer-events="none">
      <path stroke-width="3.4" opacity=".6"/><path stroke-width="4.2" opacity=".95"/>
    </g>`);const t=e.previousElementSibling,[n,o]=t.children;let s=!1;return(i,r)=>{const a=yl(i,r);s!==!!a&&(s=!!a,t.setAttribute("display",s?"inline":"none")),a&&(n.setAttribute("stroke",i.golden?"#f69712":"#cdbdff"),o.setAttribute("stroke",i.golden?"#ffd33c":"#fff7dd"),a.forEach((c,l)=>[o,n][l].setAttribute("d","M"+c.map(d=>d.join(" ")).join("L"))))}}const ie=e=>document.getElementById(e);function vl(){const e=ie("model"),t=ie("shuttle"),n=ie("shadow"),o=ie("surface"),s=ie("courtBounds").parentElement,i=s.nextElementSibling,r=document.createElementNS(o.namespaceURI,"g");o.insertBefore(r,s),r.append(s,i,ie("net"));const a=ul(ie("guide"));ie("guide").insertAdjacentHTML("beforeend",`<g id="origin">
      <circle r="17" cx="2" cy="4" fill="#02131f" fill-opacity=".4"/>
      <circle r="15" stroke="#fff7dd" stroke-width="4"/>
    </g>`);const c=fl(n),l=gl(n),d=bl(n),h=pl(n),u=document.createElementNS(o.namespaceURI,"svg"),f=document.createElementNS(o.namespaceURI,"g");u.id="flightLayer",u.setAttribute("aria-hidden","true"),u.append(f),e.before(u),f.append(ie("guide"),ie("jokerTargets"),n),f.append(ie("comet"),ie("goldTrail"),ie("spinSwirl"),ie("smashFire"),t),t.firstElementChild.setAttribute("href","#nacre"),t.classList.remove("whiteBird"),u.insertAdjacentHTML("afterbegin",`<defs>
    <radialGradient id="contactShadow">
      <stop stop-color="#02131f"/>
      <stop offset=".54" stop-color="#02131f" stop-opacity=".85"/>
      <stop offset="1" stop-color="#02131f" stop-opacity="0"/>
    </radialGradient>
  </defs>`),n.setAttribute("fill","url(#contactShadow)");let m,b,M,v;const A=()=>{m&&g(...m,b)},g=il(e,t,o,A,ol);function p(T,R,I){for(const E of["under","flight","direction","target"])ie(E).style.display=I?"":"none";if(I){const E=I.from.endsWith("Left")?"#1949ce":"#c73335",C=T.curve?Wt(T,.67):null;al(T.start,T.end,R.u,E,!0,R.path,C),a(null)}else a(T,R.u);ie("guide").style.display="",Vt(ie("origin"),...T.start),ie("origin").style.fill="var(--player"+T.player+")"}function y(T,R){M=null;const I=T.kind==="calledOut",E=I?T.challenged:T.failedService??T,C=!!E.start;if(e.style.visibility=t.style.visibility=n.style.visibility=C?"visible":"hidden",ie("jokerTargets").setAttribute("display","none"),r.removeAttribute("transform"),!C){c(E),l(E),d(E),h(E),m=null,ie("guide").style.display="none",E.kind==="joker"&&Eo(E.receiver);return}const O=Ro(E,I?1:R),{x:F,y:H,altitude:V,seen:D,shake:j}=O,G=Math.sign(E.end[0]-E.start[0]);j&&Vt(r,G*j,j*.55),Vt(n,F+5+V*9,H+10+V*8,O.angle),n.setAttribute("rx",34-4*V),n.setAttribute("ry",14+4*V),n.setAttribute("opacity",.55-.28*V),m=[D.x,D.y,D.angle+O.tumble,.22+V*1.32,O.roll,O.pitch],A(),p(E,O,!1),c(E,O),l(E,O),d(E,O),h(E,O)}function w(T,R,I=1,E){if(!(I===1&&M===T&&v===R))y(Yt(T,R),I),I===1&&(M=T,v=R);else if(ie("jokerTargets").setAttribute("display","none"),!(E!=null&&E.from)&&(E==null?void 0:E.move)!=="joker"){const O=Yt(T,R);O.start?p(O,Ro(O,1),!1):(ie("guide").style.display="none",O.kind==="joker"&&Eo(R))}if(E!=null&&E.from){const O=Yt(E,1-R);p(O,Ro(O,1),E)}else(E==null?void 0:E.move)==="joker"&&(ie("guide").style.display="none",Eo(1-R))}function x(){u.setAttribute("viewBox",o.ownerSVGElement.getAttribute("viewBox")),f.setAttribute("transform",o.getAttribute("transform")),b=o.getScreenCTM(),A()}return{show:w,paint:y,resize:x}}function Oo(e,t,n=0){const o=t.multiply(e.getScreenCTM()).translate(0,n);return{x:o.e,y:o.f,scale:Math.hypot(o.a,o.b),angle:Math.atan2(o.b,o.a)*180/Math.PI}}function wl({hand:e,court:t,ready:n,preview:o,drop:s,cardSprite:i,reduced:r}){const a=e.ownerSVGElement,c=document.getElementById("cardMotion");let l=null,d=null,h=0,u=!1;function f(g){if(g.pointerId!==(l==null?void 0:l.pointer))return;const{clientX:p,clientY:y}=g;if(!l.paint){if(Math.hypot(p-l.x,y-l.y)<8)return;u=!0,l.paint=i(l.id),l.node.classList.add("carried"),a.classList.add("dragging")}const w=new DOMPoint(p,y).matrixTransform(l.inverse),{left:x,right:T,top:R,bottom:I}=l.bounds,E=p>=x&&p<=T&&y>=R&&y<=I,{start:C,origin:O,touch:F}=l,H=Xr(C,w.x-O.x,w.y-O.y,F,r());l.frame=H,l.paint(H.pose,H.lift),l.over!==E&&(l.over=E,a.classList.toggle("overCourt",E),o(l.id,E))}function m(){if(!l)return;const{node:g,pointer:p,paint:y}=l;y&&(d=l),l=null,g.hasPointerCapture(p)&&g.releasePointerCapture(p),y&&(a.classList.remove("dragging","overCourt"),o(null))}function b(){m(),d&&(cancelAnimationFrame(h),h=0,c.replaceChildren(),d.node.classList.remove("carried"),d=null)}function M(g){const p=d&&!h?{id:d.id,...d.frame,dragged:!0}:null;if(b(),p||!g||r())return p;const y=e.querySelector(`[data-id="${g}"] .lift`);return y&&{id:g,pose:Oo(y,a.getScreenCTM().inverse()),dragged:!1}}function v(){if(!d||h)return;if(r())return b();const{paint:g,frame:p,home:y}=d,w=performance.now(),x=Math.hypot(p.pose.x-y.x,p.pose.y-y.y),T=155+Math.min(120,x*.18);function R(I){const E=(I-w)/T;if(E>=1)return b();const C=Jr(p.pose,y,p.lift,E);g(C.pose,C.lift),h=requestAnimationFrame(R)}h=requestAnimationFrame(R)}window.addEventListener("pointerdown",()=>{h&&b(),u=!1},!0),window.addEventListener("click",g=>{u&&g.detail&&(g.preventDefault(),g.stopPropagation(),u=!1)},!0),e.addEventListener("pointerdown",g=>{const p=g.target.closest(".handCard.playable");if(!p||!g.isPrimary||g.button!==0||l||d||!n())return;const y=a.getScreenCTM().inverse(),{clientX:w,clientY:x,pointerId:T}=g;l={node:p,pointer:T,x:w,y:x,inverse:y,id:Number(p.dataset.id),width:innerWidth,height:innerHeight,bounds:t.getBoundingClientRect(),origin:new DOMPoint(w,x).matrixTransform(y),start:Oo(p.querySelector(".lift"),y),home:Oo(p,y,-21),touch:g.pointerType==="touch"},p.setPointerCapture(T)}),e.addEventListener("pointermove",f),e.addEventListener("pointerup",g=>{if((l==null?void 0:l.pointer)===g.pointerId){if(innerWidth!==l.width||innerHeight!==l.height)return b();f(g),m(),d&&(d.over&&n()?s(d.id):v())}});const A=g=>{g.pointerId===(l==null?void 0:l.pointer)&&b()};return e.addEventListener("pointercancel",A),e.addEventListener("lostpointercapture",A),window.addEventListener("keydown",()=>{h&&b()}),window.addEventListener("blur",b),document.addEventListener("visibilitychange",b),{cancel:b,take:M,restore:v,active:()=>!!(l!=null&&l.paint)}}function Ml(e,t){var i;const n=se[t][0].move==="winPoint",o=n?as(e):On(e,t),s=!n&&((i=o[0])!=null&&i.from)?co(e):void 0;return{faces:o,isBonus:n,bonus:s}}function Fi(e,t,n){if(!n||co(e)!==void 0)return;const o=On(e,t);if(o.length===1&&o[0].from)return o[0]}function Tl(e,t){return t.type==="draw"&&e.draws===2}function un(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const Uo=2160;function Ll(e,t,n,o,s){const i=o*Uo,r=un(s?o/.34:i/420),a=un(s?(o-.61)/.39:(i-1820)/(Uo-1820)),c=Math.max(0,Math.min(1,(i-600)/900)),l=(h,u,f)=>h*(1-r)+u*(r-a)+f*a,d=Math.sin(Math.PI*o);return{pose:{x:l(e.x,n.x,t.x),y:l(e.y,n.y,t.y)-16*d,angle:l(e.angle,-3+3*un((o-.32)/.36),t.angle),scale:l(e.scale,.62,t.scale)*(1+.06*d)},lift:r-a,flip:s?0:c+.04*Math.sin(2*Math.PI*c)}}const Ce=e=>document.getElementById(e),Dn=(e,t,n)=>e+(t-e)*n,Qn=e=>Math.min(1,Math.max(0,e));function lt(e){return e=Qn(e),e*e*(3-2*e)}function Bn(e,t,n){return{x:Dn(e.x,t.x,n),y:Dn(e.y,t.y,n),angle:Dn(e.angle,t.angle,n),scale:Dn(e.scale,t.scale,n)}}function ut(e,{x:t,y:n,angle:o,scale:s}){e.setAttribute("transform",`translate(${t} ${n}) rotate(${o}) scale(${s})`)}function Al(e,t="cardBack"){const n=document.createElementNS("http://www.w3.org/2000/svg","g");n.innerHTML=`<rect x="-180" y="-257" width="360" height="520" rx="15" fill="#0b2228"/>
    <g><use href="#${t}" transform="scale(1.73 1.715)"/>${e?'<use x="-180" y="-257" href="#face-'+e+'"/>':""}</g>`,Ce("cardMotion").append(n);const[o,s]=n.children,[i,r]=s.children;return(a,c,l=1)=>{ut(n,a);const d=Math.max(.018,Math.abs(Math.cos(l*Math.PI))),h=Math.sin(l*Math.PI)*5;s.setAttribute("transform",`skewY(${h}) scale(${d} 1)`),i.style.display=l<.5?"":"none",r&&(r.style.display=l<.5?"none":""),o.setAttribute("transform",`translate(${c*13} ${14+c*31}) scale(${d} 1)`),o.setAttribute("opacity",.38-c*.18)}}const Wo=.18;function Sl(e){const t=(e==null?void 0:e.sprite)??Al,n=(e==null?void 0:e.slide)??ut,o=Ce("hand"),s=Ce("rivalHand");let i,r,a;function c(p){i=p,e==null||e.resize(i);const{left:y,right:w,narrow:x}=i;ut(Ce("previous"),y),ut(Ce("deck"),w),Ce("stackTop").setAttribute("transform",x?"translate(-120 0) rotate(5) scale(.34)":"translate(0 -14) rotate(6) scale(.66)"),r&&m(r),h(),b(a)}function l(p,y){const{narrow:w,baseHeight:x,boardWidth:T,trayTop:R}=i;if(w||y>10){const F=x-R-(i.tall?104:w?75:60),H=w?1165:T-94;let V=0,D=y;for(let z=1;z<=y;z++){const X=Math.ceil(y/z),U=Math.min(H/(X*392),F/(z*590));if(U>V&&(V=U,D=X),F/(z*590)<=V)break}const j=Math.floor(p/D),G=Math.min(D,y-j*D);return{x:800+(p%D-(G-1)/2)*V*392,y:R+F/2+(j-(Math.ceil(y/D)-1)/2)*V*590,angle:0,scale:V}}const I=x-R,E=Math.min((I-92)/520,(T-94)/(y*392),.595),C=E*397,O=p-(y-1)/2;return{x:800+O*C,y:R+(I-45)/2+O*O*.93,angle:O*(y>8?.57:1.04),scale:E}}function d(p,y){const{header:w,headerTop:x=140,boardWidth:T,tall:R,narrow:I}=i,E=R?T-108:I?T-718:T-902,C=Math.min(R?(w-x-16)/545:.19,E/(y*345)),O=p-(y-1)/2,F=Math.min(C*405,(E-380*C)/Math.max(1,y-1)),H=O*Math.min(1,9/Math.max(1,y-1));return{x:800+O*F,y:(R?(w+x)/2:64)-H*H*.39,angle:-H*1.35,scale:C}}function h(p=s.children.length,y=s.children.length,w=1){const x=p===y?ut:n;Array.from(s.children).forEach((T,R)=>{const I=d(R+Math.max(0,p-y),p);x(T,Bn(I,d(R,y),w))})}function u(p){s.children.length!==p&&(s.innerHTML='<g><use href="#backClub" transform="scale(1.73 1.715)"/></g>'.repeat(p),s.setAttribute("aria-label",`Main de l’ordinateur · ${p} cartes face cachée`),h())}function f(p,y){const{narrow:w,strip:x}=i,T=w?Math.min(.435,(x-20)/565):p?.399:.42;return{x:p?(y?44:-21)*T:0,y:(w?0:-14)-(y?T*18:0),angle:y?8:-3.5,scale:T}}function m(p){r=p;const y=Ce("bonusCard"),w=Ce("playedCard");y.style.display=p.winPoint?"":"none",p.winPoint&&(y.firstElementChild.setAttribute("href","#face-"+p.winPoint),ut(y,f(!0,!0))),w.firstElementChild.setAttribute("href","#face-"+p.id),ut(w,f(!!p.winPoint,!1)),Ce("prevName").setAttribute("font-size",Math.min(i.narrow?48:32,(i.narrow?830:345)/Ce("prevName").textContent.length))}function b(p=o.children.length){a=p,Array.from(o.children).forEach((y,w)=>ut(y,l(w,p)))}function M(p,y,w,x,T){for(const R of o.children){const I=Number(R.dataset.id),E=p.indexOf(I),C=y.indexOf(I);if(x===T&&E===C)continue;const O=l(E,x),F=l(C,T);n(R,e?e.handPose(O,F,w,C,y.length):Bn(O,F,lt(w)))}}function v(){e==null||e.clear(),Ce("cardMotion").replaceChildren(),Ce("previousContents").style.removeProperty("opacity")}function A(p,y,w,x,T){const R=p.winPoint?[p.winPoint,p.id]:[p.id],I=R.map(E=>t(E,"backClub"));return E=>{Ce("previousContents").style.opacity=1-lt((E-.57)/.3);const C=lt((E-.18)/.7),O=s.children.length;x?h(O+I.length,O,C):M(y,w,(E-.18)/.7,y.length,a),I.forEach((F,H)=>{const{left:V}=i,D=f(R.length===2,R.length===2&&H===0),j={...D,x:V.x+D.x*V.scale,y:V.y+D.y*V.scale,scale:D.scale*V.scale},G=(T==null?void 0:T.id)===R[H],z=G?T.pose:x?d(H,O+I.length):l(y.indexOf(R[H]),y.length);!x&&!G&&(z.y-=21*z.scale);const X=R.length===2?Wo:0,U=Qn((E-X*H)/(1-X));if(e){const he=e.placement(z,j,U,x,G&&T.dragged,T==null?void 0:T.lift);F(he.pose,he.lift,he.flip);return}const J=lt(U/.89),Y=Math.sin(J*Math.PI),te=Bn(z,j,J);te.x-=(x?78:35)*Y,te.y-=(x?10:48)*Y,te.angle+=Y*(x?-6:-9),te.scale*=1+.17*Y-.022*Math.sin(Math.PI*Qn((U-.86)/.14)),F(te,Y,x?lt((U-.08)/.54):1)})}}function g(p,y,w,x){const T=y.filter(I=>!p.includes(I)),R=w?Array.from({length:w},()=>t(void 0,"backClub")):T.map(I=>t(I));return I=>{const E=lt(I/.77),C=s.children.length+w;w?h(s.children.length,C,E):M(p,y,I/.77,a,y.length),R.forEach((O,F)=>{const{right:H,narrow:V}=i,D=V?{x:H.x-120*H.scale,y:H.y,angle:5,scale:.34*H.scale/1.73}:{x:H.x,y:H.y-14*H.scale,angle:6,scale:.66*H.scale/1.73},j=w?d(s.children.length+F,C):l(y.indexOf(T[F]),y.length),G=R.length>1?.23:0,z=Qn((I-F*G)/(1-G*(R.length-1)));if(x){const Y=x(D,j,z);O(Y.pose,Y.lift,w?0:Y.flip);return}const X=lt(z),U=Math.sin(X*Math.PI),J=Bn(D,j,X);J.x+=U*(w?38:-66),J.y-=U*24,J.scale*=1+.16*U,J.angle+=U*(w?5:-9),O(J,U,w?0:lt((z-.15)/.58))})}}return{configure:c,show:m,showRival:u,arrange:b,place:A,deal:g,clear:v}}const xl=""+new URL("attack-C7Mxm5pC.wav",import.meta.url).href,El=""+new URL("clear-CwqDZkqV.wav",import.meta.url).href,Rl=""+new URL("draw-CvH1HXtO.wav",import.meta.url).href,Ol=""+new URL("flat-BV18q6uY.wav",import.meta.url).href,Il=""+new URL("long-DquXi2VH.wav",import.meta.url).href,kl=""+new URL("net-CJX-tmeU.wav",import.meta.url).href,Cl=""+new URL("overhead-DCTd96jn.wav",import.meta.url).href,Nl=""+new URL("place-C7oXp1j4.wav",import.meta.url).href,Hl=""+new URL("service-fault-BNGZosH2.mp3",import.meta.url).href,Pl=""+new URL("service-B8uMALgr.wav",import.meta.url).href,Fl=""+new URL("slice-a-69DaCR1K.wav",import.meta.url).href,Vl=""+new URL("slice-b-BBPG65Td.wav",import.meta.url).href,Dl=""+new URL("slide-nm37FZ3Y.wav",import.meta.url).href,Bl=""+new URL("smash-DRW9Lvzn.wav",import.meta.url).href,jl=""+new URL("touch-A21cUdSv.wav",import.meta.url).href;function $l(e,t,n){const o=n?4.7:2.1;for(let s=0;s<e.length;s++){const i=e[s]*o,r=Math.abs(i)-.43;t[s]=r<=0?i:Math.sign(i)*(.43-.4*Math.expm1(-r/.4))}}function _l(e,t){let n=7521,o=0,s=0,i=0;for(let r=0;r<e.length;r++){const a=r/e.length,c=r/t;n=Math.imul(n,1664525)+1013904223>>>0;const l=n/2147483648-1,d=Math.exp(-(((a-.39)/.19)**2));s+=(1-Math.exp(-2*Math.PI*(940+3200*d)/t))*(l-s),o+=(1-Math.exp(-2*Math.PI*355/t))*(s-o),i+=(1-Math.exp(-2*Math.PI*102/t))*(o-i);const h=Math.sin(2*Math.PI*(148*c-96*c*c))*Math.exp(-12*c),u=(s-o)*.48+(o-i)*2.4+i*1.7;e[r]=Math.tanh(u+h)*Math.sin(Math.PI*a)**2*(1.2-a)}}function Gl(e,t,n=!1){return t?0:Math.min(100,Math.max(0,e))*.00185*(n?.68:1)}function ql(e,t){const n={play:1,set:1.4,over:1.65,moneytime:1.85}[t]??0;return Math.min(100,Math.max(0,e))*.0015*n}function zl(e){return Vi(e,96,.022,.008)}function Ul(e){return Vi(e,22,.25,.08)}function Vi(e,t,n,o){const s=t*e.sampleRate,i=Math.min(Math.round(n*e.sampleRate),e.length-s);if(i<=0)return{start:0,end:e.duration};const r=Math.min(i,Math.round(o*e.sampleRate));for(let a=0;a<e.numberOfChannels;a++){const c=e.getChannelData(a);for(let l=i-r;l<i;l++){const d=(i-l-1)/r;c[s+l]=c[s+l]*d+c[l]*(1-d)}}return{start:i/e.sampleRate,end:(s+i)/e.sampleRate}}function Wl(e,t,n){let o=3405;const s=2*Math.PI;for(let i=0;i<e.length;i++){const r=i/t,a=s*r;o=Math.imul(o,1664525)+1013904223>>>0;const c=(o/2147483648-1)*.6*Math.exp(-530*r),l=.14*Math.sin(a*2482)+.12*Math.sin(a*2517+.2),d=.16*Math.sin(a*4163)+.09*Math.sin(a*6588),h=.41*Math.sin(a*287)+.29*Math.sin(a*758),u=Math.exp(-(n?15:83)*r),f=c+h*(n?.25:1)*Math.exp(-140*r);e[i]=.75*(1-Math.exp(-4e3*r))*(f+u*(l+d*Math.exp(-34*r)))}}const Ql=.37;function Zl(e,t){function n(o,s,i,r){const a=Math.round(o*t),c=Math.round((o+s)*t)-a;for(let l=0;l<c;l++){const d=l/t,h=d/s,u=(1-Math.exp(-d*180))**2*(1-h)**3,f=2*Math.PI*i*(d+.011*(1-Math.exp(-d*41))),m=Math.sin(f)+.38*Math.sin(1.43*f+.8),b=.45*Math.sin(2.18*f-.55)+.23*Math.sin(3.21*f);e[a+l]+=r*u*(m+(1-h)*b)}}n(0,.19,53,.84),n(.205,.165,68,.61)}const Yl=""+new URL("club-hall-DZXuNbqW.mp3",import.meta.url).href;let Ot,wn,Io,Je,Mn=0;function Xl(e,t){Ot=e,wn=Ot.createGain(),wn.gain.value=0,wn.connect(t),ms()}function Jl(e,t){const n=ql(e,t);n!==Mn&&(Mn=n,ms())}function ms(){if(Ot){if(Je){const e=Mn?.24:document.hidden?.01:.075;wn.gain.setTargetAtTime(Mn,Ot.currentTime,e);return}!Mn||Io||(Io=fetch(Yl,{priority:"low"}).then(e=>e.arrayBuffer()).then(e=>Ot.decodeAudioData(e)).then(e=>{const{start:t,end:n}=Ul(e);Je=Ot.createBufferSource(),Je.buffer=e,Je.loop=!0,Je.loopStart=t,Je.loopEnd=n,Je.connect(wn),Je.start(Ot.currentTime,t),ms()}).catch(()=>{Io=null,Je=null}))}}const Kl=""+new URL("courtside-cards-BAVjKO4C.mp3",import.meta.url).href;let Pe,Zn,Ht,It,ko,Yn,ct,Qo=0,Di=!1,oo=!1;function tn(){if(!Pe)return;const e=document.hidden?0:Gl(Qo,Di,oo);if(Zn.gain.setTargetAtTime(e,Pe.currentTime,Qo&&!document.hidden?.09:.012),!e||ct)return;if(!Yn)return Bi();ct=Pe.createBufferSource();const{start:t,end:n}=zl(Yn);ct.buffer=Yn,ct.loopStart=t,ct.loopEnd=n,ct.loop=!0,ct.connect(Ht),ct.start(Pe.currentTime)}function Bi(){!Pe||ko||(ko=fetch(Kl,{priority:"low"}).then(e=>e.arrayBuffer()).then(e=>Pe.decodeAudioData(e)).then(e=>{Yn=e,tn()}).catch(()=>{ko=null}))}function ec(e,t){Pe=e,Ht=Pe.createGain(),Zn=Pe.createGain(),Zn.gain.value=0,It=Pe.createBiquadFilter(),It.type="lowpass",It.Q.value=-3,It.frequency.value=oo?820:2e4,Ht.connect(It).connect(Zn).connect(t),document.addEventListener("visibilitychange",tn),tn()}function ji(e){Qo=e,tn()}function $i(e){Di=e,tn()}function tc(e){oo!==e&&(oo=e,It&&It.frequency.setTargetAtTime(e?820:2e4,Pe.currentTime,e?.13:.22),tn())}function nc(e){if(!Ht)return;const t=Pe.currentTime;Ht.gain.cancelScheduledValues(t),Ht.gain.setTargetAtTime(e?.32:.63,t,.006),Ht.gain.setTargetAtTime(1,t+(e?.21:.12),.15)}let Qt;function oc(){if(window.AudioContext)return Qt??(Qt=new AudioContext),Qt.state==="suspended"&&Qt.resume(),Qt}let jn;function sc(e,t){if(!jn){jn=e.createBuffer(1,Math.round(e.sampleRate*.16),e.sampleRate);const i=jn.getChannelData(0);let r=1933;for(let a=0;a<i.length;++a)r=Math.imul(1664525,r)+1013904223,i[a]=((r>>>0)/2147483648-1)*Math.sin(Math.PI*a/i.length)**2}const n=e.createBufferSource(),o=e.createBiquadFilter(),s=e.createGain();if(n.buffer=jn,o.type="bandpass",o.frequency.setValueAtTime(2400,e.currentTime),o.frequency.exponentialRampToValueAtTime(750,e.currentTime+.16),s.gain.value=.095,n.connect(o).connect(s),t&&e.createStereoPanner){n.playbackRate.value=t.rate;const i=e.createStereoPanner();i.pan.value=t.pan,s.connect(i).connect(e.destination)}else s.connect(e.destination);n.start(e.currentTime)}function Zs(e,t){if(!Qt)return;const n=Qt;if(e==="paper")return sc(n,t);({hit:[740],click:[480],win:[554,740,988],lose:[370,294]})[e].forEach((s,i)=>{const r=n.currentTime+i*.108,a=n.createOscillator(),c=n.createGain();a.type=e==="hit"?"triangle":"sine",a.frequency.setValueAtTime(s,r),e==="hit"&&a.frequency.exponentialRampToValueAtTime(160,r+.078),c.gain.setValueAtTime(1e-4,r),c.gain.exponentialRampToValueAtTime(.12,r+.003),c.gain.exponentialRampToValueAtTime(1e-4,r+(e==="click"?.058:.22)),a.connect(c),c.connect(n.destination),a.start(r),a.stop(r+.24)})}const ic=Object.assign({"./media/sounds/attack.wav":xl,"./media/sounds/clear.wav":El,"./media/sounds/draw.wav":Rl,"./media/sounds/flat.wav":Ol,"./media/sounds/long.wav":Il,"./media/sounds/net.wav":kl,"./media/sounds/overhead.wav":Cl,"./media/sounds/place.wav":Nl,"./media/sounds/service-fault.mp3":Hl,"./media/sounds/service.wav":Pl,"./media/sounds/slice-a.wav":Fl,"./media/sounds/slice-b.wav":Vl,"./media/sounds/slide.wav":Dl,"./media/sounds/smash.wav":Bl,"./media/sounds/touch.wav":jl}),Qe=new Map;let q,gt;function po(){const e=oc();if(!e||q)return;q=e,gt=q.createGain(),gt.connect(q.destination);const t=q.createBuffer(1,Math.round(q.sampleRate*Ql),q.sampleRate);Zl(t.getChannelData(0),q.sampleRate),Qe.set("heartbeat",t);const n=q.createBuffer(1,Math.round(q.sampleRate*.385),q.sampleRate);_l(n.getChannelData(0),q.sampleRate),Qe.set("smashAir",n);for(const[o,s]of Object.entries(ic)){const i=o.split("/").pop().split(".")[0];fetch(s).then(r=>r.arrayBuffer()).then(r=>q.decodeAudioData(r)).then(r=>ac(i,r)).catch(()=>{})}ec(q,gt),Xl(q,gt)}function rc(e){gt&&gt.gain.setTargetAtTime(e?0:1,q.currentTime,.006)}function qt(e,t,n=1,o=0,s=o,i=0){if(!Qe.has(e))return;const r=q.createBufferSource(),a=q.createGain();if(r.buffer=Qe.get(e),r.playbackRate.value=n,a.gain.value=t,r.connect(a),q.createStereoPanner){const c=q.createStereoPanner();c.pan.setValueAtTime(o,q.currentTime),s!==o&&c.pan.linearRampToValueAtTime(s,q.currentTime+r.buffer.duration/n),a.connect(c).connect(gt)}else a.connect(gt);return i>0&&(a.gain.setValueAtTime(0,q.currentTime),a.gain.linearRampToValueAtTime(t,q.currentTime+.006)),r.start(q.currentTime,i),()=>{a.gain.setTargetAtTime(0,q.currentTime,.003),r.stop(q.currentTime+.018)}}function ac(e,t){Qe.set(e,t);for(const n of["","power:"]){const o=n+e;if(!lc.has(o))continue;const s=q.createBuffer(1,t.length,t.sampleRate);$l(t.getChannelData(0),s.getChannelData(0),n!==""),Qe.set(o,s)}}const _i={short_serv:[.37,"touch","net"],long_serv:[.57,"service","long"],drive:[.66,"flat","attack"],attack:[.72,"attack","overhead"],rush:[.66,"overhead","flat"],smash:[.97,"power:smash","power:attack"],winningSmash:[1,"power:smash"],clear:[.76,"clear","long"],lob:[.59,"long","service"],lift:[.65,"service","clear"],defense:[.56,"flat","clear"],slice:[.53,"slice-a","slice-b"],drop:[.38,"net","touch"],netDrop:[.26,"touch","net"],spin:[.26,"touch","net"],block:[.43,"touch","flat"]},lc=new Set(Object.values(_i).flatMap(([,...e])=>e)),Ys=new Map;function cc(e){if(!q)return;const t=e==="flip",n=t?"token-air":"token-contact";if(!Qe.has(n)){const o=q.createBuffer(1,Math.round(q.sampleRate*(t?.47:.14)),q.sampleRate);Wl(o.getChannelData(0),q.sampleRate,t),Qe.set(n,o)}qt(n,e==="rock"?.085:t?.21:.26,e==="rock"?.92:1)}function dc(e,t){if(["flip","land","rock"].includes(e))return cc(e);if(e==="serviceFault")return qt("service-fault",.98,1,0,0,t);if(e==="racket"){const n=t.fire===2,o=n?"winningSmash":t.kind,[s,...i]=_i[o],r=Ys.get(o)??0;Ys.set(o,(r+1)%i.length),nc(!!t.impact);const a=(t.start[0]-800)/1040;qt(i[r],s,1,a),n&&Qe.has("smashAir")&&qt("smashAir",.52,Qe.get("smashAir").duration*1e3/t.time,(t.start[0]-800)/700,(t.end[0]-800)/700);return}if(e==="heartbeat")return qt("heartbeat",.39+.045*t,1+.009*t);if(e==="paper"||e==="draw"||e==="place"){const n=e==="paper"?"slide":e,o=e==="draw"?.4:e==="place"?.22:t?.14:.38,s=(t==null?void 0:t.pan)??(e==="draw"?.48:e==="place"?-.52:0);qt(n,o,(t==null?void 0:t.rate)??1,s)||Zs("paper",t);return}Zs(e)}const uc=`Frappes · Badminton klub Ljubljana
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
`,fc=`three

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
`,hc=`Copyright 2020 Braille Institute of America, Inc. AtkinsonHyperlegible-Italic.ttf: Copyright 2020 Braille Institute of America, Inc. AtkinsonHyperlegible-Bold.ttf: Copyright 2020 Braille Institute of America, Inc. AtkinsonHyperlegible-BoldItalic.ttf: Copyright 2020 Braille Institute of America, Inc.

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
`,pc=`Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-ThinItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-ExtraLight.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-ExtraLightItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-Light.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-LightItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-Regular.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-Italic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-Medium.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-MediumItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-SemiBold.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-SemiBoldItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-Bold.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-BoldItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-ExtraBold.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-ExtraBoldItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-Black.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-BlackItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow)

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
`,ke=[{title:"Tournoi de Pamiers",rank:"Pamiers",level:"beginner",goal:5},{title:"Coupe régionale",rank:"Région",level:"intermediate",goal:8},{title:"Championnat national",rank:"National",level:"intermediate",goal:15},{title:"Open international",rank:"International",level:"expert",goal:15},{title:"Championnat du monde",rank:"Mondial",level:"expert",goal:15}],Xs="badminton-career-v1";function mc(e){let t=[],n=!0;function o(){try{const i=JSON.parse(e().getItem(Xs)||"[]");Array.isArray(i)&&i.length<=ke.length&&i.every(r=>r===0||r===1)&&i.length>t.length&&(t=i)}catch{n=!1}return{records:[...t],persistent:n}}function s(i,r){if(o(),!(r[0]!==2||![0,1].includes(r[1])||i!==t.length||i>=ke.length)){t.push(r[1]);try{e().setItem(Xs,JSON.stringify(t))}catch{n=!1}}}return{read:o,finish:s}}const Zo="badminton-match-v1",Gi=e=>Array.isArray(e)&&e.length===2,Co=(e,t)=>Gi(e)&&e.every(n=>Number.isInteger(n)&&n>=0&&n<=t);function gc(e){var t,n,o;try{const s=JSON.parse(e().getItem(Zo));if(!s||!["solo","duo","career"].includes(s.mode)||!Object.hasOwn(Jt,s.difficulty))return null;const{game:i,round:r,elapsed:a}=s;if(!Number.isFinite(a)||a<0||!Tn.includes(i.goal)||s.mode==="career"&&(!Number.isInteger(r)||((t=ke[r])==null?void 0:t.goal)!==i.goal)||!["rally","let","point","set","over"].includes(i.phase)||![0,1].includes(i.server)||![0,1].includes(i.turn)||!Gi(i.hands)||!i.hands.every(Array.isArray)||!Array.isArray(i.deck)||!Array.isArray(i.pile)||!Array.isArray(i.services)||(i.lets??(i.lets=[Ft,Ft]),!Co(i.lets,Ft)))return null;i.top.move==="netDrop"&&((n=se[i.top.id])!=null&&n.some(l=>l.move==="spin"&&l.from===i.top.from))&&(i.top.move="spin");const c=i.hands.flat().concat(i.deck,i.pile,i.services);return c.length!==53||new Set(c).size!==53||!c.every(l=>Number.isInteger(l)&&se[l])||!((o=se[i.top.id])!=null&&o.some(l=>l.move===i.top.move))||!Co(i.scores,Ln(i.goal))||!i.sets.every(l=>Co(l,Ln(i.goal)))||!i.history.length||!Array.isArray(i.history)?null:s}catch{return null}}function qi(e,t){try{return t?e().setItem(Zo,JSON.stringify(t)):e().removeItem(Zo),!0}catch{return!1}}const yc="modulepreload",bc=function(e,t){return new URL(e,t).href},Js={},vc=function(t,n,o){let s=Promise.resolve();if(n&&n.length>0){const r=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),c=(a==null?void 0:a.nonce)||(a==null?void 0:a.getAttribute("nonce"));s=Promise.allSettled(n.map(l=>{if(l=bc(l,o),l in Js)return;Js[l]=!0;const d=l.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(!!o)for(let m=r.length-1;m>=0;m--){const b=r[m];if(b.href===l&&(!d||b.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${l}"]${h}`))return;const f=document.createElement("link");if(f.rel=d?"stylesheet":yc,d||(f.as="script"),f.crossOrigin="",f.href=l,c&&f.setAttribute("nonce",c),document.head.appendChild(f),d)return new Promise((m,b)=>{f.addEventListener("load",m),f.addEventListener("error",()=>b(new Error(`Unable to preload CSS for ${l}`)))})}))}function i(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return s.then(r=>{for(const a of r||[])a.status==="rejected"&&i(a.reason);return t().catch(i)})},Et=[{slug:"pamiers",city:"Pamiers",area:"Ariège · France",lat:43.116,lon:1.611,angle:17,elevation:28},{slug:"toulouse",city:"Toulouse",area:"Occitanie · France",lat:43.604,lon:1.444,angle:-14,elevation:28},{slug:"paris",city:"Paris",area:"Île-de-France · France",lat:48.857,lon:2.352,angle:19,elevation:43},{slug:"kuala-lumpur",city:"Kuala Lumpur",area:"Malaisie",lat:3.14,lon:101.69,angle:103,elevation:16},{slug:"tokyo",city:"Tokyo",area:"Japon",lat:35.68,lon:139.69,angle:128,elevation:24}],$n=Math.PI/180;function Fc(e,t){const n=Math.cos(t*$n);return[n*Math.sin(e*$n),Math.sin(t*$n),n*Math.cos(e*$n)]}const Vc=(e,t)=>e+((t-e)%360+540)%360-180,Xn=e=>Et.findIndex(({slug:t})=>e==="#"+t);function wc({records:e,back:t,play:n,reduced:o,city:s=-1,hasSave:i=!1}){const r=document.createElement("dialog");r.id="tour",r.setAttribute("aria-label","Carte du monde · Carrière");const a=Math.min(e.length,Et.length-1);r.innerHTML=`
 <div class="tourGrid">
 <div class="tourTop">
  <button class="tourReturn">${ae("next")} Solo</button>
  <div class="tourView" role="group" aria-label="Vue de la carte">
   <button>${ae("online")}Monde</button><button><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round"><path d="M2 21H22M4 20V10L9 5L14 10V20M14 13L20 9V20M8 21V15H11V21M9 10V12"/></svg>Ville</button>
  </div>
  <div class="tourCount"><b>${e.length} / ${Et.length}</b> <span>titres</span></div>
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
    <button title="Recentrer" aria-label="Recentrer">${ae("target")}</button>
   </div>
 </div>
 <section class="tourEvent" aria-live="polite">
   <div class="tourInfo"><div class="tourPlace"></div><h3></h3><div class="tourLevel"></div></div>
   <button class="tourPlay"></button>
 </section>
 </div>`;const c=T=>r.querySelector(T),l=c("nav"),d=c(".tourPins"),h=c(".tourPlay");let u=s>=0?s:a,f=s>=0,m;function b(){const T=Xn(location.hash);T>=0?w(T,!0):location.hash==="#monde"&&w(a)}window.addEventListener("hashchange",b);const M=[],v=[];function A(){window.removeEventListener("hashchange",b),m==null||m.dispose(),r.close(),r.remove(),(location.hash==="#monde"||Xn(location.hash)>=0)&&history.replaceState(null,"",location.pathname+location.search)}function g(){A(),t()}const p=Array.from(r.querySelectorAll(".tourView button"));function y(T){f&&u===T&&T<=e.length&&(h.disabled=!1)}function w(T,R=!1){const I=R&&(!f||u!==T);delete h.dataset.confirmed,u=T,f=R;const E=ke[T],C=Et[T],O=T>e.length,F=T<e.length;r.dataset.scene=f?"town":"world";const H=f?"#"+C.slug:"#monde";location.protocol!=="file:"&&location.hash!==H&&(!location.hash||location.hash==="#monde"||Xn(location.hash)>=0)&&history.replaceState(null,"",H),p[1].title="Visiter "+C.city,p[0].setAttribute("aria-pressed",String(!f)),p[1].setAttribute("aria-pressed",String(f)),M.forEach((V,D)=>{V.setAttribute("aria-pressed",String(T===D)),v[D].classList.toggle("chosen",T===D)}),l.scrollWidth>l.clientWidth&&(l.scrollLeft=M[T].offsetLeft-(l.clientWidth-M[T].offsetWidth)/2),f?(c(".tourPlace").textContent=C.city+" · "+C.area,c("h3").textContent=E.title,c(".tourLevel").textContent=O?"Gagnez à "+Et[T-1].city+" pour débloquer ce tournoi.":Jt[E.level].name+" · "+E.goal+" points · Deux sets gagnants",h.disabled=O||(I||!m)&&!r.classList.contains("noWebGL"),h.innerHTML=O?ae("lock")+"Verrouillé":(F?"Rejouer":"Jouer")+ae("play"),h.title=!O&&i?"Un nouveau match remplacera la partie locale en pause.":""):(c(".tourPlace").textContent="Étape "+(T+1)+" sur "+Et.length,c("h3").textContent=C.city,c(".tourLevel").textContent=C.area,h.disabled=!1,h.textContent="Entrer",h.title="Visiter "+C.city),m==null||m.focus(u,f)}Et.forEach(({city:T},R)=>{const I=R<e.length,E=R>e.length,C=document.createElement("button");C.className=I?"won":E?"locked":"available",C.innerHTML=`<i>${I?"✓":String(R+1).padStart(2,"0")}</i><span><b>${T}</b><small>${ke[R].rank==="Pamiers"?"Club":ke[R].rank}</small></span><strong>${E?ae("lock"):I?"2 – "+e[R]:ae("next")}</strong>`,C.onclick=()=>w(R,f||u===R),M.push(C),l.append(C);const O=document.createElement("button");O.className="worldPin"+(E?" locked":""),O.setAttribute("aria-label","Visiter "+T),O.innerHTML=`<span>${T}${ae("next")}</span><b>${E?ae("lock"):I?"✓":'<svg class="tourBird" viewBox="-45 -45 90 90"><use href="#nacre" transform="rotate(42)"/></svg>'}</b>`,O.hidden=!0,O.onclick=()=>w(R,!0),v.push(O),d.append(O)}),p[0].onclick=()=>w(u),p[1].onclick=()=>w(u,!0);const x=r.querySelectorAll(".tourCamera button");x[0].onclick=()=>m==null?void 0:m.changeZoom(1.2),x[1].onclick=()=>m==null?void 0:m.changeZoom(1/1.2),x[2].onclick=()=>m==null?void 0:m.focus(u,f),r.oncancel=T=>{T.preventDefault(),g()},c(".tourReturn").onclick=g,h.onclick=()=>{if(!f)return w(u,!0);if(!(u>e.length)){if(i&&!h.dataset.confirmed){h.dataset.confirmed="true",h.textContent="Remplacer la partie ?";return}n(u,A)}},document.body.append(r),r.showModal(),r.focus({preventScroll:!0}),w(u,f),vc(async()=>{const{viewer:T}=await import("./viewer-C934Q-v9.js");return{viewer:T}},__vite__mapDeps([0,1]),import.meta.url).then(({viewer:T})=>{r.open&&(m=T(c(".tourScene"),v,o,y),m.focus(u,f))}).catch(T=>{if(console.warn("Vue 3D indisponible",T),!r.open)return;r.classList.add("noWebGL"),y(u);const R=document.createElement("p");R.textContent="La 3D est indisponible sur cet appareil. Les tournois restent accessibles depuis la liste.",c(".tourScene").append(R)})}const zi={violet:"Violet",red:"Rouge",blue:"Bleu",jade:"Jade"};function Ui(e){const t=Object.hasOwn(zi,e)?e:"violet";return document.documentElement.dataset.theme=t,t}function Mc(e,t){const n=document.createElement("div");n.className="themePicker",n.setAttribute("role","group"),n.setAttribute("aria-label","Couleur du club");for(const[o,s]of Object.entries(zi)){const i=document.createElement("button");i.type="button",i.dataset.theme=o,i.setAttribute("aria-pressed",String(o===e)),i.textContent=s,i.onclick=()=>{t(Ui(o));for(const r of n.children)r.setAttribute("aria-pressed",String(r===i))},n.append(i)}return n}const N=e=>document.getElementById(e);Ba();const Mt=vl(),Wi=fa(),_e=Sl(Wi),W=N("modal"),le=N("stage"),ht=N("hand"),_t=N("content"),nn=N("home");let Q=["Vous","Ordinateur"],Ge="solo",ee=0,Yo=0,Me=0,ve=!0,rn=!1;const mo=mc(()=>localStorage),Pt=()=>Ge==="career";let yt=0;const gs=()=>localStorage;let de=gc(gs);function Nn(e=!1){ve||Le()||ue()||L.phase==="over"&&e!==!0||(de={mode:Ge,difficulty:st,game:L,round:yt,color:Yo,elapsed:bo.elapsed()},qi(gs,de))}window.addEventListener("pagehide",Nn);document.addEventListener("visibilitychange",()=>{document.hidden&&Nn()});const Le=()=>Ge==="online",ys=()=>Le()?Q[1]:"l’ordinateur",ge=()=>Ge==="duo",ue=()=>Ge==="training",go=()=>Pt()?"Carrière · "+ke[yt].rank:Le()?"Duel en ligne":ge()?"Duel local":ue()?"Entraînement":"Solo · "+Jt[st].name,Ze=Tc();let Xo=Ui(Ze.theme);function Tc(){try{return JSON.parse(localStorage.getItem("badminton-options"))||{}}catch{return{}}}function Xt(){document.body.classList.toggle("still",Z),Z&&nn.classList.remove("welcome");try{localStorage.setItem("badminton-options",JSON.stringify({theme:Xo,sound:pe,music:$t,musicVolume:so,ambience:Sn,ambienceVolume:yo,quick:xn,reduced:Z,difficulty:st}))}catch{}}function Qi(e,t){return Number.isFinite(e)?Math.max(1,Math.min(100,e)):t}let L=uo(5,!0),st=Object.hasOwn(Jt,Ze.difficulty)?Ze.difficulty:"intermediate",pe=Ze.sound??!0,$t=Ze.music??!0,so=Qi(Ze.musicVolume,45),Sn=Ze.ambience??!0,yo=Qi(Ze.ambienceVolume,20),xn=Ze.quick??!0,Z=Ze.reduced??matchMedia("(prefers-reduced-motion: reduce)").matches,ye="waiting",Te=null,ft=0,Zi,gn,bo=Ri(),K=null,Fe=null,oe=null,it=0,Jo=0;const Ve=()=>!ve&&ye==="ready"&&(!Le()||!tt.busy())&&L.phase==="rally"&&L.turn===ee,bt=()=>Ve()&&!In(L).length,Ae=(e,t)=>{if(pe)return dc(e,t)},xt=(e,t)=>N(e).setAttribute("transform",t),je=wl({cardSprite:Wi.sprite,reduced:()=>Z,hand:ht,court:N("courtBounds"),ready:()=>Ve()&&!W.open,drop:wo,preview(e,t){if(Te=e,Tt(),e===null)return;const n=Fi(L,e,xn)?"jouer":"choisir";ne(t?"Relâchez pour "+n:"Déposez la carte sur le terrain")}});function bs(){var w;je.cancel();const e=innerWidth/innerHeight,t=e<1.12,n=e<.79,o=t?1240:Math.min(2400,Math.max(1550,e*1e3)),s=Math.min(2850,Math.max(1e3,o/e)),i=800-o/2,r=[i,0,o,s].join(" ");le.classList.toggle("compact",t),N("board").setAttribute("viewBox",r);const a=n?Math.min(392,Math.max(262,s*.15)):122,c=a+16,l=t?(o-84)/1128:Math.min((o-370)/1128,(s-302-c-18)/503),d=1128*l;Zi={x:800,y:c+l*248};const h=c+503*l+18;xt("headerBand",`translate(0 ${a-77})`),xt("surface",`translate(800 ${c}) scale(${l}) translate(-800 -129)`),xt("mat",`translate(0 ${h-652})`);const u=n?96:60,f=n?305:t?173:Math.min(o*.147,287),m=n?1.4:t?.84:.86,b=n?1.42:t?.91:1,M=1600-i-f;xt("score",`translate(${i+176*m+(n?24:34)} ${u-65*m}) scale(${m})`),xt("mark",`translate(${M-98*b} ${u-26*b}) scale(${b*.81})`),xt("tools",`translate(${M} ${u+31*b}) scale(${b*.94}) translate(-1420 -39)`),xt("prompt",`translate(800 ${s-(n?55:t?38:29)}) scale(${n?1.44:t?1.15:1})`);const v=(o-d)/2,A=d/2+Math.min(v/2,174),g=t?n?Math.min(290,s*.14):Math.min(176,(s-h)*.32):0,p=t?h+g/2+4:c+l*248,y=Math.min(1.04,v/225);_e.configure({narrow:t,tall:n,boardWidth:o,baseHeight:s,header:a,headerTop:n?190:0,strip:g,trayTop:h+g,left:{x:t?310:800-A,y:p,angle:0,scale:t?1:y},right:{x:t?1143:800+A,y:p,angle:0,scale:t?n?1.23:.92:Math.min(1.09,v/205)}}),N("prevName").textContent&&Yi(),(w=K==null?void 0:K.resize)==null||w.call(K),Mt.resize(),oe!=null&&oe.render&&oe.render(Math.min(1,oe.elapsed/oe.ms))}function Lc(e){const t=document.createElementNS(ht.namespaceURI,"g");t.dataset.id=e,t.setAttribute("role","button"),t.classList.add("handCard","button"),t.innerHTML=`<rect x="-180" y="-257" width="360" height="514" fill="transparent"/>
    <g class="lift"><g transform="translate(-180 -257)">
      <rect class="edge" x="-5" y="-5" width="370" height="527" rx="22"/>
      <use href="#face-${e}"/>
      <rect class="shade" width="360" height="514" rx="20"/>
      <rect class="glint" width="360" height="514" rx="20" fill="url(#varnish)"/>
    </g></g>`;let n;const o=()=>{Ve()&&!W.open&&!je.active()&&Te!==e&&(Te=e,Tt())},s=()=>{n=null,Te===e&&!je.active()&&(Te=null,Tt())};return t.addEventListener("mouseenter",o),t.addEventListener("mouseleave",s),t.addEventListener("focus",o),t.addEventListener("blur",s),t.onpointermove=i=>{if(Z||je.active()||i.pointerType!=="mouse")return;n??(n=t.getBoundingClientRect());const r=4*((i.clientX-n.x)/n.width-.5);t.style.setProperty("--tip",Math.max(-2,Math.min(2,r))+"deg")},t.onclick=()=>wo(e),t}function Ac(e,t){const n=Ve();for(const o of Array.from(ht.children))e.includes(Number(o.dataset.id))||o.remove();e.forEach((o,s)=>{let i=ht.children[s];Number(i==null?void 0:i.dataset.id)!==o&&(i=ht.querySelector(`[data-id="${o}"]`)??Lc(o),ht.insertBefore(i,ht.children[s]??null));const r=se[o][0].move==="winPoint",a=n&&(r?as(L):On(L,o)).length>0;i.classList.toggle("playable",a),i.classList.toggle("muted",!a);const c=a?r?"à associer à un coup technique":"jouable":"indisponible";i.setAttribute("aria-label",`${s+1} · ${An(o)}, ${c}`),i.setAttribute("tabindex",n?0:-1)}),_e.arrange(t)}function Yi(){const e=N("prevName").textContent,t=le.classList.contains("compact");N("prevName").setAttribute("font-size",Math.min(t?43:27,(t?755:258)/e.length))}function Sc({top:e=L.top,handIds:t=L.hands[ee],slots:n=t.length,rivalCount:o=L.hands[1-ee].length,stock:s=L.deck.length,scores:i=L.scores}={}){const r=ue()||ye==="point"?"":xi(i,L.goal),a=en(L)-1,c=fo(ye==="point"?L.sets:L.sets.slice(0,a));le.dataset.match=r,le.toggleAttribute("data-extra",!ue()&&Math.min(...i)>=L.goal-1),N("score").classList.toggle("practice",ue());const l=ue()?"":"Set "+(a+1)+". Sets gagnés "+c.join(" à ")+".";N("board").setAttribute("aria-label",`${Q[0]} ${i[0]}, ${Q[1]} ${i[1]}. ${go()}. ${l} ${ps(r,Q,c,L.goal)}`.trim()),i.forEach((u,f)=>{const m=N("name"+f);m.textContent=Q[f],m.setAttribute("font-size",Le()&&f===1?Math.min(27,245/Q[f].length):27),N("sets"+f).textContent=c[f],N("score"+f).textContent=u}),N("goal").textContent=ue()?Me+1:L.goal,N("goal").nextElementSibling.textContent=ue()?" / 3":" PTS";const d=nt(e);N("prevName").textContent=d,_e.show(e),_e.showRival(o),N("rivalHand").setAttribute("aria-label",Q[1-ee]+" · "+o+" cartes face cachée"),Yi();const h=e.to?$e[e.to]:e.move==="joker"?"Mi-court":"Spéciale";N("arrival").textContent=h,N("arrival").setAttribute("font-size",h.length>13?18:21),N("previous").setAttribute("aria-label","Dernier coup, "+d+", "+h),N("pileCount").textContent=(bt()?"PIOCHER":"PIOCHE")+" · "+s,N("deck").classList.toggle("available",bt()),N("deck").setAttribute("aria-label",bt()?"Piocher":"Voir la pioche"),Ac(t,n)}function ne(e,t=!1){const n=N("prompt");if(N("status").textContent=e.toUpperCase(),n.classList.toggle("button",t),t)n.setAttribute("role","button"),n.setAttribute("tabindex","0"),n.setAttribute("aria-label",e);else for(const o of["role","tabindex","aria-label"])n.removeAttribute(o);N("announce").textContent!==e&&(N("announce").textContent=e)}function Tt(){var t;if(!Ve()||W.open)return;const e=Te===null?null:On(L,Te)[0];if(Mt.show(L.top,L.turn,1,e),bt()){const n=ls(L),o=n+(n===1?" essai restant":" essais restants"),s=(t=L.lets)!=null&&t[ee]?"Dernier essai avant Let":"Dernière chance";ne("Piocher · "+(L.draws===2?s:o),!0)}else Rn(L.top)?ne(nt(L.top)+" · Jouez Challenge OUT"):L.top.move==="joker"&&Te===null?ne("Joker · Repartez du mi-court gauche ou droit"):Te!==null&&se[Te][0].move==="winPoint"?ne(as(L).length?"Associez Point gagnant à votre coup":"Aucun coup technique à associer"):ne(e?nt(e)+(e.to?" → "+$e[e.to]:""):Te!==null?"Cette carte ne répond pas au coup":ue()?ot[Me].hint:ge()?Q[ee]+" · "+(ee?"Camp droit":"Camp gauche")+" · À vous de jouer":"Jouez une carte dorée par clic ou glisser-déposer")}let io;function Hn(){const e=W.open&&!["card","bonus"].includes(W.dataset.view),t=ye!=="moneytime"&&["calledOut","serveOut"].includes(L.top.move),n=!ve&&!ue()&&!e&&!t&&!["opening","waiting","handoff","challenge"].includes(ye)&&!le.classList.contains("lastDraw"),o=pe&&Sn&&!document.hidden&&(n||io),s=ye==="point"&&["set","over"].includes(L.phase),i=ye==="moneytime"?"moneytime":s?L.phase:"play";Jl(o?yo:0,n?i:"play")}function on(){clearTimeout(io),io=null}function an(){on(),Hn();const e=!ve&&!ue()&&!document.hidden&&!["opening","point","moneytime","handoff","waiting"].includes(ye)&&(!W.open||["card","bonus"].includes(W.dataset.view));bo.run(e),tc(!ve&&!!le.dataset.match)}document.addEventListener("visibilitychange",an);function ce(e,t){ye=e,le.dataset.phase=e,le.classList.remove("lastDraw"),le.classList.toggle("flight",ye==="flight"),le.classList.toggle("interactive",ye==="ready"),Te=null,Sc(t),an()}function Xi(){return oe&&!ve&&(!W.open||W.hasAttribute("data-set"))}function Oe(e,t,n){cancelAnimationFrame(it),oe={ms:e,elapsed:0,done:t,render:n},vs()}function vs(){cancelAnimationFrame(it),Xi()&&(Jo=performance.now(),it=requestAnimationFrame(Ji))}function Ji(e){var n;if(!Xi())return;oe.elapsed+=Math.max(0,Math.min(100,e-Jo)),Z&&oe.render&&(oe.elapsed=oe.ms),Jo=e;const t=Math.min(1,oe.elapsed/oe.ms);if((n=oe.render)==null||n.call(oe,t),t<1)it=requestAnimationFrame(Ji);else{const o=oe.done;oe=null,o()}}function sn(e=!1){if(ue()&&L.turn===1){ce("point"),ne("");const t=tl(Me,L.top);Ae(t?"win":"click"),Oe(Z?30:350,()=>Nc(t));return}if(L.phase==="let"){ce("point"),ne("Let · On rejoue l’échange"),Ae("click"),Oe(Z?50:680,()=>Dt(!0));return}L.phase!=="rally"?(ce("point"),ne(ge()?"Point pour "+Q[L.server]:L.server===0?"Point pour vous":"Point pour "+ys()),e||Ae(ge()||L.server===0?"win":"lose"),Oe(Z?50:680,()=>{if(ue()||!qa(L.scores,L.goal))return Dt(!0);ce("moneytime"),ne(""),K=la(le,L.scores,Z,()=>{K=null,ce("point"),Dt(!0)}),Oe(K.ms,K.finish,K.render)})):ge()&&L.turn!==ee?Fn():Le()&&L.turn===1?(ce("opponent"),ne(L.draws?Q[1]+" pioche…":"Au tour de "+Q[1])):!ge()&&L.turn===1?(ce("opponent"),ne(L.draws?"L’ordinateur pioche…":"Au tour de l’ordinateur"),Oe(L.draws?Zt.draw:Z?Zt.still:Zt.think,()=>rt(Gr(L,Pt()?ke[yt].level:st)))):(ce("ready"),Tt())}function ws(){if(!Fe)return;const e=Fe.finish();return Fe=null,$i(!1),e}function Ki(){if(!Fe||W.open)return;cancelAnimationFrame(it);const e=oe.done;oe=null,e()}function er(e){const t=1-L.turn,n=e.move==="short_serv"||e.move==="long_serv";return t===ee&&!n?e.winPoint!==void 0?nt(e):"":Q[t]+" · "+nt(e)+(e.to?" → "+$e[e.to]:"")}function vo(e=sn,t,n){ce("flight",t);const o=L.top,s=Yt(o,L.turn,n),i=d=>Mt.paint(s,d),r=s.kind==="serveOut",a=r||s.kind==="calledOut";if(a&&!Z){r||i(1),ne("");const d=r?n.move:s.challenged.kind;if(Fe=Ca(le,nt(n),d,Ae,Ki,s.kind),Fe){$i(!0),Oe(Fe.ms,()=>{const h=ws();r&&i(1),e(h)},Fe.render);return}}const c=()=>{s.start?Ae("racket",s):a||Ae("click")};if(!s.ms||Z){c(),i(1),e();return}ne(er(o)),i(0);const l=()=>{c(),Oe(s.ms,e,i)};o.move==="short_serv"||o.move==="long_serv"?Oe(Zt.serve,l):l()}function Ko(e,t,n){t(0),Oe(e,()=>{_e.clear(),n()},t)}function tr(){gn==null||gn(),gn=void 0}function xc(e,t,n){le.classList.add("lastDraw"),Hn(),ne(n?"Dernière pioche de "+ys():"Dernière pioche");const o=_e.deal(e,t,n,(r,a,c)=>Ll(r,a,Zi,c,!!n)),s=n?.18:.25;let i=!1;Ko(n?980:Uo,r=>{o(r),!i&&r>=s&&r<.4&&(i=!0,gn=Ae("heartbeat",0))},()=>{tr(),sn()})}function rt(e){if(Le())return tt.send(e);nr(e,Vo(L,e))}function nr(e,t){const n=L;if(t===n)return;const o=je.take(n.turn===ee?e.card:void 0);if(me(!1),L=t,Nn(!0),n.phase==="set"){or();return}const s=n.hands[ee],i=L.hands[ee],r=s.filter(x=>i.includes(x)),a=e.type==="play"?i.length:r.length,c=i.length-r.length,l=e.type==="play"?e.winPoint?2:1:0,d=n.turn!==ee&&e.type!=="next"?Math.max(0,L.hands[1-ee].length-n.hands[1-ee].length+l):0,h=L.hands[1-ee].length-d,u={handIds:r,slots:a,rivalCount:h,stock:e.type==="next"?L.deck.length:n.deck.length,scores:n.scores};function f(x=!1){if(Z||!(c||d)){sn(x);return}if(ce("drawing",{handIds:r,slots:a,rivalCount:h,scores:n.scores}),L.top.move!=="serveOut"&&Ae("draw"),Tl(n,e)){xc(r,i,d);return}ne(d?(Le()?Q[1]:"L’ordinateur")+" pioche…":"");const T=(e.type==="draw"?550:d?310:425)+(c+d-1)*130;Ko(T,_e.deal(r,i,d),()=>sn(x))}if(ge()&&e.type==="next"&&L.turn!==ee){Fn(!0,n.scores);return}if(e.type==="draw"){Z&&Ae("click"),f();return}function m(){vo(f,u,n.top)}if(Z||e.type==="next"){m();return}const b=L.top.move==="calledOut"||L.top.move==="serveOut";ce("placing",{...u,top:n.top}),ne(""),Ae("paper"),Mt.show(n.top,n.turn,1);const M=n.turn!==ee,v=M?Zt.place:o!=null&&o.dragged?365:540,A=b?600:v+(L.top.winPoint?110:0),g=_e.place(L.top,s,r,M,o),p=(1-Wo)*yn,y=L.top.winPoint?[p,Wo+p]:[yn];let w=0;Ko(A,x=>{g(x),w<y.length&&x>=y[w]&&(w++,Ae("place",{rate:w===1&&y.length===2?1.16:1}))},()=>{if(!b&&M){ce("flight",u),ne(er(L.top)),Oe(Zt.read,m);return}if(!b||Z)return m();ce("challenge",u),Li(L.top.move),Oe(L.top.move==="serveOut"?770:1050,m)})}function Lt(e,t=Ge,n=0,o=st,s){if(t==="training")return ro(el(n),t,n);pi({duo:t==="duo",reduced:Z,cue:Ae},(i,r,a)=>{s==null||s(),t==="career"?yt=n:(st=o,Xt()),ro(uo(e,!1,i),t,0,void 0,!1,0,a)})}function ro(e,t,n,o,s=!1,i=0,r=0){if(ws(),oe=null,cancelAnimationFrame(it),_e.clear(),me(!1),Ge=t,Me=n,ee=0,Yo=r===1?1:0,document.documentElement.dataset.colors=Yo?"orange":"violet",Q=ge()?["Joueur 1","Joueur 2"]:["Vous","Ordinateur"],o&&(Q[1]=o.seat?o.host:o.guest),L=e,bo=Ri(i),dr(),Nn(),s)return ce("waiting",ge()?{handIds:[]}:void 0),L.top.move!=="calledOut"?Mt.show(L.top,L.turn):Mt.paint({kind:"waiting"},1),o!=null&&o.accepted?hr():ge()&&L.phase==="rally"?Fn():L.phase==="rally"?sn():(ce("point",ge()?{handIds:[]}:void 0),Dt());if(ue())return Cc();or()}function or(){const e=()=>{K=null,ge()?Fn(!0):vo()};if(Z)return e();Mt.show(L.top,L.turn,0),ce("opening",ge()?{handIds:[]}:{}),ge()&&(ht.innerHTML="<g></g>".repeat(L.hands[ee].length),_e.arrange()),ne("");const t=L.sets.length?L.sets.length===1?"Deuxième set":"Set décisif":"";K=ca(le,L.top.id,Ae,e,t),Oe(K.ms,K.finish,K.render)}function wo(e){if(!Ve()||W.open||!L.hands[ee].includes(e))return;const t=Fi(L,e,xn);t?rt(jt(t)):Ec(e)}function sr(){Ve()&&(bt()?rt({type:"draw"}):Te!==null&&wo(Te))}function fe(e,t,n){var o;cancelAnimationFrame(it),Fe==null||Fe.silence(),e!=="card"&&e!=="bonus"&&je.cancel(),tr(),(o=N("pointCards"))==null||o.remove(),W.dataset.view=e,W.toggleAttribute("data-set",e==="point"&&L.phase==="set"),W.toggleAttribute("data-final",e==="point"&&L.phase==="over"),N("modalName").textContent=t,N("close").hidden=["point","handoff","brief","result","gift"].includes(e),N("enlarge").hidden=!n,n&&N("largeFace").setAttribute("href","#face-"+n),_t.replaceChildren(),W.open||W.showModal(),W.scrollTop=0,an()}function me(e=!0){var t,n,o;W.open&&(W.close(),e&&je.restore(),on(),ve&&Hn(),(t=N("pointCards"))==null||t.remove(),(o=(n=W.querySelector("section")).getAnimations)==null||o.call(n).forEach(s=>s.cancel()),e&&!ve&&(an(),Te=null,Ve()&&Tt(),vs()))}function k(e,t,n=_t){const o=document.createElement(e);return o.textContent=t,n.appendChild(o),o}function $(e,t,n="confirm",o=_t){const s=k("button",e,o);return s.className=n,s.onclick=t,s}function ir(e){return $e[e.from]+" → "+$e[e.to]}function Ks(e,t){fe("bonus","Jouer Point gagnant ?",t);const n=k("p","");n.className="selectedShot",k("strong",En[e.move],n),k("span",ir(e),n),k("p","Seul un Challenge OUT peut contrer un coup gagnant.").className="hint",$("Oui, jouer les deux cartes",()=>rt(jt(e,t))),$("Non, garder Point gagnant",()=>rt(jt(e)),"sub"),W.focus({preventScroll:!0})}function Ec(e){var r;const{faces:t,isBonus:n,bonus:o}=Ml(L,e);if(t.length===1&&o!==void 0)return Ks(t[0],o);const[s]=se[e];fe("card",An(e),e),s.from&&Rn(L.top)?k("p","Seul un Challenge OUT déjà en main peut contrer ce coup."):s.from?k("p","Réception · "+(L.top.to?$e[L.top.to]:"Mi-court au choix")):k("p",lo[s.move]);const i=t.map(a=>{const c=n?e:void 0,d=$("",()=>o!==void 0?Ks(a,o):rt(jt(a,c)),"choice");return k("strong",(o!==void 0?"Choisir":"Jouer")+" · "+Bt(a.move,a.from,c),d),a.from&&(d.dataset.color=a.from.endsWith("Left")?"blue":"red",k("span",ir(a),d)),d});t.length||(k("p",bt()?"Aucun retour possible dans votre main. Piochez pour continuer.":n?"Vous n’avez aucun coup technique valable à associer.":"Cette carte ne permet pas de répondre à ce coup.").className="hint",bt()?$("Piocher",()=>rt({type:"draw"})):$("Retour à la main",()=>me(),"sub")),(r=i[0])==null||r.focus({preventScroll:!0})}function Dt(e=!1){const t=L.server===0,n=L.phase==="over",o=L.phase==="set",s=L.phase==="let",i=fo(L.sets);let r=t?"Point pour vous !":"Point pour "+ys();n&&!Le()&&!ue()&&(de=null,qi(gs,null)),n&&(r=t?"Victoire !":"Défaite");const a=n&&t&&Pt()&&yt===ke.length-1;if(N("modalName").classList.toggle("worldTitle",a),n&&Pt()&&(mo.finish(yt,i),a&&(r="Champion du monde !")),ge()){const u=Q[L.server];r=n?u+" gagne !":"Point pour le "+u.toLowerCase()}const c=o&&ia(L.sets.length,Q[L.server],L.scores,L.server);if(o&&(r=t&&!ge()?"Point gagné !":"Point gagné par "+c.who),s&&(r="Let · On rejoue"),fe("point",r),!n){const u=xi(L.scores,L.goal),f=k("div","");f.className="nextServe",u&&k("strong",ps(u,Q,i,L.goal),f);const m=ge()?Q[L.server]+" sert":t?"Vous servez":(Le()?Q[1]:"L’ordinateur")+" sert";f.append(m+(s?" de nouveau.":o?" au début du prochain set.":" au prochain échange."))}const l=()=>{K=null,rt({type:"next"})};let d;const h=()=>{At(!1),Ss()};if(o||(n?Le()?(d=$("Revanche",tt.rematch),d.setAttribute("aria-live","polite"),tt.final(d,Q[1])):Pt()?d=t?$(a?"Voir mon palmarès":"Étape suivante",h):$("Retenter cette étape",()=>ur(yt)):d=$("Revanche",()=>Lt(L.goal)):d=$(s?"Rejouer l’échange":"Échange suivant",l)),n){const u=k("div","");u.className="finalActions",Le()?$("Voir les matchs",()=>tt.leave(!0),"sub",u):Pt()?t||$("Mon parcours",h,"sub",u):$("Changer de format",()=>lr(!0),"sub",u),$("Menu principal",()=>Le()?tt.leave():At(!1),"sub",u)}if(_a(W,ja(L,Q),Q,n?i:L.scores,s?void 0:L.server,e===!0&&!Z,n?{...Ei(L.history),breakdown:Ua(L.history),time:bo.display(),mode:go(),goal:L.goal,sets:L.sets}:null),!o)return d.focus({preventScroll:!0});Oe(3200,()=>{me(!1),ne(""),K=ra(le,c,Ae,l,Z),Oe(K.ms,K.finish,K.render)})}function Rc(){if(ye==="placing"||ye==="drawing")return;const e=L.top;fe("last",nt(e),e.id),k("p",Q[1-L.turn]+" · "+(e.from?$e[e.from]+" → "+$e[e.to]:En[e.move])),e.winPoint!==void 0?k("p","Carte Point gagnant ajoutée. Seule la carte Challenge OUT peut contrer ce coup."):e.from?k("p","Retours possibles selon la zone · "+is[e.move].map(t=>Po[t].toLowerCase()).join(", ")+"."):k("p",lo[e.move]),$("Retour au match",()=>me()),$("Historique",rr,"sub")}function Oc(){if(!(ye==="placing"||ye==="drawing")){if(bt()){rt({type:"draw"});return}fe("pile","Pioche"),k("p",L.deck.length+" cartes en réserve. Les quatre services circulent dans un paquet séparé."),k("p","Vous pouvez piocher quand aucune carte de votre main ne permet de répondre. Vous avez alors jusqu’à trois essais."),L.lets&&!ue()&&k("p","Let restant dans ce set · "+Q.map((e,t)=>e+" "+L.lets[t]).join(" · ")),$("Retour au match",()=>me())}}function rr(){fe("log","Historique");const e=k("ol","");e.className="history";for(const t of L.history.slice().reverse()){const n=t.move==="point"?"Set "+t.set+" · "+t.score:t.move==="draw"?"Pioche":t.move==="let"?"Let · échange rejoué":Bt(t.move,t.from,t.winPoint)+(t.zone?" · "+$e[t.zone]:""),o=k("li","",e);k("b",Q[t.player],o),k("span",n,o)}$("Retour au match",()=>me())}function vt(e=0){ft=(e+Rt.length)%Rt.length;const t=Rt[ft],n=se[t];fe("gallery",An(t),t),k("p","Carte "+(ft+1)+" sur "+Rt.length);for(const i of n)if(i.from){const r=k("p",nt(i)+" · "+$e[i.from]+" → "+$e[i.to]);r.className="printRow "+(i.from.endsWith("Left")?"blue":"red")}else k("p",lo[i.move]);const o=k("div","");o.className="pages",$("← Précédente",()=>vt(ft-1),"sub",o),$("Suivante →",()=>vt(ft+1),"sub",o);const s=k("select","");s.setAttribute("aria-label","Aller à la carte"),Rt.forEach((i,r)=>{const a=k("option",r+1+" · "+An(i),s);a.value=r}),s.value=ft,s.onchange=()=>vt(Number(s.value))}function Ms(){fe("help","Comment jouer"),k("p","En solo et en ligne, vous êtes à gauche. En duel local, le joueur 1 est à gauche et le joueur 2 à droite. Sur la carte, suivez les pointillés du pion jusqu’au volant blanc."),k("p","Survolez une carte dorée pour voir la cible. Cliquez dessus ou glissez-la sur le terrain. Un coup simple se joue directement par défaut. Vous confirmez les cartes spéciales, les combinaisons et les coups à plusieurs trajectoires possibles."),k("p","Sans retour possible, piochez jusqu’à trois fois. Si vous restez bloqué, votre Let annule l’échange et on le rejoue sans marquer de point. Vous avez un seul Let par set. Ensuite, votre adversaire marque."),k("p","Gagnez deux sets de 5, 8 ou 15 points. Il faut deux points d’avance. Le score maximum est de 10–9 en 5 points, 15–14 en 8 points et 21–20 en 15 points. Le vainqueur du set sert en premier après une nouvelle distribution."),k("p","Pour jouer un slice gagnant, choisissez Slice puis « Oui, jouer les deux cartes ». Seul un Challenge OUT déjà en main peut le contrer.");const e=k("details","");k("summary","Cartes spéciales",e);for(const[s,i]of Object.entries(lo)){const r=k("p","",e);k("b",En[s]+" · ",r),r.append(i)}const t=k("details","");k("summary","Service et pioche",t),k("p","Avant le match, choisissez la face violette ou orange du jeton. En duel, le joueur 1 choisit. Si la face choisie apparaît, vous servez, sinon votre adversaire sert. Le service est automatique. Ensuite, le gagnant de l’échange sert. Le service part à droite si son score est pair, à gauche s’il est impair. Les quatre cartes de service ont leur propre pioche.",t),k("p","Après un coup, le jeu complète votre main uniquement si elle passe sous sept cartes. Sans retour possible, piochez jusqu’à trois fois, même avec dix cartes ou plus. Arrêtez dès que vous pouvez jouer.",t),k("p","Vous gardez toutes vos cartes en main d’un échange à l’autre. Si vous terminez avec neuf cartes, vous reprenez avec neuf. Seules les cartes jouées retournent sous leurs pioches respectives.",t);const n=k("details","");k("summary","Table des retours",n);for(const[s,i]of Object.entries(is))k("p",Po[s]+" → "+i.map(r=>Po[r]).join(", "),n);k("p","Touches 1 à 9 puis 0 pour les cartes. Espace pour passer la distribution, piocher ou poursuivre. Échap pour la pause. Pour retrouver le menu, mettez le jeu en pause au moment de choisir une carte.").className="hint";const o=k("details","");k("summary","Licences",o),k("pre",[fc.split(`
react
`)[0],hc,pc,nl,uc].join(`
`),o),$(ve?"Retour au menu":"Retour au match",()=>me()),$("Voir les 53 cartes",()=>vt(),"sub")}function Jn(e,t,n,o=_t){const s=k("label",e,o),i=k("input","",s);return i.type="checkbox",i.checked=t,i.onchange=()=>n(i.checked),i}function ar(e){if(e!=="solo")return n=>Lt(n,e);const t=Wa(_t,st);return n=>Lt(n,e,0,t())}function lr(e=!1){fe("formats","Nouvelle partie"),e?N("close").hidden=!0:k("p","Choisissez la durée du match. La partie en cours sera remplacée.");const t=ar(Ge),n=k("div","");n.className="pages";for(const o of Tn)$(o+" points",()=>t(o),"sub",n);$("Annuler",e?Dt:Ts,"sub")}function Ts(){fe("pause","Temps mort"),k("p",ue()?ot[Me].title:go()+" · Set "+en(L)+" · "+L.goal+" points"),ue()||_t.append(Si(Q,[...L.sets.slice(0,en(L)-1),L.scores])),cr(),$("Reprendre",()=>me());const e=k("div","");if(e.className="pages",$("Historique",rr,"sub",e),$("Collection",()=>vt(),"sub",e),Le()){$("Aide",Ms,"sub",e),$("Quitter le match",()=>{fe("quit","Quitter le match ?"),k("p","La partie se terminera aussi pour "+Q[1]+"."),$("Reprendre",()=>me()),$("Confirmer le départ",()=>tt.leave(),"sub")},"sub");return}ue()?$("Recommencer le défi",()=>Lt(5,Ge,Me),"sub"):Ve()&&!Pt()&&$("Nouvelle partie",()=>lr(),"sub"),Ve()&&$("Menu principal",()=>At(!0),"sub")}function Ls(){if(!["point","gift","handoff","brief","result"].includes(W.dataset.view)){if(W.dataset.view==="formats"&&L.phase==="over"){Dt();return}me()}}W.addEventListener("cancel",e=>{e.preventDefault(),Ls()});W.addEventListener("click",e=>{e.target===W&&Ls()});N("close").onclick=Ls;N("info").onclick=Ms;N("pause").onclick=Ts;N("deck").onclick=Oc;N("previous").onclick=Rc;N("prompt").onclick=sr;N("audio").onclick=()=>{As()};document.addEventListener("pointerdown",e=>{var t,n;pe&&!((n=(t=e.target).closest)!=null&&n.call(t,"#premiere"))&&po()});window.addEventListener("keydown",e=>{var t,n,o,s;if(!((n=(t=e.target).closest)!=null&&n.call(t,"#duelChat, #chatSwitch, #tour, #premiere"))&&!(e.altKey||e.metaKey||e.ctrlKey||e.repeat)){if(Le()&&tt.busy()){e.preventDefault();return}if(pe&&po(),W.open){W.dataset.view==="gallery"&&!e.target.matches("select")&&(e.key==="ArrowRight"&&vt(ft+1),e.key==="ArrowLeft"&&vt(ft-1));return}if(!ve){if(je.active()){e.key==="Escape"&&(e.preventDefault(),je.cancel());return}if(Fe&&e.key===" "){e.preventDefault(),Ki();return}if(K){(e.key==="Escape"||e.key===" ")&&(e.preventDefault(),cancelAnimationFrame(it),oe=null,K.finish());return}if(e.key==="Escape"){e.preventDefault(),Ts();return}if((e.key===" "||e.key==="Enter")&&e.target.matches("[role=button]")){e.preventDefault(),(s=(o=e.target).onclick)==null||s.call(o);return}if(Ve()&&(e.key===" "&&(e.preventDefault(),sr()),/^\d$/.test(e.key))){const i=L.hands[ee][(Number(e.key)||10)-1];i&&wo(i)}}}});function ei(e,t,n,o,s){const i=k("div","");i.className="musicSetting";const r=(h,u)=>{s(h,u),Pn(),Xt()},a=Jn(t,o,h=>r(h),i);a.id=e+"Enabled";const c=k("div","",i);c.className="musicVolume";const l=k("input","",c);l.type="range",l.id=e+"Volume",l.min=0,l.max=100,l.setAttribute("aria-label",n);const d=k("output","",c);d.id=e+"Percent",d.setAttribute("for",l.id),l.oninput=()=>r(l.valueAsNumber>0,l.valueAsNumber)}function cr(){_t.append(Mc(Xo,e=>{Xo=e,Xt()})),Jn("Son du jeu",pe,As),ei("music","Musique d’ambiance","Volume de la musique",$t,(e,t)=>{$t=e,t&&(so=t)}),ei("ambience","Ambiance du gymnase","Volume du gymnase",Sn,(e,t)=>{Sn=e,t&&(yo=t),on(),e&&(io=setTimeout(()=>{on(),Hn()},2800))}),Pn(),Jn("Jouer les coups simples en un clic",xn,e=>{xn=e,Xt()}),Jn("Réduire les animations",Z,e=>{Z=e,Xt()})}function ti(e,t,n){const o=N(e+"Enabled");if(!o)return;const s=N(e+"Volume");o.disabled=s.disabled=!pe,o.checked=t,s.value=t?n:0,N(e+"Percent").textContent=s.value+" %"}function Pn(){ji(pe&&$t?so:0),pe||on(),Hn(),ti("music",$t,so),ti("ambience",Sn,yo);for(const e of["music","audio"])N(e).setAttribute("aria-pressed",String(pe)),N(e).setAttribute("aria-label",pe?"Couper le son":"Activer le son");N("music").firstElementChild.innerHTML=ae(pe?"volume":"mute")}function As(){pe=!pe,rc(!pe),Pn(),Xt(),pe&&(po(),Ae("click"))}function dr(){ve=!1,rn=!1,nn.classList.remove("welcome"),nn.hidden=!0,le.inert=!1,le.removeAttribute("aria-hidden"),bs()}function At(e){e&&Nn(),cancelAnimationFrame(it),rn=e,ve=!0,an(),me(!1),Te=null,le.inert=!0,le.setAttribute("aria-hidden","true"),nn.hidden=!1;const t=!!(e||de);if(N("resumeGame").hidden=!t,N("solo").classList.toggle("primary",!t),N("resumeGame").classList.toggle("primary",t),!e&&de){const n=de.mode==="duo"?"Duel local":de.mode==="career"?ke[de.round].title:"Solo";N("resumeGame").querySelector("small").textContent=n+" · Set "+en(de.game)+" · "+de.game.scores.join(" – ")}e?(N("resumeGame").querySelector("small").textContent=ue()?ot[Me].title:go()+" · Set "+en(L)+" · "+L.scores.join(" – "),N("resumeGame").focus({preventScroll:!0})):(oe=null,_e.clear())}function Ic(){if(!rn&&de)return st=de.difficulty,yt=de.round,ro(de.game,de.mode,0,null,!0,de.elapsed,de.color);dr(),ge()&&ye==="ready"?Fn():Ve()?Tt():vs(),an()}function Mo(){fe("solo","Jouer en solo");const{records:e,persistent:t}=mo.read(),n=e.length===0?"De Pamiers au Mondial":e.length===ke.length?"Champion du monde":e.length+" / "+ke.length+" titres remportés";function o(a,c,l){const d=$("",l,"soloChoice");d.setAttribute("aria-label",a);const h=k("span","",d);h.className="soloArt",h.setAttribute("aria-hidden","true");const u=k("span","",d);return k("strong",a,u),k("small",c,u),k("i","",d).innerHTML=ae("next"),h}const s=o("Mode carrière",n,()=>Ss()),i=k("img","",s);i.src=Ai,i.alt="";const r=o("Jouer contre l’ordinateur","Niveau et format au choix",()=>fr("solo"));r.innerHTML=`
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
    </svg>`,t||(k("p","Progression conservée dans cet onglet uniquement.").className="hint")}function Ss(e=-1){me(!1),wc({records:mo.read().records,back:Mo,play:ur,reduced:Z,city:e,hasSave:!!(rn||de)})}function ur(e,t){e>mo.read().records.length||!ke[e]||Lt(ke[e].goal,"career",e,st,t)}function fr(e){fe("start",e==="solo"?"Match libre":"Duel local"),e==="duo"&&k("p","Joueur 1 à gauche, joueur 2 à droite. Passez-vous l’écran entre les tours, les mains seront masquées.");const t=ar(e);k("strong","Deux sets gagnants").className="modeNote";for(const[n,o]of Tn.entries()){const s=["Match express","Match club","Match classique"][n],i=$("",()=>t(o),n===0?"pickSize confirm":"pickSize sub");k("b",s,i),k("span",o+" points",i)}e==="solo"&&(k("p","Premier service au tirage au sort. Deux points d’écart pour gagner. Score maximum 10–9, 15–14 ou 21–20 selon le format.").className="hint"),(rn||de)&&(k("p","Un nouveau match remplacera la partie en pause.").className="hint"),e==="solo"&&$("Retour",Mo,"sub soloBack")}function Fn(e=!1,t=L.scores){ee=L.turn,ce("handoff",{handIds:[],rivalCount:0,scores:t}),ne(""),fe("handoff",Q[ee]),le.dataset.match&&(k("strong",ps(le.dataset.match,Q,fo(L.sets),L.goal)).className="modeNote"),k("p","Passez l’écran au joueur "+(ee+1)+". Votre camp est à "+(ee?"droite.":"gauche.")),$("Voir ma main",()=>{me(!1),e?vo(sn,{scores:t}):(ce("ready"),Tt())}).focus({preventScroll:!0})}function kc(){fe("training","Entraînement"),k("p","Trois situations du jeu papier. Trouvez le bon coup pour réussir chaque défi."),ot.forEach(({title:e},t)=>{const n=$("",()=>Lt(5,"training",t),t?"pickSize sub":"pickSize confirm");k("b",e,n),k("span","Défi "+(t+1),n)}),rn&&(k("p","Un défi remplacera la partie en pause.").className="hint")}function Cc(){ce("brief"),ne(""),Mt.show(L.top,L.turn,0),fe("brief",ot[Me].title),k("div","Défi "+(Me+1)+" sur 3").className="modeNote",k("p",ot[Me].task),$("À moi de jouer",()=>{me(!1),vo()}).focus({preventScroll:!0}),$("Menu principal",()=>At(!1),"sub")}function Nc(e){fe("result",e?"Bien joué !":"Encore un essai ?"),k("div","Défi "+(Me+1)+" sur 3").className="modeNote",k("p",e?ot[Me].answer:ot[Me].task),e?Me<2?$("Défi suivant",()=>Lt(5,Ge,Me+1)):$("Jouer en solo",()=>{At(!1),Mo()}):$("Réessayer",()=>Lt(5,Ge,Me)),$("Menu principal",()=>At(!1),"sub")}function hr(){me(!1),ce("between"),ne("En attente de "+Q[1]+"…")}const tt=Ka({toss(e,t,n,o){return pi({online:e,reduced:Z,cue:Ae,choose:t,leave:n},(s,i)=>o(i))},begin(e,t){ro(e.game,"online",0,e,t,0,jo(e))},canSync:()=>!ve&&Le()&&!W.open&&!K&&["ready","opponent","between"].includes(ye),apply:nr,wait:hr,retry(){ye==="point"&&!W.open?Dt():W.open||(je.cancel(),Tt())},exit(){ve||(K==null||K.finish(!0),K=null,ws(),je.cancel(),At(!1))}});N("solo").onclick=Mo;N("duo").onclick=()=>fr("duo");N("training").onclick=kc;N("collection").onclick=()=>vt(13);N("help").onclick=Ms;N("openWorkshop").onclick=()=>{fe("workshop","Modifier ma copie"),k("p","1. Télécharge le projet et décompresse le fichier ZIP sur ton ordinateur.");const e=k("a","Télécharger le projet");e.className="download",e.href="https://github.com/fliiwyk/badminton-card-game/archive/refs/heads/atelier.zip",e.target="_blank",e.rel="noopener noreferrer",k("p","2. Ouvre le dossier dans ton assistant de programmation. Colle cette consigne, puis explique ton idée.");const t=$("Copier la consigne pour mon IA",async()=>{try{await navigator.clipboard.writeText(Rs.trim()),t.textContent="Consigne copiée"}catch{const n=k("textarea",Rs.trim());n.readOnly=!0,n.setAttribute("aria-label","Consigne à copier"),t.replaceWith(n),n.focus(),n.select()}},"sub");k("p","Tes essais restent sur ton ordinateur. Si tu es collaborateur, un envoi sur la branche atelier publie tes changements ici après les tests. Voir ATELIER.md.").className="hint"};N("music").onclick=As;N("resumeGame").onclick=Ic;N("prefs").onclick=()=>{fe("settings","Réglages"),cr(),$("Revoir la cinématique",()=>{me(),ao(null,!0)},"sub"),$("Terminé",()=>me())};window.addEventListener("resize",bs);bs();At(!1);Pn();tt.init();function pr(){const e=Xn(location.hash);ve&&(location.hash==="#monde"||e>=0)&&!document.querySelector("#tour,#club[open],#toss[open],#modal[data-view=gift][open]")&&Ss(e)}pr();window.addEventListener("hashchange",pr);document.body.classList.toggle("still",Z);function es(){Z||nn.classList.add("welcome")}function ao(e,t=!1){nn.classList.remove("welcome"),on(),ji(0),Ya({gift:e,audible:pe&&$t,manual:t,onGesture:pe?po:null,onPlaying:pe&&$t?Bi:null,finish(){Pn(),es()}})}function Hc(){if(!ve||document.querySelector("dialog[open]"))return;const e=N("keepsake");if(e){let o=function(s){if(t.movie&&(!Z||s))return ao(t,s);fe("gift",t.title),k("p",[t.message,t.signoff].filter(Boolean).join(`

`)),$("Découvrir le jeu",()=>{me(),es();try{sessionStorage.setItem("bc-unwrapped","1")}catch{}}).focus({preventScroll:!0})};const t=JSON.parse(e.textContent),n=N("letter");if(n.hidden=!1,n.querySelector("span").textContent=t.title,n.onclick=()=>o(!!t.movie&&!Z),!Gs(!0)&&!location.hash)return o(!1)}if(location.hash==="#intro"||!e&&!de&&!location.hash&&!Z&&!Gs(!1))return ao(null);es()}Hc();window.addEventListener("hashchange",()=>{location.hash==="#intro"&&ve&&!document.querySelector("dialog[open]")&&ao(null)});export{Vc as c,Fc as d,$n as r,Et as s};
