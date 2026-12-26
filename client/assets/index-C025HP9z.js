const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./viewer-g8CXYDZo.js","./three-BhQXMwNY.js"])))=>i.map(i=>d[i]);
import{S as Jo,P as Ks,G as Ko,M as Ne,a as es,V as pt,E as ei,C as No,I as dr,O as ur,b as Tt,T as fr,c as Xn,L as hr,d as ts,B as pr,F as As,D as ti,e as mr,R as gr,f as yr,g as br,h as ni,i as oi,H as si,j as jn,W as ii,k as vr,m as wr,l as Tr,n as Mr}from"./three-BhQXMwNY.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function n(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function o(s){if(s.ep)return;s.ep=!0;const i=n(s);fetch(s.href,i)}})();const Ss=`Je souhaite essayer une modification dans ma copie de BadmintonCard. Lis ATELIER.md et AGENTS.md. Travaille uniquement dans ce dossier. Conserve une copie de départ et mes changements précédents. Vérifie que le jeu démarre, puis demande-moi quelle idée je veux essayer. Après mes indications, applique seulement la modification demandée. Lance les tests et ouvre l’atelier local pour que je puisse jouer. Explique-moi comment revenir en arrière. Ne publie rien et ne modifie aucun dépôt distant.
`,Lr=`<main id="stage">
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
</dialog>`,Ar=`<!-- Orthographic court and gym floor. Bounds are shared with the animation. -->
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
`,Sr=`<defs>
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
`,Er=`<g id="headerBand"><path fill="#142f3a" d="M-750 -450H2350V77H-750Z"/>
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
`,xr=""+new URL("grain-DU9pqaDB.png",import.meta.url).href,Rr=""+new URL("bird-5P7l3XEl.webp",import.meta.url).href;class ri{constructor(t,n,o=!1){this.isPlayable=!1,this.id=t,this.type=n,this.isPlayable=o}getId(){return this.id}getType(){return this.type}setId(t){this.id=t}setType(t){this.type=t}toJSON(){return{id:this.id,type:this.type,isPlayable:this.isPlayable,class:"Card"}}}const ns={short_serv:["drive","block","lob","attack"],long_serv:["clear","drop","slice","smash"],drop:["netDrop","lift","rush","drive"],netDrop:["netDrop","lift","rush"],lift:["clear","drop","slice","smash"],lob:["clear","drop","slice","smash"],drive:["drive","block","lob","attack","defense","drop"],block:["netDrop","lift","rush"],clear:["clear","slice","smash","drop"],slice:["netDrop","lift","drive"],smash:["defense","block","lob","lift"],rush:["block","lob","lift","defense","drive"],attack:["block","lob","lift","defense","drive"],defense:["clear","drop","slice","smash"]};function Ho(e,t){const n=ns[e];return(n==null?void 0:n.includes(t))??!1}class _ extends ri{constructor(t,n,o,s,i,r,a,l,c){super(t,n,o),this.first_position=s,this.second_position=i,this.first_target=r,this.second_target=a,this.first_shot=l,this.second_shot=c}canPlayOnTechnical(t){const n=t.current_shot??"";return this.first_position===t.target&&Ho(n,this.first_shot)||this.second_position===t.target&&Ho(n,this.second_shot)}getfirstPosition(){return this.first_position}getsecondPosition(){return this.second_position}getfirstTarget(){return this.first_target}getsecondTarget(){return this.second_target}getfirstShot(){return this.first_shot}getsecondShot(){return this.second_shot}getCurrentShot(){return this.current_shot??""}setCurrentShot(t){this.current_shot=t}setfirstPosition(t){this.first_position=t}setsecondPosition(t){this.second_position=t}setfirstTarget(t){this.first_target=t}setsecondTarget(t){this.second_target=t}setfirstShot(t){this.first_shot=t}setsecondShot(t){this.second_shot=t}setWinningShot(t){this.current_shot=t}toJSON(){return{id:this.id,type:this.type,isPlayable:this.isPlayable,class:"TechnicalShot",first_position:this.first_position,second_position:this.second_position,first_target:this.first_target,second_target:this.second_target,first_shot:this.first_shot,second_shot:this.second_shot,current_shot:this.current_shot,target:this.target}}}class Ue extends ri{constructor(t,n,o,s){super(t,n,o),this.description=s}isCardPlayable(t){if(t instanceof Ue)return this.description==="calledOut"&&(t.description==="winPoint"||t.description==="winningSmash");if(t instanceof _){if(this.getDescription()==="serveOut")return t.getType()==="serve";if(this.getDescription()==="winningSmash")return t.current_shot==="clear"||t.current_shot==="lob"||t.current_shot==="lift"||t.current_shot==="defense"||t.current_shot==="long_serv";if(this.getDescription()==="joker")return t.getType()==="technical"||t.getType()==="serve";if(this.getDescription()==="winPoint")return!1}return!1}getDescription(){return this.description}setDescription(t){this.description=t}effectActivated(){console.log("Effect activated")}toJSON(){return{id:this.id,type:this.type,isPlayable:this.isPlayable,description:this.description,class:"SpecialCard"}}}const ai=[new _(1,"serve",!1,"midLeft","midRight","midLeft","midRight","short_serv","short_serv"),new _(2,"serve",!1,"midLeft","midRight","longLeft","longRight","long_serv","long_serv"),new _(3,"serve",!1,"midLeft","midRight","midLeft","longRight","short_serv","long_serv"),new _(4,"serve",!1,"midLeft","midRight","longLeft","midRight","long_serv","short_serv"),new _(5,"technical",!1,"longLeft","longRight","shortLeft","shortRight","slice","slice"),new _(6,"technical",!1,"longLeft","longRight","longLeft","shortLeft","clear","drop"),new _(7,"technical",!1,"shortLeft","midRight","shortRight","midLeft","netDrop","attack"),new _(8,"technical",!1,"shortRight","midRight","shortRight","midLeft","netDrop","drop"),new _(9,"technical",!1,"longLeft","longRight","longLeft","longRight","clear","clear"),new _(10,"technical",!1,"shortLeft","shortRight","longLeft","longRight","lift","lift"),new _(11,"technical",!1,"midLeft","midRight","midRight","longLeft","smash","smash"),new _(12,"technical",!1,"longLeft","midRight","midLeft","longRight","smash","smash"),new _(13,"technical",!1,"shortLeft","longRight","shortLeft","longRight","netDrop","clear"),new _(14,"technical",!1,"midLeft","midRight","shortLeft","midRight","block","drive"),new _(15,"technical",!1,"longLeft","longRight","midLeft","longRight","defense","defense"),new _(16,"technical",!1,"midLeft","longRight","longLeft","shortLeft","lob","drop"),new _(17,"technical",!1,"shortLeft","midRight","midRight","midLeft","rush","attack"),new _(18,"technical",!1,"midLeft","midRight","longRight","longLeft","lob","defense"),new _(19,"technical",!1,"shortLeft","shortRight","shortLeft","midRight","netDrop","drive"),new _(20,"technical",!1,"longLeft","longRight","shortLeft","midRight","drop","drive"),new _(21,"technical",!1,"longLeft","midRight","midLeft","shortRight","slice","block"),new _(22,"technical",!1,"midLeft","shortRight","midRight","shortLeft","attack","netDrop"),new _(23,"technical",!1,"midLeft","shortRight","shortLeft","midLeft","block","drive"),new _(24,"technical",!1,"longLeft","longRight","longRight","shortLeft","clear","drop"),new _(25,"technical",!1,"longLeft","shortRight","midRight","shortRight","drop","netDrop"),new _(26,"technical",!1,"longLeft","midRight","midLeft","shortRight","slice","block"),new _(27,"technical",!1,"shortLeft","longRight","midRight","midLeft","drive","drop"),new _(28,"technical",!1,"longLeft","longRight","longRight","midLeft","defense","defense"),new _(29,"technical",!1,"longLeft","longRight","shortRight","longLeft","drop","clear"),new _(30,"technical",!1,"midLeft","midRight","shortRight","shortLeft","drop","drop"),new _(31,"technical",!1,"midLeft","shortRight","midLeft","longLeft","drive","lift"),new _(32,"technical",!1,"shortLeft","shortRight","midLeft","shortLeft","rush","netDrop"),new _(33,"technical",!1,"shortLeft","shortRight","longRight","midLeft","lift","drive"),new _(34,"technical",!1,"midLeft","midRight","longLeft","longRight","lob","lob"),new _(35,"technical",!1,"shortLeft","shortRight","midLeft","longRight","rush","lift"),new _(36,"technical",!1,"midLeft","midRight","midLeft","shortLeft","defense","block"),new _(37,"technical",!1,"longRight","shortRight","midRight","longLeft","slice","rush"),new _(38,"technical",!1,"longLeft","midRight","shortRight","midRight","drop","smash"),new _(39,"technical",!1,"longLeft","shortRight","shortRight","longRight","drop","lift"),new _(40,"technical",!1,"longLeft","shortRight","longRight","midRight","clear","drive"),new _(41,"technical",!1,"shortLeft","shortRight","longRight","longLeft","rush","lift"),new _(42,"technical",!1,"midLeft","midRight","midRight","shortLeft","defense","block"),new _(43,"technical",!1,"shortLeft","longLeft","shortLeft","midLeft","netDrop","slice"),new _(44,"technical",!1,"longRight","midRight","longRight","midLeft","clear","drive"),new _(45,"technical",!1,"shortLeft","midLeft","shortRight","shortLeft","netDrop","block"),new Ue(46,"special",!1,"winPoint"),new Ue(47,"special",!1,"winPoint"),new Ue(48,"special",!1,"winPoint"),new Ue(49,"special",!1,"calledOut"),new Ue(50,"special",!1,"calledOut"),new Ue(51,"special",!1,"joker"),new Ue(52,"special",!1,"serveOut"),new Ue(53,"special",!1,"winningSmash")],En={short_serv:"Service court",long_serv:"Service long",drop:"Amorti",netDrop:"Contre-amorti",clear:"Dégagé",lob:"Lob",lift:"Lift",block:"Bloc",smash:"Smash",defense:"Défense",drive:"Mi-court",rush:"Rush",slice:"Slice",attack:"Attaque",serveOut:"Faute de service",winningSmash:"Smash gagnant",winPoint:"Point gagnant",calledOut:"Challenge OUT",joker:"Joker"},ao={winPoint:"Gardez cette carte pour plus tard ou ajoutez-la à votre coup technique. Vous marquez, sauf si l’adversaire joue Challenge OUT.",calledOut:"Contrez un coup accompagné de Point gagnant ou la carte Smash gagnant. Vous devez déjà avoir OUT en main. Vous marquez et prenez le service.",winningSmash:"Sur un dégagé, un lob, un lift, une défense ou un service long, vous marquez sauf si l’adversaire joue Challenge OUT.",serveOut:"Le service adverse finit dans le filet. Vous marquez le point et prenez le service.",joker:"Sur un service ou un coup technique ordinaire, vous imposez un retour technique depuis le mi-court gauche ou droit."};function Bt(e,t,n){const o=En[e];return n===void 0?o:o+(e==="defense"||e==="attack"?" gagnante":" gagnant")}const Po=En,Xt={beginner:{name:"Débutant",detail:"Il varie les coups et tente peu de combinaisons."},intermediate:{name:"Intermédiaire",detail:"Il combine ses cartes et garde son Joker en réserve."},expert:{name:"Expert",detail:"Il mémorise les cartes jouées et anticipe vos retours."}};function kr(e,t){const n=new Set([...e.hand,...e.pile]);let o=e.stock;for(let s=e.history.length-1;s>=0;s--){const i=e.history[s];if(!(i.move!=="point"&&i.move!=="let")){if(i.set!==e.set||!i.played||i.played.length>o)break;for(const r of i.played)n.add(r);o-=i.played.length}}return{unseen:new Set(t.filter(s=>!n.has(s))),unknownStock:o}}function Es(e,t,n){if(!t)return 1;if(n>e-t)return 0;let o=1;for(let s=0;s<n;s++)o*=1-t/(e-s);return o}function Or(e,t){const n=Object.values(e).filter(([l])=>l.move!=="short_serv"&&l.move!=="long_serv"),o=n.map(([l])=>l.id),s=n.flat(),i=new Map(s.map(l=>[l,s.filter(c=>t(l,c))])),r=s.filter(l=>l.move==="calledOut");function a(l){const{unseen:c,unknownStock:d}=kr(l,o),h=new Set(l.hand),f=r.filter(A=>c.has(A.id)).length,u=Es(c.size,f,l.opposingCount),m=l.decisive?0:.1,y=f?u-m:1;let L=-1/0,T={face:l.moves[0]};for(const A of l.moves){if(A.move==="winningSmash"){u>L&&(L=u,T={face:A});continue}const b=i.get(A).filter(x=>c.has(x.id)),p=new Set(b.map(x=>x.id)).size,g=Es(c.size,p,l.opposingCount+Math.min(3,d)),S=b.filter(x=>i.get(x).some(R=>R.id!==A.id&&h.has(R.id))).length/Math.max(1,b.length),v=g+(1-g)*(.18+.48*S)-(A.move==="joker"?m:0);v>L&&(L=v,T={face:A}),A.from&&l.bonus!==void 0&&y>L&&(L=y,T={face:A,bonus:l.bonus})}return T}return(l,c,d)=>{const h=y=>y[Math.floor(d()*y.length)];if(c==="beginner"){const y=h(l.moves);return{face:y,bonus:y.from&&d()<.3?l.bonus:void 0}}const f=l.moves.find(y=>y.move==="calledOut"||y.move==="serveOut");if(f)return{face:f};if(c==="expert")return a(l);const u=l.moves.find(y=>y.move==="winningSmash");if(u)return{face:u};const m=l.moves.filter(y=>y.from);return m.length?{face:h(m),bonus:l.bonus}:{face:l.moves[0]}}}const Tn=[5,8,15],Ir={5:10,8:15,15:21},Mn=e=>Ir[e]??21,Vt=1,$e={shortLeft:"Filet gauche",shortRight:"Filet droit",midLeft:"Mi-court gauche",midRight:"Mi-court droit",longLeft:"Fond gauche",longRight:"Fond droit"},ie={};for(const e of ai){const t=e.id;"first_shot"in e?ie[t]=[{id:t,move:e.first_shot,from:e.first_position,to:e.first_target},{id:t,move:e.second_shot,from:e.second_position,to:e.second_target}]:ie[t]=[{id:t,move:e.description}]}function $n(e){const t=[...e];for(let n=t.length-1;n>0;n--){const o=Math.floor(Math.random()*(n+1));[t[n],t[o]]=[t[o],t[n]]}return t}const Jt=e=>e===0?1:0,xs=e=>e.move==="short_serv"||e.move==="long_serv",xn=e=>e.winPoint!==void 0||e.move==="winningSmash";function os(e,t){var n;if(xs(t)||t.move==="winPoint")return!1;if(xn(e))return t.move==="calledOut";if(e.move==="joker")return!!((n=t.from)!=null&&n.startsWith("mid"));if(!e.to)return!1;switch(t.move){case"serveOut":return xs(e);case"calledOut":return!1;case"joker":return!0;case"winningSmash":return["clear","lob","lift","defense","long_serv"].includes(e.move);default:return t.from===e.to&&Ho(e.move,t.move)}}function Rn(e,t){return ie[t].filter(n=>os(e.top,n))}function kn(e){return e.hands[e.turn].flatMap(t=>Rn(e,t))}function lo(e){return e.hands[e.turn].find(t=>ie[t][0].move==="winPoint")}function ss(e){return e.phase!=="rally"||lo(e)===void 0?[]:kn(e).filter(t=>t.from!==void 0)}function li(e){const t=e.services.shift();e.services.push(t),e.top=ie[t][e.scores[e.server]%2===0?1:0],e.turn=Jt(e.server),e.draws=0,e.phase="rally",e.pointReason="",e.history.push({player:e.server,move:e.top.move,from:e.top.from,zone:e.top.to}),Fo(e)}function co(e=15,t=!1,n=1){const o=t?[9,15,12,16,5,46,51]:[],s=ai.filter(l=>l.type!=="serve").map(l=>l.id),i=$n(s.filter(l=>!o.includes(l))),a={hands:[t?o:i.splice(0,7),i.splice(0,7)],deck:i,services:t?[2,...$n([1,3,4])]:$n([1,2,3,4]),pile:[],scores:[0,0],sets:[],goal:e,turn:0,top:ie[2][1],draws:0,lets:[Vt,Vt],server:n,phase:"rally",pointReason:"",history:[]};return li(a),a}function is(e){return Math.max(0,Math.min(3-e.draws,e.deck.length))}function uo(e){const t=[0,0];for(const[n,o]of e)t[n>o?0:1]++;return t}function Kt(e){return e.sets.length+(e.phase==="over"||e.phase==="set"?0:1)}function Ct(e,t,n){return e>=n&&(e-t>=2||e>=Mn(n))}function Jn(e,t,n){e.scores[t]++,e.server=t,e.pointReason=n,e.history.push({player:t,move:"point",score:e.scores.join(" – "),set:e.sets.length+1,played:e.pile}),e.phase="point",Ct(e.scores[t],e.scores[Jt(t)],e.goal)&&(e.sets=[...e.sets,e.scores],e.phase=uo(e.sets)[t]===2?"over":"set")}function Cr(e,t){e.lets[e.turn]--,e.pointReason=t+" · Let",e.history.push({player:e.turn,move:"let",score:e.scores.join(" – "),set:e.sets.length+1,played:e.pile}),e.phase="let"}function Fo(e){if(!kn(e).length){if(xn(e.top))Jn(e,Jt(e.turn),Bt(e.top.move,e.top.from,e.top.winPoint)+" · Aucun Challenge OUT");else if(is(e)===0){const t=e.draws===3?"Trois pioches sans réponse":"Pioche épuisée";e.lets[e.turn]>0?Cr(e,t):Jn(e,Jt(e.turn),t)}}}function Rs(e,t){for(;e.length<7&&t.length;)e.push(t.shift())}function Vo(e,t){var i,r;if(t.type==="next"&&e.phase==="set"){const a=co(e.goal,!1,e.server);return{...a,sets:e.sets,history:[...e.history,...a.history]}}const n={...e,scores:[...e.scores],hands:[[...e.hands[0]],[...e.hands[1]]],deck:[...e.deck],services:[...e.services],pile:[...e.pile],history:[...e.history],lets:[...e.lets??[Vt,Vt]]};if(t.type==="next"){if(n.phase!=="point"&&n.phase!=="let")return e;n.deck.push(...$n(n.pile)),n.pile=[];for(const a of n.hands)Rs(a,n.deck);return li(n),n}if(n.phase!=="rally")return e;const o=n.turn,s=n.hands[o];if(t.type==="draw"){if(kn(n).length||!is(n))return e;s.push(n.deck.shift()),n.draws++,n.history.push({player:o,move:"draw"}),Fo(n)}else if(t.type==="play"){const a=s.indexOf(t.card),l=(i=ie[t.card])==null?void 0:i[t.face];if(a===-1||!l||!os(n.top,l))return e;const c=t.winPoint;if(c!==void 0&&(!s.includes(c)||((r=ie[c])==null?void 0:r[0].move)!=="winPoint"||!l.from))return e;switch(s.splice(a,1),n.pile.push(l.id),c!==void 0&&(s.splice(s.indexOf(c),1),n.pile.push(c)),n.top=l.move==="winningSmash"?{...l,smashFrom:e.top.to}:c===void 0?l:{...l,winPoint:c},n.history.push({player:o,move:l.move,from:l.from,zone:l.to,winPoint:c}),Rs(s,n.deck),n.turn=Jt(o),n.draws=0,l.move){case"serveOut":Jn(n,o,"Faute de service");break;case"calledOut":Jn(n,o,"Challenge OUT sur "+Bt(e.top.move,e.top.from,e.top.winPoint).toLowerCase());break;default:Fo(n)}}return n}function jt(e,t){return{type:"play",card:e.id,face:ie[e.id].indexOf(e),winPoint:t}}const Nr=Or(ie,os);function Hr(e,t="intermediate",n=Math.random){const o=kn(e);if(!o.length)return{type:"draw"};const s=e.turn,i=Jt(s),[r,a]=[e.scores[s],e.scores[i]],{face:l,bonus:c}=Nr({moves:o,hand:e.hands[s],bonus:lo(e),opposingCount:e.hands[i].length,stock:e.deck.length,pile:e.pile,history:e.history,set:Kt(e),decisive:Ct(r+1,a,e.goal)||Ct(a+1,r,e.goal)},t,n);return jt(l,c)}function rs(e,t){const n=e.startsWith("short")?.415:e.startsWith("mid")?.254:.093,o=e.endsWith("Left")?.255:.745;return t===0?{x:n,y:o}:{x:1-n,y:1-o}}function Pr(e,t){const{x:n,y:o}=rs(e,t);return{x:o*100,y:(1-n)*140}}const kt=[1,2,3,4,5,6,46,7,8,45,9,10,11,12,49,13,14,15,16,47,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,48,50,52,53,39,40,41,42,43,44,51];let ks=121419;const Mo=()=>(ks=Math.imul(ks,1664525)+1013904223>>>0)/4294967296,Do=(e,t)=>Array.from({length:e},(n,o)=>t(o)).join(""),Fr=Do(27,e=>{let t="",n=-892+Math.round(Mo()*306),o=75+e*22;for(;n<2100;){const s=216+Math.round(Mo()*163);t+='<rect x="'+n+'" y="'+o+'" width="'+s+'" height="22" fill="'+["#d39e67","#deae73","#dfb277","#d49e67","#d5a26c","#e0ad71"][Math.floor(Mo()*6)]+'" stroke="#b2855d" stroke-opacity=".62" stroke-width="1"/>',t+='<path d="M'+(n+20)+" "+(o+7)+"q"+s*.2+" -3 "+s*.65+" 1l-"+s*.21+' -.3" fill="none" stroke="#885235" stroke-opacity=".19"/>',n+=s}return t}),Vr=[0,0].map((e,t)=>'<g transform="translate('+(t?63:-63)+' 67)"><rect x="-37" y="-42" width="74" height="92" rx="8" fill="#10232a"/><rect x="-35" y="-42" width="70" height="87" rx="7" fill="#f3e7c7"/><path d="M-35 2h70v37q0 6 -6 6h-58q-6 0 -6 -6Z" fill="#e1d7bc"/><text id="score'+t+'" y="28" font-size="80" font-weight="800" fill="#142f3a">'+e+'</text><path d="M-35 2H35" stroke="#685f4a" opacity=".6" stroke-width="1.8"/><path d="M-18 -47v12M18 -47v12" stroke="#102231" stroke-width="8" stroke-linecap="round"/><path d="M-19 -47v10M17 -47v10" stroke="#a9b5a7" stroke-width="3" stroke-linecap="round"/></g>').join(""),Os=(e,t)=>{const n=Pr(e,t);return[n.x*2.98,n.y*2.94]};function Is(e){const t=e.map(({from:n,to:o})=>{const[s,i]=Os(n,0),[r,a]=Os(o,1),l=n.endsWith("Left")?"#113faa":"#c73335",c=Math.atan2(r-s,i-a)*180/Math.PI;return{path:'<path d="M'+s+" "+i+"L"+r+" "+a+'" fill="none" stroke="'+l+'" stroke-dasharray="8 12" stroke-linecap="round" stroke-width="7.5"/>',ends:'<g transform="translate('+s+" "+i+") rotate("+c+')"><path d="M-25 -14Q-27 21 0 21Q27 21 25 -14" fill="none" stroke="'+l+'" stroke-width="9" stroke-linecap="round"/><circle r="16" stroke="#f6f1d8" stroke-width="3" fill="'+l+'"/></g><g transform="translate('+r+" "+a+") rotate("+c+')" class="whiteBird"><use href="#birdPrint"/></g>'}});return'<rect width="298" height="412" rx="3" fill="#66b67d"/><path d="M0 0H298V412H0ZM23 0V412M275 0V412M0 24H298M0 388H298M149 0V144M149 268V412M0 144H298M0 268H298" stroke="#fffde8" stroke-width="4" fill="none"/><path d="M0 206H298" stroke="#f8f6dd" stroke-dasharray="9 6" stroke-width="5"/><path d="M-3 197V215M301 197V215" stroke-width="7" stroke="#263641"/>'+t.map(n=>n.path).join("")+t.map(n=>n.ends).join("")}const Dr=["shortLeft","midLeft","longLeft","shortRight","midRight","longRight"].map(e=>({from:e,to:e.endsWith("Left")?"midRight":"midLeft"})),nt=e=>Bt(e.move,e.from,e.winPoint),Ln=e=>[...new Set(ie[e].map(nt))].join(" / ");function Br(e){const t={winPoint:"POINT",winningSmash:"SMASH",calledOut:"OUT !",serveOut:"FAUTE"}[e],n={winPoint:"GAGNANT",winningSmash:"GAGNANT",calledOut:"CHALLENGE",serveOut:"DE SERVICE"}[e],o=`<g transform="translate(152 55) skewY(-15)">
    <path d="M0 0H120V158H0Z" fill="#12172c"/>
    <g fill="none" stroke="#9e9bd7" stroke-width="3">
      ${Do(7,i=>`<path d="M${i*19} 0q${(7-i)*5} 65 0 157"/>`)}
      ${Do(8,i=>`<path d="M0 ${i*19}h120"/>`)}
    </g>
    <path d="M-4 0H123" stroke="#f8f6ff" stroke-width="14"/>
  </g><g class="whiteBird" transform="translate(109 114) rotate(77) scale(2.03)"><use href="#birdPrint"/></g>`;return'<rect width="298" height="412" rx="4" fill="#41876f"/>'+(e==="winPoint"?'<path fill="none" stroke="#f8d182" stroke-width="14" d="M92 57H55Q48 134 133 136M206 57H243Q251 134 165 136"/><path fill="#f3bf52" d="M86 34H212Q210 144 160 148V177H191V192H107V177H139V148Q87 142 86 34Z"/><path d="M104 47H117Q116 111 139 133Q106 119 104 47" fill="#fff1be"/>':e==="winningSmash"?'<path d="M18 45L207 119L139 123L177 156Z" fill="#e05236"/><g transform="translate(193 139) rotate(126) scale(2.5)" class="whiteBird"><use href="#birdPrint"/></g>':e==="serveOut"?o:'<path d="M0 184L298 68" stroke="#fff5da" stroke-width="14"/><circle cx="127" cy="93" r="13" fill="#182f39"/><g class="whiteBird" transform="translate(163 79) rotate(-118) scale(1.86)"><use href="#birdPrint"/></g>')+'<g font-family="Barlow" font-weight="900" font-style="italic" text-anchor="middle" transform="rotate(-6 149 274)"><text x="149" y="280" font-size="80" fill="#fff4d8">'+t+'</text><text x="149" y="341" font-size="56" fill="#ffda82">'+n+"</text></g>"}function jr(e){const t=ie[e],n=t[0],o=t.every(c=>c.move==="smash"),s=n.from?Ln(e).toUpperCase():n.move==="joker"?"JOKER":"SPÉCIALE",i=n.from?Is(t):n.move==="joker"?Is(Dr):Br(n.move),r=e<=4?"#b5463c":"#795087",a=o?61:Math.min(51,Math.floor(583/s.length));return'<g id="face-'+e+'"><rect y="6" width="360" height="514" rx="15" fill="#a58f73"/><rect width="360" height="514" rx="15" fill="'+r+'"/><rect x="5" y="5" width="350" height="504" rx="11" fill="none" stroke="#f1cbbd" stroke-opacity=".44" stroke-width="2.5"/>'+(o?'<path d="M37 24H70L62 36H79L47 60L52 44H35L44 33H31Z" fill="#ffcc72"/>':"")+'<text x="180" y="'+(39+a*.33)+'" font-family="Barlow" font-size="'+a+'" font-weight="'+(o?900:800)+'" font-style="'+(o?"italic":"normal")+'" text-anchor="middle" fill="'+(n.from?"#fff3d4":"#ffdc8d")+'">'+s+'</text><g transform="translate(31 77)">'+i+'</g><rect width="360" height="514" rx="15" fill="url(#paper)" opacity=".07"/></g>'}function $r(e){const n={paper:'<pattern id="paper" patternUnits="userSpaceOnUse" width="192" height="192"><image href="'+xr+'" width="192" height="192"/></pattern><image id="birdPrint" x="-35" y="-35" width="70" height="70" href="'+Rr+'"/>',faces:kt.map(jr).join(""),hall:Ar.replace("@@PLANKS@@",Fr),desk:Sr,head:Er.replace("@@SCORES@@",Vr)};e.innerHTML=Lr.replace(/@@(\w+)@@/g,(o,s)=>n[s])}const Ke=(e,t,n)=>e+(t-e)*n;function as(e){return e=Math.max(0,Math.min(1,e)),e*e*(3-2*e)}function _r(e,t,n,o,s){const i=as(Math.hypot(t,n)/(180*e.scale)),r=Math.tanh(t/(500*e.scale)),a=s?0:i;return{pose:{x:e.x+t,y:e.y+n-(o?148*i:14*a)*e.scale,scale:e.scale,angle:Ke(e.angle,-2.5*r,a),pitch:-9*a,yaw:12*r*a},lift:a}}function qr(e,t,n,o){const s=as(o),i=4*s*(1-s)*n,r=Math.tanh((t.x-e.x)/300);return{pose:{x:Ke(e.x,t.x,s),y:Ke(e.y,t.y,s)-36*i,scale:Ke(e.scale,t.scale,s),angle:Ke(e.angle,t.angle,s)+4*i*r,pitch:e.pitch*(1-s)+6*i,yaw:e.yaw*(1-s)-14*i*r},lift:n*(1-s)}}function Gr(e,t,n,o,s){const r=Math.abs(t.y-e.y)>160*e.scale?0:.16*o/Math.max(1,s-1),a=as((n-r)/(1-r)),l=4*a*(1-a)*Math.tanh((t.x-e.x)/160);return{x:Ke(e.x,t.x,a),y:Ke(e.y,t.y,a)-9*Math.abs(l),scale:Ke(e.scale,t.scale,a),angle:Ke(e.angle,t.angle,a)+1.65*l}}const{lerp:Ee,smoothstep:xe}=Ne,Et=Math.PI/180,dt=.063,zr=360;function Ur(e,t,n,o){const{x:s,y:i,z:r}=t.position,a=o/(n.position.z-r),l=a*dt*t.scale.x/zr;e.makeRotationFromQuaternion(t.quaternion);const c=e.elements;for(const d of[0,4,8]){const h=d===4?-l:l;c[d]*=h,c[d+1]*=-h,c[d+2]*=h,c[d+3]=-c[d+2]/o}return e.setPosition(s*a,-i*a,0),e}const Wr=1.96,Bo=.4,Cs=1.52+Bo;function Qr(){const e=t=>Array.from({length:7},(n,o)=>({x:800+(o-3)*(t?77:160),y:t?60:825,width:t?68:144,angle:(o-3)*(t?-1.35:1.04),kind:t?"rival":"hand",index:o}));return[...e(!0),...e(!1),{kind:"deck",x:1500,y:380,width:137,angle:6},{kind:"serve",x:100,y:380,width:151,angle:-3.5}]}function Zr(e=Qr(),t=1600,n=1e3,o=!1){const s=new Jo,i=new Ks(43,t/n,.005,5),r=e.map(h=>{const f=new Ko;return f.name=h.kind+(h.index??""),s.add(f),f});let a;function l(h,f,u,m=f/2){i.aspect=h/f,i.updateProjectionMatrix();const y=f/(2*Math.tan(i.fov*Et/2)),L=u.find(T=>T.kind==="hand").width/dt;a={w:h,h:f,slots:u,netY:m,focal:y,unit:L,distance:y/L}}l(t,n,e);function c(h){const{w:f,h:u,slots:m,netY:y,unit:L,distance:T}=a,A=Ne.clamp((h-.46)/Bo,0,1),b=h-A*Bo;i.position.z=i.focus=T,r.forEach((p,g)=>{const{kind:w,index:S,angle:v,x,y:R,width:I,hidden:C}=m[g],O=S!==void 0,H=w==="serve",P=w==="rival"?-1:1,V=O?(S-3)/3:H?-1:1,D=g/r.length,$=g%2?1:-1,q=xe(A,0,.4)-xe(A,.4+D*.27,.71+D*.29),z=O?(P>0?S:6-S)*.024:0,X=xe(b,z*.55,.38+z*.52),U=O?.46+z:H?.79:.54,J=O?(P>0?1.29:1.16)+z:H?1.5:1.18,Y=xe(b,U,J),te=X-Y,he=Math.sin(Math.PI*Y),Ge=Math.sin(Math.PI*X),Ye=H||w==="hand"&&!C?xe(b,U+.12,J-.1):0,an=O?Math.min(f*(f<u?.1:.19),u*.34)*V:0,E=te*(.025+D*.012)+Ge*.033+he*(.035+.016*D)+q*.012,F=Math.min(f,u)*(O?-P*(.07-V**2*.08):-.08),B=(1-E/T)/L;p.position.set(((x-f/2)*(1-te)+an*he)*B+te*(D-.5)*.006+$*q*dt*.77,(u/2-Ee(R,y,te)+F*he)*B,E),p.scale.setScalar(Ee(I/(dt*L),1.13,te)),p.rotation.set(P*(Ge*24-he*20)*Et,Math.PI*Ye+(V*(he*24-Ge*14)+$*q*15)*Et,(Ee(-v,-9+12*D,te)+V*(Ge*18-he*23)-$*q*10)*Et,"ZXY"),p.userData.lift=te+he*.3})}function d(h){const{w:f,h:u,slots:m,focal:y,unit:L,distance:T}=a,A=Math.min(f,u),b=Math.min(f*.55,u*.414),p=xe(h,.12,1.5),g=xe(h,0,.32),w=y*dt/b+.035;i.position.z=Ee(w,T,p),i.focus=Ee(y*dt/b,T,xe(h,.45,1.78)),r.forEach((S,v)=>{const x=m[v],{kind:R,index:I}=x,C=R==="rival",O=R==="serve",H=C||R==="hand",P=H?(I-3)/3:O?-1:1,V=C?-1:1,D=r.length-1-v,$=H?(C?6-I:I)*.041:0,q=H?(C?1.245:1.472)+$:O?1.905:1.41,z=H?.13+$*.56:O?.33:.31,X=H?.735+$*.44:O?.99:.78,U=xe(h,z,X),J=xe(h,X-.092,q),Y=Math.sin(Math.PI*xe(h,z,q)),te=Math.sin(Math.PI*2*(h-z)/(q-z))*Y,he=Math.sin(Math.PI*xe(h,q-.078,q+.048)),Ge=O?xe(h,1.015,1.443):R==="hand"&&!x.hidden?xe(h,.747+$,1.199+$):0,Ye=H?.5+P*.329+V*(.029+.011*Math.cos(I*3)):O?.45:.855,an=H?.47+V*(.251-.077*P**2+.029*Math.cos(I*2.45)):O?.458:.457,E=H?Math.sin(2.4*I+V):0,F=A*te,B=Ee(Ee(f*.5+A*(.037*(1-g)-.0016*D),f*Ye,U),x.x,J)+F*(H?.061*V:-.048)+A*(O?-.092:.018*E)*Math.sin(J*Math.PI),re=Ee(Ee(u*.5+A*(.074*(1-g)+.0021*D),u*an,U),x.y,J)+F*(H?.036*E:.029)-A*(O?.104:.013)*Math.sin(J*Math.PI)-he*x.width*.017,Se=H?Math.min(f*.139,u*.189)*(1+.17*E):A*(O?.234:.157),be=b*(.84+.16*g)/(1+D*.008),Xe=Ee(Ee(be,Se,U),x.width,J)*(1+.022*he),Ls=Ee(1,x.width/(L*dt),J),To=y*dt*Ls/Xe;S.position.set((B-f/2)*To/y,(u/2-re)*To/y,i.position.z-To),S.scale.setScalar(Ls);const rr=H?-P*32-V*16+9*E:O?9:-21,ar=Ee(Ee(-13+19*g+D*.55,rr,U),-x.angle,J),lr=(-18+24*g)*(1-U)+Y*(H?20*V+12*E:-8),cr=(24-33*g)*(1-U)+Y*(H?-P*37+19*E:O?-9:32);S.rotation.set(lr*Et,cr*Et+Ge*Math.PI,(ar+te*(H?34:-13))*Et,"ZXY"),S.userData.lift=1-J})}return{scene:s,camera:i,items:r,at:o?c:d,resize:l,duration:o?Cs:Wr,fps:60,keys:o?[0,.21,.45,.62,.74,.86,1.18,1.48,1.75,Cs]:[0,.24,.46,.74,.98,1.22,1.52,1.78,1.96]}}function Yr(e,t,n,o){const s=e===1?"Premier set":"Deuxième set",i=t==="Vous"?"vous":t==="Ordinateur"?"l’ordinateur":/^Joueur [12]$/.test(t)?"le "+t.toLowerCase():t;return{set:s,who:i,title:s+" remporté par "+i,points:[n[o],n[1-o]]}}const We=(e,t,n)=>{const o=Math.min(1,Math.max(0,(e-t)/(n-t)));return o*o*(3-2*o)};function Xr(e,t,n,o,s=!1){const i=document.createElement("div");i.id="setBanner",i.setAttribute("role","status"),i.innerHTML=`<div class="setRibbon">
    <div class="setHeading"><strong></strong> <span>remporté par</span></div>
    <div class="setLine"><strong></strong><b></b><b></b></div>
  </div>`;const r=i.firstElementChild,[a,l]=r.children,[c,d,h]=l.children;a.firstElementChild.textContent=t.set,c.textContent=t.who,d.textContent=t.points[0],h.textContent=t.points[1],i.setAttribute("aria-label",t.title+", "+t.points.join(" à ")),e.inert=!0,e.after(i);let f=!1;function u(y){const L=We(y,.865,1),T=We(y,0,.155),A=We(y,.075,.26),b=We(y,.19,.32);i.style.opacity=1-L,a.style.opacity=T,a.style.transform=`translateX(${-12*(1-T)+8*L}%)`,l.style.clipPath=`inset(0 ${100*(1-A)}% 0 ${100*L}%)`,l.style.transform=`translateX(${6*(1-A)}%) skewX(-9deg)`;for(const p of[d,h])p.style.transform=`translateY(${100*(1-b)}%)`;!s&&!f&&y>=.08&&(f=!0,n("paper",{rate:.76,pan:-.15}))}function m(y=!1){i.remove(),e.inert=!1,y||o()}return s?(u(.5),{ms:2e3,finish:m}):(u(0),{ms:2460,render:u,finish:m})}function Jr(e){return We(e,-.27,.01)*(1-We(e,.66,.93))}function Kr(e,t,n,o){const s=document.createElement("div");s.id="moneytime",s.setAttribute("role","status"),s.innerHTML=`<div class="moneyBoard">
    <div class="tieScore"><b>${t[0]}</b><span>Égalité</span><b>${t[1]}</b></div>
    <strong>Money<em>time</em></strong>
    <div class="tieRule">Deux points d’écart pour gagner</div>
  </div>`,s.setAttribute("aria-label","Égalité "+t.join(" à ")+". Moneytime. Deux points d’écart pour gagner.");const[i,r,a]=s.firstElementChild.children;e.inert=!0,e.after(s);function l(d){const h=We(d,0,.13),f=We(d,.055,.22),u=We(d,.16,.3),m=We(d,.87,1);s.style.opacity=h*(1-m),i.style.transform=`translateY(${-60*(1-h)}%)`,r.style.transform=`scale(${.77+.23*f+.06*Math.sin(f*Math.PI)})`,r.style.opacity=f,a.style.transform=`translateY(${45*(1-u)}%)`,a.style.opacity=u}function c(d=!1){s.remove(),e.inert=!1,d||o()}return l(n?.5:0),{ms:n?1800:2540,render:n?void 0:l,finish:c}}const Nt=e=>document.getElementById(e);function Ns(e){function t(n,o,s,i,r){const{a,b:l,e:c,f:d}=n.getScreenCTM();return{kind:o,index:r,face:i,hidden:!i,x:c,y:d,width:s*Math.hypot(a,l),angle:Math.atan2(l,a)*180/Math.PI}}return[...Array.from(Nt("rivalHand").children,(n,o)=>t(n,"rival",208*1.73,null,o)),...Array.from(Nt("hand").children,(n,o)=>t(n,"hand",360,n.dataset.id,o)),t(Nt("stackTop"),"deck",208),t(Nt("playedCard"),"serve",360,e)]}function ci(e){const t=document.createElement("div");t.className="dealPaper",t.dataset.slot=e.kind;const n='<svg viewBox="-104 -150 208 300"><use href="#newBack"/></svg>',o=e.face?'<svg viewBox="0 0 360 520"><use href="#face-'+e.face+'"/></svg>':n,s=r=>"<div>"+r+'<span class="foil"></span><span class="tint"></span></div>',i=e.kind==="moving"?2:4;return t.innerHTML=s(n)+s(o)+"<i></i>".repeat(i),{paper:t,foil:t.querySelectorAll(".foil"),tint:t.querySelectorAll(".tint")}}function ea(e,t,n,o,s=""){const i=!!s,r=Ns(t),a=Nt("deck"),l=Nt("previous"),c=Zr(r,innerWidth,innerHeight,i),d=document.createElement("div");d.id="deal",d.setAttribute("aria-hidden","true");const h=document.createElement("div");h.className=i?"dealCourt":"dealGym",d.prepend(h);const f=r.map(ci);for(const{paper:I}of f)d.append(I);e.append(d);const u=new es;let m;const y=new pt,L=new pt,T=new pt(-.44,.6,.9).normalize(),A=i?[[.05,"hand0",.86],[.18,"rival1",.96],[.42,"deck",.75],[.57,"rival6",1.11],[.67,"rival5",1.38],[.75,"hand3",1.24],[.84,"serve",.92],[1.01,"rival6",1.11],[1.18,"hand2",1.02],[1.41,"hand5",1.16],[1.65,"hand6",1.24],[1.82,"serve",.94]]:[[.035,"serve",.73],[.185,"deck",.86],[.36,"hand0",.95],[.51,"rival6",1.09],[.765,"rival1",.84],[.924,"hand0",1.07],[1.104,"hand4",1.19],[1.274,"rival2",.96],[1.415,"deck",1.14],[1.535,"hand3",1.27],[1.665,"hand6",1.17],[1.825,"serve",.91]],b=new pt;let p=0;const g=c.duration+(i?.93:0);let w,S=!1;i&&(w=document.createElement("strong"),w.id="newSet",w.textContent=s,w.setAttribute("role","status"),e.after(w));function v(I=Ns(t)){S=!1;const C=Nt("courtBounds").getBoundingClientRect();w&&(w.style.top=C.top+C.height/2+"px"),c.resize(innerWidth,innerHeight,I,C.top+C.height/2),m=c.camera.projectionMatrix.elements[5]*innerHeight/2}function x(I){const C=I*g,O=Math.min(c.duration,C),H=O/c.duration;if(w){const V=Jr(C-c.duration);if(w.style.opacity=V,w.style.transform=`translate(-50%, -50%) skewX(-9deg) scale(${.9+V*.1})`,S)return;S=O===c.duration}c.at(O);const P=Ne.smoothstep(O,.38,1.49);a.style.opacity=i?Ne.smoothstep(O,1.5,1.66):Ne.smoothstep(O,1.31,1.55),l.style.opacity=Ne.smoothstep(O,c.duration-.2,c.duration),h.style.opacity=i?.42*Math.sin(Math.PI*H):1-P,i||(h.style.transform="scale("+(1.04+.14*P)+")");for(const[V,D]of c.items.entries()){const{foil:$,tint:q,paper:z}=f[V];y.set(0,0,1).applyQuaternion(D.quaternion);const X=y.dot(L.subVectors(c.camera.position,D.position))<0;z.classList.toggle("faceUp",X),X&&y.negate();const U=y.dot(T),J=D.userData.lift,Y=(Math.max(0,U)**9*.55*J).toFixed(3),te=r[V],he=te.kind==="hand"&&te.face?.46*Ne.smoothstep(O,c.duration-.38,c.duration):0,Ge=(Math.max(0,.66-U)*.44*J+he).toFixed(3),Ye=X?1:0;$[Ye].style.opacity=Y,q[Ye].style.opacity=Ge,Ur(u,D,c.camera,m),z.style.transform=`matrix3d(${u.elements.join(",")})`}if(p<A.length&&O>=A[p][0]){const[,V,D]=A[p++],$=c.scene.getObjectByName(V);c.camera.updateMatrixWorld();const q=b.copy($.position).project(c.camera).x*.66;n("paper",{pan:q,rate:D})}}function R(I=!1){w==null||w.remove(),d.remove(),a.style.removeProperty("opacity"),l.style.removeProperty("opacity"),e.inert=!1,I||o()}return e.inert=!0,v(r),x(0),{render:x,resize:v,finish:R,ms:g*1e3}}const{lerp:ln,smoothstep:Hs,DEG2RAD:Lo}=Ne,gn=.79;function ta(e,t,n,o,s,i=1){const r=Math.min(1,n/gn),a=Hs(r,0,1),l=4*r*(1-r),c=s?(1-r*r)*ln(i,1,a):l,d=(n-gn)/(1-gn),h=d<=0?1:(1-d)**2*Math.cos(5.2*d),f=Math.sin(Math.PI*r)*(s?.55:1);return{pose:{x:ln(e.x,t.x,a)-(o?74:32)*l+5*a*h,y:ln(e.y,t.y,a)-(o?8:54)*l-4*a*h,angle:ln(e.angle,t.angle,a)-f*(o?7:12)+2.4*a*h,scale:ln(e.scale,t.scale,a),pitch:(e.pitch||0)*(1-a)+f*(o?-18:19)+7*a*h,yaw:(e.yaw||0)*(1-a)+29*Math.sin(2*Math.PI*r)*f-5*a*h},lift:c,flip:o?Hs(n,.05,.55):1}}function na(){const e=new ei,t=new es,n=1540;return(o,s,i,r,a)=>{const{x:l,y:c,angle:d,scale:h,pitch:f=-10*s,yaw:u=0}=o;e.set(f*Lo,u*Lo-i*Math.PI,d*Lo,"ZXY"),t.makeRotationFromEuler(e);const m=t.elements,y=l-800,L=c-a+3*h,A=h*(Math.abs(m[2])*180+Math.abs(m[6])*260)+s*184,b=1-A/n,p=h*r,g=$=>m[$+2]-(m[$]*y+m[$+1]*L)/n,w=g(8)<0,S=w?-1:1,v=g(0)>0?180:-180,x=g(4)>0?260:-260,R=S*m[8],I=S*m[9],C=S*m[10],O=-.37*R-.46*I+.806*C,H=Math.max(0,O),P=(R+y/n*.4)*.82-I*.46,V=[p*(m[0]+.24*m[2]),p*(m[1]+.34*m[2]),p*(m[4]+.24*m[6]),p*(m[5]+.34*m[6]),(y+.24*A)*r,(L+.34*A+6)*r];for(const $ of[0,4,8])m[$]=(m[$]+y*m[$+2]/n)*p/b,m[$+1]=(m[$+1]+L*m[$+2]/n)*p/b;function D($,q,z,X,U=1){const J=y*r+X*m[z],Y=L*r+X*m[z+1];return`matrix(${U*m[$]},${U*m[$+1]},${m[q]},${m[q+1]},${J},${Y})`}return{transform:D(0,4,8,S*3,S),longEdge:D(8,4,0,v),shortEdge:D(0,8,4,x),shadow:`matrix(${V.join(",")})`,faceUp:w,reflection:s*(.22+.59*H**5),sweep:312*P,shade:s*.34*(1-H)}}}function oa(){const e=document.createElement("div");e.id="cardMotion",e.setAttribute("aria-hidden","true"),document.getElementById("cardMotion").replaceWith(e);const t=new Map;let n,o;function s({boardWidth:l,baseHeight:c}){n=Math.min(innerWidth/l,innerHeight/c),o=c/2}function i(l){const{paper:c,foil:d,tint:h}=ci({kind:"moving",face:l}),f=document.createElement("div");f.className="cardCast",e.append(f,c);const[u,m]=c.querySelectorAll("i"),y=na();return(L,T,A=1)=>{const b=y(L,T,A,n,o),p=b.faceUp?1:0;c.classList.toggle("faceUp",b.faceUp),c.children[p].style.transform=b.transform,u.style.transform=b.longEdge,m.style.transform=b.shortEdge,f.style.transform=b.shadow,f.style.opacity=.52-.32*T,d[p].style.transform=`translateX(${b.sweep}px)`,d[p].style.opacity=b.reflection,h[p].style.opacity=b.shade}}function r(l,c){let d=t.get(l);if(!d){d=document.createElement("div"),d.className="slidingCard";const T=l.dataset.id;d.innerHTML=T?`<svg viewBox="0 0 360 520"><use href="#face-${T}"/><rect width="360" height="514" rx="20" fill="#02142b" opacity=".46"/></svg>`:'<svg viewBox="-104 -150 208 300"><use href="#newBack"/></svg>',e.insertBefore(d,e.querySelector(".cardCast")),t.set(l,d),l.style.visibility="hidden"}const{x:h,y:f,angle:u,scale:m}=c,y=(h-800)*n,L=(f-o+(l.dataset.id?3*m:0))*n;d.style.transform=`translate3d(${y}px,${L}px,0) rotate(${u}deg) scale(${m*n})`}function a(){for(const l of t.keys())l.style.removeProperty("visibility");t.clear()}return{resize:s,slide:r,clear:a,sprite:i,placement:ta,handPose:Gr}}const{clamp:Ps,smoothstep:sa}=Ne,cn=Math.PI,mt=.042,ia=.0038,un=.12,yn=1.64,_n=2.03;function ra(e,t=crypto.getRandomValues(new Uint8Array(1))[0]){const n=t&1;return{face:n,server:n===e?0:1}}const jo=({picker:e,seat:t,choice:n})=>e===t?n:1-n;function Fs(e,t,n){const o=t?1:-1,s=Ps((e-un)/(yn-un),0,1),i=Ps((e-yn)/(_n-yn),0,1),r=4*s*(1-s),a=e<un?Math.sin(cn*Math.max(e/un,0)):0,l=Math.sin(i*3*cn)*(1-i)**2,c=1+.34*r+.23*sa(s,0,1)-.045*a,d=s+.048*Math.sin(2*cn*s),f=cn*(t+(n===t?8:9)*d)-.17+.12*s+.28*l,u=o*(-.33*(1-s)+.38*r*Math.sin(3*cn*s)+.17*l),m=o*(.075*(1-s)-.3*r+.04*l),y=new es().makeRotationFromEuler(new ei(f,u,m,"ZYX")),L=mt*(.8*r+.09*Math.abs(l)-.04*a);return{rotation:y,zoom:c,lift:L,x:mt*o*.64*(1-s),y:-L+mt*.045*s}}const qn=Math.PI,On=2*qn,di=240,aa=[["#cf9bff","#914aec","#5927b6","#351171","#1d0b48"],["#ffd193","#ff912f","#dc500f","#942810","#561508"]];function fn(e,t){return t.forEach((n,o)=>e.addColorStop(o/(t.length-1),n)),e}function at(e,t,n){e.fillStyle=n,e.beginPath(),e.arc(0,0,t,0,On),e.fill()}function la(e,t,n){const o=[...document.querySelectorAll("#bc-crest path")].map(s=>new Path2D(s.getAttribute("d")));e.save(),e.rotate(.7),e.translate(0,15),e.scale(1.48,1.48);for(const[s,i]of o.entries())e.fillStyle=s===4?n:t,e.fill(i);e.restore()}function ca(e,t){e.save(),e.rotate(.67),e.translate(0,-49),e.lineCap="round",e.strokeStyle=e.fillStyle=t,e.lineWidth=10,e.beginPath(),e.moveTo(0,71),e.lineTo(0,177),e.stroke(),e.fill(new Path2D("M-16 70H16L5 92H-5Z M-9 123H9L14 183Q0 189-14 183Z")),e.lineWidth=16,e.beginPath(),e.ellipse(0,0,60,75,0,0,On),e.stroke(),e.clip(),e.lineWidth=4,e.beginPath();for(let n=-70;n<=70;n+=14)e.moveTo(n,-80),e.lineTo(n,80),e.moveTo(-65,n),e.lineTo(65,n);e.stroke(),e.restore()}function da(e,t,n,o){e.fillStyle=n,e.font="850 31px Outfit, sans-serif",e.textAlign="center";const s="BADMINTONCARD",i=[...s].map(a=>e.measureText(a).width+4),r=i.reduce((a,l)=>a+l)/412;e.save(),e.rotate(-r);for(const[a,l]of[...s].entries()){const c=i[a]/412;e.rotate(c),e.fillText(l,0,-195),e.rotate(c)}e.restore(),e.strokeStyle=n,e.lineWidth=4;for(const a of[-1,1])e.save(),e.scale(a,1),e.beginPath(),e.arc(0,0,205,-.57,1.3),e.stroke(),e.restore();e.fill(new Path2D("M0 191L11 205L0 219L-11 205Z M18 195L37 192L24 211H14Z M-18 195L-37 192L-24 211H-14Z")),t?ca(e,n):la(e,n,o)}function ua(e){const t=document.createElement("canvas");t.width=t.height=768;const n=t.getContext("2d");n.translate(384,384),n.scale(1.6,1.6);const[o,s,i,r,a]=aa[e],l=fn(n.createLinearGradient(-115,-195,91,220),["#ffffff","#b6b5d8","#777690","#efeafc","#9795ac","#ffffff"]),c=fn(n.createLinearGradient(-55,-196,86,220),[s,i,r]);at(n,240,"#292338"),at(n,238,l),at(n,227,a),at(n,224,c),at(n,186,a),at(n,183,l),at(n,179,r),at(n,173,fn(n.createRadialGradient(-60,-125,0,12,4,202),[o,s,i,r])),n.save(),n.beginPath(),n.arc(0,0,173,0,On),n.clip(),n.rotate(-.49),n.strokeStyle="#ffffff22",n.lineWidth=3,n.stroke(new Path2D("M-140-174V174 M-123-170V174 M123-175V174 M140-174V174 M-180-104H180 M-180 104H180 M0-170V-104 M0 104V175")),n.restore();const d=fn(n.createLinearGradient(-24,-127,43,107),["#fff","#e3e3fa","#fff","#b1b2d8","#faf7ff"]);for(const[h,f]of[[7,a],[4,"#88839f"],[0,d]])n.save(),n.translate(0,h),da(n,e,f,a),n.restore();return t}function fa(e,t,n,o,s,i){e.save(),e.rotate(Math.atan2(n,t)-qn/2);const r=di,a=r*o;e.beginPath(),e.ellipse(0,s,r,a,0,0,qn),e.ellipse(0,-s,r,a,0,qn,0,!0),e.closePath(),e.fillStyle=fn(e.createLinearGradient(-r,0,r,0),["#3b3151","#a8a4c7","#fafbff","#8683a5","#4b4561","#b2acc9","#534868"]),e.fill(),e.clip();for(let l=0;l<104;l++){const c=l/104*On+i,d=Math.cos(c);if(d<.05)continue;const h=r*Math.sin(c),f=a*d;e.fillStyle="#17172d8c",e.fillRect(h,f-s*.83,5*d,s*1.66),e.fillStyle="#ffffffaf",e.fillRect(h+5*d,f-s*.83,2*d,s*1.66)}e.restore()}function Vs(e,t,n){const o=e.getContext("2d"),s=n.rotation.elements,i=s[10]<0?-1:1,r=s[8]*i,a=s[9]*i,l=Math.abs(s[10]),c=di*ia/mt;o.clearRect(0,0,e.width,e.height),o.save(),o.translate(e.width/2,e.height/2),o.scale(e.width/504,e.height/504),l<.999&&fa(o,-r,-a,l,c*Math.hypot(r,a),Math.atan2(s[2],s[6])),o.transform(s[0],s[1],i*s[4],i*s[5],r*c,a*c),o.drawImage(t[i===1?0:1],-240,-240,480,480),o.beginPath(),o.arc(0,0,238,0,On),o.clip();const d=(r+a*.65)*295,h=o.createLinearGradient(-280+d,-143,280+d,143);h.addColorStop(0,"#fff0"),h.addColorStop(.36,"#ffffff08"),h.addColorStop(.49,"#ffffff4a"),h.addColorStop(.5,"#ffffff0d"),h.addColorStop(.73,"#fff0"),h.addColorStop(1,"#1b0c391c"),o.fillStyle=h,o.fillRect(-240,-240,480,480),o.restore()}const qt=["Violet","Orange"];function ui({duo:e,reduced:t,cue:n,online:o,choose:s,leave:i},r){const a=document.createElement("dialog");a.id="toss",a.setAttribute("aria-labelledby","tossTitle"),a.setAttribute("aria-describedby","tossHint"),a.innerHTML=`
    <button class="leaveToss" aria-label="Retour">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 5L19 19M5 19L19 5"/></svg>
    </button>
    <div class="tossTitle" role="status" aria-atomic="true">
      <div>Tirage au sort</div>
      <h2 id="tossTitle">Qui sert en premier ?</h2>
      <p id="tossHint"></p>
    </div>
    <div class="tokens"></div>
    <div class="tossReadout"></div>`;const l=a.querySelector("h2"),c=a.querySelector("p"),d=a.querySelector(".leaveToss"),h=a.querySelector(".tokens"),f=a.querySelector(".tossReadout");c.textContent=e?"Joueur 1, choisissez une couleur. Si elle sort, vous servez.":"Choisissez une couleur. Si elle sort, vous servez.";const u=qt.map((T,A)=>ua(A)),m=qt.map((T,A)=>{const b=document.createElement("button");return b.className="tokenPick",b.dataset.side=A,b.innerHTML='<i></i><canvas width="640" height="640" aria-hidden="true"></canvas><span></span>',b.querySelector("span").textContent=T,b.setAttribute("aria-label",T+(A?" · Raquette":" · Volant")),Vs(b.querySelector("canvas"),u,Fs(0,A,A)),b.onclick=async()=>{if(!o)return L(A);for(const p of m)p.disabled=!0;if(await s(A),!a.dataset.state&&a.open)for(const p of m)p.disabled=!1},h.append(b),b});document.body.append(a),a.showModal(),a.focus({preventScroll:!0});function y(){a.close(),a.remove()}if(d.onclick=y,a.oncancel=T=>{T.preventDefault(),!o&&!a.dataset.state&&y()},o){const T=o.seat?o.host:o.guest,A=o.picker===o.seat;if(l.textContent=A?"Choisissez votre couleur":T+" choisit sa couleur",c.textContent=A?T+" recevra l’autre couleur. La face tirée donne le service.":"Vous recevrez l’autre couleur. La face tirée donne le service.",!A)for(const b of m)b.disabled=!0;return a.classList.toggle("awaitColor",!A),d.setAttribute("aria-label","Quitter le match"),d.onclick=()=>{d.textContent="Confirmer le départ",d.onclick=i},{close:y,reveal(b){o=b,a.classList.remove("awaitColor"),L(b.choice)}}}function L(T){if(a.dataset.state)return;const{face:A,server:b}=o?{face:o.face,server:o.game.server}:ra(T);a.dataset.state="air",d.hidden=!0;for(const I of m)I.disabled=!0;a.focus({preventScroll:!0});const p=m[T];p.classList.add("picked");const g=p.querySelector("canvas"),w=p.querySelector("i");f.textContent=o?"Vous · "+qt[jo(o)]+"   /   "+(o.seat?o.host:o.guest)+" · "+qt[1-jo(o)]:(e?"Joueur 1":"Votre choix")+" · "+qt[T];let S=t?_n:0,v=performance.now();const x=[[un,"flip"],[yn,"land"],[yn+.13,"rock"]];function R(I){if(!a.open)return;const C=document.hidden?0:Math.min(.08,(I-v)/1e3);if(v=I,S+=Math.max(C,0),!t&&x.length&&S>=x[0][0]&&n(x.shift()[1]),a.dataset.state==="air"){const O=Fs(S,T,A),H=100*(O.x/mt+(T?-.64:.64));if(Vs(g,u,O),g.style.transform=`translate3d(${H}%, ${100*O.y/mt}%, 0) scale(${O.zoom})`,w.style.transform=`translateX(${H}%) scale(${O.zoom+O.lift/mt})`,w.style.opacity=Math.max(.14,1-O.lift/mt),S>=_n){const P=e?"Le joueur "+(b+1)+" sert":b?"L’ordinateur sert":"Vous servez !";if(l.textContent=P,c.textContent=e?"Le joueur "+(2-b)+" reçoit le service.":b?"À vous de jouer le retour.":"L’ordinateur joue le retour.",o){const V=o.seat?o.host:o.guest;l.textContent=b?V+" sert":"Vous servez !",c.textContent=b?"À vous de jouer le retour.":V+" joue le retour."}f.textContent=qt[A],f.dataset.side=A,a.dataset.state="result",t&&n("land")}}S<_n+1.8?requestAnimationFrame(R):(y(),r(b,o,T))}R(v)}}const Qt={serve:950,think:1250,draw:800,place:620,read:700,still:900},ha=1.25,hn=Math.PI*2,{sin:bn,cos:Kn}=Math;function pa(){const e=[],t=[],n=[],o=[[16,.3],[18,1.9],[21,3.8],[26,5],[38,6.1],[52,7.15],[62,7.55],[65,7.2],[67.5,6.1],[69.7,4.3],[71.2,2.1],[72,.16]],s=[-1,-.75,-.5,-.25,-.07,0,.07,.25,.5,.75,1];for(let a=0;a<16;a++)for(const[l,[c,d]]of o.entries()){const h=a*hn/16+c*.0016;for(const[f,u]of s.entries()){const m=d*u,y=9.7+(c-7)*.342+m*.215-1.22*u*u+.32*(1-Math.min(1,Math.abs(u)*12)),L=e.length/3,T=L-s.length;e.push(y*bn(h)+m*Kn(h),c+.32*bn(a*4.85),y*Kn(h)-m*bn(h)),t.push((u+1)*.5,c/72),l&&f&&n.push(T-1,T,L,L,L-1,T-1)}}const i=new pr;i.setAttribute("position",new As(e,3)),i.setAttribute("uv",new As(t,2)),i.setIndex(n),i.computeVertexNormals();const r=new Xn({color:16251903,roughness:.61,side:ti});return r.onBeforeCompile=a=>{a.vertexShader=`varying vec2 vane;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vane=uv;`),a.fragmentShader=`varying vec2 vane;
