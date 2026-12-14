import{So as e,To as t,bo as n,ds as r,fa as i,ho as a,vo as o,yo as s}from"./index-B8Thjv12.js";import"./PlayerCard-B_mezEVO.js";import{n as c,t as l}from"./CosmeticPreview-Cl_co8Mz.js";var u={common:`text-white/60`,uncommon:`text-green-300`,rare:`text-sky-300`,epic:`text-purple-300`,legendary:`text-orange-300`},d=class extends n{constructor(...e){super(...e),this.entry=null,this.view=null,this.note=``,this.returnFocusTo=null,this.onKeyDown=e=>{if(e.key===`Tab`){let t=[...this.querySelectorAll(`[role='dialog'] button:not([disabled])`)];if(t.length===0)return;let n=t[0],r=t[t.length-1],i=document.activeElement,a=i instanceof HTMLElement&&this.contains(i);e.shiftKey&&(i===n||!a)?(e.preventDefault(),r.focus()):e.shiftKey||i!==r&&a||(e.preventDefault(),n.focus())}else e.key===`Escape`&&(e.stopPropagation(),e.preventDefault(),this.onClose?.())}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback();let e=document.activeElement;this.returnFocusTo=e instanceof HTMLElement&&e!==document.body?e:null,window.addEventListener(`keydown`,this.onKeyDown,{capture:!0})}disconnectedCallback(){window.removeEventListener(`keydown`,this.onKeyDown,{capture:!0}),super.disconnectedCallback(),this.returnFocusTo?.isConnected&&this.returnFocusTo.focus(),this.returnFocusTo=null}firstUpdated(e){super.firstUpdated(e),this.querySelector(`[data-card-preview-close]`)?.focus()}render(){let n=this.entry;if(n===null||this.view===null)return e;let a=i(n.type,n.item),o=String(n.item.rarity);return t`<div
      class="fixed inset-0 z-[10000] flex items-center justify-center p-4"
    >
      <div
        data-card-preview-backdrop
        class="absolute inset-0 bg-black/80"
        @click=${()=>this.onClose?.()}
      ></div>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="card-item-preview-title"
        class="relative flex w-full max-w-4xl flex-col gap-4 rounded-2xl border border-white/10 bg-slate-900 p-4 text-white shadow-2xl sm:p-6"
      >
        <div class="flex items-start justify-between gap-3">
          <div class="flex min-w-0 flex-col">
            <span
              class="text-[11px] font-black uppercase tracking-wider ${u[o]??u.common}"
              >${r(`cosmetics.${o}`)} ·
              ${r(`win_modal.loadout_type_${n.type}`)}</span
            >
            <h2
              id="card-item-preview-title"
              class="truncate text-xl font-black text-white"
            >
              ${a}
            </h2>
          </div>
          <button
            type="button"
            data-card-preview-close
            aria-label=${r(`inventory_card.preview_close`)}
            class="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-lg font-bold text-white hover:bg-white/10"
            @click=${()=>this.onClose?.()}
          >
            <span aria-hidden="true">✕</span>
          </button>
        </div>
        <player-card
          size="account"
          animated
          class="block w-full"
          .view=${this.view}
        ></player-card>
        ${this.note?t`<p class="text-xs text-white/60">${this.note}</p>`:e}
      </div>
    </div>`}};a([o({attribute:!1})],d.prototype,`entry`,void 0),a([o({attribute:!1})],d.prototype,`view`,void 0),a([o({type:String})],d.prototype,`note`,void 0),a([o({attribute:!1})],d.prototype,`onClose`,void 0),d=a([s(`card-item-preview`)],d);var f=24,p=class{constructor(e,t=f){this.host=e,this.pageSize=t,this.lists=new Map,this.watched=new Map,e.addController(this)}page(n,r,i){if(!l())return{items:i,more:e};let a=this.lists.get(n);return(a===void 0||a.key!==r)&&(a={key:r,limit:this.pageSize},this.lists.set(n,a)),i.length<=a.limit?{items:i,more:e}:{items:i.slice(0,a.limit),more:t`<div
        aria-hidden="true"
        data-progressive-sentinel=${n}
        class="col-span-full h-px"
      ></div>`}}hostUpdated(){for(let e of this.lists.keys()){let t=this.host.renderRoot.querySelector(`[data-progressive-sentinel="${e}"]`),n=this.lists.get(e),r=this.watched.get(e);if(r?.element===t&&r.state===n&&r.limit===n.limit||(r?.stop(),this.watched.delete(e),t===null))continue;let i=n.limit;this.watched.set(e,{element:t,state:n,limit:i,stop:c(t,t=>{t&&n===this.lists.get(e)&&n.limit===i&&(n.limit+=this.pageSize,this.host.requestUpdate())})})}}reset(){this.lists.clear(),this.stopWatching()}hostDisconnected(){this.stopWatching()}stopWatching(){for(let e of this.watched.values())e.stop();this.watched.clear()}};export{p as t};