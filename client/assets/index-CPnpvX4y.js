const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./viewer-BBrxqoao.js","./three-BhQXMwNY.js"])))=>i.map(i=>d[i]);
import{S as Jo,P as Ks,G as Ko,M as Ne,a as es,V as pt,E as ei,C as No,I as dr,O as ur,b as Mt,T as fr,c as Jn,L as hr,d as ts,B as pr,F as As,D as ti,e as mr,R as gr,f as yr,g as br,h as ni,i as oi,H as si,j as $n,W as ii,k as vr,m as wr,l as Mr,n as Tr}from"./three-BhQXMwNY.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function n(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function o(s){if(s.ep)return;s.ep=!0;const i=n(s);fetch(s.href,i)}})();const Ss=`Je souhaite essayer une modification dans ma copie de BadmintonCard. Lis ATELIER.md et AGENTS.md. Travaille uniquement dans ce dossier. Conserve une copie de départ et mes changements précédents. Vérifie que le jeu démarre, puis demande-moi quelle idée je veux essayer. Après mes indications, applique seulement la modification demandée. Lance les tests et ouvre l’atelier local pour que je puisse jouer. Explique-moi comment revenir en arrière. Ne publie rien et ne modifie aucun dépôt distant.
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
`,xr=""+new URL("grain-DU9pqaDB.png",import.meta.url).href,Rr=""+new URL("bird-5P7l3XEl.webp",import.meta.url).href;class ri{constructor(t,n,o=!1){this.isPlayable=!1,this.id=t,this.type=n,this.isPlayable=o}getId(){return this.id}getType(){return this.type}setId(t){this.id=t}setType(t){this.type=t}toJSON(){return{id:this.id,type:this.type,isPlayable:this.isPlayable,class:"Card"}}}const ns={short_serv:["drive","block","lob","attack"],long_serv:["clear","drop","slice","smash"],drop:["netDrop","spin","lift","rush","drive"],netDrop:["netDrop","spin","lift","rush","drive"],spin:["netDrop","spin","lift","rush"],lift:["clear","drop","slice","smash"],lob:["clear","drop","slice","smash"],drive:["drive","block","lob","attack","defense","drop"],block:["netDrop","spin","lift","rush"],clear:["clear","slice","smash","drop"],slice:["netDrop","spin","lift","drive"],smash:["defense","block","lob","lift"],rush:["block","lob","lift","defense","drive"],attack:["block","lob","lift","defense","drive"],defense:["clear","drop","slice","smash"]};function Ho(e,t){const n=ns[e];return(n==null?void 0:n.includes(t))??!1}class _ extends ri{constructor(t,n,o,s,i,r,a,c,l){super(t,n,o),this.first_position=s,this.second_position=i,this.first_target=r,this.second_target=a,this.first_shot=c,this.second_shot=l}canPlayOnTechnical(t){const n=t.current_shot??"";return this.first_position===t.target&&Ho(n,this.first_shot)||this.second_position===t.target&&Ho(n,this.second_shot)}getfirstPosition(){return this.first_position}getsecondPosition(){return this.second_position}getfirstTarget(){return this.first_target}getsecondTarget(){return this.second_target}getfirstShot(){return this.first_shot}getsecondShot(){return this.second_shot}getCurrentShot(){return this.current_shot??""}setCurrentShot(t){this.current_shot=t}setfirstPosition(t){this.first_position=t}setsecondPosition(t){this.second_position=t}setfirstTarget(t){this.first_target=t}setsecondTarget(t){this.second_target=t}setfirstShot(t){this.first_shot=t}setsecondShot(t){this.second_shot=t}setWinningShot(t){this.current_shot=t}toJSON(){return{id:this.id,type:this.type,isPlayable:this.isPlayable,class:"TechnicalShot",first_position:this.first_position,second_position:this.second_position,first_target:this.first_target,second_target:this.second_target,first_shot:this.first_shot,second_shot:this.second_shot,current_shot:this.current_shot,target:this.target}}}class Ue extends ri{constructor(t,n,o,s){super(t,n,o),this.description=s}isCardPlayable(t){if(t instanceof Ue)return this.description==="calledOut"&&(t.description==="winPoint"||t.description==="winningSmash");if(t instanceof _){if(this.getDescription()==="serveOut")return t.getType()==="serve";if(this.getDescription()==="winningSmash")return t.current_shot==="clear"||t.current_shot==="lob"||t.current_shot==="lift"||t.current_shot==="defense"||t.current_shot==="long_serv";if(this.getDescription()==="joker")return t.getType()==="technical"||t.getType()==="serve";if(this.getDescription()==="winPoint")return!1}return!1}getDescription(){return this.description}setDescription(t){this.description=t}effectActivated(){console.log("Effect activated")}toJSON(){return{id:this.id,type:this.type,isPlayable:this.isPlayable,description:this.description,class:"SpecialCard"}}}const ai=[new _(1,"serve",!1,"midLeft","midRight","midLeft","midRight","short_serv","short_serv"),new _(2,"serve",!1,"midLeft","midRight","longLeft","longRight","long_serv","long_serv"),new _(3,"serve",!1,"midLeft","midRight","midLeft","longRight","short_serv","long_serv"),new _(4,"serve",!1,"midLeft","midRight","longLeft","midRight","long_serv","short_serv"),new _(5,"technical",!1,"longLeft","longRight","shortLeft","shortRight","slice","slice"),new _(6,"technical",!1,"longLeft","longRight","longLeft","shortLeft","clear","drop"),new _(7,"technical",!1,"shortLeft","midRight","shortRight","midLeft","spin","attack"),new _(8,"technical",!1,"shortRight","midRight","shortRight","midLeft","netDrop","drop"),new _(9,"technical",!1,"longLeft","longRight","longLeft","longRight","clear","clear"),new _(10,"technical",!1,"shortLeft","shortRight","longLeft","longRight","lift","lift"),new _(11,"technical",!1,"midLeft","midRight","midRight","longLeft","smash","smash"),new _(12,"technical",!1,"longLeft","midRight","midLeft","longRight","smash","smash"),new _(13,"technical",!1,"shortLeft","longRight","shortLeft","longRight","netDrop","clear"),new _(14,"technical",!1,"midLeft","midRight","shortLeft","midRight","block","drive"),new _(15,"technical",!1,"longLeft","longRight","midLeft","longRight","defense","defense"),new _(16,"technical",!1,"midLeft","longRight","longLeft","shortLeft","lob","drop"),new _(17,"technical",!1,"shortLeft","midRight","midRight","midLeft","rush","attack"),new _(18,"technical",!1,"midLeft","midRight","longRight","longLeft","lob","defense"),new _(19,"technical",!1,"shortLeft","shortRight","shortLeft","midRight","netDrop","drive"),new _(20,"technical",!1,"longLeft","longRight","shortLeft","midRight","drop","drive"),new _(21,"technical",!1,"longLeft","midRight","midLeft","shortRight","slice","block"),new _(22,"technical",!1,"midLeft","shortRight","midRight","shortLeft","attack","netDrop"),new _(23,"technical",!1,"midLeft","shortRight","shortLeft","midLeft","block","drive"),new _(24,"technical",!1,"longLeft","longRight","longRight","shortLeft","clear","drop"),new _(25,"technical",!1,"longLeft","shortRight","midRight","shortRight","drop","spin"),new _(26,"technical",!1,"longLeft","midRight","midLeft","shortRight","slice","block"),new _(27,"technical",!1,"shortLeft","longRight","midRight","midLeft","drive","drop"),new _(28,"technical",!1,"longLeft","longRight","longRight","midLeft","defense","defense"),new _(29,"technical",!1,"longLeft","longRight","shortRight","longLeft","drop","clear"),new _(30,"technical",!1,"midLeft","midRight","shortRight","shortLeft","drop","drop"),new _(31,"technical",!1,"midLeft","shortRight","midLeft","longLeft","drive","lift"),new _(32,"technical",!1,"shortLeft","shortRight","midLeft","shortLeft","rush","spin"),new _(33,"technical",!1,"shortLeft","shortRight","longRight","midLeft","lift","drive"),new _(34,"technical",!1,"midLeft","midRight","longLeft","longRight","lob","lob"),new _(35,"technical",!1,"shortLeft","shortRight","midLeft","longRight","rush","lift"),new _(36,"technical",!1,"midLeft","midRight","midLeft","shortLeft","defense","block"),new _(37,"technical",!1,"longRight","shortRight","midRight","longLeft","slice","rush"),new _(38,"technical",!1,"longLeft","midRight","shortRight","midRight","drop","smash"),new _(39,"technical",!1,"longLeft","shortRight","shortRight","longRight","drop","lift"),new _(40,"technical",!1,"longLeft","shortRight","longRight","midRight","clear","drive"),new _(41,"technical",!1,"shortLeft","shortRight","longRight","longLeft","rush","lift"),new _(42,"technical",!1,"midLeft","midRight","midRight","shortLeft","defense","block"),new _(43,"technical",!1,"shortLeft","longLeft","shortLeft","midLeft","spin","slice"),new _(44,"technical",!1,"longRight","midRight","longRight","midLeft","clear","drive"),new _(45,"technical",!1,"shortLeft","midLeft","shortRight","shortLeft","netDrop","block"),new Ue(46,"special",!1,"winPoint"),new Ue(47,"special",!1,"winPoint"),new Ue(48,"special",!1,"winPoint"),new Ue(49,"special",!1,"calledOut"),new Ue(50,"special",!1,"calledOut"),new Ue(51,"special",!1,"joker"),new Ue(52,"special",!1,"serveOut"),new Ue(53,"special",!1,"winningSmash")],xn={short_serv:"Service court",long_serv:"Service long",drop:"Amorti",netDrop:"Contre-amorti",spin:"Spin",clear:"Dégagé",lob:"Lob",lift:"Lift",block:"Bloc",smash:"Smash",defense:"Défense",drive:"Mi-court",rush:"Rush",slice:"Slice",attack:"Attaque",serveOut:"Faute de service",winningSmash:"Smash gagnant",winPoint:"Point gagnant",calledOut:"Challenge OUT",joker:"Joker"},ao={winPoint:"Gardez cette carte pour plus tard ou ajoutez-la à votre coup technique. Vous marquez, sauf si l’adversaire joue Challenge OUT.",calledOut:"Contrez un coup accompagné de Point gagnant ou la carte Smash gagnant. Vous devez déjà avoir OUT en main. Vous marquez et prenez le service.",winningSmash:"Sur un dégagé, un lob, un lift, une défense ou un service long, vous marquez sauf si l’adversaire joue Challenge OUT.",serveOut:"Le service adverse finit dans le filet. Vous marquez le point et prenez le service.",joker:"Sur un service ou un coup technique ordinaire, vous imposez un retour technique depuis le mi-court gauche ou droit."};function Bt(e,t,n){const o=xn[e];return n===void 0?o:o+(e==="defense"||e==="attack"?" gagnante":" gagnant")}const Po=xn,Xt={beginner:{name:"Débutant",detail:"Il renvoie souvent des coups faciles et tente peu de combinaisons."},intermediate:{name:"Intermédiaire",detail:"Il combine ses cartes et garde son Joker en réserve."},expert:{name:"Expert",detail:"Il mémorise les cartes jouées et anticipe vos retours."}};function kr(e,t){const n=new Set([...e.hand,...e.pile]);let o=e.stock;for(let s=e.history.length-1;s>=0;s--){const i=e.history[s];if(!(i.move!=="point"&&i.move!=="let")){if(i.set!==e.set||!i.played||i.played.length>o)break;for(const r of i.played)n.add(r);o-=i.played.length}}return{unseen:new Set(t.filter(s=>!n.has(s))),unknownStock:o}}function Es(e,t,n){if(!t)return 1;if(n>e-t)return 0;let o=1;for(let s=0;s<n;s++)o*=1-t/(e-s);return o}function Or(e,t){const n=Object.values(e).filter(([l])=>l.move!=="short_serv"&&l.move!=="long_serv"),o=n.map(([l])=>l.id),s=n.flat(),i=new Map(s.map(l=>[l,s.filter(d=>t(l,d))])),r=s.filter(l=>l.move==="calledOut");function a(l){const d=l.moves.filter(u=>u.from),f=d.map(u=>new Set(i.get(u).map(m=>m.id).filter(m=>!l.hand.includes(m))).size),h=Math.max(...f);return d.filter((u,m)=>f[m]===h)}function c(l){const{unseen:d,unknownStock:f}=kr(l,o),h=new Set(l.hand),u=r.filter(g=>d.has(g.id)).length,m=Es(d.size,u,l.opposingCount),b=l.decisive?0:.1,T=u?m-b:1;let w=-1/0,x={face:l.moves[0]};for(const g of l.moves){if(g.move==="winningSmash"){m>w&&(w=m,x={face:g});continue}const p=i.get(g).filter(I=>d.has(I.id)),y=new Set(p.map(I=>I.id)).size,v=Es(d.size,y,l.opposingCount+Math.min(3,f)),L=p.filter(I=>i.get(I).some(k=>k.id!==g.id&&h.has(k.id))).length/Math.max(1,p.length),A=v+(1-v)*(.18+.48*L)-(g.move==="joker"?b:0);A>w&&(w=A,x={face:g}),g.from&&l.bonus!==void 0&&T>w&&(w=T,x={face:g,bonus:l.bonus})}return x}return(l,d,f)=>{const h=T=>T[Math.floor(f()*T.length)];if(d==="beginner"){const T=f()<.5?a(l):[],w=h(T.length?T:l.moves);return{face:w,bonus:w.from&&f()<.1?l.bonus:void 0}}const u=l.moves.find(T=>T.move==="calledOut"||T.move==="serveOut");if(u)return{face:u};if(d==="expert")return c(l);const m=l.moves.find(T=>T.move==="winningSmash");if(m)return{face:m};const b=l.moves.filter(T=>T.from);return b.length?{face:h(b),bonus:l.bonus}:{face:l.moves[0]}}}const Mn=[5,8,15],Ir={5:10,8:15,15:21},Tn=e=>Ir[e]??21,Vt=1,$e={shortLeft:"Filet gauche",shortRight:"Filet droit",midLeft:"Mi-court gauche",midRight:"Mi-court droit",longLeft:"Fond gauche",longRight:"Fond droit"},ie={};for(const e of ai){const t=e.id;"first_shot"in e?ie[t]=[{id:t,move:e.first_shot,from:e.first_position,to:e.first_target},{id:t,move:e.second_shot,from:e.second_position,to:e.second_target}]:ie[t]=[{id:t,move:e.description}]}function _n(e){const t=[...e];for(let n=t.length-1;n>0;n--){const o=Math.floor(Math.random()*(n+1));[t[n],t[o]]=[t[o],t[n]]}return t}const Jt=e=>e===0?1:0,xs=e=>e.move==="short_serv"||e.move==="long_serv",Rn=e=>e.winPoint!==void 0||e.move==="winningSmash";function os(e,t){var n;if(xs(t)||t.move==="winPoint")return!1;if(Rn(e))return t.move==="calledOut";if(e.move==="joker")return!!((n=t.from)!=null&&n.startsWith("mid"));if(!e.to)return!1;switch(t.move){case"serveOut":return xs(e);case"calledOut":return!1;case"joker":return!0;case"winningSmash":return["clear","lob","lift","defense","long_serv"].includes(e.move);default:return t.from===e.to&&Ho(e.move,t.move)}}function kn(e,t){return ie[t].filter(n=>os(e.top,n))}function On(e){return e.hands[e.turn].flatMap(t=>kn(e,t))}function lo(e){return e.hands[e.turn].find(t=>ie[t][0].move==="winPoint")}function ss(e){return e.phase!=="rally"||lo(e)===void 0?[]:On(e).filter(t=>t.from!==void 0)}function li(e){const t=e.services.shift();e.services.push(t),e.top=ie[t][e.scores[e.server]%2===0?1:0],e.turn=Jt(e.server),e.draws=0,e.phase="rally",e.pointReason="",e.history.push({player:e.server,move:e.top.move,from:e.top.from,zone:e.top.to}),Fo(e)}function co(e=15,t=!1,n=1){const o=t?[9,15,12,16,5,46,51]:[],s=ai.filter(c=>c.type!=="serve").map(c=>c.id),i=_n(s.filter(c=>!o.includes(c))),a={hands:[t?o:i.splice(0,7),i.splice(0,7)],deck:i,services:t?[2,..._n([1,3,4])]:_n([1,2,3,4]),pile:[],scores:[0,0],sets:[],goal:e,turn:0,top:ie[2][1],draws:0,lets:[Vt,Vt],server:n,phase:"rally",pointReason:"",history:[]};return li(a),a}function is(e){return Math.max(0,Math.min(3-e.draws,e.deck.length))}function uo(e){const t=[0,0];for(const[n,o]of e)t[n>o?0:1]++;return t}function Kt(e){return e.sets.length+(e.phase==="over"||e.phase==="set"?0:1)}function Ct(e,t,n){return e>=n&&(e-t>=2||e>=Tn(n))}function Kn(e,t,n){e.scores[t]++,e.server=t,e.pointReason=n,e.history.push({player:t,move:"point",score:e.scores.join(" – "),set:e.sets.length+1,played:e.pile}),e.phase="point",Ct(e.scores[t],e.scores[Jt(t)],e.goal)&&(e.sets=[...e.sets,e.scores],e.phase=uo(e.sets)[t]===2?"over":"set")}function Cr(e,t){e.lets[e.turn]--,e.pointReason=t+" · Let",e.history.push({player:e.turn,move:"let",score:e.scores.join(" – "),set:e.sets.length+1,played:e.pile}),e.phase="let"}function Fo(e){if(!On(e).length){if(Rn(e.top))Kn(e,Jt(e.turn),Bt(e.top.move,e.top.from,e.top.winPoint)+" · Aucun Challenge OUT");else if(is(e)===0){const t=e.draws===3?"Trois pioches sans réponse":"Pioche épuisée";e.lets[e.turn]>0?Cr(e,t):Kn(e,Jt(e.turn),t)}}}function Rs(e,t){for(;e.length<7&&t.length;)e.push(t.shift())}function Vo(e,t){var i,r;if(t.type==="next"&&e.phase==="set"){const a=co(e.goal,!1,e.server);return{...a,sets:e.sets,history:[...e.history,...a.history]}}const n={...e,scores:[...e.scores],hands:[[...e.hands[0]],[...e.hands[1]]],deck:[...e.deck],services:[...e.services],pile:[...e.pile],history:[...e.history],lets:[...e.lets??[Vt,Vt]]};if(t.type==="next"){if(n.phase!=="point"&&n.phase!=="let")return e;n.deck.push(..._n(n.pile)),n.pile=[];for(const a of n.hands)Rs(a,n.deck);return li(n),n}if(n.phase!=="rally")return e;const o=n.turn,s=n.hands[o];if(t.type==="draw"){if(On(n).length||!is(n))return e;s.push(n.deck.shift()),n.draws++,n.history.push({player:o,move:"draw"}),Fo(n)}else if(t.type==="play"){const a=s.indexOf(t.card),c=(i=ie[t.card])==null?void 0:i[t.face];if(a===-1||!c||!os(n.top,c))return e;const l=t.winPoint;if(l!==void 0&&(!s.includes(l)||((r=ie[l])==null?void 0:r[0].move)!=="winPoint"||!c.from))return e;switch(s.splice(a,1),n.pile.push(c.id),l!==void 0&&(s.splice(s.indexOf(l),1),n.pile.push(l)),n.top=c.move==="winningSmash"?{...c,smashFrom:e.top.to}:l===void 0?c:{...c,winPoint:l},n.history.push({player:o,move:c.move,from:c.from,zone:c.to,winPoint:l}),Rs(s,n.deck),n.turn=Jt(o),n.draws=0,c.move){case"serveOut":Kn(n,o,"Faute de service");break;case"calledOut":Kn(n,o,"Challenge OUT sur "+Bt(e.top.move,e.top.from,e.top.winPoint).toLowerCase());break;default:Fo(n)}}return n}function jt(e,t){return{type:"play",card:e.id,face:ie[e.id].indexOf(e),winPoint:t}}const Nr=Or(ie,os);function Hr(e,t="intermediate",n=Math.random){const o=On(e);if(!o.length)return{type:"draw"};const s=e.turn,i=Jt(s),[r,a]=[e.scores[s],e.scores[i]],{face:c,bonus:l}=Nr({moves:o,hand:e.hands[s],bonus:lo(e),opposingCount:e.hands[i].length,stock:e.deck.length,pile:e.pile,history:e.history,set:Kt(e),decisive:Ct(r+1,a,e.goal)||Ct(a+1,r,e.goal)},t,n);return jt(c,l)}function rs(e,t){const n=e.startsWith("short")?.415:e.startsWith("mid")?.254:.093,o=e.endsWith("Left")?.255:.745;return t===0?{x:n,y:o}:{x:1-n,y:1-o}}function Pr(e,t){const{x:n,y:o}=rs(e,t);return{x:o*100,y:(1-n)*140}}const kt=[1,2,3,4,5,6,46,7,8,45,9,10,11,12,49,13,14,15,16,47,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,48,50,52,53,39,40,41,42,43,44,51];let ks=121419;const To=()=>(ks=Math.imul(ks,1664525)+1013904223>>>0)/4294967296,Do=(e,t)=>Array.from({length:e},(n,o)=>t(o)).join(""),Fr=Do(27,e=>{let t="",n=-892+Math.round(To()*306),o=75+e*22;for(;n<2100;){const s=216+Math.round(To()*163);t+='<rect x="'+n+'" y="'+o+'" width="'+s+'" height="22" fill="'+["#d39e67","#deae73","#dfb277","#d49e67","#d5a26c","#e0ad71"][Math.floor(To()*6)]+'" stroke="#b2855d" stroke-opacity=".62" stroke-width="1"/>',t+='<path d="M'+(n+20)+" "+(o+7)+"q"+s*.2+" -3 "+s*.65+" 1l-"+s*.21+' -.3" fill="none" stroke="#885235" stroke-opacity=".19"/>',n+=s}return t}),Vr=[0,0].map((e,t)=>'<g transform="translate('+(t?63:-63)+' 67)"><rect x="-37" y="-42" width="74" height="92" rx="8" fill="#10232a"/><rect x="-35" y="-42" width="70" height="87" rx="7" fill="#f3e7c7"/><path d="M-35 2h70v37q0 6 -6 6h-58q-6 0 -6 -6Z" fill="#e1d7bc"/><text id="score'+t+'" y="28" font-size="80" font-weight="800" fill="#142f3a">'+e+'</text><path d="M-35 2H35" stroke="#685f4a" opacity=".6" stroke-width="1.8"/><path d="M-18 -47v12M18 -47v12" stroke="#102231" stroke-width="8" stroke-linecap="round"/><path d="M-19 -47v10M17 -47v10" stroke="#a9b5a7" stroke-width="3" stroke-linecap="round"/></g>').join(""),Os=(e,t)=>{const n=Pr(e,t);return[n.x*2.98,n.y*2.94]};function Is(e){const t=e.map(({from:n,to:o})=>{const[s,i]=Os(n,0),[r,a]=Os(o,1),c=n.endsWith("Left")?"#113faa":"#c73335",l=Math.atan2(r-s,i-a)*180/Math.PI;return{path:'<path d="M'+s+" "+i+"L"+r+" "+a+'" fill="none" stroke="'+c+'" stroke-dasharray="8 12" stroke-linecap="round" stroke-width="7.5"/>',ends:'<g transform="translate('+s+" "+i+") rotate("+l+')"><path d="M-25 -14Q-27 21 0 21Q27 21 25 -14" fill="none" stroke="'+c+'" stroke-width="9" stroke-linecap="round"/><circle r="16" stroke="#f6f1d8" stroke-width="3" fill="'+c+'"/></g><g transform="translate('+r+" "+a+") rotate("+l+')" class="whiteBird"><use href="#birdPrint"/></g>'}});return'<rect width="298" height="412" rx="3" fill="#66b67d"/><path d="M0 0H298V412H0ZM23 0V412M275 0V412M0 24H298M0 388H298M149 0V144M149 268V412M0 144H298M0 268H298" stroke="#fffde8" stroke-width="4" fill="none"/><path d="M0 206H298" stroke="#f8f6dd" stroke-dasharray="9 6" stroke-width="5"/><path d="M-3 197V215M301 197V215" stroke-width="7" stroke="#263641"/>'+t.map(n=>n.path).join("")+t.map(n=>n.ends).join("")}const Dr=["shortLeft","midLeft","longLeft","shortRight","midRight","longRight"].map(e=>({from:e,to:e.endsWith("Left")?"midRight":"midLeft"})),nt=e=>Bt(e.move,e.from,e.winPoint),Ln=e=>[...new Set(ie[e].map(nt))].join(" / ");function Br(e){const t={winPoint:"POINT",winningSmash:"SMASH",calledOut:"OUT !",serveOut:"FAUTE"}[e],n={winPoint:"GAGNANT",winningSmash:"GAGNANT",calledOut:"CHALLENGE",serveOut:"DE SERVICE"}[e],o=`<g transform="translate(152 55) skewY(-15)">
    <path d="M0 0H120V158H0Z" fill="#12172c"/>
    <g fill="none" stroke="#9e9bd7" stroke-width="3">
      ${Do(7,i=>`<path d="M${i*19} 0q${(7-i)*5} 65 0 157"/>`)}
      ${Do(8,i=>`<path d="M0 ${i*19}h120"/>`)}
    </g>
    <path d="M-4 0H123" stroke="#f8f6ff" stroke-width="14"/>
  </g><g class="whiteBird" transform="translate(109 114) rotate(77) scale(2.03)"><use href="#birdPrint"/></g>`;return'<rect width="298" height="412" rx="4" fill="#41876f"/>'+(e==="winPoint"?'<path fill="none" stroke="#f8d182" stroke-width="14" d="M92 57H55Q48 134 133 136M206 57H243Q251 134 165 136"/><path fill="#f3bf52" d="M86 34H212Q210 144 160 148V177H191V192H107V177H139V148Q87 142 86 34Z"/><path d="M104 47H117Q116 111 139 133Q106 119 104 47" fill="#fff1be"/>':e==="winningSmash"?'<path d="M18 45L207 119L139 123L177 156Z" fill="#e05236"/><g transform="translate(193 139) rotate(126) scale(2.5)" class="whiteBird"><use href="#birdPrint"/></g>':e==="serveOut"?o:'<path d="M0 184L298 68" stroke="#fff5da" stroke-width="14"/><circle cx="127" cy="93" r="13" fill="#182f39"/><g class="whiteBird" transform="translate(163 79) rotate(-118) scale(1.86)"><use href="#birdPrint"/></g>')+'<g font-family="Barlow" font-weight="900" font-style="italic" text-anchor="middle" transform="rotate(-6 149 274)"><text x="149" y="280" font-size="80" fill="#fff4d8">'+t+'</text><text x="149" y="341" font-size="56" fill="#ffda82">'+n+"</text></g>"}function jr(e){const t=ie[e],n=t[0],o=t.every(l=>l.move==="smash"),s=n.from?Ln(e).toUpperCase():n.move==="joker"?"JOKER":"SPÉCIALE",i=n.from?Is(t):n.move==="joker"?Is(Dr):Br(n.move),r=e<=4?"#b5463c":"#795087",a=o?61:Math.min(51,Math.floor(583/s.length));return'<g id="face-'+e+'"><rect y="6" width="360" height="514" rx="15" fill="#a58f73"/><rect width="360" height="514" rx="15" fill="'+r+'"/><rect x="5" y="5" width="350" height="504" rx="11" fill="none" stroke="#f1cbbd" stroke-opacity=".44" stroke-width="2.5"/>'+(o?'<path d="M37 24H70L62 36H79L47 60L52 44H35L44 33H31Z" fill="#ffcc72"/>':"")+'<text x="180" y="'+(39+a*.33)+'" font-family="Barlow" font-size="'+a+'" font-weight="'+(o?900:800)+'" font-style="'+(o?"italic":"normal")+'" text-anchor="middle" fill="'+(n.from?"#fff3d4":"#ffdc8d")+'">'+s+'</text><g transform="translate(31 77)">'+i+'</g><rect width="360" height="514" rx="15" fill="url(#paper)" opacity=".07"/></g>'}function $r(e){const n={paper:'<pattern id="paper" patternUnits="userSpaceOnUse" width="192" height="192"><image href="'+xr+'" width="192" height="192"/></pattern><image id="birdPrint" x="-35" y="-35" width="70" height="70" href="'+Rr+'"/>',faces:kt.map(jr).join(""),hall:Ar.replace("@@PLANKS@@",Fr),desk:Sr,head:Er.replace("@@SCORES@@",Vr)};e.innerHTML=Lr.replace(/@@(\w+)@@/g,(o,s)=>n[s])}const Ke=(e,t,n)=>e+(t-e)*n;function as(e){return e=Math.max(0,Math.min(1,e)),e*e*(3-2*e)}function _r(e,t,n,o,s){const i=as(Math.hypot(t,n)/(180*e.scale)),r=Math.tanh(t/(500*e.scale)),a=s?0:i;return{pose:{x:e.x+t,y:e.y+n-(o?148*i:14*a)*e.scale,scale:e.scale,angle:Ke(e.angle,-2.5*r,a),pitch:-9*a,yaw:12*r*a},lift:a}}function qr(e,t,n,o){const s=as(o),i=4*s*(1-s)*n,r=Math.tanh((t.x-e.x)/300);return{pose:{x:Ke(e.x,t.x,s),y:Ke(e.y,t.y,s)-36*i,scale:Ke(e.scale,t.scale,s),angle:Ke(e.angle,t.angle,s)+4*i*r,pitch:e.pitch*(1-s)+6*i,yaw:e.yaw*(1-s)-14*i*r},lift:n*(1-s)}}function Gr(e,t,n,o,s){const r=Math.abs(t.y-e.y)>160*e.scale?0:.16*o/Math.max(1,s-1),a=as((n-r)/(1-r)),c=4*a*(1-a)*Math.tanh((t.x-e.x)/160);return{x:Ke(e.x,t.x,a),y:Ke(e.y,t.y,a)-9*Math.abs(c),scale:Ke(e.scale,t.scale,a),angle:Ke(e.angle,t.angle,a)+1.65*c}}const{lerp:Ee,smoothstep:xe}=Ne,Et=Math.PI/180,dt=.063,zr=360;function Ur(e,t,n,o){const{x:s,y:i,z:r}=t.position,a=o/(n.position.z-r),c=a*dt*t.scale.x/zr;e.makeRotationFromQuaternion(t.quaternion);const l=e.elements;for(const d of[0,4,8]){const f=d===4?-c:c;l[d]*=f,l[d+1]*=-f,l[d+2]*=f,l[d+3]=-l[d+2]/o}return e.setPosition(s*a,-i*a,0),e}const Wr=1.96,Bo=.4,Cs=1.52+Bo;function Qr(){const e=t=>Array.from({length:7},(n,o)=>({x:800+(o-3)*(t?77:160),y:t?60:825,width:t?68:144,angle:(o-3)*(t?-1.35:1.04),kind:t?"rival":"hand",index:o}));return[...e(!0),...e(!1),{kind:"deck",x:1500,y:380,width:137,angle:6},{kind:"serve",x:100,y:380,width:151,angle:-3.5}]}function Zr(e=Qr(),t=1600,n=1e3,o=!1){const s=new Jo,i=new Ks(43,t/n,.005,5),r=e.map(f=>{const h=new Ko;return h.name=f.kind+(f.index??""),s.add(h),h});let a;function c(f,h,u,m=h/2){i.aspect=f/h,i.updateProjectionMatrix();const b=h/(2*Math.tan(i.fov*Et/2)),T=u.find(w=>w.kind==="hand").width/dt;a={w:f,h,slots:u,netY:m,focal:b,unit:T,distance:b/T}}c(t,n,e);function l(f){const{w:h,h:u,slots:m,netY:b,unit:T,distance:w}=a,x=Ne.clamp((f-.46)/Bo,0,1),g=f-x*Bo;i.position.z=i.focus=w,r.forEach((p,y)=>{const{kind:v,index:S,angle:L,x:A,y:I,width:k,hidden:C}=m[y],O=S!==void 0,H=v==="serve",P=v==="rival"?-1:1,D=O?(S-3)/3:H?-1:1,V=y/r.length,$=y%2?1:-1,G=xe(x,0,.4)-xe(x,.4+V*.27,.71+V*.29),q=O?(P>0?S:6-S)*.024:0,X=xe(g,q*.55,.38+q*.52),U=O?.46+q:H?.79:.54,J=O?(P>0?1.29:1.16)+q:H?1.5:1.18,Y=xe(g,U,J),ne=X-Y,he=Math.sin(Math.PI*Y),Ge=Math.sin(Math.PI*X),Ye=H||v==="hand"&&!C?xe(g,U+.12,J-.1):0,an=O?Math.min(h*(h<u?.1:.19),u*.34)*D:0,E=ne*(.025+V*.012)+Ge*.033+he*(.035+.016*V)+G*.012,F=Math.min(h,u)*(O?-P*(.07-D**2*.08):-.08),B=(1-E/w)/T;p.position.set(((A-h/2)*(1-ne)+an*he)*B+ne*(V-.5)*.006+$*G*dt*.77,(u/2-Ee(I,b,ne)+F*he)*B,E),p.scale.setScalar(Ee(k/(dt*T),1.13,ne)),p.rotation.set(P*(Ge*24-he*20)*Et,Math.PI*Ye+(D*(he*24-Ge*14)+$*G*15)*Et,(Ee(-L,-9+12*V,ne)+D*(Ge*18-he*23)-$*G*10)*Et,"ZXY"),p.userData.lift=ne+he*.3})}function d(f){const{w:h,h:u,slots:m,focal:b,unit:T,distance:w}=a,x=Math.min(h,u),g=Math.min(h*.55,u*.414),p=xe(f,.12,1.5),y=xe(f,0,.32),v=b*dt/g+.035;i.position.z=Ee(v,w,p),i.focus=Ee(b*dt/g,w,xe(f,.45,1.78)),r.forEach((S,L)=>{const A=m[L],{kind:I,index:k}=A,C=I==="rival",O=I==="serve",H=C||I==="hand",P=H?(k-3)/3:O?-1:1,D=C?-1:1,V=r.length-1-L,$=H?(C?6-k:k)*.041:0,G=H?(C?1.245:1.472)+$:O?1.905:1.41,q=H?.13+$*.56:O?.33:.31,X=H?.735+$*.44:O?.99:.78,U=xe(f,q,X),J=xe(f,X-.092,G),Y=Math.sin(Math.PI*xe(f,q,G)),ne=Math.sin(Math.PI*2*(f-q)/(G-q))*Y,he=Math.sin(Math.PI*xe(f,G-.078,G+.048)),Ge=O?xe(f,1.015,1.443):I==="hand"&&!A.hidden?xe(f,.747+$,1.199+$):0,Ye=H?.5+P*.329+D*(.029+.011*Math.cos(k*3)):O?.45:.855,an=H?.47+D*(.251-.077*P**2+.029*Math.cos(k*2.45)):O?.458:.457,E=H?Math.sin(2.4*k+D):0,F=x*ne,B=Ee(Ee(h*.5+x*(.037*(1-y)-.0016*V),h*Ye,U),A.x,J)+F*(H?.061*D:-.048)+x*(O?-.092:.018*E)*Math.sin(J*Math.PI),re=Ee(Ee(u*.5+x*(.074*(1-y)+.0021*V),u*an,U),A.y,J)+F*(H?.036*E:.029)-x*(O?.104:.013)*Math.sin(J*Math.PI)-he*A.width*.017,Se=H?Math.min(h*.139,u*.189)*(1+.17*E):x*(O?.234:.157),be=g*(.84+.16*y)/(1+V*.008),Xe=Ee(Ee(be,Se,U),A.width,J)*(1+.022*he),Ls=Ee(1,A.width/(T*dt),J),Mo=b*dt*Ls/Xe;S.position.set((B-h/2)*Mo/b,(u/2-re)*Mo/b,i.position.z-Mo),S.scale.setScalar(Ls);const rr=H?-P*32-D*16+9*E:O?9:-21,ar=Ee(Ee(-13+19*y+V*.55,rr,U),-A.angle,J),lr=(-18+24*y)*(1-U)+Y*(H?20*D+12*E:-8),cr=(24-33*y)*(1-U)+Y*(H?-P*37+19*E:O?-9:32);S.rotation.set(lr*Et,cr*Et+Ge*Math.PI,(ar+ne*(H?34:-13))*Et,"ZXY"),S.userData.lift=1-J})}return{scene:s,camera:i,items:r,at:o?l:d,resize:c,duration:o?Cs:Wr,fps:60,keys:o?[0,.21,.45,.62,.74,.86,1.18,1.48,1.75,Cs]:[0,.24,.46,.74,.98,1.22,1.52,1.78,1.96]}}function Yr(e,t,n,o){const s=e===1?"Premier set":"Deuxième set",i=t==="Vous"?"vous":t==="Ordinateur"?"l’ordinateur":/^Joueur [12]$/.test(t)?"le "+t.toLowerCase():t;return{set:s,who:i,title:s+" remporté par "+i,points:[n[o],n[1-o]]}}const We=(e,t,n)=>{const o=Math.min(1,Math.max(0,(e-t)/(n-t)));return o*o*(3-2*o)};function Xr(e,t,n,o,s=!1){const i=document.createElement("div");i.id="setBanner",i.setAttribute("role","status"),i.innerHTML=`<div class="setRibbon">
    <div class="setHeading"><strong></strong> <span>remporté par</span></div>
    <div class="setLine"><strong></strong><b></b><b></b></div>
  </div>`;const r=i.firstElementChild,[a,c]=r.children,[l,d,f]=c.children;a.firstElementChild.textContent=t.set,l.textContent=t.who,d.textContent=t.points[0],f.textContent=t.points[1],i.setAttribute("aria-label",t.title+", "+t.points.join(" à ")),e.inert=!0,e.after(i);let h=!1;function u(b){const T=We(b,.865,1),w=We(b,0,.155),x=We(b,.075,.26),g=We(b,.19,.32);i.style.opacity=1-T,a.style.opacity=w,a.style.transform=`translateX(${-12*(1-w)+8*T}%)`,c.style.clipPath=`inset(0 ${100*(1-x)}% 0 ${100*T}%)`,c.style.transform=`translateX(${6*(1-x)}%) skewX(-9deg)`;for(const p of[d,f])p.style.transform=`translateY(${100*(1-g)}%)`;!s&&!h&&b>=.08&&(h=!0,n("paper",{rate:.76,pan:-.15}))}function m(b=!1){i.remove(),e.inert=!1,b||o()}return s?(u(.5),{ms:2e3,finish:m}):(u(0),{ms:2460,render:u,finish:m})}function Jr(e){return We(e,-.27,.01)*(1-We(e,.66,.93))}function Kr(e,t,n,o){const s=document.createElement("div");s.id="moneytime",s.setAttribute("role","status"),s.innerHTML=`<div class="moneyBoard">
    <div class="tieScore"><b>${t[0]}</b><span>Égalité</span><b>${t[1]}</b></div>
    <strong>Money<em>time</em></strong>
    <div class="tieRule">Deux points d’écart pour gagner</div>
  </div>`,s.setAttribute("aria-label","Égalité "+t.join(" à ")+". Moneytime. Deux points d’écart pour gagner.");const[i,r,a]=s.firstElementChild.children;e.inert=!0,e.after(s);function c(d){const f=We(d,0,.13),h=We(d,.055,.22),u=We(d,.16,.3),m=We(d,.87,1);s.style.opacity=f*(1-m),i.style.transform=`translateY(${-60*(1-f)}%)`,r.style.transform=`scale(${.77+.23*h+.06*Math.sin(h*Math.PI)})`,r.style.opacity=h,a.style.transform=`translateY(${45*(1-u)}%)`,a.style.opacity=u}function l(d=!1){s.remove(),e.inert=!1,d||o()}return c(n?.5:0),{ms:n?1800:2540,render:n?void 0:c,finish:l}}const Nt=e=>document.getElementById(e);function Ns(e){function t(n,o,s,i,r){const{a,b:c,e:l,f:d}=n.getScreenCTM();return{kind:o,index:r,face:i,hidden:!i,x:l,y:d,width:s*Math.hypot(a,c),angle:Math.atan2(c,a)*180/Math.PI}}return[...Array.from(Nt("rivalHand").children,(n,o)=>t(n,"rival",208*1.73,null,o)),...Array.from(Nt("hand").children,(n,o)=>t(n,"hand",360,n.dataset.id,o)),t(Nt("stackTop"),"deck",208),t(Nt("playedCard"),"serve",360,e)]}function ci(e){const t=document.createElement("div");t.className="dealPaper",t.dataset.slot=e.kind;const n='<svg viewBox="-104 -150 208 300"><use href="#newBack"/></svg>',o=e.face?'<svg viewBox="0 0 360 520"><use href="#face-'+e.face+'"/></svg>':n,s=r=>"<div>"+r+'<span class="foil"></span><span class="tint"></span></div>',i=e.kind==="moving"?2:4;return t.innerHTML=s(n)+s(o)+"<i></i>".repeat(i),{paper:t,foil:t.querySelectorAll(".foil"),tint:t.querySelectorAll(".tint")}}function ea(e,t,n,o,s=""){const i=!!s,r=Ns(t),a=Nt("deck"),c=Nt("previous"),l=Zr(r,innerWidth,innerHeight,i),d=document.createElement("div");d.id="deal",d.setAttribute("aria-hidden","true");const f=document.createElement("div");f.className=i?"dealCourt":"dealGym",d.prepend(f);const h=r.map(ci);for(const{paper:k}of h)d.append(k);e.append(d);const u=new es;let m;const b=new pt,T=new pt,w=new pt(-.44,.6,.9).normalize(),x=i?[[.05,"hand0",.86],[.18,"rival1",.96],[.42,"deck",.75],[.57,"rival6",1.11],[.67,"rival5",1.38],[.75,"hand3",1.24],[.84,"serve",.92],[1.01,"rival6",1.11],[1.18,"hand2",1.02],[1.41,"hand5",1.16],[1.65,"hand6",1.24],[1.82,"serve",.94]]:[[.035,"serve",.73],[.185,"deck",.86],[.36,"hand0",.95],[.51,"rival6",1.09],[.765,"rival1",.84],[.924,"hand0",1.07],[1.104,"hand4",1.19],[1.274,"rival2",.96],[1.415,"deck",1.14],[1.535,"hand3",1.27],[1.665,"hand6",1.17],[1.825,"serve",.91]],g=new pt;let p=0;const y=l.duration+(i?.93:0);let v,S=!1;i&&(v=document.createElement("strong"),v.id="newSet",v.textContent=s,v.setAttribute("role","status"),e.after(v));function L(k=Ns(t)){S=!1;const C=Nt("courtBounds").getBoundingClientRect();v&&(v.style.top=C.top+C.height/2+"px"),l.resize(innerWidth,innerHeight,k,C.top+C.height/2),m=l.camera.projectionMatrix.elements[5]*innerHeight/2}function A(k){const C=k*y,O=Math.min(l.duration,C),H=O/l.duration;if(v){const D=Jr(C-l.duration);if(v.style.opacity=D,v.style.transform=`translate(-50%, -50%) skewX(-9deg) scale(${.9+D*.1})`,S)return;S=O===l.duration}l.at(O);const P=Ne.smoothstep(O,.38,1.49);a.style.opacity=i?Ne.smoothstep(O,1.5,1.66):Ne.smoothstep(O,1.31,1.55),c.style.opacity=Ne.smoothstep(O,l.duration-.2,l.duration),f.style.opacity=i?.42*Math.sin(Math.PI*H):1-P,i||(f.style.transform="scale("+(1.04+.14*P)+")");for(const[D,V]of l.items.entries()){const{foil:$,tint:G,paper:q}=h[D];b.set(0,0,1).applyQuaternion(V.quaternion);const X=b.dot(T.subVectors(l.camera.position,V.position))<0;q.classList.toggle("faceUp",X),X&&b.negate();const U=b.dot(w),J=V.userData.lift,Y=(Math.max(0,U)**9*.55*J).toFixed(3),ne=r[D],he=ne.kind==="hand"&&ne.face?.46*Ne.smoothstep(O,l.duration-.38,l.duration):0,Ge=(Math.max(0,.66-U)*.44*J+he).toFixed(3),Ye=X?1:0;$[Ye].style.opacity=Y,G[Ye].style.opacity=Ge,Ur(u,V,l.camera,m),q.style.transform=`matrix3d(${u.elements.join(",")})`}if(p<x.length&&O>=x[p][0]){const[,D,V]=x[p++],$=l.scene.getObjectByName(D);l.camera.updateMatrixWorld();const G=g.copy($.position).project(l.camera).x*.66;n("paper",{pan:G,rate:V})}}function I(k=!1){v==null||v.remove(),d.remove(),a.style.removeProperty("opacity"),c.style.removeProperty("opacity"),e.inert=!1,k||o()}return e.inert=!0,L(r),A(0),{render:A,resize:L,finish:I,ms:y*1e3}}const{lerp:ln,smoothstep:Hs,DEG2RAD:Lo}=Ne,gn=.79;function ta(e,t,n,o,s,i=1){const r=Math.min(1,n/gn),a=Hs(r,0,1),c=4*r*(1-r),l=s?(1-r*r)*ln(i,1,a):c,d=(n-gn)/(1-gn),f=d<=0?1:(1-d)**2*Math.cos(5.2*d),h=Math.sin(Math.PI*r)*(s?.55:1);return{pose:{x:ln(e.x,t.x,a)-(o?74:32)*c+5*a*f,y:ln(e.y,t.y,a)-(o?8:54)*c-4*a*f,angle:ln(e.angle,t.angle,a)-h*(o?7:12)+2.4*a*f,scale:ln(e.scale,t.scale,a),pitch:(e.pitch||0)*(1-a)+h*(o?-18:19)+7*a*f,yaw:(e.yaw||0)*(1-a)+29*Math.sin(2*Math.PI*r)*h-5*a*f},lift:l,flip:o?Hs(n,.05,.55):1}}function na(){const e=new ei,t=new es,n=1540;return(o,s,i,r,a)=>{const{x:c,y:l,angle:d,scale:f,pitch:h=-10*s,yaw:u=0}=o;e.set(h*Lo,u*Lo-i*Math.PI,d*Lo,"ZXY"),t.makeRotationFromEuler(e);const m=t.elements,b=c-800,T=l-a+3*f,x=f*(Math.abs(m[2])*180+Math.abs(m[6])*260)+s*184,g=1-x/n,p=f*r,y=$=>m[$+2]-(m[$]*b+m[$+1]*T)/n,v=y(8)<0,S=v?-1:1,L=y(0)>0?180:-180,A=y(4)>0?260:-260,I=S*m[8],k=S*m[9],C=S*m[10],O=-.37*I-.46*k+.806*C,H=Math.max(0,O),P=(I+b/n*.4)*.82-k*.46,D=[p*(m[0]+.24*m[2]),p*(m[1]+.34*m[2]),p*(m[4]+.24*m[6]),p*(m[5]+.34*m[6]),(b+.24*x)*r,(T+.34*x+6)*r];for(const $ of[0,4,8])m[$]=(m[$]+b*m[$+2]/n)*p/g,m[$+1]=(m[$+1]+T*m[$+2]/n)*p/g;function V($,G,q,X,U=1){const J=b*r+X*m[q],Y=T*r+X*m[q+1];return`matrix(${U*m[$]},${U*m[$+1]},${m[G]},${m[G+1]},${J},${Y})`}return{transform:V(0,4,8,S*3,S),longEdge:V(8,4,0,L),shortEdge:V(0,8,4,A),shadow:`matrix(${D.join(",")})`,faceUp:v,reflection:s*(.22+.59*H**5),sweep:312*P,shade:s*.34*(1-H)}}}function oa(){const e=document.createElement("div");e.id="cardMotion",e.setAttribute("aria-hidden","true"),document.getElementById("cardMotion").replaceWith(e);const t=new Map;let n,o;function s({boardWidth:c,baseHeight:l}){n=Math.min(innerWidth/c,innerHeight/l),o=l/2}function i(c){const{paper:l,foil:d,tint:f}=ci({kind:"moving",face:c}),h=document.createElement("div");h.className="cardCast",e.append(h,l);const[u,m]=l.querySelectorAll("i"),b=na();return(T,w,x=1)=>{const g=b(T,w,x,n,o),p=g.faceUp?1:0;l.classList.toggle("faceUp",g.faceUp),l.children[p].style.transform=g.transform,u.style.transform=g.longEdge,m.style.transform=g.shortEdge,h.style.transform=g.shadow,h.style.opacity=.52-.32*w,d[p].style.transform=`translateX(${g.sweep}px)`,d[p].style.opacity=g.reflection,f[p].style.opacity=g.shade}}function r(c,l){let d=t.get(c);if(!d){d=document.createElement("div"),d.className="slidingCard";const w=c.dataset.id;d.innerHTML=w?`<svg viewBox="0 0 360 520"><use href="#face-${w}"/><rect width="360" height="514" rx="20" fill="#02142b" opacity=".46"/></svg>`:'<svg viewBox="-104 -150 208 300"><use href="#newBack"/></svg>',e.insertBefore(d,e.querySelector(".cardCast")),t.set(c,d),c.style.visibility="hidden"}const{x:f,y:h,angle:u,scale:m}=l,b=(f-800)*n,T=(h-o+(c.dataset.id?3*m:0))*n;d.style.transform=`translate3d(${b}px,${T}px,0) rotate(${u}deg) scale(${m*n})`}function a(){for(const c of t.keys())c.style.removeProperty("visibility");t.clear()}return{resize:s,slide:r,clear:a,sprite:i,placement:ta,handPose:Gr}}const{clamp:Ps,smoothstep:sa}=Ne,cn=Math.PI,mt=.042,ia=.0038,un=.12,yn=1.64,qn=2.03;function ra(e,t=crypto.getRandomValues(new Uint8Array(1))[0]){const n=t&1;return{face:n,server:n===e?0:1}}const jo=({picker:e,seat:t,choice:n})=>e===t?n:1-n;function Fs(e,t,n){const o=t?1:-1,s=Ps((e-un)/(yn-un),0,1),i=Ps((e-yn)/(qn-yn),0,1),r=4*s*(1-s),a=e<un?Math.sin(cn*Math.max(e/un,0)):0,c=Math.sin(i*3*cn)*(1-i)**2,l=1+.34*r+.23*sa(s,0,1)-.045*a,d=s+.048*Math.sin(2*cn*s),h=cn*(t+(n===t?8:9)*d)-.17+.12*s+.28*c,u=o*(-.33*(1-s)+.38*r*Math.sin(3*cn*s)+.17*c),m=o*(.075*(1-s)-.3*r+.04*c),b=new es().makeRotationFromEuler(new ei(h,u,m,"ZYX")),T=mt*(.8*r+.09*Math.abs(c)-.04*a);return{rotation:b,zoom:l,lift:T,x:mt*o*.64*(1-s),y:-T+mt*.045*s}}const Gn=Math.PI,In=2*Gn,di=240,aa=[["#cf9bff","#914aec","#5927b6","#351171","#1d0b48"],["#ffd193","#ff912f","#dc500f","#942810","#561508"]];function fn(e,t){return t.forEach((n,o)=>e.addColorStop(o/(t.length-1),n)),e}function at(e,t,n){e.fillStyle=n,e.beginPath(),e.arc(0,0,t,0,In),e.fill()}function la(e,t,n){const o=[...document.querySelectorAll("#bc-crest path")].map(s=>new Path2D(s.getAttribute("d")));e.save(),e.rotate(.7),e.translate(0,15),e.scale(1.48,1.48);for(const[s,i]of o.entries())e.fillStyle=s===4?n:t,e.fill(i);e.restore()}function ca(e,t){e.save(),e.rotate(.67),e.translate(0,-49),e.lineCap="round",e.strokeStyle=e.fillStyle=t,e.lineWidth=10,e.beginPath(),e.moveTo(0,71),e.lineTo(0,177),e.stroke(),e.fill(new Path2D("M-16 70H16L5 92H-5Z M-9 123H9L14 183Q0 189-14 183Z")),e.lineWidth=16,e.beginPath(),e.ellipse(0,0,60,75,0,0,In),e.stroke(),e.clip(),e.lineWidth=4,e.beginPath();for(let n=-70;n<=70;n+=14)e.moveTo(n,-80),e.lineTo(n,80),e.moveTo(-65,n),e.lineTo(65,n);e.stroke(),e.restore()}function da(e,t,n,o){e.fillStyle=n,e.font="850 31px Outfit, sans-serif",e.textAlign="center";const s="BADMINTONCARD",i=[...s].map(a=>e.measureText(a).width+4),r=i.reduce((a,c)=>a+c)/412;e.save(),e.rotate(-r);for(const[a,c]of[...s].entries()){const l=i[a]/412;e.rotate(l),e.fillText(c,0,-195),e.rotate(l)}e.restore(),e.strokeStyle=n,e.lineWidth=4;for(const a of[-1,1])e.save(),e.scale(a,1),e.beginPath(),e.arc(0,0,205,-.57,1.3),e.stroke(),e.restore();e.fill(new Path2D("M0 191L11 205L0 219L-11 205Z M18 195L37 192L24 211H14Z M-18 195L-37 192L-24 211H-14Z")),t?ca(e,n):la(e,n,o)}function ua(e){const t=document.createElement("canvas");t.width=t.height=768;const n=t.getContext("2d");n.translate(384,384),n.scale(1.6,1.6);const[o,s,i,r,a]=aa[e],c=fn(n.createLinearGradient(-115,-195,91,220),["#ffffff","#b6b5d8","#777690","#efeafc","#9795ac","#ffffff"]),l=fn(n.createLinearGradient(-55,-196,86,220),[s,i,r]);at(n,240,"#292338"),at(n,238,c),at(n,227,a),at(n,224,l),at(n,186,a),at(n,183,c),at(n,179,r),at(n,173,fn(n.createRadialGradient(-60,-125,0,12,4,202),[o,s,i,r])),n.save(),n.beginPath(),n.arc(0,0,173,0,In),n.clip(),n.rotate(-.49),n.strokeStyle="#ffffff22",n.lineWidth=3,n.stroke(new Path2D("M-140-174V174 M-123-170V174 M123-175V174 M140-174V174 M-180-104H180 M-180 104H180 M0-170V-104 M0 104V175")),n.restore();const d=fn(n.createLinearGradient(-24,-127,43,107),["#fff","#e3e3fa","#fff","#b1b2d8","#faf7ff"]);for(const[f,h]of[[7,a],[4,"#88839f"],[0,d]])n.save(),n.translate(0,f),da(n,e,h,a),n.restore();return t}function fa(e,t,n,o,s,i){e.save(),e.rotate(Math.atan2(n,t)-Gn/2);const r=di,a=r*o;e.beginPath(),e.ellipse(0,s,r,a,0,0,Gn),e.ellipse(0,-s,r,a,0,Gn,0,!0),e.closePath(),e.fillStyle=fn(e.createLinearGradient(-r,0,r,0),["#3b3151","#a8a4c7","#fafbff","#8683a5","#4b4561","#b2acc9","#534868"]),e.fill(),e.clip();for(let c=0;c<104;c++){const l=c/104*In+i,d=Math.cos(l);if(d<.05)continue;const f=r*Math.sin(l),h=a*d;e.fillStyle="#17172d8c",e.fillRect(f,h-s*.83,5*d,s*1.66),e.fillStyle="#ffffffaf",e.fillRect(f+5*d,h-s*.83,2*d,s*1.66)}e.restore()}function Vs(e,t,n){const o=e.getContext("2d"),s=n.rotation.elements,i=s[10]<0?-1:1,r=s[8]*i,a=s[9]*i,c=Math.abs(s[10]),l=di*ia/mt;o.clearRect(0,0,e.width,e.height),o.save(),o.translate(e.width/2,e.height/2),o.scale(e.width/504,e.height/504),c<.999&&fa(o,-r,-a,c,l*Math.hypot(r,a),Math.atan2(s[2],s[6])),o.transform(s[0],s[1],i*s[4],i*s[5],r*l,a*l),o.drawImage(t[i===1?0:1],-240,-240,480,480),o.beginPath(),o.arc(0,0,238,0,In),o.clip();const d=(r+a*.65)*295,f=o.createLinearGradient(-280+d,-143,280+d,143);f.addColorStop(0,"#fff0"),f.addColorStop(.36,"#ffffff08"),f.addColorStop(.49,"#ffffff4a"),f.addColorStop(.5,"#ffffff0d"),f.addColorStop(.73,"#fff0"),f.addColorStop(1,"#1b0c391c"),o.fillStyle=f,o.fillRect(-240,-240,480,480),o.restore()}const qt=["Violet","Orange"];function ui({duo:e,reduced:t,cue:n,online:o,choose:s,leave:i},r){const a=document.createElement("dialog");a.id="toss",a.setAttribute("aria-labelledby","tossTitle"),a.setAttribute("aria-describedby","tossHint"),a.innerHTML=`
    <button class="leaveToss" aria-label="Retour">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 5L19 19M5 19L19 5"/></svg>
    </button>
    <div class="tossTitle" role="status" aria-atomic="true">
      <div>Tirage au sort</div>
      <h2 id="tossTitle">Qui sert en premier ?</h2>
      <p id="tossHint"></p>
    </div>
    <div class="tokens"></div>
    <div class="tossReadout"></div>`;const c=a.querySelector("h2"),l=a.querySelector("p"),d=a.querySelector(".leaveToss"),f=a.querySelector(".tokens"),h=a.querySelector(".tossReadout");l.textContent=e?"Joueur 1, choisissez une couleur. Si elle sort, vous servez.":"Choisissez une couleur. Si elle sort, vous servez.";const u=qt.map((w,x)=>ua(x)),m=qt.map((w,x)=>{const g=document.createElement("button");return g.className="tokenPick",g.dataset.side=x,g.innerHTML='<i></i><canvas width="640" height="640" aria-hidden="true"></canvas><span></span>',g.querySelector("span").textContent=w,g.setAttribute("aria-label",w+(x?" · Raquette":" · Volant")),Vs(g.querySelector("canvas"),u,Fs(0,x,x)),g.onclick=async()=>{if(!o)return T(x);for(const p of m)p.disabled=!0;if(await s(x),!a.dataset.state&&a.open)for(const p of m)p.disabled=!1},f.append(g),g});document.body.append(a),a.showModal(),a.focus({preventScroll:!0});function b(){a.close(),a.remove()}if(d.onclick=b,a.oncancel=w=>{w.preventDefault(),!o&&!a.dataset.state&&b()},o){const w=o.seat?o.host:o.guest,x=o.picker===o.seat;if(c.textContent=x?"Choisissez votre couleur":w+" choisit sa couleur",l.textContent=x?w+" recevra l’autre couleur. La face tirée donne le service.":"Vous recevrez l’autre couleur. La face tirée donne le service.",!x)for(const g of m)g.disabled=!0;return a.classList.toggle("awaitColor",!x),d.setAttribute("aria-label","Quitter le match"),d.onclick=()=>{d.textContent="Confirmer le départ",d.onclick=i},{close:b,reveal(g){o=g,a.classList.remove("awaitColor"),T(g.choice)}}}function T(w){if(a.dataset.state)return;const{face:x,server:g}=o?{face:o.face,server:o.game.server}:ra(w);a.dataset.state="air",d.hidden=!0;for(const k of m)k.disabled=!0;a.focus({preventScroll:!0});const p=m[w];p.classList.add("picked");const y=p.querySelector("canvas"),v=p.querySelector("i");h.textContent=o?"Vous · "+qt[jo(o)]+"   /   "+(o.seat?o.host:o.guest)+" · "+qt[1-jo(o)]:(e?"Joueur 1":"Votre choix")+" · "+qt[w];let S=t?qn:0,L=performance.now();const A=[[un,"flip"],[yn,"land"],[yn+.13,"rock"]];function I(k){if(!a.open)return;const C=document.hidden?0:Math.min(.08,(k-L)/1e3);if(L=k,S+=Math.max(C,0),!t&&A.length&&S>=A[0][0]&&n(A.shift()[1]),a.dataset.state==="air"){const O=Fs(S,w,x),H=100*(O.x/mt+(w?-.64:.64));if(Vs(y,u,O),y.style.transform=`translate3d(${H}%, ${100*O.y/mt}%, 0) scale(${O.zoom})`,v.style.transform=`translateX(${H}%) scale(${O.zoom+O.lift/mt})`,v.style.opacity=Math.max(.14,1-O.lift/mt),S>=qn){const P=e?"Le joueur "+(g+1)+" sert":g?"L’ordinateur sert":"Vous servez !";if(c.textContent=P,l.textContent=e?"Le joueur "+(2-g)+" reçoit le service.":g?"À vous de jouer le retour.":"L’ordinateur joue le retour.",o){const D=o.seat?o.host:o.guest;c.textContent=g?D+" sert":"Vous servez !",l.textContent=g?"À vous de jouer le retour.":D+" joue le retour."}h.textContent=qt[x],h.dataset.side=x,a.dataset.state="result",t&&n("land")}}S<qn+1.8?requestAnimationFrame(I):(b(),r(g,o,w))}I(L)}}const Qt={serve:950,think:1250,draw:800,place:620,read:700,still:900},ha=1.25,hn=Math.PI*2,{sin:bn,cos:eo}=Math;function pa(){const e=[],t=[],n=[],o=[[16,.3],[18,1.9],[21,3.8],[26,5],[38,6.1],[52,7.15],[62,7.55],[65,7.2],[67.5,6.1],[69.7,4.3],[71.2,2.1],[72,.16]],s=[-1,-.75,-.5,-.25,-.07,0,.07,.25,.5,.75,1];for(let a=0;a<16;a++)for(const[c,[l,d]]of o.entries()){const f=a*hn/16+l*.0016;for(const[h,u]of s.entries()){const m=d*u,b=9.7+(l-7)*.342+m*.215-1.22*u*u+.32*(1-Math.min(1,Math.abs(u)*12)),T=e.length/3,w=T-s.length;e.push(b*bn(f)+m*eo(f),l+.32*bn(a*4.85),b*eo(f)-m*bn(f)),t.push((u+1)*.5,l/72),c&&h&&n.push(w-1,w,T,T,T-1,w-1)}}const i=new pr;i.setAttribute("position",new As(e,3)),i.setAttribute("uv",new As(t,2)),i.setIndex(n),i.computeVertexNormals();const r=new Jn({color:16251903,roughness:.61,side:ti});return r.onBeforeCompile=a=>{a.vertexShader=`varying vec2 vane;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vane=uv;`),a.fragmentShader=`varying vec2 vane;
