import{$s as e,Bn as t,Hn as n,In as r,No as i,Pa as a,Qs as o,Rn as s,Sr as c,Ts as l,Un as u,Vn as d,Wn as f,ko as p,po as m,xr as h,zn as g,zo as _}from"./index-DMCBZdJD.js";var v,y={account_already_has_steam:`steam_link_modal.reason_account_already_has_steam`,steam_linked_elsewhere:`steam_link_modal.reason_steam_linked_elsewhere`,steam_has_progress:`steam_link_modal.reason_steam_has_progress`,expired:`steam_link_modal.reason_expired`,rate_limited:`steam_link_modal.reason_rate_limited`,discard_blocked:`steam_link_modal.reason_discard_blocked`,discard_blocked_paid:`steam_link_modal.reason_discard_blocked_paid`,discard_deferred:`steam_link_modal.reason_discard_deferred`,offer_unavailable:`steam_link_modal.reason_offer_unavailable`,offer_invalid:`steam_link_modal.reason_offer_unavailable`,account_is_guest:`steam_link_modal.reason_offer_unavailable`,discard_not_linked:`steam_link_modal.reason_discard_not_linked`},b=`common.error_generic`,x=new Set([`discard_deferred`,`rate_limited`,`failed`]);function S(e){return e!==!1&&!a(e)}function C(e,t){let n=y[e??``]??b;return e===`rate_limited`?l(n,{seconds:t??0}):l(n)}var w=`flex-1 px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded-xl transition-all disabled:opacity-50 disabled:pointer-events-none border-0`,T=v=class extends c{constructor(...e){super(...e),this.mode=`token`,this.loadState=`loading`,this.redeemState=`idle`,this.failureReason=null,this.retryAfterSeconds=null,this.token=null,this.personaName=null,this.username=null,this.code=null,this.codeDraft=``,this.codeError=null,this.conflict=null,this.conflictAnswered=!1,this.requestId=0}modalConfig(){return{maxWidth:`480px`}}renderHeaderSlot(){return h({title:l(`steam_link_modal.title`),onBack:()=>this.close(),ariaLabel:l(`common.back`)})}async needsAccountLogin(){return!await m()||S(await o())}routeToAccountLogin(e){this.requestId++,e.kind===`token`?f(e.token):u(),this.isOpen()&&this.close(),window.location.hash=`modal=account`}async openWithToken(e){await this.needsAccountLogin()?this.routeToAccountLogin({kind:`token`,token:e}):(this.mode=`token`,this.token=e,this.open())}async openForCodeEntry(){await this.needsAccountLogin()?this.routeToAccountLogin({kind:`code_entry`}):(this.mode=`code`,this.token=null,this.open())}async openForConflict(e){this.mode=`conflict`,this.token=null,this.conflict=e,this.open()}onOpen(){let e=++this.requestId;if(this.mode!==`conflict`&&(this.conflict=null),this.conflictAnswered=!1,this.redeemState=`idle`,this.failureReason=null,this.retryAfterSeconds=null,this.personaName=null,this.username=null,this.mode===`code`){this.loadState=`code_entry`,this.code=null,this.codeDraft=``,this.codeError=null;return}if(this.mode===`conflict`){this.loadState=`loading`,this.personaName=this.conflict?.personaName??null,o().then(t=>{e===this.requestId&&(t===!1||S(t)?(this.loadState=`load_error`,this.requestUpdate()):(this.username=t.player.username??t.player.publicId,this.loadState=`ready`,this.requestUpdate()))});return}this.loadState=`loading`;let t=this.token;t===null?this.loadState=`load_error`:Promise.all([s(t),o()]).then(([n,r])=>{e===this.requestId&&(S(r)?this.routeToAccountLogin({kind:`token`,token:t}):!n.ok||r===!1?(this.loadState=`load_error`,this.requestUpdate()):(this.personaName=n.personaName,this.username=r.player.username??r.player.publicId,this.loadState=`ready`,this.requestUpdate()))})}onClose(){this.conflict!==null&&!this.conflictAnswered&&this.mode!==`conflict`&&r(`cancel`),this.conflict=null,this.conflictAnswered=!1,this.token=null,this.code=null,this.codeDraft=``,this.codeError=null,this.requestId++}handleCodeInput(e){this.codeDraft=e.target.value}handleCodeSubmit(){let e=t(this.codeDraft);if(!g(e)){this.codeError=l(`steam_link_modal.invalid_code`),this.requestUpdate();return}let n=this.requestId;this.code=e,this.codeError=null,this.loadState=`loading`,this.requestUpdate(),o().then(e=>{n===this.requestId&&(S(e)?this.routeToAccountLogin({kind:`code_entry`}):e===!1?(this.loadState=`load_error`,this.requestUpdate()):(this.personaName=null,this.username=e.player.username??e.player.publicId,this.loadState=`ready`,this.requestUpdate()))})}async handleConfirm(){if(this.loadState!==`ready`||this.redeemState===`redeeming`||this.redeemState===`success`)return;let t;if(this.mode===`code`){let e=this.code;if(e===null)return;t=()=>n(e)}else{let e=this.token;if(e===null)return;t=()=>d(e)}let r=this.requestId;this.redeemState=`redeeming`,this.failureReason=null,this.retryAfterSeconds=null,this.requestUpdate();let i=await t();if(i.ok&&e(),r!==this.requestId)return;if(i.ok){this.redeemState=`success`,this.requestUpdate();return}let a=i.conflict;if(a!==void 0&&a.discardable){this.showConflict(a.account),this.requestUpdate();return}let o=a!==void 0&&!a.discardable?v.blockedReasonKey(a.block):i.reason,s=i.retryAfterSeconds??null;this.mode===`code`?(this.loadState=`code_entry`,this.codeError=C(o,s),this.redeemState=`idle`,this.failureReason=null,this.retryAfterSeconds=null):(this.redeemState=`failed`,this.failureReason=o,this.retryAfterSeconds=s),this.requestUpdate()}static blockedReasonKey(e){return e===`paid`?`discard_blocked_paid`:`discard_blocked`}showConflict(e){this.conflict=e,this.conflictAnswered=!1,this.personaName=e.personaName??this.personaName,this.redeemState=`idle`,this.failureReason=null,this.retryAfterSeconds=null}conflictPhase(){return this.redeemState===`redeeming`?`deleting`:this.conflictAnswered?`spent`:this.loadState===`ready`?`ready`:`naming`}async handleDiscard(){if(this.conflict===null||this.conflictPhase()!==`ready`)return;let t=this.requestId;this.conflictAnswered=!0,this.redeemState=`redeeming`,this.failureReason=null,this.retryAfterSeconds=null,this.requestUpdate();let n=await r(`discard`);if(n.ok&&e(),t!==this.requestId)return;if(n.ok&&n.linked){this.conflict=null,this.redeemState=`success`,this.requestUpdate();return}let i;i=n.ok?`discard_not_linked`:n.reason===`discard_blocked`?v.blockedReasonKey(n.block):n.reason,this.redeemState=`failed`,this.failureReason=i,this.retryAfterSeconds=n.ok?null:n.retryAfterSeconds??null,this.conflictAnswered=!x.has(i),this.requestUpdate()}handleDeclineConflict(){this.conflictAnswered=!0,this.mode!==`conflict`&&r(`cancel`),this.close()}renderBody(){if(this.loadState===`load_error`){let e=this.mode===`token`?l(`steam_link_modal.load_error`):l(`steam_link_modal.load_error_code`);return _`
        <div class="flex flex-col gap-4 p-6 text-center">
          <p
            class="steam-link-load-error-text text-red-300 text-sm font-medium"
          >
            ${e}
          </p>
          <button
            class="${w} bg-white/5 text-white/60 border border-white/10 hover:bg-white/10 hover:text-white/80"
            @click=${()=>this.close()}
          >
            ${l(`common.close`)}
          </button>
        </div>
      `}if(this.redeemState===`success`)return _`
        <div class="flex flex-col gap-4 p-6 text-center">
          <p class="text-white/90 text-sm font-medium">
            ${l(`steam_link_modal.success`)}
          </p>
          <button
            class="${w} bg-malibu-blue text-white hover:bg-aquarius"
            @click=${()=>this.close()}
          >
            ${l(`common.close`)}
          </button>
        </div>
      `;if(this.conflict!==null){let e=this.conflict,t=this.conflictPhase(),n=t===`naming`?`…`:this.username??``,r=e.createdAt===null?null:new Date(e.createdAt),i=r===null||Number.isNaN(r.getTime())?null:r.toLocaleDateString(),a=e.gamesPlayedCapped?l(`steam_link_modal.conflict_games_capped`,{games:e.gamesPlayed}):l(`steam_link_modal.conflict_games`,{games:e.gamesPlayed}),o=e.personaName===null?l(`steam_link_modal.conflict_prompt_no_persona`):l(`steam_link_modal.conflict_prompt`,{persona:e.personaName});return _`
        <div class="flex flex-col gap-4 p-6">
          <p class="text-white text-base font-medium text-center">${o}</p>
          <p class="text-white/70 text-sm text-center">
            ${l(`steam_link_modal.conflict_explain`)}
          </p>
          <div
            class="steam-link-conflict-account flex flex-col gap-1 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-center"
          >
            <span class="text-white text-sm font-semibold"
              >${e.username??e.publicId}</span
            >
            <span class="text-white/50 text-xs">
              ${a}${i===null?``:` · ${i}`}
            </span>
          </div>
          <p class="text-white/70 text-sm text-center">
            ${l(`steam_link_modal.conflict_keep`,{username:n})}
          </p>
          <p class="text-red-400 text-sm text-center font-medium">
            ${l(`steam_link_modal.conflict_warning`)}
          </p>
          ${this.redeemState===`failed`?_`<p class="text-red-400 text-sm text-center">
                  ${C(this.failureReason,this.retryAfterSeconds)}
                </p>`:null}
          <div class="flex gap-3">
            <button
              class="steam-link-cancel-btn ${w} bg-white/5 text-white/60 border border-white/10 hover:bg-white/10 hover:text-white/80"
              ?disabled=${t===`deleting`}
              @click=${()=>t===`spent`?this.close():this.handleDeclineConflict()}
            >
              ${l(t===`spent`?`common.close`:`common.cancel`)}
            </button>
            ${t===`spent`?null:_`<button
                    class="steam-link-discard-btn ${w} bg-red-500/90 text-white hover:bg-red-500"
                    ?disabled=${t!==`ready`}
                    @click=${()=>this.handleDiscard()}
                  >
                    ${l(t===`deleting`?`steam_link_modal.conflict_deleting`:`steam_link_modal.conflict_confirm`)}
                  </button>`}
          </div>
        </div>
      `}if(this.loadState===`code_entry`)return _`
        <div class="flex flex-col gap-4 p-6">
          <p class="text-white text-sm text-center">
            ${l(`steam_link_modal.code_prompt`)}
          </p>
          <input
            type="text"
            class="steam-link-code-input w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-center tracking-widest uppercase placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-malibu-blue/50 focus:border-malibu-blue/50 transition-all font-medium"
            placeholder=${l(`steam_link_modal.code_placeholder`)}
            .value=${this.codeDraft}
            @input=${e=>this.handleCodeInput(e)}
            @keydown=${e=>{e.key===`Enter`&&this.handleCodeSubmit()}}
          />
          ${this.codeError?_`<p class="text-red-400 text-sm text-center">
                  ${this.codeError}
                </p>`:null}
          <div class="flex gap-3">
            <button
              class="steam-link-cancel-btn ${w} bg-white/5 text-white/60 border border-white/10 hover:bg-white/10 hover:text-white/80"
              @click=${()=>this.close()}
            >
              ${l(`common.cancel`)}
            </button>
            <button
              class="steam-link-code-submit-btn ${w} bg-malibu-blue text-white hover:bg-aquarius"
              @click=${()=>this.handleCodeSubmit()}
            >
              ${l(`steam_link_modal.code_submit`)}
            </button>
          </div>
        </div>
      `;let e=this.loadState===`ready`,t=e?this.username??``:`…`,n=e&&this.personaName===null?l(`steam_link_modal.confirm_prompt_no_persona`,{username:t}):l(`steam_link_modal.confirm_prompt`,{persona:e?this.personaName:`…`,username:t}),r=!e||this.redeemState===`redeeming`,i=this.redeemState===`redeeming`?l(`steam_link_modal.linking`):l(`steam_link_modal.confirm`);return _`
      <div class="flex flex-col gap-6 p-6">
        <p class="text-white text-lg font-medium text-center">${n}</p>
        ${this.redeemState===`failed`?_`<p class="text-red-400 text-sm text-center">
                ${C(this.failureReason,this.retryAfterSeconds)}
              </p>`:null}
        <div class="flex gap-3">
          <button
            class="steam-link-cancel-btn ${w} bg-white/5 text-white/60 border border-white/10 hover:bg-white/10 hover:text-white/80"
            ?disabled=${this.redeemState===`redeeming`}
            @click=${()=>this.close()}
          >
            ${l(`common.cancel`)}
          </button>
          <button
            class="steam-link-confirm-btn ${w} bg-malibu-blue text-white hover:bg-aquarius"
            ?disabled=${r}
            @click=${()=>this.handleConfirm()}
          >
            ${i}
          </button>
        </div>
      </div>
    `}};T=v=p([i(`steam-link-modal`)],T);export{T as SteamLinkModal};