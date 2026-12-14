import{So as e,To as t,U as n,W as r,ct as i,ds as a}from"./index-B8Thjv12.js";function o(n,r){let o=r?`text-sm tracking-wider`:`text-lg tracking-widest sm:text-xl`,s=i(n.prestige);return n.legend?t`<div
      data-profile-level-line
      class="bg-gradient-to-r from-yellow-300 via-fuchsia-300 to-yellow-300 bg-clip-text font-black uppercase text-transparent ${o}"
    >
      ${a(`progression.legend`)}
      <span class="text-white/40">·</span>
      ${a(`progression.prestige`,{prestige:s})}
    </div>`:t`<div
    data-profile-level-line
    class="font-black uppercase text-white ${o}"
  >
    ${s>0?t`<span class="text-yellow-300"
              >${a(`progression.prestige`,{prestige:s})}</span
            >
            <span class="text-white/30">·</span>`:e}
    ${a(`progression.level`,{level:n.level})}
  </div>`}var s=10;function c(e,n){return t`<div
    data-xp-bar
    class="relative w-full overflow-hidden rounded-sm bg-white/15 ${n?`h-2`:`h-3`}"
    role="progressbar"
    aria-valuemin="0"
    aria-valuemax="100"
    aria-valuenow=${Math.round(e*100)}
  >
    <div
      data-xp-bar-fill
      class="h-full bg-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.6)]"
      style="width: ${e*100}%"
    ></div>
    ${Array.from({length:9},(e,n)=>t`<span
          aria-hidden="true"
          class="absolute top-0 h-full w-[2px] -translate-x-1/2 bg-[#0b1424]"
          style="left: ${(n+1)*100/s}%"
        ></span>`)}
  </div>`}function l(n,r){return n===null?e:t`<span
    data-profile-clan
    class="font-black tracking-wider text-aquarius ${r?`shrink-0 text-sm`:`block text-sm`}"
    >[${n}]</span
  >`}function u(e,i){let{base:a,discriminator:o}=n(e),s=o===null?a:`${a}#${o}`;return t`<span
    data-profile-name
    class="truncate font-black leading-tight ${i}"
    title=${s}
    >${r(e,``)}</span
  >`}export{c as i,o as n,u as r,l as t};