`+a.fragmentShader.replace("#include <color_fragment>",`
      float edge = abs(vane.x*2.0-1.0);
      float barbs = 6.28318 * (vane.y*71.0-edge*5.7-edge*edge);
      float grooves = (0.075*sin(barbs)+0.024*cos(1.97*barbs))*(1.0-smoothstep(0.5,3.8,fwidth(barbs)));
      vec3 shade = mix(vec3(0.44,0.55,0.68), vec3(0.92,0.97,1.0),smoothstep(0.22,0.66,vane.y));
      shade *= 1.0 - 0.22*smoothstep(0.63,1.0,1.0-vane.x) + grooves;
      diffuseColor.rgb *= mix(vec3(1.05),shade,smoothstep(0.02,0.07,edge));
    `)},new Mt(i,r)}function ma(e){const t=new Ko;t.name="Volant",t.scale.setScalar(.001);const n=(h,u=.43)=>new Jn({color:h,roughness:u}),o=n(16775658,.69),s=n(2235451,.32),i=n(10048498,.28),r=n(15002098);o.bumpMap=e,o.bumpScale=13e-5;function a(h,u){t.add(new Mt(new hr(h.map(m=>new ts(...m)),96),u))}const c=Array.from({length:33},(h,u)=>[13*eo((u-32)*hn/128),13*bn((u-32)*hn/128)]);a([...c,[13,1.6],[12.95,2],[13,2.3],[13,7.6],[12.7,8],[0,8]],o),a([[12.96,2.5],[13.17,2.7],[13.17,3.8],[13,3.8],[13,6.65],[13.17,6.65],[13.17,7.6],[12.85,8.05],[12.35,8.1],[12.32,7.95]],s),a([[13.18,3.8],[13.19,6.65]],i),a([[13,1.28],[13.05,1.95]],s),t.add(pa());const l=new No(.38,.85,41,10),d=new dr(l,r,16),f=new ur;for(let h=0;h<16;h++){const u=h*hn/16+.043;f.position.set(16.45*bn(u),26.6,16.45*eo(u)),f.rotation.set(0,u,0),f.rotateX(.33),f.updateMatrix(),d.setMatrixAt(h,f.matrix)}t.add(d);for(const h of[14.2,20.2,23.1]){const u=10.4+(h-7)*.342;a([[u-.8,h-.82],[u+.07,h-.72],[u+.51,h+.62],[u+.29,h+.85],[u-.89,h+.85],[u-1.4,h-.82]],r);const m=new Mt(new fr(u+.39,.23,6,96),r);m.position.y=h,m.rotation.x=hn/4,t.add(m)}return t}function ga(){let e=4311;const t=new Uint8Array(256*256*4);for(let o=0;o<t.length;o+=4)e=Math.imul(e,1664525)+1013904223>>>0,t[o]=t[o+1]=t[o+2]=e>>>24,t[o+3]=255;const n=new mr(t,256,256);return n.wrapS=n.wrapT=gr,n.generateMipmaps=!0,n.magFilter=yr,n.minFilter=br,n.needsUpdate=!0,n}function ya(e,t,n,o,s,i=!1){const r=new ni({defines:i?{AT_NET:1}:{},uniforms:{stands:{value:s||e},cork:{value:t},skirt:{value:n},grain:{value:e},mark:{value:0},hit:{value:o},focal:{value:1}},depthWrite:!1,depthTest:!1,vertexShader:`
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
    `}),a=new Mt(new oi(2,2),r);return a.name="Tapis",a.renderOrder=-10,a.frustumCulled=!1,a}const{lerp:pn,smoothstep:zt}=Ne,$o=4.65,Be=3.12,zn=3.68,Un=[.12,.84,1.49,2.06,2.56],fi=.14,to=.013,fo=.017;function hi(e,t){const n=Math.max(0,1-e/Be)*2.32,o=n*(1+.12*n**2),s=Math.max(0,e-Be)/1.24,r=["lift","clear","lob","netDrop","spin","drop","defense"].includes(t)?.051:t==="smash"?.12:.087,a=r*(1+.32*o),c=.157+.029*o,l=Ne.clamp(s/.63,0,1),d=l*(.45+.55*l),f=zt(s,.63,.95),h=Math.sin(f*Math.PI),u=fo-a*o+.083*(d*(1.16-.16*d))+.023*f,m=to+c*o+.073*d*(1-d)+.0022*h,b=-.024*o-.017*d-.004*f,T=Math.atan2(r*(1+.64*o),.157+.058*o),w=pn(T,-1.295,zt(s,0,.72))+.064*h,x=(t==="slice"||t==="spin"?8.6:4.7)*(-o+.35*d);return{x:u,y:m,z:b,tilt:w,spin:x,descent:c*o}}function ls(e,t=!1){const n=new Jo,o=new Ks(29,16/9,.025,t?9:3),s=ga(),i=ma(s),r=new pt,a=new ts(fo,0),c=ya(s,i.position,r,a,e,t),l=new si(15659007,7446957,1.87),d=new $n(16774371,2.45);d.position.set(-.55,1,.48);const f=new $n(13229311,2.6);f.position.set(.66,.34,-.88);const h=new $n(15658495,.82);return h.position.set(.56,.29,1),n.add(c,i,l,d,f,h),{scene:n,camera:o,bird:i,mat:c,skirt:r}}function ba(e){const{scene:t,camera:n,bird:o,mat:s,skirt:i}=ls(e),r=new pt;function a(c,l="lift"){const{x:d,y:f,z:h,tilt:u,spin:m,descent:b}=hi(c,l);o.position.set(d,f,h),o.rotation.set(-.14,0,u,"XZY"),o.rotateY(m),i.set(0,.061,0).applyQuaternion(o.quaternion).add(o.position);const T=zt(c,0,Be+.13),w=zt(c,Be+.18,zn+.58),x=zt(c,zn-.22,$o),g=1-zt(c,Be-.5,Be),p=.945*b+.016*Math.expm1(-b/.018);r.set(pn(.007,.012,w)+(d-fo)*.91*g,pn(.046,.001,w)+p,.003+h*g);const y=pn(-.31,.22,T)+.26*w+.045*x,v=pn(.065,.405,T)+.59*w+.08*x,S=(.296+.55*b-.134*w-.012*x)*Math.max(1,1.09/n.aspect);n.position.setFromSphericalCoords(S,Math.PI/2-v,y).add(r),n.lookAt(r),n.focus=S,s.material.uniforms.focal.value=S,s.material.uniforms.mark.value=c>=Be?1:0}return a(0),{scene:t,camera:n,at:a,duration:$o,fps:60,keys:[0,.2,1,1.8,2.68,Be-.017,Be,Be+.017,3.37,zn,3.93,4.4]}}const pi=Object.freeze(Object.defineProperty({__proto__:null,beats:Un,build:ba,duration:$o,impact:Be,landing:fo,motion:hi,radius:to,replayStage:ls,revealTime:fi,verdict:zn},Symbol.toStringTag,{value:"Module"})),{smoothstep:Ht,lerp:mi,clamp:Ds}=Ne,He=1.06,Oe=He+.26,et=Oe+1.32,gi=et+.22,_o=3.78,cs=1.395,yi=.058,Ao=Math.PI*yi/(Oe-He);function ds(e){if(e<=He)return 0;const t=(e-He)*Math.PI/(Oe-He);return yi*Math.sin(t)*Math.exp(-7*Math.max(0,e-Oe))}function bi(e,t="short_serv"){const n=Math.max(0,He-e),o=Ht(e,He,Oe),s=Math.max(0,e-Oe),i=Ds(s/(et-Oe),0,1),r=Math.min(1,i*i*(2.7-1.7*i)),a=Ds((e-et)/.34,0,1),c=Ht(e,et+.08,et+.54),l=t==="long_serv"?.18:.08,d=-to+(e<=Oe?ds(e)-Ao*n*(1+.33*n):-.21*(1-Math.exp(-Ao*s/.21))-.046*a),f=mi(cs-.009*o,to,r)-n*(l*Ao+.077*n)+.068*a*(1-a),h=-.074*n+.032*i+.008*a,u=Math.PI/2+l+.19*n-.37*o-(1.32+l)*Ht(s,0,.54)+.22*Math.sin(10*s)*Math.exp(-2.2*s)+1.4*c,m=-5.2*n+.73*o+2.4*i+.6*a;return{x:d,y:f,z:h,tilt:u,spin:m,down:r}}function va(){const e=new oi(6.1,.76,340,76);e.rotateY(-Math.PI/2),e.translate(0,1.524-.38,0);const t=new ni({side:ti,uniforms:{bend:{value:0},elapsed:{value:0},centre:{value:new ts(cs,0)},cork:{value:new pt}},vertexShader:`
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
      }`,transparent:!0,depthWrite:!1}),n=new Mt(e,t);return n.name="Filet",n}function wa(e){const{scene:t,camera:n,bird:o,skirt:s,mat:i}=ls(e,!0),r=va();t.add(r);const a=new Mt(new No(.026,.03,1.555,24),new Jn({color:3416418,roughness:.48}));a.position.set(0,.7775,-3.06);const c=new Mt(new No(.027,.027,.018,24),new Jn({color:12297197}));c.position.y=.775,a.add(c),t.add(a);const l=r.material.uniforms,d=new pt;function f(h,u){const{x:m,y:b,z:T,tilt:w,spin:x,down:g}=bi(h,u);o.position.set(m,b,T),o.rotation.set(-.09,0,w,"XZY"),o.rotateY(x),s.set(0,.061,0).applyQuaternion(o.quaternion).add(o.position),l.cork.value.copy(o.position),l.bend.value=ds(h),l.elapsed.value=h-He,l.centre.value.set(cs-.009*Ht(h,He,Oe),0);const p=Ht(h,0,He+.14),y=Ht(h,Oe,et),v=Ht(h,et-.05,_o),S=Math.max(1,1.14/n.aspect),L=(mi(.94,.46,p)+.25*Math.sin(y*Math.PI)-.1*v)*S,A=.07+.13*p+.19*y+.23*v,I=-.13-.62*p+.47*y+.24*v;d.set(m+(.183-.209*p)/S,b+.024+.033*g,T),n.position.setFromSphericalCoords(L,Math.PI/2-A,I).add(d),n.lookAt(d),n.focus=L,i.material.uniforms.focal.value=L}return f(0),{scene:t,camera:n,at:f,duration:_o,fps:60,keys:[0,.45,He,He+.13,Oe,1.86,2.3,et,gi,3.55]}}const vi=Object.freeze(Object.defineProperty({__proto__:null,build:wa,deflection:ds,duration:_o,ground:et,impact:He,motion:bi,release:Oe,verdict:gi},Symbol.toStringTag,{value:"Module"})),Ma=""+new URL("gymnase-BOnuhqdk.webp",import.meta.url).href,{smoothstep:So}=Ne;let Ut;function Ta(){const e=document.createElement("canvas"),t=e.getContext("webgl2",{antialias:!0,alpha:!1});if(!t)return null;const n=new ii({canvas:e,context:t}),o=new vr().load(Ma);return e.addEventListener("webglcontextlost",()=>{Ut=null}),n.setSize(16,16,!1),{renderer:n,hall:o,plans:new Map}}function wi(e){if(Ut===void 0&&(Ut=Ta()),!Ut)return null;const{renderer:t,hall:n,plans:o}=Ut,s=e==="serveOut"?vi:pi;if(!o.has(s)){const i=s.build(n);t.render(i.scene,i.camera),o.set(s,{renderer:t,...i})}return o.get(s)}function La(e,t,n,o,s,i){const r=wi(i);if(!r)return null;const a=i==="serveOut",{renderer:c,camera:l,scene:d,at:f,duration:h}=r,{impact:u,verdict:m}=a?vi:pi,b=document.createElement("div");b.id="review",b.dataset.move=i,b.setAttribute("role","status"),b.setAttribute("aria-label","Arbitrage vidéo. Espace pour passer."),b.innerHTML=`
    <div class="replayFlag">
      <b><svg viewBox="0 0 24 24"><path d="M5 9A8 8 0 1 1 5 16M5 3V9H11" stroke="currentColor" stroke-width="2.4" fill="none"/><path d="M10 8.6V16L16 12Z" fill="currentColor"/></svg>Challenge</b>
      <span></span>
    </div>
    <svg class="replayBrand" viewBox="0 0 882 338"><g fill="currentColor" transform="translate(49 61) rotate(-3.9) skewX(-12) scale(.955 1)">
      <use href="#bc-top"/><use href="#bc-card"/><use href="#bc-crest" transform="translate(117 189) skewX(12) rotate(5) scale(.94)"/>
    </g></svg>
    <div class="decision" aria-hidden="true"><b>OUT</b></div>`,a&&(b.querySelector(".replayFlag b").lastChild.textContent="Ralenti",b.querySelector(".decision b").textContent="Faute de service"),b.querySelector("span").textContent=t,b.prepend(c.domElement),b.onclick=s;const T=()=>{I(),b.hidden=!0};c.domElement.addEventListener("webglcontextlost",T),e.inert=!0,document.body.append(b);const w=b.querySelector(".decision");let x,g,p=0,y,v,S=!1,L=!1,A=!1;function I(){y==null||y(),y=void 0}function k(H){if(document.hidden||H>=h)return I();const P=performance.now()/1e3-H;y&&Math.abs(P-v)<.09||(I(),y=o("serviceFault",H),v=P)}a&&document.addEventListener("visibilitychange",I);function C(H){if(!Ut)return;if(x!==innerWidth||g!==innerHeight){x=innerWidth,g=innerHeight,l.aspect=x/g,l.updateProjectionMatrix();const G=Math.min(devicePixelRatio,2,Math.sqrt(2304e3/(x*g)));c.setSize(Math.round(x*G),Math.round(g*G),!1)}const P=H*h;f(P,n),c.render(d,l);const D=110*(1-So(P,0,.165)),V=110*(1-So(P,h-.18,h));b.style.clipPath=`polygon(${D-10}% 100%, ${D}% 0, ${V}% 0, ${V-10}% 100%)`;const $=So(P,m,m+fi);for(w.style.opacity=$,w.style.transform=`translateY(${(1-$)*25}%) skewX(-11deg)`,a&&(k(P),y&&P>=Oe&&P<Oe+.4&&(S=!0));!a&&p<Un.length&&P>=Un[p];)!document.hidden&&P-Un[p]<.11&&(y=o("heartbeat",p)),p++;!a&&!L&&P>=u&&(L=!0,I()),!A&&P>=m&&(A=!0,a||I(),b.setAttribute("aria-label",a?"Faute de service":"Volant dehors"))}function O(){return I(),a&&document.removeEventListener("visibilitychange",I),c.domElement.removeEventListener("webglcontextlost",T),b.remove(),e.inert=!1,c.setSize(16,16,!1),S}return C(0),{ms:h*1e3,render:C,silence:I,finish:O}}const Aa=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 882 338" fill-rule="evenodd" role="img" aria-label="BadmintonCard">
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
`,Mi=""+new URL("trophy-DeDc90BK.webp",import.meta.url).href,Ea={online:'<circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c-5.8 5-5.8 14 0 19 5.8-5 5.8-14 0-19Z"/>',lock:'<rect x="4" y="10" width="16" height="11" rx="3"/><path d="M7 10V7a5 5 0 0 1 10 0v3M12 15v2"/>',clock:'<circle cx="12" cy="13.5" r="8.5"/><path d="M10 2h4M12 2v3M18 7l2-2M12 9v5l3 2"/>',cards:'<path d="M7 16 4 15a2 2 0 0 1-1.3-2.5l3-9A2 2 0 0 1 8.3 2L15 4"/><rect x="8" y="6" width="13" height="16" rx="2.5"/><path d="m14.5 10 3 4-3 4-3-4z"/>',book:'<path d="M2 4q6-2 10 1 4-3 10-1v16q-6-2-10 1-4-3-10-1zM12 5v16"/>',volume:'<path d="M2 9h4l5-5v16l-5-5H2ZM15 8q4 4 0 8M18 5q7 7 0 14"/>',mute:'<path d="M2 9h4l5-5v16l-5-5H2ZM16 9l6 6m-6 0 6-6"/>',gear:'<circle cx="12" cy="12" r="3.3"/><path d="M10 2h4l.7 2.4 2 .9 2.2-1.2 2.5 3.8-1.8 1.8.2 2.3 2 1.7-1.9 4.1-2.5-.3-1.7 1.3-.1 2.4-4.4.9-1.2-2.3-2.1-.7-2 1.1-3.1-3.5L4 14.5l-.5-2.1-2-1.5 1.4-4.1 2.6.1 1.7-1.5-.1-2.1z"/>',play:'<path fill="currentColor" stroke="none" d="M5 4.3Q5 .9 8.1 2.7l13.1 7.6q2.8 1.7 0 3.4L8 21.3Q5 23 5 19.7Z"/>',resume:'<path d="M3 11a9 9 0 1 1 2 7M3 4v7h6M12 7v5l3 2"/>',duo:'<circle cx="9" cy="8" r="3.8"/><path d="M2 21v-2a6 5 0 0 1 6-5h2a6 5 0 0 1 6 5v2M16 4.4a3.8 3.8 0 0 1 0 7.2M18 14a5 5 0 0 1 4 5v2"/>',target:'<path d="M20.7 10a9 9 0 1 1-7-7M16.5 11a5 5 0 1 1-4-4M12 12l5-5m0 0V4l4-3v3h3l-4 3z"/>',next:'<path d="m9 5 7 7-7 7" stroke-width="2.4"/>',envelope:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>'};function ae(e){return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+Ea[e]+"</svg>"}function xa(){for(const r of document.querySelectorAll("i[data-icon]"))r.innerHTML=ae(r.dataset.icon);const e=document.getElementById("home"),t=e.querySelector(".fan");let n=0,o=0,s=0;function i(){n=0,t.style.transform=`rotateX(${s*-4}deg) rotateY(${o*4}deg)`,t.style.setProperty("--shine-offset",(o*64-8)*.73+"%")}document.addEventListener("visibilitychange",()=>e.classList.toggle("hiddenTab",document.hidden)),e.addEventListener("pointerleave",()=>{o=s=0,n||(n=requestAnimationFrame(i))}),e.addEventListener("pointermove",r=>{r.pointerType!=="mouse"||document.body.classList.contains("still")||e.hidden||(o=r.clientX/innerWidth-.5,s=r.clientY/innerHeight-.5,n||(n=requestAnimationFrame(i)))})}const Re=e=>document.getElementById(e),De=(e,t)=>{e.innerHTML=t};function Bs(e,t,n){const o=e.cloneNode();o.setAttribute("stroke","#fff"),o.setAttribute("stroke-width",t),o.setAttribute("opacity",n),e.before(o)}function Ra(e,t){e.firstElementChild.setAttribute("fill",t?"url(#forest)":"url(#night)");const n=[...e.querySelectorAll(".whiteBird")];for(const o of n)o.removeAttribute("class"),o.firstElementChild.setAttribute("href","#nacre");if(n.length===2){const[o,s]=n.map(r=>r.transform.baseVal.getItem(0).matrix),i=Math.hypot(o.e-s.e,o.f-s.f);if(i<80)for(const r of n)r.firstElementChild.setAttribute("transform",`scale(${i/80})`)}if(t){for(const o of e.querySelectorAll('path[stroke-linecap="round"][stroke-dasharray]'))o.setAttribute("stroke-width",8.3),o.setAttribute("stroke-dasharray","8 14"),Bs(o,11,.58);for(const o of e.querySelectorAll("circle"))Bs(o.previousElementSibling,13,.8),o.setAttribute("r",15),o.setAttribute("stroke","#fff"),o.setAttribute("stroke-width",3.5),o.insertAdjacentHTML("afterend",'<rect x="-10" y="-10" width="20" height="10" rx="5" fill="#fff" opacity=".19"/>')}}function ka(e){const t=Re("face-"+e),n=t.querySelector("text"),o=t.querySelector('g[transform="translate(31 77)"]'),s=ie[e][0].move,i=e<5?"red":"amethyst",r=n.textContent,a=Math.min(48,Math.floor(640/r.length)),c=s==="smash"&&r==="SMASH",l=s==="joker",d=l?"night":i;s==="winPoint"?De(o,`<rect width="298" height="412" rx="6" fill="#21123f"/>
       <path d="M0 6Q0 0 6 0H292Q298 0 298 6V137L186 199H112L0 137Z" fill="url(#night)"/>
       <path d="M0 109L112 171H186L298 109V137L186 199H112L0 137Z" fill="#7651c6" opacity=".27"/>
       <path d="M0 137L112 199H186L298 137" fill="none" stroke="url(#foil)" stroke-width="2" opacity=".6"/>
       <image x="19" y="12" width="260" height="234" href="${Mi}"/>
       <g font-family="Barlow" font-size="70" font-style="italic" font-weight="900" text-anchor="middle">
         <text x="149" y="311" fill="url(#bc-silver)">POINT</text>
         <text x="149" y="375" fill="url(#award)">GAGNANT</text>
       </g>`):Ra(o,!!ie[e][0].from||l),De(t,`<rect y="6" width="360" height="514" rx="20" fill="#716492"/>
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
   </g>`),o.nextElementSibling.firstElementChild.setAttribute("stroke","#def9e9"),o.nextElementSibling.firstElementChild.setAttribute("stroke-width",4.4),Re("post").children[2].setAttribute("fill","#86d1ce"),Re("post").children[0].setAttribute("fill","#01191b")}function Ti(e,t){const n=document.createElement("table");n.className="setTable",n.setAttribute("aria-label","Score par set");const o=n.createTHead().insertRow(),s=(r,a,c)=>{const l=document.createElement("th");l.scope=c,l.textContent=a,r.append(l)};s(o,"Joueur","col");for(let r=1;r<=3;r++)s(o,"Set "+r,"col");const i=n.createTBody();return e.forEach((r,a)=>{const c=i.insertRow();s(c,r,"row");for(let l=0;l<3;l++){const d=t[l],f=c.insertCell();f.textContent=d?d[a]:"–",d&&d[a]>d[1-a]&&(f.className="leading")}}),n}function Ia(e,t){const{top:n,server:o,history:s}=e,i=m=>m==="Ordinateur"?"L’ordinateur":m,r=e.phase==="let",a=r?e.turn:1-o,c=i(t[a]),l=c==="Vous",d=s.slice(0,-2).findLast(m=>m.move!=="draw"&&m.move!=="point"),f=d&&Bt(d.move,d.from,d.winPoint),h=Bt(n.move,n.from),u=m=>({ids:[n.id],title:h,detail:m});if(n.winPoint!==void 0)return{ids:[n.id,n.winPoint],title:h+" + Point gagnant",detail:c+(l?" n’aviez":" n’avait")+" pas de Challenge OUT pour contrer ce coup."};switch(n.move){case"calledOut":return u(f?(t[o]==="Vous"?"Vous avez":i(t[o])+" a")+" contré « "+f+" » en annonçant le volant dehors.":e.pointReason);case"serveOut":return u("Le volant touche le filet et retombe côté serveur. Le réceptionneur marque le point.");case"winningSmash":return u((f?"Après « "+f+" », cette":"Cette")+" carte spéciale remporte le point en l’absence de Challenge OUT.");default:return e.draws===3||!e.deck.length?u((e.draws===3?c+(l?" n’avez":" n’a")+" trouvé aucun retour en trois pioches.":"La pioche est vide et aucun retour n’est possible.")+(r?(l?" Votre":" Son")+" Let du set est utilisé et personne ne marque.":"")):u(e.pointReason)}}function Ca(e,t,n,o,s){const{mode:i,goal:r,time:a,points:c,breakdown:l}=e;o.setAttribute("role","group"),o.setAttribute("aria-label","Dernier point"),o.append(s);const d=document.createElement("div");d.className="finalMeta",d.innerHTML=`<span>${i} · ${r} points</span><span>${ae("clock")}<span class="sr">Durée du match</span>${a}</span>`,n.before(d);const f=document.createElement("div");f.className="pointStrip",f.setAttribute("role","img"),f.setAttribute("aria-label","Points dans l’ordre du match. "+c.map(g=>t[g]).join(", "));let h=[0,0],u=0;for(const g of c){h[g]++;const p=document.createElement("span");p.dataset.side=g,p.dataset.set=u+1,p.title="Set "+(u+1)+" · "+t[g]+" · "+h.join(" – "),h.every((y,v)=>e.sets[u][v]===y)&&(h=[0,0],u++,u<e.sets.length&&(p.className="setBreak")),f.append(p)}const m=document.createElement("div");m.className="figures";const b=(g,p,y)=>{const v=document.createElement("div");v.title=y,v.setAttribute("role","group"),v.setAttribute("aria-label",`${g}. ${t[0]} ${p[0]}, ${t[1]} ${p[1]}.`),v.innerHTML=`<b>${p[0]}</b><span>${g}</span><b>${p[1]}</b>`,m.append(v)},T=document.createElement("div");T.className="rallyRecord";const w=document.createElement("div");w.className="statPeriod",w.setAttribute("role","group"),w.setAttribute("aria-label","Statistiques du match ou par set"),m.setAttribute("aria-live","polite");function x(g){const{hits:p,winners:y,outs:v,longest:S,smashes:L,faults:A}=g===0?e:l[g-1];Array.from(w.children).forEach((I,k)=>I.setAttribute("aria-pressed",String(g===k)));for(const I of f.children)I.style.opacity=g&&Number(I.dataset.set)!==g?"0.18":"1";m.replaceChildren(),b(p[0]+p[1]+" coups joués",p,"Services compris. Un coup avec Point gagnant compte une seule fois."),b("Points gagnants",y,"Combinaisons gagnantes non contrées et Smash gagnant"),b("Smashs décisifs",L,"Smashs ayant remporté l’échange, avec ou sans bonus"),b("Challenges OUT",v,"Challenges OUT réussis"),b("Fautes de service",A,"Fautes commises au service"),T.innerHTML=`Plus long échange · <b>${S} coup${S>1?"s":""}</b>`}for(let g=0;g<=l.length;g++){const p=document.createElement("button");p.textContent=g?"Set "+g:"Match",p.onclick=()=>x(g),w.append(p)}x(0),n.after(Ti(t,e.sets),f,w,m,T)}function Na(e,t,n,o,s,i,r){var T,w;const a=e.querySelector(".paperBox"),c=document.createElement("div");c.id="pointCards",c.setAttribute("role","img"),c.setAttribute("aria-label",t.title),c.classList.toggle("combination",t.ids.length===2);for(const[x,g]of t.ids.entries()){if(x){const y=document.createElement("span");y.textContent="+",c.append(y)}const p=document.createElement("div");p.className="decisive",p.innerHTML='<svg viewBox="0 0 360 520" aria-hidden="true"><use href="#face-'+g+'"/></svg>',c.append(p)}a.prepend(c);const l=e.querySelector("#content"),d=document.createElement("div");d.className="pointScore",n.forEach((x,g)=>{const p=document.createElement("div");g===s&&(p.className="winner");const y=document.createElement("strong");y.textContent=o[g],p.append(x,y),d.append(p)});const f=document.createElement("div");f.className="pointInfo";const h=document.createElement("strong");h.textContent=t.title;const u=document.createElement("p");if(u.textContent=t.detail,f.append(h,u),l.prepend(d,f),r&&Ca(r,n,d,c,f),!i||!c.animate)return;for(const[x,g]of c.querySelectorAll(".decisive").entries()){const y=document.getElementById(x?"bonusCard":"playedCard").getBoundingClientRect(),v=g.getBoundingClientRect(),S=y.x+y.width/2-v.x-v.width/2,L=y.y+y.height/2-v.y-v.height/2,A=y.height/v.height,I=x?8:-3.5;g.animate([{transform:`translate(${S}px,${L}px) rotate(${I}deg) scale(${A})`},{transform:`translate(${S*.35}px,${L*.4-Math.min(60,v.height*.14)}px) rotate(${I*1.6}deg) scale(${.74+.26*A})`,offset:.52},{transform:"translateY(-3px) scale(1.025)",offset:.86},{transform:"none"}],{duration:720,delay:110*x,fill:"backwards",easing:"cubic-bezier(.27,.08,.23,1)"})}const m=t.ids.length===2,b={delay:m?420:310,duration:320,fill:"backwards",easing:"ease-out"};a.querySelector("section").animate([{opacity:0,transform:"translateY(12px)"},{opacity:1,transform:"none"}],b),(T=c.querySelector("span"))==null||T.animate([{opacity:0},{opacity:1}],b),r&&(f.animate([{opacity:0},{opacity:1}],{...b,delay:b.delay+210}),l.querySelector(".pointStrip").animate([{clipPath:"inset(0 100% 0 0)"},{clipPath:"inset(0 0 0 0)"}],{...b,delay:b.delay+360,duration:530})),(w=d.querySelector(".winner strong"))==null||w.animate([{transform:"translateY(10px) scale(.8)",opacity:0},{transform:"scale(1.14)",opacity:1,offset:.6},{transform:"none",opacity:1}],{delay:m?760:640,duration:330,fill:"backwards",easing:"ease-out"})}function Ha(e,t){const[n,o]=e;if(Ct(n,o,t)||Ct(o,n,t))return"";const s=Ct(n+1,o,t),i=Ct(o+1,n,t);return s&&i?"both":s?"left":i?"right":""}function Li(e,t){const n=Ha(e,t);return!n&&e[0]===e[1]&&e[0]>=t-1?"deuce":n}function Pa(e,t){return e[0]===t-1&&e[1]===t-1&&t<Tn(t)}function Fa(e,t){return e==="deuce"?"Égalité":e==="both"?"Point décisif":e?t[e==="left"?0:1]?"Volant de match":"Volant de set":""}function us(e,t,n,o){if(!e)return"";if(e==="deuce")return"Égalité · Deux points d’écart pour gagner";if(e==="both")return"Point décisif · Le premier à "+Tn(o)+" gagne";const s=t[e==="left"?0:1],i=s==="Vous"?"vous":s==="Ordinateur"?"l’ordinateur":/^Joueur [12]$/.test(s)?"le "+s.toLowerCase():s;return Fa(e,n)+" pour "+i}function Ai(e){const t=[0,0],n=[0,0],o=[0,0],s=[0,0],i=[0,0],r=[];let a=0,c=0,l;for(const d of e){const{player:f,move:h}=d;if(h!=="draw"){if(h==="point"){(l==null?void 0:l.player)===f&&(l.move==="calledOut"&&o[f]++,(l.move==="winningSmash"||l.move==="smash")&&s[f]++,l.move==="serveOut"&&i[1-f]++,(l.winPoint!==void 0||l.move==="winningSmash")&&n[f]++),r.push(f),c=Math.max(c,a),a=0,l=void 0;continue}if(h==="let"){c=Math.max(c,a),a=0,l=void 0;continue}(d.from||h==="winningSmash")&&(t[f]++,a++),l=d}}return{hits:t,winners:n,outs:o,smashes:s,faults:i,points:r,longest:c}}function Va(e){const t=[];let n=0;return e.forEach((o,s)=>{if(o.move!=="point")return;const i=o.set-1;t[i]??(t[i]=[]),t[i].push(...e.slice(n,s+1)),n=s+1}),t.map(Ai)}function Si(e=0){let t=e,n;return{run(o,s=performance.now()){o&&n===void 0&&(n=s),!o&&n!==void 0&&(t+=s-n,n=void 0)},elapsed(o=performance.now()){return t+(n===void 0?0:Math.max(0,o-n))},display(){const o=Math.floor(t/1e3),s=[Math.floor(o/60)%60,o%60];return o>=3600&&s.unshift(Math.floor(o/3600)),s.map(i=>String(i).padStart(2,"0")).join(":")}}}function Da(e,t){const n=document.createElement("fieldset");n.className="difficulty";const o=document.createElement("legend");o.className="modeNote",o.textContent="Niveau de l’ordinateur";const s=document.createElement("div"),i=document.createElement("p");i.setAttribute("aria-live","polite"),n.append(o,s,i),e.append(n);let r;function a(c){r=c;for(const l of s.children)l.setAttribute("aria-pressed",String(l.dataset.level===r));i.textContent=Xt[r].detail}for(const[c,l]of Object.entries(Xt)){const d=document.createElement("button");d.type="button",d.className="sub",d.dataset.level=c,d.textContent=l.name,d.onclick=()=>a(c),s.append(d)}return a(t),()=>r}const Ba=""+new URL("intro-CfGV-1Vi.mp4",import.meta.url).href,ja=""+new URL("intro-cover-DpYmWb31.webp",import.meta.url).href,Ei="bc-opening-premier-vol";function js(e){try{return sessionStorage.getItem(e?"bc-unwrapped":Ei)==="1"}catch{return!1}}function $a({gift:e=null,audible:t,manual:n=!1,onGesture:o,onPlaying:s,finish:i}){if(document.querySelector("#premiere"))return;const r=document.createElement("dialog");r.id="premiere",r.setAttribute("aria-label",(e==null?void 0:e.title)||"Ouverture de BadmintonCard"),r.innerHTML=`
    <div class="filmFrame">
      <video playsinline disablepictureinpicture preload="none"></video>
      <section class="filmNote" hidden><h2></h2><p></p><strong></strong></section>
    </div>
    <div class="filmCover" hidden><button class="launchFilm"></button></div>
    <div class="projectionTools">
      <button class="projectionSound"></button>
      <button class="skipFilm">Passer ${ae("next")}</button>
    </div>`;const a=L=>r.querySelector(L),c=a("video"),l=a(".filmCover"),d=a(".launchFilm"),f=a(".filmNote"),h=a(".skipFilm"),u=a(".projectionSound");let m=0,b=!1,T=!1;function w(){if(!b){b=!0,clearTimeout(m),document.removeEventListener("visibilitychange",p),window.removeEventListener("hashchange",w),c.pause(),c.removeAttribute("src"),c.load(),r.close(),r.remove();try{sessionStorage.setItem(e?"bc-unwrapped":Ei,"1")}catch{}location.hash==="#intro"&&history.replaceState(null,"",location.pathname+location.search),i()}}function x(){!e||!f.hidden||(f.hidden=!1,r.classList.add("reading"),h.textContent="Découvrir le jeu")}function g(){if(!(b||T)){if(!e)return w();T=!0,clearTimeout(m),c.pause(),c.removeAttribute("src"),c.poster=e.end,u.hidden=!0,x()}}function p(){T||b||!l.hidden||(document.hidden?(clearTimeout(m),c.pause()):c.play().catch(g))}function y(){u.setAttribute("aria-label",c.muted?"Activer le son du film":"Couper le son du film"),u.innerHTML=ae(c.muted?"mute":"volume")}function v(){!b&&!T&&!document.hidden&&(clearTimeout(m),m=setTimeout(g,e?5e3:3e3))}function S(){l.hidden=!0,u.hidden=!1,c.muted=!t,c.src=(e==null?void 0:e.movie)||Ba,y(),v(),c.play().catch(()=>{b||T||document.hidden||(c.muted=!0,y(),c.play().catch(g))})}if(e){l.classList.add("wrapGift");const L=document.createElement("h2");l.prepend(L),L.textContent=f.querySelector("h2").textContent=e.title,f.querySelector("p").textContent=e.message,f.querySelector("strong").textContent=e.signoff||"",l.style.backgroundImage='url("'+e.cover+'")',d.classList.add("openGift"),d.textContent="Ouvrir le cadeau"}else n||(l.classList.add("arenaCover"),l.style.backgroundImage='url("'+ja+'")',d.innerHTML=ae("play")+"Jouer");o&&r.addEventListener("click",o,{capture:!0,once:!0}),s&&c.addEventListener("playing",s,{once:!0}),l.hidden=n,u.hidden=!n,d.onclick=S,c.ontimeupdate=()=>{e&&c.currentTime>=9.64&&x(),v()},c.onended=w,c.onerror=g,u.onclick=()=>{c.muted=!c.muted,y()},r.oncancel=L=>{L.preventDefault(),w()},h.onclick=w,r.onkeydown=L=>{L.key===" "&&!L.target.matches("button")&&(L.preventDefault(),w())},document.body.append(r),r.showModal(),r.focus({preventScroll:!0}),document.addEventListener("visibilitychange",p),window.addEventListener("hashchange",w),n?S():d.focus({preventScroll:!0})}function _a(e){const t=document.getElementById("info");t.insertAdjacentHTML("afterend",`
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
    <small role="status"></small>`,document.body.append(s);const i=s.querySelector(".chatLog"),r=s.querySelector("input"),a=s.querySelector("small"),c=s.querySelector(".silence");let l,d,f=[],h=0,u=!1,m=!1,b=0;function T(){if(i.replaceChildren(),u||!f.length){const p=document.createElement("p");p.textContent=u?"Discussion masquée pour ce match.":"Seuls les deux joueurs voient cette discussion.",i.append(p)}else for(const p of f){const y=document.createElement("div");y.className=p.seat===l?"mine":"theirs",y.textContent=p.text,y.setAttribute("aria-label",(p.seat===l?"Vous":d)+" · "+p.text),i.append(y)}i.scrollTop=i.scrollHeight}function w(p){s.hidden=!p,n.setAttribute("aria-expanded",String(p)),p&&(o.setAttribute("visibility","hidden"),T(),!u&&matchMedia("(pointer: fine)").matches&&r.focus({preventScroll:!0}))}n.onclick=()=>w(s.hidden),n.onkeydown=p=>{(p.key===" "||p.key==="Enter")&&(p.preventDefault(),w(s.hidden))},s.querySelector(".chatClose").onclick=()=>w(!1),s.onkeydown=p=>{p.key==="Escape"&&(p.preventDefault(),w(!1),n.focus())},document.addEventListener("pointerdown",p=>{!s.hidden&&!s.contains(p.target)&&!n.contains(p.target)&&w(!1)});function x(p){u=p,c.textContent=u?"Afficher":"Masquer",c.setAttribute("aria-pressed",String(u)),s.classList.toggle("muted",u),T()}c.onclick=()=>x(!u);async function g(p,y){if(!p.trim()||m||u)return;const v=b;m=!0,a.textContent="";try{await e(p),v===b&&y&&r.value===p&&(r.value="")}catch(S){v===b&&(a.textContent=S.message)}finally{v===b&&(m=!1)}}s.querySelector("form").onsubmit=p=>{p.preventDefault(),g(r.value,!0)};for(const p of s.querySelectorAll(".chatQuick button"))p.onclick=()=>g(p.textContent,!1);return{start(p){l=p.seat,d=l?p.host:p.guest,s.querySelector("strong").textContent=d,t.style.display="none",n.style.display=""},update(p){var v;const y=(v=p==null?void 0:p.at(-1))==null?void 0:v.id;!y||y<=h||(s.hidden&&!u&&p.some(S=>S.id>h&&S.seat!==l)&&o.setAttribute("visibility","visible"),f=p,h=y,s.hidden||T())},reset(){b++,w(!1),r.value=a.textContent="",t.style.display="",n.style.display="none",o.setAttribute("visibility","hidden"),f=[],h=0,m=!1,x(!1)}}}const $s=e=>e.match(/.{1,4}/g).join(" "),_s=e=>e.trim().toUpperCase().replace(/[\s-]/g,""),qa=()=>Array.from(crypto.getRandomValues(new Uint8Array(32)),e=>e.toString(16).padStart(2,"0")).join("");function Fn(e,t){try{t?sessionStorage.setItem(e,JSON.stringify(t)):sessionStorage.removeItem(e)}catch{}}function qs(e){try{return JSON.parse(sessionStorage.getItem(e))}catch{return null}}async function ze(e,t={}){const n=new AbortController,o=setTimeout(()=>n.abort(),9500);try{const s=await fetch("/api/duel",{method:"POST",headers:{"Content-Type":"application/json"},cache:"no-store",body:JSON.stringify({op:e,protocol:2,...t}),signal:n.signal}),i=await s.json();if(!s.ok)throw Object.assign(new Error(i.error),{status:s.status});return i}catch(s){throw s.status?s:new Error("Connexion au salon impossible. Réessayez dans un instant.")}finally{clearTimeout(o)}}function Ga(e){const t=document.createElement("dialog");t.id="club",t.setAttribute("aria-labelledby","clubTitle"),t.innerHTML=`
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
            ${Mn.map(E=>'<label><input type="radio" name="goal" value="'+E+'" '+(E===Mn[0]?"checked":"")+"><span>"+E+"</span></label>").join("")}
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
    <p class="clubFeedback" role="status"></p>`,document.body.append(t);const n=E=>t.querySelector(E),o=n(".clubSetup"),s=n("#clubNick"),i=n("#roomCode"),r=n(".clubFeedback"),a=n(".clubList"),c=document.createElement("div");c.id="clubNotice",c.setAttribute("role","status"),document.body.append(c);const l=_a(async E=>{if(!h||!(u!=null&&u.game))return;const F=h;try{const B=await ze("chat",{...F,text:E});h===F&&l.update(B.chat)}catch(B){if(h!==F)return;if(B.status===410||B.status===403)ne(B);else throw B}});let d,f,h,u,m,b=!1,T=!1,w=0,x;const g=()=>{clearTimeout(m),w++},p=E=>{if(t.open)r.textContent=E;else{const F=document.querySelector("#toss[open], #modal[open]")||document.body;c.parentNode!==F&&F.append(c),c.textContent=E}};function y(){g(),l.reset(),d=null,f==null||f.close(),f=null,T=!1,Fn("bc-seat",null),h=u=null,c.textContent="",document.body.append(c)}function v(){g(),t.close(),location.hash&&history.replaceState(null,"",location.pathname+location.search)}function S(E){g(),c.textContent=r.textContent="",t.dataset.screen=E,t.scrollTop=0,n(".clubClose").hidden=E==="wait",t.open||t.showModal(),E!=="wait"&&n(".clubClose").focus({preventScroll:!0})}function L(E){b=E,t.toggleAttribute("aria-busy",E),t.querySelectorAll("button:not([data-full])").forEach(F=>{F.disabled=E})}function A(){n(".visibilityNote").textContent=o.elements.privacy.value==="private"?"Sur invitation uniquement. Match invisible dans la liste.":"Visible dans la liste. Tout le monde peut vous rejoindre."}o.onchange=A,A();async function I(){if(!t.open||t.dataset.screen!=="browse")return;const E=w;clearTimeout(m),n(".refresh").disabled=!0,n(".refresh").classList.add("spin");try{const{matches:F}=await ze("list");if(E!==w)return;const B=JSON.stringify(F);if(B===x)return;x=B,a.replaceChildren(),F.length||(a.innerHTML=`<div class="clubEmpty">
        <svg viewBox="0 0 170 76" aria-hidden="true">
          <path d="M12 61Q54 -6 109 34" stroke="#afa1d0" stroke-width="2.8" stroke-dasharray="6 7" fill="none"/>
          <use href="#nacre" transform="translate(126 40) rotate(119) scale(.8)"/>
        </svg>
        <strong>Aucun match public</strong>
        <p>Créez un match public pour accueillir un adversaire.</p></div>`);for(const re of F){const Se=re.status==="open",be=document.createElement("div");be.className="clubRow",be.innerHTML="<div><strong></strong><small></small></div><button></button>",be.querySelector("strong").textContent=Se?re.host:re.host+" · "+re.guest,be.querySelector("small").textContent=re.goal+" pts · "+(Se?"1 place libre":"Complet");const Xe=be.querySelector("button");Xe.textContent=Se?"Rejoindre":"En jeu",Se||(Xe.dataset.full="true"),Xe.disabled=!Se||b,Se&&(Xe.onclick=()=>V(re.code)),a.append(be)}}catch(F){E===w&&!x&&(a.textContent=F.message)}finally{E===w&&(n(".refresh").disabled=b,n(".refresh").classList.remove("spin"),m=setTimeout(I,document.hidden?16e3:4500))}}function k(E){t.classList.toggle("joinTab",E),n(".tabJoin").setAttribute("aria-pressed",String(E)),n(".tabCreate").setAttribute("aria-pressed",String(!E)),r.textContent=""}n(".tabCreate").onclick=()=>k(!1),n(".tabJoin").onclick=()=>k(!0);function C(){k(!1),S("browse"),x="",i.value="",a.textContent="Recherche des matchs…",I()}function O(E){if(s.value=qs("bc-name")||"",!E)return C();S("invite"),i.value=E,n(".clubInvite span").textContent=$s(E)}function H(){return _s(i.value.split("#match=").at(-1))}function P(){S("wait"),n(".clubDetails").textContent=u.host+" · "+(u.private?"Privé":"Public")+" · Deux sets gagnants de "+u.goal+" points",n(".shareCode").textContent=$s(u.code),n(".clubHelp").textContent=u.private?"Envoyez le lien ou le code à votre adversaire. Gardez cette page ouverte.":"Votre match apparaît dans la liste publique. Gardez cette page ouverte.",n(".linkBackup").hidden=!0,Y()}async function D(E,F){try{await navigator.clipboard.writeText(E),p(F)}catch{const B=n(".linkBackup");B.hidden=!1,B.value=E,B.select(),p("Copiez le texte sélectionné pour le partager.")}}n(".share").onclick=()=>D(location.origin+location.pathname+"#match="+u.code,"Lien copié"),n(".copyCode").onclick=()=>D(u.code,"Code copié");async function V(E){if(b)return;if(!s.value.trim())return s.focus(),p("Entrez votre pseudo pour jouer.");if(E!==void 0&&!/^[A-HJ-NP-Z2-9]{12}$/.test(E))return p("Vérifiez les 12 caractères du code ou collez le lien complet.");L(!0),r.textContent="";const F=qa(),B=s.value.trim();try{const re=E?{code:E,name:B,token:F}:{name:B,token:F,goal:Number(o.elements.goal.value),private:o.elements.privacy.value==="private"},Se=()=>ze(E?"join":"create",re),be=await Se().catch(Xe=>{if(Xe.status)throw Xe;return Se()});h={code:be.code,token:F},Fn("bc-name",B),Fn("bc-seat",h),X(be,!0)}catch(re){p(re.message)}finally{L(!1)}}o.onsubmit=E=>{E.preventDefault(),t.dataset.screen==="invite"?V(H()):n(".clubCreate").offsetWidth?V():i.focus()},n(".clubInvite").onsubmit=n(".clubCode").onsubmit=E=>{E.preventDefault(),V(H())},n(".allRooms").onclick=()=>{C(),k(!0)},n(".refresh").onclick=I,n(".clubClose").onclick=v,t.oncancel=E=>{E.preventDefault(),!b&&!h&&v()},n(".cancelRoom").onclick=async()=>{L(!0);try{await ze("leave",h),y(),C()}catch(E){E.status===410?(y(),C()):p(E.message)}finally{L(!1)}};function $(E){if(!d)return;const{button:F,other:B}=d;F.disabled=E==="closed"||E==="waiting"||T,F.textContent=E==="closed"?B+" a quitté le match":E==="waiting"?"En attente de "+B+"…":E==="invited"?"Accepter la revanche de "+B:"Revanche",E==="closed"&&(clearTimeout(m),Fn("bc-seat",null))}function G(E,F){l.reset(),d={button:E,other:F},$(u.rematch),Y()}async function q(){if(!h||!d||T)return;g();const E=w;T=!0,$(u.rematch);try{const F=await ze("rematch",{...h,since:u.revision});E===w&&(T=!1,X(F))}catch(F){if(E!==w)return;T=!1,$(u.rematch),ne(F)}}function X(E,F=!1){if(d){if(E.status==="done")return u.rematch=E.rematch,$(E.rematch),Y();d=null,e.exit(),u=null}const B=!(u!=null&&u.game),re=u==null?void 0:u.accepted;if(E.game){if(!f&&!F&&B&&!E.action&&U(E),B&&l.start(E),l.update(E.chat),f)return u=E,f.reveal(E),Y();u=E,c.textContent="",F||B||!E.action?(v(),e.begin(E,!0)):e.apply(E.action,E.game)}else E.status==="open"?(u=E,F&&P()):E.pending?(u=E,f||U(E)):E.accepted&&!re&&(u.accepted=!0,e.wait());Y()}function U(E){v(),f=e.toss(E,J,Ye,F=>{f=null,e.begin(F,!1)})}async function J(E){if(!u||T)return;g(),T=!0;const F=w;try{const B=await ze("choose",{...h,choice:E,since:u.revision});F===w&&X(B)}catch(B){F===w&&ne(B)}finally{F===w&&(T=!1)}}function Y(){var F,B;if(clearTimeout(m),!u||((F=u.game)==null?void 0:F.phase)==="over"&&(!d||u.rematch==="closed"))return;const E=((B=u.game)==null?void 0:B.turn)===0&&u.game.phase==="rally";m=setTimeout(he,document.hidden?1e4:E?2200:1050)}function ne(E){if(E.status===410||E.status===403){if(d){u.rematch="closed",$("closed");return}const F=!!(u!=null&&u.game);y(),F&&e.exit(),C(),p(E.message);return}p(E.message),Y()}async function he(){if(!h)return;if(b||T||document.hidden&&(u==null?void 0:u.status)==="live")return Y();const E=!!(!d&&(u!=null&&u.game)&&!e.canSync()),F=w;try{const B=await ze("watch",{...h,since:u==null?void 0:u.revision,presenceOnly:E});if(F!==w||T||(B.away?p("Adversaire déconnecté · reprise possible pendant "+B.away+" s"):c.textContent="",!d&&(u!=null&&u.game)&&(l.update(B.chat),E||!e.canSync())))return;X(B,!u)}catch(B){F===w&&ne(B)}finally{F===w&&Y()}}async function Ge(E){if(!u||T)return;g(),T=!0;const F=w,B=setTimeout(()=>p("Envoi du coup…"),1200);try{const re=await ze("move",{...h,since:u.revision,action:E});if(F!==w)return;T=!1,c.textContent="",X(re)}catch(re){if(F!==w)return;T=!1,e.retry(),ne(re)}finally{clearTimeout(B)}}async function Ye(E=!1){if(T||!h)return;const F=h;y(),e.exit(),E===!0&&O();try{await ze("leave",F)}catch{}}document.addEventListener("visibilitychange",()=>{!document.hidden&&h&&u&&!T&&(g(),he())});function an(){const E=document.getElementById("online");if(location.protocol==="file:")return;E.hidden=!1,E.onclick=()=>O();const F=_s(location.hash.split("#match=")[1]||"");if(h=qs("bc-seat"),h!=null&&h.code){S("restore"),n(".clubClose").hidden=!1,n(".clubTop h2").textContent="Reconnexion au match…";const B=()=>{n(".clubTop h2").textContent="Salons de test",n(".clubClose").onclick=v};n(".clubClose").onclick=()=>{B(),y(),v()};const re=w,Se=async()=>{if(!(!h||w!==re))try{const be=await ze("watch",h);h&&w===re&&(B(),X(be,!0))}catch(be){if(re!==w)return;be.status===403||be.status===410?(B(),y(),O(F),p(be.message)):(p("Reconnexion en cours…"),m=setTimeout(Se,2400))}};Se()}else(F.length===12||location.hash==="#en-ligne")&&O(F)}return{init:an,send:Ge,leave:Ye,open:O,final:G,rematch:q,busy:()=>T}}const ot=[{title:"L’amorti",task:"Le service arrive au fond à droite. Choisissez Lob / Amorti et gardez Point gagnant pour plus tard.",hint:"Jouez un amorti au filet",move:"drop",answer:"Le volant a franchi le filet et il est retombé tout près. Suivez toujours le tracé qui part de la zone de réception."},{title:"Le slice gagnant",task:"Choisissez Slice puis « Oui, jouer les deux cartes » pour ajouter Point gagnant.",hint:"Associez Slice et Point gagnant",move:"slice",answer:"Les deux cartes forment un seul coup. L’ordinateur n’avait aucun Challenge OUT pour le contrer."},{title:"Le contre",task:"L’ordinateur a ajouté Point gagnant à son lift. Vous avez déjà la seule carte qui peut la contrer. À vous de la trouver.",hint:"Contrez le lift gagnant",move:"calledOut",answer:"Challenge OUT annule le coup gagnant et vous donne le point. Il faut déjà avoir cette carte en main."}];function za(e){let t=co(5,!0);const n=[...t.hands[1],...t.deck];return t.hands[1]=[10,7,8,11,14,18,47],t.deck=n.filter(o=>!t.hands[1].includes(o)),e===2&&(t.deck[t.deck.indexOf(49)]=46,t.hands[0][5]=49,t=Vo(t,jt(ie[16][1])),t=Vo(t,jt(ie[10][0],47))),t}function Ua(e,t){return t.move===ot[e].move&&e===1==(t.winPoint!==void 0)}const Wa=`Copyright 2021 The Outfit Project Authors (https://github.com/Outfitio/Outfit-Fonts)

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
`,Qa=""+new URL("shuttle-nacre-D_5M2l-1.glb",import.meta.url).href;function Za(e){const t=new Map;e.updateMatrixWorld(!0),e.traverse(o=>{o.isMesh&&(t.has(o.material)||t.set(o.material,[]),t.get(o.material).push(o.geometry.clone().applyMatrix4(o.matrixWorld)))});const n=new Ko;for(const[o,s]of t){const i=s.length===1?s[0]:wr(s);if(!i)return e;n.add(new Mt(i,o))}return n}function Ya(e,t,n,o,s){let i,r,a,c,l,d;const f=new Jo,h=new Mr(-2.2,2.2,2.2,-2.2,.1,100);h.position.z=12;const u=new $n(16775404,2.7);u.position.set(-3,6,9),f.add(u,new si(16777215,11323342,2.2));try{i=new ii({antialias:!0,alpha:!0,powerPreference:"low-power"}),i.setSize(196,196,!1),i.setClearColor(0,0),e.append(i.domElement),i.domElement.addEventListener("webglcontextlost",()=>{r=null,t.style.display="",e.hidden=!0,o()}),new Tr().load(s,m=>{r=Za(m.scene),f.add(r),t.style.display="none",o()},void 0,()=>{e.hidden=!0})}catch{e.hidden=!0}return(m,b,T,w,x,g,p)=>{const y=1+w*.28;if(!r){t.setAttribute("transform",`translate(${m} ${b}) rotate(${90+T*180/Math.PI}) scale(${y} ${y/Math.hypot(1,g*.67)})`);return}const v=p??n.getScreenCTM(),S=v.a*m+v.e,L=v.d*b+v.f,A=83*v.a;A!==d&&(d=A,e.style.width=e.style.height=A+"px");const I=A*y/2;e.style.transform=`translate3d(${S-I}px,${L-I}px,0) scale(${y})`,!(T===a&&x===c&&g===l)&&(a=T,c=x,l=g,r.rotation.set(Math.atan(g),x,Math.PI/2-T,"ZXY"),i.render(f,h))}}const we=e=>document.getElementById(e);function Xa(e,t){const n=rs(e,t);return[260+n.x*1080,150+n.y*454]}function yt(e,t,n,o=0){e.setAttribute("transform","translate("+t+" "+n+") rotate("+o*180/Math.PI+")")}function Ja(e,t,n,o,s,i,r){const[a,c]=e,l=t[0]-a,d=t[1]-c,f=i??"M"+a+" "+c+"l"+l*n+" "+d*n;we("under").setAttribute("d",f),we("flight").setAttribute("d",f),we("flight").setAttribute("stroke",o),we("under").setAttribute("stroke",s?"#fff5d5":"#234941"),we("under").setAttribute("stroke-opacity",s?".94":".5"),we("guide").style.display="",we("guide").style.opacity=n<1?".7":"1",we("direction").style.display=n===1?"":"none",we("direction").setAttribute("stroke",o);const h=e[0]<800?.68:.65;r?yt(we("direction"),r.x,r.y,r.angle):yt(we("direction"),a+l*h,c+d*h,Math.atan2(d,l)),we("target").style.display=s?"":"none",yt(we("target"),...t),we("spot").setAttribute("fill",o)}function Eo(e){we("jokerTargets").setAttribute("display","inline");const t=we("jokerTargets").children;["midLeft","midRight"].forEach((n,o)=>yt(t[o],...Xa(n,e)))}const Ka={short_serv:{time:690,height:.19,drag:1.15,spin:.85},long_serv:{time:990,height:.86,drag:1.58,spin:1.75},clear:{time:1090,height:1,drag:1.65,spin:2},lob:{time:980,height:.91,drag:1.45,spin:1.8},lift:{time:945,height:.96,drag:1.33,spin:1.6},defense:{time:865,height:.74,drag:1.35,spin:1.75},drop:{time:845,height:.32,drag:2.5,spin:1.05},netDrop:{time:620,height:.21,drag:2.15,spin:.7},spin:{time:620,height:.21,drag:2.15,spin:5},block:{time:610,height:.16,drag:1.66,spin:.8},drive:{time:525,height:.07,drag:.48,spin:1.6},attack:{time:495,height:.14,drag:.85,spin:1.55},rush:{time:435,height:.09,drag:.75,spin:1.55},smash:{time:435,height:.15,drag:1.14,spin:2.5},winningSmash:{time:385,height:.13,drag:1.25,spin:2.6},slice:{time:800,height:.32,drag:1.84,spin:4.75}},Gs=44;function zs(e,t){const{x:n,y:o}=rs(e,t);return[260+(e.startsWith("long")?t?1080-Gs:Gs:n*1080),150+o*454]}function Zt(e,t,n){const o=e.move;if(o==="calledOut")return{kind:o,ms:0,challenged:Zt(n,1-t)};if(o==="serveOut"&&n){const w=Zt(n,1-t),[x,g]=w.start,p=(800-x)/(w.end[0]-x),y=[800+Math.sign(x-800)*48,g+p*(w.end[1]-g)];return{kind:o,ms:0,failedService:{...w,end:y}}}const s=Ka[o];if(!s)return{kind:o,receiver:t,ms:0};const i=o==="smash"||o==="winningSmash",r=e.from??e.smashFrom??n.to,a=e.to??(r.endsWith("Left")?"midRight":"midLeft"),c=zs(r,1-t),l=zs(a,t),d=o==="slice"?c[1]<377?65:-65:0,f=i?135:0,h=Rn(e),u=i?h?2:1:0,m=Math.hypot(l[0]-c[0],l[1]-c[1]),b=Math.max(-1,Math.min(1,(m-570)/310)),T=Math.round(ha*s.time*(1+.075*b));return{kind:o,...s,player:1-t,time:T,start:c,end:l,curve:d,impact:f,fire:u,golden:h,ms:T+f}}function An({start:e,end:t,curve:n},o){const s=t[0]-e[0],i=t[1]-e[1],r=e[0]+s*o,a=e[1]+i*o+4*n*o*(1-o),c=Math.atan2(i+4*n*(1-2*o),s),l=n?`M${e}Q${e[0]+s*o/2} ${e[1]+(i/2+2*n)*o} ${r} ${a}`:`M${e}L${r} ${a}`;return{x:r,y:a,angle:c,path:l}}function xo(e,t){const{time:n,ms:o,drag:s,height:i,spin:r,impact:a,kind:c}=e,l=Math.min(1,t*o/n),d=Math.expm1(s),f=l===1?1:Math.log1p(d*l)/s,h=d/(s*(1+d*l)),u=An(e,f),m=e.end[0]-e.start[0],b=e.end[1]-e.start[1]+4*e.curve*(1-2*f),T=h*Math.hypot(m,b),w=c==="drop"||c==="netDrop"||c==="spin",x=a?.5:w?-.28:i*.29,g=4*l*(1-l),p=1+x*(1-2*l),y=i*g*p,v=i*(4*(1-2*l)*p-2*x*g),S=a?.5+.27*f:-v*168/T,L=1.35*Math.tanh(S/1.35),A=Math.max(0,(l-.84)/.16),I=a?.54:.19+.27*i+(w?.28:0),k=L+(I-L)*A*A*(3-2*A),C=(.66*f+.34*l)*Math.PI*2*r*(e.curve<0?-1:1),O=c==="spin"?.62*Math.sin(l*Math.PI*5)*(1-l):0,H=a?Math.max(0,(t*o-n)/a):0,P=Math.sin(H*Math.PI*4)*(1-H)**2*(c==="winningSmash"?4.8:3.4);return{...u,u:f,altitude:y,pitch:k,roll:C,tumble:O,shake:P}}function el(e,t){if(!t||!e.fire||t.u<=0||t.u>=1)return null;const n=Math.hypot(t.x-e.start[0],t.y-e.start[1]),o=e.fire===2,s=t.roll*1.55,i=Math.min(1,t.u*7,(1-t.u)*7),r=Math.min(n-18,(o?193:91)*(1+.07*Math.cos(s))*i);return r<=0?null:{length:r,width:(o?1.5:.92)*Math.sqrt(i)*(1+Math.sin(s)*.065),curl:Math.cos(s*.74)*5,flick:Math.sin(s)*8}}function tl(e){e.insertAdjacentHTML("beforebegin",`
    <g id="smashFire" display="none" pointer-events="none" aria-hidden="true">
      <path/><path/><path/>
      <path fill="#ffffcd"/>
    </g>`);const t=e.previousElementSibling,[n,o,s,i]=t.children;let r;return(a,c)=>{const l=el(a,c);if(!l){t.setAttribute("display","none");return}const{length:d,width:f,curl:h,flick:u}=l;r!==a.golden&&(r=a.golden,n.setAttribute("fill",r?"#ff8311":"#f3411b"),o.setAttribute("fill",r?"#ffc020":"#ff9515"),s.setAttribute("fill",r?"#ffeb73":"#ffdf4b")),t.removeAttribute("display"),t.setAttribute("transform",`translate(${c.x} ${c.y}) rotate(${c.angle*180/Math.PI}) translate(-18 0) scale(${d/100} ${f})`),n.setAttribute("d",`M4 0 Q1 -16 -18 -17 Q-33 -18 -51 ${-23+h} Q-47 -15 -33 -11
      C-53 -13 -64 ${u-4} -92 ${u-6} Q-82 ${u+1} -62 ${h+4} Q-49 5 -46 10
      Q-55 13 -67 ${14-h} Q-57 ${20-h} -34 17 Q0 21 4 0Z
      M-78 ${13-h} l-13 -2 q7 5 13 2 M-62 ${-18+h} l-16 -5 q8 8 16 5`),o.setAttribute("d",`M3 0 Q-1 -14 -18 -14 L-36 ${-16+h/2} L-26 -8
      C-52 -11 -62 ${u} -100 ${u-5} Q-82 ${u+3} -59 ${h+4} Q-42 6 -33 10
      L-53 ${15-h/2} Q-4 20 3 0Z`),s.setAttribute("d",`M2 0 Q-5 -12 -32 -8 L-23 -4 Q-34 -6 -66 ${u/2} Q-35 2 -25 6
      L-36 11 Q-3 15 2 0Z`),i.setAttribute("d",`M1 0 Q-4 -9 -24 -5 L-18 -2 L-46 ${h/2} Q-32 1 -21 5 Q-3 10 1 0Z`)}}function nl(e,t){if(!e.golden||!t||t.u<=0||t.u>=1)return null;const{x:n,y:o,angle:s,u:i}=t,r=Math.hypot(e.end[0]-e.start[0],e.end[1]-e.start[1]),a=Math.min(1,(1-i)*7),c=e.fire?385:265,l=Math.min(i,c/r*Math.sqrt(a)),d=An(e,i-l),f=(n+d.x)/2,h=(o+d.y)/2+2*e.curve*l*l,u=(e.fire?13:17)*Math.min(1,l*r/100)*a,m=-Math.sin(s)*u,b=Math.cos(s)*u;return{tx:d.x,ty:d.y,cx:f,cy:h,nx:m,ny:b}}function ol(e){e.insertAdjacentHTML("beforebegin",`<g id="goldTrail" display="none" pointer-events="none">
      <path fill="#f69712"/><path fill="#ffd33c"/><path fill="#fff5b0"/><path fill="#ffdc56"/>
    </g>`);const t=e.previousElementSibling,[n,o,s,i]=t.children;let r=!1;return(a,c)=>{const l=nl(a,c);if(r!==!!l&&(r=!!l,t.setAttribute("display",r?"inline":"none")),!l)return;const{tx:d,ty:f,cx:h,cy:u,nx:m,ny:b}=l,{x:T,y:w,roll:x}=c,g=(y,v,S,L)=>`M${d} ${f}Q${h+m*S} ${u+b*S} ${T+m*y} ${w+b*y}L${T+m*v} ${w+b*v}Q${h+m*L} ${u+b*L} ${d} ${f}Z`,p=.13*Math.sin(x*.6);n.setAttribute("d",g(-1,1,-.31,.31)),o.setAttribute("d",g(-.88,.63,-.26,.18)),s.setAttribute("d",g(-.52,.08,-.11+p,.07+p)),i.setAttribute("d",a.fire?"":g(-.86,-.86,-1.65+p,-1.33+p)+g(.9,.9,1.02+p,1.25+p))}}function sl(e,t){if(e.kind!=="spin"||!t||t.u<=0||t.u>=1)return null;const n=Math.hypot(e.end[0]-e.start[0],e.end[1]-e.start[1]),o=Math.min(1,(1-t.u)*5),s=Math.min(t.u,165/n*o),i=17*Math.min(1,s*n/70);return[1,-1].map(r=>Array.from({length:25},(a,c)=>{const l=c/24,{x:d,y:f,angle:h}=An(e,t.u-s*(1-l)),u=t.roll*.45+l*s*n/62*Math.PI*2,m=r*i*Math.sqrt(l)*Math.sin(u);return[d-Math.sin(h)*m,f+Math.cos(h)*m]}))}function il(e){e.insertAdjacentHTML("beforebegin",`<g id="spinSwirl" display="none" fill="none" stroke-linecap="round" stroke-linejoin="round" pointer-events="none">
      <path stroke-width="3.4" opacity=".6"/><path stroke-width="4.2" opacity=".95"/>
    </g>`);const t=e.previousElementSibling,[n,o]=t.children;let s=!1;return(i,r)=>{const a=sl(i,r);s!==!!a&&(s=!!a,t.setAttribute("display",s?"inline":"none")),a&&(n.setAttribute("stroke",i.golden?"#f69712":"#cdbdff"),o.setAttribute("stroke",i.golden?"#ffd33c":"#fff7dd"),a.forEach((c,l)=>[o,n][l].setAttribute("d","M"+c.map(d=>d.join(" ")).join("L"))))}}const ee=e=>document.getElementById(e);function Ro(e,t,n){const o=e.golden?"#ffcf46":"#fff7dd",s=n?n.from.endsWith("Left")?"#1949ce":"#c73335":o,i=e.curve?An(e,.67):null;Ja(e.start,e.end,t.u,s,!!n,t.path,i),ee("guide").style.opacity="1",ee("under").style.opacity=ee("flight").style.opacity=t.u<1?".7":"1";const r="var(--player"+e.player+")";yt(ee("origin"),...e.start),ee("origin").style.fill=r,ee("departure").style.display=n?"none":"",ee("departure").style.stroke=r,ee("departure").setAttribute("d",An(e,Math.min(t.u,.3)).path)}function rl(){const e=ee("model"),t=ee("shuttle"),n=ee("shadow"),o=ee("surface"),s=ee("courtBounds").parentElement,i=s.nextElementSibling,r=document.createElementNS(o.namespaceURI,"g");o.insertBefore(r,s),r.append(s,i,ee("net")),n.insertAdjacentHTML("beforebegin",`
    <g id="slipstream" style="display:none" fill="#e1fff6" pointer-events="none">
      <path d="M-23 -9L-133 -5L-28 -2Z"/><path d="M-24 4L-98 9L-23 10Z"/>
    </g>`),ee("guide").insertAdjacentHTML("beforeend",`<path id="departure" fill="none" stroke-width="7.5" stroke-linecap="round" stroke-dasharray="11 17"/>
    <g id="origin">
      <circle r="17" cx="2" cy="4" fill="#02131f" fill-opacity=".4"/>
      <circle r="15" stroke="#fff7dd" stroke-width="4"/>
    </g>`);const a=ee("slipstream"),c=ol(a),l=il(a),d=tl(n),f=document.createElementNS(o.namespaceURI,"svg"),h=document.createElementNS(o.namespaceURI,"g");f.id="flightLayer",f.setAttribute("aria-hidden","true"),f.append(h),e.before(f),h.append(ee("guide"),ee("jokerTargets"),ee("goldTrail"),ee("spinSwirl"),a,ee("smashFire"),n,t),t.firstElementChild.setAttribute("href","#nacre"),t.classList.remove("whiteBird"),f.insertAdjacentHTML("afterbegin",`<defs>
    <radialGradient id="contactShadow">
      <stop stop-color="#02131f"/>
      <stop offset=".54" stop-color="#02131f" stop-opacity=".85"/>
      <stop offset="1" stop-color="#02131f" stop-opacity="0"/>
    </radialGradient>
  </defs>`),n.setAttribute("fill","url(#contactShadow)");let u,m,b,T;const w=()=>{u&&x(...u,m)},x=Ya(e,t,o,w,Qa);function g(v,S){b=null;const L=v.kind==="calledOut",A=L?v.challenged:v.failedService??v,I=!!A.start;if(e.style.visibility=t.style.visibility=n.style.visibility=I?"visible":"hidden",ee("jokerTargets").setAttribute("display","none"),a.style.display="none",r.removeAttribute("transform"),!I){c(A),l(A),d(A),u=null,ee("guide").style.display="none",A.kind==="joker"&&Eo(A.receiver);return}const k=xo(A,L?1:S),{x:C,y:O,altitude:H,shake:P,u:D}=k,V=k.angle+k.tumble,$=Math.sign(A.end[0]-A.start[0]);if(P&&yt(r,$*P,P*.55),yt(n,C+5+H*27,O+10+H*62,V),n.setAttribute("rx",34-4*H),n.setAttribute("ry",14+4*H),n.setAttribute("opacity",.55-.28*H),u=[C,O,V,.22+H*1.32,k.roll,k.pitch],w(),Ro(A,k,!1),c(A,k),l(A,k),d(A,k),!A.golden&&!A.fire&&A.height<=.14&&D>0&&D<1){const G=Math.min(1,D*4,(1-D)*5),q=Math.min(1,Math.hypot(C-A.start[0],O-A.start[1])/140);yt(a,C,O,V),a.setAttribute("transform",a.getAttribute("transform")+" scale("+q*.65+" 1)"),a.style.opacity=G*.32,a.style.display=""}}function p(v,S,L=1,A){if(!(L===1&&b===v&&T===S))g(Zt(v,S),L),L===1&&(b=v,T=S);else if(ee("jokerTargets").setAttribute("display","none"),!(A!=null&&A.from)&&(A==null?void 0:A.move)!=="joker"){const k=Zt(v,S);k.start?Ro(k,xo(k,1),!1):(ee("guide").style.display="none",k.kind==="joker"&&Eo(S))}if(A!=null&&A.from){const k=Zt(A,1-S);Ro(k,xo(k,1),A)}else(A==null?void 0:A.move)==="joker"&&(ee("guide").style.display="none",Eo(1-S))}function y(){f.setAttribute("viewBox",o.ownerSVGElement.getAttribute("viewBox")),h.setAttribute("transform",o.getAttribute("transform")),m=o.getScreenCTM(),w()}return{show:p,paint:g,resize:y}}function ko(e,t,n=0){const o=t.multiply(e.getScreenCTM()).translate(0,n);return{x:o.e,y:o.f,scale:Math.hypot(o.a,o.b),angle:Math.atan2(o.b,o.a)*180/Math.PI}}function al({hand:e,court:t,ready:n,preview:o,drop:s,cardSprite:i,reduced:r}){const a=e.ownerSVGElement,c=document.getElementById("cardMotion");let l=null,d=null,f=0,h=!1;function u(g){if(g.pointerId!==(l==null?void 0:l.pointer))return;const{clientX:p,clientY:y}=g;if(!l.paint){if(Math.hypot(p-l.x,y-l.y)<8)return;h=!0,l.paint=i(l.id),l.node.classList.add("carried"),a.classList.add("dragging")}const v=new DOMPoint(p,y).matrixTransform(l.inverse),{left:S,right:L,top:A,bottom:I}=l.bounds,k=p>=S&&p<=L&&y>=A&&y<=I,{start:C,origin:O,touch:H}=l,P=_r(C,v.x-O.x,v.y-O.y,H,r());l.frame=P,l.paint(P.pose,P.lift),l.over!==k&&(l.over=k,a.classList.toggle("overCourt",k),o(l.id,k))}function m(){if(!l)return;const{node:g,pointer:p,paint:y}=l;y&&(d=l),l=null,g.hasPointerCapture(p)&&g.releasePointerCapture(p),y&&(a.classList.remove("dragging","overCourt"),o(null))}function b(){m(),d&&(cancelAnimationFrame(f),f=0,c.replaceChildren(),d.node.classList.remove("carried"),d=null)}function T(g){const p=d&&!f?{id:d.id,...d.frame,dragged:!0}:null;if(b(),p||!g||r())return p;const y=e.querySelector(`[data-id="${g}"] .lift`);return y&&{id:g,pose:ko(y,a.getScreenCTM().inverse()),dragged:!1}}function w(){if(!d||f)return;if(r())return b();const{paint:g,frame:p,home:y}=d,v=performance.now(),S=Math.hypot(p.pose.x-y.x,p.pose.y-y.y),L=155+Math.min(120,S*.18);function A(I){const k=(I-v)/L;if(k>=1)return b();const C=qr(p.pose,y,p.lift,k);g(C.pose,C.lift),f=requestAnimationFrame(A)}f=requestAnimationFrame(A)}window.addEventListener("pointerdown",()=>{f&&b(),h=!1},!0),window.addEventListener("click",g=>{h&&g.detail&&(g.preventDefault(),g.stopPropagation(),h=!1)},!0),e.addEventListener("pointerdown",g=>{const p=g.target.closest(".handCard.playable");if(!p||!g.isPrimary||g.button!==0||l||d||!n())return;const y=a.getScreenCTM().inverse(),{clientX:v,clientY:S,pointerId:L}=g;l={node:p,pointer:L,x:v,y:S,inverse:y,id:Number(p.dataset.id),width:innerWidth,height:innerHeight,bounds:t.getBoundingClientRect(),origin:new DOMPoint(v,S).matrixTransform(y),start:ko(p.querySelector(".lift"),y),home:ko(p,y,-21),touch:g.pointerType==="touch"},p.setPointerCapture(L)}),e.addEventListener("pointermove",u),e.addEventListener("pointerup",g=>{if((l==null?void 0:l.pointer)===g.pointerId){if(innerWidth!==l.width||innerHeight!==l.height)return b();u(g),m(),d&&(d.over&&n()?s(d.id):w())}});const x=g=>{g.pointerId===(l==null?void 0:l.pointer)&&b()};return e.addEventListener("pointercancel",x),e.addEventListener("lostpointercapture",x),window.addEventListener("keydown",()=>{f&&b()}),window.addEventListener("blur",b),document.addEventListener("visibilitychange",b),{cancel:b,take:T,restore:w,active:()=>!!(l!=null&&l.paint)}}function ll(e,t){var i;const n=ie[t][0].move==="winPoint",o=n?ss(e):kn(e,t),s=!n&&((i=o[0])!=null&&i.from)?lo(e):void 0;return{faces:o,isBonus:n,bonus:s}}function xi(e,t,n){if(!n||lo(e)!==void 0)return;const o=kn(e,t);if(o.length===1&&o[0].from)return o[0]}function cl(e,t){return t.type==="draw"&&e.draws===2}function dn(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const qo=2160;function dl(e,t,n,o,s){const i=o*qo,r=dn(s?o/.34:i/420),a=dn(s?(o-.61)/.39:(i-1820)/(qo-1820)),c=Math.max(0,Math.min(1,(i-600)/900)),l=(f,h,u)=>f*(1-r)+h*(r-a)+u*a,d=Math.sin(Math.PI*o);return{pose:{x:l(e.x,n.x,t.x),y:l(e.y,n.y,t.y)-16*d,angle:l(e.angle,-3+3*dn((o-.32)/.36),t.angle),scale:l(e.scale,.62,t.scale)*(1+.06*d)},lift:r-a,flip:s?0:c+.04*Math.sin(2*Math.PI*c)}}const Ce=e=>document.getElementById(e),Vn=(e,t,n)=>e+(t-e)*n,Wn=e=>Math.min(1,Math.max(0,e));function lt(e){return e=Wn(e),e*e*(3-2*e)}function Dn(e,t,n){return{x:Vn(e.x,t.x,n),y:Vn(e.y,t.y,n),angle:Vn(e.angle,t.angle,n),scale:Vn(e.scale,t.scale,n)}}function ut(e,{x:t,y:n,angle:o,scale:s}){e.setAttribute("transform",`translate(${t} ${n}) rotate(${o}) scale(${s})`)}function ul(e,t="cardBack"){const n=document.createElementNS("http://www.w3.org/2000/svg","g");n.innerHTML=`<rect x="-180" y="-257" width="360" height="520" rx="15" fill="#0b2228"/>
    <g><use href="#${t}" transform="scale(1.73 1.715)"/>${e?'<use x="-180" y="-257" href="#face-'+e+'"/>':""}</g>`,Ce("cardMotion").append(n);const[o,s]=n.children,[i,r]=s.children;return(a,c,l=1)=>{ut(n,a);const d=Math.max(.018,Math.abs(Math.cos(l*Math.PI))),f=Math.sin(l*Math.PI)*5;s.setAttribute("transform",`skewY(${f}) scale(${d} 1)`),i.style.display=l<.5?"":"none",r&&(r.style.display=l<.5?"none":""),o.setAttribute("transform",`translate(${c*13} ${14+c*31}) scale(${d} 1)`),o.setAttribute("opacity",.38-c*.18)}}const Go=.18;function fl(e){const t=(e==null?void 0:e.sprite)??ul,n=(e==null?void 0:e.slide)??ut,o=Ce("hand"),s=Ce("rivalHand");let i,r,a;function c(p){i=p,e==null||e.resize(i);const{left:y,right:v,narrow:S}=i;ut(Ce("previous"),y),ut(Ce("deck"),v),Ce("stackTop").setAttribute("transform",S?"translate(-120 0) rotate(5) scale(.34)":"translate(0 -14) rotate(6) scale(.66)"),r&&m(r),f(),b(a)}function l(p,y){const{narrow:v,baseHeight:S,boardWidth:L,trayTop:A}=i;if(v||y>10){const H=S-A-(i.tall?104:v?75:60),P=v?1165:L-94;let D=0,V=y;for(let q=1;q<=y;q++){const X=Math.ceil(y/q),U=Math.min(P/(X*392),H/(q*590));if(U>D&&(D=U,V=X),H/(q*590)<=D)break}const $=Math.floor(p/V),G=Math.min(V,y-$*V);return{x:800+(p%V-(G-1)/2)*D*392,y:A+H/2+($-(Math.ceil(y/V)-1)/2)*D*590,angle:0,scale:D}}const I=S-A,k=Math.min((I-92)/520,(L-94)/(y*392),.595),C=k*397,O=p-(y-1)/2;return{x:800+O*C,y:A+(I-45)/2+O*O*.93,angle:O*(y>8?.57:1.04),scale:k}}function d(p,y){const{header:v,headerTop:S=140,boardWidth:L,tall:A,narrow:I}=i,k=A?L-108:I?L-718:L-902,C=Math.min(A?(v-S-16)/545:.19,k/(y*345)),O=p-(y-1)/2,H=Math.min(C*405,(k-380*C)/Math.max(1,y-1)),P=O*Math.min(1,9/Math.max(1,y-1));return{x:800+O*H,y:(A?(v+S)/2:64)-P*P*.39,angle:-P*1.35,scale:C}}function f(p=s.children.length,y=s.children.length,v=1){const S=p===y?ut:n;Array.from(s.children).forEach((L,A)=>{const I=d(A+Math.max(0,p-y),p);S(L,Dn(I,d(A,y),v))})}function h(p){s.children.length!==p&&(s.innerHTML='<g><use href="#backClub" transform="scale(1.73 1.715)"/></g>'.repeat(p),s.setAttribute("aria-label",`Main de l’ordinateur · ${p} cartes face cachée`),f())}function u(p,y){const{narrow:v,strip:S}=i,L=v?Math.min(.435,(S-20)/565):p?.399:.42;return{x:p?(y?44:-21)*L:0,y:(v?0:-14)-(y?L*18:0),angle:y?8:-3.5,scale:L}}function m(p){r=p;const y=Ce("bonusCard"),v=Ce("playedCard");y.style.display=p.winPoint?"":"none",p.winPoint&&(y.firstElementChild.setAttribute("href","#face-"+p.winPoint),ut(y,u(!0,!0))),v.firstElementChild.setAttribute("href","#face-"+p.id),ut(v,u(!!p.winPoint,!1)),Ce("prevName").setAttribute("font-size",Math.min(i.narrow?48:32,(i.narrow?830:345)/Ce("prevName").textContent.length))}function b(p=o.children.length){a=p,Array.from(o.children).forEach((y,v)=>ut(y,l(v,p)))}function T(p,y,v,S,L){for(const A of o.children){const I=Number(A.dataset.id),k=p.indexOf(I),C=y.indexOf(I);if(S===L&&k===C)continue;const O=l(k,S),H=l(C,L);n(A,e?e.handPose(O,H,v,C,y.length):Dn(O,H,lt(v)))}}function w(){e==null||e.clear(),Ce("cardMotion").replaceChildren(),Ce("previousContents").style.removeProperty("opacity")}function x(p,y,v,S,L){const A=p.winPoint?[p.winPoint,p.id]:[p.id],I=A.map(k=>t(k,"backClub"));return k=>{Ce("previousContents").style.opacity=1-lt((k-.57)/.3);const C=lt((k-.18)/.7),O=s.children.length;S?f(O+I.length,O,C):T(y,v,(k-.18)/.7,y.length,a),I.forEach((H,P)=>{const{left:D}=i,V=u(A.length===2,A.length===2&&P===0),$={...V,x:D.x+V.x*D.scale,y:D.y+V.y*D.scale,scale:V.scale*D.scale},G=(L==null?void 0:L.id)===A[P],q=G?L.pose:S?d(P,O+I.length):l(y.indexOf(A[P]),y.length);!S&&!G&&(q.y-=21*q.scale);const X=A.length===2?Go:0,U=Wn((k-X*P)/(1-X));if(e){const he=e.placement(q,$,U,S,G&&L.dragged,L==null?void 0:L.lift);H(he.pose,he.lift,he.flip);return}const J=lt(U/.89),Y=Math.sin(J*Math.PI),ne=Dn(q,$,J);ne.x-=(S?78:35)*Y,ne.y-=(S?10:48)*Y,ne.angle+=Y*(S?-6:-9),ne.scale*=1+.17*Y-.022*Math.sin(Math.PI*Wn((U-.86)/.14)),H(ne,Y,S?lt((U-.08)/.54):1)})}}function g(p,y,v,S){const L=y.filter(I=>!p.includes(I)),A=v?Array.from({length:v},()=>t(void 0,"backClub")):L.map(I=>t(I));return I=>{const k=lt(I/.77),C=s.children.length+v;v?f(s.children.length,C,k):T(p,y,I/.77,a,y.length),A.forEach((O,H)=>{const{right:P,narrow:D}=i,V=D?{x:P.x-120*P.scale,y:P.y,angle:5,scale:.34*P.scale/1.73}:{x:P.x,y:P.y-14*P.scale,angle:6,scale:.66*P.scale/1.73},$=v?d(s.children.length+H,C):l(y.indexOf(L[H]),y.length),G=A.length>1?.23:0,q=Wn((I-H*G)/(1-G*(A.length-1)));if(S){const Y=S(V,$,q);O(Y.pose,Y.lift,v?0:Y.flip);return}const X=lt(q),U=Math.sin(X*Math.PI),J=Dn(V,$,X);J.x+=U*(v?38:-66),J.y-=U*24,J.scale*=1+.16*U,J.angle+=U*(v?5:-9),O(J,U,v?0:lt((q-.15)/.58))})}}return{configure:c,show:m,showRival:h,arrange:b,place:x,deal:g,clear:w}}const hl=""+new URL("attack-C7Mxm5pC.wav",import.meta.url).href,pl=""+new URL("clear-CwqDZkqV.wav",import.meta.url).href,ml=""+new URL("draw-CvH1HXtO.wav",import.meta.url).href,gl=""+new URL("flat-BV18q6uY.wav",import.meta.url).href,yl=""+new URL("long-DquXi2VH.wav",import.meta.url).href,bl=""+new URL("net-CJX-tmeU.wav",import.meta.url).href,vl=""+new URL("overhead-DCTd96jn.wav",import.meta.url).href,wl=""+new URL("place-C7oXp1j4.wav",import.meta.url).href,Ml=""+new URL("service-fault-BNGZosH2.mp3",import.meta.url).href,Tl=""+new URL("service-B8uMALgr.wav",import.meta.url).href,Ll=""+new URL("slice-a-69DaCR1K.wav",import.meta.url).href,Al=""+new URL("slice-b-BBPG65Td.wav",import.meta.url).href,Sl=""+new URL("slide-nm37FZ3Y.wav",import.meta.url).href,El=""+new URL("smash-DRW9Lvzn.wav",import.meta.url).href,xl=""+new URL("touch-A21cUdSv.wav",import.meta.url).href;function Rl(e,t,n){const o=n?4.7:2.1;for(let s=0;s<e.length;s++){const i=e[s]*o,r=Math.abs(i)-.43;t[s]=r<=0?i:Math.sign(i)*(.43-.4*Math.expm1(-r/.4))}}function kl(e,t){let n=7521,o=0,s=0,i=0;for(let r=0;r<e.length;r++){const a=r/e.length,c=r/t;n=Math.imul(n,1664525)+1013904223>>>0;const l=n/2147483648-1,d=Math.exp(-(((a-.39)/.19)**2));s+=(1-Math.exp(-2*Math.PI*(940+3200*d)/t))*(l-s),o+=(1-Math.exp(-2*Math.PI*355/t))*(s-o),i+=(1-Math.exp(-2*Math.PI*102/t))*(o-i);const f=Math.sin(2*Math.PI*(148*c-96*c*c))*Math.exp(-12*c),h=(s-o)*.48+(o-i)*2.4+i*1.7;e[r]=Math.tanh(h+f)*Math.sin(Math.PI*a)**2*(1.2-a)}}function Ol(e,t,n=!1){return t?0:Math.min(100,Math.max(0,e))*.00185*(n?.68:1)}function Il(e,t){const n={play:1,set:1.4,over:1.65,moneytime:1.85}[t]??0;return Math.min(100,Math.max(0,e))*.0015*n}function Cl(e){return Ri(e,96,.022,.008)}function Nl(e){return Ri(e,22,.25,.08)}function Ri(e,t,n,o){const s=t*e.sampleRate,i=Math.min(Math.round(n*e.sampleRate),e.length-s);if(i<=0)return{start:0,end:e.duration};const r=Math.min(i,Math.round(o*e.sampleRate));for(let a=0;a<e.numberOfChannels;a++){const c=e.getChannelData(a);for(let l=i-r;l<i;l++){const d=(i-l-1)/r;c[s+l]=c[s+l]*d+c[l]*(1-d)}}return{start:i/e.sampleRate,end:(s+i)/e.sampleRate}}function Hl(e,t,n){let o=3405;const s=2*Math.PI;for(let i=0;i<e.length;i++){const r=i/t,a=s*r;o=Math.imul(o,1664525)+1013904223>>>0;const c=(o/2147483648-1)*.6*Math.exp(-530*r),l=.14*Math.sin(a*2482)+.12*Math.sin(a*2517+.2),d=.16*Math.sin(a*4163)+.09*Math.sin(a*6588),f=.41*Math.sin(a*287)+.29*Math.sin(a*758),h=Math.exp(-(n?15:83)*r),u=c+f*(n?.25:1)*Math.exp(-140*r);e[i]=.75*(1-Math.exp(-4e3*r))*(u+h*(l+d*Math.exp(-34*r)))}}const Pl=.37;function Fl(e,t){function n(o,s,i,r){const a=Math.round(o*t),c=Math.round((o+s)*t)-a;for(let l=0;l<c;l++){const d=l/t,f=d/s,h=(1-Math.exp(-d*180))**2*(1-f)**3,u=2*Math.PI*i*(d+.011*(1-Math.exp(-d*41))),m=Math.sin(u)+.38*Math.sin(1.43*u+.8),b=.45*Math.sin(2.18*u-.55)+.23*Math.sin(3.21*u);e[a+l]+=r*h*(m+(1-f)*b)}}n(0,.19,53,.84),n(.205,.165,68,.61)}const Vl=""+new URL("club-hall-DZXuNbqW.mp3",import.meta.url).href;let Ot,vn,Oo,Je,wn=0;function Dl(e,t){Ot=e,vn=Ot.createGain(),vn.gain.value=0,vn.connect(t),fs()}function Bl(e,t){const n=Il(e,t);n!==wn&&(wn=n,fs())}function fs(){if(Ot){if(Je){const e=wn?.24:document.hidden?.01:.075;vn.gain.setTargetAtTime(wn,Ot.currentTime,e);return}!wn||Oo||(Oo=fetch(Vl,{priority:"low"}).then(e=>e.arrayBuffer()).then(e=>Ot.decodeAudioData(e)).then(e=>{const{start:t,end:n}=Nl(e);Je=Ot.createBufferSource(),Je.buffer=e,Je.loop=!0,Je.loopStart=t,Je.loopEnd=n,Je.connect(vn),Je.start(Ot.currentTime,t),fs()}).catch(()=>{Oo=null,Je=null}))}}const jl=""+new URL("courtside-cards-BAVjKO4C.mp3",import.meta.url).href;let Pe,Qn,Pt,It,Io,Zn,ct,zo=0,ki=!1,no=!1;function en(){if(!Pe)return;const e=document.hidden?0:Ol(zo,ki,no);if(Qn.gain.setTargetAtTime(e,Pe.currentTime,zo&&!document.hidden?.09:.012),!e||ct)return;if(!Zn)return Oi();ct=Pe.createBufferSource();const{start:t,end:n}=Cl(Zn);ct.buffer=Zn,ct.loopStart=t,ct.loopEnd=n,ct.loop=!0,ct.connect(Pt),ct.start(Pe.currentTime)}function Oi(){!Pe||Io||(Io=fetch(jl,{priority:"low"}).then(e=>e.arrayBuffer()).then(e=>Pe.decodeAudioData(e)).then(e=>{Zn=e,en()}).catch(()=>{Io=null}))}function $l(e,t){Pe=e,Pt=Pe.createGain(),Qn=Pe.createGain(),Qn.gain.value=0,It=Pe.createBiquadFilter(),It.type="lowpass",It.Q.value=-3,It.frequency.value=no?820:2e4,Pt.connect(It).connect(Qn).connect(t),document.addEventListener("visibilitychange",en),en()}function Ii(e){zo=e,en()}function Ci(e){ki=e,en()}function _l(e){no!==e&&(no=e,It&&It.frequency.setTargetAtTime(e?820:2e4,Pe.currentTime,e?.13:.22),en())}function ql(e){if(!Pt)return;const t=Pe.currentTime;Pt.gain.cancelScheduledValues(t),Pt.gain.setTargetAtTime(e?.32:.63,t,.006),Pt.gain.setTargetAtTime(1,t+(e?.21:.12),.15)}let Wt;function Gl(){if(window.AudioContext)return Wt??(Wt=new AudioContext),Wt.state==="suspended"&&Wt.resume(),Wt}let Bn;function zl(e,t){if(!Bn){Bn=e.createBuffer(1,Math.round(e.sampleRate*.16),e.sampleRate);const i=Bn.getChannelData(0);let r=1933;for(let a=0;a<i.length;++a)r=Math.imul(1664525,r)+1013904223,i[a]=((r>>>0)/2147483648-1)*Math.sin(Math.PI*a/i.length)**2}const n=e.createBufferSource(),o=e.createBiquadFilter(),s=e.createGain();if(n.buffer=Bn,o.type="bandpass",o.frequency.setValueAtTime(2400,e.currentTime),o.frequency.exponentialRampToValueAtTime(750,e.currentTime+.16),s.gain.value=.095,n.connect(o).connect(s),t&&e.createStereoPanner){n.playbackRate.value=t.rate;const i=e.createStereoPanner();i.pan.value=t.pan,s.connect(i).connect(e.destination)}else s.connect(e.destination);n.start(e.currentTime)}function Us(e,t){if(!Wt)return;const n=Wt;if(e==="paper")return zl(n,t);({hit:[740],click:[480],win:[554,740,988],lose:[370,294]})[e].forEach((s,i)=>{const r=n.currentTime+i*.108,a=n.createOscillator(),c=n.createGain();a.type=e==="hit"?"triangle":"sine",a.frequency.setValueAtTime(s,r),e==="hit"&&a.frequency.exponentialRampToValueAtTime(160,r+.078),c.gain.setValueAtTime(1e-4,r),c.gain.exponentialRampToValueAtTime(.12,r+.003),c.gain.exponentialRampToValueAtTime(1e-4,r+(e==="click"?.058:.22)),a.connect(c),c.connect(n.destination),a.start(r),a.stop(r+.24)})}const Ul=Object.assign({"./media/sounds/attack.wav":hl,"./media/sounds/clear.wav":pl,"./media/sounds/draw.wav":ml,"./media/sounds/flat.wav":gl,"./media/sounds/long.wav":yl,"./media/sounds/net.wav":bl,"./media/sounds/overhead.wav":vl,"./media/sounds/place.wav":wl,"./media/sounds/service-fault.mp3":Ml,"./media/sounds/service.wav":Tl,"./media/sounds/slice-a.wav":Ll,"./media/sounds/slice-b.wav":Al,"./media/sounds/slide.wav":Sl,"./media/sounds/smash.wav":El,"./media/sounds/touch.wav":xl}),Qe=new Map;let z,gt;function ho(){const e=Gl();if(!e||z)return;z=e,gt=z.createGain(),gt.connect(z.destination);const t=z.createBuffer(1,Math.round(z.sampleRate*Pl),z.sampleRate);Fl(t.getChannelData(0),z.sampleRate),Qe.set("heartbeat",t);const n=z.createBuffer(1,Math.round(z.sampleRate*.385),z.sampleRate);kl(n.getChannelData(0),z.sampleRate),Qe.set("smashAir",n);for(const[o,s]of Object.entries(Ul)){const i=o.split("/").pop().split(".")[0];fetch(s).then(r=>r.arrayBuffer()).then(r=>z.decodeAudioData(r)).then(r=>Ql(i,r)).catch(()=>{})}$l(z,gt),Dl(z,gt)}function Wl(e){gt&&gt.gain.setTargetAtTime(e?0:1,z.currentTime,.006)}function Gt(e,t,n=1,o=0,s=o,i=0){if(!Qe.has(e))return;const r=z.createBufferSource(),a=z.createGain();if(r.buffer=Qe.get(e),r.playbackRate.value=n,a.gain.value=t,r.connect(a),z.createStereoPanner){const c=z.createStereoPanner();c.pan.setValueAtTime(o,z.currentTime),s!==o&&c.pan.linearRampToValueAtTime(s,z.currentTime+r.buffer.duration/n),a.connect(c).connect(gt)}else a.connect(gt);return i>0&&(a.gain.setValueAtTime(0,z.currentTime),a.gain.linearRampToValueAtTime(t,z.currentTime+.006)),r.start(z.currentTime,i),()=>{a.gain.setTargetAtTime(0,z.currentTime,.003),r.stop(z.currentTime+.018)}}function Ql(e,t){Qe.set(e,t);for(const n of["","power:"]){const o=n+e;if(!Zl.has(o))continue;const s=z.createBuffer(1,t.length,t.sampleRate);Rl(t.getChannelData(0),s.getChannelData(0),n!==""),Qe.set(o,s)}}const Ni={short_serv:[.37,"touch","net"],long_serv:[.57,"service","long"],drive:[.66,"flat","attack"],attack:[.72,"attack","overhead"],rush:[.66,"overhead","flat"],smash:[.97,"power:smash","power:attack"],winningSmash:[1,"power:smash"],clear:[.76,"clear","long"],lob:[.59,"long","service"],lift:[.65,"service","clear"],defense:[.56,"flat","clear"],slice:[.53,"slice-a","slice-b"],drop:[.38,"net","touch"],netDrop:[.26,"touch","net"],spin:[.26,"touch","net"],block:[.43,"touch","flat"]},Zl=new Set(Object.values(Ni).flatMap(([,...e])=>e)),Ws=new Map;function Yl(e){if(!z)return;const t=e==="flip",n=t?"token-air":"token-contact";if(!Qe.has(n)){const o=z.createBuffer(1,Math.round(z.sampleRate*(t?.47:.14)),z.sampleRate);Hl(o.getChannelData(0),z.sampleRate,t),Qe.set(n,o)}Gt(n,e==="rock"?.085:t?.21:.26,e==="rock"?.92:1)}function Xl(e,t){if(["flip","land","rock"].includes(e))return Yl(e);if(e==="serviceFault")return Gt("service-fault",.98,1,0,0,t);if(e==="racket"){const n=t.fire===2,o=n?"winningSmash":t.kind,[s,...i]=Ni[o],r=Ws.get(o)??0;Ws.set(o,(r+1)%i.length),ql(!!t.impact);const a=(t.start[0]-800)/1040;Gt(i[r],s,1,a),n&&Qe.has("smashAir")&&Gt("smashAir",.52,Qe.get("smashAir").duration*1e3/t.time,(t.start[0]-800)/700,(t.end[0]-800)/700);return}if(e==="heartbeat")return Gt("heartbeat",.39+.045*t,1+.009*t);if(e==="paper"||e==="draw"||e==="place"){const n=e==="paper"?"slide":e,o=e==="draw"?.4:e==="place"?.22:t?.14:.38,s=(t==null?void 0:t.pan)??(e==="draw"?.48:e==="place"?-.52:0);Gt(n,o,(t==null?void 0:t.rate)??1,s)||Us("paper",t);return}Us(e)}const Jl=`Frappes · Badminton klub Ljubljana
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
`,Kl=`three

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
`,ec=`Copyright 2020 Braille Institute of America, Inc. AtkinsonHyperlegible-Italic.ttf: Copyright 2020 Braille Institute of America, Inc. AtkinsonHyperlegible-Bold.ttf: Copyright 2020 Braille Institute of America, Inc. AtkinsonHyperlegible-BoldItalic.ttf: Copyright 2020 Braille Institute of America, Inc.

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
`,tc=`Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-ThinItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-ExtraLight.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-ExtraLightItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-Light.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-LightItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-Regular.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-Italic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-Medium.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-MediumItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-SemiBold.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-SemiBoldItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-Bold.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-BoldItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-ExtraBold.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-ExtraBoldItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-Black.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow) BarlowCondensed-BlackItalic.ttf: Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow)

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
`,Ie=[{title:"Tournoi de Pamiers",rank:"Pamiers",level:"beginner",goal:5},{title:"Coupe régionale",rank:"Région",level:"intermediate",goal:8},{title:"Championnat national",rank:"National",level:"intermediate",goal:15},{title:"Open international",rank:"International",level:"expert",goal:15},{title:"Championnat du monde",rank:"Mondial",level:"expert",goal:15}],Qs="badminton-career-v1";function nc(e){let t=[],n=!0;function o(){try{const i=JSON.parse(e().getItem(Qs)||"[]");Array.isArray(i)&&i.length<=Ie.length&&i.every(r=>r===0||r===1)&&i.length>t.length&&(t=i)}catch{n=!1}return{records:[...t],persistent:n}}function s(i,r){if(o(),!(r[0]!==2||![0,1].includes(r[1])||i!==t.length||i>=Ie.length)){t.push(r[1]);try{e().setItem(Qs,JSON.stringify(t))}catch{n=!1}}}return{read:o,finish:s}}const Uo="badminton-match-v1",Hi=e=>Array.isArray(e)&&e.length===2,Co=(e,t)=>Hi(e)&&e.every(n=>Number.isInteger(n)&&n>=0&&n<=t);function oc(e){var t,n,o;try{const s=JSON.parse(e().getItem(Uo));if(!s||!["solo","duo","career"].includes(s.mode)||!Object.hasOwn(Xt,s.difficulty))return null;const{game:i,round:r,elapsed:a}=s;if(!Number.isFinite(a)||a<0||!Mn.includes(i.goal)||s.mode==="career"&&(!Number.isInteger(r)||((t=Ie[r])==null?void 0:t.goal)!==i.goal)||!["rally","let","point","set","over"].includes(i.phase)||![0,1].includes(i.server)||![0,1].includes(i.turn)||!Hi(i.hands)||!i.hands.every(Array.isArray)||!Array.isArray(i.deck)||!Array.isArray(i.pile)||!Array.isArray(i.services)||(i.lets??(i.lets=[Vt,Vt]),!Co(i.lets,Vt)))return null;i.top.move==="netDrop"&&((n=ie[i.top.id])!=null&&n.some(l=>l.move==="spin"&&l.from===i.top.from))&&(i.top.move="spin");const c=i.hands.flat().concat(i.deck,i.pile,i.services);return c.length!==53||new Set(c).size!==53||!c.every(l=>Number.isInteger(l)&&ie[l])||!((o=ie[i.top.id])!=null&&o.some(l=>l.move===i.top.move))||!Co(i.scores,Tn(i.goal))||!i.sets.every(l=>Co(l,Tn(i.goal)))||!i.history.length||!Array.isArray(i.history)?null:s}catch{return null}}function Pi(e,t){try{return t?e().setItem(Uo,JSON.stringify(t)):e().removeItem(Uo),!0}catch{return!1}}const sc="modulepreload",ic=function(e,t){return new URL(e,t).href},Zs={},rc=function(t,n,o){let s=Promise.resolve();if(n&&n.length>0){const r=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),c=(a==null?void 0:a.nonce)||(a==null?void 0:a.getAttribute("nonce"));s=Promise.allSettled(n.map(l=>{if(l=ic(l,o),l in Zs)return;Zs[l]=!0;const d=l.endsWith(".css"),f=d?'[rel="stylesheet"]':"";if(!!o)for(let m=r.length-1;m>=0;m--){const b=r[m];if(b.href===l&&(!d||b.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${l}"]${f}`))return;const u=document.createElement("link");if(u.rel=d?"stylesheet":sc,d||(u.as="script"),u.crossOrigin="",u.href=l,c&&u.setAttribute("nonce",c),document.head.appendChild(u),d)return new Promise((m,b)=>{u.addEventListener("load",m),u.addEventListener("error",()=>b(new Error(`Unable to preload CSS for ${l}`)))})}))}function i(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return s.then(r=>{for(const a of r||[])a.status==="rejected"&&i(a.reason);return t().catch(i)})},Rt=[{slug:"pamiers",city:"Pamiers",area:"Ariège · France",lat:43.116,lon:1.611,angle:17,elevation:28},{slug:"toulouse",city:"Toulouse",area:"Occitanie · France",lat:43.604,lon:1.444,angle:-14,elevation:28},{slug:"paris",city:"Paris",area:"Île-de-France · France",lat:48.857,lon:2.352,angle:19,elevation:43},{slug:"kuala-lumpur",city:"Kuala Lumpur",area:"Malaisie",lat:3.14,lon:101.69,angle:103,elevation:16},{slug:"tokyo",city:"Tokyo",area:"Japon",lat:35.68,lon:139.69,angle:128,elevation:24}],jn=Math.PI/180;function Lc(e,t){const n=Math.cos(t*jn);return[n*Math.sin(e*jn),Math.sin(t*jn),n*Math.cos(e*jn)]}const Ac=(e,t)=>e+((t-e)%360+540)%360-180,Yn=e=>Rt.findIndex(({slug:t})=>e==="#"+t);function ac({records:e,back:t,play:n,reduced:o,city:s=-1,hasSave:i=!1}){const r=document.createElement("dialog");r.id="tour",r.setAttribute("aria-label","Carte du monde · Carrière");const a=Math.min(e.length,Rt.length-1);r.innerHTML=`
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
 </div>`;const c=L=>r.querySelector(L),l=c("nav"),d=c(".tourPins"),f=c(".tourPlay");let h=s>=0?s:a,u=s>=0,m;function b(){const L=Yn(location.hash);L>=0?v(L,!0):location.hash==="#monde"&&v(a)}window.addEventListener("hashchange",b);const T=[],w=[];function x(){window.removeEventListener("hashchange",b),m==null||m.dispose(),r.close(),r.remove(),(location.hash==="#monde"||Yn(location.hash)>=0)&&history.replaceState(null,"",location.pathname+location.search)}function g(){x(),t()}const p=Array.from(r.querySelectorAll(".tourView button"));function y(L){u&&h===L&&L<=e.length&&(f.disabled=!1)}function v(L,A=!1){const I=A&&(!u||h!==L);delete f.dataset.confirmed,h=L,u=A;const k=Ie[L],C=Rt[L],O=L>e.length,H=L<e.length;r.dataset.scene=u?"town":"world";const P=u?"#"+C.slug:"#monde";location.protocol!=="file:"&&location.hash!==P&&(!location.hash||location.hash==="#monde"||Yn(location.hash)>=0)&&history.replaceState(null,"",P),p[1].title="Visiter "+C.city,p[0].setAttribute("aria-pressed",String(!u)),p[1].setAttribute("aria-pressed",String(u)),T.forEach((D,V)=>{D.setAttribute("aria-pressed",String(L===V)),w[V].classList.toggle("chosen",L===V)}),l.scrollWidth>l.clientWidth&&(l.scrollLeft=T[L].offsetLeft-(l.clientWidth-T[L].offsetWidth)/2),u?(c(".tourPlace").textContent=C.city+" · "+C.area,c("h3").textContent=k.title,c(".tourLevel").textContent=O?"Gagnez à "+Rt[L-1].city+" pour débloquer ce tournoi.":Xt[k.level].name+" · "+k.goal+" points · Deux sets gagnants",f.disabled=O||(I||!m)&&!r.classList.contains("noWebGL"),f.innerHTML=O?ae("lock")+"Verrouillé":(H?"Rejouer":"Jouer")+ae("play"),f.title=!O&&i?"Un nouveau match remplacera la partie locale en pause.":""):(c(".tourPlace").textContent="Étape "+(L+1)+" sur "+Rt.length,c("h3").textContent=C.city,c(".tourLevel").textContent=C.area,f.disabled=!1,f.textContent="Entrer",f.title="Visiter "+C.city),m==null||m.focus(h,u)}Rt.forEach(({city:L},A)=>{const I=A<e.length,k=A>e.length,C=document.createElement("button");C.className=I?"won":k?"locked":"available",C.innerHTML=`<i>${I?"✓":String(A+1).padStart(2,"0")}</i><span><b>${L}</b><small>${Ie[A].rank==="Pamiers"?"Club":Ie[A].rank}</small></span><strong>${k?ae("lock"):I?"2 – "+e[A]:ae("next")}</strong>`,C.onclick=()=>v(A,u||h===A),T.push(C),l.append(C);const O=document.createElement("button");O.className="worldPin"+(k?" locked":""),O.setAttribute("aria-label","Visiter "+L),O.innerHTML=`<span>${L}${ae("next")}</span><b>${k?ae("lock"):I?"✓":'<svg class="tourBird" viewBox="-45 -45 90 90"><use href="#nacre" transform="rotate(42)"/></svg>'}</b>`,O.hidden=!0,O.onclick=()=>v(A,!0),w.push(O),d.append(O)}),p[0].onclick=()=>v(h),p[1].onclick=()=>v(h,!0);const S=r.querySelectorAll(".tourCamera button");S[0].onclick=()=>m==null?void 0:m.changeZoom(1.2),S[1].onclick=()=>m==null?void 0:m.changeZoom(1/1.2),S[2].onclick=()=>m==null?void 0:m.focus(h,u),r.oncancel=L=>{L.preventDefault(),g()},c(".tourReturn").onclick=g,f.onclick=()=>{if(!u)return v(h,!0);if(!(h>e.length)){if(i&&!f.dataset.confirmed){f.dataset.confirmed="true",f.textContent="Remplacer la partie ?";return}n(h,x)}},document.body.append(r),r.showModal(),r.focus({preventScroll:!0}),v(h,u),rc(async()=>{const{viewer:L}=await import("./viewer-BBrxqoao.js");return{viewer:L}},__vite__mapDeps([0,1]),import.meta.url).then(({viewer:L})=>{r.open&&(m=L(c(".tourScene"),w,o,y),m.focus(h,u))}).catch(L=>{if(console.warn("Vue 3D indisponible",L),!r.open)return;r.classList.add("noWebGL"),y(h);const A=document.createElement("p");A.textContent="La 3D est indisponible sur cet appareil. Les tournois restent accessibles depuis la liste.",c(".tourScene").append(A)})}const Fi={violet:"Violet",red:"Rouge",blue:"Bleu",jade:"Jade"};function Vi(e){const t=Object.hasOwn(Fi,e)?e:"violet";return document.documentElement.dataset.theme=t,t}function lc(e,t){const n=document.createElement("div");n.className="themePicker",n.setAttribute("role","group"),n.setAttribute("aria-label","Couleur du club");for(const[o,s]of Object.entries(Fi)){const i=document.createElement("button");i.type="button",i.dataset.theme=o,i.setAttribute("aria-pressed",String(o===e)),i.textContent=s,i.onclick=()=>{t(Vi(o));for(const r of n.children)r.setAttribute("aria-pressed",String(r===i))},n.append(i)}return n}const N=e=>document.getElementById(e);Oa();const Tt=rl(),Di=oa(),_e=fl(Di),W=N("modal"),le=N("stage"),ht=N("hand"),_t=N("content"),tn=N("home");let Q=["Vous","Ordinateur"],qe="solo",te=0,Wo=0,Me=0,ve=!0,sn=!1;const po=nc(()=>localStorage),Ft=()=>qe==="career";let bt=0;const hs=()=>localStorage;let de=oc(hs);function Cn(e=!1){ve||Le()||ue()||M.phase==="over"&&e!==!0||(de={mode:qe,difficulty:st,game:M,round:bt,color:Wo,elapsed:yo.elapsed()},Pi(hs,de))}window.addEventListener("pagehide",Cn);document.addEventListener("visibilitychange",()=>{document.hidden&&Cn()});const Le=()=>qe==="online",ps=()=>Le()?Q[1]:"l’ordinateur",ge=()=>qe==="duo",ue=()=>qe==="training",mo=()=>Ft()?"Carrière · "+Ie[bt].rank:Le()?"Duel en ligne":ge()?"Duel local":ue()?"Entraînement":"Solo · "+Xt[st].name,Ze=cc();let Qo=Vi(Ze.theme);function cc(){try{return JSON.parse(localStorage.getItem("badminton-options"))||{}}catch{return{}}}function Yt(){document.body.classList.toggle("still",Z),Z&&tn.classList.remove("welcome");try{localStorage.setItem("badminton-options",JSON.stringify({theme:Qo,sound:pe,music:$t,musicVolume:oo,ambience:Sn,ambienceVolume:go,quick:En,reduced:Z,difficulty:st}))}catch{}}function Bi(e,t){return Number.isFinite(e)?Math.max(1,Math.min(100,e)):t}let M=co(5,!0),st=Object.hasOwn(Xt,Ze.difficulty)?Ze.difficulty:"intermediate",pe=Ze.sound??!0,$t=Ze.music??!0,oo=Bi(Ze.musicVolume,45),Sn=Ze.ambience??!0,go=Bi(Ze.ambienceVolume,20),En=Ze.quick??!0,Z=Ze.reduced??matchMedia("(prefers-reduced-motion: reduce)").matches,ye="waiting",Te=null,ft=0,ji,mn,yo=Si(),K=null,Fe=null,se=null,it=0,Zo=0;const Ve=()=>!ve&&ye==="ready"&&(!Le()||!tt.busy())&&M.phase==="rally"&&M.turn===te,vt=()=>Ve()&&!On(M).length,Ae=(e,t)=>{if(pe)return Xl(e,t)},xt=(e,t)=>N(e).setAttribute("transform",t),je=al({cardSprite:Di.sprite,reduced:()=>Z,hand:ht,court:N("courtBounds"),ready:()=>Ve()&&!W.open,drop:vo,preview(e,t){if(Te=e,Lt(),e===null)return;const n=xi(M,e,En)?"jouer":"choisir";oe(t?"Relâchez pour "+n:"Déposez la carte sur le terrain")}});function ms(){var v;je.cancel();const e=innerWidth/innerHeight,t=e<1.12,n=e<.79,o=t?1240:Math.min(2400,Math.max(1550,e*1e3)),s=Math.min(2850,Math.max(1e3,o/e)),i=800-o/2,r=[i,0,o,s].join(" ");le.classList.toggle("compact",t),N("board").setAttribute("viewBox",r);const a=n?Math.min(392,Math.max(262,s*.15)):122,c=a+16,l=t?(o-84)/1128:Math.min((o-370)/1128,(s-302-c-18)/503),d=1128*l;ji={x:800,y:c+l*248};const f=c+503*l+18;xt("headerBand",`translate(0 ${a-77})`),xt("surface",`translate(800 ${c}) scale(${l}) translate(-800 -129)`),xt("mat",`translate(0 ${f-652})`);const h=n?96:60,u=n?305:t?173:Math.min(o*.147,287),m=n?1.4:t?.84:.86,b=n?1.42:t?.91:1,T=1600-i-u;xt("score",`translate(${i+176*m+(n?24:34)} ${h-65*m}) scale(${m})`),xt("mark",`translate(${T-98*b} ${h-26*b}) scale(${b*.81})`),xt("tools",`translate(${T} ${h+31*b}) scale(${b*.94}) translate(-1420 -39)`),xt("prompt",`translate(800 ${s-(n?55:t?38:29)}) scale(${n?1.44:t?1.15:1})`);const w=(o-d)/2,x=d/2+Math.min(w/2,174),g=t?n?Math.min(290,s*.14):Math.min(176,(s-f)*.32):0,p=t?f+g/2+4:c+l*248,y=Math.min(1.04,w/225);_e.configure({narrow:t,tall:n,boardWidth:o,baseHeight:s,header:a,headerTop:n?190:0,strip:g,trayTop:f+g,left:{x:t?310:800-x,y:p,angle:0,scale:t?1:y},right:{x:t?1143:800+x,y:p,angle:0,scale:t?n?1.23:.92:Math.min(1.09,w/205)}}),N("prevName").textContent&&$i(),(v=K==null?void 0:K.resize)==null||v.call(K),Tt.resize(),se!=null&&se.render&&se.render(Math.min(1,se.elapsed/se.ms))}function dc(e){const t=document.createElementNS(ht.namespaceURI,"g");t.dataset.id=e,t.setAttribute("role","button"),t.classList.add("handCard","button"),t.innerHTML=`<rect x="-180" y="-257" width="360" height="514" fill="transparent"/>
    <g class="lift"><g transform="translate(-180 -257)">
      <rect class="edge" x="-5" y="-5" width="370" height="527" rx="22"/>
      <use href="#face-${e}"/>
      <rect class="shade" width="360" height="514" rx="20"/>
      <rect class="glint" width="360" height="514" rx="20" fill="url(#varnish)"/>
    </g></g>`;let n;const o=()=>{Ve()&&!W.open&&!je.active()&&Te!==e&&(Te=e,Lt())},s=()=>{n=null,Te===e&&!je.active()&&(Te=null,Lt())};return t.addEventListener("mouseenter",o),t.addEventListener("mouseleave",s),t.addEventListener("focus",o),t.addEventListener("blur",s),t.onpointermove=i=>{if(Z||je.active()||i.pointerType!=="mouse")return;n??(n=t.getBoundingClientRect());const r=4*((i.clientX-n.x)/n.width-.5);t.style.setProperty("--tip",Math.max(-2,Math.min(2,r))+"deg")},t.onclick=()=>vo(e),t}function uc(e,t){const n=Ve();for(const o of Array.from(ht.children))e.includes(Number(o.dataset.id))||o.remove();e.forEach((o,s)=>{let i=ht.children[s];Number(i==null?void 0:i.dataset.id)!==o&&(i=ht.querySelector(`[data-id="${o}"]`)??dc(o),ht.insertBefore(i,ht.children[s]??null));const r=ie[o][0].move==="winPoint",a=n&&(r?ss(M):kn(M,o)).length>0;i.classList.toggle("playable",a),i.classList.toggle("muted",!a);const c=a?r?"à associer à un coup technique":"jouable":"indisponible";i.setAttribute("aria-label",`${s+1} · ${Ln(o)}, ${c}`),i.setAttribute("tabindex",n?0:-1)}),_e.arrange(t)}function $i(){const e=N("prevName").textContent,t=le.classList.contains("compact");N("prevName").setAttribute("font-size",Math.min(t?43:27,(t?755:258)/e.length))}function fc({top:e=M.top,handIds:t=M.hands[te],slots:n=t.length,rivalCount:o=M.hands[1-te].length,stock:s=M.deck.length,scores:i=M.scores}={}){const r=ue()||ye==="point"?"":Li(i,M.goal),a=Kt(M)-1,c=uo(ye==="point"?M.sets:M.sets.slice(0,a));le.dataset.match=r,le.toggleAttribute("data-extra",!ue()&&Math.min(...i)>=M.goal-1),N("score").classList.toggle("practice",ue());const l=ue()?"":"Set "+(a+1)+". Sets gagnés "+c.join(" à ")+".";N("board").setAttribute("aria-label",`${Q[0]} ${i[0]}, ${Q[1]} ${i[1]}. ${mo()}. ${l} ${us(r,Q,c,M.goal)}`.trim()),i.forEach((h,u)=>{const m=N("name"+u);m.textContent=Q[u],m.setAttribute("font-size",Le()&&u===1?Math.min(27,245/Q[u].length):27),N("sets"+u).textContent=c[u],N("score"+u).textContent=h}),N("goal").textContent=ue()?Me+1:M.goal,N("goal").nextElementSibling.textContent=ue()?" / 3":" PTS";const d=nt(e);N("prevName").textContent=d,_e.show(e),_e.showRival(o),N("rivalHand").setAttribute("aria-label",Q[1-te]+" · "+o+" cartes face cachée"),$i();const f=e.to?$e[e.to]:e.move==="joker"?"Mi-court":"Spéciale";N("arrival").textContent=f,N("arrival").setAttribute("font-size",f.length>13?18:21),N("previous").setAttribute("aria-label","Dernier coup, "+d+", "+f),N("pileCount").textContent=(vt()?"PIOCHER":"PIOCHE")+" · "+s,N("deck").classList.toggle("available",vt()),N("deck").setAttribute("aria-label",vt()?"Piocher":"Voir la pioche"),uc(t,n)}function oe(e,t=!1){const n=N("prompt");if(N("status").textContent=e.toUpperCase(),n.classList.toggle("button",t),t)n.setAttribute("role","button"),n.setAttribute("tabindex","0"),n.setAttribute("aria-label",e);else for(const o of["role","tabindex","aria-label"])n.removeAttribute(o);N("announce").textContent!==e&&(N("announce").textContent=e)}function Lt(){var t;if(!Ve()||W.open)return;const e=Te===null?null:kn(M,Te)[0];if(Tt.show(M.top,M.turn,1,e),vt()){const n=is(M),o=n+(n===1?" essai restant":" essais restants"),s=(t=M.lets)!=null&&t[te]?"Dernier essai avant Let":"Dernière chance";oe("Piocher · "+(M.draws===2?s:o),!0)}else Rn(M.top)?oe(nt(M.top)+" · Jouez Challenge OUT"):M.top.move==="joker"&&Te===null?oe("Joker · Repartez du mi-court gauche ou droit"):Te!==null&&ie[Te][0].move==="winPoint"?oe(ss(M).length?"Associez Point gagnant à votre coup":"Aucun coup technique à associer"):oe(e?nt(e)+(e.to?" → "+$e[e.to]:""):Te!==null?"Cette carte ne répond pas au coup":ue()?ot[Me].hint:ge()?Q[te]+" · "+(te?"Camp droit":"Camp gauche")+" · À vous de jouer":"Jouez une carte dorée par clic ou glisser-déposer")}let so;function Nn(){const e=W.open&&!["card","bonus"].includes(W.dataset.view),t=ye!=="moneytime"&&["calledOut","serveOut"].includes(M.top.move),n=!ve&&!ue()&&!e&&!t&&!["opening","waiting","handoff","challenge"].includes(ye)&&!le.classList.contains("lastDraw"),o=pe&&Sn&&!document.hidden&&(n||so),s=ye==="point"&&["set","over"].includes(M.phase),i=ye==="moneytime"?"moneytime":s?M.phase:"play";Bl(o?go:0,n?i:"play")}function nn(){clearTimeout(so),so=null}function rn(){nn(),Nn();const e=!ve&&!ue()&&!document.hidden&&!["opening","point","moneytime","handoff","waiting"].includes(ye)&&(!W.open||["card","bonus"].includes(W.dataset.view));yo.run(e),_l(!ve&&!!le.dataset.match)}document.addEventListener("visibilitychange",rn);function ce(e,t){ye=e,le.dataset.phase=e,le.classList.remove("lastDraw"),le.classList.toggle("flight",ye==="flight"),le.classList.toggle("interactive",ye==="ready"),Te=null,fc(t),rn()}function _i(){return se&&!ve&&(!W.open||W.hasAttribute("data-set"))}function ke(e,t,n){cancelAnimationFrame(it),se={ms:e,elapsed:0,done:t,render:n},gs()}function gs(){cancelAnimationFrame(it),_i()&&(Zo=performance.now(),it=requestAnimationFrame(qi))}function qi(e){var n;if(!_i())return;se.elapsed+=Math.max(0,Math.min(100,e-Zo)),Z&&se.render&&(se.elapsed=se.ms),Zo=e;const t=Math.min(1,se.elapsed/se.ms);if((n=se.render)==null||n.call(se,t),t<1)it=requestAnimationFrame(qi);else{const o=se.done;se=null,o()}}function on(e=!1){if(ue()&&M.turn===1){ce("point"),oe("");const t=Ua(Me,M.top);Ae(t?"win":"click"),ke(Z?30:350,()=>wc(t));return}if(M.phase==="let"){ce("point"),oe("Let · On rejoue l’échange"),Ae("click"),ke(Z?50:680,()=>Dt(!0));return}M.phase!=="rally"?(ce("point"),oe(ge()?"Point pour "+Q[M.server]:M.server===0?"Point pour vous":"Point pour "+ps()),e||Ae(ge()||M.server===0?"win":"lose"),ke(Z?50:680,()=>{if(ue()||!Pa(M.scores,M.goal))return Dt(!0);ce("moneytime"),oe(""),K=Kr(le,M.scores,Z,()=>{K=null,ce("point"),Dt(!0)}),ke(K.ms,K.finish,K.render)})):ge()&&M.turn!==te?Pn():Le()&&M.turn===1?(ce("opponent"),oe(M.draws?Q[1]+" pioche…":"Au tour de "+Q[1])):!ge()&&M.turn===1?(ce("opponent"),oe(M.draws?"L’ordinateur pioche…":"Au tour de l’ordinateur"),ke(M.draws?Qt.draw:Z?Qt.still:Qt.think,()=>rt(Hr(M,Ft()?Ie[bt].level:st)))):(ce("ready"),Lt())}function ys(){if(!Fe)return;const e=Fe.finish();return Fe=null,Ci(!1),e}function Gi(){if(!Fe||W.open)return;cancelAnimationFrame(it);const e=se.done;se=null,e()}function zi(e){const t=1-M.turn,n=e.move==="short_serv"||e.move==="long_serv";return t===te&&!n?e.winPoint!==void 0?nt(e):"":Q[t]+" · "+nt(e)+(e.to?" → "+$e[e.to]:"")}function bo(e=on,t,n){ce("flight",t);const o=M.top,s=Zt(o,M.turn,n),i=d=>Tt.paint(s,d),r=s.kind==="serveOut",a=r||s.kind==="calledOut";if(a&&!Z){r||i(1),oe("");const d=r?n.move:s.challenged.kind;if(Fe=La(le,nt(n),d,Ae,Gi,s.kind),Fe){Ci(!0),ke(Fe.ms,()=>{const f=ys();r&&i(1),e(f)},Fe.render);return}}const c=()=>{s.start?Ae("racket",s):a||Ae("click")};if(!s.ms||Z){c(),i(1),e();return}oe(zi(o)),i(0);const l=()=>{c(),ke(s.ms,e,i)};o.move==="short_serv"||o.move==="long_serv"?ke(Qt.serve,l):l()}function Yo(e,t,n){t(0),ke(e,()=>{_e.clear(),n()},t)}function Ui(){mn==null||mn(),mn=void 0}function hc(e,t,n){le.classList.add("lastDraw"),Nn(),oe(n?"Dernière pioche de "+ps():"Dernière pioche");const o=_e.deal(e,t,n,(r,a,c)=>dl(r,a,ji,c,!!n)),s=n?.18:.25;let i=!1;Yo(n?980:qo,r=>{o(r),!i&&r>=s&&r<.4&&(i=!0,mn=Ae("heartbeat",0))},()=>{Ui(),on()})}function rt(e){if(Le())return tt.send(e);Wi(e,Vo(M,e))}function Wi(e,t){const n=M;if(t===n)return;const o=je.take(n.turn===te?e.card:void 0);if(me(!1),M=t,Cn(!0),n.phase==="set"){Qi();return}const s=n.hands[te],i=M.hands[te],r=s.filter(S=>i.includes(S)),a=e.type==="play"?i.length:r.length,c=i.length-r.length,l=e.type==="play"?e.winPoint?2:1:0,d=n.turn!==te&&e.type!=="next"?Math.max(0,M.hands[1-te].length-n.hands[1-te].length+l):0,f=M.hands[1-te].length-d,h={handIds:r,slots:a,rivalCount:f,stock:e.type==="next"?M.deck.length:n.deck.length,scores:n.scores};function u(S=!1){if(Z||!(c||d)){on(S);return}if(ce("drawing",{handIds:r,slots:a,rivalCount:f,scores:n.scores}),M.top.move!=="serveOut"&&Ae("draw"),cl(n,e)){hc(r,i,d);return}oe(d?(Le()?Q[1]:"L’ordinateur")+" pioche…":"");const L=(e.type==="draw"?550:d?310:425)+(c+d-1)*130;Yo(L,_e.deal(r,i,d),()=>on(S))}if(ge()&&e.type==="next"&&M.turn!==te){Pn(!0,n.scores);return}if(e.type==="draw"){Z&&Ae("click"),u();return}function m(){bo(u,h,n.top)}if(Z||e.type==="next"){m();return}const b=M.top.move==="calledOut"||M.top.move==="serveOut";ce("placing",{...h,top:n.top}),oe(""),Ae("paper"),Tt.show(n.top,n.turn,1);const T=n.turn!==te,w=T?Qt.place:o!=null&&o.dragged?365:540,x=b?600:w+(M.top.winPoint?110:0),g=_e.place(M.top,s,r,T,o),p=(1-Go)*gn,y=M.top.winPoint?[p,Go+p]:[gn];let v=0;Yo(x,S=>{g(S),v<y.length&&S>=y[v]&&(v++,Ae("place",{rate:v===1&&y.length===2?1.16:1}))},()=>{if(!b&&T){ce("flight",h),oe(zi(M.top)),ke(Qt.read,m);return}if(!b||Z)return m();ce("challenge",h),wi(M.top.move),ke(M.top.move==="serveOut"?770:1050,m)})}function At(e,t=qe,n=0,o=st,s){if(t==="training")return io(za(n),t,n);ui({duo:t==="duo",reduced:Z,cue:Ae},(i,r,a)=>{s==null||s(),t==="career"?bt=n:(st=o,Yt()),io(co(e,!1,i),t,0,void 0,!1,0,a)})}function io(e,t,n,o,s=!1,i=0,r=0){if(ys(),se=null,cancelAnimationFrame(it),_e.clear(),me(!1),qe=t,Me=n,te=0,Wo=r===1?1:0,document.documentElement.dataset.colors=Wo?"orange":"violet",Q=ge()?["Joueur 1","Joueur 2"]:["Vous","Ordinateur"],o&&(Q[1]=o.seat?o.host:o.guest),M=e,yo=Si(i),tr(),Cn(),s)return ce("waiting",ge()?{handIds:[]}:void 0),M.top.move!=="calledOut"?Tt.show(M.top,M.turn):Tt.paint({kind:"waiting"},1),o!=null&&o.accepted?sr():ge()&&M.phase==="rally"?Pn():M.phase==="rally"?on():(ce("point",ge()?{handIds:[]}:void 0),Dt());if(ue())return vc();Qi()}function Qi(){const e=()=>{K=null,ge()?Pn(!0):bo()};if(Z)return e();Tt.show(M.top,M.turn,0),ce("opening",ge()?{handIds:[]}:{}),ge()&&(ht.innerHTML="<g></g>".repeat(M.hands[te].length),_e.arrange()),oe("");const t=M.sets.length?M.sets.length===1?"Deuxième set":"Set décisif":"";K=ea(le,M.top.id,Ae,e,t),ke(K.ms,K.finish,K.render)}function vo(e){if(!Ve()||W.open||!M.hands[te].includes(e))return;const t=xi(M,e,En);t?rt(jt(t)):pc(e)}function Zi(){Ve()&&(vt()?rt({type:"draw"}):Te!==null&&vo(Te))}function fe(e,t,n){var o;cancelAnimationFrame(it),Fe==null||Fe.silence(),e!=="card"&&e!=="bonus"&&je.cancel(),Ui(),(o=N("pointCards"))==null||o.remove(),W.dataset.view=e,W.toggleAttribute("data-set",e==="point"&&M.phase==="set"),W.toggleAttribute("data-final",e==="point"&&M.phase==="over"),N("modalName").textContent=t,N("close").hidden=["point","handoff","brief","result","gift"].includes(e),N("enlarge").hidden=!n,n&&N("largeFace").setAttribute("href","#face-"+n),_t.replaceChildren(),W.open||W.showModal(),W.scrollTop=0,rn()}function me(e=!0){var t,n,o;W.open&&(W.close(),e&&je.restore(),nn(),ve&&Nn(),(t=N("pointCards"))==null||t.remove(),(o=(n=W.querySelector("section")).getAnimations)==null||o.call(n).forEach(s=>s.cancel()),e&&!ve&&(rn(),Te=null,Ve()&&Lt(),gs()))}function R(e,t,n=_t){const o=document.createElement(e);return o.textContent=t,n.appendChild(o),o}function j(e,t,n="confirm",o=_t){const s=R("button",e,o);return s.className=n,s.onclick=t,s}function Yi(e){return $e[e.from]+" → "+$e[e.to]}function Ys(e,t){fe("bonus","Jouer Point gagnant ?",t);const n=R("p","");n.className="selectedShot",R("strong",xn[e.move],n),R("span",Yi(e),n),R("p","Seul un Challenge OUT peut contrer un coup gagnant.").className="hint",j("Oui, jouer les deux cartes",()=>rt(jt(e,t))),j("Non, garder Point gagnant",()=>rt(jt(e)),"sub"),W.focus({preventScroll:!0})}function pc(e){var r;const{faces:t,isBonus:n,bonus:o}=ll(M,e);if(t.length===1&&o!==void 0)return Ys(t[0],o);const[s]=ie[e];fe("card",Ln(e),e),s.from&&Rn(M.top)?R("p","Seul un Challenge OUT déjà en main peut contrer ce coup."):s.from?R("p","Réception · "+(M.top.to?$e[M.top.to]:"Mi-court au choix")):R("p",ao[s.move]);const i=t.map(a=>{const c=n?e:void 0,d=j("",()=>o!==void 0?Ys(a,o):rt(jt(a,c)),"choice");return R("strong",(o!==void 0?"Choisir":"Jouer")+" · "+Bt(a.move,a.from,c),d),a.from&&(d.dataset.color=a.from.endsWith("Left")?"blue":"red",R("span",Yi(a),d)),d});t.length||(R("p",vt()?"Aucun retour possible dans votre main. Piochez pour continuer.":n?"Vous n’avez aucun coup technique valable à associer.":"Cette carte ne permet pas de répondre à ce coup.").className="hint",vt()?j("Piocher",()=>rt({type:"draw"})):j("Retour à la main",()=>me(),"sub")),(r=i[0])==null||r.focus({preventScroll:!0})}function Dt(e=!1){const t=M.server===0,n=M.phase==="over",o=M.phase==="set",s=M.phase==="let",i=uo(M.sets);let r=t?"Point pour vous !":"Point pour "+ps();n&&!Le()&&!ue()&&(de=null,Pi(hs,null)),n&&(r=t?"Victoire !":"Défaite");const a=n&&t&&Ft()&&bt===Ie.length-1;if(N("modalName").classList.toggle("worldTitle",a),n&&Ft()&&(po.finish(bt,i),a&&(r="Champion du monde !")),ge()){const h=Q[M.server];r=n?h+" gagne !":"Point pour le "+h.toLowerCase()}const c=o&&Yr(M.sets.length,Q[M.server],M.scores,M.server);if(o&&(r=t&&!ge()?"Point gagné !":"Point gagné par "+c.who),s&&(r="Let · On rejoue"),fe("point",r),!n){const h=Li(M.scores,M.goal),u=R("div","");u.className="nextServe",h&&R("strong",us(h,Q,i,M.goal),u);const m=ge()?Q[M.server]+" sert":t?"Vous servez":(Le()?Q[1]:"L’ordinateur")+" sert";u.append(m+(s?" de nouveau.":o?" au début du prochain set.":" au prochain échange."))}const l=()=>{K=null,rt({type:"next"})};let d;const f=()=>{St(!1),Ts()};if(o||(n?Le()?(d=j("Revanche",tt.rematch),d.setAttribute("aria-live","polite"),tt.final(d,Q[1])):Ft()?d=t?j(a?"Voir mon palmarès":"Étape suivante",f):j("Retenter cette étape",()=>nr(bt)):d=j("Revanche",()=>At(M.goal)):d=j(s?"Rejouer l’échange":"Échange suivant",l)),n){const h=R("div","");h.className="finalActions",Le()?j("Voir les matchs",()=>tt.leave(!0),"sub",h):Ft()?t||j("Mon parcours",f,"sub",h):j("Changer de format",()=>Ki(!0),"sub",h),j("Menu principal",()=>Le()?tt.leave():St(!1),"sub",h)}if(Na(W,Ia(M,Q),Q,n?i:M.scores,s?void 0:M.server,e===!0&&!Z,n?{...Ai(M.history),breakdown:Va(M.history),time:yo.display(),mode:mo(),goal:M.goal,sets:M.sets}:null),!o)return d.focus({preventScroll:!0});ke(3200,()=>{me(!1),oe(""),K=Xr(le,c,Ae,l,Z),ke(K.ms,K.finish,K.render)})}function mc(){if(ye==="placing"||ye==="drawing")return;const e=M.top;fe("last",nt(e),e.id),R("p",Q[1-M.turn]+" · "+(e.from?$e[e.from]+" → "+$e[e.to]:xn[e.move])),e.winPoint!==void 0?R("p","Carte Point gagnant ajoutée. Seule la carte Challenge OUT peut contrer ce coup."):e.from?R("p","Retours possibles selon la zone · "+ns[e.move].map(t=>Po[t].toLowerCase()).join(", ")+"."):R("p",ao[e.move]),j("Retour au match",()=>me()),j("Historique",Xi,"sub")}function gc(){if(!(ye==="placing"||ye==="drawing")){if(vt()){rt({type:"draw"});return}fe("pile","Pioche"),R("p",M.deck.length+" cartes en réserve. Les quatre services circulent dans un paquet séparé."),R("p","Vous pouvez piocher quand aucune carte de votre main ne permet de répondre. Vous avez alors jusqu’à trois essais."),M.lets&&!ue()&&R("p","Let restant dans ce set · "+Q.map((e,t)=>e+" "+M.lets[t]).join(" · ")),j("Retour au match",()=>me())}}function Xi(){fe("log","Historique");const e=R("ol","");e.className="history";for(const t of M.history.slice().reverse()){const n=t.move==="point"?"Set "+t.set+" · "+t.score:t.move==="draw"?"Pioche":t.move==="let"?"Let · échange rejoué":Bt(t.move,t.from,t.winPoint)+(t.zone?" · "+$e[t.zone]:""),o=R("li","",e);R("b",Q[t.player],o),R("span",n,o)}j("Retour au match",()=>me())}function wt(e=0){ft=(e+kt.length)%kt.length;const t=kt[ft],n=ie[t];fe("gallery",Ln(t),t),R("p","Carte "+(ft+1)+" sur "+kt.length);for(const i of n)if(i.from){const r=R("p",nt(i)+" · "+$e[i.from]+" → "+$e[i.to]);r.className="printRow "+(i.from.endsWith("Left")?"blue":"red")}else R("p",ao[i.move]);const o=R("div","");o.className="pages",j("← Précédente",()=>wt(ft-1),"sub",o),j("Suivante →",()=>wt(ft+1),"sub",o);const s=R("select","");s.setAttribute("aria-label","Aller à la carte"),kt.forEach((i,r)=>{const a=R("option",r+1+" · "+Ln(i),s);a.value=r}),s.value=ft,s.onchange=()=>wt(Number(s.value))}function bs(){fe("help","Comment jouer"),R("p","En solo et en ligne, vous êtes à gauche. En duel local, le joueur 1 est à gauche et le joueur 2 à droite. Sur la carte, suivez les pointillés du pion jusqu’au volant blanc."),R("p","Survolez une carte dorée pour voir la cible. Cliquez dessus ou glissez-la sur le terrain. Un coup simple se joue directement par défaut. Vous confirmez les cartes spéciales, les combinaisons et les coups à plusieurs trajectoires possibles."),R("p","Sans retour possible, piochez jusqu’à trois fois. Si vous restez bloqué, votre Let annule l’échange et on le rejoue sans marquer de point. Vous avez un seul Let par set. Ensuite, votre adversaire marque."),R("p","Gagnez deux sets de 5, 8 ou 15 points. Il faut deux points d’avance. Le score maximum est de 10–9 en 5 points, 15–14 en 8 points et 21–20 en 15 points. Le vainqueur du set sert en premier après une nouvelle distribution."),R("p","Pour jouer un slice gagnant, choisissez Slice puis « Oui, jouer les deux cartes ». Seul un Challenge OUT déjà en main peut le contrer.");const e=R("details","");R("summary","Cartes spéciales",e);for(const[s,i]of Object.entries(ao)){const r=R("p","",e);R("b",xn[s]+" · ",r),r.append(i)}const t=R("details","");R("summary","Service et pioche",t),R("p","Avant le match, choisissez la face violette ou orange du jeton. En duel, le joueur 1 choisit. Si la face choisie apparaît, vous servez, sinon votre adversaire sert. Le service est automatique. Ensuite, le gagnant de l’échange sert. Le service part à droite si son score est pair, à gauche s’il est impair. Les quatre cartes de service ont leur propre pioche.",t),R("p","Après un coup, le jeu complète votre main uniquement si elle passe sous sept cartes. Sans retour possible, piochez jusqu’à trois fois, même avec dix cartes ou plus. Arrêtez dès que vous pouvez jouer.",t),R("p","Vous gardez toutes vos cartes en main d’un échange à l’autre. Si vous terminez avec neuf cartes, vous reprenez avec neuf. Seules les cartes jouées retournent sous leurs pioches respectives.",t);const n=R("details","");R("summary","Table des retours",n);for(const[s,i]of Object.entries(ns))R("p",Po[s]+" → "+i.map(r=>Po[r]).join(", "),n);R("p","Touches 1 à 9 puis 0 pour les cartes. Espace pour passer la distribution, piocher ou poursuivre. Échap pour la pause. Pour retrouver le menu, mettez le jeu en pause au moment de choisir une carte.").className="hint";const o=R("details","");R("summary","Licences",o),R("pre",[Kl.split(`
react
`)[0],ec,tc,Wa,Jl].join(`
`),o),j(ve?"Retour au menu":"Retour au match",()=>me()),j("Voir les 53 cartes",()=>wt(),"sub")}function Xn(e,t,n,o=_t){const s=R("label",e,o),i=R("input","",s);return i.type="checkbox",i.checked=t,i.onchange=()=>n(i.checked),i}function Ji(e){if(e!=="solo")return n=>At(n,e);const t=Da(_t,st);return n=>At(n,e,0,t())}function Ki(e=!1){fe("formats","Nouvelle partie"),e?N("close").hidden=!0:R("p","Choisissez la durée du match. La partie en cours sera remplacée.");const t=Ji(qe),n=R("div","");n.className="pages";for(const o of Mn)j(o+" points",()=>t(o),"sub",n);j("Annuler",e?Dt:vs,"sub")}function vs(){fe("pause","Temps mort"),R("p",ue()?ot[Me].title:mo()+" · Set "+Kt(M)+" · "+M.goal+" points"),ue()||_t.append(Ti(Q,[...M.sets.slice(0,Kt(M)-1),M.scores])),er(),j("Reprendre",()=>me());const e=R("div","");if(e.className="pages",j("Historique",Xi,"sub",e),j("Collection",()=>wt(),"sub",e),Le()){j("Aide",bs,"sub",e),j("Quitter le match",()=>{fe("quit","Quitter le match ?"),R("p","La partie se terminera aussi pour "+Q[1]+"."),j("Reprendre",()=>me()),j("Confirmer le départ",()=>tt.leave(),"sub")},"sub");return}ue()?j("Recommencer le défi",()=>At(5,qe,Me),"sub"):Ve()&&!Ft()&&j("Nouvelle partie",()=>Ki(),"sub"),Ve()&&j("Menu principal",()=>St(!0),"sub")}function ws(){if(!["point","gift","handoff","brief","result"].includes(W.dataset.view)){if(W.dataset.view==="formats"&&M.phase==="over"){Dt();return}me()}}W.addEventListener("cancel",e=>{e.preventDefault(),ws()});W.addEventListener("click",e=>{e.target===W&&ws()});N("close").onclick=ws;N("info").onclick=bs;N("pause").onclick=vs;N("deck").onclick=gc;N("previous").onclick=mc;N("prompt").onclick=Zi;N("audio").onclick=()=>{Ms()};document.addEventListener("pointerdown",e=>{var t,n;pe&&!((n=(t=e.target).closest)!=null&&n.call(t,"#premiere"))&&ho()});window.addEventListener("keydown",e=>{var t,n,o,s;if(!((n=(t=e.target).closest)!=null&&n.call(t,"#duelChat, #chatSwitch, #tour, #premiere"))&&!(e.altKey||e.metaKey||e.ctrlKey||e.repeat)){if(Le()&&tt.busy()){e.preventDefault();return}if(pe&&ho(),W.open){W.dataset.view==="gallery"&&!e.target.matches("select")&&(e.key==="ArrowRight"&&wt(ft+1),e.key==="ArrowLeft"&&wt(ft-1));return}if(!ve){if(je.active()){e.key==="Escape"&&(e.preventDefault(),je.cancel());return}if(Fe&&e.key===" "){e.preventDefault(),Gi();return}if(K){(e.key==="Escape"||e.key===" ")&&(e.preventDefault(),cancelAnimationFrame(it),se=null,K.finish());return}if(e.key==="Escape"){e.preventDefault(),vs();return}if((e.key===" "||e.key==="Enter")&&e.target.matches("[role=button]")){e.preventDefault(),(s=(o=e.target).onclick)==null||s.call(o);return}if(Ve()&&(e.key===" "&&(e.preventDefault(),Zi()),/^\d$/.test(e.key))){const i=M.hands[te][(Number(e.key)||10)-1];i&&vo(i)}}}});function Xs(e,t,n,o,s){const i=R("div","");i.className="musicSetting";const r=(f,h)=>{s(f,h),Hn(),Yt()},a=Xn(t,o,f=>r(f),i);a.id=e+"Enabled";const c=R("div","",i);c.className="musicVolume";const l=R("input","",c);l.type="range",l.id=e+"Volume",l.min=0,l.max=100,l.setAttribute("aria-label",n);const d=R("output","",c);d.id=e+"Percent",d.setAttribute("for",l.id),l.oninput=()=>r(l.valueAsNumber>0,l.valueAsNumber)}function er(){_t.append(lc(Qo,e=>{Qo=e,Yt()})),Xn("Son du jeu",pe,Ms),Xs("music","Musique d’ambiance","Volume de la musique",$t,(e,t)=>{$t=e,t&&(oo=t)}),Xs("ambience","Ambiance du gymnase","Volume du gymnase",Sn,(e,t)=>{Sn=e,t&&(go=t),nn(),e&&(so=setTimeout(()=>{nn(),Nn()},2800))}),Hn(),Xn("Jouer les coups simples en un clic",En,e=>{En=e,Yt()}),Xn("Réduire les animations",Z,e=>{Z=e,Yt()})}function Js(e,t,n){const o=N(e+"Enabled");if(!o)return;const s=N(e+"Volume");o.disabled=s.disabled=!pe,o.checked=t,s.value=t?n:0,N(e+"Percent").textContent=s.value+" %"}function Hn(){Ii(pe&&$t?oo:0),pe||nn(),Nn(),Js("music",$t,oo),Js("ambience",Sn,go);for(const e of["music","audio"])N(e).setAttribute("aria-pressed",String(pe)),N(e).setAttribute("aria-label",pe?"Couper le son":"Activer le son");N("music").firstElementChild.innerHTML=ae(pe?"volume":"mute")}function Ms(){pe=!pe,Wl(!pe),Hn(),Yt(),pe&&(ho(),Ae("click"))}function tr(){ve=!1,sn=!1,tn.classList.remove("welcome"),tn.hidden=!0,le.inert=!1,le.removeAttribute("aria-hidden"),ms()}function St(e){e&&Cn(),cancelAnimationFrame(it),sn=e,ve=!0,rn(),me(!1),Te=null,le.inert=!0,le.setAttribute("aria-hidden","true"),tn.hidden=!1;const t=!!(e||de);if(N("resumeGame").hidden=!t,N("solo").classList.toggle("primary",!t),N("resumeGame").classList.toggle("primary",t),!e&&de){const n=de.mode==="duo"?"Duel local":de.mode==="career"?Ie[de.round].title:"Solo";N("resumeGame").querySelector("small").textContent=n+" · Set "+Kt(de.game)+" · "+de.game.scores.join(" – ")}e?(N("resumeGame").querySelector("small").textContent=ue()?ot[Me].title:mo()+" · Set "+Kt(M)+" · "+M.scores.join(" – "),N("resumeGame").focus({preventScroll:!0})):(se=null,_e.clear())}function yc(){if(!sn&&de)return st=de.difficulty,bt=de.round,io(de.game,de.mode,0,null,!0,de.elapsed,de.color);tr(),ge()&&ye==="ready"?Pn():Ve()?Lt():gs(),rn()}function wo(){fe("solo","Jouer en solo");const{records:e,persistent:t}=po.read(),n=e.length===0?"De Pamiers au Mondial":e.length===Ie.length?"Champion du monde":e.length+" / "+Ie.length+" titres remportés";function o(a,c,l){const d=j("",l,"soloChoice");d.setAttribute("aria-label",a);const f=R("span","",d);f.className="soloArt",f.setAttribute("aria-hidden","true");const h=R("span","",d);return R("strong",a,h),R("small",c,h),R("i","",d).innerHTML=ae("next"),f}const s=o("Mode carrière",n,()=>Ts()),i=R("img","",s);i.src=Mi,i.alt="";const r=o("Jouer contre l’ordinateur","Niveau et format au choix",()=>or("solo"));r.innerHTML=`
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
    </svg>`,t||(R("p","Progression conservée dans cet onglet uniquement.").className="hint")}function Ts(e=-1){me(!1),ac({records:po.read().records,back:wo,play:nr,reduced:Z,city:e,hasSave:!!(sn||de)})}function nr(e,t){e>po.read().records.length||!Ie[e]||At(Ie[e].goal,"career",e,st,t)}function or(e){fe("start",e==="solo"?"Match libre":"Duel local"),e==="duo"&&R("p","Joueur 1 à gauche, joueur 2 à droite. Passez-vous l’écran entre les tours, les mains seront masquées.");const t=Ji(e);R("strong","Deux sets gagnants").className="modeNote";for(const[n,o]of Mn.entries()){const s=["Match express","Match club","Match classique"][n],i=j("",()=>t(o),n===0?"pickSize confirm":"pickSize sub");R("b",s,i),R("span",o+" points",i)}e==="solo"&&(R("p","Premier service au tirage au sort. Deux points d’écart pour gagner. Score maximum 10–9, 15–14 ou 21–20 selon le format.").className="hint"),(sn||de)&&(R("p","Un nouveau match remplacera la partie en pause.").className="hint"),e==="solo"&&j("Retour",wo,"sub soloBack")}function Pn(e=!1,t=M.scores){te=M.turn,ce("handoff",{handIds:[],rivalCount:0,scores:t}),oe(""),fe("handoff",Q[te]),le.dataset.match&&(R("strong",us(le.dataset.match,Q,uo(M.sets),M.goal)).className="modeNote"),R("p","Passez l’écran au joueur "+(te+1)+". Votre camp est à "+(te?"droite.":"gauche.")),j("Voir ma main",()=>{me(!1),e?bo(on,{scores:t}):(ce("ready"),Lt())}).focus({preventScroll:!0})}function bc(){fe("training","Entraînement"),R("p","Trois situations du jeu papier. Trouvez le bon coup pour réussir chaque défi."),ot.forEach(({title:e},t)=>{const n=j("",()=>At(5,"training",t),t?"pickSize sub":"pickSize confirm");R("b",e,n),R("span","Défi "+(t+1),n)}),sn&&(R("p","Un défi remplacera la partie en pause.").className="hint")}function vc(){ce("brief"),oe(""),Tt.show(M.top,M.turn,0),fe("brief",ot[Me].title),R("div","Défi "+(Me+1)+" sur 3").className="modeNote",R("p",ot[Me].task),j("À moi de jouer",()=>{me(!1),bo()}).focus({preventScroll:!0}),j("Menu principal",()=>St(!1),"sub")}function wc(e){fe("result",e?"Bien joué !":"Encore un essai ?"),R("div","Défi "+(Me+1)+" sur 3").className="modeNote",R("p",e?ot[Me].answer:ot[Me].task),e?Me<2?j("Défi suivant",()=>At(5,qe,Me+1)):j("Jouer en solo",()=>{St(!1),wo()}):j("Réessayer",()=>At(5,qe,Me)),j("Menu principal",()=>St(!1),"sub")}function sr(){me(!1),ce("between"),oe("En attente de "+Q[1]+"…")}const tt=Ga({toss(e,t,n,o){return ui({online:e,reduced:Z,cue:Ae,choose:t,leave:n},(s,i)=>o(i))},begin(e,t){io(e.game,"online",0,e,t,0,jo(e))},canSync:()=>!ve&&Le()&&!W.open&&!K&&["ready","opponent","between"].includes(ye),apply:Wi,wait:sr,retry(){ye==="point"&&!W.open?Dt():W.open||(je.cancel(),Lt())},exit(){ve||(K==null||K.finish(!0),K=null,ys(),je.cancel(),St(!1))}});N("solo").onclick=wo;N("duo").onclick=()=>or("duo");N("training").onclick=bc;N("collection").onclick=()=>wt(13);N("help").onclick=bs;N("openWorkshop").onclick=()=>{fe("workshop","Modifier ma copie"),R("p","1. Télécharge le projet et décompresse le fichier ZIP sur ton ordinateur.");const e=R("a","Télécharger le projet");e.className="download",e.href="https://github.com/fliiwyk/badminton-card-game/archive/refs/heads/atelier.zip",e.target="_blank",e.rel="noopener noreferrer",R("p","2. Ouvre le dossier dans ton assistant de programmation. Colle cette consigne, puis explique ton idée.");const t=j("Copier la consigne pour mon IA",async()=>{try{await navigator.clipboard.writeText(Ss.trim()),t.textContent="Consigne copiée"}catch{const n=R("textarea",Ss.trim());n.readOnly=!0,n.setAttribute("aria-label","Consigne à copier"),t.replaceWith(n),n.focus(),n.select()}},"sub");R("p","Tes essais restent sur ton ordinateur. Si tu es collaborateur, un envoi sur la branche atelier publie tes changements ici après les tests. Voir ATELIER.md.").className="hint"};N("music").onclick=Ms;N("resumeGame").onclick=yc;N("prefs").onclick=()=>{fe("settings","Réglages"),er(),j("Revoir la cinématique",()=>{me(),ro(null,!0)},"sub"),j("Terminé",()=>me())};window.addEventListener("resize",ms);ms();St(!1);Hn();tt.init();function ir(){const e=Yn(location.hash);ve&&(location.hash==="#monde"||e>=0)&&!document.querySelector("#tour,#club[open],#toss[open],#modal[data-view=gift][open]")&&Ts(e)}ir();window.addEventListener("hashchange",ir);document.body.classList.toggle("still",Z);function Xo(){Z||tn.classList.add("welcome")}function ro(e,t=!1){tn.classList.remove("welcome"),nn(),Ii(0),$a({gift:e,audible:pe&&$t,manual:t,onGesture:pe?ho:null,onPlaying:pe&&$t?Oi:null,finish(){Hn(),Xo()}})}function Mc(){if(!ve||document.querySelector("dialog[open]"))return;const e=N("keepsake");if(e){let o=function(s){if(t.movie&&(!Z||s))return ro(t,s);fe("gift",t.title),R("p",[t.message,t.signoff].filter(Boolean).join(`

`)),j("Découvrir le jeu",()=>{me(),Xo();try{sessionStorage.setItem("bc-unwrapped","1")}catch{}}).focus({preventScroll:!0})};const t=JSON.parse(e.textContent),n=N("letter");if(n.hidden=!1,n.querySelector("span").textContent=t.title,n.onclick=()=>o(!!t.movie&&!Z),!js(!0)&&!location.hash)return o(!1)}if(location.hash==="#intro"||!e&&!de&&!location.hash&&!Z&&!js(!1))return ro(null);Xo()}Mc();window.addEventListener("hashchange",()=>{location.hash==="#intro"&&ve&&!document.querySelector("dialog[open]")&&ro(null)});export{Ac as c,Lc as d,jn as r,Rt as s};
