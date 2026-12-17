import{Io as e,Ji as t,Mo as n,No as r,Po as i,Ri as a,Ts as o,ga as s,ko as c,oa as l,xc as u,zo as d}from"./index-DMCBZdJD.js";import"./PurchaseButton-BBxxt1DC.js";import{a as f,c as p,i as m}from"./CosmeticPreview-DaagNE2u.js";var h,g=`cosmetic-card-styles`;if(!document.getElementById(g)){let e=document.createElement(`style`);e.id=g,e.textContent=`
    @keyframes cosmetic-card-legendary-pulse {
      0%, 100% { box-shadow: 0 0 15px rgba(251,146,60,0.8), 0 0 30px rgba(251,146,60,0.4); }
      50% { box-shadow: 0 0 25px rgba(251,146,60,0.9), 0 0 45px rgba(251,146,60,0.5); }
    }
    @keyframes cosmetic-card-shimmer {
      0% { left: -60%; }
      100% { left: 160%; }
    }
    @keyframes cosmetic-card-border-sweep {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    @keyframes cosmetic-card-sparkle-0 {
      0%, 100% { opacity: 0; transform: scale(0.5) rotate(0deg); }
      40%, 60% { opacity: 1; transform: scale(1.2) rotate(20deg); }
    }
    @keyframes cosmetic-card-sparkle-1 {
      0%, 100% { opacity: 0; transform: scale(0.5) rotate(0deg); }
      30%, 55% { opacity: 1; transform: scale(1.1) rotate(-15deg); }
    }
    @keyframes cosmetic-card-sparkle-2 {
      0%, 100% { opacity: 0; transform: scale(0.5) rotate(0deg); }
      45%, 65% { opacity: 1; transform: scale(1.3) rotate(10deg); }
    }
    @keyframes cosmetic-card-sparkle-3 {
      0%, 100% { opacity: 0; transform: scale(0.5) rotate(0deg); }
      35%, 58% { opacity: 1; transform: scale(1) rotate(-20deg); }
    }

    [data-cosmetic-shell][data-cosmetic-rarity="common"] {
      background: linear-gradient(to top, rgba(80,80,80,0.55) 0%, rgba(15,15,20,0.85) 100%);
      border-color: rgba(255,255,255,0.15);
    }
    [data-cosmetic-shell][data-cosmetic-rarity="uncommon"] {
      background: linear-gradient(to top, rgba(30,100,30,0.65) 0%, rgba(15,15,20,0.85) 100%);
      border-color: rgba(74,222,128,0.45);
    }
    [data-cosmetic-shell][data-cosmetic-rarity="rare"] {
      background: linear-gradient(to top, rgba(20,60,160,0.7) 0%, rgba(15,15,20,0.85) 100%);
      border-color: rgba(96,165,250,0.5);
    }
    [data-cosmetic-shell][data-cosmetic-rarity="epic"] {
      background: linear-gradient(to top, rgba(90,20,160,0.75) 0%, rgba(15,15,20,0.85) 100%);
      border-color: rgba(192,132,252,0.6);
    }
    [data-cosmetic-shell][data-cosmetic-rarity="legendary"] {
      background: linear-gradient(to top, rgba(180,80,0,0.75) 0%, rgba(15,15,20,0.85) 100%);
      border-color: rgba(251,146,60,0.65);
    }

    cosmetic-card:hover { position: relative; z-index: 10; }
    cosmetic-card:hover [data-cosmetic-shell][data-cosmetic-rarity="common"] {
      transform: translateY(-4px);
      box-shadow: 0 0 10px rgba(255,255,255,0.5);
    }
    cosmetic-card:hover [data-cosmetic-shell][data-cosmetic-rarity="uncommon"] {
      transform: translateY(-4px);
      box-shadow: 0 0 12px rgba(74,222,128,0.6);
    }
    cosmetic-card:hover [data-cosmetic-shell][data-cosmetic-rarity="rare"] {
      transform: translateY(-4px);
      box-shadow: 0 0 14px rgba(96,165,250,0.7);
    }
    cosmetic-card:hover [data-cosmetic-shell][data-cosmetic-rarity="epic"] {
      transform: translateY(-4px);
      box-shadow: 0 0 14px rgba(192,132,252,0.85);
    }
    cosmetic-card:hover [data-cosmetic-shell][data-cosmetic-rarity="legendary"] {
      transform: translateY(-6px) scale(1.12);
      animation: cosmetic-card-legendary-pulse 1.4s ease-in-out infinite;
    }

    [data-cosmetic-main], [data-cosmetic-action] {
      position: relative;
      z-index: 3;
    }
    [data-cosmetic-shimmer] {
      pointer-events: none;
      position: absolute;
      inset: 0;
      z-index: 2;
      overflow: hidden;
      border-radius: 0.75rem;
      opacity: 0;
    }
    [data-cosmetic-shimmer]::after {
      content: "";
      pointer-events: none;
      position: absolute;
      top: 0;
      left: -60%;
      width: 40%;
      height: 100%;
      background: linear-gradient(90deg, transparent 0%, rgba(192,132,252,0.45) 50%, transparent 100%);
      transform: skewX(-15deg);
    }
    [data-cosmetic-rarity="legendary"] [data-cosmetic-shimmer]::after {
      background: linear-gradient(90deg, transparent 0%, rgba(255,200,80,0.5) 50%, transparent 100%);
    }
    cosmetic-card:hover [data-cosmetic-shimmer] { opacity: 1; }
    cosmetic-card:hover [data-cosmetic-shimmer]::after {
      animation: cosmetic-card-shimmer 0.8s ease-in-out;
    }

    /* A gold conic gradient spinning about the card's centre, clipped to the
       card's rounded box. z-index:-1 puts it above the shell's own background
       but below the card content, so it reads as a full-card overlay sweeping
       around behind the preview and name. */
    [data-cosmetic-border-sweep] {
      pointer-events: none;
      position: absolute;
      inset: -2px;
      z-index: -1;
      display: block;
      border-radius: 0.85rem;
      overflow: hidden;
      opacity: 0;
    }
    [data-cosmetic-border-sweep]::after {
      content: "";
      position: absolute;
      inset: -100%;
      transform-origin: center;
      will-change: transform;
      background: conic-gradient(
        from 0deg,
        transparent 0deg,
        rgba(255,200,80,0) 60deg,
        rgba(255,200,80,0.9) 120deg,
        rgba(255,200,80,1) 180deg,
        rgba(255,200,80,0.9) 240deg,
        rgba(255,200,80,0) 300deg,
        transparent 360deg
      );
    }
    cosmetic-card:hover [data-cosmetic-border-sweep] {
      opacity: 1;
    }
    cosmetic-card:hover [data-cosmetic-border-sweep]::after {
      animation: cosmetic-card-border-sweep 8s linear infinite;
    }

    [data-cosmetic-sparkle] {
      pointer-events: none;
      position: absolute;
      z-index: 11;
      display: block;
      color: rgba(255,220,100,0.9);
      font-size: 10px;
      line-height: 1;
      opacity: 0;
      text-shadow: 0 0 6px rgba(255,200,60,1);
    }
    cosmetic-card:hover [data-cosmetic-sparkle="0"] { animation: cosmetic-card-sparkle-0 1.6s ease-in-out infinite; }
    cosmetic-card:hover [data-cosmetic-sparkle="1"] { animation: cosmetic-card-sparkle-1 1.9s ease-in-out infinite 0.3s; }
    cosmetic-card:hover [data-cosmetic-sparkle="2"] { animation: cosmetic-card-sparkle-2 1.7s ease-in-out infinite 0.7s; }
    cosmetic-card:hover [data-cosmetic-sparkle="3"] { animation: cosmetic-card-sparkle-3 2s ease-in-out infinite 0.1s; }

    /* No prefers-reduced-motion opt-out: these animations are the legendary
       treatment, and suppressing them left the card with a frozen gold wash
       and invisible (opacity: 0) sparkles rather than a calmer effect. */

    /* A flash sale's item: the theme's accent (blue; orange under the
       Halloween theme, which overrides --color-aquarius), pulsing all the
       time (not only on hover), with a light running round the edge. Listed
       after the rarity rules so it wins over a legendary card's hover pulse. */
    @keyframes cosmetic-card-flash-pulse {
      0%, 100% { box-shadow: 0 0 0 2px var(--color-aquarius), 0 0 8px color-mix(in srgb, var(--color-aquarius) 40%, transparent); }
      50% { box-shadow: 0 0 0 2px var(--color-aquarius), 0 0 30px color-mix(in srgb, var(--color-aquarius) 90%, transparent); }
    }
    @keyframes cosmetic-card-flash-spin {
      to { transform: translate(-50%, -50%) rotate(360deg); }
    }
    cosmetic-card [data-cosmetic-shell][data-cosmetic-flash],
    cosmetic-card:hover [data-cosmetic-shell][data-cosmetic-flash] {
      border-color: var(--color-aquarius);
      animation: cosmetic-card-flash-pulse 1.8s ease-in-out infinite;
    }
    [data-cosmetic-flash-ring] {
      pointer-events: none;
      position: absolute;
      inset: -4px;
      z-index: 8;
      border-radius: 15px;
      padding: 3px;
      overflow: hidden;
      -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
      -webkit-mask-composite: xor;
      mask-composite: exclude;
    }
    [data-cosmetic-flash-ring]::after {
      content: "";
      position: absolute;
      left: 50%;
      top: 50%;
      width: 250%;
      aspect-ratio: 1;
      background: conic-gradient(from 0deg, transparent 0 55%, var(--color-aquarius) 72%, #fff 80%, var(--color-aquarius) 88%, transparent 100%);
      transform: translate(-50%, -50%);
      animation: cosmetic-card-flash-spin 2.6s linear infinite;
    }
    /* Unlike the legendary hover, a flash item glows all the time, so it
       calms to a steady outline rather than pulsing and spinning. */
    :where(:root.reduce-motion) cosmetic-card [data-cosmetic-shell][data-cosmetic-flash],
    :where(:root.reduce-motion) cosmetic-card:hover [data-cosmetic-shell][data-cosmetic-flash] {
      animation: none;
      box-shadow: 0 0 0 2px var(--color-aquarius), 0 0 14px color-mix(in srgb, var(--color-aquarius) 60%, transparent);
    }
    :where(:root.reduce-motion) [data-cosmetic-flash-ring] {
      display: none;
    }
  `,document.head.appendChild(e)}var _=class extends i{static{h=this}constructor(...t){super(...t),this.variants=[],this.activeVariantKey=null,this.state=`idle`,this.showSwatches=!0,this.interactive=!0,this.showName=!0,this.showNewBadge=!1,this.previewSize=`card`,this.compact=!1,this.actionContent=e,this.onHoverStart=()=>{f(this.activeResolved)===`legendary`&&(h.ensureBackdrop().style.background=`rgba(0,0,0,0.6)`)},this.onHoverEnd=()=>{h.backdrop!==null&&(h.backdrop.style.background=`rgba(0,0,0,0)`)}}get activeResolved(){return this.variants.find(e=>e.key===this.activeVariantKey)??this.resolved}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.addEventListener(`mouseenter`,this.onHoverStart),this.addEventListener(`mouseleave`,this.onHoverEnd)}disconnectedCallback(){this.removeEventListener(`mouseenter`,this.onHoverStart),this.removeEventListener(`mouseleave`,this.onHoverEnd),this.onHoverEnd(),super.disconnectedCallback()}static{this.backdrop=null}static ensureBackdrop(){return h.backdrop??=(()=>{let e=document.createElement(`div`);return e.dataset.cosmeticBackdrop=``,e.style.cssText=`
        pointer-events: none;
        position: fixed;
        inset: 0;
        background: rgba(0,0,0,0);
        z-index: 9;
        transition: background 0.3s ease;
      `,document.body.appendChild(e),e})(),h.backdrop}updated(){this.dataset.cosmeticState=this.state}rarityClass(e){switch(e){case`uncommon`:return`border-zinc-300/70`;case`rare`:return`border-violet-300/70`;case`epic`:return`border-fuchsia-300/70`;case`legendary`:return`border-amber-400/70`;default:return`border-white/20`}}rarityHoverClass(e){switch(e){case`uncommon`:return`hover:shadow-[0_14px_30px_rgba(74,222,128,0.22)]`;case`rare`:return`hover:shadow-[0_14px_30px_rgba(96,165,250,0.28)]`;case`epic`:return`hover:shadow-[0_14px_34px_rgba(232,121,249,0.32)]`;case`legendary`:return`hover:shadow-[0_16px_38px_rgba(251,191,36,0.38)]`;default:return`hover:shadow-[0_12px_26px_rgba(255,255,255,0.14)]`}}renderSwatches(){let t=this.variants.filter(e=>e.colorPalette!==null||e.type===`pattern`&&e.cosmetic!==null);if(!this.interactive||!this.showSwatches||t.length===0)return e;let n=this.activeResolved.key;return d`<div
      data-cosmetic-swatches
      class="flex flex-wrap items-center justify-center gap-1 w-full pt-2"
    >
      ${t.map(e=>{let t=e.colorPalette,r=t?.primaryColor??`#ffffff`,i=t?.secondaryColor??`#000000`,a=e.key===n,s=t?l(`territory_patterns.color_palette`,t.name):o(`territory_patterns.pattern.default`);return d`<button
          type="button"
          data-variant-key=${e.key}
          title=${s}
          aria-label=${s}
          aria-pressed=${a?`true`:`false`}
          class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full p-0 m-0 appearance-none cursor-pointer outline-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-1 transition-transform duration-150 hover:scale-110"
          @click=${t=>{t.stopPropagation(),this.onVariantActivate?.(e)}}
        >
          <span
            data-cosmetic-swatch-dot
            aria-hidden="true"
            class="h-5 w-5 rounded-full ${a?`scale-110 ring-2 ring-white`:``}"
            style="background-image: linear-gradient(135deg, ${r} 0 calc(50% - 0.5px), rgba(255,255,255,0.55) calc(50% - 0.5px) calc(50% + 0.5px), ${i} calc(50% + 0.5px) 100%);"
          ></span>
        </button>`})}
    </div>`}subscriptionPerks(){if(this.activeResolved.type!==`subscription`)return[];let e=this.activeResolved.cosmetic;if(e.requiresSteamLicence)return[];let t=[{label:o(`cosmetics.verified_name`),info:o(`cosmetics.verified_name_info`)}];return e.canCreatePublicLobbies&&t.push({label:o(`cosmetics.public_lobbies`),info:o(`cosmetics.public_lobbies_info`)}),t}renderSaleRibbon(t){if(t.relationship!==`purchasable`)return e;let n=a(t.cosmetic);if(n===null)return e;let r=this.showsNew(t),i=this.compact?r?`-right-[27px] top-[4px]`:`-right-[20px] top-[9px]`:r?`-right-[26px] top-2 sm:-right-[34px] sm:top-3`:`-right-[26px] top-3.5 sm:-right-[34px] sm:top-5`;return d`<span
      data-cosmetic-sale=${n.kind===`flash`?`flash`:`sale`}
      class="pointer-events-none absolute right-0 top-0 z-[5] overflow-hidden rounded-tr-lg ${this.size(`h-12 w-12`,`h-16 w-16 sm:h-[88px] sm:w-[88px]`)}"
    >
      <span
        class="absolute ${i} rotate-45 bg-aquarius text-center font-black tabular-nums text-deep-navy shadow-[0_2px_6px_rgba(0,0,0,0.5)] ${this.size(`w-20 py-px text-[10px]`,`w-24 py-0.5 text-xs sm:w-[130px] sm:py-[3px] sm:text-[15px]`)}"
        >${o(`store.sale_percent_off`,{percent:n.percentOff})}</span
      >
    </span>`}showsNew(e){return this.showNewBadge&&e.relationship===`purchasable`&&t(e.cosmetic)}renderNewBadge(t){if(!this.showsNew(t))return e;let n=`absolute rotate-45 border-y border-deep-navy/60 bg-cyber-yellow text-center font-black uppercase tracking-wide text-deep-navy shadow-[0_2px_6px_rgba(0,0,0,0.5)]`;return a(t.cosmetic)===null?d`<span
        data-cosmetic-new="outer"
        class="pointer-events-none absolute right-0 top-0 z-[5] overflow-hidden rounded-tr-lg ${this.size(`h-12 w-12`,`h-16 w-16 sm:h-[88px] sm:w-[88px]`)}"
      >
        <span
          class="${n} ${this.size(`-right-[20px] top-[9px] w-20 py-px text-[10px]`,`-right-[26px] top-3.5 w-24 py-0.5 text-xs sm:-right-[34px] sm:top-5 sm:w-[130px] sm:py-[3px] sm:text-[15px]`)}"
          >${o(`store.new_badge`)}</span
        >
      </span>`:d`<span
      data-cosmetic-new="inner"
      class="pointer-events-none absolute right-0 top-0 z-[4] overflow-hidden rounded-tr-lg ${this.size(`h-[66px] w-[66px]`,`h-[88px] w-[88px] sm:h-[120px] sm:w-[120px]`)}"
    >
      <span
        class="${n} ${this.size(`-right-[21px] top-[16px] w-[92px] py-px text-[9px]`,`-right-[21px] top-[19px] w-[120px] py-px text-[10px] sm:-right-[24px] sm:top-[30px] sm:w-[150px] sm:py-0.5 sm:text-xs`)}"
        >${o(`store.new_badge`)}</span
      >
    </span>`}size(e,t){return this.compact?e:t}renderFlashTimer(t){let n=this.flashSale(t);return n===null?e:d`<div
      data-cosmetic-flash-timer
      class="pointer-events-none absolute inset-x-0 bottom-0 z-[3] rounded-b-lg bg-gradient-to-t from-deep-navy via-deep-navy/90 via-70% to-transparent pb-1.5 pt-6 text-center leading-none"
    >
      <div
        class="mb-0.5 text-[9px] font-black uppercase tracking-[0.14em] text-aquarius [text-shadow:0_1px_2px_rgba(0,0,0,0.9)]"
      >
        ${o(`store.flash_ends_in`)}
      </div>
      <sale-countdown
        class="text-base font-black tabular-nums text-white"
        format="clock"
        .endsAt=${n.endsAt}
      ></sale-countdown>
    </div>`}flashSale(e){if(e.relationship!==`purchasable`)return null;let t=a(e.cosmetic);return t?.kind===`flash`?t:null}render(){let t=this.activeResolved,n=f(t),r=m(t),i=this.state===`focused`,a=this.state===`equipped`,c=this.flashSale(t)!==null,l=`${this.rarityClass(n)} ${a?`ring-2 ring-emerald-400/70 shadow-[0_0_24px_rgba(52,211,153,0.45)]`:``} ${this.rarityHoverClass(n)}`,h=t.cosmetic,g=h?.priceHard!==void 0&&!s()?h.priceHard/20:void 0,_=t.type===`subscription`?`h-auto`:`aspect-square`,v=d`
      <div class="relative w-full flex-1 ${_}">
        <div
          class="flex h-full w-full items-center justify-center overflow-hidden rounded-lg bg-white/5 p-2"
        >
          <cosmetic-preview
            .resolved=${t}
            size=${this.previewSize}
          ></cosmetic-preview>
        </div>
        ${this.renderSaleRibbon(t)} ${this.renderFlashTimer(t)}
        ${this.renderNewBadge(t)}
        ${a?d`<span
                data-cosmetic-equipped="true"
                class="absolute bottom-1 left-1 z-[4] rounded-full bg-emerald-500 px-2 py-0.5 text-[10px] font-black uppercase tracking-wide text-white shadow-lg shadow-emerald-950/60 ring-1 ring-emerald-200/70"
                >✓ ${o(`inventory.equipped`)}</span
              >`:e}
      </div>
    `,y=d`<span
      data-cosmetic-name
      class="w-full capitalize  whitespace-normal break-words ${this.compact?`px-2 pt-2 text-xs`:`px-3 pt-3 text-sm`} text-center font-bold leading-tight text-white ${this.interactive?`cursor-pointer`:``}"
      @click=${()=>this.interactive&&this.onActivate?.(t)}
      >${r}</span
    >`,b=this.compact?`px-2 pb-1 pt-1`:`px-3 pb-3 pt-2`;return d`<div
      data-cosmetic-shell
      data-cosmetic-state=${this.state}
      data-cosmetic-rarity=${n}
      ?data-cosmetic-flash=${c}
      class="relative flex h-full flex-col items-center overflow-visible rounded-xl border transition-all duration-200 ease-out hover:-translate-y-1 ${l}"
    >
      ${c?d`<span data-cosmetic-flash-ring aria-hidden="true"></span>`:e}
      ${n===`epic`||n===`legendary`?d`<span data-cosmetic-shimmer aria-hidden="true"></span>`:e}
      ${n===`legendary`?d`<span data-cosmetic-border-sweep aria-hidden="true"></span>
              <span
                data-cosmetic-sparkle="0"
                aria-hidden="true"
                style="top: 4px; left: 4px"
                >✦</span
              >
              <span
                data-cosmetic-sparkle="1"
                aria-hidden="true"
                style="top: 4px; right: 4px"
                >✦</span
              >
              <span
                data-cosmetic-sparkle="2"
                aria-hidden="true"
                style="bottom: 4px; left: 4px"
                >✦</span
              >
              <span
                data-cosmetic-sparkle="3"
                aria-hidden="true"
                style="bottom: 4px; right: 4px"
                >✦</span
              >`:e}
      ${this.showName?y:e}
      <!-- The info bubble anchors to this wrapper, not the whole card, so it
           lands on the artwork's corner instead of over the name — and stays
           outside the card's own button, which may not nest a control.
           flex-1 down this chain hands any row-stretch slack (a taller
           sibling card, e.g. the custom-amount slider) to the artwork box,
           instead of pooling it as a void between artwork and buttons. -->
      <div class="relative w-full flex-1 flex flex-col">
        ${this.interactive?d`<button
                type="button"
                data-cosmetic-main
                aria-label=${r}
                aria-pressed=${a?`true`:e}
                aria-current=${i?`true`:e}
                class="group relative flex flex-1 flex-col items-center gap-2 w-full rounded-xl ${b} cursor-pointer outline-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-1"
                @click=${()=>this.onActivate?.(t)}
              >
                ${v}
              </button>`:d`<div
                data-cosmetic-main
                class="group relative flex flex-1 w-full flex-col items-center gap-2 rounded-xl ${b}"
              >
                ${v}
              </div>`}
        ${this.interactive&&t.cosmetic!==null?d`<cosmetic-info
                  .artist=${h?.artist}
                  .aiDisclosed=${h?.aiDisclosed}
                  .rarity=${n}
                  .colorPalette=${t.colorPalette?.name}
                  .showAdFree=${t.relationship===`purchasable`&&!u()}
                  .usdValue=${g}
                  .perks=${this.subscriptionPerks()}
                  .items=${(t.packItems??[]).map(p)}
                ></cosmetic-info>
                <cosmetic-preview-bubble
                  .resolved=${t}
                ></cosmetic-preview-bubble>`:e}
      </div>
      ${this.renderSwatches()}
      ${this.actionContent===e?e:d`<div
              data-cosmetic-action
              class="mt-auto w-full ${this.compact?`px-2 pb-2 pt-1`:`px-3 pb-3 pt-2`}"
            >
              ${this.actionContent}
            </div>`}
    </div>`}};c([n({attribute:!1})],_.prototype,`resolved`,void 0),c([n({attribute:!1})],_.prototype,`variants`,void 0),c([n({type:String})],_.prototype,`activeVariantKey`,void 0),c([n({type:String})],_.prototype,`state`,void 0),c([n({type:Boolean})],_.prototype,`showSwatches`,void 0),c([n({type:Boolean})],_.prototype,`interactive`,void 0),c([n({type:Boolean})],_.prototype,`showName`,void 0),c([n({type:Boolean})],_.prototype,`showNewBadge`,void 0),c([n({type:String})],_.prototype,`previewSize`,void 0),c([n({type:Boolean})],_.prototype,`compact`,void 0),c([n({attribute:!1})],_.prototype,`onActivate`,void 0),c([n({attribute:!1})],_.prototype,`onVariantActivate`,void 0),c([n({attribute:!1})],_.prototype,`actionContent`,void 0),_=h=c([r(`cosmetic-card`)],_);