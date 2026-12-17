import{B as e,Ki as t,Ol as n,So as r,To as i,_o as a,bo as o,ds as s,fa as c,ho as l,na as u,pa as d,vo as f,wo as p,yo as m,z as ee}from"./index-B8Thjv12.js";import"./CapIcon-CDP9Du-J.js";import"./PlutoniumIcon-CBsNxUF4.js";function h(e){let n=e.cosmetic;return n===null?e.type===`crown`||e.type===`flag`?s(`common.none`):s(`territory_patterns.pattern.default`):e.type===`flag`&&e.key===`country:xx`?s(`common.none`):e.type===`pattern`||e.type===`skin`?t(`territory_patterns.pattern`,n.name):e.type===`pack`||e.type===`cosmeticPack`?(n.displayName??``).replace(/(^|[\s-])\p{L}/gu,e=>e.toLocaleUpperCase()):e.type===`subscription`?t(`subscriptions`,n.name):e.type===`effect`?t(`effects`,n.name):e.type===`crown`?t(`crowns`,n.name):d(e.type)?c(e.type,n):t(`flags`,n.name)}function te(e){let n=h(e),r=e.colorPalette;return r===null||e.cosmetic===null?n:s(`inventory.selected_cosmetic_variant`,{name:n,variant:t(`territory_patterns.color_palette`,r.name)})}function ne(e){switch(e.type){case`pattern`:case`skin`:return s(`cosmetics.type_skin`);case`flag`:return s(`cosmetics.type_flag`);case`crown`:return s(`cosmetics.type_crown`);case`effect`:return s(`cosmetics.type_effect`,{type:s(`effects.type.${e.effectType}`)});default:return``}}function g(e){return e.cosmetic?.rarity??`common`}function re(e){switch(g(e)){case`uncommon`:return s(`cosmetics.uncommon`);case`rare`:return s(`cosmetics.rare`);case`epic`:return s(`cosmetics.epic`);case`legendary`:return s(`cosmetics.legendary`);case`oneofone`:return s(`cosmetics.oneofone`);default:return s(`cosmetics.common`)}}var _={common:`bg-white/10 text-white/80 border-white/20`,uncommon:`bg-green-500/15 text-green-300 border-green-400/40`,rare:`bg-blue-500/15 text-blue-300 border-blue-400/40`,epic:`bg-purple-500/15 text-purple-300 border-purple-400/40`,legendary:`bg-orange-500/15 text-orange-300 border-orange-400/40`,oneofone:`bg-yellow-400/15 text-yellow-200 border-yellow-300/60`};function v(e){return _[g(e)]??_.common}function y(e,t){return e===!0?`cosmetics.ai_label`:e===!1?`cosmetics.ai_none_label`:t?`cosmetics.ai_unknown_label`:void 0}var b=e(`#4ade80`),x=b.toHex(),S=b.darken(.125).toHex(),ie=`#4785b5`,ae=`#bedc8a`,C=.588,w=.588,T=`#ffffff`,oe=j(x,.65),se=j(x,.1),E=[`#ff0000`,`#ff8000`,`#ffff00`,`#ffffff`],ce=E.map((e,t)=>M(e,E[(t+2)%4])),le=1.2,ue=.8,de=6,fe=`M13 9a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v13h11zM6 20H4v-2h2zm0-4H4v-2h2zm0-4H4v-2h2zm5 8H8v-2h3zm0-4H8v-2h3zm0-4H8v-2h3zm3.5-6H6V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v7h-3V6.5a.5.5 0 0 0-.5-.5zm7.5 7v9h-2.5v-4h-2v4H15v-9a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1z`,pe=[`..D..`,`.DLD.`,`DLLLD`,`.DLD.`,`..D..`],D=[`.....L.....`,`..LLLDLLL..`,`.LLLDDDLLL.`,`.LLDDDDDLL.`,`.LDDDLDDDL.`,`LDDDLLLDDDL`,`.LDDDLDDDL.`,`.LLDDDDDLL.`,`.LLLDDDLLL.`,`..LLLDLLL..`,`.....L.....`],me=[`.....`,`..D..`,`.DDD.`,`..D..`,`.....`],he=[`.....`,`.LLL.`,`.LDL.`,`.LLL.`,`.....`],ge=[`....M....`,`..MMMMM..`,`.MMMLMMM.`,`.MMLLLMM.`,`MMLLLLLMM`,`.MMLLLMM.`,`.MMMLMMM.`,`..MMMMM..`,`....M....`],O=1,k=2,A=5;function j(t,n){let r=e(t).toHsv();return e({h:r.h,s:r.s,v:r.v*n}).toHex()}function M(t,n,r=.5){let i=e(t).toRgb(),a=e(n).toRgb();return e({r:i.r+(a.r-i.r)*r,g:i.g+(a.g-i.g)*r,b:i.b+(a.b-i.b)*r}).toHex()}function N(t){return t.filter(t=>e(t).isValid()).map(t=>e(t).toHex())}var P=e=>({fill:e,anim:r});function F(e,t,n,i){let a=n.length;if(a===1||t.type===`spiral`)return{paint:P(n[0]),defs:r};if(t.type===`transition`){let e=t.frequency>0?p`<animate
            attributeName="fill"
            values=${[...n,n[0]].join(`;`)}
            dur="${a/t.frequency}s"
            repeatCount="indefinite"
          ></animate>`:r;return{paint:{fill:n[0],anim:e},defs:r}}let o=Math.max(t.colorSize,.001)*a,[s,c,l,u]=i.space===`world`?[0,0,o/2,o/2]:[i.x,i.y,i.size,i.size],d=t.movementSpeed,f=d===0?r:p`<animateTransform
          attributeName="gradientTransform"
          type="translate"
          from="0 0"
          to="${Math.sign(d)*l} ${Math.sign(d)*u}"
          dur="${Math.min(Math.max(o/Math.abs(d),ue),de)}s"
          repeatCount="indefinite"
        ></animateTransform>`,m=p`<linearGradient
    id=${e}
    gradientUnits="userSpaceOnUse"
    spreadMethod="repeat"
    x1=${s}
    y1=${c}
    x2=${s+l}
    y2=${c+u}
  >
    ${n.map((e,t)=>p`<stop offset=${t/a} stop-color=${e}></stop>`)}
    <stop offset="1" stop-color=${n[0]}></stop>
    ${f}
  </linearGradient>`;return{paint:P(`url(#${e})`),defs:m}}function I(e,t,n,r){let i=``;return e.forEach((e,a)=>{for(let o=0;o<e.length;o++)e[o]===t&&(i+=`M${n+o} ${r+a}h1v1h-1z`)}),i}function L(e,t,n,r){let i=t-Math.floor(e[0].length/2),a=n-Math.floor(e.length/2);return p`<g shape-rendering="crispEdges">
    ${Object.keys(r).map(t=>{let n=r[t];return p`<path d=${I(e,t,i,a)} fill=${n.fill}>
        ${n.anim}
      </path>`})}
  </g>`}function R(e){let t=``;for(let n=1;n<e.length;n++){let[r,i]=e[n-1],[a,o]=e[n],s=Math.abs(a-r),c=-Math.abs(o-i),l=r<a?1:-1,u=i<o?1:-1,d=s+c;for(;t+=`M${r} ${i}h1v1h-1z`,r!==a||i!==o;){let e=2*d;e>=c&&(d+=c,r+=l),e<=s&&(d+=s,i+=u)}}return t}function z(e,t,n){let r=1/3,i=``;for(let a=0;a<3;a++)for(let o=0;o<3;o++){let s=o===1&&a===1;e===O?s||=o===0||o===2:e===k?s||=a===0||a===2:e===A&&(s||=a===2||o===0),s&&(i+=`M${(t+o*r).toFixed(4)} ${(n+a*r).toFixed(4)}h${r.toFixed(4)}v${r.toFixed(4)}h-${r.toFixed(4)}z`)}return i}function _e(e,t,n,r,i,a,o){let s=[];for(let c=e;c<=t;c+=.5){let e=Math.min((t-c)/a,1),l=n+r*Math.sin(Math.PI/2*e)*Math.sin(c/i*2*Math.PI+o);s.push(`${c} ${l.toFixed(2)}`)}return`M ${s.join(` L `)}`}function B(e,t,n){return i`<svg
    class="block w-full h-full"
    viewBox="0 0 ${e} ${e}"
    preserveAspectRatio="xMidYMid slice"
  >
    <defs>${t}</defs>
    ${n}
  </svg>`}var V=e=>p`<rect width=${e} height=${e} fill=${ie}></rect>`,H=e=>p`<rect width=${e} height=${e} fill=${ae}></rect>
    <rect width=${e} height=${e} fill=${x} fill-opacity=${C}></rect>`;function ve(e,t,n){let i=[[1,21],[7,16],[12,13],[18,8]],{paint:a,defs:o}=n.length>0?F(e,t,n,{space:`world`}):{paint:P(x),defs:r};return B(24,o,p`${V(24)}
      <path data-trail d=${R(i)} fill=${a.fill} opacity=${w} shape-rendering="crispEdges">
        ${a.anim}
      </path>
      ${L(pe,18,8,{L:P(x),D:P(S)})}`)}function ye(e,t,n){let{paint:i,defs:a}=n.length>0?F(e,t,n,{space:`world`}):{paint:P(x),defs:r},o=r;if(t.type===`spiral`&&n.length>0){let e=Math.min(Math.max(Math.round(t.strands),1),8),i=Math.min(Math.max(t.radius,1),8),a=t.rotationSpeed>0?2*Math.PI/t.rotationSpeed:0;o=p`<g data-spiral fill="none" stroke-linecap="round">
      ${Array.from({length:e},(t,o)=>{let s=_e(0,17,12.5,i,10,8,o*2*Math.PI/e),c=n[o%n.length],l=-o*a/e,u=e=>a>0?p`<animate attributeName="opacity" values=${e} dur="${a}s" begin="${l}s" repeatCount="indefinite"></animate>`:r;return p`<g data-strand>
          ${u(`1;0.35;1`)}
          <path d=${s} stroke=${c} stroke-width="2.4" opacity="0.55" style="filter:blur(0.6px);mix-blend-mode:screen"></path>
          <path d=${s} stroke=${c} stroke-width="0.9"></path>
          <path d=${s} stroke="#fff" stroke-width="0.35" opacity="0.9">
            ${u(`0.9;0;0.9`)}
          </path>
        </g>`})}
    </g>`}let s=e=>({fill:e[0],anim:p`<animate attributeName="fill" values=${e.join(`;`)} dur="${le}s" calcMode="discrete" repeatCount="indefinite"></animate>`});return B(24,a,p`${V(24)}
      <path data-trail d=${R([[0,12],[17,12]])} fill=${i.fill} opacity=${w} shape-rendering="crispEdges">
        ${i.anim}
      </path>
      ${o}
      ${L(ge,17,12,{L:s(E),M:s(ce)})}`)}function be(e,t,n){let{paint:i,defs:a}=n.length>0?F(e,t,n,{space:`icon`,x:-.5,y:-.5,size:1}):{paint:P(oe),defs:r};return B(1,p`${a}
      <clipPath id="${e}-fill"><circle cx="0.5" cy="0.5" r="0.39"></circle></clipPath>`,p`${H(1)}
      <circle cx="0.5" cy="0.5" r="0.45" fill=${se}></circle>
      <circle data-fill cx="0.5" cy="0.5" r="0.39" fill=${i.fill}>${i.anim}</circle>
      <g clip-path="url(#${e}-fill)">
        <g
          transform="translate(${.20500000000000002} ${.20500000000000002}) scale(${.59/24})"
        >
          <path data-glyph d=${fe} fill="#fff"></path>
        </g>
      </g>`)}function xe(e,t,n){let{paint:i,defs:a}=n.length>0?F(e,t,n,{space:`icon`,x:2,y:2,size:11}):{paint:P(x),defs:r};return B(15,a,p`${V(15)}
      ${L(D,7,7,{L:i,D:P(S)})}`)}function Se(e,t,n){let i=n.length>0?F(e,t,n,{space:`world`}):{paint:P(x),defs:r},a=n.length>0?F(`${e}-dark`,t,n.map(e=>Ce(e,.6)),{space:`world`}):{paint:P(S),defs:r},o=``;for(let e=0;e<24;e++)o+=z(k,e,11);return B(24,p`${i.defs}${a.defs}`,p`${H(24)}
      <path data-rails d=${o} fill=${T}></path>
      ${[13,15,17].map(e=>L(he,e,11,{L:i.paint,D:a.paint}))}
      ${L(me,19,11,{D:a.paint})}`)}function Ce(t,n){let r=e(t).toRgb();return e({r:r.r*n,g:r.g*n,b:r.b*n}).toHex()}function we(e,t,n){let{paint:i,defs:a}=n.length>0?F(e,t,n,{space:`world`}):{paint:P(T),defs:r},o=``;for(let e=0;e<15;e++)o+=z(k,e,8);o+=z(A,15,8);for(let e=9;e<24;e++)o+=z(O,15,e);return B(24,a,p`${H(24)}
      <path data-rails d=${o} fill=${i.fill}>${i.anim}</path>`)}var Te=0,U=class extends o{constructor(...e){super(...e),this.effect=null,this.uid=`effect-scene-${++Te}`}createRenderRoot(){return this}render(){let e=this.effect;if(e===null)return i``;let t=N(e.attributes.colors),n;switch(e.effectType){case`transportShipTrail`:n=ve(this.uid,e.attributes,t);break;case`nukeTrail`:n=ye(this.uid,e.attributes,t);break;case`structures`:n=be(this.uid,e.attributes,t);break;case`warship`:n=xe(this.uid,e.attributes,t);break;case`train`:n=Se(this.uid,e.attributes,t);break;case`railroad`:n=we(this.uid,e.attributes,t)}return i`<div
      data-effect-scene=${e.effectType}
      class="w-full h-full rounded-md overflow-hidden"
    >
      ${n}
    </div>`}};l([f({attribute:!1})],U.prototype,`effect`,void 0),U=l([m(`effect-scene`)],U);var W=`#9919ff`,G=class extends o{constructor(...e){super(...e),this.explosion=null,this.animations=[]}createRenderRoot(){return this}render(){return i`<div
      class="w-full h-full flex items-center justify-center overflow-hidden"
    >
      <div data-ring class="rounded-full" style="width:85%;height:85%;"></div>
    </div>`}updated(e){if(!e.has(`explosion`))return;for(let e of this.animations)e.cancel();this.animations=[];let t=this.explosion,n=this.querySelector(`[data-ring]`);if(!t||!n)return;let r=t.colors.length>0?t.colors:[W],i=n.clientWidth||100,a=t.size>0?t.thickness/t.size:.1,o=Math.min(Math.max(a*i,2),i/2);n.style.borderStyle=`solid`,n.style.borderWidth=`${o}px`,n.style.borderColor=r[0];let s=Math.min(Math.max(t.size/Math.max(t.speed,.001),.6),3);if(this.animations.push(n.animate([{transform:`scale(0.1)`,opacity:1},{transform:`scale(1)`,opacity:0}],{duration:s*1e3,iterations:1/0,easing:`linear`})),r.length>=2&&t.transitionSpeed!==0){let e=t.transitionSpeed>0?r:[...r].reverse();this.animations.push(n.animate([...e,e[0]].map(e=>({borderColor:e})),{duration:r.length/Math.abs(t.transitionSpeed)*1e3,iterations:1/0,easing:`linear`}))}}disconnectedCallback(){super.disconnectedCallback();for(let e of this.animations)e.cancel();this.animations=[]}};l([f({attribute:!1})],G.prototype,`explosion`,void 0),G=l([m(`shockwave-swatch`)],G);function K(e){let t=Math.sin(e*12.9898+78.233)*43758.5453;return t-Math.floor(t)}var q=class extends o{constructor(...e){super(...e),this.explosion=null,this.animations=[]}createRenderRoot(){return this}dotCount(){let e=this.explosion,t=e?.type===`sparkles`?e.density:10;return Math.round(Math.min(Math.max(t,4),40))}render(){return i`<div data-box class="relative w-full h-full overflow-hidden">
      ${Array.from({length:this.dotCount()},(e,t)=>{let n=K(t)*2*Math.PI,r=Math.sqrt(K(t+101))*42,a=50+Math.cos(n)*r,o=50+Math.sin(n)*r;return i`<div
          data-dot
          class="absolute rounded-full"
          style="left:${a}%;top:${o}%;transform:translate(-50%,-50%);opacity:0;"
        ></div>`})}
    </div>`}updated(e){if(!e.has(`explosion`))return;for(let e of this.animations)e.cancel();this.animations=[];let t=this.explosion,n=this.querySelector(`[data-box]`);if(!t||!n)return;let r=this.querySelectorAll(`[data-dot]`);if(r.length===0)return;let i=t.colors.length>0?t.colors:[W],a=n.clientWidth||100,o=t.size>0?t.thickness/t.size:.05,s=Math.min(Math.max(o*a,3),a/4),c=Math.min(Math.max(t.size/Math.max(t.speed,.001),.6),3);this.animations.push(n.animate([{transform:`scale(0.05)`,opacity:1,offset:0},{transform:`scale(1)`,opacity:1,offset:.75},{transform:`scale(1)`,opacity:0,offset:1}],{duration:c*1e3,iterations:1/0,easing:`linear`})),r.forEach((e,n)=>{let r=s*(.5+K(n+307));if(e.style.width=`${r}px`,e.style.height=`${r}px`,e.style.backgroundColor=i[n%i.length],this.animations.push(e.animate([{opacity:1},{opacity:.65},{opacity:1}],{duration:(.5+K(n+211)*.6)*1e3,iterations:1/0,easing:`ease-in-out`})),i.length>=2&&t.transitionSpeed!==0){let r=t.transitionSpeed>0?i:[...i].reverse(),a=n%r.length,o=[...r.slice(a),...r.slice(0,a)];this.animations.push(e.animate([...o,o[0]].map(e=>({backgroundColor:e})),{duration:i.length/Math.abs(t.transitionSpeed)*1e3,iterations:1/0,easing:`linear`}))}})}disconnectedCallback(){super.disconnectedCallback();for(let e of this.animations)e.cancel();this.animations=[]}};l([f({attribute:!1})],q.prototype,`explosion`,void 0),q=l([m(`sparkles-swatch`)],q);var J=`400px`,Y=new Map,X;function Z(){return X===void 0?typeof IntersectionObserver>`u`?(X=null,X):(X=new IntersectionObserver(e=>{for(let t of e)Y.get(t.target)?.(t.isIntersecting)},{rootMargin:J,scrollMargin:J}),X):X}function Ee(){return Z()!==null}function Q(e,t){let n=Z();return n===null?(t(!0),()=>{}):(Y.set(e,t),n.observe(e),()=>{Y.get(e)===t&&(Y.delete(e),n.unobserve(e))})}var $=class extends o{constructor(...e){super(...e),this.size=`card`,this.near=!1,this.stopObserving=null}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.classList.add(`block`,`h-full`,`w-full`),this.stopObserving=Q(this,e=>{this.near=e})}disconnectedCallback(){super.disconnectedCallback(),this.stopObserving?.(),this.stopObserving=null,this.near=!1}render(){return i`<div
      data-cosmetic-preview=${this.resolved.cosmetic===null?`default`:this.resolved.type}
      class=${this.size===`detail`?`h-full w-full`:this.resolved.type===`subscription`?`w-full`:`aspect-square w-full`}
    >
      ${this.near||!this.deferrable()?this.renderResolvedPreview():r}
    </div>`}deferrable(){if(this.size!==`card`)return!1;let e=this.resolved.type;return e===`pattern`||e===`effect`||e===`flag`||e===`crown`||e===`skin`}renderResolvedPreview(){if(d(this.resolved.type))return this.renderCardItemPreview(this.resolved.type,this.resolved.cosmetic);if(this.resolved.type===`pattern`){let e=this.resolved.cosmetic,t=e===null?null:{name:e.name,patternData:e.pattern,colorPalette:this.resolved.colorPalette??void 0};return ee(t,150,150)}if(this.resolved.type===`skin`){let e=this.resolved.cosmetic;return e===null?this.renderDefaultPreview():i`<img
        src=${e.url}
        alt=${h(this.resolved)}
        class="w-full h-full object-contain pointer-events-none"
        draggable="false"
        loading="lazy"
      />`}if(this.resolved.type===`effect`){let e=this.resolved.cosmetic;return e===null?this.renderDefaultPreview():n(e)?e.attributes.type===`sparkles`?i`<sparkles-swatch
            class="block w-full h-full"
            .explosion=${e.attributes}
          ></sparkles-swatch>`:i`<shockwave-swatch
          class="block w-full h-full"
          .explosion=${e.attributes}
        ></shockwave-swatch>`:i`<effect-scene
        class="block w-full h-full"
        .effect=${e}
      ></effect-scene>`}if(this.resolved.type===`crown`){let e=this.resolved.cosmetic;return e===null?this.renderDefaultPreview():i`<img
        src=${e.url}
        alt=${h(this.resolved)}
        class="w-full h-full object-contain pointer-events-none"
        draggable="false"
        loading="lazy"
      />`}if(this.resolved.type===`pack`){let e=this.resolved.cosmetic,t=e.currency===`hard`,n=t?i`<plutonium-icon
            class="block shrink-0"
            .size=${80}
          ></plutonium-icon>`:i`<cap-icon class="block shrink-0" .size=${80}></cap-icon>`,a=t?`text-green-400`:`text-amber-700`,o=t?`cosmetics.hard`:`cosmetics.soft`;return i`<div
        class="relative flex h-full w-full flex-col items-center justify-center gap-0.5 overflow-visible text-center"
      >
        ${n}
        <span class="text-lg font-black leading-none ${a}"
          >${e.amount.toLocaleString()}</span
        >
        <span class="text-[10px] font-bold leading-none text-white/50 uppercase"
          >${s(o)}</span
        >
        ${e.product?.price&&!u()?i`<span
                data-pack-price
                class="pt-0.5 text-sm font-bold leading-none text-blue-300"
                >${e.product.price}</span
              >`:r}
        ${e.bonusAmount>0?i`<div
                class="absolute top-8 -right-10 w-40 bg-green-500 text-white text-[10px] font-black py-0.5 rotate-45 shadow-md uppercase tracking-wide pointer-events-none"
              >
                ${s(`cosmetics.free`,{numFree:e.bonusAmount.toLocaleString()})}
              </div>`:r}
      </div>`}if(this.resolved.type===`cosmeticPack`)return this.renderPackPreview(this.resolved.packItems??[]);if(this.resolved.type===`subscription`){let e=this.resolved.cosmetic,t=this.size===`detail`,n=t?36:24,a=t?`text-2xl font-bold text-green-400`:`text-sm font-bold text-green-400`,o=t?`text-xs text-white/50 uppercase`:`text-[10px] text-white/50 uppercase`,c=`self-start text-left ${t?`text-xs`:`text-[10px]`} font-bold text-purple-300 uppercase tracking-wide`,l=!e.requiresSteamLicence;return i`<div
        class="flex flex-col items-center justify-center h-full w-full text-center gap-2 p-1"
      >
        <div
          class="flex flex-col items-center ${t?`gap-2`:`gap-1`} w-full"
        >
          <div class="self-start flex items-center gap-1.5">
            <plutonium-icon .size=${n}></plutonium-icon>
            <span class=${a}
              >${e.hardCurrencySignupBonus.toLocaleString()}</span
            >
            <span class=${o}
              >${s(`cosmetics.per_month`)}</span
            >
          </div>
          <div class="self-start flex items-center gap-1.5">
            <plutonium-icon .size=${n}></plutonium-icon>
            <span class=${a}
              >${e.dailyHardCurrency.toLocaleString()}</span
            >
            <span class=${o}
              >${s(`cosmetics.per_day`)}</span
            >
          </div>
          ${l?i`<span
                  data-subscription-perk="verified_name"
                  class=${c}
                  ><span class="text-green-400">✓</span> ${s(`cosmetics.verified_name`)}</span
                >`:r}
          ${l&&e.canCreatePublicLobbies?i`<span
                  data-subscription-perk="public_lobbies"
                  class=${c}
                  ><span class="text-green-400">✓</span> ${s(`cosmetics.public_lobbies`)}</span
                >`:r}
        </div>
      </div>`}let e=this.resolved.cosmetic;return i`<img
      src=${e.url}
      alt=${h(this.resolved)}
      class="w-full h-full object-contain pointer-events-none"
      draggable="false"
      loading="lazy"
      @error=${e=>{let t=e.currentTarget,n=`/flags/xx.svg`;t.src&&!t.src.endsWith(n)&&(t.src=n)}}
    />`}renderCardItemPreview(e,t){if(e===`cardBackground`)return i`<div
        data-card-item-preview=${e}
        class="h-full w-full rounded bg-cover bg-center"
        style=${`background-image:url("${t.url}")`}
      ></div>`;let n=e===`cardTitle`?t.accent??`#fbbf24`:`rgba(255,255,255,0.9)`;return i`<div
      data-card-item-preview=${e}
      class="flex h-full w-full items-center justify-center px-1 text-center text-xs font-black uppercase tracking-wider"
      style=${`color:${n}`}
    >
      ${c(e,t)}
    </div>`}renderPackPreview(e){let t=e.slice(0,4),n=e.length-t.length;return i`<div
      class="relative grid h-full w-full grid-cols-2 grid-rows-2 gap-1 overflow-hidden"
    >
      ${t.map(e=>i`<div
            data-cosmetic-pack-item=${e.key}
            class="flex min-h-0 min-w-0 items-center justify-center overflow-hidden rounded bg-black/30 p-1"
          >
            <cosmetic-preview .resolved=${e} size="card"></cosmetic-preview>
          </div>`)}
      ${n>0?i`<span
              class="absolute bottom-1 right-1 rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-black uppercase tracking-wide text-white"
              >${s(`cosmetics.pack_more_items`,{count:n})}</span
            >`:r}
    </div>`}renderDefaultPreview(){return i`<div
      class="w-full h-full flex items-center justify-center text-white/40 text-xs uppercase"
    >
      ${s(`territory_patterns.pattern.default`)}
    </div>`}};l([f({attribute:!1})],$.prototype,`resolved`,void 0),l([f({type:String})],$.prototype,`size`,void 0),l([a()],$.prototype,`near`,void 0),$=l([m(`cosmetic-preview`)],$);export{g as a,te as c,h as i,ne as l,Q as n,v as o,y as r,re as s,Ee as t};