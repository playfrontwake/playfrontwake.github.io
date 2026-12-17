import{Io as e,St as t,Ts as n,it as r,rt as i,zo as a}from"./index-nHRZnbPu.js";function o(r,i){let o=i?`text-sm tracking-wider`:`text-lg tracking-widest sm:text-xl`,s=t(r.prestige);return r.legend?a`<div
      data-profile-level-line
      class="bg-gradient-to-r from-yellow-300 via-fuchsia-300 to-yellow-300 bg-clip-text font-black uppercase text-transparent ${o}"
    >
      ${n(`progression.legend`)}
      <span class="text-white/40">·</span>
      ${n(`progression.prestige`,{prestige:s})}
    </div>`:a`<div
    data-profile-level-line
    class="font-black uppercase text-white ${o}"
  >
    ${s>0?a`<span class="text-yellow-300"
              >${n(`progression.prestige`,{prestige:s})}</span
            >
            <span class="text-white/30">·</span>`:e}
    ${n(`progression.level`,{level:r.level})}
  </div>`}var s=10;function c(e,t){return a`<div
    data-xp-bar
    class="relative w-full overflow-hidden rounded-sm bg-white/15 ${t?`h-2`:`h-3`}"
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
    ${Array.from({length:9},(e,t)=>a`<span
          aria-hidden="true"
          class="absolute top-0 h-full w-[2px] -translate-x-1/2 bg-[#0b1424]"
          style="left: ${(t+1)*100/s}%"
        ></span>`)}
  </div>`}function l(t,n){return t===null?e:a`<span
    data-profile-clan
    class="font-black tracking-wider text-aquarius ${n?`shrink-0 text-sm`:`block text-sm`}"
    >[${t}]</span
  >`}function u(e,t){let{base:n,discriminator:o}=i(e),s=o===null?n:`${n}#${o}`;return a`<span
    data-profile-name
    class="truncate font-black leading-tight ${t}"
    title=${s}
    >${r(e,``)}</span
  >`}export{c as i,o as n,u as r,l as t};