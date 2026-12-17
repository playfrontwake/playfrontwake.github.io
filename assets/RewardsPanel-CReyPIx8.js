import{$s as e,Dl as t,Do as n,Et as r,Mo as i,Ms as a,No as o,Po as s,Qs as c,Ts as l,Vo as u,jo as d,js as f,ko as p,zo as m}from"./index-DMCBZdJD.js";import"./CapIcon-DcdXXMdS.js";import"./PlutoniumIcon-CaguoaS4.js";var h=class extends s{constructor(...e){super(...e),this.rewards=[],this.signedIn=!1,this.claiming=!1}createRenderRoot(){return this}emitChanged(e){this.dispatchEvent(new CustomEvent(`rewards-changed`,{detail:e,bubbles:!0,composed:!0}))}async handleClaim(r){if(!this.claiming){this.claiming=!0;try{let i=await a(r.id);if(i===!1){await n(l(`account_modal.claim_failed`));return}if(e(),i!==`not_found`&&`held`in i){let e=await c(),n=e===!1?this.rewards:e.player.rewards??[];this.emitChanged({currency:e===!1?null:e.player.currency??null,rewards:n.map(e=>e.id===r.id&&t(e)?{...e,held:i.held}:e)});return}if(i===`not_found`){let e=await c();this.emitChanged({currency:e===!1?null:e.player.currency??null,rewards:e===!1?this.rewards.filter(e=>e.id!==r.id):e.player.rewards??[]});return}this.emitChanged({currency:i.currency,rewards:this.rewards.filter(e=>e.id!==r.id)})}finally{this.claiming=!1}}}async handleClaimAll(){if(!this.claiming){this.claiming=!0;try{let t=await f();if(t===!1){await n(l(`account_modal.claim_failed`));return}e(),this.emitChanged({currency:t.currency,rewards:t.held})}finally{this.claiming=!1}}}formatAmount(e){try{return BigInt(e).toLocaleString()}catch{return e}}rewardLabel(e){let t=r(e.reason);return t===void 0?e.note?e.note:e.reason===`subscription_signup_bonus`?l(`account_modal.reward_signup_bonus`):e.reason===`subscription_monthly_bonus`?l(`account_modal.reward_monthly_bonus`):e.reason===`subscription_daily`?l(`account_modal.reward_daily`):e.reason:l(t)}renderReward(e){let n=e.currencyType===`hard`;return m`
      <div
        class="flex items-center justify-between gap-4 p-3 rounded-lg bg-white/5 border border-white/10"
      >
        <div class="flex items-center gap-3 min-w-0">
          ${n?m`<plutonium-icon .size=${20}></plutonium-icon>`:m`<cap-icon .size=${20}></cap-icon>`}
          <div class="flex flex-col min-w-0">
            <span
              class="text-sm font-bold ${n?`text-green-400`:`text-amber-700`}"
              >+${this.formatAmount(e.amount)}</span
            >
            <span class="text-xs text-white/60 truncate"
              >${this.rewardLabel(e)}</span
            >
          </div>
        </div>
        ${t(e)?m`<o-button
                variant="primary"
                size="xs"
                translationKey="account_modal.claim"
                .disable=${this.claiming}
                @click=${()=>this.handleClaim(e)}
              ></o-button>`:m`<span
                data-reward-held
                class="shrink-0 text-xs font-bold text-white/60 text-right"
                >${e.held===`trust`?l(`account_modal.reward_held_trust`):``}</span
              >`}
      </div>
    `}trustNoteKey(){let e=u.isOnGamePortal();return this.signedIn?e?`account_modal.reward_held_trust_info_crazygames`:`account_modal.reward_held_trust_info`:e?`account_modal.reward_held_trust_info_signed_out_crazygames`:`account_modal.reward_held_trust_info_signed_out`}otherHoldNoteKey(){return`account_modal.reward_held_other_info`}renderHeldNotes(){let e=this.rewards.filter(e=>!t(e)),n=new Set;return e.some(e=>e.held===`trust`)&&n.add(this.trustNoteKey()),e.some(e=>e.held!==`trust`)&&n.add(this.otherHoldNoteKey()),[...n].map(e=>m`<p data-reward-held-note class="mt-3 text-xs text-white/60">
          ${l(e)}
        </p>`)}render(){if(this.rewards.length===0)return m``;let e=this.rewards.filter(t);return m`
      <div class="bg-white/5 rounded-xl border border-white/10 p-6">
        <div class="flex items-center justify-between gap-4 mb-4">
          <h3 class="text-lg font-bold text-white flex items-center gap-2">
            <span>🎁</span>
            ${l(`account_modal.unclaimed_rewards`)}
          </h3>
          ${e.length>1?m`<o-button
                  variant="primary"
                  size="xs"
                  translationKey="account_modal.claim_all"
                  .disable=${this.claiming}
                  @click=${this.handleClaimAll}
                ></o-button>`:``}
        </div>
        <div class="flex flex-col gap-2">
          ${this.rewards.map(e=>this.renderReward(e))}
        </div>
        ${this.renderHeldNotes()}
      </div>
    `}};p([i({type:Array})],h.prototype,`rewards`,void 0),p([i({type:Boolean})],h.prototype,`signedIn`,void 0),p([d()],h.prototype,`claiming`,void 0),h=p([o(`rewards-panel`)],h);