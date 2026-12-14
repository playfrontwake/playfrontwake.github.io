import{To as e,bo as t,ds as n,ho as r,vo as i,yo as a}from"./index-B8Thjv12.js";import"./CapIcon-CDP9Du-J.js";import"./PlutoniumIcon-CBsNxUF4.js";function o(e){if(e==null)return null;if(typeof e==`number`)return Number.isFinite(e)?e.toLocaleString():null;if(!e)return null;try{return BigInt(e).toLocaleString()}catch{return null}}var s=class extends t{constructor(...e){super(...e),this.hard=null,this.soft=null,this.compact=!1}createRenderRoot(){return this}render(){let t=o(this.hard),r=o(this.soft);if(t===null&&r===null)return e``;let i=this.compact,a=i?`flex items-center gap-3 text-xs`:`flex gap-3 justify-center`,s=i?`text-xs text-green-400/70`:`text-sm font-bold text-green-400`,c=i?`text-xs text-amber-600/80`:`text-sm font-bold text-amber-700`;return e`
      <div class="${a}">
        ${t===null?``:e`<div
                class="flex items-center gap-1.5"
                title=${n(`cosmetics.hard`)}
              >
                <plutonium-icon .size=${i?12:16}></plutonium-icon>
                <span class="${s}">${t}</span>
              </div>`}
        ${r===null?``:e`<div
                class="flex items-center gap-1.5"
                title=${n(`cosmetics.soft`)}
              >
                <cap-icon
                  .size=${i?14:20}
                  style=${i?``:`margin-top:3px`}
                ></cap-icon>
                <span class="${c}">${r}</span>
              </div>`}
      </div>
    `}};r([i({attribute:!1})],s.prototype,`hard`,void 0),r([i({attribute:!1})],s.prototype,`soft`,void 0),r([i({type:Boolean})],s.prototype,`compact`,void 0),s=r([a(`currency-display`)],s);export{o as t};