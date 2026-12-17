import{Er as e,Io as t,Jl as n,Mo as r,No as i,Po as a,Tr as o,Ts as s,Yl as c,_t as l,jo as u,ko as d,qa as f,zo as p}from"./index-DMCBZdJD.js";import{n as m,r as h,t as g}from"./ProfileIdentity-kprfOvU1.js";var _=2*Math.PI;function v(e){return e-Math.floor(e)}function y(e,t){let r=t.period??n.period,i=t.min??n.min,a=t.max??n.max,o=t.strength??n.strength;return(i+(a-i)*(.5-.5*Math.cos(_*e/r)))*o}var b=.18;function x(e,t){let r=Math.max(-80,Math.min(80,t.angle??n.angle)),i=Math.abs(r)*Math.PI/180,a=b/2*(1/Math.cos(i)-1),o=.5*Math.tan(i),s=v(e/(t.period??n.period)),c=-.21-a;return{centreW:c+s*(1.3900000000000001+a-c),centreH:-o+s*2*o,lengthW:1+b*Math.tan(i),lengthH:1/Math.cos(i),angle:r}}function ee(e,t){return v(e/(t.period??n.driftPeriod))}var S={low:[4,8],medium:[2,4],high:[1,2]},te=.06,C=.12,w=.08,T=.2,E=3;function D(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);let n=t>>>0;return()=>{n=n+0x6d2b79f5>>>0;let e=n;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function O(e,t,n){let r=D(e),i=(e,t)=>e+(t-e)*r(),[a,o]=S[t],s=[],c=0;for(;;){c+=i(a,o);let e=1+Math.floor(r()*3),t=c;for(let r=0;r<e;r++){r>0&&(c+=i(w,T));let e=i(te,C);if(c+e>n)return s;let a=s[s.length-E];a!==void 0&&c-(a.start+a.duration)<1||s.push({start:c,duration:e}),c+=e,t=c}c=t}}function ne(e,t,n){let r=e-Math.floor(e/n)*n;for(let e of t){if(r<e.start)return!1;if(r<e.start+e.duration)return!0}return!1}var re=20,k=50,ie=2,A=125,j=4,M=2,N=2e3,P=100,F=600,I=`card`,L=new Set,R=new Set,z=new Set;function B(e){L.add(e);for(let t of[...R])t.surface===e&&t.destroy();for(let t of[...z])t(e)}function V(e){return e.closest(`[data-player-card]`)?.getAttribute(`data-player-card`)??I}function H(){return document.body.classList.contains(`in-game`)}function U(e){let t=[...e].sort((e,t)=>e-t),n=t.length>>1;return t.length%2==1?t[n]:(t[n-1]+t[n])/2}function W(t,n,r=I){if(!t||n==null||L.has(r)||e())return null;let i=c.safeParse(n);return i.success?i.data:null}var G=`position:absolute;inset:0;width:100%;height:100%;pointer-events:none;`,K=`object-fit:cover;object-position:center;`,q=7,J=`linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,0.85),rgba(255,255,255,0))`,ae=class{constructor(e,t,n,r,i=I){this.host=e,this.container=t,this.animation=n,this.seed=r,this.surface=i,this.mounted=[],this.pending=0,this.ready=!1,this.destroyed=!1,this.onScreen=!0,this.observer=null,this.raf=null,this.last=null,this.t=0,this.windowMs=0,this.windowFrames=0,this.windowStutters=0,this.cadence=null,this.cadenceInGame=!1,this.intervals=[],this.flashes=null,this.onLayerLoad=()=>{this.destroyed||(this.pending--,this.pending>0||(this.ready=!0,this.apply(),this.container.style.visibility=``,this.update()))},this.onLayerError=()=>{this.destroy()},this.update=()=>{let e=this.ready&&!this.destroyed&&!L.has(this.surface)&&this.onScreen&&!document.hidden;e&&this.raf===null?this.raf=requestAnimationFrame(this.tick):!e&&this.raf!==null&&(cancelAnimationFrame(this.raf),this.raf=null,this.last=null,this.remeasure())},this.tick=e=>{if(this.raf=null,this.last!==null){let t=e-this.last;if(this.t+=t/1e3,this.tooSlow(t)){B(this.surface);return}}this.last=e,this.apply(),this.update()}}start(){if(!(this.destroyed||L.has(this.surface)||this.mounted.length>0)){R.add(this),this.container.style.visibility=`hidden`;for(let e of this.animation.layers)this.container.appendChild(this.mountLayer(e));typeof IntersectionObserver==`function`&&(this.onScreen=!1,this.observer=new IntersectionObserver(e=>{let t=e[e.length-1];t!==void 0&&(this.onScreen=t.isIntersecting),this.update()}),this.observer.observe(this.container)),document.addEventListener(`visibilitychange`,this.update)}}destroy(){this.destroyed||(this.destroyed=!0,R.delete(this),this.update(),this.observer?.disconnect(),this.observer=null,document.removeEventListener(`visibilitychange`,this.update),this.container.replaceChildren(),this.container.style.visibility=``,this.mounted=[])}image(e,t,n){let r=document.createElement(`img`);return n!==void 0&&(r.crossOrigin=n),r.dataset.cardFxImg=``,r.alt=``,r.decoding=`async`,r.setAttribute(`style`,t),this.pending++,r.addEventListener(`load`,this.onLayerLoad,{once:!0}),r.addEventListener(`error`,this.onLayerError,{once:!0}),r.src=f(e),r}mountLayer(e){let t=e.strength??n.strength,r=document.createElement(`div`);r.dataset.cardFxLayer=e.effect,r.setAttribute(`style`,`${G}overflow:hidden;`);let i=r;switch(e.effect){case`pulse`:case`flicker`:r.appendChild(this.image(e.src,G+K)),r.style.opacity=`0`;break;case`drift`:{r.style.opacity=String(t),r.style.setProperty(`container-type`,`size`);let n=document.createElement(`div`);n.dataset.cardFxArt=``;let a=`max(100cqw, 700cqh)`,o=`max(100cqh, ${100/q}cqw)`;n.setAttribute(`style`,`position:absolute;width:${a};height:${o};left:calc((100cqw - ${a}) / 2);top:calc((100cqh - ${o}) / 2);`),i=document.createElement(`div`),i.setAttribute(`style`,`position:absolute;top:0;left:0;height:100%;width:200%;display:flex;will-change:transform;`);let s=`height:100%;width:50%;flex:none;`;i.append(this.image(e.src,s),this.image(e.src,s)),n.appendChild(i),r.appendChild(n);break}case`shimmer`:{let n=`url("${f(e.src)}")`;for(let e of[``,`-webkit-`])r.style.setProperty(`${e}mask-image`,n),r.style.setProperty(`${e}mask-size`,`cover`),r.style.setProperty(`${e}mask-position`,`center`),r.style.setProperty(`${e}mask-repeat`,`no-repeat`);let a=this.image(e.src,`display:none;`,`anonymous`);r.appendChild(a),r.style.setProperty(`container-type`,`size`);let{lengthW:o,lengthH:s}=x(0,e),c=`${(o*100).toFixed(2)}cqw + ${(s*100).toFixed(2)}cqh`;i=document.createElement(`div`),i.setAttribute(`style`,`position:absolute;left:0;top:calc(50cqh - (${c}) / 2);height:calc(${c});width:${b*100}cqw;opacity:${t};will-change:transform;background:${J};`),r.appendChild(i);break}}return i.dataset.cardFxMove=``,this.mounted.push({layer:e,move:i,flashes:e.effect===`flicker`?this.cardFlashes():[]}),r}cardFlashes(){if(this.flashes===null){let e=this.animation.layers.filter(e=>e.effect===`flicker`).map(e=>e.rate??n.rate),t=[`high`,`medium`,`low`].find(t=>e.includes(t));this.flashes=O(this.seed,t,F)}return this.flashes}remeasure(){this.cadence=null,this.intervals=[],this.resetWindow()}resetWindow(){this.windowMs=0,this.windowFrames=0,this.windowStutters=0}tooSlow(e){let t=H();if(this.cadence!==null&&t!==this.cadenceInGame&&this.remeasure(),this.cadence===null)return this.intervals.push(Math.min(e,P)),this.intervals.length>=re&&(this.cadence=U(this.intervals),this.cadenceInGame=t,this.intervals=[]),!1;let n=t?Math.max(P,j*this.cadence):P;if(this.windowMs+=Math.min(e,n),this.windowFrames++,!t&&e>Math.max(j*this.cadence,P)&&this.windowStutters++,this.windowMs<N)return!1;let r=this.windowMs/this.windowFrames>(t?Math.min(Math.max(k,ie*this.cadence),A):k)||this.windowStutters>=M;return this.resetWindow(),r}apply(){let e=this.t;for(let{layer:t,move:r,flashes:i}of this.mounted){let a=t.strength??n.strength;switch(t.effect){case`pulse`:r.style.opacity=y(e,t).toFixed(3);break;case`flicker`:r.style.opacity=ne(e,i,F)?String(a):`0`;break;case`drift`:{let n=-ee(e,t)*50;r.style.transform=`translateX(${n.toFixed(3)}%)`;break}case`shimmer`:{let n=x(e,t),i=((n.centreW-b/2)*100).toFixed(2),a=(n.centreH*100).toFixed(2);r.style.transform=`translateX(calc(${i}cqw + ${a}cqh)) rotate(${n.angle}deg)`;break}}}}},Y=class extends a{constructor(...e){super(...e),this.background=null,this.animated=!1,this.failedUrl=null,this.loadedUrl=null,this.fx=null,this.fxKey=null,this.unsubscribeMotion=null,this.onError=()=>{this.failedUrl=this.background?.url??null},this.onLoad=()=>{this.loadedUrl=this.background?.url??null}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.unsubscribeMotion??=o(()=>this.syncFx()),this.hasUpdated&&this.syncFx()}disconnectedCallback(){super.disconnectedCallback(),this.unsubscribeMotion?.(),this.unsubscribeMotion=null,this.stopFx()}updated(){this.syncFx()}stopFx(){this.fx?.destroy(),this.fx=null,this.fxKey=null}syncFx(){let e=this.background,t=e!==null&&this.isConnected?W(this.animated,e.animation,V(this)):null,n=e===null?null:`${e.name}\n${e.url}\n${JSON.stringify(e.animation)}`;if(t===null||e===null||e.url===this.failedUrl||e.url!==this.loadedUrl){this.stopFx();return}if(this.fx!==null&&this.fxKey===n)return;this.stopFx();let r=this.querySelector(`[data-card-fx]`);r!==null&&(this.fx=new ae(this,r,t,e.name,V(this)),this.fxKey=n,this.fx.start())}render(){let e=this.background,n=e!==null&&e.url!==this.failedUrl;return p`<div
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        data-card-bg-default
        class="absolute inset-0 bg-gradient-to-br from-[#0b1424] to-[#132644]"
      ></div>
      ${n?p`<img
              data-card-bg-base
              class="absolute inset-0 h-full w-full object-cover object-center"
              src=${f(e.url)}
              alt=""
              decoding="async"
              @load=${this.onLoad}
              @error=${this.onError}
            />`:t}
      <div data-card-fx class="absolute inset-0"></div>
      <div
        class="absolute inset-0"
        style="background: linear-gradient(90deg, rgba(8,15,30,0.92) 0%, rgba(8,15,30,0.7) 30%, rgba(8,15,30,0) 45%)"
      ></div>
    </div>`}};d([r({attribute:!1})],Y.prototype,`background`,void 0),d([r({type:Boolean})],Y.prototype,`animated`,void 0),d([u()],Y.prototype,`failedUrl`,void 0),d([u()],Y.prototype,`loadedUrl`,void 0),Y=d([i(`card-background`)],Y);function oe(e,t){let n=e.card??null,r=n?.background===void 0?void 0:t?.cardBackgrounds?.[n.background],i=n?.title===void 0?void 0:t?.cardTitles?.[n.title];return{username:e.username,clanTag:e.clanTag,badge:e.badge,background:r===void 0?null:{name:r.name,url:r.url,rarity:String(r.rarity),animation:r.animation},title:i===void 0?null:{name:i.name,text:i.text,accent:i.accent},trackers:(n?.trackers??[]).flatMap(e=>e.value===void 0?[]:[{stat:e.stat,value:e.value}])}}function X(e,t,n){return e===`win_rate`&&Number.isFinite(t)?`${Math.round(t)}%`:se(t,n)}function se(e,t){if(!Number.isFinite(e))return`—`;if(!t||Math.abs(e)<1e3)return e.toLocaleString();let[n,r]=Math.abs(e)>=1e6?[1e6,`M`]:[1e3,`k`],i=Math.floor(e/n*10)/10;return`${i%1==0?i.toFixed(0):i.toFixed(1)}${r}`}function Z(e,n){return e.title===null?t:p`<div
    data-card-title
    class="truncate font-bold leading-tight ${n}"
    style="color: ${e.title.accent??`#fbbf24`}"
  >
    ${e.title.text}
  </div>`}var ce=400,Q=class extends a{constructor(...e){super(...e),this.view=null,this.size=`end`,this.narrow=!1,this.animated=!1,this.resizeObserver=null}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),le(),typeof ResizeObserver<`u`&&(this.resizeObserver=new ResizeObserver(e=>{let t=e[0]?.contentRect.width??0;t>0&&(this.narrow=t<ce)}),this.resizeObserver.observe(this))}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver?.disconnect(),this.resizeObserver=null}renderBadge(e){let n=e.badge;if(n===null)return t;let r=this.size===`account`?96:64,i=l(n.prestige,n.legend);return p`<div class="relative grid shrink-0 place-items-center">
      <div
        aria-hidden="true"
        class="absolute -inset-3 rounded-full"
        style="background: radial-gradient(circle, ${i}55 0%, transparent 70%)"
      ></div>
      <level-badge
        class="relative"
        .level=${n.level}
        .prestige=${n.prestige}
        .legend=${n.legend}
        .size=${r}
      ></level-badge>
    </div>`}renderTrackers(e){return e.trackers.length===0?t:this.narrow?p`<div
        data-card-trackers-inline
        class="mt-0.5 flex flex-wrap gap-x-3 text-xs text-white/70"
      >
        ${e.trackers.map(e=>p`<span data-card-tracker=${e.stat}
              ><span class="font-black text-white tabular-nums"
                >${X(e.stat,e.value,!0)}</span
              >
              ${s(`player_card.tracker_${e.stat}`)}</span
            >`)}
      </div>`:p`<div data-card-trackers class="flex shrink-0 items-stretch">
      ${e.trackers.map((e,t)=>p`<div
            data-card-tracker=${e.stat}
            class="flex min-w-[4.5rem] flex-col items-center justify-center px-3 ${t>0?`border-l border-white/15`:``}"
          >
            <span
              class="font-black tabular-nums leading-none text-white ${this.size===`account`?`text-2xl`:`text-xl`}"
              >${X(e.stat,e.value,!1)}</span
            >
            <span
              class="mt-1 text-[10px] font-bold uppercase tracking-wider text-white/55"
              >${s(`player_card.tracker_${e.stat}`)}</span
            >
          </div>`)}
    </div>`}renderPanel(e,n){let r=e.badge;return p`<section
      data-player-card="panel"
      data-card-rarity=${n}
      class="player-card relative w-full overflow-hidden rounded-xl border-2 text-white"
    >
      <card-background
        .background=${e.background}
        .animated=${!1}
      ></card-background>
      <div
        data-card-row
        class="relative flex min-h-[52px] items-center gap-1.5 px-3 py-2"
      >
        ${r===null?t:p`<level-badge
                class="shrink-0"
                .level=${r.level}
                .prestige=${r.prestige}
                .legend=${r.legend}
                .size=${28}
              ></level-badge>`}
        <div class="min-w-fit flex-1">
          <div class="flex w-0 min-w-full items-center gap-1.5">
            ${g(e.clanTag,!0)}
            ${h(e.username,`min-w-0 text-base`)}
          </div>
          ${Z(e,`w-0 min-w-full text-xs`)}
          ${r===null?t:p`<div
                  class="whitespace-nowrap [&_[data-profile-level-line]]:text-[11px] [&_[data-profile-level-line]]:tracking-normal"
                >
                  ${m(r,!0)}
                </div>`}
        </div>
        ${e.trackers.length===0?t:p`<div
                data-card-trackers-inline
                class="flex min-w-0 items-stretch"
              >
                ${e.trackers.map((e,t)=>p`<div
                      data-card-tracker=${e.stat}
                      class="flex min-w-0 max-w-[4.5rem] flex-col items-center justify-center px-1 ${t>0?`border-l border-white/15`:``}"
                    >
                      <span
                        class="text-sm font-black leading-none text-white tabular-nums"
                        >${X(e.stat,e.value,!0)}</span
                      >
                      <span
                        class="mt-0.5 max-w-full truncate text-[11px] leading-tight text-white/60"
                        >${s(`player_card.tracker_${e.stat}`)}</span
                      >
                    </div>`)}
              </div>`}
      </div>
    </section>`}render(){let e=this.view;if(e===null)return t;let n=e.background?.rarity??`common`,r=this.size===`thumb`?`h-16 w-40`:this.size===`account`?`min-h-[140px] w-full`:`min-h-[92px] w-full`;return this.size===`panel`?this.renderPanel(e,n):this.size===`thumb`?p`<section
        data-player-card="thumb"
        data-card-rarity=${n}
        class="player-card relative overflow-hidden rounded-lg border-2 ${r}"
      >
        <card-background .background=${e.background}></card-background>
        ${e.title===null?t:p`<div
                class="absolute inset-x-0 bottom-0 bg-black/45 px-2 py-0.5 text-center"
              >
                ${Z(e,`text-xs`)}
              </div>`}
      </section>`:p`<section
      data-player-card=${this.size}
      data-card-rarity=${n}
      class="player-card relative overflow-hidden rounded-xl border-2 text-white ${r}"
    >
      <card-background
        .background=${e.background}
        .animated=${this.animated}
      ></card-background>
      <div
        class="relative flex h-full items-center gap-4 ${this.size===`account`?`px-6 py-5`:`px-4 py-3`}"
      >
        ${this.renderBadge(e)}
        <div class="min-w-0 flex-1">
          <div class="flex min-w-0 items-center gap-2">
            ${g(e.clanTag,!0)}
            ${h(e.username,this.size===`account`?`text-3xl`:`text-2xl`)}
          </div>
          ${e.badge===null?t:m(e.badge,!0)}
          ${Z(e,`text-sm`)}
          ${this.narrow?this.renderTrackers(e):t}
        </div>
        ${this.narrow?t:this.renderTrackers(e)}
      </div>
    </section>`}};d([r({attribute:!1})],Q.prototype,`view`,void 0),d([r({type:String})],Q.prototype,`size`,void 0),d([r({type:Boolean})],Q.prototype,`narrow`,void 0),d([r({type:Boolean})],Q.prototype,`animated`,void 0),Q=d([i(`player-card`)],Q);var $=!1;function le(){if($||typeof document>`u`)return;$=!0;let e=document.createElement(`style`);e.textContent=`
    /* A block, so the ResizeObserver sees its width (an inline host reads 0
       and the phone layout never turns on). */
    player-card { display: block; }
    .player-card[data-card-rarity="common"] { border-color: rgba(255,255,255,0.15); }
    .player-card[data-card-rarity="uncommon"] { border-color: rgba(74,222,128,0.45); }
    .player-card[data-card-rarity="rare"] { border-color: rgba(96,165,250,0.5); }
    .player-card[data-card-rarity="epic"] { border-color: rgba(192,132,252,0.6); }
    .player-card[data-card-rarity="legendary"] { border-color: rgba(251,146,60,0.65); }
    .player-card[data-card-rarity="oneofone"] {
      border-color: rgba(253,224,71,0.85);
      box-shadow: 0 0 0 1px rgba(232,121,249,0.5), 0 0 18px rgba(253,224,71,0.25);
    }
  `,document.head.appendChild(e)}export{X as n,oe as t};