import{Mo as e,No as t,Po as n,Ts as r,ko as i,zo as a}from"./index-nHRZnbPu.js";import"./CapIcon-B6iuq4tL.js";import"./PlutoniumIcon-DEYUIK5u.js";function o(e){if(e==null)return null;if(typeof e==`number`)return Number.isFinite(e)?e.toLocaleString():null;if(!e)return null;try{return BigInt(e).toLocaleString()}catch{return null}}var s=class extends n{constructor(...e){super(...e),this.hard=null,this.soft=null,this.compact=!1}createRenderRoot(){return this}render(){let e=o(this.hard),t=o(this.soft);if(e===null&&t===null)return a``;let n=this.compact,i=n?`flex items-center gap-3 text-xs`:`flex gap-3 justify-center`,s=n?`text-xs text-green-400/70`:`text-sm font-bold text-green-400`,c=n?`text-xs text-amber-600/80`:`text-sm font-bold text-amber-700`;return a`
      <div class="${i}">
        ${e===null?``:a`<div
                class="flex items-center gap-1.5"
                title=${r(`cosmetics.hard`)}
              >
                <plutonium-icon .size=${n?12:16}></plutonium-icon>
                <span class="${s}">${e}</span>
              </div>`}
        ${t===null?``:a`<div
                class="flex items-center gap-1.5"
                title=${r(`cosmetics.soft`)}
              >
                <cap-icon
                  .size=${n?14:20}
                  style=${n?``:`margin-top:3px`}
                ></cap-icon>
                <span class="${c}">${t}</span>
              </div>`}
      </div>
    `}};i([e({attribute:!1})],s.prototype,`hard`,void 0),i([e({attribute:!1})],s.prototype,`soft`,void 0),i([e({type:Boolean})],s.prototype,`compact`,void 0),s=i([t(`currency-display`)],s);export{o as t};