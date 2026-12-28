const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./viewer-Clp725OD.js","./three-BhQXMwNY.js"])))=>i.map(i=>d[i]);
import{S as rs,P as li,G as as,M as Pe,a as ls,V as gt,E as ci,C as Fo,I as kr,O as Or,b as Tt,T as Ir,c as to,L as Cr,d as cs,B as Nr,F as Cs,D as di,e as Hr,R as Pr,f as Fr,g as Vr,h as ui,i as fi,H as hi,j as qn,W as pi,k as Br,m as Dr,l as $r,n as jr}from"./three-BhQXMwNY.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function n(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function o(s){if(s.ep)return;s.ep=!0;const i=n(s);fetch(s.href,i)}})();const Ns=`Je souhaite essayer une modification dans ma copie de BadmintonCard. Lis ATELIER.md et AGENTS.md. Travaille uniquement dans ce dossier. Conserve une copie de départ et mes changements précédents. Vérifie que le jeu démarre, puis demande-moi quelle idée je veux essayer. Après mes indications, applique seulement la modification demandée. Lance les tests et ouvre l’atelier local pour que je puisse jouer. Explique-moi comment revenir en arrière. Ne publie rien et ne modifie aucun dépôt distant.
`,_r=`<main id="stage">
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
</dialog>`,Gr=`<!-- Orthographic court and gym floor. Bounds are shared with the animation. -->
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
`,qr=`<defs>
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
`,zr=`<g id="headerBand"><path fill="#142f3a" d="M-750 -450H2350V77H-750Z"/>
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
`,Ur=""+new URL("grain-DU9pqaDB.png",import.meta.url).href,Wr=""+new URL("bird-5P7l3XEl.webp",import.meta.url).href;class mi{constructor(t,n,o=!1){this.isPlayable=!1,this.id=t,this.type=n,this.isPlayable=o}getId(){return this.id}getType(){return this.type}setId(t){this.id=t}setType(t){this.type=t}toJSON(){return{id:this.id,type:this.type,isPlayable:this.isPlayable,class:"Card"}}}const ds={short_serv:["drive","block","lob","attack"],long_serv:["clear","drop","slice","smash"],drop:["netDrop","spin","lift","rush","drive"],netDrop:["netDrop","spin","lift","rush","drive"],spin:["netDrop","spin","lift","rush"],lift:["clear","drop","slice","smash"],lob:["clear","drop","slice","smash"],drive:["drive","block","lob","attack","defense","drop"],block:["netDrop","spin","lift","rush"],clear:["clear","slice","smash","drop"],slice:["netDrop","spin","lift","drive"],smash:["defense","block","lob","lift"],rush:["block","lob","lift","defense","drive"],attack:["block","lob","lift","defense","drive"],defense:["clear","drop","slice","smash"]};function Vo(e,t){const n=ds[e];return(n==null?void 0:n.includes(t))??!1}class _ extends mi{constructor(t,n,o,s,i,r,a,c,l){super(t,n,o),this.first_position=s,this.second_position=i,this.first_target=r,this.second_target=a,this.first_shot=c,this.second_shot=l}canPlayOnTechnical(t){const n=t.current_shot??"";return this.first_position===t.target&&Vo(n,this.first_shot)||this.second_position===t.target&&Vo(n,this.second_shot)}getfirstPosition(){return this.first_position}getsecondPosition(){return this.second_position}getfirstTarget(){return this.first_target}getsecondTarget(){return this.second_target}getfirstShot(){return this.first_shot}getsecondShot(){return this.second_shot}getCurrentShot(){return this.current_shot??""}setCurrentShot(t){this.current_shot=t}setfirstPosition(t){this.first_position=t}setsecondPosition(t){this.second_position=t}setfirstTarget(t){this.first_target=t}setsecondTarget(t){this.second_target=t}setfirstShot(t){this.first_shot=t}setsecondShot(t){this.second_shot=t}setWinningShot(t){this.current_shot=t}toJSON(){return{id:this.id,type:this.type,isPlayable:this.isPlayable,class:"TechnicalShot",first_position:this.first_position,second_position:this.second_position,first_target:this.first_target,second_target:this.second_target,first_shot:this.first_shot,second_shot:this.second_shot,current_shot:this.current_shot,target:this.target}}}class We extends mi{constructor(t,n,o,s){super(t,n,o),this.description=s}isCardPlayable(t){if(t instanceof We)return this.description==="calledOut"&&(t.description==="winPoint"||t.description==="winningSmash");if(t instanceof _){if(this.getDescription()==="serveOut")return t.getType()==="serve";if(this.getDescription()==="winningSmash")return t.current_shot==="clear"||t.current_shot==="lob"||t.current_shot==="lift"||t.current_shot==="defense"||t.current_shot==="long_serv";if(this.getDescription()==="joker")return t.getType()==="technical"||t.getType()==="serve";if(this.getDescription()==="winPoint")return!1}return!1}getDescription(){return this.description}setDescription(t){this.description=t}effectActivated(){console.log("Effect activated")}toJSON(){return{id:this.id,type:this.type,isPlayable:this.isPlayable,description:this.description,class:"SpecialCard"}}}const gi=[new _(1,"serve",!1,"midLeft","midRight","midLeft","midRight","short_serv","short_serv"),new _(2,"serve",!1,"midLeft","midRight","longLeft","longRight","long_serv","long_serv"),new _(3,"serve",!1,"midLeft","midRight","midLeft","longRight","short_serv","long_serv"),new _(4,"serve",!1,"midLeft","midRight","longLeft","midRight","long_serv","short_serv"),new _(5,"technical",!1,"longLeft","longRight","shortLeft","shortRight","slice","slice"),new _(6,"technical",!1,"longLeft","longRight","longLeft","shortLeft","clear","drop"),new _(7,"technical",!1,"shortLeft","midRight","shortRight","midLeft","spin","attack"),new _(8,"technical",!1,"shortRight","midRight","shortRight","midLeft","netDrop","drop"),new _(9,"technical",!1,"longLeft","longRight","longLeft","longRight","clear","clear"),new _(10,"technical",!1,"shortLeft","shortRight","longLeft","longRight","lift","lift"),new _(11,"technical",!1,"midLeft","midRight","midRight","longLeft","smash","smash"),new _(12,"technical",!1,"longLeft","midRight","midLeft","longRight","smash","smash"),new _(13,"technical",!1,"shortLeft","longRight","shortLeft","longRight","netDrop","clear"),new _(14,"technical",!1,"midLeft","midRight","shortLeft","midRight","block","drive"),new _(15,"technical",!1,"longLeft","longRight","midLeft","longRight","defense","defense"),new _(16,"technical",!1,"midLeft","longRight","longLeft","shortLeft","lob","drop"),new _(17,"technical",!1,"shortLeft","midRight","midRight","midLeft","rush","attack"),new _(18,"technical",!1,"midLeft","midRight","longRight","longLeft","lob","defense"),new _(19,"technical",!1,"shortLeft","shortRight","shortLeft","midRight","netDrop","drive"),new _(20,"technical",!1,"longLeft","longRight","shortLeft","midRight","drop","drive"),new _(21,"technical",!1,"longLeft","midRight","midLeft","shortRight","slice","block"),new _(22,"technical",!1,"midLeft","shortRight","midRight","shortLeft","attack","netDrop"),new _(23,"technical",!1,"midLeft","shortRight","shortLeft","midLeft","block","drive"),new _(24,"technical",!1,"longLeft","longRight","longRight","shortLeft","clear","drop"),new _(25,"technical",!1,"longLeft","shortRight","midRight","shortRight","drop","spin"),new _(26,"technical",!1,"longLeft","midRight","midLeft","shortRight","slice","block"),new _(27,"technical",!1,"shortLeft","longRight","midRight","midLeft","drive","drop"),new _(28,"technical",!1,"longLeft","longRight","longRight","midLeft","defense","defense"),new _(29,"technical",!1,"longLeft","longRight","shortRight","longLeft","drop","clear"),new _(30,"technical",!1,"midLeft","midRight","shortRight","shortLeft","drop","drop"),new _(31,"technical",!1,"midLeft","shortRight","midLeft","longLeft","drive","lift"),new _(32,"technical",!1,"shortLeft","shortRight","midLeft","shortLeft","rush","spin"),new _(33,"technical",!1,"shortLeft","shortRight","longRight","midLeft","lift","drive"),new _(34,"technical",!1,"midLeft","midRight","longLeft","longRight","lob","lob"),new _(35,"technical",!1,"shortLeft","shortRight","midLeft","longRight","rush","lift"),new _(36,"technical",!1,"midLeft","midRight","midLeft","shortLeft","defense","block"),new _(37,"technical",!1,"longRight","shortRight","midRight","longLeft","slice","rush"),new _(38,"technical",!1,"longLeft","midRight","shortRight","midRight","drop","smash"),new _(39,"technical",!1,"longLeft","shortRight","shortRight","longRight","drop","lift"),new _(40,"technical",!1,"longLeft","shortRight","longRight","midRight","clear","drive"),new _(41,"technical",!1,"shortLeft","shortRight","longRight","longLeft","rush","lift"),new _(42,"technical",!1,"midLeft","midRight","midRight","shortLeft","defense","block"),new _(43,"technical",!1,"shortLeft","longLeft","shortLeft","midLeft","spin","slice"),new _(44,"technical",!1,"longRight","midRight","longRight","midLeft","clear","drive"),new _(45,"technical",!1,"shortLeft","midLeft","shortRight","shortLeft","netDrop","block"),new We(46,"special",!1,"winPoint"),new We(47,"special",!1,"winPoint"),new We(48,"special",!1,"winPoint"),new We(49,"special",!1,"calledOut"),new We(50,"special",!1,"calledOut"),new We(51,"special",!1,"joker"),new We(52,"special",!1,"serveOut"),new We(53,"special",!1,"winningSmash")],kn={short_serv:"Service court",long_serv:"Service long",drop:"Amorti",netDrop:"Contre-amorti",spin:"Spin",clear:"Dégagé",lob:"Lob",lift:"Lift",block:"Bloc",smash:"Smash",defense:"Défense",drive:"Mi-court",rush:"Rush",slice:"Slice",attack:"Attaque",serveOut:"Faute de service",winningSmash:"Smash gagnant",winPoint:"Point gagnant",calledOut:"Challenge OUT",joker:"Joker"},uo={winPoint:"Gardez cette carte pour plus tard ou ajoutez-la à votre coup technique. Vous marquez, sauf si l’adversaire joue Challenge OUT.",calledOut:"Contrez un coup accompagné de Point gagnant ou la carte Smash gagnant. Vous devez déjà avoir OUT en main. Vous marquez et prenez le service.",winningSmash:"Sur un dégagé, un lob, un lift, une défense ou un service long, vous marquez sauf si l’adversaire joue Challenge OUT.",serveOut:"Le service adverse finit dans le filet. Vous marquez le point et prenez le service.",joker:"Sur un service ou un coup technique ordinaire, vous imposez un retour technique depuis le mi-court gauche ou droit."};function $t(e,t,n){const o=kn[e];return n===void 0?o:o+(e==="defense"||e==="attack"?" gagnante":" gagnant")}const Bo=kn,Kt={beginner:{name:"Débutant",detail:"Il renvoie souvent des coups faciles et tente peu de combinaisons."},intermediate:{name:"Intermédiaire",detail:"Il combine ses cartes et garde son Joker en réserve."},expert:{name:"Expert",detail:"Il mémorise les cartes jouées et anticipe vos retours."}};function Qr(e,t){const n=new Set([...e.hand,...e.pile]);let o=e.stock;for(let s=e.history.length-1;s>=0;s--){const i=e.history[s];if(!(i.move!=="point"&&i.move!=="let")){if(i.set!==e.set||!i.played||i.played.length>o)break;for(const r of i.played)n.add(r);o-=i.played.length}}return{unseen:new Set(t.filter(s=>!n.has(s))),unknownStock:o}}function Hs(e,t,n){if(!t)return 1;if(n>e-t)return 0;let o=1;for(let s=0;s<n;s++)o*=1-t/(e-s);return o}function Zr(e,t){const n=Object.values(e).filter(([l])=>l.move!=="short_serv"&&l.move!=="long_serv"),o=n.map(([l])=>l.id),s=n.flat(),i=new Map(s.map(l=>[l,s.filter(d=>t(l,d))])),r=s.filter(l=>l.move==="calledOut");function a(l){const d=l.moves.filter(f=>f.from),h=d.map(f=>new Set(i.get(f).map(m=>m.id).filter(m=>!l.hand.includes(m))).size),u=Math.max(...h);return d.filter((f,m)=>h[m]===u)}function c(l){const{unseen:d,unknownStock:h}=Qr(l,o),u=new Set(l.hand),f=r.filter(g=>d.has(g.id)).length,m=Hs(d.size,f,l.opposingCount),b=l.decisive?0:.1,M=f?m-b:1;let w=-1/0,A={face:l.moves[0]};for(const g of l.moves){if(g.move==="winningSmash"){m>w&&(w=m,A={face:g});continue}const p=i.get(g).filter(O=>d.has(O.id)),y=new Set(p.map(O=>O.id)).size,v=Hs(d.size,y,l.opposingCount+Math.min(3,h)),T=p.filter(O=>i.get(O).some(S=>S.id!==g.id&&u.has(S.id))).length/Math.max(1,p.length),R=v+(1-v)*(.18+.48*T)-(g.move==="joker"?b:0);R>w&&(w=R,A={face:g}),g.from&&l.bonus!==void 0&&M>w&&(w=M,A={face:g,bonus:l.bonus})}return A}return(l,d,h)=>{const u=M=>M[Math.floor(h()*M.length)];if(d==="beginner"){const M=h()<.5?a(l):[],w=u(M.length?M:l.moves);return{face:w,bonus:w.from&&h()<.1?l.bonus:void 0}}const f=l.moves.find(M=>M.move==="calledOut"||M.move==="serveOut");if(f)return{face:f};if(d==="expert")return c(l);const m=l.moves.find(M=>M.move==="winningSmash");if(m)return{face:m};const b=l.moves.filter(M=>M.from);return b.length?{face:u(b),bonus:l.bonus}:{face:l.moves[0]}}}const An=[5,8,15],Yr={5:10,8:15,15:21},Sn=e=>Yr[e]??21,Vt=1,_e={shortLeft:"Filet gauche",shortRight:"Filet droit",midLeft:"Mi-court gauche",midRight:"Mi-court droit",longLeft:"Fond gauche",longRight:"Fond droit"},se={};for(const e of gi){const t=e.id;"first_shot"in e?se[t]=[{id:t,move:e.first_shot,from:e.first_position,to:e.first_target},{id:t,move:e.second_shot,from:e.second_position,to:e.second_target}]:se[t]=[{id:t,move:e.description}]}function zn(e){const t=[...e];for(let n=t.length-1;n>0;n--){const o=Math.floor(Math.random()*(n+1));[t[n],t[o]]=[t[o],t[n]]}return t}const en=e=>e===0?1:0,Ps=e=>e.move==="short_serv"||e.move==="long_serv",an=e=>e.winPoint!==void 0||e.move==="winningSmash";function us(e,t){var n;if(Ps(t)||t.move==="winPoint")return!1;if(an(e))return t.move==="calledOut";if(e.move==="joker")return!!((n=t.from)!=null&&n.startsWith("mid"));if(!e.to)return!1;switch(t.move){case"serveOut":return Ps(e);case"calledOut":return!1;case"joker":return!0;case"winningSmash":return["clear","lob","lift","defense","long_serv"].includes(e.move);default:return t.from===e.to&&Vo(e.move,t.move)}}function On(e,t){return se[t].filter(n=>us(e.top,n))}function In(e){return e.hands[e.turn].flatMap(t=>On(e,t))}function fo(e){return e.hands[e.turn].find(t=>se[t][0].move==="winPoint")}function fs(e){return e.phase!=="rally"||fo(e)===void 0?[]:In(e).filter(t=>t.from!==void 0)}function yi(e){const t=e.services.shift();e.services.push(t),e.top=se[t][e.scores[e.server]%2===0?1:0],e.turn=en(e.server),e.draws=0,e.phase="rally",e.pointReason="",e.history.push({player:e.server,move:e.top.move,from:e.top.from,zone:e.top.to}),Do(e)}function ho(e=15,t=!1,n=1){const o=t?[9,15,12,16,5,46,51]:[],s=gi.filter(c=>c.type!=="serve").map(c=>c.id),i=zn(s.filter(c=>!o.includes(c))),a={hands:[t?o:i.splice(0,7),i.splice(0,7)],deck:i,services:t?[2,...zn([1,3,4])]:zn([1,2,3,4]),pile:[],scores:[0,0],sets:[],goal:e,turn:0,top:se[2][1],draws:0,lets:[Vt,Vt],server:n,phase:"rally",pointReason:"",history:[]};return yi(a),a}function hs(e){return Math.max(0,Math.min(3-e.draws,e.deck.length))}function po(e){const t=[0,0];for(const[n,o]of e)t[n>o?0:1]++;return t}function tn(e){return e.sets.length+(e.phase==="over"||e.phase==="set"?0:1)}function Ct(e,t,n){return e>=n&&(e-t>=2||e>=Sn(n))}function no(e,t,n){e.scores[t]++,e.server=t,e.pointReason=n,e.history.push({player:t,move:"point",score:e.scores.join(" – "),set:e.sets.length+1,played:e.pile}),e.phase="point",Ct(e.scores[t],e.scores[en(t)],e.goal)&&(e.sets=[...e.sets,e.scores],e.phase=po(e.sets)[t]===2?"over":"set")}function Xr(e,t){e.lets[e.turn]--,e.pointReason=t+" · Let",e.history.push({player:e.turn,move:"let",score:e.scores.join(" – "),set:e.sets.length+1,played:e.pile}),e.phase="let"}function Do(e){if(!In(e).length){if(an(e.top))no(e,en(e.turn),$t(e.top.move,e.top.from,e.top.winPoint)+" · Aucun Challenge OUT");else if(hs(e)===0){const t=e.draws===3?"Trois pioches sans réponse":"Pioche épuisée";e.lets[e.turn]>0?Xr(e,t):no(e,en(e.turn),t)}}}function Fs(e,t){for(;e.length<7&&t.length;)e.push(t.shift())}function $o(e,t){var i,r;if(t.type==="next"&&e.phase==="set"){const a=ho(e.goal,!1,e.server);return{...a,sets:e.sets,history:[...e.history,...a.history]}}const n={...e,scores:[...e.scores],hands:[[...e.hands[0]],[...e.hands[1]]],deck:[...e.deck],services:[...e.services],pile:[...e.pile],history:[...e.history],lets:[...e.lets??[Vt,Vt]]};if(t.type==="next"){if(n.phase!=="point"&&n.phase!=="let")return e;n.deck.push(...zn(n.pile)),n.pile=[];for(const a of n.hands)Fs(a,n.deck);return yi(n),n}if(n.phase!=="rally")return e;const o=n.turn,s=n.hands[o];if(t.type==="draw"){if(In(n).length||!hs(n))return e;s.push(n.deck.shift()),n.draws++,n.history.push({player:o,move:"draw"}),Do(n)}else if(t.type==="play"){const a=s.indexOf(t.card),c=(i=se[t.card])==null?void 0:i[t.face];if(a===-1||!c||!us(n.top,c))return e;const l=t.winPoint;if(l!==void 0&&(!s.includes(l)||((r=se[l])==null?void 0:r[0].move)!=="winPoint"||!c.from))return e;switch(s.splice(a,1),n.pile.push(c.id),l!==void 0&&(s.splice(s.indexOf(l),1),n.pile.push(l)),n.top=c.move==="winningSmash"?{...c,smashFrom:e.top.to}:l===void 0?c:{...c,winPoint:l},n.history.push({player:o,move:c.move,from:c.from,zone:c.to,winPoint:l}),Fs(s,n.deck),n.turn=en(o),n.draws=0,c.move){case"serveOut":no(n,o,"Faute de service");break;case"calledOut":no(n,o,"Challenge OUT sur "+$t(e.top.move,e.top.from,e.top.winPoint).toLowerCase());break;default:Do(n)}}return n}function jt(e,t){return{type:"play",card:e.id,face:se[e.id].indexOf(e),winPoint:t}}const Jr=Zr(se,us);function Kr(e,t="intermediate",n=Math.random){const o=In(e);if(!o.length)return{type:"draw"};const s=e.turn,i=en(s),[r,a]=[e.scores[s],e.scores[i]],{face:c,bonus:l}=Jr({moves:o,hand:e.hands[s],bonus:fo(e),opposingCount:e.hands[i].length,stock:e.deck.length,pile:e.pile,history:e.history,set:tn(e),decisive:Ct(r+1,a,e.goal)||Ct(a+1,r,e.goal)},t,n);return jt(c,l)}function ps(e,t){const n=e.startsWith("short")?.415:e.startsWith("mid")?.254:.093,o=e.endsWith("Left")?.255:.745;return t===0?{x:n,y:o}:{x:1-n,y:1-o}}function ea(e,t){const{x:n,y:o}=ps(e,t);return{x:o*100,y:(1-n)*140}}const kt=[1,2,3,4,5,6,46,7,8,45,9,10,11,12,49,13,14,15,16,47,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,48,50,52,53,39,40,41,42,43,44,51];let Vs=121419;const So=()=>(Vs=Math.imul(Vs,1664525)+1013904223>>>0)/4294967296,jo=(e,t)=>Array.from({length:e},(n,o)=>t(o)).join(""),ta=jo(27,e=>{let t="",n=-892+Math.round(So()*306),o=75+e*22;for(;n<2100;){const s=216+Math.round(So()*163);t+='<rect x="'+n+'" y="'+o+'" width="'+s+'" height="22" fill="'+["#d39e67","#deae73","#dfb277","#d49e67","#d5a26c","#e0ad71"][Math.floor(So()*6)]+'" stroke="#b2855d" stroke-opacity=".62" stroke-width="1"/>',t+='<path d="M'+(n+20)+" "+(o+7)+"q"+s*.2+" -3 "+s*.65+" 1l-"+s*.21+' -.3" fill="none" stroke="#885235" stroke-opacity=".19"/>',n+=s}return t}),na=[0,0].map((e,t)=>'<g transform="translate('+(t?63:-63)+' 67)"><rect x="-37" y="-42" width="74" height="92" rx="8" fill="#10232a"/><rect x="-35" y="-42" width="70" height="87" rx="7" fill="#f3e7c7"/><path d="M-35 2h70v37q0 6 -6 6h-58q-6 0 -6 -6Z" fill="#e1d7bc"/><text id="score'+t+'" y="28" font-size="80" font-weight="800" fill="#142f3a">'+e+'</text><path d="M-35 2H35" stroke="#685f4a" opacity=".6" stroke-width="1.8"/><path d="M-18 -47v12M18 -47v12" stroke="#102231" stroke-width="8" stroke-linecap="round"/><path d="M-19 -47v10M17 -47v10" stroke="#a9b5a7" stroke-width="3" stroke-linecap="round"/></g>').join(""),Bs=(e,t)=>{const n=ea(e,t);return[n.x*2.98,n.y*2.94]};function Ds(e){const t=e.map(({from:n,to:o})=>{const[s,i]=Bs(n,0),[r,a]=Bs(o,1),c=n.endsWith("Left")?"#113faa":"#c73335",l=Math.atan2(r-s,i-a)*180/Math.PI;return{path:'<path d="M'+s+" "+i+"L"+r+" "+a+'" fill="none" stroke="'+c+'" stroke-dasharray="8 12" stroke-linecap="round" stroke-width="7.5"/>',ends:'<g transform="translate('+s+" "+i+") rotate("+l+')"><path d="M-25 -14Q-27 21 0 21Q27 21 25 -14" fill="none" stroke="'+c+'" stroke-width="9" stroke-linecap="round"/><circle r="16" stroke="#f6f1d8" stroke-width="3" fill="'+c+'"/></g><g transform="translate('+r+" "+a+") rotate("+l+')" class="whiteBird"><use href="#birdPrint"/></g>'}});return'<rect width="298" height="412" rx="3" fill="#66b67d"/><path d="M0 0H298V412H0ZM23 0V412M275 0V412M0 24H298M0 388H298M149 0V144M149 268V412M0 144H298M0 268H298" stroke="#fffde8" stroke-width="4" fill="none"/><path d="M0 206H298" stroke="#f8f6dd" stroke-dasharray="9 6" stroke-width="5"/><path d="M-3 197V215M301 197V215" stroke-width="7" stroke="#263641"/>'+t.map(n=>n.path).join("")+t.map(n=>n.ends).join("")}const oa=["shortLeft","midLeft","longLeft","shortRight","midRight","longRight"].map(e=>({from:e,to:e.endsWith("Left")?"midRight":"midLeft"})),nt=e=>$t(e.move,e.from,e.winPoint),xn=e=>[...new Set(se[e].map(nt))].join(" / ");function sa(e){const t={winPoint:"POINT",winningSmash:"SMASH",calledOut:"OUT !",serveOut:"FAUTE"}[e],n={winPoint:"GAGNANT",winningSmash:"GAGNANT",calledOut:"CHALLENGE",serveOut:"DE SERVICE"}[e],o=`<g transform="translate(152 55) skewY(-15)">
    <path d="M0 0H120V158H0Z" fill="#12172c"/>
    <g fill="none" stroke="#9e9bd7" stroke-width="3">
      ${jo(7,i=>`<path d="M${i*19} 0q${(7-i)*5} 65 0 157"/>`)}
      ${jo(8,i=>`<path d="M0 ${i*19}h120"/>`)}
    </g>
    <path d="M-4 0H123" stroke="#f8f6ff" stroke-width="14"/>
  </g><g class="whiteBird" transform="translate(109 114) rotate(77) scale(2.03)"><use href="#birdPrint"/></g>`;return'<rect width="298" height="412" rx="4" fill="#41876f"/>'+(e==="winPoint"?'<path fill="none" stroke="#f8d182" stroke-width="14" d="M92 57H55Q48 134 133 136M206 57H243Q251 134 165 136"/><path fill="#f3bf52" d="M86 34H212Q210 144 160 148V177H191V192H107V177H139V148Q87 142 86 34Z"/><path d="M104 47H117Q116 111 139 133Q106 119 104 47" fill="#fff1be"/>':e==="winningSmash"?'<path d="M18 45L207 119L139 123L177 156Z" fill="#e05236"/><g transform="translate(193 139) rotate(126) scale(2.5)" class="whiteBird"><use href="#birdPrint"/></g>':e==="serveOut"?o:'<path d="M0 184L298 68" stroke="#fff5da" stroke-width="14"/><circle cx="127" cy="93" r="13" fill="#182f39"/><g class="whiteBird" transform="translate(163 79) rotate(-118) scale(1.86)"><use href="#birdPrint"/></g>')+'<g font-family="Barlow" font-weight="900" font-style="italic" text-anchor="middle" transform="rotate(-6 149 274)"><text x="149" y="280" font-size="80" fill="#fff4d8">'+t+'</text><text x="149" y="341" font-size="56" fill="#ffda82">'+n+"</text></g>"}function ia(e){const t=se[e],n=t[0],o=t.every(l=>l.move==="smash"),s=n.from?xn(e).toUpperCase():n.move==="joker"?"JOKER":"SPÉCIALE",i=n.from?Ds(t):n.move==="joker"?Ds(oa):sa(n.move),r=e<=4?"#b5463c":"#795087",a=o?61:Math.min(51,Math.floor(583/s.length));return'<g id="face-'+e+'"><rect y="6" width="360" height="514" rx="15" fill="#a58f73"/><rect width="360" height="514" rx="15" fill="'+r+'"/><rect x="5" y="5" width="350" height="504" rx="11" fill="none" stroke="#f1cbbd" stroke-opacity=".44" stroke-width="2.5"/>'+(o?'<path d="M37 24H70L62 36H79L47 60L52 44H35L44 33H31Z" fill="#ffcc72"/>':"")+'<text x="180" y="'+(39+a*.33)+'" font-family="Barlow" font-size="'+a+'" font-weight="'+(o?900:800)+'" font-style="'+(o?"italic":"normal")+'" text-anchor="middle" fill="'+(n.from?"#fff3d4":"#ffdc8d")+'">'+s+'</text><g transform="translate(31 77)">'+i+'</g><rect width="360" height="514" rx="15" fill="url(#paper)" opacity=".07"/></g>'}function ra(e){const n={paper:'<pattern id="paper" patternUnits="userSpaceOnUse" width="192" height="192"><image href="'+Ur+'" width="192" height="192"/></pattern><image id="birdPrint" x="-35" y="-35" width="70" height="70" href="'+Wr+'"/>',faces:kt.map(ia).join(""),hall:Gr.replace("@@PLANKS@@",ta),desk:qr,head:zr.replace("@@SCORES@@",na)};e.innerHTML=_r.replace(/@@(\w+)@@/g,(o,s)=>n[s])}const Ke=(e,t,n)=>e+(t-e)*n;function ms(e){return e=Math.max(0,Math.min(1,e)),e*e*(3-2*e)}function aa(e,t,n,o,s){const i=ms(Math.hypot(t,n)/(180*e.scale)),r=Math.tanh(t/(500*e.scale)),a=s?0:i;return{pose:{x:e.x+t,y:e.y+n-(o?148*i:14*a)*e.scale,scale:e.scale,angle:Ke(e.angle,-2.5*r,a),pitch:-9*a,yaw:12*r*a},lift:a}}function la(e,t,n,o){const s=ms(o),i=4*s*(1-s)*n,r=Math.tanh((t.x-e.x)/300);return{pose:{x:Ke(e.x,t.x,s),y:Ke(e.y,t.y,s)-36*i,scale:Ke(e.scale,t.scale,s),angle:Ke(e.angle,t.angle,s)+4*i*r,pitch:e.pitch*(1-s)+6*i,yaw:e.yaw*(1-s)-14*i*r},lift:n*(1-s)}}function ca(e,t,n,o,s){const r=Math.abs(t.y-e.y)>160*e.scale?0:.16*o/Math.max(1,s-1),a=ms((n-r)/(1-r)),c=4*a*(1-a)*Math.tanh((t.x-e.x)/160);return{x:Ke(e.x,t.x,a),y:Ke(e.y,t.y,a)-9*Math.abs(c),scale:Ke(e.scale,t.scale,a),angle:Ke(e.angle,t.angle,a)+1.65*c}}const{lerp:Ee,smoothstep:Re}=Pe,xt=Math.PI/180,ut=.063,da=360;function ua(e,t,n,o){const{x:s,y:i,z:r}=t.position,a=o/(n.position.z-r),c=a*ut*t.scale.x/da;e.makeRotationFromQuaternion(t.quaternion);const l=e.elements;for(const d of[0,4,8]){const h=d===4?-c:c;l[d]*=h,l[d+1]*=-h,l[d+2]*=h,l[d+3]=-l[d+2]/o}return e.setPosition(s*a,-i*a,0),e}const fa=1.96,_o=.4,$s=1.52+_o;function ha(){const e=t=>Array.from({length:7},(n,o)=>({x:800+(o-3)*(t?77:160),y:t?60:825,width:t?68:144,angle:(o-3)*(t?-1.35:1.04),kind:t?"rival":"hand",index:o}));return[...e(!0),...e(!1),{kind:"deck",x:1500,y:380,width:137,angle:6},{kind:"serve",x:100,y:380,width:151,angle:-3.5}]}function pa(e=ha(),t=1600,n=1e3,o=!1){const s=new rs,i=new li(43,t/n,.005,5),r=e.map(h=>{const u=new as;return u.name=h.kind+(h.index??""),s.add(u),u});let a;function c(h,u,f,m=u/2){i.aspect=h/u,i.updateProjectionMatrix();const b=u/(2*Math.tan(i.fov*xt/2)),M=f.find(w=>w.kind==="hand").width/ut;a={w:h,h:u,slots:f,netY:m,focal:b,unit:M,distance:b/M}}c(t,n,e);function l(h){const{w:u,h:f,slots:m,netY:b,unit:M,distance:w}=a,A=Pe.clamp((h-.46)/_o,0,1),g=h-A*_o;i.position.z=i.focus=w,r.forEach((p,y)=>{const{kind:v,index:x,angle:T,x:R,y:O,width:S,hidden:C}=m[y],k=x!==void 0,P=v==="serve",H=v==="rival"?-1:1,V=k?(x-3)/3:P?-1:1,B=y/r.length,D=y%2?1:-1,G=Re(A,0,.4)-Re(A,.4+B*.27,.71+B*.29),U=k?(H>0?x:6-x)*.024:0,J=Re(g,U*.55,.38+U*.52),W=k?.46+U:P?.79:.54,K=k?(H>0?1.29:1.16)+U:P?1.5:1.18,X=Re(g,W,K),ne=J-X,pe=Math.sin(Math.PI*X),ze=Math.sin(Math.PI*J),Ye=P||v==="hand"&&!C?Re(g,W+.12,K-.1):0,dn=k?Math.min(u*(u<f?.1:.19),f*.34)*V:0,E=ne*(.025+B*.012)+ze*.033+pe*(.035+.016*B)+G*.012,F=Math.min(u,f)*(k?-H*(.07-V**2*.08):-.08),$=(1-E/w)/M;p.position.set(((R-u/2)*(1-ne)+dn*pe)*$+ne*(B-.5)*.006+D*G*ut*.77,(f/2-Ee(O,b,ne)+F*pe)*$,E),p.scale.setScalar(Ee(S/(ut*M),1.13,ne)),p.rotation.set(H*(ze*24-pe*20)*xt,Math.PI*Ye+(V*(pe*24-ze*14)+D*G*15)*xt,(Ee(-T,-9+12*B,ne)+V*(ze*18-pe*23)-D*G*10)*xt,"ZXY"),p.userData.lift=ne+pe*.3})}function d(h){const{w:u,h:f,slots:m,focal:b,unit:M,distance:w}=a,A=Math.min(u,f),g=Math.min(u*.55,f*.414),p=Re(h,.12,1.5),y=Re(h,0,.32),v=b*ut/g+.035;i.position.z=Ee(v,w,p),i.focus=Ee(b*ut/g,w,Re(h,.45,1.78)),r.forEach((x,T)=>{const R=m[T],{kind:O,index:S}=R,C=O==="rival",k=O==="serve",P=C||O==="hand",H=P?(S-3)/3:k?-1:1,V=C?-1:1,B=r.length-1-T,D=P?(C?6-S:S)*.041:0,G=P?(C?1.245:1.472)+D:k?1.905:1.41,U=P?.13+D*.56:k?.33:.31,J=P?.735+D*.44:k?.99:.78,W=Re(h,U,J),K=Re(h,J-.092,G),X=Math.sin(Math.PI*Re(h,U,G)),ne=Math.sin(Math.PI*2*(h-U)/(G-U))*X,pe=Math.sin(Math.PI*Re(h,G-.078,G+.048)),ze=k?Re(h,1.015,1.443):O==="hand"&&!R.hidden?Re(h,.747+D,1.199+D):0,Ye=P?.5+H*.329+V*(.029+.011*Math.cos(S*3)):k?.45:.855,dn=P?.47+V*(.251-.077*H**2+.029*Math.cos(S*2.45)):k?.458:.457,E=P?Math.sin(2.4*S+V):0,F=A*ne,$=Ee(Ee(u*.5+A*(.037*(1-y)-.0016*B),u*Ye,W),R.x,K)+F*(P?.061*V:-.048)+A*(k?-.092:.018*E)*Math.sin(K*Math.PI),ae=Ee(Ee(f*.5+A*(.074*(1-y)+.0021*B),f*dn,W),R.y,K)+F*(P?.036*E:.029)-A*(k?.104:.013)*Math.sin(K*Math.PI)-pe*R.width*.017,xe=P?Math.min(u*.139,f*.189)*(1+.17*E):A*(k?.234:.157),we=g*(.84+.16*y)/(1+B*.008),Xe=Ee(Ee(we,xe,W),R.width,K)*(1+.022*pe),Is=Ee(1,R.width/(M*ut),K),Ao=b*ut*Is/Xe;x.position.set(($-u/2)*Ao/b,(f/2-ae)*Ao/b,i.position.z-Ao),x.scale.setScalar(Is);const Sr=P?-H*32-V*16+9*E:k?9:-21,xr=Ee(Ee(-13+19*y+B*.55,Sr,W),-R.angle,K),Er=(-18+24*y)*(1-W)+X*(P?20*V+12*E:-8),Rr=(24-33*y)*(1-W)+X*(P?-H*37+19*E:k?-9:32);x.rotation.set(Er*xt,Rr*xt+ze*Math.PI,(xr+ne*(P?34:-13))*xt,"ZXY"),x.userData.lift=1-K})}return{scene:s,camera:i,items:r,at:o?l:d,resize:c,duration:o?$s:fa,fps:60,keys:o?[0,.21,.45,.62,.74,.86,1.18,1.48,1.75,$s]:[0,.24,.46,.74,.98,1.22,1.52,1.78,1.96]}}function bi(e){return e==="Vous"?"vous":e==="Ordinateur"?"l’ordinateur":/^Joueur [12]$/.test(e)?"le "+e.toLowerCase():e}function ma(e,t,n,o){const s=e===1?"Premier set":"Deuxième set",i=bi(t);return{set:s,who:i,title:s+" remporté par "+i,points:[n[o],n[1-o]]}}const be=(e,t,n)=>{const o=Math.min(1,Math.max(0,(e-t)/(n-t)));return o*o*(3-2*o)};function ga(e,t,n,o,s=!1){const i=document.createElement("div");i.id="setBanner",i.setAttribute("role","status"),i.innerHTML=`<div class="setRibbon">
    <div class="setHeading"><strong></strong> <span>remporté par</span></div>
    <div class="setLine"><strong></strong><b></b><b></b></div>
  </div>`;const r=i.firstElementChild,[a,c]=r.children,[l,d,h]=c.children;a.firstElementChild.textContent=t.set,l.textContent=t.who,d.textContent=t.points[0],h.textContent=t.points[1],i.setAttribute("aria-label",t.title+", "+t.points.join(" à ")),e.inert=!0,e.after(i);let u=!1;function f(b){const M=be(b,.865,1),w=be(b,0,.155),A=be(b,.075,.26),g=be(b,.19,.32);i.style.opacity=1-M,a.style.opacity=w,a.style.transform=`translateX(${-12*(1-w)+8*M}%)`,c.style.clipPath=`inset(0 ${100*(1-A)}% 0 ${100*M}%)`,c.style.transform=`translateX(${6*(1-A)}%) skewX(-9deg)`;for(const p of[d,h])p.style.transform=`translateY(${100*(1-g)}%)`;!s&&!u&&b>=.08&&(u=!0,n("paper",{rate:.76,pan:-.15}))}function m(b=!1){i.remove(),e.inert=!1,b||o()}return s?(f(.5),{ms:2e3,finish:m}):(f(0),{ms:2460,render:f,finish:m})}function ya(e){return be(e,-.27,.01)*(1-be(e,.66,.93))}function ba(e,t,n,o){const s=document.createElement("div");s.id="moneytime",s.setAttribute("role","status"),s.innerHTML=`<div class="moneyBoard">
    <div class="tieScore"><b>${t[0]}</b><span>Égalité</span><b>${t[1]}</b></div>
    <strong>Money<em>time</em></strong>
    <div class="tieRule">Deux points d’écart pour gagner</div>
  </div>`,s.setAttribute("aria-label","Égalité "+t.join(" à ")+". Moneytime. Deux points d’écart pour gagner.");const[i,r,a]=s.firstElementChild.children;e.inert=!0,e.after(s);function c(d){const h=be(d,0,.13),u=be(d,.055,.22),f=be(d,.16,.3),m=be(d,.87,1);s.style.opacity=h*(1-m),i.style.transform=`translateY(${-60*(1-h)}%)`,r.style.transform=`scale(${.77+.23*u+.06*Math.sin(u*Math.PI)})`,r.style.opacity=u,a.style.transform=`translateY(${45*(1-f)}%)`,a.style.opacity=f}function l(d=!1){s.remove(),e.inert=!1,d||o()}return c(n?.5:0),{ms:n?1800:2540,render:n?void 0:c,finish:l}}const Nt=e=>document.getElementById(e);function js(e){function t(n,o,s,i,r){const{a,b:c,e:l,f:d}=n.getScreenCTM();return{kind:o,index:r,face:i,hidden:!i,x:l,y:d,width:s*Math.hypot(a,c),angle:Math.atan2(c,a)*180/Math.PI}}return[...Array.from(Nt("rivalHand").children,(n,o)=>t(n,"rival",208*1.73,null,o)),...Array.from(Nt("hand").children,(n,o)=>t(n,"hand",360,n.dataset.id,o)),t(Nt("stackTop"),"deck",208),t(Nt("playedCard"),"serve",360,e)]}function vi(e){const t=document.createElement("div");t.className="dealPaper",t.dataset.slot=e.kind;const n='<svg viewBox="-104 -150 208 300"><use href="#newBack"/></svg>',o=e.face?'<svg viewBox="0 0 360 520"><use href="#face-'+e.face+'"/></svg>':n,s=r=>"<div>"+r+'<span class="foil"></span><span class="tint"></span></div>',i=e.kind==="moving"?2:4;return t.innerHTML=s(n)+s(o)+"<i></i>".repeat(i),{paper:t,foil:t.querySelectorAll(".foil"),tint:t.querySelectorAll(".tint")}}function va(e,t,n,o,s=""){const i=!!s,r=js(t),a=Nt("deck"),c=Nt("previous"),l=pa(r,innerWidth,innerHeight,i),d=document.createElement("div");d.id="deal",d.setAttribute("aria-hidden","true");const h=document.createElement("div");h.className=i?"dealCourt":"dealGym",d.prepend(h);const u=r.map(vi);for(const{paper:S}of u)d.append(S);e.append(d);const f=new ls;let m;const b=new gt,M=new gt,w=new gt(-.44,.6,.9).normalize(),A=i?[[.05,"hand0",.86],[.18,"rival1",.96],[.42,"deck",.75],[.57,"rival6",1.11],[.67,"rival5",1.38],[.75,"hand3",1.24],[.84,"serve",.92],[1.01,"rival6",1.11],[1.18,"hand2",1.02],[1.41,"hand5",1.16],[1.65,"hand6",1.24],[1.82,"serve",.94]]:[[.035,"serve",.73],[.185,"deck",.86],[.36,"hand0",.95],[.51,"rival6",1.09],[.765,"rival1",.84],[.924,"hand0",1.07],[1.104,"hand4",1.19],[1.274,"rival2",.96],[1.415,"deck",1.14],[1.535,"hand3",1.27],[1.665,"hand6",1.17],[1.825,"serve",.91]],g=new gt;let p=0;const y=l.duration+(i?.93:0);let v,x=!1;i&&(v=document.createElement("strong"),v.id="newSet",v.textContent=s,v.setAttribute("role","status"),e.after(v));function T(S=js(t)){x=!1;const C=Nt("courtBounds").getBoundingClientRect();v&&(v.style.top=C.top+C.height/2+"px"),l.resize(innerWidth,innerHeight,S,C.top+C.height/2),m=l.camera.projectionMatrix.elements[5]*innerHeight/2}function R(S){const C=S*y,k=Math.min(l.duration,C),P=k/l.duration;if(v){const V=ya(C-l.duration);if(v.style.opacity=V,v.style.transform=`translate(-50%, -50%) skewX(-9deg) scale(${.9+V*.1})`,x)return;x=k===l.duration}l.at(k);const H=Pe.smoothstep(k,.38,1.49);a.style.opacity=i?Pe.smoothstep(k,1.5,1.66):Pe.smoothstep(k,1.31,1.55),c.style.opacity=Pe.smoothstep(k,l.duration-.2,l.duration),h.style.opacity=i?.42*Math.sin(Math.PI*P):1-H,i||(h.style.transform="scale("+(1.04+.14*H)+")");for(const[V,B]of l.items.entries()){const{foil:D,tint:G,paper:U}=u[V];b.set(0,0,1).applyQuaternion(B.quaternion);const J=b.dot(M.subVectors(l.camera.position,B.position))<0;U.classList.toggle("faceUp",J),J&&b.negate();const W=b.dot(w),K=B.userData.lift,X=(Math.max(0,W)**9*.55*K).toFixed(3),ne=r[V],pe=ne.kind==="hand"&&ne.face?.46*Pe.smoothstep(k,l.duration-.38,l.duration):0,ze=(Math.max(0,.66-W)*.44*K+pe).toFixed(3),Ye=J?1:0;D[Ye].style.opacity=X,G[Ye].style.opacity=ze,ua(f,B,l.camera,m),U.style.transform=`matrix3d(${f.elements.join(",")})`}if(p<A.length&&k>=A[p][0]){const[,V,B]=A[p++],D=l.scene.getObjectByName(V);l.camera.updateMatrixWorld();const G=g.copy(D.position).project(l.camera).x*.66;n("paper",{pan:G,rate:B})}}function O(S=!1){v==null||v.remove(),d.remove(),a.style.removeProperty("opacity"),c.style.removeProperty("opacity"),e.inert=!1,S||o()}return e.inert=!0,T(r),R(0),{render:R,resize:T,finish:O,ms:y*1e3}}const{lerp:un,smoothstep:_s,DEG2RAD:xo}=Pe,vn=.79;function wa(e,t,n,o,s,i=1){const r=Math.min(1,n/vn),a=_s(r,0,1),c=4*r*(1-r),l=s?(1-r*r)*un(i,1,a):c,d=(n-vn)/(1-vn),h=d<=0?1:(1-d)**2*Math.cos(5.2*d),u=Math.sin(Math.PI*r)*(s?.55:1);return{pose:{x:un(e.x,t.x,a)-(o?74:32)*c+5*a*h,y:un(e.y,t.y,a)-(o?8:54)*c-4*a*h,angle:un(e.angle,t.angle,a)-u*(o?7:12)+2.4*a*h,scale:un(e.scale,t.scale,a),pitch:(e.pitch||0)*(1-a)+u*(o?-18:19)+7*a*h,yaw:(e.yaw||0)*(1-a)+29*Math.sin(2*Math.PI*r)*u-5*a*h},lift:l,flip:o?_s(n,.05,.55):1}}function Ma(){const e=new ci,t=new ls,n=1540;return(o,s,i,r,a)=>{const{x:c,y:l,angle:d,scale:h,pitch:u=-10*s,yaw:f=0}=o;e.set(u*xo,f*xo-i*Math.PI,d*xo,"ZXY"),t.makeRotationFromEuler(e);const m=t.elements,b=c-800,M=l-a+3*h,A=h*(Math.abs(m[2])*180+Math.abs(m[6])*260)+s*184,g=1-A/n,p=h*r,y=D=>m[D+2]-(m[D]*b+m[D+1]*M)/n,v=y(8)<0,x=v?-1:1,T=y(0)>0?180:-180,R=y(4)>0?260:-260,O=x*m[8],S=x*m[9],C=x*m[10],k=-.37*O-.46*S+.806*C,P=Math.max(0,k),H=(O+b/n*.4)*.82-S*.46,V=[p*(m[0]+.24*m[2]),p*(m[1]+.34*m[2]),p*(m[4]+.24*m[6]),p*(m[5]+.34*m[6]),(b+.24*A)*r,(M+.34*A+6)*r];for(const D of[0,4,8])m[D]=(m[D]+b*m[D+2]/n)*p/g,m[D+1]=(m[D+1]+M*m[D+2]/n)*p/g;function B(D,G,U,J,W=1){const K=b*r+J*m[U],X=M*r+J*m[U+1];return`matrix(${W*m[D]},${W*m[D+1]},${m[G]},${m[G+1]},${K},${X})`}return{transform:B(0,4,8,x*3,x),longEdge:B(8,4,0,T),shortEdge:B(0,8,4,R),shadow:`matrix(${V.join(",")})`,faceUp:v,reflection:s*(.22+.59*P**5),sweep:312*H,shade:s*.34*(1-P)}}}function Ta(){const e=document.createElement("div");e.id="cardMotion",e.setAttribute("aria-hidden","true"),document.getElementById("cardMotion").replaceWith(e);const t=new Map;let n,o;function s({boardWidth:c,baseHeight:l}){n=Math.min(innerWidth/c,innerHeight/l),o=l/2}function i(c){const{paper:l,foil:d,tint:h}=vi({kind:"moving",face:c}),u=document.createElement("div");u.className="cardCast",e.append(u,l);const[f,m]=l.querySelectorAll("i"),b=Ma();return(M,w,A=1)=>{const g=b(M,w,A,n,o),p=g.faceUp?1:0;l.classList.toggle("faceUp",g.faceUp),l.children[p].style.transform=g.transform,f.style.transform=g.longEdge,m.style.transform=g.shortEdge,u.style.transform=g.shadow,u.style.opacity=.52-.32*w,d[p].style.transform=`translateX(${g.sweep}px)`,d[p].style.opacity=g.reflection,h[p].style.opacity=g.shade}}function r(c,l){let d=t.get(c);if(!d){d=document.createElement("div"),d.className="slidingCard";const w=c.dataset.id;d.innerHTML=w?`<svg viewBox="0 0 360 520"><use href="#face-${w}"/><rect width="360" height="514" rx="20" fill="#02142b" opacity=".46"/></svg>`:'<svg viewBox="-104 -150 208 300"><use href="#newBack"/></svg>',e.insertBefore(d,e.querySelector(".cardCast")),t.set(c,d),c.style.visibility="hidden"}const{x:h,y:u,angle:f,scale:m}=l,b=(h-800)*n,M=(u-o+(c.dataset.id?3*m:0))*n;d.style.transform=`translate3d(${b}px,${M}px,0) rotate(${f}deg) scale(${m*n})`}function a(){for(const c of t.keys())c.style.removeProperty("visibility");t.clear()}return{resize:s,slide:r,clear:a,sprite:i,placement:wa,handPose:ca}}const{clamp:Gs,smoothstep:La}=Pe,fn=Math.PI,yt=.042,Aa=.0038,pn=.12,wn=1.64,Un=2.03;function Sa(e,t=crypto.getRandomValues(new Uint8Array(1))[0]){const n=t&1;return{face:n,server:n===e?0:1}}const Go=({picker:e,seat:t,choice:n})=>e===t?n:1-n;function qs(e,t,n){const o=t?1:-1,s=Gs((e-pn)/(wn-pn),0,1),i=Gs((e-wn)/(Un-wn),0,1),r=4*s*(1-s),a=e<pn?Math.sin(fn*Math.max(e/pn,0)):0,c=Math.sin(i*3*fn)*(1-i)**2,l=1+.34*r+.23*La(s,0,1)-.045*a,d=s+.048*Math.sin(2*fn*s),u=fn*(t+(n===t?8:9)*d)-.17+.12*s+.28*c,f=o*(-.33*(1-s)+.38*r*Math.sin(3*fn*s)+.17*c),m=o*(.075*(1-s)-.3*r+.04*c),b=new ls().makeRotationFromEuler(new ci(u,f,m,"ZYX")),M=yt*(.8*r+.09*Math.abs(c)-.04*a);return{rotation:b,zoom:l,lift:M,x:yt*o*.64*(1-s),y:-M+yt*.045*s}}const Wn=Math.PI,Cn=2*Wn,wi=240,xa=[["#cf9bff","#914aec","#5927b6","#351171","#1d0b48"],["#ffd193","#ff912f","#dc500f","#942810","#561508"]];function mn(e,t){return t.forEach((n,o)=>e.addColorStop(o/(t.length-1),n)),e}function lt(e,t,n){e.fillStyle=n,e.beginPath(),e.arc(0,0,t,0,Cn),e.fill()}function Ea(e,t,n){const o=[...document.querySelectorAll("#bc-crest path")].map(s=>new Path2D(s.getAttribute("d")));e.save(),e.rotate(.7),e.translate(0,15),e.scale(1.48,1.48);for(const[s,i]of o.entries())e.fillStyle=s===4?n:t,e.fill(i);e.restore()}function Ra(e,t){e.save(),e.rotate(.67),e.translate(0,-49),e.lineCap="round",e.strokeStyle=e.fillStyle=t,e.lineWidth=10,e.beginPath(),e.moveTo(0,71),e.lineTo(0,177),e.stroke(),e.fill(new Path2D("M-16 70H16L5 92H-5Z M-9 123H9L14 183Q0 189-14 183Z")),e.lineWidth=16,e.beginPath(),e.ellipse(0,0,60,75,0,0,Cn),e.stroke(),e.clip(),e.lineWidth=4,e.beginPath();for(let n=-70;n<=70;n+=14)e.moveTo(n,-80),e.lineTo(n,80),e.moveTo(-65,n),e.lineTo(65,n);e.stroke(),e.restore()}function ka(e,t,n,o){e.fillStyle=n,e.font="850 31px Outfit, sans-serif",e.textAlign="center";const s="BADMINTONCARD",i=[...s].map(a=>e.measureText(a).width+4),r=i.reduce((a,c)=>a+c)/412;e.save(),e.rotate(-r);for(const[a,c]of[...s].entries()){const l=i[a]/412;e.rotate(l),e.fillText(c,0,-195),e.rotate(l)}e.restore(),e.strokeStyle=n,e.lineWidth=4;for(const a of[-1,1])e.save(),e.scale(a,1),e.beginPath(),e.arc(0,0,205,-.57,1.3),e.stroke(),e.restore();e.fill(new Path2D("M0 191L11 205L0 219L-11 205Z M18 195L37 192L24 211H14Z M-18 195L-37 192L-24 211H-14Z")),t?Ra(e,n):Ea(e,n,o)}function Oa(e){const t=document.createElement("canvas");t.width=t.height=768;const n=t.getContext("2d");n.translate(384,384),n.scale(1.6,1.6);const[o,s,i,r,a]=xa[e],c=mn(n.createLinearGradient(-115,-195,91,220),["#ffffff","#b6b5d8","#777690","#efeafc","#9795ac","#ffffff"]),l=mn(n.createLinearGradient(-55,-196,86,220),[s,i,r]);lt(n,240,"#292338"),lt(n,238,c),lt(n,227,a),lt(n,224,l),lt(n,186,a),lt(n,183,c),lt(n,179,r),lt(n,173,mn(n.createRadialGradient(-60,-125,0,12,4,202),[o,s,i,r])),n.save(),n.beginPath(),n.arc(0,0,173,0,Cn),n.clip(),n.rotate(-.49),n.strokeStyle="#ffffff22",n.lineWidth=3,n.stroke(new Path2D("M-140-174V174 M-123-170V174 M123-175V174 M140-174V174 M-180-104H180 M-180 104H180 M0-170V-104 M0 104V175")),n.restore();const d=mn(n.createLinearGradient(-24,-127,43,107),["#fff","#e3e3fa","#fff","#b1b2d8","#faf7ff"]);for(const[h,u]of[[7,a],[4,"#88839f"],[0,d]])n.save(),n.translate(0,h),ka(n,e,u,a),n.restore();return t}function Ia(e,t,n,o,s,i){e.save(),e.rotate(Math.atan2(n,t)-Wn/2);const r=wi,a=r*o;e.beginPath(),e.ellipse(0,s,r,a,0,0,Wn),e.ellipse(0,-s,r,a,0,Wn,0,!0),e.closePath(),e.fillStyle=mn(e.createLinearGradient(-r,0,r,0),["#3b3151","#a8a4c7","#fafbff","#8683a5","#4b4561","#b2acc9","#534868"]),e.fill(),e.clip();for(let c=0;c<104;c++){const l=c/104*Cn+i,d=Math.cos(l);if(d<.05)continue;const h=r*Math.sin(l),u=a*d;e.fillStyle="#17172d8c",e.fillRect(h,u-s*.83,5*d,s*1.66),e.fillStyle="#ffffffaf",e.fillRect(h+5*d,u-s*.83,2*d,s*1.66)}e.restore()}function zs(e,t,n){const o=e.getContext("2d"),s=n.rotation.elements,i=s[10]<0?-1:1,r=s[8]*i,a=s[9]*i,c=Math.abs(s[10]),l=wi*Aa/yt;o.clearRect(0,0,e.width,e.height),o.save(),o.translate(e.width/2,e.height/2),o.scale(e.width/504,e.height/504),c<.999&&Ia(o,-r,-a,c,l*Math.hypot(r,a),Math.atan2(s[2],s[6])),o.transform(s[0],s[1],i*s[4],i*s[5],r*l,a*l),o.drawImage(t[i===1?0:1],-240,-240,480,480),o.beginPath(),o.arc(0,0,238,0,Cn),o.clip();const d=(r+a*.65)*295,h=o.createLinearGradient(-280+d,-143,280+d,143);h.addColorStop(0,"#fff0"),h.addColorStop(.36,"#ffffff08"),h.addColorStop(.49,"#ffffff4a"),h.addColorStop(.5,"#ffffff0d"),h.addColorStop(.73,"#fff0"),h.addColorStop(1,"#1b0c391c"),o.fillStyle=h,o.fillRect(-240,-240,480,480),o.restore()}const zt=["Violet","Orange"];function Mi({duo:e,reduced:t,cue:n,online:o,choose:s,leave:i},r){const a=document.createElement("dialog");a.id="toss",a.setAttribute("aria-labelledby","tossTitle"),a.setAttribute("aria-describedby","tossHint"),a.innerHTML=`
    <button class="leaveToss" aria-label="Retour">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 5L19 19M5 19L19 5"/></svg>
    </button>
    <div class="tossTitle" role="status" aria-atomic="true">
      <div>Tirage au sort</div>
      <h2 id="tossTitle">Qui sert en premier ?</h2>
      <p id="tossHint"></p>
    </div>
    <div class="tokens"></div>
    <div class="tossReadout"></div>`;const c=a.querySelector("h2"),l=a.querySelector("p"),d=a.querySelector(".leaveToss"),h=a.querySelector(".tokens"),u=a.querySelector(".tossReadout");l.textContent=e?"Joueur 1, choisissez une couleur. Si elle sort, vous servez.":"Choisissez une couleur. Si elle sort, vous servez.";const f=zt.map((w,A)=>Oa(A)),m=zt.map((w,A)=>{const g=document.createElement("button");return g.className="tokenPick",g.dataset.side=A,g.innerHTML='<i></i><canvas width="640" height="640" aria-hidden="true"></canvas><span></span>',g.querySelector("span").textContent=w,g.setAttribute("aria-label",w+(A?" · Raquette":" · Volant")),zs(g.querySelector("canvas"),f,qs(0,A,A)),g.onclick=async()=>{if(!o)return M(A);for(const p of m)p.disabled=!0;if(await s(A),!a.dataset.state&&a.open)for(const p of m)p.disabled=!1},h.append(g),g});document.body.append(a),a.showModal(),a.focus({preventScroll:!0});function b(){a.close(),a.remove()}if(d.onclick=b,a.oncancel=w=>{w.preventDefault(),!o&&!a.dataset.state&&b()},o){const w=o.seat?o.host:o.guest,A=o.picker===o.seat;if(c.textContent=A?"Choisissez votre couleur":w+" choisit sa couleur",l.textContent=A?w+" recevra l’autre couleur. La face tirée donne le service.":"Vous recevrez l’autre couleur. La face tirée donne le service.",!A)for(const g of m)g.disabled=!0;return a.classList.toggle("awaitColor",!A),d.setAttribute("aria-label","Quitter le match"),d.onclick=()=>{d.textContent="Confirmer le départ",d.onclick=i},{close:b,reveal(g){o=g,a.classList.remove("awaitColor"),M(g.choice)}}}function M(w){if(a.dataset.state)return;const{face:A,server:g}=o?{face:o.face,server:o.game.server}:Sa(w);a.dataset.state="air",d.hidden=!0;for(const S of m)S.disabled=!0;a.focus({preventScroll:!0});const p=m[w];p.classList.add("picked");const y=p.querySelector("canvas"),v=p.querySelector("i");u.textContent=o?"Vous · "+zt[Go(o)]+"   /   "+(o.seat?o.host:o.guest)+" · "+zt[1-Go(o)]:(e?"Joueur 1":"Votre choix")+" · "+zt[w];let x=t?Un:0,T=performance.now();const R=[[pn,"flip"],[wn,"land"],[wn+.13,"rock"]];function O(S){if(!a.open)return;const C=document.hidden?0:Math.min(.08,(S-T)/1e3);if(T=S,x+=Math.max(C,0),!t&&R.length&&x>=R[0][0]&&n(R.shift()[1]),a.dataset.state==="air"){const k=qs(x,w,A),P=100*(k.x/yt+(w?-.64:.64));if(zs(y,f,k),y.style.transform=`translate3d(${P}%, ${100*k.y/yt}%, 0) scale(${k.zoom})`,v.style.transform=`translateX(${P}%) scale(${k.zoom+k.lift/yt})`,v.style.opacity=Math.max(.14,1-k.lift/yt),x>=Un){const H=e?"Le joueur "+(g+1)+" sert":g?"L’ordinateur sert":"Vous servez !";if(c.textContent=H,l.textContent=e?"Le joueur "+(2-g)+" reçoit le service.":g?"À vous de jouer le retour.":"L’ordinateur joue le retour.",o){const V=o.seat?o.host:o.guest;c.textContent=g?V+" sert":"Vous servez !",l.textContent=g?"À vous de jouer le retour.":V+" joue le retour."}u.textContent=zt[A],u.dataset.side=A,a.dataset.state="result",t&&n("land")}}x<Un+1.8?requestAnimationFrame(O):(b(),r(g,o,w))}O(T)}}const Bt={serve:950,launch:420,think:1250,draw:800,place:620,read:700,still:900},Ca=1.25,gn=Math.PI*2,{sin:Mn,cos:oo}=Math;function Na(){const e=[],t=[],n=[],o=[[16,.3],[18,1.9],[21,3.8],[26,5],[38,6.1],[52,7.15],[62,7.55],[65,7.2],[67.5,6.1],[69.7,4.3],[71.2,2.1],[72,.16]],s=[-1,-.75,-.5,-.25,-.07,0,.07,.25,.5,.75,1];for(let a=0;a<16;a++)for(const[c,[l,d]]of o.entries()){const h=a*gn/16+l*.0016;for(const[u,f]of s.entries()){const m=d*f,b=9.7+(l-7)*.342+m*.215-1.22*f*f+.32*(1-Math.min(1,Math.abs(f)*12)),M=e.length/3,w=M-s.length;e.push(b*Mn(h)+m*oo(h),l+.32*Mn(a*4.85),b*oo(h)-m*Mn(h)),t.push((f+1)*.5,l/72),c&&u&&n.push(w-1,w,M,M,M-1,w-1)}}const i=new Nr;i.setAttribute("position",new Cs(e,3)),i.setAttribute("uv",new Cs(t,2)),i.setIndex(n),i.computeVertexNormals();const r=new to({color:16251903,roughness:.61,side:di});return r.onBeforeCompile=a=>{a.vertexShader=`varying vec2 vane;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vane=uv;`),a.fragmentShader=`varying vec2 vane;