`+a.fragmentShader.replace("#include <color_fragment>",`
      float edge = abs(vane.x*2.0-1.0);
      float barbs = 6.28318 * (vane.y*71.0-edge*5.7-edge*edge);
      float grooves = (0.075*sin(barbs)+0.024*cos(1.97*barbs))*(1.0-smoothstep(0.5,3.8,fwidth(barbs)));
      vec3 shade = mix(vec3(0.44,0.55,0.68), vec3(0.92,0.97,1.0),smoothstep(0.22,0.66,vane.y));
      shade *= 1.0 - 0.22*smoothstep(0.63,1.0,1.0-vane.x) + grooves;
      diffuseColor.rgb *= mix(vec3(1.05),shade,smoothstep(0.02,0.07,edge));
    `)},new Tt(i,r)}function ma(e){const t=new Ko;t.name="Volant",t.scale.setScalar(.001);const n=(f,u=.43)=>new Xn({color:f,roughness:u}),o=n(16775658,.69),s=n(2235451,.32),i=n(10048498,.28),r=n(15002098);o.bumpMap=e,o.bumpScale=13e-5;function a(f,u){t.add(new Tt(new hr(f.map(m=>new ts(...m)),96),u))}const l=Array.from({length:33},(f,u)=>[13*Kn((u-32)*hn/128),13*bn((u-32)*hn/128)]);a([...l,[13,1.6],[12.95,2],[13,2.3],[13,7.6],[12.7,8],[0,8]],o),a([[12.96,2.5],[13.17,2.7],[13.17,3.8],[13,3.8],[13,6.65],[13.17,6.65],[13.17,7.6],[12.85,8.05],[12.35,8.1],[12.32,7.95]],s),a([[13.18,3.8],[13.19,6.65]],i),a([[13,1.28],[13.05,1.95]],s),t.add(pa());const c=new No(.38,.85,41,10),d=new dr(c,r,16),h=new ur;for(let f=0;f<16;f++){const u=f*hn/16+.043;h.position.set(16.45*bn(u),26.6,16.45*Kn(u)),h.rotation.set(0,u,0),h.rotateX(.33),h.updateMatrix(),d.setMatrixAt(f,h.matrix)}t.add(d);for(const f of[14.2,20.2,23.1]){const u=10.4+(f-7)*.342;a([[u-.8,f-.82],[u+.07,f-.72],[u+.51,f+.62],[u+.29,f+.85],[u-.89,f+.85],[u-1.4,f-.82]],r);const m=new Tt(new fr(u+.39,.23,6,96),r);m.position.y=f,m.rotation.x=hn/4,t.add(m)}return t}function ga(){let e=4311;const t=new Uint8Array(256*256*4);for(let o=0;o<t.length;o+=4)e=Math.imul(e,1664525)+1013904223>>>0,t[o]=t[o+1]=t[o+2]=e>>>24,t[o+3]=255;const n=new mr(t,256,256);return n.wrapS=n.wrapT=gr,n.generateMipmaps=!0,n.magFilter=yr,n.minFilter=br,n.needsUpdate=!0,n}function ya(e,t,n,o,s,i=!1){const r=new ni({defines:i?{AT_NET:1}:{},uniforms:{stands:{value:s||e},cork:{value:t},skirt:{value:n},grain:{value:e},mark:{value:0},hit:{value:o},focal:{value:1}},depthWrite:!1,depthTest:!1,vertexShader:`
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
    `}),a=new Tt(new oi(2,2),r);return a.name="Tapis",a.renderOrder=-10,a.frustumCulled=!1,a}const{lerp:pn,smoothstep:zt}=Ne,$o=4.65,Be=3.12,Gn=3.68,zn=[.12,.84,1.49,2.06,2.56],fi=.14,eo=.013,fo=.017;function hi(e,t){const n=Math.max(0,1-e/Be)*2.32,o=n*(1+.12*n**2),s=Math.max(0,e-Be)/1.24,r=["lift","clear","lob","netDrop","drop","defense"].includes(t)?.051:t==="smash"?.12:.087,a=r*(1+.32*o),l=.157+.029*o,c=Ne.clamp(s/.63,0,1),d=c*(.45+.55*c),h=zt(s,.63,.95),f=Math.sin(h*Math.PI),u=fo-a*o+.083*(d*(1.16-.16*d))+.023*h,m=eo+l*o+.073*d*(1-d)+.0022*f,y=-.024*o-.017*d-.004*h,L=Math.atan2(r*(1+.64*o),.157+.058*o),T=pn(L,-1.295,zt(s,0,.72))+.064*f,A=(t==="slice"?8.6:4.7)*(-o+.35*d);return{x:u,y:m,z:y,tilt:T,spin:A,descent:l*o}}function ls(e,t=!1){const n=new Jo,o=new Ks(29,16/9,.025,t?9:3),s=ga(),i=ma(s),r=new pt,a=new ts(fo,0),l=ya(s,i.position,r,a,e,t),c=new si(15659007,7446957,1.87),d=new jn(16774371,2.45);d.position.set(-.55,1,.48);const h=new jn(13229311,2.6);h.position.set(.66,.34,-.88);const f=new jn(15658495,.82);return f.position.set(.56,.29,1),n.add(l,i,c,d,h,f),{scene:n,camera:o,bird:i,mat:l,skirt:r}}function ba(e){const{scene:t,camera:n,bird:o,mat:s,skirt:i}=ls(e),r=new pt;function a(l,c="lift"){const{x:d,y:h,z:f,tilt:u,spin:m,descent:y}=hi(l,c);o.position.set(d,h,f),o.rotation.set(-.14,0,u,"XZY"),o.rotateY(m),i.set(0,.061,0).applyQuaternion(o.quaternion).add(o.position);const L=zt(l,0,Be+.13),T=zt(l,Be+.18,Gn+.58),A=zt(l,Gn-.22,$o),b=1-zt(l,Be-.5,Be),p=.945*y+.016*Math.expm1(-y/.018);r.set(pn(.007,.012,T)+(d-fo)*.91*b,pn(.046,.001,T)+p,.003+f*b);const g=pn(-.31,.22,L)+.26*T+.045*A,w=pn(.065,.405,L)+.59*T+.08*A,S=(.296+.55*y-.134*T-.012*A)*Math.max(1,1.09/n.aspect);n.position.setFromSphericalCoords(S,Math.PI/2-w,g).add(r),n.lookAt(r),n.focus=S,s.material.uniforms.focal.value=S,s.material.uniforms.mark.value=l>=Be?1:0}return a(0),{scene:t,camera:n,at:a,duration:$o,fps:60,keys:[0,.2,1,1.8,2.68,Be-.017,Be,Be+.017,3.37,Gn,3.93,4.4]}}const pi=Object.freeze(Object.defineProperty({__proto__:null,beats:zn,build:ba,duration:$o,impact:Be,landing:fo,motion:hi,radius:eo,replayStage:ls,revealTime:fi,verdict:Gn},Symbol.toStringTag,{value:"Module"})),{smoothstep:Ht,lerp:mi,clamp:Ds}=Ne,He=1.06,Oe=He+.26,et=Oe+1.32,gi=et+.22,_o=3.78,cs=1.395,yi=.058,Ao=Math.PI*yi/(Oe-He);function ds(e){if(e<=He)return 0;const t=(e-He)*Math.PI/(Oe-He);return yi*Math.sin(t)*Math.exp(-7*Math.max(0,e-Oe))}function bi(e,t="short_serv"){const n=Math.max(0,He-e),o=Ht(e,He,Oe),s=Math.max(0,e-Oe),i=Ds(s/(et-Oe),0,1),r=Math.min(1,i*i*(2.7-1.7*i)),a=Ds((e-et)/.34,0,1),l=Ht(e,et+.08,et+.54),c=t==="long_serv"?.18:.08,d=-eo+(e<=Oe?ds(e)-Ao*n*(1+.33*n):-.21*(1-Math.exp(-Ao*s/.21))-.046*a),h=mi(cs-.009*o,eo,r)-n*(c*Ao+.077*n)+.068*a*(1-a),f=-.074*n+.032*i+.008*a,u=Math.PI/2+c+.19*n-.37*o-(1.32+c)*Ht(s,0,.54)+.22*Math.sin(10*s)*Math.exp(-2.2*s)+1.4*l,m=-5.2*n+.73*o+2.4*i+.6*a;return{x:d,y:h,z:f,tilt:u,spin:m,down:r}}function va(){const e=new oi(6.1,.76,340,76);e.rotateY(-Math.PI/2),e.translate(0,1.524-.38,0);const t=new ni({side:ti,uniforms:{bend:{value:0},elapsed:{value:0},centre:{value:new ts(cs,0)},cork:{value:new pt}},vertexShader:`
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
      }`,transparent:!0,depthWrite:!1}),n=new Tt(e,t);return n.name="Filet",n}function wa(e){const{scene:t,camera:n,bird:o,skirt:s,mat:i}=ls(e,!0),r=va();t.add(r);const a=new Tt(new No(.026,.03,1.555,24),new Xn({color:3416418,roughness:.48}));a.position.set(0,.7775,-3.06);const l=new Tt(new No(.027,.027,.018,24),new Xn({color:12297197}));l.position.y=.775,a.add(l),t.add(a);const c=r.material.uniforms,d=new pt;function h(f,u){const{x:m,y,z:L,tilt:T,spin:A,down:b}=bi(f,u);o.position.set(m,y,L),o.rotation.set(-.09,0,T,"XZY"),o.rotateY(A),s.set(0,.061,0).applyQuaternion(o.quaternion).add(o.position),c.cork.value.copy(o.position),c.bend.value=ds(f),c.elapsed.value=f-He,c.centre.value.set(cs-.009*Ht(f,He,Oe),0);const p=Ht(f,0,He+.14),g=Ht(f,Oe,et),w=Ht(f,et-.05,_o),S=Math.max(1,1.14/n.aspect),v=(mi(.94,.46,p)+.25*Math.sin(g*Math.PI)-.1*w)*S,x=.07+.13*p+.19*g+.23*w,R=-.13-.62*p+.47*g+.24*w;d.set(m+(.183-.209*p)/S,y+.024+.033*b,L),n.position.setFromSphericalCoords(v,Math.PI/2-x,R).add(d),n.lookAt(d),n.focus=v,i.material.uniforms.focal.value=v}return h(0),{scene:t,camera:n,at:h,duration:_o,fps:60,keys:[0,.45,He,He+.13,Oe,1.86,2.3,et,gi,3.55]}}const vi=Object.freeze(Object.defineProperty({__proto__:null,build:wa,deflection:ds,duration:_o,ground:et,impact:He,motion:bi,release:Oe,verdict:gi},Symbol.toStringTag,{value:"Module"})),Ta=""+new URL("gymnase-BOnuhqdk.webp",import.meta.url).href,{smoothstep:So}=Ne;let Ut;function Ma(){const e=document.createElement("canvas"),t=e.getContext("webgl2",{antialias:!0,alpha:!1});if(!t)return null;const n=new ii({canvas:e,context:t}),o=new vr().load(Ta);return e.addEventListener("webglcontextlost",()=>{Ut=null}),n.setSize(16,16,!1),{renderer:n,hall:o,plans:new Map}}function wi(e){if(Ut===void 0&&(Ut=Ma()),!Ut)return null;const{renderer:t,hall:n,plans:o}=Ut,s=e==="serveOut"?vi:pi;if(!o.has(s)){const i=s.build(n);t.render(i.scene,i.camera),o.set(s,{renderer:t,...i})}return o.get(s)}function La(e,t,n,o,s,i){const r=wi(i);if(!r)return null;const a=i==="serveOut",{renderer:l,camera:c,scene:d,at:h,duration:f}=r,{impact:u,verdict:m}=a?vi:pi,y=document.createElement("div");y.id="review",y.dataset.move=i,y.setAttribute("role","status"),y.setAttribute("aria-label","Arbitrage vidéo. Espace pour passer."),y.innerHTML=`
    <div class="replayFlag">
      <b><svg viewBox="0 0 24 24"><path d="M5 9A8 8 0 1 1 5 16M5 3V9H11" stroke="currentColor" stroke-width="2.4" fill="none"/><path d="M10 8.6V16L16 12Z" fill="currentColor"/></svg>Challenge</b>
      <span></span>
    </div>
    <svg class="replayBrand" viewBox="0 0 882 338"><g fill="currentColor" transform="translate(49 61) rotate(-3.9) skewX(-12) scale(.955 1)">
      <use href="#bc-top"/><use href="#bc-card"/><use href="#bc-crest" transform="translate(117 189) skewX(12) rotate(5) scale(.94)"/>
    </g></svg>
    <div class="decision" aria-hidden="true"><b>OUT</b></div>`,a&&(y.querySelector(".replayFlag b").lastChild.textContent="Ralenti",y.querySelector(".decision b").textContent="Faute de service"),y.querySelector("span").textContent=t,y.prepend(l.domElement),y.onclick=s;const L=()=>{R(),y.hidden=!0};l.domElement.addEventListener("webglcontextlost",L),e.inert=!0,document.body.append(y);const T=y.querySelector(".decision");let A,b,p=0,g,w,S=!1,v=!1,x=!1;function R(){g==null||g(),g=void 0}function I(H){if(document.hidden||H>=f)return R();const P=performance.now()/1e3-H;g&&Math.abs(P-w)<.09||(R(),g=o("serviceFault",H),w=P)}a&&document.addEventListener("visibilitychange",R);function C(H){if(!Ut)return;if(A!==innerWidth||b!==innerHeight){A=innerWidth,b=innerHeight,c.aspect=A/b,c.updateProjectionMatrix();const q=Math.min(devicePixelRatio,2,Math.sqrt(2304e3/(A*b)));l.setSize(Math.round(A*q),Math.round(b*q),!1)}const P=H*f;h(P,n),l.render(d,c);const V=110*(1-So(P,0,.165)),D=110*(1-So(P,f-.18,f));y.style.clipPath=`polygon(${V-10}% 100%, ${V}% 0, ${D}% 0, ${D-10}% 100%)`;const $=So(P,m,m+fi);for(T.style.opacity=$,T.style.transform=`translateY(${(1-$)*25}%) skewX(-11deg)`,a&&(I(P),g&&P>=Oe&&P<Oe+.4&&(S=!0));!a&&p<zn.length&&P>=zn[p];)!document.hidden&&P-zn[p]<.11&&(g=o("heartbeat",p)),p++;!a&&!v&&P>=u&&(v=!0,R()),!x&&P>=m&&(x=!0,a||R(),y.setAttribute("aria-label",a?"Faute de service":"Volant dehors"))}function O(){return R(),a&&document.removeEventListener("visibilitychange",R),l.domElement.removeEventListener("webglcontextlost",L),y.remove(),e.inert=!1,l.setSize(16,16,!1),S}return C(0),{ms:f*1e3,render:C,silence:R,finish:O}}const Aa=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 882 338" fill-rule="evenodd" role="img" aria-label="BadmintonCard">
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
`,Sa=`<defs>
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
`,Ti=""+new URL("trophy-DeDc90BK.webp",import.meta.url).href,Ea={online:'<circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c-5.8 5-5.8 14 0 19 5.8-5 5.8-14 0-19Z"/>',lock:'<rect x="4" y="10" width="16" height="11" rx="3"/><path d="M7 10V7a5 5 0 0 1 10 0v3M12 15v2"/>',clock:'<circle cx="12" cy="13.5" r="8.5"/><path d="M10 2h4M12 2v3M18 7l2-2M12 9v5l3 2"/>',cards:'<path d="M7 16 4 15a2 2 0 0 1-1.3-2.5l3-9A2 2 0 0 1 8.3 2L15 4"/><rect x="8" y="6" width="13" height="16" rx="2.5"/><path d="m14.5 10 3 4-3 4-3-4z"/>',book:'<path d="M2 4q6-2 10 1 4-3 10-1v16q-6-2-10 1-4-3-10-1zM12 5v16"/>',volume:'<path d="M2 9h4l5-5v16l-5-5H2ZM15 8q4 4 0 8M18 5q7 7 0 14"/>',mute:'<path d="M2 9h4l5-5v16l-5-5H2ZM16 9l6 6m-6 0 6-6"/>',gear:'<circle cx="12" cy="12" r="3.3"/><path d="M10 2h4l.7 2.4 2 .9 2.2-1.2 2.5 3.8-1.8 1.8.2 2.3 2 1.7-1.9 4.1-2.5-.3-1.7 1.3-.1 2.4-4.4.9-1.2-2.3-2.1-.7-2 1.1-3.1-3.5L4 14.5l-.5-2.1-2-1.5 1.4-4.1 2.6.1 1.7-1.5-.1-2.1z"/>',play:'<path fill="currentColor" stroke="none" d="M5 4.3Q5 .9 8.1 2.7l13.1 7.6q2.8 1.7 0 3.4L8 21.3Q5 23 5 19.7Z"/>',resume:'<path d="M3 11a9 9 0 1 1 2 7M3 4v7h6M12 7v5l3 2"/>',duo:'<circle cx="9" cy="8" r="3.8"/><path d="M2 21v-2a6 5 0 0 1 6-5h2a6 5 0 0 1 6 5v2M16 4.4a3.8 3.8 0 0 1 0 7.2M18 14a5 5 0 0 1 4 5v2"/>',target:'<path d="M20.7 10a9 9 0 1 1-7-7M16.5 11a5 5 0 1 1-4-4M12 12l5-5m0 0V4l4-3v3h3l-4 3z"/>',next:'<path d="m9 5 7 7-7 7" stroke-width="2.4"/>',envelope:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>'};function ae(e){return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+Ea[e]+"</svg>"}function xa(){for(const r of document.querySelectorAll("i[data-icon]"))r.innerHTML=ae(r.dataset.icon);const e=document.getElementById("home"),t=e.querySelector(".fan");let n=0,o=0,s=0;function i(){n=0,t.style.transform=`rotateX(${s*-4}deg) rotateY(${o*4}deg)`,t.style.setProperty("--shine-offset",(o*64-8)*.73+"%")}document.addEventListener("visibilitychange",()=>e.classList.toggle("hiddenTab",document.hidden)),e.addEventListener("pointerleave",()=>{o=s=0,n||(n=requestAnimationFrame(i))}),e.addEventListener("pointermove",r=>{r.pointerType!=="mouse"||document.body.classList.contains("still")||e.hidden||(o=r.clientX/innerWidth-.5,s=r.clientY/innerHeight-.5,n||(n=requestAnimationFrame(i)))})}const Re=e=>document.getElementById(e),De=(e,t)=>{e.innerHTML=t};function Bs(e,t,n){const o=e.cloneNode();o.setAttribute("stroke","#fff"),o.setAttribute("stroke-width",t),o.setAttribute("opacity",n),e.before(o)}function Ra(e,t){e.firstElementChild.setAttribute("fill",t?"url(#forest)":"url(#night)");const n=[...e.querySelectorAll(".whiteBird")];for(const o of n)o.removeAttribute("class"),o.firstElementChild.setAttribute("href","#nacre");if(n.length===2){const[o,s]=n.map(r=>r.transform.baseVal.getItem(0).matrix),i=Math.hypot(o.e-s.e,o.f-s.f);if(i<80)for(const r of n)r.firstElementChild.setAttribute("transform",`scale(${i/80})`)}if(t){for(const o of e.querySelectorAll('path[stroke-linecap="round"][stroke-dasharray]'))o.setAttribute("stroke-width",8.3),o.setAttribute("stroke-dasharray","8 14"),Bs(o,11,.58);for(const o of e.querySelectorAll("circle"))Bs(o.previousElementSibling,13,.8),o.setAttribute("r",15),o.setAttribute("stroke","#fff"),o.setAttribute("stroke-width",3.5),o.insertAdjacentHTML("afterend",'<rect x="-10" y="-10" width="20" height="10" rx="5" fill="#fff" opacity=".19"/>')}}function ka(e){const t=Re("face-"+e),n=t.querySelector("text"),o=t.querySelector('g[transform="translate(31 77)"]'),s=ie[e][0].move,i=e<5?"red":"amethyst",r=n.textContent,a=Math.min(48,Math.floor(640/r.length)),l=s==="smash"&&r==="SMASH",c=s==="joker",d=c?"night":i;s==="winPoint"?De(o,`<rect width="298" height="412" rx="6" fill="#21123f"/>
       <path d="M0 6Q0 0 6 0H292Q298 0 298 6V137L186 199H112L0 137Z" fill="url(#night)"/>
       <path d="M0 109L112 171H186L298 109V137L186 199H112L0 137Z" fill="#7651c6" opacity=".27"/>
       <path d="M0 137L112 199H186L298 137" fill="none" stroke="url(#foil)" stroke-width="2" opacity=".6"/>
       <image x="19" y="12" width="260" height="234" href="${Ti}"/>
       <g font-family="Barlow" font-size="70" font-style="italic" font-weight="900" text-anchor="middle">
         <text x="149" y="311" fill="url(#bc-silver)">POINT</text>
         <text x="149" y="375" fill="url(#award)">GAGNANT</text>
       </g>`):Ra(o,!!ie[e][0].from||c),De(t,`<rect y="6" width="360" height="514" rx="20" fill="#716492"/>
   <rect y="4" width="360" height="514" rx="20" fill="#392754"/>
   <rect y="2.5" width="360" height="514" rx="20" fill="url(#foilLine)"/>
   <rect width="360" height="514" rx="20" fill="url(#${d})"/>
   <rect x="3" y="3" width="354" height="508" rx="18" stroke="url(#foilLine)" stroke-width="4" stroke-opacity=".95" fill="none"/>
   <path d="M11 45V28Q11 11 28 11H110M350 468V488Q350 505 331 505H249" fill="none" stroke="#fff" stroke-opacity=".52" stroke-width="2"/>
   ${l?'<path d="M47 22H72L63 37H79L47 67L53 47H36Z" fill="url(#award)"/>':""}
   <g font-family="Barlow" font-size="${l?55:a}" font-weight="900" font-style="italic" text-anchor="middle" letter-spacing=".8">
     <text x="180" y="62" fill="#1b093e" opacity=".72" aria-hidden="true">${r}</text>
     <text x="180" y="59" fill="${c?"url(#award)":"url(#bc-silver)"}">${r}</text>
   </g>
   <rect x="22" y="69" width="316" height="428" rx="9" stroke="url(#foil)" stroke-width="2.8" fill="#170f32"/>
   ${o.outerHTML}
   <rect width="360" height="514" rx="20" fill="url(#varnish)" opacity=".37"/>`)}function Oa(){$r(Re("root")),xa();const e=Re("board"),t=new DOMParser().parseFromString(Aa,"image/svg+xml");e.prepend(document.importNode(t.querySelector("defs"),!0)),document.querySelector("#home h1 svg").append(document.importNode(t.getElementById("bc-logo"),!0)),e.insertAdjacentHTML("afterbegin",Sa),kt.forEach(ka),De(Re("backClub"),'<use href="#newBack"/>'),De(Re("cardBack"),'<use href="#newBack"/>'),De(Re("crease"),'<rect x="-104" y="-150" width="208" height="300" rx="13" fill="url(#foilLine)" stroke="#372856" stroke-width="2"/>'),De(Re("mark"),'<use href="#bc-top" transform="translate(18 -14) skewX(-11) scale(.216 .264)" fill="url(#bc-silver)"/><use href="#bc-card" transform="translate(177 -44) skewX(-11) scale(.133 .213)" fill="url(#bc-violet)"/><use href="#bc-crest" transform="translate(-13 0) scale(.29)"/>'),De(Re("headerBand"),'<path d="M-750 -450H2350V77H-750Z" fill="#130f20"/><path d="M-750 77H2350" stroke="#413250" stroke-width="2"/>'),De(Re("mat"),'<path d="M-750 652H2350V2700H-750Z" fill="#130f20"/><path d="M-750 652H2350" stroke="#413250" stroke-width="2"/>'),De(Re("score"),`<g font-family="Outfit" font-variant-numeric="tabular-nums">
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
   </g>`),o.nextElementSibling.firstElementChild.setAttribute("stroke","#def9e9"),o.nextElementSibling.firstElementChild.setAttribute("stroke-width",4.4),Re("post").children[2].setAttribute("fill","#86d1ce"),Re("post").children[0].setAttribute("fill","#01191b")}function Mi(e,t){const n=document.createElement("table");n.className="setTable",n.setAttribute("aria-label","Score par set");const o=n.createTHead().insertRow(),s=(r,a,l)=>{const c=document.createElement("th");c.scope=l,c.textContent=a,r.append(c)};s(o,"Joueur","col");for(let r=1;r<=3;r++)s(o,"Set "+r,"col");const i=n.createTBody();return e.forEach((r,a)=>{const l=i.insertRow();s(l,r,"row");for(let c=0;c<3;c++){const d=t[c],h=l.insertCell();h.textContent=d?d[a]:"–",d&&d[a]>d[1-a]&&(h.className="leading")}}),n}function Ia(e,t){const{top:n,server:o,history:s}=e,i=m=>m==="Ordinateur"?"L’ordinateur":m,r=e.phase==="let",a=r?e.turn:1-o,l=i(t[a]),c=l==="Vous",d=s.slice(0,-2).findLast(m=>m.move!=="draw"&&m.move!=="point"),h=d&&Bt(d.move,d.from,d.winPoint),f=Bt(n.move,n.from),u=m=>({ids:[n.id],title:f,detail:m});if(n.winPoint!==void 0)return{ids:[n.id,n.winPoint],title:f+" + Point gagnant",detail:l+(c?" n’aviez":" n’avait")+" pas de Challenge OUT pour contrer ce coup."};switch(n.move){case"calledOut":return u(h?(t[o]==="Vous"?"Vous avez":i(t[o])+" a")+" contré « "+h+" » en annonçant le volant dehors.":e.pointReason);case"serveOut":return u("Le volant touche le filet et retombe côté serveur. Le réceptionneur marque le point.");case"winningSmash":return u((h?"Après « "+h+" », cette":"Cette")+" carte spéciale remporte le point en l’absence de Challenge OUT.");default:return e.draws===3||!e.deck.length?u((e.draws===3?l+(c?" n’avez":" n’a")+" trouvé aucun retour en trois pioches.":"La pioche est vide et aucun retour n’est possible.")+(r?(c?" Votre":" Son")+" Let du set est utilisé et personne ne marque.":"")):u(e.pointReason)}}function Ca(e,t,n,o,s){const{mode:i,goal:r,time:a,points:l,breakdown:c}=e;o.setAttribute("role","group"),o.setAttribute("aria-label","Dernier point"),o.append(s);const d=document.createElement("div");d.className="finalMeta",d.innerHTML=`<span>${i} · ${r} points</span><span>${ae("clock")}<span class="sr">Durée du match</span>${a}</span>`,n.before(d);const h=document.createElement("div");h.className="pointStrip",h.setAttribute("role","img"),h.setAttribute("aria-label","Points dans l’ordre du match. "+l.map(b=>t[b]).join(", "));let f=[0,0],u=0;for(const b of l){f[b]++;const p=document.createElement("span");p.dataset.side=b,p.dataset.set=u+1,p.title="Set "+(u+1)+" · "+t[b]+" · "+f.join(" – "),f.every((g,w)=>e.sets[u][w]===g)&&(f=[0,0],u++,u<e.sets.length&&(p.className="setBreak")),h.append(p)}const m=document.createElement("div");m.className="figures";const y=(b,p,g)=>{const w=document.createElement("div");w.title=g,w.setAttribute("role","group"),w.setAttribute("aria-label",`${b}. ${t[0]} ${p[0]}, ${t[1]} ${p[1]}.`),w.innerHTML=`<b>${p[0]}</b><span>${b}</span><b>${p[1]}</b>`,m.append(w)},L=document.createElement("div");L.className="rallyRecord";const T=document.createElement("div");T.className="statPeriod",T.setAttribute("role","group"),T.setAttribute("aria-label","Statistiques du match ou par set"),m.setAttribute("aria-live","polite");function A(b){const{hits:p,winners:g,outs:w,longest:S,smashes:v,faults:x}=b===0?e:c[b-1];Array.from(T.children).forEach((R,I)=>R.setAttribute("aria-pressed",String(b===I)));for(const R of h.children)R.style.opacity=b&&Number(R.dataset.set)!==b?"0.18":"1";m.replaceChildren(),y(p[0]+p[1]+" coups joués",p,"Services compris. Un coup avec Point gagnant compte une seule fois."),y("Points gagnants",g,"Combinaisons gagnantes non contrées et Smash gagnant"),y("Smashs décisifs",v,"Smashs ayant remporté l’échange, avec ou sans bonus"),y("Challenges OUT",w,"Challenges OUT réussis"),y("Fautes de service",x,"Fautes commises au service"),L.innerHTML=`Plus long échange · <b>${S} coup${S>1?"s":""}</b>`}for(let b=0;b<=c.length;b++){const p=document.createElement("button");p.textContent=b?"Set "+b:"Match",p.onclick=()=>A(b),T.append(p)}A(0),n.after(Mi(t,e.sets),h,T,m,L)}function Na(e,t,n,o,s,i,r){var L,T;const a=e.querySelector(".paperBox"),l=document.createElement("div");l.id="pointCards",l.setAttribute("role","img"),l.setAttribute("aria-label",t.title),l.classList.toggle("combination",t.ids.length===2);for(const[A,b]of t.ids.entries()){if(A){const g=document.createElement("span");g.textContent="+",l.append(g)}const p=document.createElement("div");p.className="decisive",p.innerHTML='<svg viewBox="0 0 360 520" aria-hidden="true"><use href="#face-'+b+'"/></svg>',l.append(p)}a.prepend(l);const c=e.querySelector("#content"),d=document.createElement("div");d.className="pointScore",n.forEach((A,b)=>{const p=document.createElement("div");b===s&&(p.className="winner");const g=document.createElement("strong");g.textContent=o[b],p.append(A,g),d.append(p)});const h=document.createElement("div");h.className="pointInfo";const f=document.createElement("strong");f.textContent=t.title;const u=document.createElement("p");if(u.textContent=t.detail,h.append(f,u),c.prepend(d,h),r&&Ca(r,n,d,l,h),!i||!l.animate)return;for(const[A,b]of l.querySelectorAll(".decisive").entries()){const g=document.getElementById(A?"bonusCard":"playedCard").getBoundingClientRect(),w=b.getBoundingClientRect(),S=g.x+g.width/2-w.x-w.width/2,v=g.y+g.height/2-w.y-w.height/2,x=g.height/w.height,R=A?8:-3.5;b.animate([{transform:`translate(${S}px,${v}px) rotate(${R}deg) scale(${x})`},{transform:`translate(${S*.35}px,${v*.4-Math.min(60,w.height*.14)}px) rotate(${R*1.6}deg) scale(${.74+.26*x})`,offset:.52},{transform:"translateY(-3px) scale(1.025)",offset:.86},{transform:"none"}],{duration:720,delay:110*A,fill:"backwards",easing:"cubic-bezier(.27,.08,.23,1)"})}const m=t.ids.length===2,y={delay:m?420:310,duration:320,fill:"backwards",easing:"ease-out"};a.querySelector("section").animate([{opacity:0,transform:"translateY(12px)"},{opacity:1,transform:"none"}],y),(L=l.querySelector("span"))==null||L.animate([{opacity:0},{opacity:1}],y),r&&(h.animate([{opacity:0},{opacity:1}],{...y,delay:y.delay+210}),c.querySelector(".pointStrip").animate([{clipPath:"inset(0 100% 0 0)"},{clipPath:"inset(0 0 0 0)"}],{...y,delay:y.delay+360,duration:530})),(T=d.querySelector(".winner strong"))==null||T.animate([{transform:"translateY(10px) scale(.8)",opacity:0},{transform:"scale(1.14)",opacity:1,offset:.6},{transform:"none",opacity:1}],{delay:m?760:640,duration:330,fill:"backwards",easing:"ease-out"})}function Ha(e,t){const[n,o]=e;if(Ct(n,o,t)||Ct(o,n,t))return"";const s=Ct(n+1,o,t),i=Ct(o+1,n,t);return s&&i?"both":s?"left":i?"right":""}function Li(e,t){const n=Ha(e,t);return!n&&e[0]===e[1]&&e[0]>=t-1?"deuce":n}function Pa(e,t){return e[0]===t-1&&e[1]===t-1&&t<Mn(t)}function Fa(e,t){return e==="deuce"?"Égalité":e==="both"?"Point décisif":e?t[e==="left"?0:1]?"Volant de match":"Volant de set":""}function us(e,t,n,o){if(!e)return"";if(e==="deuce")return"Égalité · Deux points d’écart pour gagner";if(e==="both")return"Point décisif · Le premier à "+Mn(o)+" gagne";const s=t[e==="left"?0:1],i=s==="Vous"?"vous":s==="Ordinateur"?"l’ordinateur":/^Joueur [12]$/.test(s)?"le "+s.toLowerCase():s;return Fa(e,n)+" pour "+i}function Ai(e){const t=[0,0],n=[0,0],o=[0,0],s=[0,0],i=[0,0],r=[];let a=0,l=0,c;for(const d of e){const{player:h,move:f}=d;if(f!=="draw"){if(f==="point"){(c==null?void 0:c.player)===h&&(c.move==="calledOut"&&o[h]++,(c.move==="winningSmash"||c.move==="smash")&&s[h]++,c.move==="serveOut"&&i[1-h]++,(c.winPoint!==void 0||c.move==="winningSmash")&&n[h]++),r.push(h),l=Math.max(l,a),a=0,c=void 0;continue}if(f==="let"){l=Math.max(l,a),a=0,c=void 0;continue}(d.from||f==="winningSmash")&&(t[h]++,a++),c=d}}return{hits:t,winners:n,outs:o,smashes:s,faults:i,points:r,longest:l}}function Va(e){const t=[];let n=0;return e.forEach((o,s)=>{if(o.move!=="point")return;const i=o.set-1;t[i]??(t[i]=[]),t[i].push(...e.slice(n,s+1)),n=s+1}),t.map(Ai)}function Si(e=0){let t=e,n;return{run(o,s=performance.now()){o&&n===void 0&&(n=s),!o&&n!==void 0&&(t+=s-n,n=void 0)},elapsed(o=performance.now()){return t+(n===void 0?0:Math.max(0,o-n))},display(){const o=Math.floor(t/1e3),s=[Math.floor(o/60)%60,o%60];return o>=3600&&s.unshift(Math.floor(o/3600)),s.map(i=>String(i).padStart(2,"0")).join(":")}}}function Da(e,t){const n=document.createElement("fieldset");n.className="difficulty";const o=document.createElement("legend");o.className="modeNote",o.textContent="Niveau de l’ordinateur";const s=document.createElement("div"),i=document.createElement("p");i.setAttribute("aria-live","polite"),n.append(o,s,i),e.append(n);let r;function a(l){r=l;for(const c of s.children)c.setAttribute("aria-pressed",String(c.dataset.level===r));i.textContent=Xt[r].detail}for(const[l,c]of Object.entries(Xt)){const d=document.createElement("button");d.type="button",d.className="sub",d.dataset.level=l,d.textContent=c.name,d.onclick=()=>a(l),s.append(d)}return a(t),()=>r}const Ba=""+new URL("intro-CfGV-1Vi.mp4",import.meta.url).href,ja=""+new URL("intro-cover-DpYmWb31.webp",import.meta.url).href,Ei="bc-opening-premier-vol";function js(e){try{return sessionStorage.getItem(e?"bc-unwrapped":Ei)==="1"}catch{return!1}}function $a({gift:e=null,audible:t,manual:n=!1,onGesture:o,onPlaying:s,finish:i}){if(document.querySelector("#premiere"))return;const r=document.createElement("dialog");r.id="premiere",r.setAttribute("aria-label",(e==null?void 0:e.title)||"Ouverture de BadmintonCard"),r.innerHTML=`
    <div class="filmFrame">
      <video playsinline disablepictureinpicture preload="none"></video>
      <section class="filmNote" hidden><h2></h2><p></p><strong></strong></section>
    </div>
    <div class="filmCover" hidden><button class="launchFilm"></button></div>
    <div class="projectionTools">
      <button class="projectionSound"></button>
      <button class="skipFilm">Passer ${ae("next")}</button>
    </div>`;const a=v=>r.querySelector(v),l=a("video"),c=a(".filmCover"),d=a(".launchFilm"),h=a(".filmNote"),f=a(".skipFilm"),u=a(".projectionSound");let m=0,y=!1,L=!1;function T(){if(!y){y=!0,clearTimeout(m),document.removeEventListener("visibilitychange",p),window.removeEventListener("hashchange",T),l.pause(),l.removeAttribute("src"),l.load(),r.close(),r.remove();try{sessionStorage.setItem(e?"bc-unwrapped":Ei,"1")}catch{}location.hash==="#intro"&&history.replaceState(null,"",location.pathname+location.search),i()}}function A(){!e||!h.hidden||(h.hidden=!1,r.classList.add("reading"),f.textContent="Découvrir le jeu")}function b(){if(!(y||L)){if(!e)return T();L=!0,clearTimeout(m),l.pause(),l.removeAttribute("src"),l.poster=e.end,u.hidden=!0,A()}}function p(){L||y||!c.hidden||(document.hidden?(clearTimeout(m),l.pause()):l.play().catch(b))}function g(){u.setAttribute("aria-label",l.muted?"Activer le son du film":"Couper le son du film"),u.innerHTML=ae(l.muted?"mute":"volume")}function w(){!y&&!L&&!document.hidden&&(clearTimeout(m),m=setTimeout(b,e?5e3:3e3))}function S(){c.hidden=!0,u.hidden=!1,l.muted=!t,l.src=(e==null?void 0:e.movie)||Ba,g(),w(),l.play().catch(()=>{y||L||document.hidden||(l.muted=!0,g(),l.play().catch(b))})}if(e){c.classList.add("wrapGift");const v=document.createElement("h2");c.prepend(v),v.textContent=h.querySelector("h2").textContent=e.title,h.querySelector("p").textContent=e.message,h.querySelector("strong").textContent=e.signoff||"",c.style.backgroundImage='url("'+e.cover+'")',d.classList.add("openGift"),d.textContent="Ouvrir le cadeau"}else n||(c.classList.add("arenaCover"),c.style.backgroundImage='url("'+ja+'")',d.innerHTML=ae("play")+"Jouer");o&&r.addEventListener("click",o,{capture:!0,once:!0}),s&&l.addEventListener("playing",s,{once:!0}),c.hidden=n,u.hidden=!n,d.onclick=S,l.ontimeupdate=()=>{e&&l.currentTime>=9.64&&A(),w()},l.onended=T,l.onerror=b,u.onclick=()=>{l.muted=!l.muted,g()},r.oncancel=v=>{v.preventDefault(),T()},f.onclick=T,r.onkeydown=v=>{v.key===" "&&!v.target.matches("button")&&(v.preventDefault(),T())},document.body.append(r),r.showModal(),r.focus({preventScroll:!0}),document.addEventListener("visibilitychange",p),window.addEventListener("hashchange",T),n?S():d.focus({preventScroll:!0})}function _a(e){const t=document.getElementById("info");t.insertAdjacentHTML("afterend",`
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
    <small role="status"></small>`,document.body.append(s);const i=s.querySelector(".chatLog"),r=s.querySelector("input"),a=s.querySelector("small"),l=s.querySelector(".silence");let c,d,h=[],f=0,u=!1,m=!1,y=0;function L(){if(i.replaceChildren(),u||!h.length){const p=document.createElement("p");p.textContent=u?"Discussion masquée pour ce match.":"Seuls les deux joueurs voient cette discussion.",i.append(p)}else for(const p of h){const g=document.createElement("div");g.className=p.seat===c?"mine":"theirs",g.textContent=p.text,g.setAttribute("aria-label",(p.seat===c?"Vous":d)+" · "+p.text),i.append(g)}i.scrollTop=i.scrollHeight}function T(p){s.hidden=!p,n.setAttribute("aria-expanded",String(p)),p&&(o.setAttribute("visibility","hidden"),L(),!u&&matchMedia("(pointer: fine)").matches&&r.focus({preventScroll:!0}))}n.onclick=()=>T(s.hidden),n.onkeydown=p=>{(p.key===" "||p.key==="Enter")&&(p.preventDefault(),T(s.hidden))},s.querySelector(".chatClose").onclick=()=>T(!1),s.onkeydown=p=>{p.key==="Escape"&&(p.preventDefault(),T(!1),n.focus())},document.addEventListener("pointerdown",p=>{!s.hidden&&!s.contains(p.target)&&!n.contains(p.target)&&T(!1)});function A(p){u=p,l.textContent=u?"Afficher":"Masquer",l.setAttribute("aria-pressed",String(u)),s.classList.toggle("muted",u),L()}l.onclick=()=>A(!u);async function b(p,g){if(!p.trim()||m||u)return;const w=y;m=!0,a.textContent="";try{await e(p),w===y&&g&&r.value===p&&(r.value="")}catch(S){w===y&&(a.textContent=S.message)}finally{w===y&&(m=!1)}}s.querySelector("form").onsubmit=p=>{p.preventDefault(),b(r.value,!0)};for(const p of s.querySelectorAll(".chatQuick button"))p.onclick=()=>b(p.textContent,!1);return{start(p){c=p.seat,d=c?p.host:p.guest,s.querySelector("strong").textContent=d,t.style.display="none",n.style.display=""},update(p){var w;const g=(w=p==null?void 0:p.at(-1))==null?void 0:w.id;!g||g<=f||(s.hidden&&!u&&p.some(S=>S.id>f&&S.seat!==c)&&o.setAttribute("visibility","visible"),h=p,f=g,s.hidden||L())},reset(){y++,T(!1),r.value=a.textContent="",t.style.display="",n.style.display="none",o.setAttribute("visibility","hidden"),h=[],f=0,m=!1,A(!1)}}}const $s=e=>e.match(/.{1,4}/g).join(" "),_s=e=>e.trim().toUpperCase().replace(/[\s-]/g,""),qa=()=>Array.from(crypto.getRandomValues(new Uint8Array(32)),e=>e.toString(16).padStart(2,"0")).join("");function Pn(e,t){try{t?sessionStorage.setItem(e,JSON.stringify(t)):sessionStorage.removeItem(e)}catch{}}function qs(e){try{return JSON.parse(sessionStorage.getItem(e))}catch{return null}}async function ze(e,t={}){const n=new AbortController,o=setTimeout(()=>n.abort(),9500);try{const s=await fetch("/api/duel",{method:"POST",headers:{"Content-Type":"application/json"},cache:"no-store",body:JSON.stringify({op:e,protocol:2,...t}),signal:n.signal}),i=await s.json();if(!s.ok)throw Object.assign(new Error(i.error),{status:s.status});return i}catch(s){throw s.status?s:new Error("Connexion au salon impossible. Réessayez dans un instant.")}finally{clearTimeout(o)}}function Ga(e){const t=document.createElement("dialog");t.id="club",t.setAttribute("aria-labelledby","clubTitle"),t.innerHTML=`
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
            ${Tn.map(E=>'<label><input type="radio" name="goal" value="'+E+'" '+(E===Tn[0]?"checked":"")+"><span>"+E+"</span></label>").join("")}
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
    <p class="clubFeedback" role="status"></p>`,document.body.append(t);const n=E=>t.querySelector(E),o=n(".clubSetup"),s=n("#clubNick"),i=n("#roomCode"),r=n(".clubFeedback"),a=n(".clubList"),l=document.createElement("div");l.id="clubNotice",l.setAttribute("role","status"),document.body.append(l);const c=_a(async E=>{if(!f||!(u!=null&&u.game))return;const F=f;try{const B=await ze("chat",{...F,text:E});f===F&&c.update(B.chat)}catch(B){if(f!==F)return;if(B.status===410||B.status===403)te(B);else throw B}});let d,h,f,u,m,y=!1,L=!1,T=0,A;const b=()=>{clearTimeout(m),T++},p=E=>{if(t.open)r.textContent=E;else{const F=document.querySelector("#toss[open], #modal[open]")||document.body;l.parentNode!==F&&F.append(l),l.textContent=E}};function g(){b(),c.reset(),d=null,h==null||h.close(),h=null,L=!1,Pn("bc-seat",null),f=u=null,l.textContent="",document.body.append(l)}function w(){b(),t.close(),location.hash&&history.replaceState(null,"",location.pathname+location.search)}function S(E){b(),l.textContent=r.textContent="",t.dataset.screen=E,t.scrollTop=0,n(".clubClose").hidden=E==="wait",t.open||t.showModal(),E!=="wait"&&n(".clubClose").focus({preventScroll:!0})}function v(E){y=E,t.toggleAttribute("aria-busy",E),t.querySelectorAll("button:not([data-full])").forEach(F=>{F.disabled=E})}function x(){n(".visibilityNote").textContent=o.elements.privacy.value==="private"?"Sur invitation uniquement. Match invisible dans la liste.":"Visible dans la liste. Tout le monde peut vous rejoindre."}o.onchange=x,x();async function R(){if(!t.open||t.dataset.screen!=="browse")return;const E=T;clearTimeout(m),n(".refresh").disabled=!0,n(".refresh").classList.add("spin");try{const{matches:F}=await ze("list");if(E!==T)return;const B=JSON.stringify(F);if(B===A)return;A=B,a.replaceChildren(),F.length||(a.innerHTML=`<div class="clubEmpty">
        <svg viewBox="0 0 170 76" aria-hidden="true">
          <path d="M12 61Q54 -6 109 34" stroke="#afa1d0" stroke-width="2.8" stroke-dasharray="6 7" fill="none"/>
          <use href="#nacre" transform="translate(126 40) rotate(119) scale(.8)"/>
        </svg>
        <strong>Aucun match public</strong>
        <p>Créez un match public pour accueillir un adversaire.</p></div>`);for(const re of F){const Se=re.status==="open",be=document.createElement("div");be.className="clubRow",be.innerHTML="<div><strong></strong><small></small></div><button></button>",be.querySelector("strong").textContent=Se?re.host:re.host+" · "+re.guest,be.querySelector("small").textContent=re.goal+" pts · "+(Se?"1 place libre":"Complet");const Xe=be.querySelector("button");Xe.textContent=Se?"Rejoindre":"En jeu",Se||(Xe.dataset.full="true"),Xe.disabled=!Se||y,Se&&(Xe.onclick=()=>D(re.code)),a.append(be)}}catch(F){E===T&&!A&&(a.textContent=F.message)}finally{E===T&&(n(".refresh").disabled=y,n(".refresh").classList.remove("spin"),m=setTimeout(R,document.hidden?16e3:4500))}}function I(E){t.classList.toggle("joinTab",E),n(".tabJoin").setAttribute("aria-pressed",String(E)),n(".tabCreate").setAttribute("aria-pressed",String(!E)),r.textContent=""}n(".tabCreate").onclick=()=>I(!1),n(".tabJoin").onclick=()=>I(!0);function C(){I(!1),S("browse"),A="",i.value="",a.textContent="Recherche des matchs…",R()}function O(E){if(s.value=qs("bc-name")||"",!E)return C();S("invite"),i.value=E,n(".clubInvite span").textContent=$s(E)}function H(){return _s(i.value.split("#match=").at(-1))}function P(){S("wait"),n(".clubDetails").textContent=u.host+" · "+(u.private?"Privé":"Public")+" · Deux sets gagnants de "+u.goal+" points",n(".shareCode").textContent=$s(u.code),n(".clubHelp").textContent=u.private?"Envoyez le lien ou le code à votre adversaire. Gardez cette page ouverte.":"Votre match apparaît dans la liste publique. Gardez cette page ouverte.",n(".linkBackup").hidden=!0,Y()}async function V(E,F){try{await navigator.clipboard.writeText(E),p(F)}catch{const B=n(".linkBackup");B.hidden=!1,B.value=E,B.select(),p("Copiez le texte sélectionné pour le partager.")}}n(".share").onclick=()=>V(location.origin+location.pathname+"#match="+u.code,"Lien copié"),n(".copyCode").onclick=()=>V(u.code,"Code copié");async function D(E){if(y)return;if(!s.value.trim())return s.focus(),p("Entrez votre pseudo pour jouer.");if(E!==void 0&&!/^[A-HJ-NP-Z2-9]{12}$/.test(E))return p("Vérifiez les 12 caractères du code ou collez le lien complet.");v(!0),r.textContent="";const F=qa(),B=s.value.trim();try{const re=E?{code:E,name:B,token:F}:{name:B,token:F,goal:Number(o.elements.goal.value),private:o.elements.privacy.value==="private"},Se=()=>ze(E?"join":"create",re),be=await Se().catch(Xe=>{if(Xe.status)throw Xe;return Se()});f={code:be.code,token:F},Pn("bc-name",B),Pn("bc-seat",f),X(be,!0)}catch(re){p(re.message)}finally{v(!1)}}o.onsubmit=E=>{E.preventDefault(),t.dataset.screen==="invite"?D(H()):n(".clubCreate").offsetWidth?D():i.focus()},n(".clubInvite").onsubmit=n(".clubCode").onsubmit=E=>{E.preventDefault(),D(H())},n(".allRooms").onclick=()=>{C(),I(!0)},n(".refresh").onclick=R,n(".clubClose").onclick=w,t.oncancel=E=>{E.preventDefault(),!y&&!f&&w()},n(".cancelRoom").onclick=async()=>{v(!0);try{await ze("leave",f),g(),C()}catch(E){E.status===410?(g(),C()):p(E.message)}finally{v(!1)}};function $(E){if(!d)return;const{button:F,other:B}=d;F.disabled=E==="closed"||E==="waiting"||L,F.textContent=E==="closed"?B+" a quitté le match":E==="waiting"?"En attente de "+B+"…":E==="invited"?"Accepter la revanche de "+B:"Revanche",E==="closed"&&(clearTimeout(m),Pn("bc-seat",null))}function q(E,F){c.reset(),d={button:E,other:F},$(u.rematch),Y()}async function z(){if(!f||!d||L)return;b();const E=T;L=!0,$(u.rematch);try{const F=await ze("rematch",{...f,since:u.revision});E===T&&(L=!1,X(F))}catch(F){if(E!==T)return;L=!1,$(u.rematch),te(F)}}function X(E,F=!1){if(d){if(E.status==="done")return u.rematch=E.rematch,$(E.rematch),Y();d=null,e.exit(),u=null}const B=!(u!=null&&u.game),re=u==null?void 0:u.accepted;if(E.game){if(!h&&!F&&B&&!E.action&&U(E),B&&c.start(E),c.update(E.chat),h)return u=E,h.reveal(E),Y();u=E,l.textContent="",F||B||!E.action?(w(),e.begin(E,!0)):e.apply(E.action,E.game)}else E.status==="open"?(u=E,F&&P()):E.pending?(u=E,h||U(E)):E.accepted&&!re&&(u.accepted=!0,e.wait());Y()}function U(E){w(),h=e.toss(E,J,Ye,F=>{h=null,e.begin(F,!1)})}async function J(E){if(!u||L)return;b(),L=!0;const F=T;try{const B=await ze("choose",{...f,choice:E,since:u.revision});F===T&&X(B)}catch(B){F===T&&te(B)}finally{F===T&&(L=!1)}}function Y(){var F,B;if(clearTimeout(m),!u||((F=u.game)==null?void 0:F.phase)==="over"&&(!d||u.rematch==="closed"))return;const E=((B=u.game)==null?void 0:B.turn)===0&&u.game.phase==="rally";m=setTimeout(he,document.hidden?1e4:E?2200:1050)}function te(E){if(E.status===410||E.status===403){if(d){u.rematch="closed",$("closed");return}const F=!!(u!=null&&u.game);g(),F&&e.exit(),C(),p(E.message);return}p(E.message),Y()}async function he(){if(!f)return;if(y||L||document.hidden&&(u==null?void 0:u.status)==="live")return Y();const E=!!(!d&&(u!=null&&u.game)&&!e.canSync()),F=T;try{const B=await ze("watch",{...f,since:u==null?void 0:u.revision,presenceOnly:E});if(F!==T||L||(B.away?p("Adversaire déconnecté · reprise possible pendant "+B.away+" s"):l.textContent="",!d&&(u!=null&&u.game)&&(c.update(B.chat),E||!e.canSync())))return;X(B,!u)}catch(B){F===T&&te(B)}finally{F===T&&Y()}}async function Ge(E){if(!u||L)return;b(),L=!0;const F=T,B=setTimeout(()=>p("Envoi du coup…"),1200);try{const re=await ze("move",{...f,since:u.revision,action:E});if(F!==T)return;L=!1,l.textContent="",X(re)}catch(re){if(F!==T)return;L=!1,e.retry(),te(re)}finally{clearTimeout(B)}}async function Ye(E=!1){if(L||!f)return;const F=f;g(),e.exit(),E===!0&&O();try{await ze("leave",F)}catch{}}document.addEventListener("visibilitychange",()=>{!document.hidden&&f&&u&&!L&&(b(),he())});function an(){const E=document.getElementById("online");if(location.protocol==="file:")return;E.hidden=!1,E.onclick=()=>O();const F=_s(location.hash.split("#match=")[1]||"");if(f=qs("bc-seat"),f!=null&&f.code){S("restore"),n(".clubClose").hidden=!1,n(".clubTop h2").textContent="Reconnexion au match…";const B=()=>{n(".clubTop h2").textContent="Salons de test",n(".clubClose").onclick=w};n(".clubClose").onclick=()=>{B(),g(),w()};const re=T,Se=async()=>{if(!(!f||T!==re))try{const be=await ze("watch",f);f&&T===re&&(B(),X(be,!0))}catch(be){if(re!==T)return;be.status===403||be.status===410?(B(),g(),O(F),p(be.message)):(p("Reconnexion en cours…"),m=setTimeout(Se,2400))}};Se()}else(F.length===12||location.hash==="#en-ligne")&&O(F)}return{init:an,send:Ge,leave:Ye,open:O,final:q,rematch:z,busy:()=>L}}const ot=[{title:"L’amorti",task:"Le service arrive au fond à droite. Choisissez Lob / Amorti et gardez Point gagnant pour plus tard.",hint:"Jouez un amorti au filet",move:"drop",answer:"Le volant a franchi le filet et il est retombé tout près. Suivez toujours le tracé qui part de la zone de réception."},{title:"Le slice gagnant",task:"Choisissez Slice puis « Oui, jouer les deux cartes » pour ajouter Point gagnant.",hint:"Associez Slice et Point gagnant",move:"slice",answer:"Les deux cartes forment un seul coup. L’ordinateur n’avait aucun Challenge OUT pour le contrer."},{title:"Le contre",task:"L’ordinateur a ajouté Point gagnant à son lift. Vous avez déjà la seule carte qui peut la contrer. À vous de la trouver.",hint:"Contrez le lift gagnant",move:"calledOut",answer:"Challenge OUT annule le coup gagnant et vous donne le point. Il faut déjà avoir cette carte en main."}];function za(e){let t=co(5,!0);const n=[...t.hands[1],...t.deck];return t.hands[1]=[10,7,8,11,14,18,47],t.deck=n.filter(o=>!t.hands[1].includes(o)),e===2&&(t.deck[t.deck.indexOf(49)]=46,t.hands[0][5]=49,t=Vo(t,jt(ie[16][1])),t=Vo(t,jt(ie[10][0],47))),t}function Ua(e,t){return t.move===ot[e].move&&e===1==(t.winPoint!==void 0)}const Wa=`Copyright 2021 The Outfit Project Authors (https://github.com/Outfitio/Outfit-Fonts)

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
`,Qa=""+new URL("shuttle-nacre-D_5M2l-1.glb",import.meta.url).href;function Za(e){const t=new Map;e.updateMatrixWorld(!0),e.traverse(o=>{o.isMesh&&(t.has(o.material)||t.set(o.material,[]),t.get(o.material).push(o.geometry.clone().applyMatrix4(o.matrixWorld)))});const n=new Ko;for(const[o,s]of t){const i=s.length===1?s[0]:wr(s);if(!i)return e;n.add(new Tt(i,o))}return n}function Ya(e,t,n,o,s){let i,r,a,l,c,d;const h=new Jo,f=new Tr(-2.2,2.2,2.2,-2.2,.1,100);f.position.z=12;const u=new jn(16775404,2.7);u.position.set(-3,6,9),h.add(u,new si(16777215,11323342,2.2));try{i=new ii({antialias:!0,alpha:!0,powerPreference:"low-power"}),i.setSize(196,196,!1),i.setClearColor(0,0),e.append(i.domElement),i.domElement.addEventListener("webglcontextlost",()=>{r=null,t.style.display="",e.hidden=!0,o()}),new Mr().load(s,m=>{r=Za(m.scene),h.add(r),t.style.display="none",o()},void 0,()=>{e.hidden=!0})}catch{e.hidden=!0}return(m,y,L,T,A,b,p)=>{const g=1+T*.28;if(!r){t.setAttribute("transform",`translate(${m} ${y}) rotate(${90+L*180/Math.PI}) scale(${g} ${g/Math.hypot(1,b*.67)})`);return}const w=p??n.getScreenCTM(),S=w.a*m+w.e,v=w.d*y+w.f,x=83*w.a;x!==d&&(d=x,e.style.width=e.style.height=x+"px");const R=x*g/2;e.style.transform=`translate3d(${S-R}px,${v-R}px,0) scale(${g})`,!(L===a&&A===l&&b===c)&&(a=L,l=A,c=b,r.rotation.set(Math.atan(b),A,Math.PI/2-L,"ZXY"),i.render(h,f))}}const we=e=>document.getElementById(e);function Xa(e,t){const n=rs(e,t);return[260+n.x*1080,150+n.y*454]}function yt(e,t,n,o=0){e.setAttribute("transform","translate("+t+" "+n+") rotate("+o*180/Math.PI+")")}function Ja(e,t,n,o,s,i,r){const[a,l]=e,c=t[0]-a,d=t[1]-l,h=i??"M"+a+" "+l+"l"+c*n+" "+d*n;we("under").setAttribute("d",h),we("flight").setAttribute("d",h),we("flight").setAttribute("stroke",o),we("under").setAttribute("stroke",s?"#fff5d5":"#234941"),we("under").setAttribute("stroke-opacity",s?".94":".5"),we("guide").style.display="",we("guide").style.opacity=n<1?".7":"1",we("direction").style.display=n===1?"":"none",we("direction").setAttribute("stroke",o);const f=e[0]<800?.68:.65;r?yt(we("direction"),r.x,r.y,r.angle):yt(we("direction"),a+c*f,l+d*f,Math.atan2(d,c)),we("target").style.display=s?"":"none",yt(we("target"),...t),we("spot").setAttribute("fill",o)}function Eo(e){we("jokerTargets").setAttribute("display","inline");const t=we("jokerTargets").children;["midLeft","midRight"].forEach((n,o)=>yt(t[o],...Xa(n,e)))}const Ka={short_serv:{time:690,height:.19,drag:1.15,spin:.85},long_serv:{time:990,height:.86,drag:1.58,spin:1.75},clear:{time:1090,height:1,drag:1.65,spin:2},lob:{time:980,height:.91,drag:1.45,spin:1.8},lift:{time:945,height:.96,drag:1.33,spin:1.6},defense:{time:865,height:.74,drag:1.35,spin:1.75},drop:{time:845,height:.32,drag:2.5,spin:1.05},netDrop:{time:620,height:.21,drag:2.15,spin:.7},block:{time:610,height:.16,drag:1.66,spin:.8},drive:{time:525,height:.07,drag:.48,spin:1.6},attack:{time:495,height:.14,drag:.85,spin:1.55},rush:{time:435,height:.09,drag:.75,spin:1.55},smash:{time:435,height:.15,drag:1.14,spin:2.5},winningSmash:{time:385,height:.13,drag:1.25,spin:2.6},slice:{time:800,height:.32,drag:1.84,spin:4.75}},Gs=44;function zs(e,t){const{x:n,y:o}=rs(e,t);return[260+(e.startsWith("long")?t?1080-Gs:Gs:n*1080),150+o*454]}function Zt(e,t,n){const o=e.move;if(o==="calledOut")return{kind:o,ms:0,challenged:Zt(n,1-t)};if(o==="serveOut"&&n){const T=Zt(n,1-t),[A,b]=T.start,p=(800-A)/(T.end[0]-A),g=[800+Math.sign(A-800)*48,b+p*(T.end[1]-b)];return{kind:o,ms:0,failedService:{...T,end:g}}}const s=Ka[o];if(!s)return{kind:o,receiver:t,ms:0};const i=o==="smash"||o==="winningSmash",r=e.from??e.smashFrom??n.to,a=e.to??(r.endsWith("Left")?"midRight":"midLeft"),l=zs(r,1-t),c=zs(a,t),d=o==="slice"?l[1]<377?65:-65:0,h=i?135:0,f=xn(e),u=i?f?2:1:0,m=Math.hypot(c[0]-l[0],c[1]-l[1]),y=Math.max(-1,Math.min(1,(m-570)/310)),L=Math.round(ha*s.time*(1+.075*y));return{kind:o,...s,player:1-t,time:L,start:l,end:c,curve:d,impact:h,fire:u,golden:f,ms:L+h}}function to({start:e,end:t,curve:n},o){const s=t[0]-e[0],i=t[1]-e[1],r=e[0]+s*o,a=e[1]+i*o+4*n*o*(1-o),l=Math.atan2(i+4*n*(1-2*o),s),c=n?`M${e}Q${e[0]+s*o/2} ${e[1]+(i/2+2*n)*o} ${r} ${a}`:`M${e}L${r} ${a}`;return{x:r,y:a,angle:l,path:c}}function xo(e,t){const{time:n,ms:o,drag:s,height:i,spin:r,impact:a,kind:l}=e,c=Math.min(1,t*o/n),d=Math.expm1(s),h=c===1?1:Math.log1p(d*c)/s,f=d/(s*(1+d*c)),u=to(e,h),m=e.end[0]-e.start[0],y=e.end[1]-e.start[1]+4*e.curve*(1-2*h),L=f*Math.hypot(m,y),T=l==="drop"||l==="netDrop",A=a?.5:T?-.28:i*.29,b=4*c*(1-c),p=1+A*(1-2*c),g=i*b*p,w=i*(4*(1-2*c)*p-2*A*b),S=a?.5+.27*h:-w*168/L,v=1.35*Math.tanh(S/1.35),x=Math.max(0,(c-.84)/.16),R=a?.54:.19+.27*i+(T?.28:0),I=v+(R-v)*x*x*(3-2*x),C=(.66*h+.34*c)*Math.PI*2*r*(e.curve<0?-1:1),O=a?Math.max(0,(t*o-n)/a):0,H=Math.sin(O*Math.PI*4)*(1-O)**2*(l==="winningSmash"?4.8:3.4);return{...u,u:h,altitude:g,pitch:I,roll:C,shake:H}}function el(e,t){if(!t||!e.fire||t.u<=0||t.u>=1)return null;const n=Math.hypot(t.x-e.start[0],t.y-e.start[1]),o=e.fire===2,s=t.roll*1.55,i=Math.min(1,t.u*7,(1-t.u)*7),r=Math.min(n-18,(o?193:91)*(1+.07*Math.cos(s))*i);return r<=0?null:{length:r,width:(o?1.5:.92)*Math.sqrt(i)*(1+Math.sin(s)*.065),curl:Math.cos(s*.74)*5,flick:Math.sin(s)*8}}function tl(e){e.insertAdjacentHTML("beforebegin",`
    <g id="smashFire" display="none" pointer-events="none" aria-hidden="true">
      <path/><path/><path/>
      <path fill="#ffffcd"/>
    </g>`);const t=e.previousElementSibling,[n,o,s,i]=t.children;let r;return(a,l)=>{const c=el(a,l);if(!c){t.setAttribute("display","none");return}const{length:d,width:h,curl:f,flick:u}=c;r!==a.golden&&(r=a.golden,n.setAttribute("fill",r?"#ff8311":"#f3411b"),o.setAttribute("fill",r?"#ffc020":"#ff9515"),s.setAttribute("fill",r?"#ffeb73":"#ffdf4b")),t.removeAttribute("display"),t.setAttribute("transform",`translate(${l.x} ${l.y}) rotate(${l.angle*180/Math.PI}) translate(-18 0) scale(${d/100} ${h})`),n.setAttribute("d",`M4 0 Q1 -16 -18 -17 Q-33 -18 -51 ${-23+f} Q-47 -15 -33 -11
      C-53 -13 -64 ${u-4} -92 ${u-6} Q-82 ${u+1} -62 ${f+4} Q-49 5 -46 10
      Q-55 13 -67 ${14-f} Q-57 ${20-f} -34 17 Q0 21 4 0Z
      M-78 ${13-f} l-13 -2 q7 5 13 2 M-62 ${-18+f} l-16 -5 q8 8 16 5`),o.setAttribute("d",`M3 0 Q-1 -14 -18 -14 L-36 ${-16+f/2} L-26 -8
      C-52 -11 -62 ${u} -100 ${u-5} Q-82 ${u+3} -59 ${f+4} Q-42 6 -33 10
      L-53 ${15-f/2} Q-4 20 3 0Z`),s.setAttribute("d",`M2 0 Q-5 -12 -32 -8 L-23 -4 Q-34 -6 -66 ${u/2} Q-35 2 -25 6
      L-36 11 Q-3 15 2 0Z`),i.setAttribute("d",`M1 0 Q-4 -9 -24 -5 L-18 -2 L-46 ${f/2} Q-32 1 -21 5 Q-3 10 1 0Z`)}}function nl(e,t){if(!e.golden||!t||t.u<=0||t.u>=1)return null;const{x:n,y:o,angle:s,u:i}=t,r=Math.hypot(e.end[0]-e.start[0],e.end[1]-e.start[1]),a=Math.min(1,(1-i)*7),l=e.fire?385:265,c=Math.min(i,l/r*Math.sqrt(a)),d=to(e,i-c),h=(n+d.x)/2,f=(o+d.y)/2+2*e.curve*c*c,u=(e.fire?13:17)*Math.min(1,c*r/100)*a,m=-Math.sin(s)*u,y=Math.cos(s)*u;return{tx:d.x,ty:d.y,cx:h,cy:f,nx:m,ny:y}}function ol(e){e.insertAdjacentHTML("beforebegin",`<g id="goldTrail" display="none" pointer-events="none">
      <path fill="#f69712"/><path fill="#ffd33c"/><path fill="#fff5b0"/><path fill="#ffdc56"/>
    </g>`);const t=e.previousElementSibling,[n,o,s,i]=t.children;let r=!1;return(a,l)=>{const c=nl(a,l);if(r!==!!c&&(r=!!c,t.setAttribute("display",r?"inline":"none")),!c)return;const{tx:d,ty:h,cx:f,cy:u,nx:m,ny:y}=c,{x:L,y:T,roll:A}=l,b=(g,w,S,v)=>`M${d} ${h}Q${f+m*S} ${u+y*S} ${L+m*g} ${T+y*g}L${L+m*w} ${T+y*w}Q${f+m*v} ${u+y*v} ${d} ${h}Z`,p=.13*Math.sin(A*.6);n.setAttribute("d",b(-1,1,-.31,.31)),o.setAttribute("d",b(-.88,.63,-.26,.18)),s.setAttribute("d",b(-.52,.08,-.11+p,.07+p)),i.setAttribute("d",a.fire?"":b(-.86,-.86,-1.65+p,-1.33+p)+b(.9,.9,1.02+p,1.25+p))}}const ne=e=>document.getElementById(e);function Ro(e,t,n){const o=e.golden?"#ffcf46":"#fff7dd",s=n?n.from.endsWith("Left")?"#1949ce":"#c73335":o,i=e.curve?to(e,.67):null;Ja(e.start,e.end,t.u,s,!!n,t.path,i),ne("guide").style.opacity="1",ne("under").style.opacity=ne("flight").style.opacity=t.u<1?".7":"1";const r="var(--player"+e.player+")";yt(ne("origin"),...e.start),ne("origin").style.fill=r,ne("departure").style.display=n?"none":"",ne("departure").style.stroke=r,ne("departure").setAttribute("d",to(e,Math.min(t.u,.3)).path)}function sl(){const e=ne("model"),t=ne("shuttle"),n=ne("shadow"),o=ne("surface"),s=ne("courtBounds").parentElement,i=s.nextElementSibling,r=document.createElementNS(o.namespaceURI,"g");o.insertBefore(r,s),r.append(s,i,ne("net")),n.insertAdjacentHTML("beforebegin",`
    <g id="slipstream" style="display:none" fill="#e1fff6" pointer-events="none">
      <path d="M-23 -9L-133 -5L-28 -2Z"/><path d="M-24 4L-98 9L-23 10Z"/>
    </g>`),ne("guide").insertAdjacentHTML("beforeend",`<path id="departure" fill="none" stroke-width="7.5" stroke-linecap="round" stroke-dasharray="11 17"/>
    <g id="origin">
      <circle r="17" cx="2" cy="4" fill="#02131f" fill-opacity=".4"/>
      <circle r="15" stroke="#fff7dd" stroke-width="4"/>
    </g>`);const a=ne("slipstream"),l=ol(a),c=tl(n),d=document.createElementNS(o.namespaceURI,"svg"),h=document.createElementNS(o.namespaceURI,"g");d.id="flightLayer",d.setAttribute("aria-hidden","true"),d.append(h),e.before(d),h.append(ne("guide"),ne("jokerTargets"),ne("goldTrail"),a,ne("smashFire"),n,t),t.firstElementChild.setAttribute("href","#nacre"),t.classList.remove("whiteBird"),d.insertAdjacentHTML("afterbegin",`<defs>
    <radialGradient id="contactShadow">
      <stop stop-color="#02131f"/>
      <stop offset=".54" stop-color="#02131f" stop-opacity=".85"/>
      <stop offset="1" stop-color="#02131f" stop-opacity="0"/>
    </radialGradient>
  </defs>`),n.setAttribute("fill","url(#contactShadow)");let f,u,m,y;const L=()=>{f&&T(...f,u)},T=Ya(e,t,o,L,Qa);function A(g,w){m=null;const S=g.kind==="calledOut",v=S?g.challenged:g.failedService??g,x=!!v.start;if(e.style.visibility=t.style.visibility=n.style.visibility=x?"visible":"hidden",ne("jokerTargets").setAttribute("display","none"),a.style.display="none",r.removeAttribute("transform"),!x){l(v),c(v),f=null,ne("guide").style.display="none",v.kind==="joker"&&Eo(v.receiver);return}const R=xo(v,S?1:w),{x:I,y:C,angle:O,altitude:H,shake:P,u:V}=R,D=Math.sign(v.end[0]-v.start[0]);if(P&&yt(r,D*P,P*.55),yt(n,I+5+H*27,C+10+H*62,O),n.setAttribute("rx",34-4*H),n.setAttribute("ry",14+4*H),n.setAttribute("opacity",.55-.28*H),f=[I,C,O,.22+H*1.32,R.roll,R.pitch],L(),Ro(v,R,!1),l(v,R),c(v,R),!v.golden&&!v.fire&&v.height<=.14&&V>0&&V<1){const $=Math.min(1,V*4,(1-V)*5),q=Math.min(1,Math.hypot(I-v.start[0],C-v.start[1])/140);yt(a,I,C,O),a.setAttribute("transform",a.getAttribute("transform")+" scale("+q*.65+" 1)"),a.style.opacity=$*.32,a.style.display=""}}function b(g,w,S=1,v){if(!(S===1&&m===g&&y===w))A(Zt(g,w),S),S===1&&(m=g,y=w);else if(ne("jokerTargets").setAttribute("display","none"),!(v!=null&&v.from)&&(v==null?void 0:v.move)!=="joker"){const R=Zt(g,w);R.start?Ro(R,xo(R,1),!1):(ne("guide").style.display="none",R.kind==="joker"&&Eo(w))}if(v!=null&&v.from){const R=Zt(v,1-w);Ro(R,xo(R,1),v)}else(v==null?void 0:v.move)==="joker"&&(ne("guide").style.display="none",Eo(1-w))}function p(){d.setAttribute("viewBox",o.ownerSVGElement.getAttribute("viewBox")),h.setAttribute("transform",o.getAttribute("transform")),u=o.getScreenCTM(),L()}return{show:b,paint:A,resize:p}}function ko(e,t,n=0){const o=t.multiply(e.getScreenCTM()).translate(0,n);return{x:o.e,y:o.f,scale:Math.hypot(o.a,o.b),angle:Math.atan2(o.b,o.a)*180/Math.PI}}function il({hand:e,court:t,ready:n,preview:o,drop:s,cardSprite:i,reduced:r}){const a=e.ownerSVGElement,l=document.getElementById("cardMotion");let c=null,d=null,h=0,f=!1;function u(b){if(b.pointerId!==(c==null?void 0:c.pointer))return;const{clientX:p,clientY:g}=b;if(!c.paint){if(Math.hypot(p-c.x,g-c.y)<8)return;f=!0,c.paint=i(c.id),c.node.classList.add("carried"),a.classList.add("dragging")}const w=new DOMPoint(p,g).matrixTransform(c.inverse),{left:S,right:v,top:x,bottom:R}=c.bounds,I=p>=S&&p<=v&&g>=x&&g<=R,{start:C,origin:O,touch:H}=c,P=_r(C,w.x-O.x,w.y-O.y,H,r());c.frame=P,c.paint(P.pose,P.lift),c.over!==I&&(c.over=I,a.classList.toggle("overCourt",I),o(c.id,I))}function m(){if(!c)return;const{node:b,pointer:p,paint:g}=c;g&&(d=c),c=null,b.hasPointerCapture(p)&&b.releasePointerCapture(p),g&&(a.classList.remove("dragging","overCourt"),o(null))}function y(){m(),d&&(cancelAnimationFrame(h),h=0,l.replaceChildren(),d.node.classList.remove("carried"),d=null)}function L(b){const p=d&&!h?{id:d.id,...d.frame,dragged:!0}:null;if(y(),p||!b||r())return p;const g=e.querySelector(`[data-id="${b}"] .lift`);return g&&{id:b,pose:ko(g,a.getScreenCTM().inverse()),dragged:!1}}function T(){if(!d||h)return;if(r())return y();const{paint:b,frame:p,home:g}=d,w=performance.now(),S=Math.hypot(p.pose.x-g.x,p.pose.y-g.y),v=155+Math.min(120,S*.18);function x(R){const I=(R-w)/v;if(I>=1)return y();const C=qr(p.pose,g,p.lift,I);b(C.pose,C.lift),h=requestAnimationFrame(x)}h=requestAnimationFrame(x)}window.addEventListener("pointerdown",()=>{h&&y(),f=!1},!0),window.addEventListener("click",b=>{f&&b.detail&&(b.preventDefault(),b.stopPropagation(),f=!1)},!0),e.addEventListener("pointerdown",b=>{const p=b.target.closest(".handCard.playable");if(!p||!b.isPrimary||b.button!==0||c||d||!n())return;const g=a.getScreenCTM().inverse(),{clientX:w,clientY:S,pointerId:v}=b;c={node:p,pointer:v,x:w,y:S,inverse:g,id:Number(p.dataset.id),width:innerWidth,height:innerHeight,bounds:t.getBoundingClientRect(),origin:new DOMPoint(w,S).matrixTransform(g),start:ko(p.querySelector(".lift"),g),home:ko(p,g,-21),touch:b.pointerType==="touch"},p.setPointerCapture(v)}),e.addEventListener("pointermove",u),e.addEventListener("pointerup",b=>{if((c==null?void 0:c.pointer)===b.pointerId){if(innerWidth!==c.width||innerHeight!==c.height)return y();u(b),m(),d&&(d.over&&n()?s(d.id):T())}});const A=b=>{b.pointerId===(c==null?void 0:c.pointer)&&y()};return e.addEventListener("pointercancel",A),e.addEventListener("lostpointercapture",A),window.addEventListener("keydown",()=>{h&&y()}),window.addEventListener("blur",y),document.addEventListener("visibilitychange",y),{cancel:y,take:L,restore:T,active:()=>!!(c!=null&&c.paint)}}function rl(e,t){var i;const n=ie[t][0].move==="winPoint",o=n?ss(e):Rn(e,t),s=!n&&((i=o[0])!=null&&i.from)?lo(e):void 0;return{faces:o,isBonus:n,bonus:s}}function xi(e,t,n){if(!n||lo(e)!==void 0)return;const o=Rn(e,t);if(o.length===1&&o[0].from)return o[0]}function al(e,t){return t.type==="draw"&&e.draws===2}function dn(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const qo=2160;function ll(e,t,n,o,s){const i=o*qo,r=dn(s?o/.34:i/420),a=dn(s?(o-.61)/.39:(i-1820)/(qo-1820)),l=Math.max(0,Math.min(1,(i-600)/900)),c=(h,f,u)=>h*(1-r)+f*(r-a)+u*a,d=Math.sin(Math.PI*o);return{pose:{x:c(e.x,n.x,t.x),y:c(e.y,n.y,t.y)-16*d,angle:c(e.angle,-3+3*dn((o-.32)/.36),t.angle),scale:c(e.scale,.62,t.scale)*(1+.06*d)},lift:r-a,flip:s?0:l+.04*Math.sin(2*Math.PI*l)}}const Ce=e=>document.getElementById(e),Fn=(e,t,n)=>e+(t-e)*n,Un=e=>Math.min(1,Math.max(0,e));function lt(e){return e=Un(e),e*e*(3-2*e)}function Vn(e,t,n){return{x:Fn(e.x,t.x,n),y:Fn(e.y,t.y,n),angle:Fn(e.angle,t.angle,n),scale:Fn(e.scale,t.scale,n)}}function ut(e,{x:t,y:n,angle:o,scale:s}){e.setAttribute("transform",`translate(${t} ${n}) rotate(${o}) scale(${s})`)}function cl(e,t="cardBack"){const n=document.createElementNS("http://www.w3.org/2000/svg","g");n.innerHTML=`<rect x="-180" y="-257" width="360" height="520" rx="15" fill="#0b2228"/>
    <g><use href="#${t}" transform="scale(1.73 1.715)"/>${e?'<use x="-180" y="-257" href="#face-'+e+'"/>':""}</g>`,Ce("cardMotion").append(n);const[o,s]=n.children,[i,r]=s.children;return(a,l,c=1)=>{ut(n,a);const d=Math.max(.018,Math.abs(Math.cos(c*Math.PI))),h=Math.sin(c*Math.PI)*5;s.setAttribute("transform",`skewY(${h}) scale(${d} 1)`),i.style.display=c<.5?"":"none",r&&(r.style.display=c<.5?"none":""),o.setAttribute("transform",`translate(${l*13} ${14+l*31}) scale(${d} 1)`),o.setAttribute("opacity",.38-l*.18)}}const Go=.18;function dl(e){const t=(e==null?void 0:e.sprite)??cl,n=(e==null?void 0:e.slide)??ut,o=Ce("hand"),s=Ce("rivalHand");let i,r,a;function l(p){i=p,e==null||e.resize(i);const{left:g,right:w,narrow:S}=i;ut(Ce("previous"),g),ut(Ce("deck"),w),Ce("stackTop").setAttribute("transform",S?"translate(-120 0) rotate(5) scale(.34)":"translate(0 -14) rotate(6) scale(.66)"),r&&m(r),h(),y(a)}function c(p,g){const{narrow:w,baseHeight:S,boardWidth:v,trayTop:x}=i;if(w||g>10){const H=S-x-(i.tall?104:w?75:60),P=w?1165:v-94;let V=0,D=g;for(let z=1;z<=g;z++){const X=Math.ceil(g/z),U=Math.min(P/(X*392),H/(z*590));if(U>V&&(V=U,D=X),H/(z*590)<=V)break}const $=Math.floor(p/D),q=Math.min(D,g-$*D);return{x:800+(p%D-(q-1)/2)*V*392,y:x+H/2+($-(Math.ceil(g/D)-1)/2)*V*590,angle:0,scale:V}}const R=S-x,I=Math.min((R-92)/520,(v-94)/(g*392),.595),C=I*397,O=p-(g-1)/2;return{x:800+O*C,y:x+(R-45)/2+O*O*.93,angle:O*(g>8?.57:1.04),scale:I}}function d(p,g){const{header:w,headerTop:S=140,boardWidth:v,tall:x,narrow:R}=i,I=x?v-108:R?v-718:v-902,C=Math.min(x?(w-S-16)/545:.19,I/(g*345)),O=p-(g-1)/2,H=Math.min(C*405,(I-380*C)/Math.max(1,g-1)),P=O*Math.min(1,9/Math.max(1,g-1));return{x:800+O*H,y:(x?(w+S)/2:64)-P*P*.39,angle:-P*1.35,scale:C}}function h(p=s.children.length,g=s.children.length,w=1){const S=p===g?ut:n;Array.from(s.children).forEach((v,x)=>{const R=d(x+Math.max(0,p-g),p);S(v,Vn(R,d(x,g),w))})}function f(p){s.children.length!==p&&(s.innerHTML='<g><use href="#backClub" transform="scale(1.73 1.715)"/></g>'.repeat(p),s.setAttribute("aria-label",`Main de l’ordinateur · ${p} cartes face cachée`),h())}function u(p,g){const{narrow:w,strip:S}=i,v=w?Math.min(.435,(S-20)/565):p?.399:.42;return{x:p?(g?44:-21)*v:0,y:(w?0:-14)-(g?v*18:0),angle:g?8:-3.5,scale:v}}function m(p){r=p;const g=Ce("bonusCard"),w=Ce("playedCard");g.style.display=p.winPoint?"":"none",p.winPoint&&(g.firstElementChild.setAttribute("href","#face-"+p.winPoint),ut(g,u(!0,!0))),w.firstElementChild.setAttribute("href","#face-"+p.id),ut(w,u(!!p.winPoint,!1)),Ce("prevName").setAttribute("font-size",Math.min(i.narrow?48:32,(i.narrow?830:345)/Ce("prevName").textContent.length))}function y(p=o.children.length){a=p,Array.from(o.children).forEach((g,w)=>ut(g,c(w,p)))}function L(p,g,w,S,v){for(const x of o.children){const R=Number(x.dataset.id),I=p.indexOf(R),C=g.indexOf(R);if(S===v&&I===C)continue;const O=c(I,S),H=c(C,v);n(x,e?e.handPose(O,H,w,C,g.length):Vn(O,H,lt(w)))}}function T(){e==null||e.clear(),Ce("cardMotion").replaceChildren(),Ce("previousContents").style.removeProperty("opacity")}function A(p,g,w,S,v){const x=p.winPoint?[p.winPoint,p.id]:[p.id],R=x.map(I=>t(I,"backClub"));return I=>{Ce("previousContents").style.opacity=1-lt((I-.57)/.3);const C=lt((I-.18)/.7),O=s.children.length;S?h(O+R.length,O,C):L(g,w,(I-.18)/.7,g.length,a),R.forEach((H,P)=>{const{left:V}=i,D=u(x.length===2,x.length===2&&P===0),$={...D,x:V.x+D.x*V.scale,y:V.y+D.y*V.scale,scale:D.scale*V.scale},q=(v==null?void 0:v.id)===x[P],z=q?v.pose:S?d(P,O+R.length):c(g.indexOf(x[P]),g.length);!S&&!q&&(z.y-=21*z.scale);const X=x.length===2?Go:0,U=Un((I-X*P)/(1-X));if(e){const he=e.placement(z,$,U,S,q&&v.dragged,v==null?void 0:v.lift);H(he.pose,he.lift,he.flip);return}const J=lt(U/.89),Y=Math.sin(J*Math.PI),te=Vn(z,$,J);te.x-=(S?78:35)*Y,te.y-=(S?10:48)*Y,te.angle+=Y*(S?-6:-9),te.scale*=1+.17*Y-.022*Math.sin(Math.PI*Un((U-.86)/.14)),H(te,Y,S?lt((U-.08)/.54):1)})}}function b(p,g,w,S){const v=g.filter(R=>!p.includes(R)),x=w?Array.from({length:w},()=>t(void 0,"backClub")):v.map(R=>t(R));return R=>{const I=lt(R/.77),C=s.children.length+w;w?h(s.children.length,C,I):L(p,g,R/.77,a,g.length),x.forEach((O,H)=>{const{right:P,narrow:V}=i,D=V?{x:P.x-120*P.scale,y:P.y,angle:5,scale:.34*P.scale/1.73}:{x:P.x,y:P.y-14*P.scale,angle:6,scale:.66*P.scale/1.73},$=w?d(s.children.length+H,C):c(g.indexOf(v[H]),g.length),q=x.length>1?.23:0,z=Un((R-H*q)/(1-q*(x.length-1)));if(S){const Y=S(D,$,z);O(Y.pose,Y.lift,w?0:Y.flip);return}const X=lt(z),U=Math.sin(X*Math.PI),J=Vn(D,$,X);J.x+=U*(w?38:-66),J.y-=U*24,J.scale*=1+.16*U,J.angle+=U*(w?5:-9),O(J,U,w?0:lt((z-.15)/.58))})}}return{configure:l,show:m,showRival:f,arrange:y,place:A,deal:b,clear:T}}const ul=""+new URL("attack-C7Mxm5pC.wav",import.meta.url).href,fl=""+new URL("clear-CwqDZkqV.wav",import.meta.url).href,hl=""+new URL("draw-CvH1HXtO.wav",import.meta.url).href,pl=""+new URL("flat-BV18q6uY.wav",import.meta.url).href,ml=""+new URL("long-DquXi2VH.wav",import.meta.url).href,gl=""+new URL("net-CJX-tmeU.wav",import.meta.url).href,yl=""+new URL("overhead-DCTd96jn.wav",import.meta.url).href,bl=""+new URL("place-C7oXp1j4.wav",import.meta.url).href,vl=""+new URL("service-fault-BNGZosH2.mp3",import.meta.url).href,wl=""+new URL("service-B8uMALgr.wav",import.meta.url).href,Tl=""+new URL("slice-a-69DaCR1K.wav",import.meta.url).href,Ml=""+new URL("slice-b-BBPG65Td.wav",import.meta.url).href,Ll=""+new URL("slide-nm37FZ3Y.wav",import.meta.url).href,Al=""+new URL("smash-DRW9Lvzn.wav",import.meta.url).href,Sl=""+new URL("touch-A21cUdSv.wav",import.meta.url).href;function El(e,t,n){const o=n?4.7:2.1;for(let s=0;s<e.length;s++){const i=e[s]*o,r=Math.abs(i)-.43;t[s]=r<=0?i:Math.sign(i)*(.43-.4*Math.expm1(-r/.4))}}function xl(e,t){let n=7521,o=0,s=0,i=0;for(let r=0;r<e.length;r++){const a=r/e.length,l=r/t;n=Math.imul(n,1664525)+1013904223>>>0;const c=n/2147483648-1,d=Math.exp(-(((a-.39)/.19)**2));s+=(1-Math.exp(-2*Math.PI*(940+3200*d)/t))*(c-s),o+=(1-Math.exp(-2*Math.PI*355/t))*(s-o),i+=(1-Math.exp(-2*Math.PI*102/t))*(o-i);const h=Math.sin(2*Math.PI*(148*l-96*l*l))*Math.exp(-12*l),f=(s-o)*.48+(o-i)*2.4+i*1.7;e[r]=Math.tanh(f+h)*Math.sin(Math.PI*a)**2*(1.2-a)}}function Rl(e,t,n=!1){return t?0:Math.min(100,Math.max(0,e))*.00185*(n?.68:1)}function kl(e,t){const n={play:1,set:1.4,over:1.65,moneytime:1.85}[t]??0;return Math.min(100,Math.max(0,e))*.0015*n}function Ol(e){return Ri(e,96,.022,.008)}function Il(e){return Ri(e,22,.25,.08)}function Ri(e,t,n,o){const s=t*e.sampleRate,i=Math.min(Math.round(n*e.sampleRate),e.length-s);if(i<=0)return{start:0,end:e.duration};const r=Math.min(i,Math.round(o*e.sampleRate));for(let a=0;a<e.numberOfChannels;a++){const l=e.getChannelData(a);for(let c=i-r;c<i;c++){const d=(i-c-1)/r;l[s+c]=l[s+c]*d+l[c]*(1-d)}}return{start:i/e.sampleRate,end:(s+i)/e.sampleRate}}function Cl(e,t,n){let o=3405;const s=2*Math.PI;for(let i=0;i<e.length;i++){const r=i/t,a=s*r;o=Math.imul(o,1664525)+1013904223>>>0;const l=(o/2147483648-1)*.6*Math.exp(-530*r),c=.14*Math.sin(a*2482)+.12*Math.sin(a*2517+.2),d=.16*Math.sin(a*4163)+.09*Math.sin(a*6588),h=.41*Math.sin(a*287)+.29*Math.sin(a*758),f=Math.exp(-(n?15:83)*r),u=l+h*(n?.25:1)*Math.exp(-140*r);e[i]=.75*(1-Math.exp(-4e3*r))*(u+f*(c+d*Math.exp(-34*r)))}}const Nl=.37;function Hl(e,t){function n(o,s,i,r){const a=Math.round(o*t),l=Math.round((o+s)*t)-a;for(let c=0;c<l;c++){const d=c/t,h=d/s,f=(1-Math.exp(-d*180))**2*(1-h)**3,u=2*Math.PI*i*(d+.011*(1-Math.exp(-d*41))),m=Math.sin(u)+.38*Math.sin(1.43*u+.8),y=.45*Math.sin(2.18*u-.55)+.23*Math.sin(3.21*u);e[a+c]+=r*f*(m+(1-h)*y)}}n(0,.19,53,.84),n(.205,.165,68,.61)}const Pl=""+new URL("club-hall-DZXuNbqW.mp3",import.meta.url).href;let Ot,vn,Oo,Je,wn=0;function Fl(e,t){Ot=e,vn=Ot.createGain(),vn.gain.value=0,vn.connect(t),fs()}function Vl(e,t){const n=kl(e,t);n!==wn&&(wn=n,fs())}function fs(){if(Ot){if(Je){const e=wn?.24:document.hidden?.01:.075;vn.gain.setTargetAtTime(wn,Ot.currentTime,e);return}!wn||Oo||(Oo=fetch(Pl,{priority:"low"}).then(e=>e.arrayBuffer()).then(e=>Ot.decodeAudioData(e)).then(e=>{const{start:t,end:n}=Il(e);Je=Ot.createBufferSource(),Je.buffer=e,Je.loop=!0,Je.loopStart=t,Je.loopEnd=n,Je.connect(vn),Je.start(Ot.currentTime,t),fs()}).catch(()=>{Oo=null,Je=null}))}}const Dl=""+new URL("courtside-cards-BAVjKO4C.mp3",import.meta.url).href;let Pe,Wn,Pt,It,Io,Qn,ct,zo=0,ki=!1,no=!1;function en(){if(!Pe)return;const e=document.hidden?0:Rl(zo,ki,no);if(Wn.gain.setTargetAtTime(e,Pe.currentTime,zo&&!document.hidden?.09:.012),!e||ct)return;if(!Qn)return Oi();ct=Pe.createBufferSource();const{start:t,end:n}=Ol(Qn);ct.buffer=Qn,ct.loopStart=t,ct.loopEnd=n,ct.loop=!0,ct.connect(Pt),ct.start(Pe.currentTime)}function Oi(){!Pe||Io||(Io=fetch(Dl,{priority:"low"}).then(e=>e.arrayBuffer()).then(e=>Pe.decodeAudioData(e)).then(e=>{Qn=e,en()}).catch(()=>{Io=null}))}function Bl(e,t){Pe=e,Pt=Pe.createGain(),Wn=Pe.createGain(),Wn.gain.value=0,It=Pe.createBiquadFilter(),It.type="lowpass",It.Q.value=-3,It.frequency.value=no?820:2e4,Pt.connect(It).connect(Wn).connect(t),document.addEventListener("visibilitychange",en),en()}function Ii(e){zo=e,en()}function Ci(e){ki=e,en()}function jl(e){no!==e&&(no=e,It&&It.frequency.setTargetAtTime(e?820:2e4,Pe.currentTime,e?.13:.22),en())}function $l(e){if(!Pt)return;const t=Pe.currentTime;Pt.gain.cancelScheduledValues(t),Pt.gain.setTargetAtTime(e?.32:.63,t,.006),Pt.gain.setTargetAtTime(1,t+(e?.21:.12),.15)}let Wt;function _l(){if(window.AudioContext)return Wt??(Wt=new AudioContext),Wt.state==="suspended"&&Wt.resume(),Wt}let Dn;function ql(e,t){if(!Dn){Dn=e.createBuffer(1,Math.round(e.sampleRate*.16),e.sampleRate);const i=Dn.getChannelData(0);let r=1933;for(let a=0;a<i.length;++a)r=Math.imul(1664525,r)+1013904223,i[a]=((r>>>0)/2147483648-1)*Math.sin(Math.PI*a/i.length)**2}const n=e.createBufferSource(),o=e.createBiquadFilter(),s=e.createGain();if(n.buffer=Dn,o.type="bandpass",o.frequency.setValueAtTime(2400,e.currentTime),o.frequency.exponentialRampToValueAtTime(750,e.currentTime+.16),s.gain.value=.095,n.connect(o).connect(s),t&&e.createStereoPanner){n.playbackRate.value=t.rate;const i=e.createStereoPanner();i.pan.value=t.pan,s.connect(i).connect(e.destination)}else s.connect(e.destination);n.start(e.currentTime)}function Us(e,t){if(!Wt)return;const n=Wt;if(e==="paper")return ql(n,t);({hit:[740],click:[480],win:[554,740,988],lose:[370,294]})[e].forEach((s,i)=>{const r=n.currentTime+i*.108,a=n.createOscillator(),l=n.createGain();a.type=e==="hit"?"triangle":"sine",a.frequency.setValueAtTime(s,r),e==="hit"&&a.frequency.exponentialRampToValueAtTime(160,r+.078),l.gain.setValueAtTime(1e-4,r),l.gain.exponentialRampToValueAtTime(.12,r+.003),l.gain.exponentialRampToValueAtTime(1e-4,r+(e==="click"?.058:.22)),a.connect(l),l.connect(n.destination),a.start(r),a.stop(r+.24)})}const Gl=Object.assign({"./media/sounds/attack.wav":ul,"./media/sounds/clear.wav":fl,"./media/sounds/draw.wav":hl,"./media/sounds/flat.wav":pl,"./media/sounds/long.wav":ml,"./media/sounds/net.wav":gl,"./media/sounds/overhead.wav":yl,"./media/sounds/place.wav":bl,"./media/sounds/service-fault.mp3":vl,"./media/sounds/service.wav":wl,"./media/sounds/slice-a.wav":Tl,"./media/sounds/slice-b.wav":Ml,"./media/sounds/slide.wav":Ll,"./media/sounds/smash.wav":Al,"./media/sounds/touch.wav":Sl}),Qe=new Map;let G,gt;function ho(){const e=_l();if(!e||G)return;G=e,gt=G.createGain(),gt.connect(G.destination);const t=G.createBuffer(1,Math.round(G.sampleRate*Nl),G.sampleRate);Hl(t.getChannelData(0),G.sampleRate),Qe.set("heartbeat",t);const n=G.createBuffer(1,Math.round(G.sampleRate*.385),G.sampleRate);xl(n.getChannelData(0),G.sampleRate),Qe.set("smashAir",n);for(const[o,s]of Object.entries(Gl)){const i=o.split("/").pop().split(".")[0];fetch(s).then(r=>r.arrayBuffer()).then(r=>G.decodeAudioData(r)).then(r=>Ul(i,r)).catch(()=>{})}Bl(G,gt),Fl(G,gt)}function zl(e){gt&&gt.gain.setTargetAtTime(e?0:1,G.currentTime,.006)}function Gt(e,t,n=1,o=0,s=o,i=0){if(!Qe.has(e))return;const r=G.createBufferSource(),a=G.createGain();if(r.buffer=Qe.get(e),r.playbackRate.value=n,a.gain.value=t,r.connect(a),G.createStereoPanner){const l=G.createStereoPanner();l.pan.setValueAtTime(o,G.currentTime),s!==o&&l.pan.linearRampToValueAtTime(s,G.currentTime+r.buffer.duration/n),a.connect(l).connect(gt)}else a.connect(gt);return i>0&&(a.gain.setValueAtTime(0,G.currentTime),a.gain.linearRampToValueAtTime(t,G.currentTime+.006)),r.start(G.currentTime,i),()=>{a.gain.setTargetAtTime(0,G.currentTime,.003),r.stop(G.currentTime+.018)}}function Ul(e,t){Qe.set(e,t);for(const n of["","power:"]){const o=n+e;if(!Wl.has(o))continue;const s=G.createBuffer(1,t.length,t.sampleRate);El(t.getChannelData(0),s.getChannelData(0),n!==""),Qe.set(o,s)}}const Ni={short_serv:[.37,"touch","net"],long_serv:[.57,"service","long"],drive:[.66,"flat","attack"],attack:[.72,"attack","overhead"],rush:[.66,"overhead","flat"],smash:[.97,"power:smash","power:attack"],winningSmash:[1,"power:smash"],clear:[.76,"clear","long"],lob:[.59,"long","service"],lift:[.65,"service","clear"],defense:[.56,"flat","clear"],slice:[.53,"slice-a","slice-b"],drop:[.38,"net","touch"],netDrop:[.26,"touch","net"],block:[.43,"touch","flat"]},Wl=new Set(Object.values(Ni).flatMap(([,...e])=>e)),Ws=new Map;function Ql(e){if(!G)return;const t=e==="flip",n=t?"token-air":"token-contact";if(!Qe.has(n)){const o=G.createBuffer(1,Math.round(G.sampleRate*(t?.47:.14)),G.sampleRate);Cl(o.getChannelData(0),G.sampleRate,t),Qe.set(n,o)}Gt(n,e==="rock"?.085:t?.21:.26,e==="rock"?.92:1)}function Zl(e,t){if(["flip","land","rock"].includes(e))return Ql(e);if(e==="serviceFault")return Gt("service-fault",.98,1,0,0,t);if(e==="racket"){const n=t.fire===2,o=n?"winningSmash":t.kind,[s,...i]=Ni[o],r=Ws.get(o)??0;Ws.set(o,(r+1)%i.length),$l(!!t.impact);const a=(t.start[0]-800)/1040;Gt(i[r],s,1,a),n&&Qe.has("smashAir")&&Gt("smashAir",.52,Qe.get("smashAir").duration*1e3/t.time,(t.start[0]-800)/700,(t.end[0]-800)/700);return}if(e==="heartbeat")return Gt("heartbeat",.39+.045*t,1+.009*t);if(e==="paper"||e==="draw"||e==="place"){const n=e==="paper"?"slide":e,o=e==="draw"?.4:e==="place"?.22:t?.14:.38,s=(t==null?void 0:t.pan)??(e==="draw"?.48:e==="place"?-.52:0);Gt(n,o,(t==null?void 0:t.rate)??1,s)||Us("paper",t);return}Us(e)}const Yl=`Frappes · Badminton klub Ljubljana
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
`,Xl=`three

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
`,Jl=`Copyright 2020 Braille Institute of America, Inc. AtkinsonHyperlegible-Italic.ttf: Copyright 2020 Braille Institute of America, Inc. AtkinsonHyperlegible-Bold.ttf: Copyright 2020 Braille Institute of America, Inc. AtkinsonHyperlegible-BoldItalic.ttf: Copyright 2020 Braille Institute of America, Inc.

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
`,Kl=`Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-ThinItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-ExtraLight.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-ExtraLightItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-Light.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-LightItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-Regular.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-Italic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-Medium.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-MediumItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-SemiBold.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-SemiBoldItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-Bold.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-BoldItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-ExtraBold.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-ExtraBoldItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-Black.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-BlackItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow)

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
`,Ie=[{title:"Tournoi de Pamiers",rank:"Pamiers",level:"beginner",goal:5},{title:"Coupe régionale",rank:"Région",level:"intermediate",goal:8},{title:"Championnat national",rank:"National",level:"intermediate",goal:15},{title:"Open international",rank:"International",level:"expert",goal:15},{title:"Championnat du monde",rank:"Mondial",level:"expert",goal:15}],Qs="badminton-career-v1";function ec(e){let t=[],n=!0;function o(){try{const i=JSON.parse(e().getItem(Qs)||"[]");Array.isArray(i)&&i.length<=Ie.length&&i.every(r=>r===0||r===1)&&i.length>t.length&&(t=i)}catch{n=!1}return{records:[...t],persistent:n}}function s(i,r){if(o(),!(r[0]!==2||![0,1].includes(r[1])||i!==t.length||i>=Ie.length)){t.push(r[1]);try{e().setItem(Qs,JSON.stringify(t))}catch{n=!1}}}return{read:o,finish:s}}const Uo="badminton-match-v1",Hi=e=>Array.isArray(e)&&e.length===2,Co=(e,t)=>Hi(e)&&e.every(n=>Number.isInteger(n)&&n>=0&&n<=t);function tc(e){var t,n;try{const o=JSON.parse(e().getItem(Uo));if(!o||!["solo","duo","career"].includes(o.mode)||!Object.hasOwn(Xt,o.difficulty))return null;const{game:s,round:i,elapsed:r}=o;if(!Number.isFinite(r)||r<0||!Tn.includes(s.goal)||o.mode==="career"&&(!Number.isInteger(i)||((t=Ie[i])==null?void 0:t.goal)!==s.goal)||!["rally","let","point","set","over"].includes(s.phase)||![0,1].includes(s.server)||![0,1].includes(s.turn)||!Hi(s.hands)||!s.hands.every(Array.isArray)||!Array.isArray(s.deck)||!Array.isArray(s.pile)||!Array.isArray(s.services)||(s.lets??(s.lets=[Vt,Vt]),!Co(s.lets,Vt)))return null;const a=s.hands.flat().concat(s.deck,s.pile,s.services);return a.length!==53||new Set(a).size!==53||!a.every(l=>Number.isInteger(l)&&ie[l])||!((n=ie[s.top.id])!=null&&n.some(l=>l.move===s.top.move))||!Co(s.scores,Mn(s.goal))||!s.sets.every(l=>Co(l,Mn(s.goal)))||!s.history.length||!Array.isArray(s.history)?null:o}catch{return null}}function Pi(e,t){try{return t?e().setItem(Uo,JSON.stringify(t)):e().removeItem(Uo),!0}catch{return!1}}const nc="modulepreload",oc=function(e,t){return new URL(e,t).href},Zs={},sc=function(t,n,o){let s=Promise.resolve();if(n&&n.length>0){const r=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),l=(a==null?void 0:a.nonce)||(a==null?void 0:a.getAttribute("nonce"));s=Promise.allSettled(n.map(c=>{if(c=oc(c,o),c in Zs)return;Zs[c]=!0;const d=c.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(!!o)for(let m=r.length-1;m>=0;m--){const y=r[m];if(y.href===c&&(!d||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${h}`))return;const u=document.createElement("link");if(u.rel=d?"stylesheet":nc,d||(u.as="script"),u.crossOrigin="",u.href=c,l&&u.setAttribute("nonce",l),document.head.appendChild(u),d)return new Promise((m,y)=>{u.addEventListener("load",m),u.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${c}`)))})}))}function i(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return s.then(r=>{for(const a of r||[])a.status==="rejected"&&i(a.reason);return t().catch(i)})},Rt=[{slug:"pamiers",city:"Pamiers",area:"Ariège · France",lat:43.116,lon:1.611,angle:17,elevation:28},{slug:"toulouse",city:"Toulouse",area:"Occitanie · France",lat:43.604,lon:1.444,angle:-14,elevation:28},{slug:"paris",city:"Paris",area:"Île-de-France · France",lat:48.857,lon:2.352,angle:19,elevation:43},{slug:"kuala-lumpur",city:"Kuala Lumpur",area:"Malaisie",lat:3.14,lon:101.69,angle:103,elevation:16},{slug:"tokyo",city:"Tokyo",area:"Japon",lat:35.68,lon:139.69,angle:128,elevation:24}],Bn=Math.PI/180;function Tc(e,t){const n=Math.cos(t*Bn);return[n*Math.sin(e*Bn),Math.sin(t*Bn),n*Math.cos(e*Bn)]}const Mc=(e,t)=>e+((t-e)%360+540)%360-180,Zn=e=>Rt.findIndex(({slug:t})=>e==="#"+t);function ic({records:e,back:t,play:n,reduced:o,city:s=-1,hasSave:i=!1}){const r=document.createElement("dialog");r.id="tour",r.setAttribute("aria-label","Carte du monde · Carrière");const a=Math.min(e.length,Rt.length-1);r.innerHTML=`
 <div class="tourGrid">
 <div class="tourTop">
  <button class="tourReturn">${ae("next")} Solo</button>
  <div class="tourView" role="group" aria-label="Vue de la carte">
   <button>${ae("online")}Monde</button><button><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round"><path d="M2 21H22M4 20V10L9 5L14 10V20M14 13L20 9V20M8 21V15H11V21M9 10V12"/></svg>Ville</button>
  </div>
  <div class="tourCount"><b>${e.length} / ${Rt.length}</b> <span>titres</span></div>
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
 </div>`;const l=v=>r.querySelector(v),c=l("nav"),d=l(".tourPins"),h=l(".tourPlay");let f=s>=0?s:a,u=s>=0,m;function y(){const v=Zn(location.hash);v>=0?w(v,!0):location.hash==="#monde"&&w(a)}window.addEventListener("hashchange",y);const L=[],T=[];function A(){window.removeEventListener("hashchange",y),m==null||m.dispose(),r.close(),r.remove(),(location.hash==="#monde"||Zn(location.hash)>=0)&&history.replaceState(null,"",location.pathname+location.search)}function b(){A(),t()}const p=Array.from(r.querySelectorAll(".tourView button"));function g(v){u&&f===v&&v<=e.length&&(h.disabled=!1)}function w(v,x=!1){const R=x&&(!u||f!==v);delete h.dataset.confirmed,f=v,u=x;const I=Ie[v],C=Rt[v],O=v>e.length,H=v<e.length;r.dataset.scene=u?"town":"world";const P=u?"#"+C.slug:"#monde";location.protocol!=="file:"&&location.hash!==P&&(!location.hash||location.hash==="#monde"||Zn(location.hash)>=0)&&history.replaceState(null,"",P),p[1].title="Visiter "+C.city,p[0].setAttribute("aria-pressed",String(!u)),p[1].setAttribute("aria-pressed",String(u)),L.forEach((V,D)=>{V.setAttribute("aria-pressed",String(v===D)),T[D].classList.toggle("chosen",v===D)}),c.scrollWidth>c.clientWidth&&(c.scrollLeft=L[v].offsetLeft-(c.clientWidth-L[v].offsetWidth)/2),u?(l(".tourPlace").textContent=C.city+" · "+C.area,l("h3").textContent=I.title,l(".tourLevel").textContent=O?"Gagnez à "+Rt[v-1].city+" pour débloquer ce tournoi.":Xt[I.level].name+" · "+I.goal+" points · Deux sets gagnants",h.disabled=O||(R||!m)&&!r.classList.contains("noWebGL"),h.innerHTML=O?ae("lock")+"Verrouillé":(H?"Rejouer":"Jouer")+ae("play"),h.title=!O&&i?"Un nouveau match remplacera la partie locale en pause.":""):(l(".tourPlace").textContent="Étape "+(v+1)+" sur "+Rt.length,l("h3").textContent=C.city,l(".tourLevel").textContent=C.area,h.disabled=!1,h.textContent="Entrer",h.title="Visiter "+C.city),m==null||m.focus(f,u)}Rt.forEach(({city:v},x)=>{const R=x<e.length,I=x>e.length,C=document.createElement("button");C.className=R?"won":I?"locked":"available",C.innerHTML=`<i>${R?"✓":String(x+1).padStart(2,"0")}</i><span><b>${v}</b><small>${Ie[x].rank==="Pamiers"?"Club":Ie[x].rank}</small></span><strong>${I?ae("lock"):R?"2 – "+e[x]:ae("next")}</strong>`,C.onclick=()=>w(x,u||f===x),L.push(C),c.append(C);const O=document.createElement("button");O.className="worldPin"+(I?" locked":""),O.setAttribute("aria-label","Visiter "+v),O.innerHTML=`<span>${v}${ae("next")}</span><b>${I?ae("lock"):R?"✓":'<svg class="tourBird" viewBox="-45 -45 90 90"><use href="#nacre" transform="rotate(42)"/></svg>'}</b>`,O.hidden=!0,O.onclick=()=>w(x,!0),T.push(O),d.append(O)}),p[0].onclick=()=>w(f),p[1].onclick=()=>w(f,!0);const S=r.querySelectorAll(".tourCamera button");S[0].onclick=()=>m==null?void 0:m.changeZoom(1.2),S[1].onclick=()=>m==null?void 0:m.changeZoom(1/1.2),S[2].onclick=()=>m==null?void 0:m.focus(f,u),r.oncancel=v=>{v.preventDefault(),b()},l(".tourReturn").onclick=b,h.onclick=()=>{if(!u)return w(f,!0);if(!(f>e.length)){if(i&&!h.dataset.confirmed){h.dataset.confirmed="true",h.textContent="Remplacer la partie ?";return}n(f,A)}},document.body.append(r),r.showModal(),r.focus({preventScroll:!0}),w(f,u),sc(async()=>{const{viewer:v}=await import("./viewer-g8CXYDZo.js");return{viewer:v}},__vite__mapDeps([0,1]),import.meta.url).then(({viewer:v})=>{r.open&&(m=v(l(".tourScene"),T,o,g),m.focus(f,u))}).catch(v=>{if(console.warn("Vue 3D indisponible",v),!r.open)return;r.classList.add("noWebGL"),g(f);const x=document.createElement("p");x.textContent="La 3D est indisponible sur cet appareil. Les tournois restent accessibles depuis la liste.",l(".tourScene").append(x)})}const Fi={violet:"Violet",red:"Rouge",blue:"Bleu",jade:"Jade"};function Vi(e){const t=Object.hasOwn(Fi,e)?e:"violet";return document.documentElement.dataset.theme=t,t}function rc(e,t){const n=document.createElement("div");n.className="themePicker",n.setAttribute("role","group"),n.setAttribute("aria-label","Couleur du club");for(const[o,s]of Object.entries(Fi)){const i=document.createElement("button");i.type="button",i.dataset.theme=o,i.setAttribute("aria-pressed",String(o===e)),i.textContent=s,i.onclick=()=>{t(Vi(o));for(const r of n.children)r.setAttribute("aria-pressed",String(r===i))},n.append(i)}return n}const N=e=>document.getElementById(e);Oa();const Mt=sl(),Di=oa(),_e=dl(Di),W=N("modal"),le=N("stage"),ht=N("hand"),_t=N("content"),tn=N("home");let Q=["Vous","Ordinateur"],qe="solo",ee=0,Wo=0,Te=0,ve=!0,sn=!1;const po=ec(()=>localStorage),Ft=()=>qe==="career";let bt=0;const hs=()=>localStorage;let de=tc(hs);function In(e=!1){ve||Le()||ue()||M.phase==="over"&&e!==!0||(de={mode:qe,difficulty:st,game:M,round:bt,color:Wo,elapsed:yo.elapsed()},Pi(hs,de))}window.addEventListener("pagehide",In);document.addEventListener("visibilitychange",()=>{document.hidden&&In()});const Le=()=>qe==="online",ps=()=>Le()?Q[1]:"l’ordinateur",ge=()=>qe==="duo",ue=()=>qe==="training",mo=()=>Ft()?"Carrière · "+Ie[bt].rank:Le()?"Duel en ligne":ge()?"Duel local":ue()?"Entraînement":"Solo · "+Xt[st].name,Ze=ac();let Qo=Vi(Ze.theme);function ac(){try{return JSON.parse(localStorage.getItem("badminton-options"))||{}}catch{return{}}}function Yt(){document.body.classList.toggle("still",Z),Z&&tn.classList.remove("welcome");try{localStorage.setItem("badminton-options",JSON.stringify({theme:Qo,sound:pe,music:$t,musicVolume:oo,ambience:An,ambienceVolume:go,quick:Sn,reduced:Z,difficulty:st}))}catch{}}function Bi(e,t){return Number.isFinite(e)?Math.max(1,Math.min(100,e)):t}let M=co(5,!0),st=Object.hasOwn(Xt,Ze.difficulty)?Ze.difficulty:"intermediate",pe=Ze.sound??!0,$t=Ze.music??!0,oo=Bi(Ze.musicVolume,45),An=Ze.ambience??!0,go=Bi(Ze.ambienceVolume,20),Sn=Ze.quick??!0,Z=Ze.reduced??matchMedia("(prefers-reduced-motion: reduce)").matches,ye="waiting",Me=null,ft=0,ji,mn,yo=Si(),K=null,Fe=null,se=null,it=0,Zo=0;const Ve=()=>!ve&&ye==="ready"&&(!Le()||!tt.busy())&&M.phase==="rally"&&M.turn===ee,vt=()=>Ve()&&!kn(M).length,Ae=(e,t)=>{if(pe)return Zl(e,t)},xt=(e,t)=>N(e).setAttribute("transform",t),je=il({cardSprite:Di.sprite,reduced:()=>Z,hand:ht,court:N("courtBounds"),ready:()=>Ve()&&!W.open,drop:vo,preview(e,t){if(Me=e,Lt(),e===null)return;const n=xi(M,e,Sn)?"jouer":"choisir";oe(t?"Relâchez pour "+n:"Déposez la carte sur le terrain")}});function ms(){var w;je.cancel();const e=innerWidth/innerHeight,t=e<1.12,n=e<.79,o=t?1240:Math.min(2400,Math.max(1550,e*1e3)),s=Math.min(2850,Math.max(1e3,o/e)),i=800-o/2,r=[i,0,o,s].join(" ");le.classList.toggle("compact",t),N("board").setAttribute("viewBox",r);const a=n?Math.min(392,Math.max(262,s*.15)):122,l=a+16,c=t?(o-84)/1128:Math.min((o-370)/1128,(s-302-l-18)/503),d=1128*c;ji={x:800,y:l+c*248};const h=l+503*c+18;xt("headerBand",`translate(0 ${a-77})`),xt("surface",`translate(800 ${l}) scale(${c}) translate(-800 -129)`),xt("mat",`translate(0 ${h-652})`);const f=n?96:60,u=n?305:t?173:Math.min(o*.147,287),m=n?1.4:t?.84:.86,y=n?1.42:t?.91:1,L=1600-i-u;xt("score",`translate(${i+176*m+(n?24:34)} ${f-65*m}) scale(${m})`),xt("mark",`translate(${L-98*y} ${f-26*y}) scale(${y*.81})`),xt("tools",`translate(${L} ${f+31*y}) scale(${y*.94}) translate(-1420 -39)`),xt("prompt",`translate(800 ${s-(n?55:t?38:29)}) scale(${n?1.44:t?1.15:1})`);const T=(o-d)/2,A=d/2+Math.min(T/2,174),b=t?n?Math.min(290,s*.14):Math.min(176,(s-h)*.32):0,p=t?h+b/2+4:l+c*248,g=Math.min(1.04,T/225);_e.configure({narrow:t,tall:n,boardWidth:o,baseHeight:s,header:a,headerTop:n?190:0,strip:b,trayTop:h+b,left:{x:t?310:800-A,y:p,angle:0,scale:t?1:g},right:{x:t?1143:800+A,y:p,angle:0,scale:t?n?1.23:.92:Math.min(1.09,T/205)}}),N("prevName").textContent&&$i(),(w=K==null?void 0:K.resize)==null||w.call(K),Mt.resize(),se!=null&&se.render&&se.render(Math.min(1,se.elapsed/se.ms))}function lc(e){const t=document.createElementNS(ht.namespaceURI,"g");t.dataset.id=e,t.setAttribute("role","button"),t.classList.add("handCard","button"),t.innerHTML=`<rect x="-180" y="-257" width="360" height="514" fill="transparent"/>
    <g class="lift"><g transform="translate(-180 -257)">
      <rect class="edge" x="-5" y="-5" width="370" height="527" rx="22"/>
      <use href="#face-${e}"/>
      <rect class="shade" width="360" height="514" rx="20"/>
      <rect class="glint" width="360" height="514" rx="20" fill="url(#varnish)"/>
    </g></g>`;let n;const o=()=>{Ve()&&!W.open&&!je.active()&&Me!==e&&(Me=e,Lt())},s=()=>{n=null,Me===e&&!je.active()&&(Me=null,Lt())};return t.addEventListener("mouseenter",o),t.addEventListener("mouseleave",s),t.addEventListener("focus",o),t.addEventListener("blur",s),t.onpointermove=i=>{if(Z||je.active()||i.pointerType!=="mouse")return;n??(n=t.getBoundingClientRect());const r=4*((i.clientX-n.x)/n.width-.5);t.style.setProperty("--tip",Math.max(-2,Math.min(2,r))+"deg")},t.onclick=()=>vo(e),t}function cc(e,t){const n=Ve();for(const o of Array.from(ht.children))e.includes(Number(o.dataset.id))||o.remove();e.forEach((o,s)=>{let i=ht.children[s];Number(i==null?void 0:i.dataset.id)!==o&&(i=ht.querySelector(`[data-id="${o}"]`)??lc(o),ht.insertBefore(i,ht.children[s]??null));const r=ie[o][0].move==="winPoint",a=n&&(r?ss(M):Rn(M,o)).length>0;i.classList.toggle("playable",a),i.classList.toggle("muted",!a);const l=a?r?"à associer à un coup technique":"jouable":"indisponible";i.setAttribute("aria-label",`${s+1} · ${Ln(o)}, ${l}`),i.setAttribute("tabindex",n?0:-1)}),_e.arrange(t)}function $i(){const e=N("prevName").textContent,t=le.classList.contains("compact");N("prevName").setAttribute("font-size",Math.min(t?43:27,(t?755:258)/e.length))}function dc({top:e=M.top,handIds:t=M.hands[ee],slots:n=t.length,rivalCount:o=M.hands[1-ee].length,stock:s=M.deck.length,scores:i=M.scores}={}){const r=ue()||ye==="point"?"":Li(i,M.goal),a=Kt(M)-1,l=uo(ye==="point"?M.sets:M.sets.slice(0,a));le.dataset.match=r,le.toggleAttribute("data-extra",!ue()&&Math.min(...i)>=M.goal-1),N("score").classList.toggle("practice",ue());const c=ue()?"":"Set "+(a+1)+". Sets gagnés "+l.join(" à ")+".";N("board").setAttribute("aria-label",`${Q[0]} ${i[0]}, ${Q[1]} ${i[1]}. ${mo()}. ${c} ${us(r,Q,l,M.goal)}`.trim()),i.forEach((f,u)=>{const m=N("name"+u);m.textContent=Q[u],m.setAttribute("font-size",Le()&&u===1?Math.min(27,245/Q[u].length):27),N("sets"+u).textContent=l[u],N("score"+u).textContent=f}),N("goal").textContent=ue()?Te+1:M.goal,N("goal").nextElementSibling.textContent=ue()?" / 3":" PTS";const d=nt(e);N("prevName").textContent=d,_e.show(e),_e.showRival(o),N("rivalHand").setAttribute("aria-label",Q[1-ee]+" · "+o+" cartes face cachée"),$i();const h=e.to?$e[e.to]:e.move==="joker"?"Mi-court":"Spéciale";N("arrival").textContent=h,N("arrival").setAttribute("font-size",h.length>13?18:21),N("previous").setAttribute("aria-label","Dernier coup, "+d+", "+h),N("pileCount").textContent=(vt()?"PIOCHER":"PIOCHE")+" · "+s,N("deck").classList.toggle("available",vt()),N("deck").setAttribute("aria-label",vt()?"Piocher":"Voir la pioche"),cc(t,n)}function oe(e,t=!1){const n=N("prompt");if(N("status").textContent=e.toUpperCase(),n.classList.toggle("button",t),t)n.setAttribute("role","button"),n.setAttribute("tabindex","0"),n.setAttribute("aria-label",e);else for(const o of["role","tabindex","aria-label"])n.removeAttribute(o);N("announce").textContent!==e&&(N("announce").textContent=e)}function Lt(){var t;if(!Ve()||W.open)return;const e=Me===null?null:Rn(M,Me)[0];if(Mt.show(M.top,M.turn,1,e),vt()){const n=is(M),o=n+(n===1?" essai restant":" essais restants"),s=(t=M.lets)!=null&&t[ee]?"Dernier essai avant Let":"Dernière chance";oe("Piocher · "+(M.draws===2?s:o),!0)}else xn(M.top)?oe(nt(M.top)+" · Jouez Challenge OUT"):M.top.move==="joker"&&Me===null?oe("Joker · Repartez du mi-court gauche ou droit"):Me!==null&&ie[Me][0].move==="winPoint"?oe(ss(M).length?"Associez Point gagnant à votre coup":"Aucun coup technique à associer"):oe(e?nt(e)+(e.to?" → "+$e[e.to]:""):Me!==null?"Cette carte ne répond pas au coup":ue()?ot[Te].hint:ge()?Q[ee]+" · "+(ee?"Camp droit":"Camp gauche")+" · À vous de jouer":"Jouez une carte dorée par clic ou glisser-déposer")}let so;function Cn(){const e=W.open&&!["card","bonus"].includes(W.dataset.view),t=ye!=="moneytime"&&["calledOut","serveOut"].includes(M.top.move),n=!ve&&!ue()&&!e&&!t&&!["opening","waiting","handoff","challenge"].includes(ye)&&!le.classList.contains("lastDraw"),o=pe&&An&&!document.hidden&&(n||so),s=ye==="point"&&["set","over"].includes(M.phase),i=ye==="moneytime"?"moneytime":s?M.phase:"play";Vl(o?go:0,n?i:"play")}function nn(){clearTimeout(so),so=null}function rn(){nn(),Cn();const e=!ve&&!ue()&&!document.hidden&&!["opening","point","moneytime","handoff","waiting"].includes(ye)&&(!W.open||["card","bonus"].includes(W.dataset.view));yo.run(e),jl(!ve&&!!le.dataset.match)}document.addEventListener("visibilitychange",rn);function ce(e,t){ye=e,le.dataset.phase=e,le.classList.remove("lastDraw"),le.classList.toggle("flight",ye==="flight"),le.classList.toggle("interactive",ye==="ready"),Me=null,dc(t),rn()}function _i(){return se&&!ve&&(!W.open||W.hasAttribute("data-set"))}function ke(e,t,n){cancelAnimationFrame(it),se={ms:e,elapsed:0,done:t,render:n},gs()}function gs(){cancelAnimationFrame(it),_i()&&(Zo=performance.now(),it=requestAnimationFrame(qi))}function qi(e){var n;if(!_i())return;se.elapsed+=Math.max(0,Math.min(100,e-Zo)),Z&&se.render&&(se.elapsed=se.ms),Zo=e;const t=Math.min(1,se.elapsed/se.ms);if((n=se.render)==null||n.call(se,t),t<1)it=requestAnimationFrame(qi);else{const o=se.done;se=null,o()}}function on(e=!1){if(ue()&&M.turn===1){ce("point"),oe("");const t=Ua(Te,M.top);Ae(t?"win":"click"),ke(Z?30:350,()=>bc(t));return}if(M.phase==="let"){ce("point"),oe("Let · On rejoue l’échange"),Ae("click"),ke(Z?50:680,()=>Dt(!0));return}M.phase!=="rally"?(ce("point"),oe(ge()?"Point pour "+Q[M.server]:M.server===0?"Point pour vous":"Point pour "+ps()),e||Ae(ge()||M.server===0?"win":"lose"),ke(Z?50:680,()=>{if(ue()||!Pa(M.scores,M.goal))return Dt(!0);ce("moneytime"),oe(""),K=Kr(le,M.scores,Z,()=>{K=null,ce("point"),Dt(!0)}),ke(K.ms,K.finish,K.render)})):ge()&&M.turn!==ee?Hn():Le()&&M.turn===1?(ce("opponent"),oe(M.draws?Q[1]+" pioche…":"Au tour de "+Q[1])):!ge()&&M.turn===1?(ce("opponent"),oe(M.draws?"L’ordinateur pioche…":"Au tour de l’ordinateur"),ke(M.draws?Qt.draw:Z?Qt.still:Qt.think,()=>rt(Hr(M,Ft()?Ie[bt].level:st)))):(ce("ready"),Lt())}function ys(){if(!Fe)return;const e=Fe.finish();return Fe=null,Ci(!1),e}function Gi(){if(!Fe||W.open)return;cancelAnimationFrame(it);const e=se.done;se=null,e()}function zi(e){const t=1-M.turn,n=e.move==="short_serv"||e.move==="long_serv";return t===ee&&!n?e.winPoint!==void 0?nt(e):"":Q[t]+" · "+nt(e)+(e.to?" → "+$e[e.to]:"")}function bo(e=on,t,n){ce("flight",t);const o=M.top,s=Zt(o,M.turn,n),i=d=>Mt.paint(s,d),r=s.kind==="serveOut",a=r||s.kind==="calledOut";if(a&&!Z){r||i(1),oe("");const d=r?n.move:s.challenged.kind;if(Fe=La(le,nt(n),d,Ae,Gi,s.kind),Fe){Ci(!0),ke(Fe.ms,()=>{const h=ys();r&&i(1),e(h)},Fe.render);return}}const l=()=>{s.start?Ae("racket",s):a||Ae("click")};if(!s.ms||Z){l(),i(1),e();return}oe(zi(o)),i(0);const c=()=>{l(),ke(s.ms,e,i)};o.move==="short_serv"||o.move==="long_serv"?ke(Qt.serve,c):c()}function Yo(e,t,n){t(0),ke(e,()=>{_e.clear(),n()},t)}function Ui(){mn==null||mn(),mn=void 0}function uc(e,t,n){le.classList.add("lastDraw"),Cn(),oe(n?"Dernière pioche de "+ps():"Dernière pioche");const o=_e.deal(e,t,n,(r,a,l)=>ll(r,a,ji,l,!!n)),s=n?.18:.25;let i=!1;Yo(n?980:qo,r=>{o(r),!i&&r>=s&&r<.4&&(i=!0,mn=Ae("heartbeat",0))},()=>{Ui(),on()})}function rt(e){if(Le())return tt.send(e);Wi(e,Vo(M,e))}function Wi(e,t){const n=M;if(t===n)return;const o=je.take(n.turn===ee?e.card:void 0);if(me(!1),M=t,In(!0),n.phase==="set"){Qi();return}const s=n.hands[ee],i=M.hands[ee],r=s.filter(S=>i.includes(S)),a=e.type==="play"?i.length:r.length,l=i.length-r.length,c=e.type==="play"?e.winPoint?2:1:0,d=n.turn!==ee&&e.type!=="next"?Math.max(0,M.hands[1-ee].length-n.hands[1-ee].length+c):0,h=M.hands[1-ee].length-d,f={handIds:r,slots:a,rivalCount:h,stock:e.type==="next"?M.deck.length:n.deck.length,scores:n.scores};function u(S=!1){if(Z||!(l||d)){on(S);return}if(ce("drawing",{handIds:r,slots:a,rivalCount:h,scores:n.scores}),M.top.move!=="serveOut"&&Ae("draw"),al(n,e)){uc(r,i,d);return}oe(d?(Le()?Q[1]:"L’ordinateur")+" pioche…":"");const v=(e.type==="draw"?550:d?310:425)+(l+d-1)*130;Yo(v,_e.deal(r,i,d),()=>on(S))}if(ge()&&e.type==="next"&&M.turn!==ee){Hn(!0,n.scores);return}if(e.type==="draw"){Z&&Ae("click"),u();return}function m(){bo(u,f,n.top)}if(Z||e.type==="next"){m();return}const y=M.top.move==="calledOut"||M.top.move==="serveOut";ce("placing",{...f,top:n.top}),oe(""),Ae("paper"),Mt.show(n.top,n.turn,1);const L=n.turn!==ee,T=L?Qt.place:o!=null&&o.dragged?365:540,A=y?600:T+(M.top.winPoint?110:0),b=_e.place(M.top,s,r,L,o),p=(1-Go)*gn,g=M.top.winPoint?[p,Go+p]:[gn];let w=0;Yo(A,S=>{b(S),w<g.length&&S>=g[w]&&(w++,Ae("place",{rate:w===1&&g.length===2?1.16:1}))},()=>{if(!y&&L){ce("flight",f),oe(zi(M.top)),ke(Qt.read,m);return}if(!y||Z)return m();ce("challenge",f),wi(M.top.move),ke(M.top.move==="serveOut"?770:1050,m)})}function At(e,t=qe,n=0,o=st,s){if(t==="training")return io(za(n),t,n);ui({duo:t==="duo",reduced:Z,cue:Ae},(i,r,a)=>{s==null||s(),t==="career"?bt=n:(st=o,Yt()),io(co(e,!1,i),t,0,void 0,!1,0,a)})}function io(e,t,n,o,s=!1,i=0,r=0){if(ys(),se=null,cancelAnimationFrame(it),_e.clear(),me(!1),qe=t,Te=n,ee=0,Wo=r===1?1:0,document.documentElement.dataset.colors=Wo?"orange":"violet",Q=ge()?["Joueur 1","Joueur 2"]:["Vous","Ordinateur"],o&&(Q[1]=o.seat?o.host:o.guest),M=e,yo=Si(i),tr(),In(),s)return ce("waiting",ge()?{handIds:[]}:void 0),M.top.move!=="calledOut"?Mt.show(M.top,M.turn):Mt.paint({kind:"waiting"},1),o!=null&&o.accepted?sr():ge()&&M.phase==="rally"?Hn():M.phase==="rally"?on():(ce("point",ge()?{handIds:[]}:void 0),Dt());if(ue())return yc();Qi()}function Qi(){const e=()=>{K=null,ge()?Hn(!0):bo()};if(Z)return e();Mt.show(M.top,M.turn,0),ce("opening",ge()?{handIds:[]}:{}),ge()&&(ht.innerHTML="<g></g>".repeat(M.hands[ee].length),_e.arrange()),oe("");const t=M.sets.length?M.sets.length===1?"Deuxième set":"Set décisif":"";K=ea(le,M.top.id,Ae,e,t),ke(K.ms,K.finish,K.render)}function vo(e){if(!Ve()||W.open||!M.hands[ee].includes(e))return;const t=xi(M,e,Sn);t?rt(jt(t)):fc(e)}function Zi(){Ve()&&(vt()?rt({type:"draw"}):Me!==null&&vo(Me))}function fe(e,t,n){var o;cancelAnimationFrame(it),Fe==null||Fe.silence(),e!=="card"&&e!=="bonus"&&je.cancel(),Ui(),(o=N("pointCards"))==null||o.remove(),W.dataset.view=e,W.toggleAttribute("data-set",e==="point"&&M.phase==="set"),W.toggleAttribute("data-final",e==="point"&&M.phase==="over"),N("modalName").textContent=t,N("close").hidden=["point","handoff","brief","result","gift"].includes(e),N("enlarge").hidden=!n,n&&N("largeFace").setAttribute("href","#face-"+n),_t.replaceChildren(),W.open||W.showModal(),W.scrollTop=0,rn()}function me(e=!0){var t,n,o;W.open&&(W.close(),e&&je.restore(),nn(),ve&&Cn(),(t=N("pointCards"))==null||t.remove(),(o=(n=W.querySelector("section")).getAnimations)==null||o.call(n).forEach(s=>s.cancel()),e&&!ve&&(rn(),Me=null,Ve()&&Lt(),gs()))}function k(e,t,n=_t){const o=document.createElement(e);return o.textContent=t,n.appendChild(o),o}function j(e,t,n="confirm",o=_t){const s=k("button",e,o);return s.className=n,s.onclick=t,s}function Yi(e){return $e[e.from]+" → "+$e[e.to]}function Ys(e,t){fe("bonus","Jouer Point gagnant ?",t);const n=k("p","");n.className="selectedShot",k("strong",En[e.move],n),k("span",Yi(e),n),k("p","Seul un Challenge OUT peut contrer un coup gagnant.").className="hint",j("Oui, jouer les deux cartes",()=>rt(jt(e,t))),j("Non, garder Point gagnant",()=>rt(jt(e)),"sub"),W.focus({preventScroll:!0})}function fc(e){var r;const{faces:t,isBonus:n,bonus:o}=rl(M,e);if(t.length===1&&o!==void 0)return Ys(t[0],o);const[s]=ie[e];fe("card",Ln(e),e),s.from&&xn(M.top)?k("p","Seul un Challenge OUT déjà en main peut contrer ce coup."):s.from?k("p","Réception · "+(M.top.to?$e[M.top.to]:"Mi-court au choix")):k("p",ao[s.move]);const i=t.map(a=>{const l=n?e:void 0,d=j("",()=>o!==void 0?Ys(a,o):rt(jt(a,l)),"choice");return k("strong",(o!==void 0?"Choisir":"Jouer")+" · "+Bt(a.move,a.from,l),d),a.from&&(d.dataset.color=a.from.endsWith("Left")?"blue":"red",k("span",Yi(a),d)),d});t.length||(k("p",vt()?"Aucun retour possible dans votre main. Piochez pour continuer.":n?"Vous n’avez aucun coup technique valable à associer.":"Cette carte ne permet pas de répondre à ce coup.").className="hint",vt()?j("Piocher",()=>rt({type:"draw"})):j("Retour à la main",()=>me(),"sub")),(r=i[0])==null||r.focus({preventScroll:!0})}function Dt(e=!1){const t=M.server===0,n=M.phase==="over",o=M.phase==="set",s=M.phase==="let",i=uo(M.sets);let r=t?"Point pour vous !":"Point pour "+ps();n&&!Le()&&!ue()&&(de=null,Pi(hs,null)),n&&(r=t?"Victoire !":"Défaite");const a=n&&t&&Ft()&&bt===Ie.length-1;if(N("modalName").classList.toggle("worldTitle",a),n&&Ft()&&(po.finish(bt,i),a&&(r="Champion du monde !")),ge()){const f=Q[M.server];r=n?f+" gagne !":"Point pour le "+f.toLowerCase()}const l=o&&Yr(M.sets.length,Q[M.server],M.scores,M.server);if(o&&(r=t&&!ge()?"Point gagné !":"Point gagné par "+l.who),s&&(r="Let · On rejoue"),fe("point",r),!n){const f=Li(M.scores,M.goal),u=k("div","");u.className="nextServe",f&&k("strong",us(f,Q,i,M.goal),u);const m=ge()?Q[M.server]+" sert":t?"Vous servez":(Le()?Q[1]:"L’ordinateur")+" sert";u.append(m+(s?" de nouveau.":o?" au début du prochain set.":" au prochain échange."))}const c=()=>{K=null,rt({type:"next"})};let d;const h=()=>{St(!1),Ms()};if(o||(n?Le()?(d=j("Revanche",tt.rematch),d.setAttribute("aria-live","polite"),tt.final(d,Q[1])):Ft()?d=t?j(a?"Voir mon palmarès":"Étape suivante",h):j("Retenter cette étape",()=>nr(bt)):d=j("Revanche",()=>At(M.goal)):d=j(s?"Rejouer l’échange":"Échange suivant",c)),n){const f=k("div","");f.className="finalActions",Le()?j("Voir les matchs",()=>tt.leave(!0),"sub",f):Ft()?t||j("Mon parcours",h,"sub",f):j("Changer de format",()=>Ki(!0),"sub",f),j("Menu principal",()=>Le()?tt.leave():St(!1),"sub",f)}if(Na(W,Ia(M,Q),Q,n?i:M.scores,s?void 0:M.server,e===!0&&!Z,n?{...Ai(M.history),breakdown:Va(M.history),time:yo.display(),mode:mo(),goal:M.goal,sets:M.sets}:null),!o)return d.focus({preventScroll:!0});ke(3200,()=>{me(!1),oe(""),K=Xr(le,l,Ae,c,Z),ke(K.ms,K.finish,K.render)})}function hc(){if(ye==="placing"||ye==="drawing")return;const e=M.top;fe("last",nt(e),e.id),k("p",Q[1-M.turn]+" · "+(e.from?$e[e.from]+" → "+$e[e.to]:En[e.move])),e.winPoint!==void 0?k("p","Carte Point gagnant ajoutée. Seule la carte Challenge OUT peut contrer ce coup."):e.from?k("p","Retours possibles selon la zone · "+ns[e.move].map(t=>Po[t].toLowerCase()).join(", ")+"."):k("p",ao[e.move]),j("Retour au match",()=>me()),j("Historique",Xi,"sub")}function pc(){if(!(ye==="placing"||ye==="drawing")){if(vt()){rt({type:"draw"});return}fe("pile","Pioche"),k("p",M.deck.length+" cartes en réserve. Les quatre services circulent dans un paquet séparé."),k("p","Vous pouvez piocher quand aucune carte de votre main ne permet de répondre. Vous avez alors jusqu’à trois essais."),M.lets&&!ue()&&k("p","Let restant dans ce set · "+Q.map((e,t)=>e+" "+M.lets[t]).join(" · ")),j("Retour au match",()=>me())}}function Xi(){fe("log","Historique");const e=k("ol","");e.className="history";for(const t of M.history.slice().reverse()){const n=t.move==="point"?"Set "+t.set+" · "+t.score:t.move==="draw"?"Pioche":t.move==="let"?"Let · échange rejoué":Bt(t.move,t.from,t.winPoint)+(t.zone?" · "+$e[t.zone]:""),o=k("li","",e);k("b",Q[t.player],o),k("span",n,o)}j("Retour au match",()=>me())}function wt(e=0){ft=(e+kt.length)%kt.length;const t=kt[ft],n=ie[t];fe("gallery",Ln(t),t),k("p","Carte "+(ft+1)+" sur "+kt.length);for(const i of n)if(i.from){const r=k("p",nt(i)+" · "+$e[i.from]+" → "+$e[i.to]);r.className="printRow "+(i.from.endsWith("Left")?"blue":"red")}else k("p",ao[i.move]);const o=k("div","");o.className="pages",j("← Précédente",()=>wt(ft-1),"sub",o),j("Suivante →",()=>wt(ft+1),"sub",o);const s=k("select","");s.setAttribute("aria-label","Aller à la carte"),kt.forEach((i,r)=>{const a=k("option",r+1+" · "+Ln(i),s);a.value=r}),s.value=ft,s.onchange=()=>wt(Number(s.value))}function bs(){fe("help","Comment jouer"),k("p","En solo et en ligne, vous êtes à gauche. En duel local, le joueur 1 est à gauche et le joueur 2 à droite. Sur la carte, suivez les pointillés du pion jusqu’au volant blanc."),k("p","Survolez une carte dorée pour voir la cible. Cliquez dessus ou glissez-la sur le terrain. Un coup simple se joue directement par défaut. Vous confirmez les cartes spéciales, les combinaisons et les coups à plusieurs trajectoires possibles."),k("p","Sans retour possible, piochez jusqu’à trois fois. Si vous restez bloqué, votre Let annule l’échange et on le rejoue sans marquer de point. Vous avez un seul Let par set. Ensuite, votre adversaire marque."),k("p","Gagnez deux sets de 5, 8 ou 15 points. Il faut deux points d’avance. Le score maximum est de 10–9 en 5 points, 15–14 en 8 points et 21–20 en 15 points. Le vainqueur du set sert en premier après une nouvelle distribution."),k("p","Pour jouer un slice gagnant, choisissez Slice puis « Oui, jouer les deux cartes ». Seul un Challenge OUT déjà en main peut le contrer.");const e=k("details","");k("summary","Cartes spéciales",e);for(const[s,i]of Object.entries(ao)){const r=k("p","",e);k("b",En[s]+" · ",r),r.append(i)}const t=k("details","");k("summary","Service et pioche",t),k("p","Avant le match, choisissez la face violette ou orange du jeton. En duel, le joueur 1 choisit. Si la face choisie apparaît, vous servez, sinon votre adversaire sert. Le service est automatique. Ensuite, le gagnant de l’échange sert. Le service part à droite si son score est pair, à gauche s’il est impair. Les quatre cartes de service ont leur propre pioche.",t),k("p","Après un coup, le jeu complète votre main uniquement si elle passe sous sept cartes. Sans retour possible, piochez jusqu’à trois fois, même avec dix cartes ou plus. Arrêtez dès que vous pouvez jouer.",t),k("p","Vous gardez toutes vos cartes en main d’un échange à l’autre. Si vous terminez avec neuf cartes, vous reprenez avec neuf. Seules les cartes jouées retournent sous leurs pioches respectives.",t);const n=k("details","");k("summary","Table des retours",n);for(const[s,i]of Object.entries(ns))k("p",Po[s]+" → "+i.map(r=>Po[r]).join(", "),n);k("p","Touches 1 à 9 puis 0 pour les cartes. Espace pour passer la distribution, piocher ou poursuivre. Échap pour la pause. Pour retrouver le menu, mettez le jeu en pause au moment de choisir une carte.").className="hint";const o=k("details","");k("summary","Licences",o),k("pre",[Xl.split(`
react
`)[0],Jl,Kl,Wa,Yl].join(`
`),o),j(ve?"Retour au menu":"Retour au match",()=>me()),j("Voir les 53 cartes",()=>wt(),"sub")}function Yn(e,t,n,o=_t){const s=k("label",e,o),i=k("input","",s);return i.type="checkbox",i.checked=t,i.onchange=()=>n(i.checked),i}function Ji(e){if(e!=="solo")return n=>At(n,e);const t=Da(_t,st);return n=>At(n,e,0,t())}function Ki(e=!1){fe("formats","Nouvelle partie"),e?N("close").hidden=!0:k("p","Choisissez la durée du match. La partie en cours sera remplacée.");const t=Ji(qe),n=k("div","");n.className="pages";for(const o of Tn)j(o+" points",()=>t(o),"sub",n);j("Annuler",e?Dt:vs,"sub")}function vs(){fe("pause","Temps mort"),k("p",ue()?ot[Te].title:mo()+" · Set "+Kt(M)+" · "+M.goal+" points"),ue()||_t.append(Mi(Q,[...M.sets.slice(0,Kt(M)-1),M.scores])),er(),j("Reprendre",()=>me());const e=k("div","");if(e.className="pages",j("Historique",Xi,"sub",e),j("Collection",()=>wt(),"sub",e),Le()){j("Aide",bs,"sub",e),j("Quitter le match",()=>{fe("quit","Quitter le match ?"),k("p","La partie se terminera aussi pour "+Q[1]+"."),j("Reprendre",()=>me()),j("Confirmer le départ",()=>tt.leave(),"sub")},"sub");return}ue()?j("Recommencer le défi",()=>At(5,qe,Te),"sub"):Ve()&&!Ft()&&j("Nouvelle partie",()=>Ki(),"sub"),Ve()&&j("Menu principal",()=>St(!0),"sub")}function ws(){if(!["point","gift","handoff","brief","result"].includes(W.dataset.view)){if(W.dataset.view==="formats"&&M.phase==="over"){Dt();return}me()}}W.addEventListener("cancel",e=>{e.preventDefault(),ws()});W.addEventListener("click",e=>{e.target===W&&ws()});N("close").onclick=ws;N("info").onclick=bs;N("pause").onclick=vs;N("deck").onclick=pc;N("previous").onclick=hc;N("prompt").onclick=Zi;N("audio").onclick=()=>{Ts()};document.addEventListener("pointerdown",e=>{var t,n;pe&&!((n=(t=e.target).closest)!=null&&n.call(t,"#premiere"))&&ho()});window.addEventListener("keydown",e=>{var t,n,o,s;if(!((n=(t=e.target).closest)!=null&&n.call(t,"#duelChat, #chatSwitch, #tour, #premiere"))&&!(e.altKey||e.metaKey||e.ctrlKey||e.repeat)){if(Le()&&tt.busy()){e.preventDefault();return}if(pe&&ho(),W.open){W.dataset.view==="gallery"&&!e.target.matches("select")&&(e.key==="ArrowRight"&&wt(ft+1),e.key==="ArrowLeft"&&wt(ft-1));return}if(!ve){if(je.active()){e.key==="Escape"&&(e.preventDefault(),je.cancel());return}if(Fe&&e.key===" "){e.preventDefault(),Gi();return}if(K){(e.key==="Escape"||e.key===" ")&&(e.preventDefault(),cancelAnimationFrame(it),se=null,K.finish());return}if(e.key==="Escape"){e.preventDefault(),vs();return}if((e.key===" "||e.key==="Enter")&&e.target.matches("[role=button]")){e.preventDefault(),(s=(o=e.target).onclick)==null||s.call(o);return}if(Ve()&&(e.key===" "&&(e.preventDefault(),Zi()),/^\d$/.test(e.key))){const i=M.hands[ee][(Number(e.key)||10)-1];i&&vo(i)}}}});function Xs(e,t,n,o,s){const i=k("div","");i.className="musicSetting";const r=(h,f)=>{s(h,f),Nn(),Yt()},a=Yn(t,o,h=>r(h),i);a.id=e+"Enabled";const l=k("div","",i);l.className="musicVolume";const c=k("input","",l);c.type="range",c.id=e+"Volume",c.min=0,c.max=100,c.setAttribute("aria-label",n);const d=k("output","",l);d.id=e+"Percent",d.setAttribute("for",c.id),c.oninput=()=>r(c.valueAsNumber>0,c.valueAsNumber)}function er(){_t.append(rc(Qo,e=>{Qo=e,Yt()})),Yn("Son du jeu",pe,Ts),Xs("music","Musique d’ambiance","Volume de la musique",$t,(e,t)=>{$t=e,t&&(oo=t)}),Xs("ambience","Ambiance du gymnase","Volume du gymnase",An,(e,t)=>{An=e,t&&(go=t),nn(),e&&(so=setTimeout(()=>{nn(),Cn()},2800))}),Nn(),Yn("Jouer les coups simples en un clic",Sn,e=>{Sn=e,Yt()}),Yn("Réduire les animations",Z,e=>{Z=e,Yt()})}function Js(e,t,n){const o=N(e+"Enabled");if(!o)return;const s=N(e+"Volume");o.disabled=s.disabled=!pe,o.checked=t,s.value=t?n:0,N(e+"Percent").textContent=s.value+" %"}function Nn(){Ii(pe&&$t?oo:0),pe||nn(),Cn(),Js("music",$t,oo),Js("ambience",An,go);for(const e of["music","audio"])N(e).setAttribute("aria-pressed",String(pe)),N(e).setAttribute("aria-label",pe?"Couper le son":"Activer le son");N("music").firstElementChild.innerHTML=ae(pe?"volume":"mute")}function Ts(){pe=!pe,zl(!pe),Nn(),Yt(),pe&&(ho(),Ae("click"))}function tr(){ve=!1,sn=!1,tn.classList.remove("welcome"),tn.hidden=!0,le.inert=!1,le.removeAttribute("aria-hidden"),ms()}function St(e){e&&In(),cancelAnimationFrame(it),sn=e,ve=!0,rn(),me(!1),Me=null,le.inert=!0,le.setAttribute("aria-hidden","true"),tn.hidden=!1;const t=!!(e||de);if(N("resumeGame").hidden=!t,N("solo").classList.toggle("primary",!t),N("resumeGame").classList.toggle("primary",t),!e&&de){const n=de.mode==="duo"?"Duel local":de.mode==="career"?Ie[de.round].title:"Solo";N("resumeGame").querySelector("small").textContent=n+" · Set "+Kt(de.game)+" · "+de.game.scores.join(" – ")}e?(N("resumeGame").querySelector("small").textContent=ue()?ot[Te].title:mo()+" · Set "+Kt(M)+" · "+M.scores.join(" – "),N("resumeGame").focus({preventScroll:!0})):(se=null,_e.clear())}function mc(){if(!sn&&de)return st=de.difficulty,bt=de.round,io(de.game,de.mode,0,null,!0,de.elapsed,de.color);tr(),ge()&&ye==="ready"?Hn():Ve()?Lt():gs(),rn()}function wo(){fe("solo","Jouer en solo");const{records:e,persistent:t}=po.read(),n=e.length===0?"De Pamiers au Mondial":e.length===Ie.length?"Champion du monde":e.length+" / "+Ie.length+" titres remportés";function o(a,l,c){const d=j("",c,"soloChoice");d.setAttribute("aria-label",a);const h=k("span","",d);h.className="soloArt",h.setAttribute("aria-hidden","true");const f=k("span","",d);return k("strong",a,f),k("small",l,f),k("i","",d).innerHTML=ae("next"),h}const s=o("Mode carrière",n,()=>Ms()),i=k("img","",s);i.src=Ti,i.alt="";const r=o("Jouer contre l’ordinateur","Niveau et format au choix",()=>or("solo"));r.innerHTML=`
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
    </svg>`,t||(k("p","Progression conservée dans cet onglet uniquement.").className="hint")}function Ms(e=-1){me(!1),ic({records:po.read().records,back:wo,play:nr,reduced:Z,city:e,hasSave:!!(sn||de)})}function nr(e,t){e>po.read().records.length||!Ie[e]||At(Ie[e].goal,"career",e,st,t)}function or(e){fe("start",e==="solo"?"Match libre":"Duel local"),e==="duo"&&k("p","Joueur 1 à gauche, joueur 2 à droite. Passez-vous l’écran entre les tours, les mains seront masquées.");const t=Ji(e);k("strong","Deux sets gagnants").className="modeNote";for(const[n,o]of Tn.entries()){const s=["Match express","Match club","Match classique"][n],i=j("",()=>t(o),n===0?"pickSize confirm":"pickSize sub");k("b",s,i),k("span",o+" points",i)}e==="solo"&&(k("p","Premier service au tirage au sort. Deux points d’écart pour gagner. Score maximum 10–9, 15–14 ou 21–20 selon le format.").className="hint"),(sn||de)&&(k("p","Un nouveau match remplacera la partie en pause.").className="hint"),e==="solo"&&j("Retour",wo,"sub soloBack")}function Hn(e=!1,t=M.scores){ee=M.turn,ce("handoff",{handIds:[],rivalCount:0,scores:t}),oe(""),fe("handoff",Q[ee]),le.dataset.match&&(k("strong",us(le.dataset.match,Q,uo(M.sets),M.goal)).className="modeNote"),k("p","Passez l’écran au joueur "+(ee+1)+". Votre camp est à "+(ee?"droite.":"gauche.")),j("Voir ma main",()=>{me(!1),e?bo(on,{scores:t}):(ce("ready"),Lt())}).focus({preventScroll:!0})}function gc(){fe("training","Entraînement"),k("p","Trois situations du jeu papier. Trouvez le bon coup pour réussir chaque défi."),ot.forEach(({title:e},t)=>{const n=j("",()=>At(5,"training",t),t?"pickSize sub":"pickSize confirm");k("b",e,n),k("span","Défi "+(t+1),n)}),sn&&(k("p","Un défi remplacera la partie en pause.").className="hint")}function yc(){ce("brief"),oe(""),Mt.show(M.top,M.turn,0),fe("brief",ot[Te].title),k("div","Défi "+(Te+1)+" sur 3").className="modeNote",k("p",ot[Te].task),j("À moi de jouer",()=>{me(!1),bo()}).focus({preventScroll:!0}),j("Menu principal",()=>St(!1),"sub")}function bc(e){fe("result",e?"Bien joué !":"Encore un essai ?"),k("div","Défi "+(Te+1)+" sur 3").className="modeNote",k("p",e?ot[Te].answer:ot[Te].task),e?Te<2?j("Défi suivant",()=>At(5,qe,Te+1)):j("Jouer en solo",()=>{St(!1),wo()}):j("Réessayer",()=>At(5,qe,Te)),j("Menu principal",()=>St(!1),"sub")}function sr(){me(!1),ce("between"),oe("En attente de "+Q[1]+"…")}const tt=Ga({toss(e,t,n,o){return ui({online:e,reduced:Z,cue:Ae,choose:t,leave:n},(s,i)=>o(i))},begin(e,t){io(e.game,"online",0,e,t,0,jo(e))},canSync:()=>!ve&&Le()&&!W.open&&!K&&["ready","opponent","between"].includes(ye),apply:Wi,wait:sr,retry(){ye==="point"&&!W.open?Dt():W.open||(je.cancel(),Lt())},exit(){ve||(K==null||K.finish(!0),K=null,ys(),je.cancel(),St(!1))}});N("solo").onclick=wo;N("duo").onclick=()=>or("duo");N("training").onclick=gc;N("collection").onclick=()=>wt(13);N("help").onclick=bs;N("openWorkshop").onclick=()=>{fe("workshop","Modifier ma copie"),k("p","1. Télécharge le projet et décompresse le fichier ZIP sur ton ordinateur.");const e=k("a","Télécharger le projet");e.className="download",e.href="https://github.com/fliiwyk/badminton-card-game/archive/refs/heads/atelier.zip",e.target="_blank",e.rel="noopener noreferrer",k("p","2. Ouvre le dossier dans ton assistant de programmation. Colle cette consigne, puis explique ton idée.");const t=j("Copier la consigne pour mon IA",async()=>{try{await navigator.clipboard.writeText(Ss.trim()),t.textContent="Consigne copiée"}catch{const n=k("textarea",Ss.trim());n.readOnly=!0,n.setAttribute("aria-label","Consigne à copier"),t.replaceWith(n),n.focus(),n.select()}},"sub");k("p","Tes essais restent sur ton ordinateur. Si tu es collaborateur, un envoi sur la branche atelier publie tes changements ici après les tests. Voir ATELIER.md.").className="hint"};N("music").onclick=Ts;N("resumeGame").onclick=mc;N("prefs").onclick=()=>{fe("settings","Réglages"),er(),j("Revoir la cinématique",()=>{me(),ro(null,!0)},"sub"),j("Terminé",()=>me())};window.addEventListener("resize",ms);ms();St(!1);Nn();tt.init();function ir(){const e=Zn(location.hash);ve&&(location.hash==="#monde"||e>=0)&&!document.querySelector("#tour,#club[open],#toss[open],#modal[data-view=gift][open]")&&Ms(e)}ir();window.addEventListener("hashchange",ir);document.body.classList.toggle("still",Z);function Xo(){Z||tn.classList.add("welcome")}function ro(e,t=!1){tn.classList.remove("welcome"),nn(),Ii(0),$a({gift:e,audible:pe&&$t,manual:t,onGesture:pe?ho:null,onPlaying:pe&&$t?Oi:null,finish(){Nn(),Xo()}})}function vc(){if(!ve||document.querySelector("dialog[open]"))return;const e=N("keepsake");if(e){let o=function(s){if(t.movie&&(!Z||s))return ro(t,s);fe("gift",t.title),k("p",[t.message,t.signoff].filter(Boolean).join(`

`)),j("Découvrir le jeu",()=>{me(),Xo();try{sessionStorage.setItem("bc-unwrapped","1")}catch{}}).focus({preventScroll:!0})};const t=JSON.parse(e.textContent),n=N("letter");if(n.hidden=!1,n.querySelector("span").textContent=t.title,n.onclick=()=>o(!!t.movie&&!Z),!js(!0)&&!location.hash)return o(!1)}if(location.hash==="#intro"||!e&&!de&&!location.hash&&!Z&&!js(!1))return ro(null);Xo()}vc();window.addEventListener("hashchange",()=>{location.hash==="#intro"&&ve&&!document.querySelector("dialog[open]")&&ro(null)});export{Mc as c,Tc as d,Bn as r,Rt as s};