`+a.fragmentShader.replace("#include <color_fragment>",`
      float edge = abs(vane.x*2.0-1.0);
      float barbs = 6.28318 * (vane.y*71.0-edge*5.7-edge*edge);
      float grooves = (0.075*sin(barbs)+0.024*cos(1.97*barbs))*(1.0-smoothstep(0.5,3.8,fwidth(barbs)));
      vec3 shade = mix(vec3(0.44,0.55,0.68), vec3(0.92,0.97,1.0),smoothstep(0.22,0.66,vane.y));
      shade *= 1.0 - 0.22*smoothstep(0.63,1.0,1.0-vane.x) + grooves;
      diffuseColor.rgb *= mix(vec3(1.05),shade,smoothstep(0.02,0.07,edge));
    `)},new Tt(i,r)}function Ha(e){const t=new as;t.name="Volant",t.scale.setScalar(.001);const n=(u,f=.43)=>new to({color:u,roughness:f}),o=n(16775658,.69),s=n(2235451,.32),i=n(10048498,.28),r=n(15002098);o.bumpMap=e,o.bumpScale=13e-5;function a(u,f){t.add(new Tt(new Cr(u.map(m=>new cs(...m)),96),f))}const c=Array.from({length:33},(u,f)=>[13*oo((f-32)*gn/128),13*Mn((f-32)*gn/128)]);a([...c,[13,1.6],[12.95,2],[13,2.3],[13,7.6],[12.7,8],[0,8]],o),a([[12.96,2.5],[13.17,2.7],[13.17,3.8],[13,3.8],[13,6.65],[13.17,6.65],[13.17,7.6],[12.85,8.05],[12.35,8.1],[12.32,7.95]],s),a([[13.18,3.8],[13.19,6.65]],i),a([[13,1.28],[13.05,1.95]],s),t.add(Na());const l=new Fo(.38,.85,41,10),d=new kr(l,r,16),h=new Or;for(let u=0;u<16;u++){const f=u*gn/16+.043;h.position.set(16.45*Mn(f),26.6,16.45*oo(f)),h.rotation.set(0,f,0),h.rotateX(.33),h.updateMatrix(),d.setMatrixAt(u,h.matrix)}t.add(d);for(const u of[14.2,20.2,23.1]){const f=10.4+(u-7)*.342;a([[f-.8,u-.82],[f+.07,u-.72],[f+.51,u+.62],[f+.29,u+.85],[f-.89,u+.85],[f-1.4,u-.82]],r);const m=new Tt(new Ir(f+.39,.23,6,96),r);m.position.y=u,m.rotation.x=gn/4,t.add(m)}return t}function Pa(){let e=4311;const t=new Uint8Array(256*256*4);for(let o=0;o<t.length;o+=4)e=Math.imul(e,1664525)+1013904223>>>0,t[o]=t[o+1]=t[o+2]=e>>>24,t[o+3]=255;const n=new Hr(t,256,256);return n.wrapS=n.wrapT=Pr,n.generateMipmaps=!0,n.magFilter=Fr,n.minFilter=Vr,n.needsUpdate=!0,n}function Fa(e,t,n,o,s,i=!1){const r=new ui({defines:i?{AT_NET:1}:{},uniforms:{stands:{value:s||e},cork:{value:t},skirt:{value:n},grain:{value:e},mark:{value:0},hit:{value:o},focal:{value:1}},depthWrite:!1,depthTest:!1,vertexShader:`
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
    `}),a=new Tt(new fi(2,2),r);return a.name="Tapis",a.renderOrder=-10,a.frustumCulled=!1,a}const{lerp:yn,smoothstep:Wt}=Pe,qo=4.65,$e=3.12,Qn=3.68,Zn=[.12,.84,1.49,2.06,2.56],Ti=.14,so=.013,mo=.017;function Li(e,t){const n=Math.max(0,1-e/$e)*2.32,o=n*(1+.12*n**2),s=Math.max(0,e-$e)/1.24,r=["lift","clear","lob","netDrop","spin","drop","defense"].includes(t)?.051:t==="smash"?.12:.087,a=r*(1+.32*o),c=.157+.029*o,l=Pe.clamp(s/.63,0,1),d=l*(.45+.55*l),h=Wt(s,.63,.95),u=Math.sin(h*Math.PI),f=mo-a*o+.083*(d*(1.16-.16*d))+.023*h,m=so+c*o+.073*d*(1-d)+.0022*u,b=-.024*o-.017*d-.004*h,M=Math.atan2(r*(1+.64*o),.157+.058*o),w=yn(M,-1.295,Wt(s,0,.72))+.064*u,A=(t==="slice"||t==="spin"?8.6:4.7)*(-o+.35*d);return{x:f,y:m,z:b,tilt:w,spin:A,descent:c*o}}function gs(e,t=!1){const n=new rs,o=new li(29,16/9,.025,t?9:3),s=Pa(),i=Ha(s),r=new gt,a=new cs(mo,0),c=Fa(s,i.position,r,a,e,t),l=new hi(15659007,7446957,1.87),d=new qn(16774371,2.45);d.position.set(-.55,1,.48);const h=new qn(13229311,2.6);h.position.set(.66,.34,-.88);const u=new qn(15658495,.82);return u.position.set(.56,.29,1),n.add(c,i,l,d,h,u),{scene:n,camera:o,bird:i,mat:c,skirt:r}}function Va(e){const{scene:t,camera:n,bird:o,mat:s,skirt:i}=gs(e),r=new gt;function a(c,l="lift"){const{x:d,y:h,z:u,tilt:f,spin:m,descent:b}=Li(c,l);o.position.set(d,h,u),o.rotation.set(-.14,0,f,"XZY"),o.rotateY(m),i.set(0,.061,0).applyQuaternion(o.quaternion).add(o.position);const M=Wt(c,0,$e+.13),w=Wt(c,$e+.18,Qn+.58),A=Wt(c,Qn-.22,qo),g=1-Wt(c,$e-.5,$e),p=.945*b+.016*Math.expm1(-b/.018);r.set(yn(.007,.012,w)+(d-mo)*.91*g,yn(.046,.001,w)+p,.003+u*g);const y=yn(-.31,.22,M)+.26*w+.045*A,v=yn(.065,.405,M)+.59*w+.08*A,x=(.296+.55*b-.134*w-.012*A)*Math.max(1,1.09/n.aspect);n.position.setFromSphericalCoords(x,Math.PI/2-v,y).add(r),n.lookAt(r),n.focus=x,s.material.uniforms.focal.value=x,s.material.uniforms.mark.value=c>=$e?1:0}return a(0),{scene:t,camera:n,at:a,duration:qo,fps:60,keys:[0,.2,1,1.8,2.68,$e-.017,$e,$e+.017,3.37,Qn,3.93,4.4]}}const Ai=Object.freeze(Object.defineProperty({__proto__:null,beats:Zn,build:Va,duration:qo,impact:$e,landing:mo,motion:Li,radius:so,replayStage:gs,revealTime:Ti,verdict:Qn},Symbol.toStringTag,{value:"Module"})),{smoothstep:Ht,lerp:Si,clamp:Us}=Pe,Oe=1.06,Ie=Oe+.26,et=Ie+1.32,xi=et+.22,zo=3.78,ys=1.395,Ei=.058,Eo=Math.PI*Ei/(Ie-Oe);function bs(e){if(e<=Oe)return 0;const t=(e-Oe)*Math.PI/(Ie-Oe);return Ei*Math.sin(t)*Math.exp(-7*Math.max(0,e-Ie))}function Ri(e,t="short_serv"){const n=Math.max(0,Oe-e),o=Ht(e,Oe,Ie),s=Math.max(0,e-Ie),i=Us(s/(et-Ie),0,1),r=Math.min(1,i*i*(2.7-1.7*i)),a=Us((e-et)/.34,0,1),c=Ht(e,et+.08,et+.54),l=t==="long_serv"?.18:.08,d=-so+(e<=Ie?bs(e)-Eo*n*(1+.33*n):-.21*(1-Math.exp(-Eo*s/.21))-.046*a),h=Si(ys-.009*o,so,r)-n*(l*Eo+.077*n)+.068*a*(1-a),u=-.074*n+.032*i+.008*a,f=Math.PI/2+l+.19*n-.37*o-(1.32+l)*Ht(s,0,.54)+.22*Math.sin(10*s)*Math.exp(-2.2*s)+1.4*c,m=-5.2*n+.73*o+2.4*i+.6*a;return{x:d,y:h,z:u,tilt:f,spin:m,down:r}}function Ba(){const e=new fi(6.1,.76,340,76);e.rotateY(-Math.PI/2),e.translate(0,1.524-.38,0);const t=new ui({side:di,uniforms:{bend:{value:0},elapsed:{value:0},centre:{value:new cs(ys,0)},cork:{value:new gt}},vertexShader:`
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
      }`,transparent:!0,depthWrite:!1}),n=new Tt(e,t);return n.name="Filet",n}function Da(e){const{scene:t,camera:n,bird:o,skirt:s,mat:i}=gs(e,!0),r=Ba();t.add(r);const a=new Tt(new Fo(.026,.03,1.555,24),new to({color:3416418,roughness:.48}));a.position.set(0,.7775,-3.06);const c=new Tt(new Fo(.027,.027,.018,24),new to({color:12297197}));c.position.y=.775,a.add(c),t.add(a);const l=r.material.uniforms,d=new gt;function h(u,f){const{x:m,y:b,z:M,tilt:w,spin:A,down:g}=Ri(u,f);o.position.set(m,b,M),o.rotation.set(-.09,0,w,"XZY"),o.rotateY(A),s.set(0,.061,0).applyQuaternion(o.quaternion).add(o.position),l.cork.value.copy(o.position),l.bend.value=bs(u),l.elapsed.value=u-Oe,l.centre.value.set(ys-.009*Ht(u,Oe,Ie),0);const p=Ht(u,0,Oe+.14),y=Ht(u,Ie,et),v=Ht(u,et-.05,zo),x=Math.max(1,1.14/n.aspect),T=(Si(.94,.46,p)+.25*Math.sin(y*Math.PI)-.1*v)*x,R=.07+.13*p+.19*y+.23*v,O=-.13-.62*p+.47*y+.24*v;d.set(m+(.183-.209*p)/x,b+.024+.033*g,M),n.position.setFromSphericalCoords(T,Math.PI/2-R,O).add(d),n.lookAt(d),n.focus=T,i.material.uniforms.focal.value=T}return h(0),{scene:t,camera:n,at:h,duration:zo,fps:60,keys:[0,.45,Oe,Oe+.13,Ie,1.86,2.3,et,xi,3.55]}}const ki=Object.freeze(Object.defineProperty({__proto__:null,build:Da,deflection:bs,duration:zo,ground:et,impact:Oe,motion:Ri,release:Ie,verdict:xi},Symbol.toStringTag,{value:"Module"}));function $a(e,t){const{phase:n,top:o,turn:s,server:i}=e;return n==="let"?{kind:"let",side:s,who:t[s],reason:"Gêne extérieure",title:"Let",effect:"Point à rejouer"}:!["point","set","over"].includes(n)||an(o)||o.move==="calledOut"||o.move==="serveOut"?null:{kind:"fault",side:1-i,who:t[1-i],reason:"Mauvais retour",title:"Faute",effect:"Point pour "+bi(t[i])}}const ja={let:1900,fault:2500},Bn={let:3600,fault:4400},pt=.2;function Ro(e){const t=Math.min(1,e/pt),n=Math.sin(Math.PI*Math.min(1,Math.max(0,(e-pt)/.1))),o=Math.min(1,Math.max(0,(e-pt-.05)/.21)),s=-330+311*t+9*n-46*be(o,0,1),i=-92-210*t*(1-t)+57*o*o,r=Math.atan2(-210*(1-2*t),311)*(180/Math.PI);return{x:s,y:i,angle:r+(104-r)*be(o,0,.8),push:n,approach:t}}function _a(e,t,n,o,s){const i=document.createElement("div");i.id="rallyCall",i.dataset.kind=t.kind,i.dataset.side=t.side,i.setAttribute("role","status"),i.setAttribute("aria-label",t.title+". "+t.effect+". "+t.who+" · "+t.reason),i.innerHTML=`<div class="callBoard" aria-hidden="true">
    <div class="callWho"><b></b><span></span></div>
    ${t.kind==="let"?'<svg class="callLoop" viewBox="-60 -60 120 120"><path d="M-33 -33A47 47 0 1 1 -47 9" pathLength="1"/><path d="M-37 -57V-30H-10"/></svg>':`<svg class="callNet" viewBox="-350 -170 700 170">
            <path class="callTail"/>
            <path class="callMesh"/><path class="callTape"/>
            <g class="callBird"><g class="whiteBird" transform="rotate(90)"><use href="#birdPrint"/></g></g>
          </svg>`}
    <strong></strong>
    <div class="callEffect"></div>
  </div>`;const r=p=>i.querySelector(p),[a,c,l]=[".callWho","strong",".callEffect"].map(r),[d,h,u,f,m]=[".callLoop",".callTail",".callMesh",".callTape",".callBird"].map(r);a.firstElementChild.textContent=t.who,a.lastElementChild.textContent=t.reason,c.textContent=t.title,l.textContent=t.effect,t.side&&!d&&(r(".callNet").style.transform="scaleX(-1)"),e.inert=!0,e.after(i);let b=!1,M;function w(){if(b=!0,t.kind==="let")return n("click");M=n("serviceFault",Oe-.02),M||n(t.lost?"lose":"win")}function A(p){const y=p*Bn[t.kind],v=y/ja[t.kind],x=d?0:pt,T=be(v,0,.08),R=be(v,x,x+.11),O=be(v,x+.17,x+.3);if(i.style.opacity=T*(1-be(y,Bn[t.kind]-230,Bn[t.kind])),a.style.transform=`translateY(${-50*(1-T)}%)`,c.style.opacity=R,c.style.transform=`skewX(-11deg) scale(${1.35-.35*R})`,l.style.opacity=O,l.style.transform=`translateY(${45*(1-O)}%)`,d){const S=be(v,.03,.4);d.style.transform=`rotate(${-360*(1-S)}deg)`,d.firstElementChild.style.strokeDashoffset=1-S}else{const{x:S,y:C,angle:k,push:P,approach:H}=Ro(v);m.setAttribute("transform",`translate(${S} ${C}) rotate(${k})`),u.setAttribute("d",`M0 -150Q${36*P} -84 0 0`),f.setAttribute("d",`M0 -154Q${7*P} -147 ${7*P} -139`);const V=Ro(pt*Math.max(0,H-.62)),B=Ro(pt*Math.max(0,H-.31)),D=2*B.x-(V.x+S)/2,G=2*B.y-(V.y+C)/2;h.setAttribute("d",`M${V.x} ${V.y}Q${D} ${G-11} ${S} ${C-13}V${C+13}Q${D} ${G+11} ${V.x} ${V.y}Z`),h.style.opacity=.8*(1-be(v,pt,pt+.05))}!b&&v>=x&&w()}function g(p=!1){M==null||M(),i.remove(),e.inert=!1,p||s()}return A(o?.8:0),{ms:Bn[t.kind],render:o?void 0:A,finish:g}}function Ga(e,t){const n=document.createElement("button");n.id="kickoff",n.type="button",n.textContent="Jouer",n.onclick=t,e.append(n);function o(s){const i=document.getElementById("origin").lastElementChild.getBoundingClientRect(),r=e.getBoundingClientRect();n.dataset.side=s,n.style.left=i.x+i.width/2-r.x+"px",n.style.top=i.y+i.height/2-r.y+"px",n.style.setProperty("--size",qa(i.width)+"px")}return{place:o,focus:()=>n.focus({preventScroll:!0})}}function qa(e){return Math.max(68,Math.min(132,e*4))}function za(e,t){return!t&&e.phase==="rally"&&e.history.length===1}const Ua=""+new URL("gymnase-BOnuhqdk.webp",import.meta.url).href,{smoothstep:ko}=Pe;let Qt;function Wa(){const e=document.createElement("canvas"),t=e.getContext("webgl2",{antialias:!0,alpha:!1});if(!t)return null;const n=new pi({canvas:e,context:t}),o=new Br().load(Ua);return e.addEventListener("webglcontextlost",()=>{Qt=null}),n.setSize(16,16,!1),{renderer:n,hall:o,plans:new Map}}function Oi(e){if(Qt===void 0&&(Qt=Wa()),!Qt)return null;const{renderer:t,hall:n,plans:o}=Qt,s=e==="serveOut"?ki:Ai;if(!o.has(s)){const i=s.build(n);t.render(i.scene,i.camera),o.set(s,{renderer:t,...i})}return o.get(s)}function Qa(e,t,n,o,s,i){const r=Oi(i);if(!r)return null;const a=i==="serveOut",{renderer:c,camera:l,scene:d,at:h,duration:u}=r,{impact:f,verdict:m}=a?ki:Ai,b=document.createElement("div");b.id="review",b.dataset.move=i,b.setAttribute("role","status"),b.setAttribute("aria-label","Arbitrage vidéo. Espace pour passer."),b.innerHTML=`
    <div class="replayFlag">
      <b><svg viewBox="0 0 24 24"><path d="M5 9A8 8 0 1 1 5 16M5 3V9H11" stroke="currentColor" stroke-width="2.4" fill="none"/><path d="M10 8.6V16L16 12Z" fill="currentColor"/></svg>Challenge</b>
      <span></span>
    </div>
    <svg class="replayBrand" viewBox="0 0 882 338"><g fill="currentColor" transform="translate(49 61) rotate(-3.9) skewX(-12) scale(.955 1)">
      <use href="#bc-top"/><use href="#bc-card"/><use href="#bc-crest" transform="translate(117 189) skewX(12) rotate(5) scale(.94)"/>
    </g></svg>
    <div class="decision" aria-hidden="true"><b>OUT</b></div>`,a&&(b.querySelector(".replayFlag b").lastChild.textContent="Ralenti",b.querySelector(".decision b").textContent="Faute de service"),b.querySelector("span").textContent=t,b.prepend(c.domElement),b.onclick=s;const M=()=>{O(),b.hidden=!0};c.domElement.addEventListener("webglcontextlost",M),e.inert=!0,document.body.append(b);const w=b.querySelector(".decision");let A,g,p=0,y,v,x=!1,T=!1,R=!1;function O(){y==null||y(),y=void 0}function S(P){if(document.hidden||P>=u)return O();const H=performance.now()/1e3-P;y&&Math.abs(H-v)<.09||(O(),y=o("serviceFault",P),v=H)}a&&document.addEventListener("visibilitychange",O);function C(P){if(!Qt)return;if(A!==innerWidth||g!==innerHeight){A=innerWidth,g=innerHeight,l.aspect=A/g,l.updateProjectionMatrix();const G=Math.min(devicePixelRatio,2,Math.sqrt(2304e3/(A*g)));c.setSize(Math.round(A*G),Math.round(g*G),!1)}const H=P*u;h(H,n),c.render(d,l);const V=110*(1-ko(H,0,.165)),B=110*(1-ko(H,u-.18,u));b.style.clipPath=`polygon(${V-10}% 100%, ${V}% 0, ${B}% 0, ${B-10}% 100%)`;const D=ko(H,m,m+Ti);for(w.style.opacity=D,w.style.transform=`translateY(${(1-D)*25}%) skewX(-11deg)`,a&&(S(H),y&&H>=Ie&&H<Ie+.4&&(x=!0));!a&&p<Zn.length&&H>=Zn[p];)!document.hidden&&H-Zn[p]<.11&&(y=o("heartbeat",p)),p++;!a&&!T&&H>=f&&(T=!0,O()),!R&&H>=m&&(R=!0,a||O(),b.setAttribute("aria-label",a?"Faute de service":"Volant dehors"))}function k(){return O(),a&&document.removeEventListener("visibilitychange",O),c.domElement.removeEventListener("webglcontextlost",M),b.remove(),e.inert=!1,c.setSize(16,16,!1),x}return C(0),{ms:u*1e3,render:C,silence:O,finish:k}}const Za=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 882 338" fill-rule="evenodd" role="img" aria-label="BadmintonCard">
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
`,Ya=`<defs>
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
`,Ii=""+new URL("trophy-DeDc90BK.webp",import.meta.url).href,Xa={online:'<circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c-5.8 5-5.8 14 0 19 5.8-5 5.8-14 0-19Z"/>',lock:'<rect x="4" y="10" width="16" height="11" rx="3"/><path d="M7 10V7a5 5 0 0 1 10 0v3M12 15v2"/>',clock:'<circle cx="12" cy="13.5" r="8.5"/><path d="M10 2h4M12 2v3M18 7l2-2M12 9v5l3 2"/>',cards:'<path d="M7 16 4 15a2 2 0 0 1-1.3-2.5l3-9A2 2 0 0 1 8.3 2L15 4"/><rect x="8" y="6" width="13" height="16" rx="2.5"/><path d="m14.5 10 3 4-3 4-3-4z"/>',book:'<path d="M2 4q6-2 10 1 4-3 10-1v16q-6-2-10 1-4-3-10-1zM12 5v16"/>',volume:'<path d="M2 9h4l5-5v16l-5-5H2ZM15 8q4 4 0 8M18 5q7 7 0 14"/>',mute:'<path d="M2 9h4l5-5v16l-5-5H2ZM16 9l6 6m-6 0 6-6"/>',gear:'<circle cx="12" cy="12" r="3.3"/><path d="M10 2h4l.7 2.4 2 .9 2.2-1.2 2.5 3.8-1.8 1.8.2 2.3 2 1.7-1.9 4.1-2.5-.3-1.7 1.3-.1 2.4-4.4.9-1.2-2.3-2.1-.7-2 1.1-3.1-3.5L4 14.5l-.5-2.1-2-1.5 1.4-4.1 2.6.1 1.7-1.5-.1-2.1z"/>',play:'<path fill="currentColor" stroke="none" d="M5 4.3Q5 .9 8.1 2.7l13.1 7.6q2.8 1.7 0 3.4L8 21.3Q5 23 5 19.7Z"/>',resume:'<path d="M3 11a9 9 0 1 1 2 7M3 4v7h6M12 7v5l3 2"/>',duo:'<circle cx="9" cy="8" r="3.8"/><path d="M2 21v-2a6 5 0 0 1 6-5h2a6 5 0 0 1 6 5v2M16 4.4a3.8 3.8 0 0 1 0 7.2M18 14a5 5 0 0 1 4 5v2"/>',target:'<path d="M20.7 10a9 9 0 1 1-7-7M16.5 11a5 5 0 1 1-4-4M12 12l5-5m0 0V4l4-3v3h3l-4 3z"/>',next:'<path d="m9 5 7 7-7 7" stroke-width="2.4"/>',envelope:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>'};function ce(e){return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+Xa[e]+"</svg>"}function Ja(){for(const r of document.querySelectorAll("i[data-icon]"))r.innerHTML=ce(r.dataset.icon);const e=document.getElementById("home"),t=e.querySelector(".fan");let n=0,o=0,s=0;function i(){n=0,t.style.transform=`rotateX(${s*-4}deg) rotateY(${o*4}deg)`,t.style.setProperty("--shine-offset",(o*64-8)*.73+"%")}document.addEventListener("visibilitychange",()=>e.classList.toggle("hiddenTab",document.hidden)),e.addEventListener("pointerleave",()=>{o=s=0,n||(n=requestAnimationFrame(i))}),e.addEventListener("pointermove",r=>{r.pointerType!=="mouse"||document.body.classList.contains("still")||e.hidden||(o=r.clientX/innerWidth-.5,s=r.clientY/innerHeight-.5,n||(n=requestAnimationFrame(i)))})}const ke=e=>document.getElementById(e),De=(e,t)=>{e.innerHTML=t};function Ws(e,t,n){const o=e.cloneNode();o.setAttribute("stroke","#fff"),o.setAttribute("stroke-width",t),o.setAttribute("opacity",n),e.before(o)}function Ka(e,t){e.firstElementChild.setAttribute("fill",t?"url(#forest)":"url(#night)");const n=[...e.querySelectorAll(".whiteBird")];for(const o of n)o.removeAttribute("class"),o.firstElementChild.setAttribute("href","#nacre");if(n.length===2){const[o,s]=n.map(r=>r.transform.baseVal.getItem(0).matrix),i=Math.hypot(o.e-s.e,o.f-s.f);if(i<80)for(const r of n)r.firstElementChild.setAttribute("transform",`scale(${i/80})`)}if(t){for(const o of e.querySelectorAll('path[stroke-linecap="round"][stroke-dasharray]'))o.setAttribute("stroke-width",8.3),o.setAttribute("stroke-dasharray","8 14"),Ws(o,11,.58);for(const o of e.querySelectorAll("circle"))Ws(o.previousElementSibling,13,.8),o.setAttribute("r",15),o.setAttribute("stroke","#fff"),o.setAttribute("stroke-width",3.5),o.insertAdjacentHTML("afterend",'<rect x="-10" y="-10" width="20" height="10" rx="5" fill="#fff" opacity=".19"/>')}}function el(e){const t=ke("face-"+e),n=t.querySelector("text"),o=t.querySelector('g[transform="translate(31 77)"]'),s=se[e][0].move,i=e<5?"red":"amethyst",r=n.textContent,a=Math.min(48,Math.floor(640/r.length)),c=s==="smash"&&r==="SMASH",l=s==="joker",d=l?"night":i;s==="winPoint"?De(o,`<rect width="298" height="412" rx="6" fill="#21123f"/>
       <path d="M0 6Q0 0 6 0H292Q298 0 298 6V137L186 199H112L0 137Z" fill="url(#night)"/>
       <path d="M0 109L112 171H186L298 109V137L186 199H112L0 137Z" fill="#7651c6" opacity=".27"/>
       <path d="M0 137L112 199H186L298 137" fill="none" stroke="url(#foil)" stroke-width="2" opacity=".6"/>
       <image x="19" y="12" width="260" height="234" href="${Ii}"/>
       <g font-family="Barlow" font-size="70" font-style="italic" font-weight="900" text-anchor="middle">
         <text x="149" y="311" fill="url(#bc-silver)">POINT</text>
         <text x="149" y="375" fill="url(#award)">GAGNANT</text>
       </g>`):Ka(o,!!se[e][0].from||l),De(t,`<rect y="6" width="360" height="514" rx="20" fill="#716492"/>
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
   <rect width="360" height="514" rx="20" fill="url(#varnish)" opacity=".37"/>`)}function tl(){ra(ke("root")),Ja();const e=ke("board"),t=new DOMParser().parseFromString(Za,"image/svg+xml");e.prepend(document.importNode(t.querySelector("defs"),!0)),document.querySelector("#home h1 svg").append(document.importNode(t.getElementById("bc-logo"),!0)),e.insertAdjacentHTML("afterbegin",Ya),kt.forEach(el),De(ke("backClub"),'<use href="#newBack"/>'),De(ke("cardBack"),'<use href="#newBack"/>'),De(ke("crease"),'<rect x="-104" y="-150" width="208" height="300" rx="13" fill="url(#foilLine)" stroke="#372856" stroke-width="2"/>'),De(ke("mark"),'<use href="#bc-top" transform="translate(18 -14) skewX(-11) scale(.216 .264)" fill="url(#bc-silver)"/><use href="#bc-card" transform="translate(177 -44) skewX(-11) scale(.133 .213)" fill="url(#bc-violet)"/><use href="#bc-crest" transform="translate(-13 0) scale(.29)"/>'),De(ke("headerBand"),'<path d="M-750 -450H2350V77H-750Z" fill="#130f20"/><path d="M-750 77H2350" stroke="#413250" stroke-width="2"/>'),De(ke("mat"),'<path d="M-750 652H2350V2700H-750Z" fill="#130f20"/><path d="M-750 652H2350" stroke="#413250" stroke-width="2"/>'),De(ke("score"),`<g font-family="Outfit" font-variant-numeric="tabular-nums">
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
    </g>`);const n=ke("surface").querySelector("[clip-path]");De(n,`<rect x="-500" y="75" width="2600" height="580" fill="url(#timber)"/>
     <rect x="-500" y="75" width="2600" height="580" fill="url(#floor)"/>
     <rect class="matchShade" x="-500" y="75" width="2600" height="580" fill="#080515" fill-opacity=".64"/>`);const o=ke("courtBounds").parentElement;De(o,`<rect x="-565" y="-238" width="1130" height="502" rx="10" fill="#00141e" opacity=".65"/>
   <rect id="courtBounds" x="-564" y="-241" width="1128" height="496" rx="8" fill="#054642" stroke="#368579" stroke-width="2"/>
   <rect x="-561" y="-238" width="1122" height="490" rx="6" fill="url(#courtLight)"/>
   <rect x="-539" y="-219" width="1078" height="452" fill="url(#lines)"/>
   <rect x="-560" y="-238" width="1120" height="490" rx="6" fill="url(#flood)"/>
   <rect x="-560" y="-238" width="1120" height="490" fill="url(#weave)" opacity=".57"/>
   <rect class="matchShade" x="-564" y="-241" width="1128" height="496" rx="8" fill="url(#matchLight)"/>
   <g class="endLights">
     <use href="#endLight" x="-567" y="7" color="#bd8aff"/>
     <use href="#endLight" transform="translate(567 7) scale(-1 1)" color="#ff9d55"/>
   </g>`),o.nextElementSibling.firstElementChild.setAttribute("stroke","#def9e9"),o.nextElementSibling.firstElementChild.setAttribute("stroke-width",4.4),ke("post").children[2].setAttribute("fill","#86d1ce"),ke("post").children[0].setAttribute("fill","#01191b")}function Ci(e,t){const n=document.createElement("table");n.className="setTable",n.setAttribute("aria-label","Score par set");const o=n.createTHead().insertRow(),s=(r,a,c)=>{const l=document.createElement("th");l.scope=c,l.textContent=a,r.append(l)};s(o,"Joueur","col");for(let r=1;r<=3;r++)s(o,"Set "+r,"col");const i=n.createTBody();return e.forEach((r,a)=>{const c=i.insertRow();s(c,r,"row");for(let l=0;l<3;l++){const d=t[l],h=c.insertCell();h.textContent=d?d[a]:"–",d&&d[a]>d[1-a]&&(h.className="leading")}}),n}function nl(e,t){const{top:n,server:o,history:s}=e,i=m=>m==="Ordinateur"?"L’ordinateur":m,r=e.phase==="let",a=r?e.turn:1-o,c=i(t[a]),l=c==="Vous",d=s.slice(0,-2).findLast(m=>m.move!=="draw"&&m.move!=="point"),h=d&&$t(d.move,d.from,d.winPoint),u=$t(n.move,n.from),f=m=>({ids:[n.id],title:u,detail:m});if(n.winPoint!==void 0)return{ids:[n.id,n.winPoint],title:u+" + Point gagnant",detail:c+(l?" n’aviez":" n’avait")+" pas de Challenge OUT pour contrer ce coup."};switch(n.move){case"calledOut":return f(h?(t[o]==="Vous"?"Vous avez":i(t[o])+" a")+" contré « "+h+" » en annonçant le volant dehors.":e.pointReason);case"serveOut":return f("Le volant touche le filet et retombe côté serveur. Le réceptionneur marque le point.");case"winningSmash":return f((h?"Après « "+h+" », cette":"Cette")+" carte spéciale remporte le point en l’absence de Challenge OUT.");default:return e.draws===3||!e.deck.length?f((e.draws===3?c+(l?" n’avez":" n’a")+" trouvé aucun retour en trois pioches.":"La pioche est vide et aucun retour n’est possible.")+(r?(l?" Votre":" Son")+" Let du set est utilisé et personne ne marque.":"")):f(e.pointReason)}}function ol(e,t,n,o,s){const{mode:i,goal:r,time:a,points:c,breakdown:l}=e;o.setAttribute("role","group"),o.setAttribute("aria-label","Dernier point"),o.append(s);const d=document.createElement("div");d.className="finalMeta",d.innerHTML=`<span>${i} · ${r} points</span><span>${ce("clock")}<span class="sr">Durée du match</span>${a}</span>`,n.before(d);const h=document.createElement("div");h.className="pointStrip",h.setAttribute("role","img"),h.setAttribute("aria-label","Points dans l’ordre du match. "+c.map(g=>t[g]).join(", "));let u=[0,0],f=0;for(const g of c){u[g]++;const p=document.createElement("span");p.dataset.side=g,p.dataset.set=f+1,p.title="Set "+(f+1)+" · "+t[g]+" · "+u.join(" – "),u.every((y,v)=>e.sets[f][v]===y)&&(u=[0,0],f++,f<e.sets.length&&(p.className="setBreak")),h.append(p)}const m=document.createElement("div");m.className="figures";const b=(g,p,y)=>{const v=document.createElement("div");v.title=y,v.setAttribute("role","group"),v.setAttribute("aria-label",`${g}. ${t[0]} ${p[0]}, ${t[1]} ${p[1]}.`),v.innerHTML=`<b>${p[0]}</b><span>${g}</span><b>${p[1]}</b>`,m.append(v)},M=document.createElement("div");M.className="rallyRecord";const w=document.createElement("div");w.className="statPeriod",w.setAttribute("role","group"),w.setAttribute("aria-label","Statistiques du match ou par set"),m.setAttribute("aria-live","polite");function A(g){const{hits:p,winners:y,outs:v,longest:x,smashes:T,faults:R}=g===0?e:l[g-1];Array.from(w.children).forEach((O,S)=>O.setAttribute("aria-pressed",String(g===S)));for(const O of h.children)O.style.opacity=g&&Number(O.dataset.set)!==g?"0.18":"1";m.replaceChildren(),b(p[0]+p[1]+" coups joués",p,"Services compris. Un coup avec Point gagnant compte une seule fois."),b("Points gagnants",y,"Combinaisons gagnantes non contrées et Smash gagnant"),b("Smashs décisifs",T,"Smashs ayant remporté l’échange, avec ou sans bonus"),b("Challenges OUT",v,"Challenges OUT réussis"),b("Fautes de service",R,"Fautes commises au service"),M.innerHTML=`Plus long échange · <b>${x} coup${x>1?"s":""}</b>`}for(let g=0;g<=l.length;g++){const p=document.createElement("button");p.textContent=g?"Set "+g:"Match",p.onclick=()=>A(g),w.append(p)}A(0),n.after(Ci(t,e.sets),h,w,m,M)}function sl(e,t,n,o,s,i,r){var M,w;const a=e.querySelector(".paperBox"),c=document.createElement("div");c.id="pointCards",c.setAttribute("role","img"),c.setAttribute("aria-label",t.title),c.classList.toggle("combination",t.ids.length===2);for(const[A,g]of t.ids.entries()){if(A){const y=document.createElement("span");y.textContent="+",c.append(y)}const p=document.createElement("div");p.className="decisive",p.innerHTML='<svg viewBox="0 0 360 520" aria-hidden="true"><use href="#face-'+g+'"/></svg>',c.append(p)}a.prepend(c);const l=e.querySelector("#content"),d=document.createElement("div");d.className="pointScore",n.forEach((A,g)=>{const p=document.createElement("div");g===s&&(p.className="winner");const y=document.createElement("strong");y.textContent=o[g],p.append(A,y),d.append(p)});const h=document.createElement("div");h.className="pointInfo";const u=document.createElement("strong");u.textContent=t.title;const f=document.createElement("p");if(f.textContent=t.detail,h.append(u,f),l.prepend(d,h),r&&ol(r,n,d,c,h),!i||!c.animate)return;for(const[A,g]of c.querySelectorAll(".decisive").entries()){const y=document.getElementById(A?"bonusCard":"playedCard").getBoundingClientRect(),v=g.getBoundingClientRect(),x=y.x+y.width/2-v.x-v.width/2,T=y.y+y.height/2-v.y-v.height/2,R=y.height/v.height,O=A?8:-3.5;g.animate([{transform:`translate(${x}px,${T}px) rotate(${O}deg) scale(${R})`},{transform:`translate(${x*.35}px,${T*.4-Math.min(60,v.height*.14)}px) rotate(${O*1.6}deg) scale(${.74+.26*R})`,offset:.52},{transform:"translateY(-3px) scale(1.025)",offset:.86},{transform:"none"}],{duration:720,delay:110*A,fill:"backwards",easing:"cubic-bezier(.27,.08,.23,1)"})}const m=t.ids.length===2,b={delay:m?420:310,duration:320,fill:"backwards",easing:"ease-out"};a.querySelector("section").animate([{opacity:0,transform:"translateY(12px)"},{opacity:1,transform:"none"}],b),(M=c.querySelector("span"))==null||M.animate([{opacity:0},{opacity:1}],b),r&&(h.animate([{opacity:0},{opacity:1}],{...b,delay:b.delay+210}),l.querySelector(".pointStrip").animate([{clipPath:"inset(0 100% 0 0)"},{clipPath:"inset(0 0 0 0)"}],{...b,delay:b.delay+360,duration:530})),(w=d.querySelector(".winner strong"))==null||w.animate([{transform:"translateY(10px) scale(.8)",opacity:0},{transform:"scale(1.14)",opacity:1,offset:.6},{transform:"none",opacity:1}],{delay:m?760:640,duration:330,fill:"backwards",easing:"ease-out"})}function il(e,t){const[n,o]=e;if(Ct(n,o,t)||Ct(o,n,t))return"";const s=Ct(n+1,o,t),i=Ct(o+1,n,t);return s&&i?"both":s?"left":i?"right":""}function Ni(e,t){const n=il(e,t);return!n&&e[0]===e[1]&&e[0]>=t-1?"deuce":n}function rl(e,t){return e[0]===t-1&&e[1]===t-1&&t<Sn(t)}function al(e,t){return e==="deuce"?"Égalité":e==="both"?"Point décisif":e?t[e==="left"?0:1]?"Volant de match":"Volant de set":""}function vs(e,t,n,o){if(!e)return"";if(e==="deuce")return"Égalité · Deux points d’écart pour gagner";if(e==="both")return"Point décisif · Le premier à "+Sn(o)+" gagne";const s=t[e==="left"?0:1],i=s==="Vous"?"vous":s==="Ordinateur"?"l’ordinateur":/^Joueur [12]$/.test(s)?"le "+s.toLowerCase():s;return al(e,n)+" pour "+i}function Hi(e){const t=[0,0],n=[0,0],o=[0,0],s=[0,0],i=[0,0],r=[];let a=0,c=0,l;for(const d of e){const{player:h,move:u}=d;if(u!=="draw"){if(u==="point"){(l==null?void 0:l.player)===h&&(l.move==="calledOut"&&o[h]++,(l.move==="winningSmash"||l.move==="smash")&&s[h]++,l.move==="serveOut"&&i[1-h]++,(l.winPoint!==void 0||l.move==="winningSmash")&&n[h]++),r.push(h),c=Math.max(c,a),a=0,l=void 0;continue}if(u==="let"){c=Math.max(c,a),a=0,l=void 0;continue}(d.from||u==="winningSmash")&&(t[h]++,a++),l=d}}return{hits:t,winners:n,outs:o,smashes:s,faults:i,points:r,longest:c}}function ll(e){const t=[];let n=0;return e.forEach((o,s)=>{if(o.move!=="point")return;const i=o.set-1;t[i]??(t[i]=[]),t[i].push(...e.slice(n,s+1)),n=s+1}),t.map(Hi)}function Pi(e=0){let t=e,n;return{run(o,s=performance.now()){o&&n===void 0&&(n=s),!o&&n!==void 0&&(t+=s-n,n=void 0)},elapsed(o=performance.now()){return t+(n===void 0?0:Math.max(0,o-n))},display(){const o=Math.floor(t/1e3),s=[Math.floor(o/60)%60,o%60];return o>=3600&&s.unshift(Math.floor(o/3600)),s.map(i=>String(i).padStart(2,"0")).join(":")}}}function cl(e,t){const n=document.createElement("fieldset");n.className="difficulty";const o=document.createElement("legend");o.className="modeNote",o.textContent="Niveau de l’ordinateur";const s=document.createElement("div"),i=document.createElement("p");i.setAttribute("aria-live","polite"),n.append(o,s,i),e.append(n);let r;function a(c){r=c;for(const l of s.children)l.setAttribute("aria-pressed",String(l.dataset.level===r));i.textContent=Kt[r].detail}for(const[c,l]of Object.entries(Kt)){const d=document.createElement("button");d.type="button",d.className="sub",d.dataset.level=c,d.textContent=l.name,d.onclick=()=>a(c),s.append(d)}return a(t),()=>r}const dl=""+new URL("intro-CfGV-1Vi.mp4",import.meta.url).href,ul=""+new URL("intro-cover-DpYmWb31.webp",import.meta.url).href,Fi="bc-opening-premier-vol";function Qs(e){try{return sessionStorage.getItem(e?"bc-unwrapped":Fi)==="1"}catch{return!1}}function fl({gift:e=null,audible:t,manual:n=!1,onGesture:o,onPlaying:s,finish:i}){if(document.querySelector("#premiere"))return;const r=document.createElement("dialog");r.id="premiere",r.setAttribute("aria-label",(e==null?void 0:e.title)||"Ouverture de BadmintonCard"),r.innerHTML=`
    <div class="filmFrame">
      <video playsinline disablepictureinpicture preload="none"></video>
      <section class="filmNote" hidden><h2></h2><p></p><strong></strong></section>
    </div>
    <div class="filmCover" hidden><button class="launchFilm"></button></div>
    <div class="projectionTools">
      <button class="projectionSound"></button>
      <button class="skipFilm">Passer ${ce("next")}</button>
    </div>`;const a=T=>r.querySelector(T),c=a("video"),l=a(".filmCover"),d=a(".launchFilm"),h=a(".filmNote"),u=a(".skipFilm"),f=a(".projectionSound");let m=0,b=!1,M=!1;function w(){if(!b){b=!0,clearTimeout(m),document.removeEventListener("visibilitychange",p),window.removeEventListener("hashchange",w),c.pause(),c.removeAttribute("src"),c.load(),r.close(),r.remove();try{sessionStorage.setItem(e?"bc-unwrapped":Fi,"1")}catch{}location.hash==="#intro"&&history.replaceState(null,"",location.pathname+location.search),i()}}function A(){!e||!h.hidden||(h.hidden=!1,r.classList.add("reading"),u.textContent="Découvrir le jeu")}function g(){if(!(b||M)){if(!e)return w();M=!0,clearTimeout(m),c.pause(),c.removeAttribute("src"),c.poster=e.end,f.hidden=!0,A()}}function p(){M||b||!l.hidden||(document.hidden?(clearTimeout(m),c.pause()):c.play().catch(g))}function y(){f.setAttribute("aria-label",c.muted?"Activer le son du film":"Couper le son du film"),f.innerHTML=ce(c.muted?"mute":"volume")}function v(){!b&&!M&&!document.hidden&&(clearTimeout(m),m=setTimeout(g,e?5e3:3e3))}function x(){l.hidden=!0,f.hidden=!1,c.muted=!t,c.src=(e==null?void 0:e.movie)||dl,y(),v(),c.play().catch(()=>{b||M||document.hidden||(c.muted=!0,y(),c.play().catch(g))})}if(e){l.classList.add("wrapGift");const T=document.createElement("h2");l.prepend(T),T.textContent=h.querySelector("h2").textContent=e.title,h.querySelector("p").textContent=e.message,h.querySelector("strong").textContent=e.signoff||"",l.style.backgroundImage='url("'+e.cover+'")',d.classList.add("openGift"),d.textContent="Ouvrir le cadeau"}else n||(l.classList.add("arenaCover"),l.style.backgroundImage='url("'+ul+'")',d.innerHTML=ce("play")+"Jouer");o&&r.addEventListener("click",o,{capture:!0,once:!0}),s&&c.addEventListener("playing",s,{once:!0}),l.hidden=n,f.hidden=!n,d.onclick=x,c.ontimeupdate=()=>{e&&c.currentTime>=9.64&&A(),v()},c.onended=w,c.onerror=g,f.onclick=()=>{c.muted=!c.muted,y()},r.oncancel=T=>{T.preventDefault(),w()},u.onclick=w,r.onkeydown=T=>{T.key===" "&&!T.target.matches("button")&&(T.preventDefault(),w())},document.body.append(r),r.showModal(),r.focus({preventScroll:!0}),document.addEventListener("visibilitychange",p),window.addEventListener("hashchange",w),n?x():d.focus({preventScroll:!0})}function hl(e){const t=document.getElementById("info");t.insertAdjacentHTML("afterend",`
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
    <small role="status"></small>`,document.body.append(s);const i=s.querySelector(".chatLog"),r=s.querySelector("input"),a=s.querySelector("small"),c=s.querySelector(".silence");let l,d,h=[],u=0,f=!1,m=!1,b=0;function M(){if(i.replaceChildren(),f||!h.length){const p=document.createElement("p");p.textContent=f?"Discussion masquée pour ce match.":"Seuls les deux joueurs voient cette discussion.",i.append(p)}else for(const p of h){const y=document.createElement("div");y.className=p.seat===l?"mine":"theirs",y.textContent=p.text,y.setAttribute("aria-label",(p.seat===l?"Vous":d)+" · "+p.text),i.append(y)}i.scrollTop=i.scrollHeight}function w(p){s.hidden=!p,n.setAttribute("aria-expanded",String(p)),p&&(o.setAttribute("visibility","hidden"),M(),!f&&matchMedia("(pointer: fine)").matches&&r.focus({preventScroll:!0}))}n.onclick=()=>w(s.hidden),n.onkeydown=p=>{(p.key===" "||p.key==="Enter")&&(p.preventDefault(),w(s.hidden))},s.querySelector(".chatClose").onclick=()=>w(!1),s.onkeydown=p=>{p.key==="Escape"&&(p.preventDefault(),w(!1),n.focus())},document.addEventListener("pointerdown",p=>{!s.hidden&&!s.contains(p.target)&&!n.contains(p.target)&&w(!1)});function A(p){f=p,c.textContent=f?"Afficher":"Masquer",c.setAttribute("aria-pressed",String(f)),s.classList.toggle("muted",f),M()}c.onclick=()=>A(!f);async function g(p,y){if(!p.trim()||m||f)return;const v=b;m=!0,a.textContent="";try{await e(p),v===b&&y&&r.value===p&&(r.value="")}catch(x){v===b&&(a.textContent=x.message)}finally{v===b&&(m=!1)}}s.querySelector("form").onsubmit=p=>{p.preventDefault(),g(r.value,!0)};for(const p of s.querySelectorAll(".chatQuick button"))p.onclick=()=>g(p.textContent,!1);return{start(p){l=p.seat,d=l?p.host:p.guest,s.querySelector("strong").textContent=d,t.style.display="none",n.style.display=""},update(p){var v;const y=(v=p==null?void 0:p.at(-1))==null?void 0:v.id;!y||y<=u||(s.hidden&&!f&&p.some(x=>x.id>u&&x.seat!==l)&&o.setAttribute("visibility","visible"),h=p,u=y,s.hidden||M())},reset(){b++,w(!1),r.value=a.textContent="",t.style.display="",n.style.display="none",o.setAttribute("visibility","hidden"),h=[],u=0,m=!1,A(!1)}}}const Zs=e=>e.match(/.{1,4}/g).join(" "),Ys=e=>e.trim().toUpperCase().replace(/[\s-]/g,""),pl=()=>Array.from(crypto.getRandomValues(new Uint8Array(32)),e=>e.toString(16).padStart(2,"0")).join("");function Dn(e,t){try{t?sessionStorage.setItem(e,JSON.stringify(t)):sessionStorage.removeItem(e)}catch{}}function Xs(e){try{return JSON.parse(sessionStorage.getItem(e))}catch{return null}}async function Ue(e,t={}){const n=new AbortController,o=setTimeout(()=>n.abort(),9500);try{const s=await fetch("/api/duel",{method:"POST",headers:{"Content-Type":"application/json"},cache:"no-store",body:JSON.stringify({op:e,protocol:2,...t}),signal:n.signal}),i=await s.json();if(!s.ok)throw Object.assign(new Error(i.error),{status:s.status});return i}catch(s){throw s.status?s:new Error("Connexion au salon impossible. Réessayez dans un instant.")}finally{clearTimeout(o)}}function ml(e){const t=document.createElement("dialog");t.id="club",t.setAttribute("aria-labelledby","clubTitle"),t.innerHTML=`
    <div class="clubTop">
      <div class="clubMark">${ce("online")}</div><h2 id="clubTitle">Salons de test</h2>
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
            <label><input type="radio" name="privacy" value="private" checked><span>${ce("lock")}Privé</span></label>
            <label><input type="radio" name="privacy" value="public"><span>${ce("online")}Public</span></label>
          </div></fieldset>
          <p class="visibilityNote"></p>
          <fieldset><legend>Points par set</legend><div class="options">
            ${An.map(E=>'<label><input type="radio" name="goal" value="'+E+'" '+(E===An[0]?"checked":"")+"><span>"+E+"</span></label>").join("")}
          </div></fieldset>
          <button type="submit" class="clubPrimary" id="createRoom">Créer le match ${ce("next")}</button>
        </div>
      </form>
      <section class="clubBrowser">
        <form class="clubCode"><label for="roomCode">Avec une invitation</label>
          <div><input id="roomCode" autocomplete="off" autocapitalize="characters" spellcheck="false" required placeholder="Code ou lien du match">
          <button type="submit">Rejoindre</button></div>
        </form>
        <div class="clubBar"><h3>Matchs publics</h3>
          <button class="refresh" title="Actualiser" aria-label="Actualiser les matchs">${ce("resume")}</button>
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
    <p class="clubFeedback" role="status"></p>`,document.body.append(t);const n=E=>t.querySelector(E),o=n(".clubSetup"),s=n("#clubNick"),i=n("#roomCode"),r=n(".clubFeedback"),a=n(".clubList"),c=document.createElement("div");c.id="clubNotice",c.setAttribute("role","status"),document.body.append(c);const l=hl(async E=>{if(!u||!(f!=null&&f.game))return;const F=u;try{const $=await Ue("chat",{...F,text:E});u===F&&l.update($.chat)}catch($){if(u!==F)return;if($.status===410||$.status===403)ne($);else throw $}});let d,h,u,f,m,b=!1,M=!1,w=0,A;const g=()=>{clearTimeout(m),w++},p=E=>{if(t.open)r.textContent=E;else{const F=document.querySelector("#toss[open], #modal[open]")||document.body;c.parentNode!==F&&F.append(c),c.textContent=E}};function y(){g(),l.reset(),d=null,h==null||h.close(),h=null,M=!1,Dn("bc-seat",null),u=f=null,c.textContent="",document.body.append(c)}function v(){g(),t.close(),location.hash&&history.replaceState(null,"",location.pathname+location.search)}function x(E){g(),c.textContent=r.textContent="",t.dataset.screen=E,t.scrollTop=0,n(".clubClose").hidden=E==="wait",t.open||t.showModal(),E!=="wait"&&n(".clubClose").focus({preventScroll:!0})}function T(E){b=E,t.toggleAttribute("aria-busy",E),t.querySelectorAll("button:not([data-full])").forEach(F=>{F.disabled=E})}function R(){n(".visibilityNote").textContent=o.elements.privacy.value==="private"?"Sur invitation uniquement. Match invisible dans la liste.":"Visible dans la liste. Tout le monde peut vous rejoindre."}o.onchange=R,R();async function O(){if(!t.open||t.dataset.screen!=="browse")return;const E=w;clearTimeout(m),n(".refresh").disabled=!0,n(".refresh").classList.add("spin");try{const{matches:F}=await Ue("list");if(E!==w)return;const $=JSON.stringify(F);if($===A)return;A=$,a.replaceChildren(),F.length||(a.innerHTML=`<div class="clubEmpty">
        <svg viewBox="0 0 170 76" aria-hidden="true">
          <path d="M12 61Q54 -6 109 34" stroke="#afa1d0" stroke-width="2.8" stroke-dasharray="6 7" fill="none"/>
          <use href="#nacre" transform="translate(126 40) rotate(119) scale(.8)"/>
        </svg>
        <strong>Aucun match public</strong>
        <p>Créez un match public pour accueillir un adversaire.</p></div>`);for(const ae of F){const xe=ae.status==="open",we=document.createElement("div");we.className="clubRow",we.innerHTML="<div><strong></strong><small></small></div><button></button>",we.querySelector("strong").textContent=xe?ae.host:ae.host+" · "+ae.guest,we.querySelector("small").textContent=ae.goal+" pts · "+(xe?"1 place libre":"Complet");const Xe=we.querySelector("button");Xe.textContent=xe?"Rejoindre":"En jeu",xe||(Xe.dataset.full="true"),Xe.disabled=!xe||b,xe&&(Xe.onclick=()=>B(ae.code)),a.append(we)}}catch(F){E===w&&!A&&(a.textContent=F.message)}finally{E===w&&(n(".refresh").disabled=b,n(".refresh").classList.remove("spin"),m=setTimeout(O,document.hidden?16e3:4500))}}function S(E){t.classList.toggle("joinTab",E),n(".tabJoin").setAttribute("aria-pressed",String(E)),n(".tabCreate").setAttribute("aria-pressed",String(!E)),r.textContent=""}n(".tabCreate").onclick=()=>S(!1),n(".tabJoin").onclick=()=>S(!0);function C(){S(!1),x("browse"),A="",i.value="",a.textContent="Recherche des matchs…",O()}function k(E){if(s.value=Xs("bc-name")||"",!E)return C();x("invite"),i.value=E,n(".clubInvite span").textContent=Zs(E)}function P(){return Ys(i.value.split("#match=").at(-1))}function H(){x("wait"),n(".clubDetails").textContent=f.host+" · "+(f.private?"Privé":"Public")+" · Deux sets gagnants de "+f.goal+" points",n(".shareCode").textContent=Zs(f.code),n(".clubHelp").textContent=f.private?"Envoyez le lien ou le code à votre adversaire. Gardez cette page ouverte.":"Votre match apparaît dans la liste publique. Gardez cette page ouverte.",n(".linkBackup").hidden=!0,X()}async function V(E,F){try{await navigator.clipboard.writeText(E),p(F)}catch{const $=n(".linkBackup");$.hidden=!1,$.value=E,$.select(),p("Copiez le texte sélectionné pour le partager.")}}n(".share").onclick=()=>V(location.origin+location.pathname+"#match="+f.code,"Lien copié"),n(".copyCode").onclick=()=>V(f.code,"Code copié");async function B(E){if(b)return;if(!s.value.trim())return s.focus(),p("Entrez votre pseudo pour jouer.");if(E!==void 0&&!/^[A-HJ-NP-Z2-9]{12}$/.test(E))return p("Vérifiez les 12 caractères du code ou collez le lien complet.");T(!0),r.textContent="";const F=pl(),$=s.value.trim();try{const ae=E?{code:E,name:$,token:F}:{name:$,token:F,goal:Number(o.elements.goal.value),private:o.elements.privacy.value==="private"},xe=()=>Ue(E?"join":"create",ae),we=await xe().catch(Xe=>{if(Xe.status)throw Xe;return xe()});u={code:we.code,token:F},Dn("bc-name",$),Dn("bc-seat",u),J(we,!0)}catch(ae){p(ae.message)}finally{T(!1)}}o.onsubmit=E=>{E.preventDefault(),t.dataset.screen==="invite"?B(P()):n(".clubCreate").offsetWidth?B():i.focus()},n(".clubInvite").onsubmit=n(".clubCode").onsubmit=E=>{E.preventDefault(),B(P())},n(".allRooms").onclick=()=>{C(),S(!0)},n(".refresh").onclick=O,n(".clubClose").onclick=v,t.oncancel=E=>{E.preventDefault(),!b&&!u&&v()},n(".cancelRoom").onclick=async()=>{T(!0);try{await Ue("leave",u),y(),C()}catch(E){E.status===410?(y(),C()):p(E.message)}finally{T(!1)}};function D(E){if(!d)return;const{button:F,other:$}=d;F.disabled=E==="closed"||E==="waiting"||M,F.textContent=E==="closed"?$+" a quitté le match":E==="waiting"?"En attente de "+$+"…":E==="invited"?"Accepter la revanche de "+$:"Revanche",E==="closed"&&(clearTimeout(m),Dn("bc-seat",null))}function G(E,F){l.reset(),d={button:E,other:F},D(f.rematch),X()}async function U(){if(!u||!d||M)return;g();const E=w;M=!0,D(f.rematch);try{const F=await Ue("rematch",{...u,since:f.revision});E===w&&(M=!1,J(F))}catch(F){if(E!==w)return;M=!1,D(f.rematch),ne(F)}}function J(E,F=!1){if(d){if(E.status==="done")return f.rematch=E.rematch,D(E.rematch),X();d=null,e.exit(),f=null}const $=!(f!=null&&f.game),ae=f==null?void 0:f.accepted;if(E.game){if(!h&&!F&&$&&!E.action&&W(E),$&&l.start(E),l.update(E.chat),h)return f=E,h.reveal(E),X();f=E,c.textContent="",F||$||!E.action?(v(),e.begin(E,!0)):e.apply(E.action,E.game)}else E.status==="open"?(f=E,F&&H()):E.pending?(f=E,h||W(E)):E.accepted&&!ae&&(f.accepted=!0,e.wait());X()}function W(E){v(),h=e.toss(E,K,Ye,F=>{h=null,e.begin(F,!1)})}async function K(E){if(!f||M)return;g(),M=!0;const F=w;try{const $=await Ue("choose",{...u,choice:E,since:f.revision});F===w&&J($)}catch($){F===w&&ne($)}finally{F===w&&(M=!1)}}function X(){var F,$;if(clearTimeout(m),!f||((F=f.game)==null?void 0:F.phase)==="over"&&(!d||f.rematch==="closed"))return;const E=(($=f.game)==null?void 0:$.turn)===0&&f.game.phase==="rally";m=setTimeout(pe,document.hidden?1e4:E?2200:1050)}function ne(E){if(E.status===410||E.status===403){if(d){f.rematch="closed",D("closed");return}const F=!!(f!=null&&f.game);y(),F&&e.exit(),C(),p(E.message);return}p(E.message),X()}async function pe(){if(!u)return;if(b||M||document.hidden&&(f==null?void 0:f.status)==="live")return X();const E=!!(!d&&(f!=null&&f.game)&&!e.canSync()),F=w;try{const $=await Ue("watch",{...u,since:f==null?void 0:f.revision,presenceOnly:E});if(F!==w||M||($.away?p("Adversaire déconnecté · reprise possible pendant "+$.away+" s"):c.textContent="",!d&&(f!=null&&f.game)&&(l.update($.chat),E||!e.canSync())))return;J($,!f)}catch($){F===w&&ne($)}finally{F===w&&X()}}async function ze(E){if(!f||M)return;g(),M=!0;const F=w,$=setTimeout(()=>p("Envoi du coup…"),1200);try{const ae=await Ue("move",{...u,since:f.revision,action:E});if(F!==w)return;M=!1,c.textContent="",J(ae)}catch(ae){if(F!==w)return;M=!1,e.retry(),ne(ae)}finally{clearTimeout($)}}async function Ye(E=!1){if(M||!u)return;const F=u;y(),e.exit(),E===!0&&k();try{await Ue("leave",F)}catch{}}document.addEventListener("visibilitychange",()=>{!document.hidden&&u&&f&&!M&&(g(),pe())});function dn(){const E=document.getElementById("online");if(location.protocol==="file:")return;E.hidden=!1,E.onclick=()=>k();const F=Ys(location.hash.split("#match=")[1]||"");if(u=Xs("bc-seat"),u!=null&&u.code){x("restore"),n(".clubClose").hidden=!1,n(".clubTop h2").textContent="Reconnexion au match…";const $=()=>{n(".clubTop h2").textContent="Salons de test",n(".clubClose").onclick=v};n(".clubClose").onclick=()=>{$(),y(),v()};const ae=w,xe=async()=>{if(!(!u||w!==ae))try{const we=await Ue("watch",u);u&&w===ae&&($(),J(we,!0))}catch(we){if(ae!==w)return;we.status===403||we.status===410?($(),y(),k(F),p(we.message)):(p("Reconnexion en cours…"),m=setTimeout(xe,2400))}};xe()}else(F.length===12||location.hash==="#en-ligne")&&k(F)}return{init:dn,send:ze,leave:Ye,open:k,final:G,rematch:U,busy:()=>M}}const ot=[{title:"L’amorti",task:"Le service arrive au fond à droite. Choisissez Lob / Amorti et gardez Point gagnant pour plus tard.",hint:"Jouez un amorti au filet",move:"drop",answer:"Le volant a franchi le filet et il est retombé tout près. Suivez toujours le tracé qui part de la zone de réception."},{title:"Le slice gagnant",task:"Choisissez Slice puis « Oui, jouer les deux cartes » pour ajouter Point gagnant.",hint:"Associez Slice et Point gagnant",move:"slice",answer:"Les deux cartes forment un seul coup. L’ordinateur n’avait aucun Challenge OUT pour le contrer."},{title:"Le contre",task:"L’ordinateur a ajouté Point gagnant à son lift. Vous avez déjà la seule carte qui peut la contrer. À vous de la trouver.",hint:"Contrez le lift gagnant",move:"calledOut",answer:"Challenge OUT annule le coup gagnant et vous donne le point. Il faut déjà avoir cette carte en main."}];function gl(e){let t=ho(5,!0);const n=[...t.hands[1],...t.deck];return t.hands[1]=[10,7,8,11,14,18,47],t.deck=n.filter(o=>!t.hands[1].includes(o)),e===2&&(t.deck[t.deck.indexOf(49)]=46,t.hands[0][5]=49,t=$o(t,jt(se[16][1])),t=$o(t,jt(se[10][0],47))),t}function yl(e,t){return t.move===ot[e].move&&e===1==(t.winPoint!==void 0)}const bl=`Copyright 2021 The Outfit Project Authors (https://github.com/Outfitio/Outfit-Fonts)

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
`,vl=""+new URL("shuttle-nacre-D_5M2l-1.glb",import.meta.url).href;function wl(e){const t=new Map;e.updateMatrixWorld(!0),e.traverse(o=>{o.isMesh&&(t.has(o.material)||t.set(o.material,[]),t.get(o.material).push(o.geometry.clone().applyMatrix4(o.matrixWorld)))});const n=new as;for(const[o,s]of t){const i=s.length===1?s[0]:Dr(s);if(!i)return e;n.add(new Tt(i,o))}return n}function Ml(e,t,n,o,s){let i,r,a,c,l,d;const h=new rs,u=new $r(-2.2,2.2,2.2,-2.2,.1,100);u.position.z=12;const f=new qn(16775404,2.7);f.position.set(-3,6,9),h.add(f,new hi(16777215,11323342,2.2));try{i=new pi({antialias:!0,alpha:!0,powerPreference:"low-power"}),i.setSize(196,196,!1),i.setClearColor(0,0),e.append(i.domElement),i.domElement.addEventListener("webglcontextlost",()=>{r=null,t.style.display="",e.hidden=!0,o()}),new jr().load(s,m=>{r=wl(m.scene),h.add(r),t.style.display="none",o()},void 0,()=>{e.hidden=!0})}catch{e.hidden=!0}return(m,b,M,w,A,g,p)=>{const y=1+w*.28;if(!r){t.setAttribute("transform",`translate(${m} ${b}) rotate(${90+M*180/Math.PI}) scale(${y} ${y/Math.hypot(1,g*.67)})`);return}const v=p??n.getScreenCTM(),x=v.a*m+v.e,T=v.d*b+v.f,R=83*v.a;R!==d&&(d=R,e.style.width=e.style.height=R+"px");const O=R*y/2;e.style.transform=`translate3d(${x-O}px,${T-O}px,0) scale(${y})`,!(M===a&&A===c&&g===l)&&(a=M,c=A,l=g,r.rotation.set(Math.atan(g),A,Math.PI/2-M,"ZXY"),i.render(h,u))}}const Te=e=>document.getElementById(e);function Tl(e,t){const n=ps(e,t);return[260+n.x*1080,150+n.y*454]}function Dt(e,t,n,o=0){e.setAttribute("transform","translate("+t+" "+n+") rotate("+o*180/Math.PI+")")}function Ll(e,t,n,o,s,i,r){const[a,c]=e,l=t[0]-a,d=t[1]-c,h=i??"M"+a+" "+c+"l"+l*n+" "+d*n;Te("under").setAttribute("d",h),Te("flight").setAttribute("d",h),Te("flight").setAttribute("stroke",o),Te("under").setAttribute("stroke","#fff5d5"),Te("under").setAttribute("stroke-opacity",".94"),Te("guide").style.display="",Te("guide").style.opacity=n<1?".7":"1",Te("direction").style.display=n===1?"":"none",Te("direction").setAttribute("stroke",o);const u=e[0]<800?.68:.65;r?Dt(Te("direction"),r.x,r.y,r.angle):Dt(Te("direction"),a+l*u,c+d*u,Math.atan2(d,l)),Te("target").style.display="",Dt(Te("target"),...t),Te("spot").setAttribute("fill",o)}function Oo(e){Te("jokerTargets").setAttribute("display","inline");const t=Te("jokerTargets").children;["midLeft","midRight"].forEach((n,o)=>Dt(t[o],...Tl(n,e)))}const Al={short_serv:{time:690,height:.19,rise:24,drag:1.15,spin:.85},long_serv:{time:990,height:.86,rise:92,drag:1.58,spin:1.75},clear:{time:1090,height:1,rise:104,drag:1.65,spin:2},lob:{time:980,height:.91,rise:96,drag:1.45,spin:1.8},lift:{time:945,height:.96,rise:98,drag:1.33,spin:1.6},defense:{time:865,height:.74,rise:78,drag:1.35,spin:1.75},drop:{time:845,height:.32,rise:78,falls:!0,drag:2.5,spin:1.05},netDrop:{time:620,height:.21,rise:30,drag:2.15,spin:.7},spin:{time:620,height:.21,rise:30,drag:2.15,spin:5},block:{time:610,height:.16,rise:20,drag:1.66,spin:.8},drive:{time:525,height:.07,drag:.48,spin:1.6},attack:{time:495,height:.14,drag:.85,spin:1.55},rush:{time:435,height:.09,drag:.75,spin:1.55},smash:{time:435,height:.15,drag:1.14,spin:2.5},winningSmash:{time:385,height:.13,drag:1.25,spin:2.6},slice:{time:800,height:.32,rise:52,falls:!0,drag:1.84,spin:4.75}},Js=44;function Ks(e,t){const{x:n,y:o}=ps(e,t);return[260+(e.startsWith("long")?t?1080-Js:Js:n*1080),150+o*454]}function Xt(e,t,n){const o=e.move;if(o==="calledOut")return{kind:o,ms:0,challenged:Xt(n,1-t)};if(o==="serveOut"&&n){const w=Xt(n,1-t),[A,g]=w.start,p=(800-A)/(w.end[0]-A),y=[800+Math.sign(A-800)*48,g+p*(w.end[1]-g)];return{kind:o,ms:0,failedService:{...w,end:y}}}const s=Al[o];if(!s)return{kind:o,receiver:t,ms:0};const i=o==="smash"||o==="winningSmash",r=e.from??e.smashFrom??n.to,a=e.to??(r.endsWith("Left")?"midRight":"midLeft"),c=Ks(r,1-t),l=Ks(a,t),d=o==="slice"?c[1]<377?65:-65:0,h=i?135:0,u=an(e),f=i?u?2:1:0,m=Math.hypot(l[0]-c[0],l[1]-c[1]),b=Math.max(-1,Math.min(1,(m-570)/310)),M=Math.round(Ca*s.time*(1+.075*b));return{kind:o,...s,player:1-t,time:M,start:c,end:l,curve:d,impact:h,fire:f,golden:u,ms:M+h}}function Zt({start:e,end:t,curve:n},o){const s=t[0]-e[0],i=t[1]-e[1],r=e[0]+s*o,a=e[1]+i*o+4*n*o*(1-o),c=Math.atan2(i+4*n*(1-2*o),s),l=n?`M${e}Q${e[0]+s*o/2} ${e[1]+(i/2+2*n)*o} ${r} ${a}`:`M${e}L${r} ${a}`;return{x:r,y:a,angle:c,path:l}}function Vi({drag:e},t){return t>=1?1:Math.log1p(Math.expm1(e)*Math.max(0,t))/e}const Bi=({kind:e,height:t,impact:n})=>n?.5:e==="netDrop"||e==="spin"?.45:t*.29;function Di(e,t){if(e.falls)return(1-Math.exp(-11*t))*(1-t**2.6);const n=Math.expm1(e.drag*t)/Math.expm1(e.drag);return 4*n*(1-n)*(1+Bi(e)*(1-2*n))}function Nn(e,t){const{rise:n=0}=e,o=Zt(e,t);if(!n)return{x:o.x,y:o.y,angle:o.angle};const s=c=>Zt(e,c).y-n*Di(e,c),[i,r]=[Math.max(0,t-.002),Math.min(1,t+.002)],a=Math.atan2(s(r)-s(i),Zt(e,r).x-Zt(e,i).x);return{x:o.x,y:s(t),angle:a}}function Io(e,t){const{time:n,ms:o,drag:s,height:i,spin:r,impact:a,kind:c,falls:l}=e,d=Math.min(1,t*o/n),h=Math.expm1(s),u=Vi(e,d),f=h/(s*(1+h*d)),m=Zt(e,u),b=e.end[0]-e.start[0],M=e.end[1]-e.start[1]+4*e.curve*(1-2*u),w=f*Math.hypot(b,M),A=c==="drop"||c==="netDrop"||c==="spin",g=i*Di(e,u),p=Bi(e),y=l?-i*2.6*u**1.6*f:i*(4*(1-2*d)*(1+p*(1-2*d))-8*p*d*(1-d)),v=a?.5+.27*u:-y*168/w,x=1.35*Math.tanh(v/1.35),T=Math.max(0,(d-.84)/.16),R=a?.54:.19+.27*i+(A?.28:0),O=x+(R-x)*T*T*(3-2*T),S=(.66*u+.34*d)*Math.PI*2*r*(e.curve<0?-1:1),C=c==="spin"?.62*Math.sin(d*Math.PI*5)*(1-d):0,k=a?Math.max(0,(t*o-n)/a):0,P=Math.sin(k*Math.PI*4)*(1-k)**2*(c==="winningSmash"?4.8:3.4);return{...m,t:d,u,seen:Nn(e,u),altitude:g,pitch:O,roll:S,tumble:C,shake:P}}const Sl=330,$i=(e,t,n)=>Array.from({length:e+1},(o,s)=>t+(n-t)*s/e);function Uo(e,t,n){const o=t.map(i=>Nn(e,i)),s=i=>o.map(({x:r,y:a,angle:c},l)=>{const d=i*n(l/(o.length-1));return(r-Math.sin(c)*d).toFixed(1)+" "+(a+Math.cos(c)*d).toFixed(1)});return"M"+[...s(1),...s(-1).reverse()].join("L")+"Z"}function xl(e,t){if(e.golden||!t||t.u<=0||t.u>=1)return null;const n=Sl/e.time*Math.min(1,(1-t.t)*6),o=Vi(e,t.t-n),s=Math.hypot(e.end[0]-e.start[0],e.end[1]-e.start[1]),i=(e.kind==="spin"?8:18)*Math.min(1,(t.u-o)*s/70);return{from:o,to:t.u,width:i}}const ji={gold:["#ffcf46","#ffe48c"],fire:["#f3411b","#ffb52e","#ffd75c","#fff7dd"]};function Wo(e,t,n=[]){t.forEach((o,s)=>{e.children[s].style.stopColor=o,n[s]!==void 0&&(e.children[s].style.stopOpacity=n[s])})}function _i(e,t,n){for(const[o,s]of Object.entries({x1:t.x,y1:t.y,x2:n.x,y2:n.y}))e.setAttribute(o,s)}const Qo=(e,t)=>`<linearGradient id="${e}" gradientUnits="userSpaceOnUse">${t.map(n=>`<stop offset="${n}"/>`).join("")}</linearGradient>`;function El(e){e.insertAdjacentHTML("beforeend",`${Qo("traceInk",[0,.28,.8])}<path id="trace" fill="url(#traceInk)" stroke="#0d2b2b" stroke-opacity=".45" stroke-width="2.5" paint-order="stroke"/>`);const[t,n]=[...e.children].slice(-2);return(o,s)=>{if(n.style.display=o&&s>0?"":"none",!o||s<=0)return;const i=`var(--player${o.player})`;Wo(t,[i,i,o.golden?ji.gold[0]:"#fff7dd"]),_i(t,{x:o.start[0],y:o.start[1]},{x:o.end[0],y:o.end[1]}),n.setAttribute("d",Uo(o,$i(36,0,s),r=>1.6+3.2*r)),n.style.opacity=s<1?".75":"1"}}function Rl(e){e.insertAdjacentHTML("beforebegin",`<g id="comet" display="none" pointer-events="none">
      ${Qo("cometGlow",[0,.6,1])}${Qo("cometCore",[0,.55,1])}
      <path fill="url(#cometGlow)"/><path fill="url(#cometCore)"/>
    </g>`);const t=e.previousElementSibling,[n,o,s,i]=t.children;let r=!1;return(a,c)=>{const l=xl(a,c);if(r!==!!l&&(r=!!l,t.setAttribute("display",r?"inline":"none")),!l)return;const d=`var(--player${a.player})`,h=`var(--player${a.player}-soft)`,[u,f,m,b]=ji.fire;Wo(n,a.fire?[u,u,f]:[d,d,h],[0,.55,.9]),Wo(o,a.fire?[f,m,b]:[d,h,"#fffaf0"],[0,.75,1]);const{from:M,to:w,width:A}=l;for(const p of[n,o])_i(p,Nn(a,M),c.seen);const g=$i(22,M,w);s.setAttribute("d",Uo(a,g,p=>A*p**.7)),i.setAttribute("d",Uo(a,g,p=>A*.52*p**.7))}}function kl(e,t){if(!t||!e.fire||t.u<=0||t.u>=1)return null;const n=Math.hypot(t.x-e.start[0],t.y-e.start[1]),o=e.fire===2,s=t.roll*1.55,i=Math.min(1,t.u*7,(1-t.u)*7),r=Math.min(n-18,(o?193:91)*(1+.07*Math.cos(s))*i);return r<=0?null:{length:r,width:(o?1.5:.92)*Math.sqrt(i)*(1+Math.sin(s)*.065),curl:Math.cos(s*.74)*5,flick:Math.sin(s)*8}}function Ol(e){e.insertAdjacentHTML("beforebegin",`
    <g id="smashFire" display="none" pointer-events="none" aria-hidden="true">
      <path/><path/><path/>
      <path fill="#ffffcd"/>
    </g>`);const t=e.previousElementSibling,[n,o,s,i]=t.children;let r;return(a,c)=>{const l=kl(a,c);if(!l){t.setAttribute("display","none");return}const{length:d,width:h,curl:u,flick:f}=l;r!==a.golden&&(r=a.golden,n.setAttribute("fill",r?"#ff8311":"#f3411b"),o.setAttribute("fill",r?"#ffc020":"#ff9515"),s.setAttribute("fill",r?"#ffeb73":"#ffdf4b")),t.removeAttribute("display"),t.setAttribute("transform",`translate(${c.seen.x} ${c.seen.y}) rotate(${c.seen.angle*180/Math.PI}) translate(-18 0) scale(${d/100} ${h})`),n.setAttribute("d",`M4 0 Q1 -16 -18 -17 Q-33 -18 -51 ${-23+u} Q-47 -15 -33 -11
      C-53 -13 -64 ${f-4} -92 ${f-6} Q-82 ${f+1} -62 ${u+4} Q-49 5 -46 10
      Q-55 13 -67 ${14-u} Q-57 ${20-u} -34 17 Q0 21 4 0Z
      M-78 ${13-u} l-13 -2 q7 5 13 2 M-62 ${-18+u} l-16 -5 q8 8 16 5`),o.setAttribute("d",`M3 0 Q-1 -14 -18 -14 L-36 ${-16+u/2} L-26 -8
      C-52 -11 -62 ${f} -100 ${f-5} Q-82 ${f+3} -59 ${u+4} Q-42 6 -33 10
      L-53 ${15-u/2} Q-4 20 3 0Z`),s.setAttribute("d",`M2 0 Q-5 -12 -32 -8 L-23 -4 Q-34 -6 -66 ${f/2} Q-35 2 -25 6
      L-36 11 Q-3 15 2 0Z`),i.setAttribute("d",`M1 0 Q-4 -9 -24 -5 L-18 -2 L-46 ${u/2} Q-32 1 -21 5 Q-3 10 1 0Z`)}}function Il(e,t){if(!e.golden||!t||t.u<=0||t.u>=1)return null;const{u:n}=t,o=Math.hypot(e.end[0]-e.start[0],e.end[1]-e.start[1]),s=Math.min(1,(1-n)*7),i=e.fire?385:265,r=Math.min(n,i/o*Math.sqrt(s)),a=(e.fire?13:17)*Math.min(1,r*o/100)*s;return Array.from({length:21},(c,l)=>{const d=l/20,{x:h,y:u,angle:f}=Nn(e,n-r*(1-d));return{k:d,x:h,y:u,nx:-Math.sin(f)*a,ny:Math.cos(f)*a}})}function Cl(e){e.insertAdjacentHTML("beforebegin",`<g id="goldTrail" display="none" pointer-events="none">
      <path fill="#f69712"/><path fill="#ffd33c"/><path fill="#fff5b0"/><path fill="#ffdc56"/>
    </g>`);const t=e.previousElementSibling,[n,o,s,i]=t.children;let r=!1;return(a,c)=>{const l=Il(a,c);if(r!==!!l&&(r=!!l,t.setAttribute("display",r?"inline":"none")),!l)return;const{roll:d}=c,h=(m,b)=>l.map(({k:M,x:w,y:A,nx:g,ny:p})=>{const y=2*M*(1-M)*m+M*M*b;return w+g*y+" "+(A+p*y)}),u=(m,b,M,w)=>"M"+[...h(M,m),...h(w,b).reverse()].join("L")+"Z",f=.13*Math.sin(d*.6);n.setAttribute("d",u(-1,1,-.31,.31)),o.setAttribute("d",u(-.88,.63,-.26,.18)),s.setAttribute("d",u(-.52,.08,-.11+f,.07+f)),i.setAttribute("d",a.fire?"":u(-.86,-.86,-1.65+f,-1.33+f)+u(.9,.9,1.02+f,1.25+f))}}function Nl(e,t){if(e.kind!=="spin"||!t||t.u<=0||t.u>=1)return null;const n=Math.hypot(e.end[0]-e.start[0],e.end[1]-e.start[1]),o=Math.min(1,(1-t.u)*5),s=Math.min(t.u,165/n*o),i=17*Math.min(1,s*n/70);return[1,-1].map(r=>Array.from({length:25},(a,c)=>{const l=c/24,{x:d,y:h,angle:u}=Nn(e,t.u-s*(1-l)),f=t.roll*.45+l*s*n/62*Math.PI*2,m=r*i*Math.sqrt(l)*Math.sin(f);return[d-Math.sin(u)*m,h+Math.cos(u)*m]}))}function Hl(e){e.insertAdjacentHTML("beforebegin",`<g id="spinSwirl" display="none" fill="none" stroke-linecap="round" stroke-linejoin="round" pointer-events="none">
      <path stroke-width="3.4" opacity=".6"/><path stroke-width="4.2" opacity=".95"/>
    </g>`);const t=e.previousElementSibling,[n,o]=t.children;let s=!1;return(i,r)=>{const a=Nl(i,r);s!==!!a&&(s=!!a,t.setAttribute("display",s?"inline":"none")),a&&(n.setAttribute("stroke",i.golden?"#f69712":"#cdbdff"),o.setAttribute("stroke",i.golden?"#ffd33c":"#fff7dd"),a.forEach((c,l)=>[o,n][l].setAttribute("d","M"+c.map(d=>d.join(" ")).join("L"))))}}const ie=e=>document.getElementById(e);function Pl(){const e=ie("model"),t=ie("shuttle"),n=ie("shadow"),o=ie("surface"),s=ie("courtBounds").parentElement,i=s.nextElementSibling,r=document.createElementNS(o.namespaceURI,"g");o.insertBefore(r,s),r.append(s,i,ie("net"));const a=El(ie("guide"));ie("guide").insertAdjacentHTML("beforeend",`<g id="origin">
      <circle r="17" cx="2" cy="4" fill="#02131f" fill-opacity=".4"/>
      <circle r="15" stroke="#fff7dd" stroke-width="4"/>
    </g>`);const c=Rl(n),l=Cl(n),d=Hl(n),h=Ol(n),u=document.createElementNS(o.namespaceURI,"svg"),f=document.createElementNS(o.namespaceURI,"g");u.id="flightLayer",u.setAttribute("aria-hidden","true"),u.append(f),e.before(u),f.append(ie("guide"),ie("jokerTargets"),n),f.append(ie("comet"),ie("goldTrail"),ie("spinSwirl"),ie("smashFire"),t),t.firstElementChild.setAttribute("href","#nacre"),t.classList.remove("whiteBird"),u.insertAdjacentHTML("afterbegin",`<defs>
    <radialGradient id="contactShadow">
      <stop stop-color="#02131f"/>
      <stop offset=".54" stop-color="#02131f" stop-opacity=".85"/>
      <stop offset="1" stop-color="#02131f" stop-opacity="0"/>
    </radialGradient>
  </defs>`),n.setAttribute("fill","url(#contactShadow)");let m,b,M,w;const A=()=>{m&&g(...m,b)},g=Ml(e,t,o,A,vl);function p(T,R,O){for(const S of["under","flight","direction","target"])ie(S).style.display=O?"":"none";if(O){const S=O.from.endsWith("Left")?"#1949ce":"#c73335",C=T.curve?Zt(T,.67):null;Ll(T.start,T.end,R.u,S,!0,R.path,C),a(null)}else a(T,R.u);ie("guide").style.display="",Dt(ie("origin"),...T.start),ie("origin").style.fill="var(--player"+T.player+")"}function y(T,R){M=null;const O=T.kind==="calledOut",S=O?T.challenged:T.failedService??T,C=!!S.start;if(e.style.visibility=t.style.visibility=n.style.visibility=C?"visible":"hidden",ie("jokerTargets").setAttribute("display","none"),r.removeAttribute("transform"),!C){c(S),l(S),d(S),h(S),m=null,ie("guide").style.display="none",S.kind==="joker"&&Oo(S.receiver);return}const k=Io(S,O?1:R),{x:P,y:H,altitude:V,seen:B,shake:D}=k,G=Math.sign(S.end[0]-S.start[0]);D&&Dt(r,G*D,D*.55),Dt(n,P+5+V*9,H+10+V*8,k.angle),n.setAttribute("rx",34-4*V),n.setAttribute("ry",14+4*V),n.setAttribute("opacity",.55-.28*V),m=[B.x,B.y,B.angle+k.tumble,.22+V*1.32,k.roll,k.pitch],A(),p(S,k,!1),c(S,k),l(S,k),d(S,k),h(S,k)}function v(T,R,O=1,S){if(!(O===1&&M===T&&w===R))y(Xt(T,R),O),O===1&&(M=T,w=R);else if(ie("jokerTargets").setAttribute("display","none"),!(S!=null&&S.from)&&(S==null?void 0:S.move)!=="joker"){const k=Xt(T,R);k.start?p(k,Io(k,1),!1):(ie("guide").style.display="none",k.kind==="joker"&&Oo(R))}if(S!=null&&S.from){const k=Xt(S,1-R);p(k,Io(k,1),S)}else(S==null?void 0:S.move)==="joker"&&(ie("guide").style.display="none",Oo(1-R))}function x(){u.setAttribute("viewBox",o.ownerSVGElement.getAttribute("viewBox")),f.setAttribute("transform",o.getAttribute("transform")),b=o.getScreenCTM(),A()}return{show:v,paint:y,resize:x}}function Co(e,t,n=0){const o=t.multiply(e.getScreenCTM()).translate(0,n);return{x:o.e,y:o.f,scale:Math.hypot(o.a,o.b),angle:Math.atan2(o.b,o.a)*180/Math.PI}}function Fl({hand:e,court:t,ready:n,preview:o,drop:s,cardSprite:i,reduced:r}){const a=e.ownerSVGElement,c=document.getElementById("cardMotion");let l=null,d=null,h=0,u=!1;function f(g){if(g.pointerId!==(l==null?void 0:l.pointer))return;const{clientX:p,clientY:y}=g;if(!l.paint){if(Math.hypot(p-l.x,y-l.y)<8)return;u=!0,l.paint=i(l.id),l.node.classList.add("carried"),a.classList.add("dragging")}const v=new DOMPoint(p,y).matrixTransform(l.inverse),{left:x,right:T,top:R,bottom:O}=l.bounds,S=p>=x&&p<=T&&y>=R&&y<=O,{start:C,origin:k,touch:P}=l,H=aa(C,v.x-k.x,v.y-k.y,P,r());l.frame=H,l.paint(H.pose,H.lift),l.over!==S&&(l.over=S,a.classList.toggle("overCourt",S),o(l.id,S))}function m(){if(!l)return;const{node:g,pointer:p,paint:y}=l;y&&(d=l),l=null,g.hasPointerCapture(p)&&g.releasePointerCapture(p),y&&(a.classList.remove("dragging","overCourt"),o(null))}function b(){m(),d&&(cancelAnimationFrame(h),h=0,c.replaceChildren(),d.node.classList.remove("carried"),d=null)}function M(g){const p=d&&!h?{id:d.id,...d.frame,dragged:!0}:null;if(b(),p||!g||r())return p;const y=e.querySelector(`[data-id="${g}"] .lift`);return y&&{id:g,pose:Co(y,a.getScreenCTM().inverse()),dragged:!1}}function w(){if(!d||h)return;if(r())return b();const{paint:g,frame:p,home:y}=d,v=performance.now(),x=Math.hypot(p.pose.x-y.x,p.pose.y-y.y),T=155+Math.min(120,x*.18);function R(O){const S=(O-v)/T;if(S>=1)return b();const C=la(p.pose,y,p.lift,S);g(C.pose,C.lift),h=requestAnimationFrame(R)}h=requestAnimationFrame(R)}window.addEventListener("pointerdown",()=>{h&&b(),u=!1},!0),window.addEventListener("click",g=>{u&&g.detail&&(g.preventDefault(),g.stopPropagation(),u=!1)},!0),e.addEventListener("pointerdown",g=>{const p=g.target.closest(".handCard.playable");if(!p||!g.isPrimary||g.button!==0||l||d||!n())return;const y=a.getScreenCTM().inverse(),{clientX:v,clientY:x,pointerId:T}=g;l={node:p,pointer:T,x:v,y:x,inverse:y,id:Number(p.dataset.id),width:innerWidth,height:innerHeight,bounds:t.getBoundingClientRect(),origin:new DOMPoint(v,x).matrixTransform(y),start:Co(p.querySelector(".lift"),y),home:Co(p,y,-21),touch:g.pointerType==="touch"},p.setPointerCapture(T)}),e.addEventListener("pointermove",f),e.addEventListener("pointerup",g=>{if((l==null?void 0:l.pointer)===g.pointerId){if(innerWidth!==l.width||innerHeight!==l.height)return b();f(g),m(),d&&(d.over&&n()?s(d.id):w())}});const A=g=>{g.pointerId===(l==null?void 0:l.pointer)&&b()};return e.addEventListener("pointercancel",A),e.addEventListener("lostpointercapture",A),window.addEventListener("keydown",()=>{h&&b()}),window.addEventListener("blur",b),document.addEventListener("visibilitychange",b),{cancel:b,take:M,restore:w,active:()=>!!(l!=null&&l.paint)}}function Vl(e,t){var i;const n=se[t][0].move==="winPoint",o=n?fs(e):On(e,t),s=!n&&((i=o[0])!=null&&i.from)?fo(e):void 0;return{faces:o,isBonus:n,bonus:s}}function Gi(e,t,n){if(!n||fo(e)!==void 0)return;const o=On(e,t);if(o.length===1&&o[0].from)return o[0]}function Bl(e,t){return t.type==="draw"&&e.draws===2}function hn(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const Zo=2160;function Dl(e,t,n,o,s){const i=o*Zo,r=hn(s?o/.34:i/420),a=hn(s?(o-.61)/.39:(i-1820)/(Zo-1820)),c=Math.max(0,Math.min(1,(i-600)/900)),l=(h,u,f)=>h*(1-r)+u*(r-a)+f*a,d=Math.sin(Math.PI*o);return{pose:{x:l(e.x,n.x,t.x),y:l(e.y,n.y,t.y)-16*d,angle:l(e.angle,-3+3*hn((o-.32)/.36),t.angle),scale:l(e.scale,.62,t.scale)*(1+.06*d)},lift:r-a,flip:s?0:c+.04*Math.sin(2*Math.PI*c)}}const He=e=>document.getElementById(e),$n=(e,t,n)=>e+(t-e)*n,Yn=e=>Math.min(1,Math.max(0,e));function ct(e){return e=Yn(e),e*e*(3-2*e)}function jn(e,t,n){return{x:$n(e.x,t.x,n),y:$n(e.y,t.y,n),angle:$n(e.angle,t.angle,n),scale:$n(e.scale,t.scale,n)}}function ft(e,{x:t,y:n,angle:o,scale:s}){e.setAttribute("transform",`translate(${t} ${n}) rotate(${o}) scale(${s})`)}function $l(e,t="cardBack"){const n=document.createElementNS("http://www.w3.org/2000/svg","g");n.innerHTML=`<rect x="-180" y="-257" width="360" height="520" rx="15" fill="#0b2228"/>
    <g><use href="#${t}" transform="scale(1.73 1.715)"/>${e?'<use x="-180" y="-257" href="#face-'+e+'"/>':""}</g>`,He("cardMotion").append(n);const[o,s]=n.children,[i,r]=s.children;return(a,c,l=1)=>{ft(n,a);const d=Math.max(.018,Math.abs(Math.cos(l*Math.PI))),h=Math.sin(l*Math.PI)*5;s.setAttribute("transform",`skewY(${h}) scale(${d} 1)`),i.style.display=l<.5?"":"none",r&&(r.style.display=l<.5?"none":""),o.setAttribute("transform",`translate(${c*13} ${14+c*31}) scale(${d} 1)`),o.setAttribute("opacity",.38-c*.18)}}const Yo=.18;function jl(e){const t=(e==null?void 0:e.sprite)??$l,n=(e==null?void 0:e.slide)??ft,o=He("hand"),s=He("rivalHand");let i,r,a;function c(p){i=p,e==null||e.resize(i);const{left:y,right:v,narrow:x}=i;ft(He("previous"),y),ft(He("deck"),v),He("stackTop").setAttribute("transform",x?"translate(-120 0) rotate(5) scale(.34)":"translate(0 -14) rotate(6) scale(.66)"),r&&m(r),h(),b(a)}function l(p,y){const{narrow:v,baseHeight:x,boardWidth:T,trayTop:R}=i;if(v||y>10){const P=x-R-(i.tall?104:v?75:60),H=v?1165:T-94;let V=0,B=y;for(let U=1;U<=y;U++){const J=Math.ceil(y/U),W=Math.min(H/(J*392),P/(U*590));if(W>V&&(V=W,B=J),P/(U*590)<=V)break}const D=Math.floor(p/B),G=Math.min(B,y-D*B);return{x:800+(p%B-(G-1)/2)*V*392,y:R+P/2+(D-(Math.ceil(y/B)-1)/2)*V*590,angle:0,scale:V}}const O=x-R,S=Math.min((O-92)/520,(T-94)/(y*392),.595),C=S*397,k=p-(y-1)/2;return{x:800+k*C,y:R+(O-45)/2+k*k*.93,angle:k*(y>8?.57:1.04),scale:S}}function d(p,y){const{header:v,headerTop:x=140,boardWidth:T,tall:R,narrow:O}=i,S=R?T-108:O?T-718:T-902,C=Math.min(R?(v-x-16)/545:.19,S/(y*345)),k=p-(y-1)/2,P=Math.min(C*405,(S-380*C)/Math.max(1,y-1)),H=k*Math.min(1,9/Math.max(1,y-1));return{x:800+k*P,y:(R?(v+x)/2:64)-H*H*.39,angle:-H*1.35,scale:C}}function h(p=s.children.length,y=s.children.length,v=1){const x=p===y?ft:n;Array.from(s.children).forEach((T,R)=>{const O=d(R+Math.max(0,p-y),p);x(T,jn(O,d(R,y),v))})}function u(p){s.children.length!==p&&(s.innerHTML='<g><use href="#backClub" transform="scale(1.73 1.715)"/></g>'.repeat(p),s.setAttribute("aria-label",`Main de l’ordinateur · ${p} cartes face cachée`),h())}function f(p,y){const{narrow:v,strip:x}=i,T=v?Math.min(.435,(x-20)/565):p?.399:.42;return{x:p?(y?44:-21)*T:0,y:(v?0:-14)-(y?T*18:0),angle:y?8:-3.5,scale:T}}function m(p){r=p;const y=He("bonusCard"),v=He("playedCard");y.style.display=p.winPoint?"":"none",p.winPoint&&(y.firstElementChild.setAttribute("href","#face-"+p.winPoint),ft(y,f(!0,!0))),v.firstElementChild.setAttribute("href","#face-"+p.id),ft(v,f(!!p.winPoint,!1)),He("prevName").setAttribute("font-size",Math.min(i.narrow?48:32,(i.narrow?830:345)/He("prevName").textContent.length))}function b(p=o.children.length){a=p,Array.from(o.children).forEach((y,v)=>ft(y,l(v,p)))}function M(p,y,v,x,T){for(const R of o.children){const O=Number(R.dataset.id),S=p.indexOf(O),C=y.indexOf(O);if(x===T&&S===C)continue;const k=l(S,x),P=l(C,T);n(R,e?e.handPose(k,P,v,C,y.length):jn(k,P,ct(v)))}}function w(){e==null||e.clear(),He("cardMotion").replaceChildren(),He("previousContents").style.removeProperty("opacity")}function A(p,y,v,x,T){const R=p.winPoint?[p.winPoint,p.id]:[p.id],O=R.map(S=>t(S,"backClub"));return S=>{He("previousContents").style.opacity=1-ct((S-.57)/.3);const C=ct((S-.18)/.7),k=s.children.length;x?h(k+O.length,k,C):M(y,v,(S-.18)/.7,y.length,a),O.forEach((P,H)=>{const{left:V}=i,B=f(R.length===2,R.length===2&&H===0),D={...B,x:V.x+B.x*V.scale,y:V.y+B.y*V.scale,scale:B.scale*V.scale},G=(T==null?void 0:T.id)===R[H],U=G?T.pose:x?d(H,k+O.length):l(y.indexOf(R[H]),y.length);!x&&!G&&(U.y-=21*U.scale);const J=R.length===2?Yo:0,W=Yn((S-J*H)/(1-J));if(e){const pe=e.placement(U,D,W,x,G&&T.dragged,T==null?void 0:T.lift);P(pe.pose,pe.lift,pe.flip);return}const K=ct(W/.89),X=Math.sin(K*Math.PI),ne=jn(U,D,K);ne.x-=(x?78:35)*X,ne.y-=(x?10:48)*X,ne.angle+=X*(x?-6:-9),ne.scale*=1+.17*X-.022*Math.sin(Math.PI*Yn((W-.86)/.14)),P(ne,X,x?ct((W-.08)/.54):1)})}}function g(p,y,v,x){const T=y.filter(O=>!p.includes(O)),R=v?Array.from({length:v},()=>t(void 0,"backClub")):T.map(O=>t(O));return O=>{const S=ct(O/.77),C=s.children.length+v;v?h(s.children.length,C,S):M(p,y,O/.77,a,y.length),R.forEach((k,P)=>{const{right:H,narrow:V}=i,B=V?{x:H.x-120*H.scale,y:H.y,angle:5,scale:.34*H.scale/1.73}:{x:H.x,y:H.y-14*H.scale,angle:6,scale:.66*H.scale/1.73},D=v?d(s.children.length+P,C):l(y.indexOf(T[P]),y.length),G=R.length>1?.23:0,U=Yn((O-P*G)/(1-G*(R.length-1)));if(x){const X=x(B,D,U);k(X.pose,X.lift,v?0:X.flip);return}const J=ct(U),W=Math.sin(J*Math.PI),K=jn(B,D,J);K.x+=W*(v?38:-66),K.y-=W*24,K.scale*=1+.16*W,K.angle+=W*(v?5:-9),k(K,W,v?0:ct((U-.15)/.58))})}}return{configure:c,show:m,showRival:u,arrange:b,place:A,deal:g,clear:w}}const _l=""+new URL("attack-C7Mxm5pC.wav",import.meta.url).href,Gl=""+new URL("clear-CwqDZkqV.wav",import.meta.url).href,ql=""+new URL("draw-CvH1HXtO.wav",import.meta.url).href,zl=""+new URL("flat-BV18q6uY.wav",import.meta.url).href,Ul=""+new URL("long-DquXi2VH.wav",import.meta.url).href,Wl=""+new URL("net-CJX-tmeU.wav",import.meta.url).href,Ql=""+new URL("overhead-DCTd96jn.wav",import.meta.url).href,Zl=""+new URL("place-C7oXp1j4.wav",import.meta.url).href,Yl=""+new URL("service-fault-BNGZosH2.mp3",import.meta.url).href,Xl=""+new URL("service-B8uMALgr.wav",import.meta.url).href,Jl=""+new URL("slice-a-69DaCR1K.wav",import.meta.url).href,Kl=""+new URL("slice-b-BBPG65Td.wav",import.meta.url).href,ec=""+new URL("slide-nm37FZ3Y.wav",import.meta.url).href,tc=""+new URL("smash-DRW9Lvzn.wav",import.meta.url).href,nc=""+new URL("touch-A21cUdSv.wav",import.meta.url).href;function oc(e,t,n){const o=n?4.7:2.1;for(let s=0;s<e.length;s++){const i=e[s]*o,r=Math.abs(i)-.43;t[s]=r<=0?i:Math.sign(i)*(.43-.4*Math.expm1(-r/.4))}}function sc(e,t){let n=7521,o=0,s=0,i=0;for(let r=0;r<e.length;r++){const a=r/e.length,c=r/t;n=Math.imul(n,1664525)+1013904223>>>0;const l=n/2147483648-1,d=Math.exp(-(((a-.39)/.19)**2));s+=(1-Math.exp(-2*Math.PI*(940+3200*d)/t))*(l-s),o+=(1-Math.exp(-2*Math.PI*355/t))*(s-o),i+=(1-Math.exp(-2*Math.PI*102/t))*(o-i);const h=Math.sin(2*Math.PI*(148*c-96*c*c))*Math.exp(-12*c),u=(s-o)*.48+(o-i)*2.4+i*1.7;e[r]=Math.tanh(u+h)*Math.sin(Math.PI*a)**2*(1.2-a)}}function ic(e,t,n=!1){return t?0:Math.min(100,Math.max(0,e))*.00185*(n?.68:1)}function rc(e,t){const n={play:1,set:1.4,over:1.65,moneytime:1.85}[t]??0;return Math.min(100,Math.max(0,e))*.0015*n}function ac(e){return qi(e,96,.022,.008)}function lc(e){return qi(e,22,.25,.08)}function qi(e,t,n,o){const s=t*e.sampleRate,i=Math.min(Math.round(n*e.sampleRate),e.length-s);if(i<=0)return{start:0,end:e.duration};const r=Math.min(i,Math.round(o*e.sampleRate));for(let a=0;a<e.numberOfChannels;a++){const c=e.getChannelData(a);for(let l=i-r;l<i;l++){const d=(i-l-1)/r;c[s+l]=c[s+l]*d+c[l]*(1-d)}}return{start:i/e.sampleRate,end:(s+i)/e.sampleRate}}function cc(e,t,n){let o=3405;const s=2*Math.PI;for(let i=0;i<e.length;i++){const r=i/t,a=s*r;o=Math.imul(o,1664525)+1013904223>>>0;const c=(o/2147483648-1)*.6*Math.exp(-530*r),l=.14*Math.sin(a*2482)+.12*Math.sin(a*2517+.2),d=.16*Math.sin(a*4163)+.09*Math.sin(a*6588),h=.41*Math.sin(a*287)+.29*Math.sin(a*758),u=Math.exp(-(n?15:83)*r),f=c+h*(n?.25:1)*Math.exp(-140*r);e[i]=.75*(1-Math.exp(-4e3*r))*(f+u*(l+d*Math.exp(-34*r)))}}const dc=.37;function uc(e,t){function n(o,s,i,r){const a=Math.round(o*t),c=Math.round((o+s)*t)-a;for(let l=0;l<c;l++){const d=l/t,h=d/s,u=(1-Math.exp(-d*180))**2*(1-h)**3,f=2*Math.PI*i*(d+.011*(1-Math.exp(-d*41))),m=Math.sin(f)+.38*Math.sin(1.43*f+.8),b=.45*Math.sin(2.18*f-.55)+.23*Math.sin(3.21*f);e[a+l]+=r*u*(m+(1-h)*b)}}n(0,.19,53,.84),n(.205,.165,68,.61)}const fc=""+new URL("club-hall-DZXuNbqW.mp3",import.meta.url).href;let Ot,Tn,No,Je,Ln=0;function hc(e,t){Ot=e,Tn=Ot.createGain(),Tn.gain.value=0,Tn.connect(t),ws()}function pc(e,t){const n=rc(e,t);n!==Ln&&(Ln=n,ws())}function ws(){if(Ot){if(Je){const e=Ln?.24:document.hidden?.01:.075;Tn.gain.setTargetAtTime(Ln,Ot.currentTime,e);return}!Ln||No||(No=fetch(fc,{priority:"low"}).then(e=>e.arrayBuffer()).then(e=>Ot.decodeAudioData(e)).then(e=>{const{start:t,end:n}=lc(e);Je=Ot.createBufferSource(),Je.buffer=e,Je.loop=!0,Je.loopStart=t,Je.loopEnd=n,Je.connect(Tn),Je.start(Ot.currentTime,t),ws()}).catch(()=>{No=null,Je=null}))}}const mc=""+new URL("courtside-cards-BAVjKO4C.mp3",import.meta.url).href;let Fe,Xn,Pt,It,Ho,Jn,dt,Xo=0,zi=!1,io=!1;function nn(){if(!Fe)return;const e=document.hidden?0:ic(Xo,zi,io);if(Xn.gain.setTargetAtTime(e,Fe.currentTime,Xo&&!document.hidden?.09:.012),!e||dt)return;if(!Jn)return Ui();dt=Fe.createBufferSource();const{start:t,end:n}=ac(Jn);dt.buffer=Jn,dt.loopStart=t,dt.loopEnd=n,dt.loop=!0,dt.connect(Pt),dt.start(Fe.currentTime)}function Ui(){!Fe||Ho||(Ho=fetch(mc,{priority:"low"}).then(e=>e.arrayBuffer()).then(e=>Fe.decodeAudioData(e)).then(e=>{Jn=e,nn()}).catch(()=>{Ho=null}))}function gc(e,t){Fe=e,Pt=Fe.createGain(),Xn=Fe.createGain(),Xn.gain.value=0,It=Fe.createBiquadFilter(),It.type="lowpass",It.Q.value=-3,It.frequency.value=io?820:2e4,Pt.connect(It).connect(Xn).connect(t),document.addEventListener("visibilitychange",nn),nn()}function Wi(e){Xo=e,nn()}function Qi(e){zi=e,nn()}function yc(e){io!==e&&(io=e,It&&It.frequency.setTargetAtTime(e?820:2e4,Fe.currentTime,e?.13:.22),nn())}function bc(e){if(!Pt)return;const t=Fe.currentTime;Pt.gain.cancelScheduledValues(t),Pt.gain.setTargetAtTime(e?.32:.63,t,.006),Pt.gain.setTargetAtTime(1,t+(e?.21:.12),.15)}let Yt;function vc(){if(window.AudioContext)return Yt??(Yt=new AudioContext),Yt.state==="suspended"&&Yt.resume(),Yt}let _n;function wc(e,t){if(!_n){_n=e.createBuffer(1,Math.round(e.sampleRate*.16),e.sampleRate);const i=_n.getChannelData(0);let r=1933;for(let a=0;a<i.length;++a)r=Math.imul(1664525,r)+1013904223,i[a]=((r>>>0)/2147483648-1)*Math.sin(Math.PI*a/i.length)**2}const n=e.createBufferSource(),o=e.createBiquadFilter(),s=e.createGain();if(n.buffer=_n,o.type="bandpass",o.frequency.setValueAtTime(2400,e.currentTime),o.frequency.exponentialRampToValueAtTime(750,e.currentTime+.16),s.gain.value=.095,n.connect(o).connect(s),t&&e.createStereoPanner){n.playbackRate.value=t.rate;const i=e.createStereoPanner();i.pan.value=t.pan,s.connect(i).connect(e.destination)}else s.connect(e.destination);n.start(e.currentTime)}function ei(e,t){if(!Yt)return;const n=Yt;if(e==="paper")return wc(n,t);({hit:[740],click:[480],win:[554,740,988],lose:[370,294]})[e].forEach((s,i)=>{const r=n.currentTime+i*.108,a=n.createOscillator(),c=n.createGain();a.type=e==="hit"?"triangle":"sine",a.frequency.setValueAtTime(s,r),e==="hit"&&a.frequency.exponentialRampToValueAtTime(160,r+.078),c.gain.setValueAtTime(1e-4,r),c.gain.exponentialRampToValueAtTime(.12,r+.003),c.gain.exponentialRampToValueAtTime(1e-4,r+(e==="click"?.058:.22)),a.connect(c),c.connect(n.destination),a.start(r),a.stop(r+.24)})}const Mc=Object.assign({"./media/sounds/attack.wav":_l,"./media/sounds/clear.wav":Gl,"./media/sounds/draw.wav":ql,"./media/sounds/flat.wav":zl,"./media/sounds/long.wav":Ul,"./media/sounds/net.wav":Wl,"./media/sounds/overhead.wav":Ql,"./media/sounds/place.wav":Zl,"./media/sounds/service-fault.mp3":Yl,"./media/sounds/service.wav":Xl,"./media/sounds/slice-a.wav":Jl,"./media/sounds/slice-b.wav":Kl,"./media/sounds/slide.wav":ec,"./media/sounds/smash.wav":tc,"./media/sounds/touch.wav":nc}),Qe=new Map;let q,bt;function go(){const e=vc();if(!e||q)return;q=e,bt=q.createGain(),bt.connect(q.destination);const t=q.createBuffer(1,Math.round(q.sampleRate*dc),q.sampleRate);uc(t.getChannelData(0),q.sampleRate),Qe.set("heartbeat",t);const n=q.createBuffer(1,Math.round(q.sampleRate*.385),q.sampleRate);sc(n.getChannelData(0),q.sampleRate),Qe.set("smashAir",n);for(const[o,s]of Object.entries(Mc)){const i=o.split("/").pop().split(".")[0];fetch(s).then(r=>r.arrayBuffer()).then(r=>q.decodeAudioData(r)).then(r=>Lc(i,r)).catch(()=>{})}gc(q,bt),hc(q,bt)}function Tc(e){bt&&bt.gain.setTargetAtTime(e?0:1,q.currentTime,.006)}function Ut(e,t,n=1,o=0,s=o,i=0){if(!Qe.has(e))return;const r=q.createBufferSource(),a=q.createGain();if(r.buffer=Qe.get(e),r.playbackRate.value=n,a.gain.value=t,r.connect(a),q.createStereoPanner){const c=q.createStereoPanner();c.pan.setValueAtTime(o,q.currentTime),s!==o&&c.pan.linearRampToValueAtTime(s,q.currentTime+r.buffer.duration/n),a.connect(c).connect(bt)}else a.connect(bt);return i>0&&(a.gain.setValueAtTime(0,q.currentTime),a.gain.linearRampToValueAtTime(t,q.currentTime+.006)),r.start(q.currentTime,i),()=>{a.gain.setTargetAtTime(0,q.currentTime,.003),r.stop(q.currentTime+.018)}}function Lc(e,t){Qe.set(e,t);for(const n of["","power:"]){const o=n+e;if(!Ac.has(o))continue;const s=q.createBuffer(1,t.length,t.sampleRate);oc(t.getChannelData(0),s.getChannelData(0),n!==""),Qe.set(o,s)}}const Zi={short_serv:[.37,"touch","net"],long_serv:[.57,"service","long"],drive:[.66,"flat","attack"],attack:[.72,"attack","overhead"],rush:[.66,"overhead","flat"],smash:[.97,"power:smash","power:attack"],winningSmash:[1,"power:smash"],clear:[.76,"clear","long"],lob:[.59,"long","service"],lift:[.65,"service","clear"],defense:[.56,"flat","clear"],slice:[.53,"slice-a","slice-b"],drop:[.38,"net","touch"],netDrop:[.26,"touch","net"],spin:[.26,"touch","net"],block:[.43,"touch","flat"]},Ac=new Set(Object.values(Zi).flatMap(([,...e])=>e)),ti=new Map;function Sc(e){if(!q)return;const t=e==="flip",n=t?"token-air":"token-contact";if(!Qe.has(n)){const o=q.createBuffer(1,Math.round(q.sampleRate*(t?.47:.14)),q.sampleRate);cc(o.getChannelData(0),q.sampleRate,t),Qe.set(n,o)}Ut(n,e==="rock"?.085:t?.21:.26,e==="rock"?.92:1)}function xc(e,t){if(["flip","land","rock"].includes(e))return Sc(e);if(e==="serviceFault")return Ut("service-fault",.98,1,0,0,t);if(e==="racket"){const n=t.fire===2,o=n?"winningSmash":t.kind,[s,...i]=Zi[o],r=ti.get(o)??0;ti.set(o,(r+1)%i.length),bc(!!t.impact);const a=(t.start[0]-800)/1040;Ut(i[r],s,1,a),n&&Qe.has("smashAir")&&Ut("smashAir",.52,Qe.get("smashAir").duration*1e3/t.time,(t.start[0]-800)/700,(t.end[0]-800)/700);return}if(e==="heartbeat")return Ut("heartbeat",.39+.045*t,1+.009*t);if(e==="paper"||e==="draw"||e==="place"){const n=e==="paper"?"slide":e,o=e==="draw"?.4:e==="place"?.22:t?.14:.38,s=(t==null?void 0:t.pan)??(e==="draw"?.48:e==="place"?-.52:0);Ut(n,o,(t==null?void 0:t.rate)??1,s)||ei("paper",t);return}ei(e)}const Ec=`Frappes · Badminton klub Ljubljana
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
`,Rc=`three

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
`,kc=`Copyright 2020 Braille Institute of America, Inc. AtkinsonHyperlegible-Italic.ttf: Copyright 2020 Braille Institute of America, Inc. AtkinsonHyperlegible-Bold.ttf: Copyright 2020 Braille Institute of America, Inc. AtkinsonHyperlegible-BoldItalic.ttf: Copyright 2020 Braille Institute of America, Inc.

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
`,Oc=`Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-ThinItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-ExtraLight.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-ExtraLightItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-Light.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-LightItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-Regular.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-Italic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-Medium.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-MediumItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-SemiBold.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-SemiBoldItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-Bold.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-BoldItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-ExtraBold.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-ExtraBoldItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-Black.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-BlackItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow)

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
`,Ne=[{title:"Tournoi de Pamiers",rank:"Pamiers",level:"beginner",goal:5},{title:"Coupe régionale",rank:"Région",level:"intermediate",goal:8},{title:"Championnat national",rank:"National",level:"intermediate",goal:15},{title:"Open international",rank:"International",level:"expert",goal:15},{title:"Championnat du monde",rank:"Mondial",level:"expert",goal:15}],ni="badminton-career-v1";function Ic(e){let t=[],n=!0;function o(){try{const i=JSON.parse(e().getItem(ni)||"[]");Array.isArray(i)&&i.length<=Ne.length&&i.every(r=>r===0||r===1)&&i.length>t.length&&(t=i)}catch{n=!1}return{records:[...t],persistent:n}}function s(i,r){if(o(),!(r[0]!==2||![0,1].includes(r[1])||i!==t.length||i>=Ne.length)){t.push(r[1]);try{e().setItem(ni,JSON.stringify(t))}catch{n=!1}}}return{read:o,finish:s}}const Jo="badminton-match-v1",Yi=e=>Array.isArray(e)&&e.length===2,Po=(e,t)=>Yi(e)&&e.every(n=>Number.isInteger(n)&&n>=0&&n<=t);function Cc(e){var t,n,o;try{const s=JSON.parse(e().getItem(Jo));if(!s||!["solo","duo","career"].includes(s.mode)||!Object.hasOwn(Kt,s.difficulty))return null;const{game:i,round:r,elapsed:a}=s;if(!Number.isFinite(a)||a<0||!An.includes(i.goal)||s.mode==="career"&&(!Number.isInteger(r)||((t=Ne[r])==null?void 0:t.goal)!==i.goal)||!["rally","let","point","set","over"].includes(i.phase)||![0,1].includes(i.server)||![0,1].includes(i.turn)||!Yi(i.hands)||!i.hands.every(Array.isArray)||!Array.isArray(i.deck)||!Array.isArray(i.pile)||!Array.isArray(i.services)||(i.lets??(i.lets=[Vt,Vt]),!Po(i.lets,Vt)))return null;i.top.move==="netDrop"&&((n=se[i.top.id])!=null&&n.some(l=>l.move==="spin"&&l.from===i.top.from))&&(i.top.move="spin");const c=i.hands.flat().concat(i.deck,i.pile,i.services);return c.length!==53||new Set(c).size!==53||!c.every(l=>Number.isInteger(l)&&se[l])||!((o=se[i.top.id])!=null&&o.some(l=>l.move===i.top.move))||!Po(i.scores,Sn(i.goal))||!i.sets.every(l=>Po(l,Sn(i.goal)))||!i.history.length||!Array.isArray(i.history)?null:s}catch{return null}}function Xi(e,t){try{return t?e().setItem(Jo,JSON.stringify(t)):e().removeItem(Jo),!0}catch{return!1}}const Nc="modulepreload",Hc=function(e,t){return new URL(e,t).href},oi={},Pc=function(t,n,o){let s=Promise.resolve();if(n&&n.length>0){const r=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),c=(a==null?void 0:a.nonce)||(a==null?void 0:a.getAttribute("nonce"));s=Promise.allSettled(n.map(l=>{if(l=Hc(l,o),l in oi)return;oi[l]=!0;const d=l.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(!!o)for(let m=r.length-1;m>=0;m--){const b=r[m];if(b.href===l&&(!d||b.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${l}"]${h}`))return;const f=document.createElement("link");if(f.rel=d?"stylesheet":Nc,d||(f.as="script"),f.crossOrigin="",f.href=l,c&&f.setAttribute("nonce",c),document.head.appendChild(f),d)return new Promise((m,b)=>{f.addEventListener("load",m),f.addEventListener("error",()=>b(new Error(`Unable to preload CSS for ${l}`)))})}))}function i(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return s.then(r=>{for(const a of r||[])a.status==="rejected"&&i(a.reason);return t().catch(i)})},Rt=[{slug:"pamiers",city:"Pamiers",area:"Ariège · France",lat:43.116,lon:1.611,angle:17,elevation:28},{slug:"toulouse",city:"Toulouse",area:"Occitanie · France",lat:43.604,lon:1.444,angle:-14,elevation:28},{slug:"paris",city:"Paris",area:"Île-de-France · France",lat:48.857,lon:2.352,angle:19,elevation:43},{slug:"kuala-lumpur",city:"Kuala Lumpur",area:"Malaisie",lat:3.14,lon:101.69,angle:103,elevation:16},{slug:"tokyo",city:"Tokyo",area:"Japon",lat:35.68,lon:139.69,angle:128,elevation:24}],Gn=Math.PI/180;function Jc(e,t){const n=Math.cos(t*Gn);return[n*Math.sin(e*Gn),Math.sin(t*Gn),n*Math.cos(e*Gn)]}const Kc=(e,t)=>e+((t-e)%360+540)%360-180,Kn=e=>Rt.findIndex(({slug:t})=>e==="#"+t);function Fc({records:e,back:t,play:n,reduced:o,city:s=-1,hasSave:i=!1}){const r=document.createElement("dialog");r.id="tour",r.setAttribute("aria-label","Carte du monde · Carrière");const a=Math.min(e.length,Rt.length-1);r.innerHTML=`
 <div class="tourGrid">
 <div class="tourTop">
  <button class="tourReturn">${ce("next")} Solo</button>
  <div class="tourView" role="group" aria-label="Vue de la carte">
   <button>${ce("online")}Monde</button><button><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round"><path d="M2 21H22M4 20V10L9 5L14 10V20M14 13L20 9V20M8 21V15H11V21M9 10V12"/></svg>Ville</button>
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
    <button title="Recentrer" aria-label="Recentrer">${ce("target")}</button>
   </div>
 </div>
 <section class="tourEvent" aria-live="polite">
   <div class="tourInfo"><div class="tourPlace"></div><h3></h3><div class="tourLevel"></div></div>
   <button class="tourPlay"></button>
 </section>
 </div>`;const c=T=>r.querySelector(T),l=c("nav"),d=c(".tourPins"),h=c(".tourPlay");let u=s>=0?s:a,f=s>=0,m;function b(){const T=Kn(location.hash);T>=0?v(T,!0):location.hash==="#monde"&&v(a)}window.addEventListener("hashchange",b);const M=[],w=[];function A(){window.removeEventListener("hashchange",b),m==null||m.dispose(),r.close(),r.remove(),(location.hash==="#monde"||Kn(location.hash)>=0)&&history.replaceState(null,"",location.pathname+location.search)}function g(){A(),t()}const p=Array.from(r.querySelectorAll(".tourView button"));function y(T){f&&u===T&&T<=e.length&&(h.disabled=!1)}function v(T,R=!1){const O=R&&(!f||u!==T);delete h.dataset.confirmed,u=T,f=R;const S=Ne[T],C=Rt[T],k=T>e.length,P=T<e.length;r.dataset.scene=f?"town":"world";const H=f?"#"+C.slug:"#monde";location.protocol!=="file:"&&location.hash!==H&&(!location.hash||location.hash==="#monde"||Kn(location.hash)>=0)&&history.replaceState(null,"",H),p[1].title="Visiter "+C.city,p[0].setAttribute("aria-pressed",String(!f)),p[1].setAttribute("aria-pressed",String(f)),M.forEach((V,B)=>{V.setAttribute("aria-pressed",String(T===B)),w[B].classList.toggle("chosen",T===B)}),l.scrollWidth>l.clientWidth&&(l.scrollLeft=M[T].offsetLeft-(l.clientWidth-M[T].offsetWidth)/2),f?(c(".tourPlace").textContent=C.city+" · "+C.area,c("h3").textContent=S.title,c(".tourLevel").textContent=k?"Gagnez à "+Rt[T-1].city+" pour débloquer ce tournoi.":Kt[S.level].name+" · "+S.goal+" points · Deux sets gagnants",h.disabled=k||(O||!m)&&!r.classList.contains("noWebGL"),h.innerHTML=k?ce("lock")+"Verrouillé":(P?"Rejouer":"Jouer")+ce("play"),h.title=!k&&i?"Un nouveau match remplacera la partie locale en pause.":""):(c(".tourPlace").textContent="Étape "+(T+1)+" sur "+Rt.length,c("h3").textContent=C.city,c(".tourLevel").textContent=C.area,h.disabled=!1,h.textContent="Entrer",h.title="Visiter "+C.city),m==null||m.focus(u,f)}Rt.forEach(({city:T},R)=>{const O=R<e.length,S=R>e.length,C=document.createElement("button");C.className=O?"won":S?"locked":"available",C.innerHTML=`<i>${O?"✓":String(R+1).padStart(2,"0")}</i><span><b>${T}</b><small>${Ne[R].rank==="Pamiers"?"Club":Ne[R].rank}</small></span><strong>${S?ce("lock"):O?"2 – "+e[R]:ce("next")}</strong>`,C.onclick=()=>v(R,f||u===R),M.push(C),l.append(C);const k=document.createElement("button");k.className="worldPin"+(S?" locked":""),k.setAttribute("aria-label","Visiter "+T),k.innerHTML=`<span>${T}${ce("next")}</span><b>${S?ce("lock"):O?"✓":'<svg class="tourBird" viewBox="-45 -45 90 90"><use href="#nacre" transform="rotate(42)"/></svg>'}</b>`,k.hidden=!0,k.onclick=()=>v(R,!0),w.push(k),d.append(k)}),p[0].onclick=()=>v(u),p[1].onclick=()=>v(u,!0);const x=r.querySelectorAll(".tourCamera button");x[0].onclick=()=>m==null?void 0:m.changeZoom(1.2),x[1].onclick=()=>m==null?void 0:m.changeZoom(1/1.2),x[2].onclick=()=>m==null?void 0:m.focus(u,f),r.oncancel=T=>{T.preventDefault(),g()},c(".tourReturn").onclick=g,h.onclick=()=>{if(!f)return v(u,!0);if(!(u>e.length)){if(i&&!h.dataset.confirmed){h.dataset.confirmed="true",h.textContent="Remplacer la partie ?";return}n(u,A)}},document.body.append(r),r.showModal(),r.focus({preventScroll:!0}),v(u,f),Pc(async()=>{const{viewer:T}=await import("./viewer-Clp725OD.js");return{viewer:T}},__vite__mapDeps([0,1]),import.meta.url).then(({viewer:T})=>{r.open&&(m=T(c(".tourScene"),w,o,y),m.focus(u,f))}).catch(T=>{if(console.warn("Vue 3D indisponible",T),!r.open)return;r.classList.add("noWebGL"),y(u);const R=document.createElement("p");R.textContent="La 3D est indisponible sur cet appareil. Les tournois restent accessibles depuis la liste.",c(".tourScene").append(R)})}const Ji={violet:"Violet",red:"Rouge",blue:"Bleu",jade:"Jade"};function Ki(e){const t=Object.hasOwn(Ji,e)?e:"violet";return document.documentElement.dataset.theme=t,t}function Vc(e,t){const n=document.createElement("div");n.className="themePicker",n.setAttribute("role","group"),n.setAttribute("aria-label","Couleur du club");for(const[o,s]of Object.entries(Ji)){const i=document.createElement("button");i.type="button",i.dataset.theme=o,i.setAttribute("aria-pressed",String(o===e)),i.textContent=s,i.onclick=()=>{t(Ki(o));for(const r of n.children)r.setAttribute("aria-pressed",String(r===i))},n.append(i)}return n}const N=e=>document.getElementById(e);tl();const st=Pl(),er=Ta(),Ge=jl(er),z=N("modal"),re=N("stage"),mt=N("hand"),qt=N("content"),on=N("home");let Q=["Vous","Ordinateur"],qe="solo",ee=0,Ko=0,Le=0,ve=!0,ln=!1;const yo=Ic(()=>localStorage),Ft=()=>qe==="career";let vt=0;const Ms=()=>localStorage;let fe=Cc(Ms);function Hn(e=!1){ve||Se()||de()||L.phase==="over"&&e!==!0||(fe={mode:qe,difficulty:it,game:L,round:vt,color:Ko,elapsed:wo.elapsed()},Xi(Ms,fe))}window.addEventListener("pagehide",Hn);document.addEventListener("visibilitychange",()=>{document.hidden&&Hn()});const Se=()=>qe==="online",Ts=()=>Se()?Q[1]:"l’ordinateur",tr=()=>me()?Q[L.server]+" sert":L.server===0?"Vous servez":(Se()?Q[1]:"L’ordinateur")+" sert",me=()=>qe==="duo",de=()=>qe==="training",bo=()=>Ft()?"Carrière · "+Ne[vt].rank:Se()?"Duel en ligne":me()?"Duel local":de()?"Entraînement":"Solo · "+Kt[it].name,Ze=Bc();let es=Ki(Ze.theme);function Bc(){try{return JSON.parse(localStorage.getItem("badminton-options"))||{}}catch{return{}}}function Jt(){document.body.classList.toggle("still",Y),Y&&on.classList.remove("welcome");try{localStorage.setItem("badminton-options",JSON.stringify({theme:es,sound:ge,music:_t,musicVolume:ro,ambience:En,ambienceVolume:vo,quick:Rn,reduced:Y,difficulty:it}))}catch{}}function nr(e,t){return Number.isFinite(e)?Math.max(1,Math.min(100,e)):t}let L=ho(5,!0),it=Object.hasOwn(Kt,Ze.difficulty)?Ze.difficulty:"intermediate",ge=Ze.sound??!0,_t=Ze.music??!0,ro=nr(Ze.musicVolume,45),En=Ze.ambience??!0,vo=nr(Ze.ambienceVolume,20),Rn=Ze.quick??!0,Y=Ze.reduced??matchMedia("(prefers-reduced-motion: reduce)").matches,le="waiting",Ae=null,ht=0,or,bn,wo=Pi(),Z=null,Ve=null,oe=null,rt=0,ts=0;const Be=()=>!ve&&le==="ready"&&(!Se()||!tt.busy())&&L.phase==="rally"&&L.turn===ee,wt=()=>Be()&&!In(L).length,Me=(e,t)=>{if(ge)return xc(e,t)},Et=(e,t)=>N(e).setAttribute("transform",t);let ns=null;const os=Ga(re,dr),je=Fl({cardSprite:er.sprite,reduced:()=>Y,hand:mt,court:N("courtBounds"),ready:()=>Be()&&!z.open,drop:To,preview(e,t){if(Ae=e,Lt(),e===null)return;const n=Gi(L,e,Rn)?"jouer":"choisir";te(t?"Relâchez pour "+n:"Déposez la carte sur le terrain")}});function Ls(){var v;je.cancel();const e=innerWidth/innerHeight,t=e<1.12,n=e<.79,o=t?1240:Math.min(2400,Math.max(1550,e*1e3)),s=Math.min(2850,Math.max(1e3,o/e)),i=800-o/2,r=[i,0,o,s].join(" ");re.classList.toggle("compact",t),N("board").setAttribute("viewBox",r);const a=n?Math.min(392,Math.max(262,s*.15)):122,c=a+16,l=t?(o-84)/1128:Math.min((o-370)/1128,(s-302-c-18)/503),d=1128*l;or={x:800,y:c+l*248};const h=c+503*l+18;Et("headerBand",`translate(0 ${a-77})`),Et("surface",`translate(800 ${c}) scale(${l}) translate(-800 -129)`),Et("mat",`translate(0 ${h-652})`);const u=n?96:60,f=n?305:t?173:Math.min(o*.147,287),m=n?1.4:t?.84:.86,b=n?1.42:t?.91:1,M=1600-i-f;Et("score",`translate(${i+176*m+(n?24:34)} ${u-65*m}) scale(${m})`),Et("mark",`translate(${M-98*b} ${u-26*b}) scale(${b*.81})`),Et("tools",`translate(${M} ${u+31*b}) scale(${b*.94}) translate(-1420 -39)`),Et("prompt",`translate(800 ${s-(n?55:t?38:29)}) scale(${n?1.44:t?1.15:1})`);const w=(o-d)/2,A=d/2+Math.min(w/2,174),g=t?n?Math.min(290,s*.14):Math.min(176,(s-h)*.32):0,p=t?h+g/2+4:c+l*248,y=Math.min(1.04,w/225);Ge.configure({narrow:t,tall:n,boardWidth:o,baseHeight:s,header:a,headerTop:n?190:0,strip:g,trayTop:h+g,left:{x:t?310:800-A,y:p,angle:0,scale:t?1:y},right:{x:t?1143:800+A,y:p,angle:0,scale:t?n?1.23:.92:Math.min(1.09,w/205)}}),N("prevName").textContent&&sr(),(v=Z==null?void 0:Z.resize)==null||v.call(Z),st.resize(),le==="kickoff"&&os.place(L.server),oe!=null&&oe.render&&oe.render(Math.min(1,oe.elapsed/oe.ms))}function Dc(e){const t=document.createElementNS(mt.namespaceURI,"g");t.dataset.id=e,t.setAttribute("role","button"),t.classList.add("handCard","button"),t.innerHTML=`<rect x="-180" y="-257" width="360" height="514" fill="transparent"/>
    <g class="lift"><g transform="translate(-180 -257)">
      <rect class="edge" x="-5" y="-5" width="370" height="527" rx="22"/>
      <use href="#face-${e}"/>
      <rect class="shade" width="360" height="514" rx="20"/>
      <rect class="glint" width="360" height="514" rx="20" fill="url(#varnish)"/>
    </g></g>`;let n;const o=()=>{Be()&&!z.open&&!je.active()&&Ae!==e&&(Ae=e,Lt())},s=()=>{n=null,Ae===e&&!je.active()&&(Ae=null,Lt())};return t.addEventListener("mouseenter",o),t.addEventListener("mouseleave",s),t.addEventListener("focus",o),t.addEventListener("blur",s),t.onpointermove=i=>{if(Y||je.active()||i.pointerType!=="mouse")return;n??(n=t.getBoundingClientRect());const r=4*((i.clientX-n.x)/n.width-.5);t.style.setProperty("--tip",Math.max(-2,Math.min(2,r))+"deg")},t.onclick=()=>To(e),t}function $c(e,t){const n=Be();for(const o of Array.from(mt.children))e.includes(Number(o.dataset.id))||o.remove();e.forEach((o,s)=>{let i=mt.children[s];Number(i==null?void 0:i.dataset.id)!==o&&(i=mt.querySelector(`[data-id="${o}"]`)??Dc(o),mt.insertBefore(i,mt.children[s]??null));const r=se[o][0].move==="winPoint",a=n&&(r?fs(L):On(L,o)).length>0;i.classList.toggle("playable",a),i.classList.toggle("muted",!a);const c=a?r?"à associer à un coup technique":"jouable":"indisponible";i.setAttribute("aria-label",`${s+1} · ${xn(o)}, ${c}`),i.setAttribute("tabindex",n?0:-1)}),Ge.arrange(t)}function sr(){const e=N("prevName").textContent,t=re.classList.contains("compact");N("prevName").setAttribute("font-size",Math.min(t?43:27,(t?755:258)/e.length))}function jc({top:e=L.top,handIds:t=L.hands[ee],slots:n=t.length,rivalCount:o=L.hands[1-ee].length,stock:s=L.deck.length,scores:i=L.scores}={}){const r=de()||le==="point"?"":Ni(i,L.goal),a=tn(L)-1,c=po(le==="point"?L.sets:L.sets.slice(0,a));re.dataset.match=r,re.toggleAttribute("data-extra",!de()&&Math.min(...i)>=L.goal-1),N("score").classList.toggle("practice",de());const l=de()?"":"Set "+(a+1)+". Sets gagnés "+c.join(" à ")+".";N("board").setAttribute("aria-label",`${Q[0]} ${i[0]}, ${Q[1]} ${i[1]}. ${bo()}. ${l} ${vs(r,Q,c,L.goal)}`.trim()),i.forEach((u,f)=>{const m=N("name"+f);m.textContent=Q[f],m.setAttribute("font-size",Se()&&f===1?Math.min(27,245/Q[f].length):27),N("sets"+f).textContent=c[f],N("score"+f).textContent=u}),N("goal").textContent=de()?Le+1:L.goal,N("goal").nextElementSibling.textContent=de()?" / 3":" PTS";const d=nt(e);N("prevName").textContent=d,Ge.show(e),Ge.showRival(o),N("rivalHand").setAttribute("aria-label",Q[1-ee]+" · "+o+" cartes face cachée"),sr();const h=e.to?_e[e.to]:e.move==="joker"?"Mi-court":"Spéciale";N("arrival").textContent=h,N("arrival").setAttribute("font-size",h.length>13?18:21),N("previous").setAttribute("aria-label","Dernier coup, "+d+", "+h),N("pileCount").textContent=(wt()?"PIOCHER":"PIOCHE")+" · "+s,N("deck").classList.toggle("available",wt()),N("deck").setAttribute("aria-label",wt()?"Piocher":"Voir la pioche"),$c(t,n)}function te(e,t=!1){const n=N("prompt");if(N("status").textContent=e.toUpperCase(),n.classList.toggle("button",t),t)n.setAttribute("role","button"),n.setAttribute("tabindex","0"),n.setAttribute("aria-label",e);else for(const o of["role","tabindex","aria-label"])n.removeAttribute(o);N("announce").textContent!==e&&(N("announce").textContent=e)}function Lt(){var t;if(!Be()||z.open)return;const e=Ae===null?null:On(L,Ae)[0];if(st.show(L.top,L.turn,1,e),wt()){const n=hs(L),o=n+(n===1?" essai restant":" essais restants"),s=(t=L.lets)!=null&&t[ee]?"Dernier essai avant Let":"Dernière chance";te("Piocher · "+(L.draws===2?s:o),!0)}else an(L.top)?te(nt(L.top)+" · Jouez Challenge OUT"):L.top.move==="joker"&&Ae===null?te("Joker · Repartez du mi-court gauche ou droit"):Ae!==null&&se[Ae][0].move==="winPoint"?te(fs(L).length?"Associez Point gagnant à votre coup":"Aucun coup technique à associer"):te(e?nt(e)+(e.to?" → "+_e[e.to]:""):Ae!==null?"Cette carte ne répond pas au coup":de()?ot[Le].hint:me()?Q[ee]+" · "+(ee?"Camp droit":"Camp gauche")+" · À vous de jouer":"Jouez une carte dorée par clic ou glisser-déposer")}let ao;function Pn(){const e=z.open&&!["card","bonus"].includes(z.dataset.view),t=le!=="moneytime"&&["calledOut","serveOut"].includes(L.top.move),n=!ve&&!de()&&!e&&!t&&!["opening","waiting","handoff","challenge"].includes(le)&&!re.classList.contains("lastDraw"),o=ge&&En&&!document.hidden&&(n||ao),s=le==="point"&&["set","over"].includes(L.phase),i=le==="moneytime"?"moneytime":s?L.phase:"play";pc(o?vo:0,n?i:"play")}function sn(){clearTimeout(ao),ao=null}function cn(){sn(),Pn();const e=!ve&&!de()&&!document.hidden&&!["opening","kickoff","point","moneytime","handoff","waiting"].includes(le)&&(!z.open||["card","bonus"].includes(z.dataset.view));wo.run(e),yc(!ve&&!!re.dataset.match)}document.addEventListener("visibilitychange",cn);function ue(e,t){le=e,re.dataset.phase=e,re.classList.remove("lastDraw"),re.classList.toggle("flight",le==="flight"),re.classList.toggle("interactive",le==="ready"),Ae=null,jc(t),cn()}function ir(){return oe&&!ve&&(!z.open||z.hasAttribute("data-set"))}function Ce(e,t,n){cancelAnimationFrame(rt),oe={ms:e,elapsed:0,done:t,render:n},As()}function As(){cancelAnimationFrame(rt),ir()&&(ts=performance.now(),rt=requestAnimationFrame(rr))}function rr(e){var n;if(!ir())return;oe.elapsed+=Math.max(0,Math.min(100,e-ts)),Y&&oe.render&&(oe.elapsed=oe.ms),ts=e;const t=Math.min(1,oe.elapsed/oe.ms);if((n=oe.render)==null||n.call(oe,t),t<1)rt=requestAnimationFrame(rr);else{const o=oe.done;oe=null,o()}}function si(){if(de()||!rl(L.scores,L.goal))return Gt(!0);ue("moneytime"),te(""),Z=ba(re,L.scores,Y,()=>{Z=null,ue("point"),Gt(!0)}),Ce(Z.ms,Z.finish,Z.render)}function rn(e=!1){if(de()&&L.turn===1){ue("point"),te("");const n=yl(Le,L.top);Me(n?"win":"click"),Ce(Y?30:350,()=>Zc(n));return}const t=$a(L,Q);if(t){ue("point"),te(""),t.lost=!me()&&t.side===0,Z=_a(re,t,Me,Y,()=>{Z=null,t.kind==="let"?Gt(!0):si()}),Ce(Z.ms,Z.finish,Z.render);return}L.phase!=="rally"?(ue("point"),te(me()?"Point pour "+Q[L.server]:L.server===0?"Point pour vous":"Point pour "+Ts()),e||Me(me()||L.server===0?"win":"lose"),Ce(Y?50:680,si)):me()&&L.turn!==ee?Vn():Se()&&L.turn===1?(ue("opponent"),te(L.draws?Q[1]+" pioche…":"Au tour de "+Q[1])):!me()&&L.turn===1?(ue("opponent"),te(L.draws?"L’ordinateur pioche…":"Au tour de l’ordinateur"),Ce(L.draws?Bt.draw:Y?Bt.still:Bt.think,()=>at(Kr(L,Ft()?Ne[vt].level:it)))):(ue("ready"),Lt())}function Ss(){if(!Ve)return;const e=Ve.finish();return Ve=null,Qi(!1),e}function ar(){if(!Ve||z.open)return;cancelAnimationFrame(rt);const e=oe.done;oe=null,e()}function lr(e){const t=1-L.turn,n=e.move==="short_serv"||e.move==="long_serv";return t===ee&&!n?e.winPoint!==void 0?nt(e):"":Q[t]+" · "+nt(e)+(e.to?" → "+_e[e.to]:"")}function cr(e){if(!za(L,de()))return e();st.show(L.top,L.turn,0),ue("kickoff"),te(tr()+" · Appuyez sur Jouer"),ns=e,os.place(L.server),os.focus()}function dr(){if(le!=="kickoff"||ve||z.open)return;Me("click");const e=ns;ns=null,e()}function Mo(e=rn,t,n){const o=le==="kickoff"?Bt.launch:Bt.serve;ue("flight",t);const s=L.top,i=Xt(s,L.turn,n),r=h=>st.paint(i,h),a=i.kind==="serveOut",c=a||i.kind==="calledOut";if(c&&!Y){a||r(1),te("");const h=a?n.move:i.challenged.kind;if(Ve=Qa(re,nt(n),h,Me,ar,i.kind),Ve){Qi(!0),Ce(Ve.ms,()=>{const u=Ss();a&&r(1),e(u)},Ve.render);return}}const l=()=>{i.start?Me("racket",i):c||Me("click")};if(!i.ms||Y){l(),r(1),e();return}te(lr(s)),r(0);const d=()=>{l(),Ce(i.ms,e,r)};s.move==="short_serv"||s.move==="long_serv"?Ce(o,d):d()}function ss(e,t,n){t(0),Ce(e,()=>{Ge.clear(),n()},t)}function ur(){bn==null||bn(),bn=void 0}function _c(e,t,n){re.classList.add("lastDraw"),Pn(),te(n?"Dernière pioche de "+Ts():"Dernière pioche");const o=Ge.deal(e,t,n,(r,a,c)=>Dl(r,a,or,c,!!n)),s=n?.18:.25;let i=!1;ss(n?980:Zo,r=>{o(r),!i&&r>=s&&r<.4&&(i=!0,bn=Me("heartbeat",0))},()=>{ur(),rn()})}function at(e){if(Se())return tt.send(e);fr(e,$o(L,e))}function fr(e,t){const n=L;if(t===n)return;const o=je.take(n.turn===ee?e.card:void 0);if(ye(!1),L=t,Hn(!0),n.phase==="set"){hr();return}const s=n.hands[ee],i=L.hands[ee],r=s.filter(x=>i.includes(x)),a=e.type==="play"?i.length:r.length,c=i.length-r.length,l=e.type==="play"?e.winPoint?2:1:0,d=n.turn!==ee&&e.type!=="next"?Math.max(0,L.hands[1-ee].length-n.hands[1-ee].length+l):0,h=L.hands[1-ee].length-d,u={handIds:r,slots:a,rivalCount:h,stock:e.type==="next"?L.deck.length:n.deck.length,scores:n.scores};function f(x=!1){if(Y||!(c||d)){rn(x);return}if(ue("drawing",{handIds:r,slots:a,rivalCount:h,scores:n.scores}),L.top.move!=="serveOut"&&Me("draw"),Bl(n,e)){_c(r,i,d);return}te(d?(Se()?Q[1]:"L’ordinateur")+" pioche…":"");const T=(e.type==="draw"?550:d?310:425)+(c+d-1)*130;ss(T,Ge.deal(r,i,d),()=>rn(x))}if(me()&&e.type==="next"&&L.turn!==ee){Vn(!0,n.scores);return}if(e.type==="draw"){Y&&Me("click"),f();return}function m(){Mo(f,u,n.top)}if(Y||e.type==="next"){m();return}const b=L.top.move==="calledOut"||L.top.move==="serveOut";ue("placing",{...u,top:n.top}),te(""),Me("paper"),st.show(n.top,n.turn,1);const M=n.turn!==ee,w=M?Bt.place:o!=null&&o.dragged?365:540,A=b?600:w+(L.top.winPoint?110:0),g=Ge.place(L.top,s,r,M,o),p=(1-Yo)*vn,y=L.top.winPoint?[p,Yo+p]:[vn];let v=0;ss(A,x=>{g(x),v<y.length&&x>=y[v]&&(v++,Me("place",{rate:v===1&&y.length===2?1.16:1}))},()=>{if(!b&&M){ue("flight",u),te(lr(L.top)),Ce(Bt.read,m);return}if(!b||Y)return m();ue("challenge",u),Oi(L.top.move),Ce(L.top.move==="serveOut"?770:1050,m)})}function At(e,t=qe,n=0,o=it,s){if(t==="training")return lo(gl(n),t,n);Mi({duo:t==="duo",reduced:Y,cue:Me},(i,r,a)=>{s==null||s(),t==="career"?vt=n:(it=o,Jt()),lo(ho(e,!1,i),t,0,void 0,!1,0,a)})}function lo(e,t,n,o,s=!1,i=0,r=0){if(Ss(),oe=null,cancelAnimationFrame(rt),Ge.clear(),ye(!1),qe=t,Le=n,ee=0,Ko=r===1?1:0,document.documentElement.dataset.colors=Ko?"orange":"violet",Q=me()?["Joueur 1","Joueur 2"]:["Vous","Ordinateur"],o&&(Q[1]=o.seat?o.host:o.guest),L=e,wo=Pi(i),wr(),Hn(),s)return ue("waiting",me()?{handIds:[]}:void 0),L.top.move!=="calledOut"?st.show(L.top,L.turn):st.paint({kind:"waiting"},1),o!=null&&o.accepted?Lr():me()&&L.phase==="rally"?Vn():L.phase==="rally"?rn():(ue("point",me()?{handIds:[]}:void 0),Gt());if(de())return Qc();hr()}function hr(){const e=()=>{Z=null,me()?Vn(!0):cr(Mo)};if(Y)return e();st.show(L.top,L.turn,0),ue("opening",me()?{handIds:[]}:{}),me()&&(mt.innerHTML="<g></g>".repeat(L.hands[ee].length),Ge.arrange()),te("");const t=L.sets.length?L.sets.length===1?"Deuxième set":"Set décisif":"";Z=va(re,L.top.id,Me,e,t),Ce(Z.ms,Z.finish,Z.render)}function To(e){if(!Be()||z.open||!L.hands[ee].includes(e))return;const t=Gi(L,e,Rn);t?at(jt(t)):Gc(e)}function pr(){Be()&&(wt()?at({type:"draw"}):Ae!==null&&To(Ae))}function he(e,t,n){var o;cancelAnimationFrame(rt),Ve==null||Ve.silence(),e!=="card"&&e!=="bonus"&&je.cancel(),ur(),(o=N("pointCards"))==null||o.remove(),z.dataset.view=e,z.toggleAttribute("data-set",e==="point"&&L.phase==="set"),z.toggleAttribute("data-final",e==="point"&&L.phase==="over"),N("modalName").textContent=t,N("close").hidden=["point","handoff","brief","result","gift"].includes(e),N("enlarge").hidden=!n,n&&N("largeFace").setAttribute("href","#face-"+n),qt.replaceChildren(),z.open||z.showModal(),z.scrollTop=0,cn()}function ye(e=!0){var t,n,o;z.open&&(z.close(),e&&je.restore(),sn(),ve&&Pn(),(t=N("pointCards"))==null||t.remove(),(o=(n=z.querySelector("section")).getAnimations)==null||o.call(n).forEach(s=>s.cancel()),e&&!ve&&(cn(),Ae=null,Be()&&Lt(),As()))}function I(e,t,n=qt){const o=document.createElement(e);return o.textContent=t,n.appendChild(o),o}function j(e,t,n="confirm",o=qt){const s=I("button",e,o);return s.className=n,s.onclick=t,s}function mr(e){return _e[e.from]+" → "+_e[e.to]}function ii(e,t){he("bonus","Jouer Point gagnant ?",t);const n=I("p","");n.className="selectedShot",I("strong",kn[e.move],n),I("span",mr(e),n),I("p","Seul un Challenge OUT peut contrer un coup gagnant.").className="hint",j("Oui, jouer les deux cartes",()=>at(jt(e,t))),j("Non, garder Point gagnant",()=>at(jt(e)),"sub"),z.focus({preventScroll:!0})}function Gc(e){var r;const{faces:t,isBonus:n,bonus:o}=Vl(L,e);if(t.length===1&&o!==void 0)return ii(t[0],o);const[s]=se[e];he("card",xn(e),e),s.from&&an(L.top)?I("p","Seul un Challenge OUT déjà en main peut contrer ce coup."):s.from?I("p","Réception · "+(L.top.to?_e[L.top.to]:"Mi-court au choix")):I("p",uo[s.move]);const i=t.map(a=>{const c=n?e:void 0,d=j("",()=>o!==void 0?ii(a,o):at(jt(a,c)),"choice");return I("strong",(o!==void 0?"Choisir":"Jouer")+" · "+$t(a.move,a.from,c),d),a.from&&(d.dataset.color=a.from.endsWith("Left")?"blue":"red",I("span",mr(a),d)),d});t.length||(I("p",wt()?"Aucun retour possible dans votre main. Piochez pour continuer.":n?"Vous n’avez aucun coup technique valable à associer.":"Cette carte ne permet pas de répondre à ce coup.").className="hint",wt()?j("Piocher",()=>at({type:"draw"})):j("Retour à la main",()=>ye(),"sub")),(r=i[0])==null||r.focus({preventScroll:!0})}function Gt(e=!1){const t=L.server===0,n=L.phase==="over",o=L.phase==="set",s=L.phase==="let",i=po(L.sets);let r=t?"Point pour vous !":"Point pour "+Ts();n&&!Se()&&!de()&&(fe=null,Xi(Ms,null)),n&&(r=t?"Victoire !":"Défaite");const a=n&&t&&Ft()&&vt===Ne.length-1;if(N("modalName").classList.toggle("worldTitle",a),n&&Ft()&&(yo.finish(vt,i),a&&(r="Champion du monde !")),me()){const u=Q[L.server];r=n?u+" gagne !":"Point pour le "+u.toLowerCase()}const c=o&&ma(L.sets.length,Q[L.server],L.scores,L.server);if(o&&(r=t&&!me()?"Point gagné !":"Point gagné par "+c.who),s&&(r="Let, point à rejouer"),he("point",r),!n){const u=Ni(L.scores,L.goal),f=I("div","");f.className="nextServe",u&&I("strong",vs(u,Q,i,L.goal),f),f.append(tr()+(s?" de nouveau.":o?" au début du prochain set.":" au prochain échange."))}const l=()=>{Z=null,at({type:"next"})};let d;const h=()=>{St(!1),Os()};if(o||(n?Se()?(d=j("Revanche",tt.rematch),d.setAttribute("aria-live","polite"),tt.final(d,Q[1])):Ft()?d=t?j(a?"Voir mon palmarès":"Étape suivante",h):j("Retenter cette étape",()=>Mr(vt)):d=j("Revanche",()=>At(L.goal)):d=j(s?"Rejouer l’échange":"Échange suivant",l)),n){const u=I("div","");u.className="finalActions",Se()?j("Voir les matchs",()=>tt.leave(!0),"sub",u):Ft()?t||j("Mon parcours",h,"sub",u):j("Changer de format",()=>br(!0),"sub",u),j("Menu principal",()=>Se()?tt.leave():St(!1),"sub",u)}if(sl(z,nl(L,Q),Q,n?i:L.scores,s?void 0:L.server,e===!0&&!Y,n?{...Hi(L.history),breakdown:ll(L.history),time:wo.display(),mode:bo(),goal:L.goal,sets:L.sets}:null),!o)return d.focus({preventScroll:!0});Ce(3200,()=>{ye(!1),te(""),Z=ga(re,c,Me,l,Y),Ce(Z.ms,Z.finish,Z.render)})}function qc(){if(le==="placing"||le==="drawing")return;const e=L.top;he("last",nt(e),e.id),I("p",Q[1-L.turn]+" · "+(e.from?_e[e.from]+" → "+_e[e.to]:kn[e.move])),e.winPoint!==void 0?I("p","Carte Point gagnant ajoutée. Seule la carte Challenge OUT peut contrer ce coup."):e.from?I("p","Retours possibles selon la zone · "+ds[e.move].map(t=>Bo[t].toLowerCase()).join(", ")+"."):I("p",uo[e.move]),j("Retour au match",()=>ye()),j("Historique",gr,"sub")}function zc(){if(!(le==="placing"||le==="drawing")){if(wt()){at({type:"draw"});return}he("pile","Pioche"),I("p",L.deck.length+" cartes en réserve. Les quatre services circulent dans un paquet séparé."),I("p","Vous pouvez piocher quand aucune carte de votre main ne permet de répondre. Vous avez alors jusqu’à trois essais."),L.lets&&!de()&&I("p","Let restant dans ce set · "+Q.map((e,t)=>e+" "+L.lets[t]).join(" · ")),j("Retour au match",()=>ye())}}function gr(){he("log","Historique");const e=I("ol","");e.className="history";for(const t of L.history.slice().reverse()){const n=t.move==="point"?"Set "+t.set+" · "+t.score:t.move==="draw"?"Pioche":t.move==="let"?"Let · échange rejoué":$t(t.move,t.from,t.winPoint)+(t.zone?" · "+_e[t.zone]:""),o=I("li","",e);I("b",Q[t.player],o),I("span",n,o)}j("Retour au match",()=>ye())}function Mt(e=0){ht=(e+kt.length)%kt.length;const t=kt[ht],n=se[t];he("gallery",xn(t),t),I("p","Carte "+(ht+1)+" sur "+kt.length);for(const i of n)if(i.from){const r=I("p",nt(i)+" · "+_e[i.from]+" → "+_e[i.to]);r.className="printRow "+(i.from.endsWith("Left")?"blue":"red")}else I("p",uo[i.move]);const o=I("div","");o.className="pages",j("← Précédente",()=>Mt(ht-1),"sub",o),j("Suivante →",()=>Mt(ht+1),"sub",o);const s=I("select","");s.setAttribute("aria-label","Aller à la carte"),kt.forEach((i,r)=>{const a=I("option",r+1+" · "+xn(i),s);a.value=r}),s.value=ht,s.onchange=()=>Mt(Number(s.value))}function xs(){he("help","Comment jouer"),I("p","En solo et en ligne, vous êtes à gauche. En duel local, le joueur 1 est à gauche et le joueur 2 à droite. Sur la carte, suivez les pointillés du pion jusqu’au volant blanc."),I("p","Survolez une carte dorée pour voir la cible. Cliquez dessus ou glissez-la sur le terrain. Un coup simple se joue directement par défaut. Vous confirmez les cartes spéciales, les combinaisons et les coups à plusieurs trajectoires possibles."),I("p","Sans retour possible, piochez jusqu’à trois fois. Si vous restez bloqué, votre Let annule l’échange et on le rejoue sans marquer de point. Vous avez un seul Let par set. Ensuite, c’est une faute et votre adversaire marque."),I("p","Gagnez deux sets de 5, 8 ou 15 points. Il faut deux points d’avance. Le score maximum est de 10–9 en 5 points, 15–14 en 8 points et 21–20 en 15 points. Le vainqueur du set sert en premier après une nouvelle distribution."),I("p","Pour jouer un slice gagnant, choisissez Slice puis « Oui, jouer les deux cartes ». Seul un Challenge OUT déjà en main peut le contrer.");const e=I("details","");I("summary","Cartes spéciales",e);for(const[s,i]of Object.entries(uo)){const r=I("p","",e);I("b",kn[s]+" · ",r),r.append(i)}const t=I("details","");I("summary","Service et pioche",t),I("p","Avant le match, choisissez la face violette ou orange du jeton. En duel, le joueur 1 choisit. Si la face choisie apparaît, vous servez, sinon votre adversaire sert. Le service est automatique. Ensuite, le gagnant de l’échange sert. Le service part à droite si son score est pair, à gauche s’il est impair. Les quatre cartes de service ont leur propre pioche.",t),I("p","Après un coup, le jeu complète votre main uniquement si elle passe sous sept cartes. Sans retour possible, piochez jusqu’à trois fois, même avec dix cartes ou plus. Arrêtez dès que vous pouvez jouer.",t),I("p","Vous gardez toutes vos cartes en main d’un échange à l’autre. Si vous terminez avec neuf cartes, vous reprenez avec neuf. Seules les cartes jouées retournent sous leurs pioches respectives.",t);const n=I("details","");I("summary","Table des retours",n);for(const[s,i]of Object.entries(ds))I("p",Bo[s]+" → "+i.map(r=>Bo[r]).join(", "),n);I("p","Touches 1 à 9 puis 0 pour les cartes. Espace pour passer la distribution, piocher ou poursuivre. Échap pour la pause. Pour retrouver le menu, mettez le jeu en pause au moment de choisir une carte.").className="hint";const o=I("details","");I("summary","Licences",o),I("pre",[Rc.split(`
react
`)[0],kc,Oc,bl,Ec].join(`
`),o),j(ve?"Retour au menu":"Retour au match",()=>ye()),j("Voir les 53 cartes",()=>Mt(),"sub")}function eo(e,t,n,o=qt){const s=I("label",e,o),i=I("input","",s);return i.type="checkbox",i.checked=t,i.onchange=()=>n(i.checked),i}function yr(e){if(e!=="solo")return n=>At(n,e);const t=cl(qt,it);return n=>At(n,e,0,t())}function br(e=!1){he("formats","Nouvelle partie"),e?N("close").hidden=!0:I("p","Choisissez la durée du match. La partie en cours sera remplacée.");const t=yr(qe),n=I("div","");n.className="pages";for(const o of An)j(o+" points",()=>t(o),"sub",n);j("Annuler",e?Gt:Es,"sub")}function Es(){he("pause","Temps mort"),I("p",de()?ot[Le].title:bo()+" · Set "+tn(L)+" · "+L.goal+" points"),de()||qt.append(Ci(Q,[...L.sets.slice(0,tn(L)-1),L.scores])),vr(),j("Reprendre",()=>ye());const e=I("div","");if(e.className="pages",j("Historique",gr,"sub",e),j("Collection",()=>Mt(),"sub",e),Se()){j("Aide",xs,"sub",e),j("Quitter le match",()=>{he("quit","Quitter le match ?"),I("p","La partie se terminera aussi pour "+Q[1]+"."),j("Reprendre",()=>ye()),j("Confirmer le départ",()=>tt.leave(),"sub")},"sub");return}de()?j("Recommencer le défi",()=>At(5,qe,Le),"sub"):Be()&&!Ft()&&j("Nouvelle partie",()=>br(),"sub"),Be()&&j("Menu principal",()=>St(!0),"sub")}function Rs(){if(!["point","gift","handoff","brief","result"].includes(z.dataset.view)){if(z.dataset.view==="formats"&&L.phase==="over"){Gt();return}ye()}}z.addEventListener("cancel",e=>{e.preventDefault(),Rs()});z.addEventListener("click",e=>{e.target===z&&Rs()});N("close").onclick=Rs;N("info").onclick=xs;N("pause").onclick=Es;N("deck").onclick=zc;N("previous").onclick=qc;N("prompt").onclick=pr;N("audio").onclick=()=>{ks()};document.addEventListener("pointerdown",e=>{var t,n;ge&&!((n=(t=e.target).closest)!=null&&n.call(t,"#premiere"))&&go()});window.addEventListener("keydown",e=>{var t,n,o,s;if(!((n=(t=e.target).closest)!=null&&n.call(t,"#duelChat, #chatSwitch, #tour, #premiere"))&&!(e.altKey||e.metaKey||e.ctrlKey||e.repeat)){if(Se()&&tt.busy()){e.preventDefault();return}if(ge&&go(),z.open){z.dataset.view==="gallery"&&!e.target.matches("select")&&(e.key==="ArrowRight"&&Mt(ht+1),e.key==="ArrowLeft"&&Mt(ht-1));return}if(!ve){if(je.active()){e.key==="Escape"&&(e.preventDefault(),je.cancel());return}if(Ve&&e.key===" "){e.preventDefault(),ar();return}if(Z){(e.key==="Escape"||e.key===" ")&&(e.preventDefault(),cancelAnimationFrame(rt),oe=null,Z.finish());return}if(e.key==="Escape"){e.preventDefault(),Es();return}if((e.key===" "||e.key==="Enter")&&e.target.matches("[role=button]")){e.preventDefault(),(s=(o=e.target).onclick)==null||s.call(o);return}if(le==="kickoff"&&(e.key===" "||e.key==="Enter")){e.preventDefault(),dr();return}if(Be()&&(e.key===" "&&(e.preventDefault(),pr()),/^\d$/.test(e.key))){const i=L.hands[ee][(Number(e.key)||10)-1];i&&To(i)}}}});function ri(e,t,n,o,s){const i=I("div","");i.className="musicSetting";const r=(h,u)=>{s(h,u),Fn(),Jt()},a=eo(t,o,h=>r(h),i);a.id=e+"Enabled";const c=I("div","",i);c.className="musicVolume";const l=I("input","",c);l.type="range",l.id=e+"Volume",l.min=0,l.max=100,l.setAttribute("aria-label",n);const d=I("output","",c);d.id=e+"Percent",d.setAttribute("for",l.id),l.oninput=()=>r(l.valueAsNumber>0,l.valueAsNumber)}function vr(){qt.append(Vc(es,e=>{es=e,Jt()})),eo("Son du jeu",ge,ks),ri("music","Musique d’ambiance","Volume de la musique",_t,(e,t)=>{_t=e,t&&(ro=t)}),ri("ambience","Ambiance du gymnase","Volume du gymnase",En,(e,t)=>{En=e,t&&(vo=t),sn(),e&&(ao=setTimeout(()=>{sn(),Pn()},2800))}),Fn(),eo("Jouer les coups simples en un clic",Rn,e=>{Rn=e,Jt()}),eo("Réduire les animations",Y,e=>{Y=e,Jt()})}function ai(e,t,n){const o=N(e+"Enabled");if(!o)return;const s=N(e+"Volume");o.disabled=s.disabled=!ge,o.checked=t,s.value=t?n:0,N(e+"Percent").textContent=s.value+" %"}function Fn(){Wi(ge&&_t?ro:0),ge||sn(),Pn(),ai("music",_t,ro),ai("ambience",En,vo);for(const e of["music","audio"])N(e).setAttribute("aria-pressed",String(ge)),N(e).setAttribute("aria-label",ge?"Couper le son":"Activer le son");N("music").firstElementChild.innerHTML=ce(ge?"volume":"mute")}function ks(){ge=!ge,Tc(!ge),Fn(),Jt(),ge&&(go(),Me("click"))}function wr(){ve=!1,ln=!1,on.classList.remove("welcome"),on.hidden=!0,re.inert=!1,re.removeAttribute("aria-hidden"),Ls()}function St(e){e&&Hn(),cancelAnimationFrame(rt),ln=e,ve=!0,cn(),ye(!1),Ae=null,re.inert=!0,re.setAttribute("aria-hidden","true"),on.hidden=!1;const t=!!(e||fe);if(N("resumeGame").hidden=!t,N("solo").classList.toggle("primary",!t),N("resumeGame").classList.toggle("primary",t),!e&&fe){const n=fe.mode==="duo"?"Duel local":fe.mode==="career"?Ne[fe.round].title:"Solo";N("resumeGame").querySelector("small").textContent=n+" · Set "+tn(fe.game)+" · "+fe.game.scores.join(" – ")}e?(N("resumeGame").querySelector("small").textContent=de()?ot[Le].title:bo()+" · Set "+tn(L)+" · "+L.scores.join(" – "),N("resumeGame").focus({preventScroll:!0})):(oe=null,Ge.clear())}function Uc(){if(!ln&&fe)return it=fe.difficulty,vt=fe.round,lo(fe.game,fe.mode,0,null,!0,fe.elapsed,fe.color);wr(),me()&&le==="ready"?Vn():Be()?Lt():As(),cn()}function Lo(){he("solo","Jouer en solo");const{records:e,persistent:t}=yo.read(),n=e.length===0?"De Pamiers au Mondial":e.length===Ne.length?"Champion du monde":e.length+" / "+Ne.length+" titres remportés";function o(a,c,l){const d=j("",l,"soloChoice");d.setAttribute("aria-label",a);const h=I("span","",d);h.className="soloArt",h.setAttribute("aria-hidden","true");const u=I("span","",d);return I("strong",a,u),I("small",c,u),I("i","",d).innerHTML=ce("next"),h}const s=o("Mode carrière",n,()=>Os()),i=I("img","",s);i.src=Ii,i.alt="";const r=o("Jouer contre l’ordinateur","Niveau et format au choix",()=>Tr("solo"));r.innerHTML=`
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
    </svg>`,t||(I("p","Progression conservée dans cet onglet uniquement.").className="hint")}function Os(e=-1){ye(!1),Fc({records:yo.read().records,back:Lo,play:Mr,reduced:Y,city:e,hasSave:!!(ln||fe)})}function Mr(e,t){e>yo.read().records.length||!Ne[e]||At(Ne[e].goal,"career",e,it,t)}function Tr(e){he("start",e==="solo"?"Match libre":"Duel local"),e==="duo"&&I("p","Joueur 1 à gauche, joueur 2 à droite. Passez-vous l’écran entre les tours, les mains seront masquées.");const t=yr(e);I("strong","Deux sets gagnants").className="modeNote";for(const[n,o]of An.entries()){const s=["Match express","Match club","Match classique"][n],i=j("",()=>t(o),n===0?"pickSize confirm":"pickSize sub");I("b",s,i),I("span",o+" points",i)}e==="solo"&&(I("p","Premier service au tirage au sort. Deux points d’écart pour gagner. Score maximum 10–9, 15–14 ou 21–20 selon le format.").className="hint"),(ln||fe)&&(I("p","Un nouveau match remplacera la partie en pause.").className="hint"),e==="solo"&&j("Retour",Lo,"sub soloBack")}function Vn(e=!1,t=L.scores){ee=L.turn,ue("handoff",{handIds:[],rivalCount:0,scores:t}),te(""),he("handoff",Q[ee]),re.dataset.match&&(I("strong",vs(re.dataset.match,Q,po(L.sets),L.goal)).className="modeNote"),I("p","Passez l’écran au joueur "+(ee+1)+". Votre camp est à "+(ee?"droite.":"gauche.")),j("Voir ma main",()=>{ye(!1),e?cr(()=>Mo(rn,{scores:t})):(ue("ready"),Lt())}).focus({preventScroll:!0})}function Wc(){he("training","Entraînement"),I("p","Trois situations du jeu papier. Trouvez le bon coup pour réussir chaque défi."),ot.forEach(({title:e},t)=>{const n=j("",()=>At(5,"training",t),t?"pickSize sub":"pickSize confirm");I("b",e,n),I("span","Défi "+(t+1),n)}),ln&&(I("p","Un défi remplacera la partie en pause.").className="hint")}function Qc(){ue("brief"),te(""),st.show(L.top,L.turn,0),he("brief",ot[Le].title),I("div","Défi "+(Le+1)+" sur 3").className="modeNote",I("p",ot[Le].task),j("À moi de jouer",()=>{ye(!1),Mo()}).focus({preventScroll:!0}),j("Menu principal",()=>St(!1),"sub")}function Zc(e){he("result",e?"Bien joué !":"Encore un essai ?"),I("div","Défi "+(Le+1)+" sur 3").className="modeNote",I("p",e?ot[Le].answer:ot[Le].task),e?Le<2?j("Défi suivant",()=>At(5,qe,Le+1)):j("Jouer en solo",()=>{St(!1),Lo()}):j("Réessayer",()=>At(5,qe,Le)),j("Menu principal",()=>St(!1),"sub")}function Lr(){ye(!1),ue("between"),te("En attente de "+Q[1]+"…")}const tt=ml({toss(e,t,n,o){return Mi({online:e,reduced:Y,cue:Me,choose:t,leave:n},(s,i)=>o(i))},begin(e,t){lo(e.game,"online",0,e,t,0,Go(e))},canSync:()=>!ve&&Se()&&!z.open&&!Z&&["ready","opponent","between"].includes(le),apply:fr,wait:Lr,retry(){le==="point"&&!z.open?Gt():z.open||(je.cancel(),Lt())},exit(){ve||(Z==null||Z.finish(!0),Z=null,Ss(),je.cancel(),St(!1))}});N("solo").onclick=Lo;N("duo").onclick=()=>Tr("duo");N("training").onclick=Wc;N("collection").onclick=()=>Mt(13);N("help").onclick=xs;N("openWorkshop").onclick=()=>{he("workshop","Modifier ma copie"),I("p","1. Télécharge le projet et décompresse le fichier ZIP sur ton ordinateur.");const e=I("a","Télécharger le projet");e.className="download",e.href="https://github.com/fliiwyk/badminton-card-game/archive/refs/heads/atelier.zip",e.target="_blank",e.rel="noopener noreferrer",I("p","2. Ouvre le dossier dans ton assistant de programmation. Colle cette consigne, puis explique ton idée.");const t=j("Copier la consigne pour mon IA",async()=>{try{await navigator.clipboard.writeText(Ns.trim()),t.textContent="Consigne copiée"}catch{const n=I("textarea",Ns.trim());n.readOnly=!0,n.setAttribute("aria-label","Consigne à copier"),t.replaceWith(n),n.focus(),n.select()}},"sub");I("p","Tes essais restent sur ton ordinateur. Si tu es collaborateur, un envoi sur la branche atelier publie tes changements ici après les tests. Voir ATELIER.md.").className="hint"};N("music").onclick=ks;N("resumeGame").onclick=Uc;N("prefs").onclick=()=>{he("settings","Réglages"),vr(),j("Revoir la cinématique",()=>{ye(),co(null,!0)},"sub"),j("Terminé",()=>ye())};window.addEventListener("resize",Ls);Ls();St(!1);Fn();tt.init();function Ar(){const e=Kn(location.hash);ve&&(location.hash==="#monde"||e>=0)&&!document.querySelector("#tour,#club[open],#toss[open],#modal[data-view=gift][open]")&&Os(e)}Ar();window.addEventListener("hashchange",Ar);document.body.classList.toggle("still",Y);function is(){Y||on.classList.add("welcome")}function co(e,t=!1){on.classList.remove("welcome"),sn(),Wi(0),fl({gift:e,audible:ge&&_t,manual:t,onGesture:ge?go:null,onPlaying:ge&&_t?Ui:null,finish(){Fn(),is()}})}function Yc(){if(!ve||document.querySelector("dialog[open]"))return;const e=N("keepsake");if(e){let o=function(s){if(t.movie&&(!Y||s))return co(t,s);he("gift",t.title),I("p",[t.message,t.signoff].filter(Boolean).join(`

`)),j("Découvrir le jeu",()=>{ye(),is();try{sessionStorage.setItem("bc-unwrapped","1")}catch{}}).focus({preventScroll:!0})};const t=JSON.parse(e.textContent),n=N("letter");if(n.hidden=!1,n.querySelector("span").textContent=t.title,n.onclick=()=>o(!!t.movie&&!Y),!Qs(!0)&&!location.hash)return o(!1)}if(location.hash==="#intro"||!e&&!fe&&!location.hash&&!Y&&!Qs(!1))return co(null);is()}Yc();window.addEventListener("hashchange",()=>{location.hash==="#intro"&&ve&&!document.querySelector("dialog[open]")&&co(null)});export{Kc as c,Jc as d,Gn as r,Rt as s};
