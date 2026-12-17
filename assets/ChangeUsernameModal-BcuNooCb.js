import{Ao as e,Js as t,So as n,To as r,W as i,_o as a,bo as o,ds as s,fo as c,ho as l,ko as u,ml as d,mo as f,os as p,po as m,vo as h,yo as g}from"./index-B8Thjv12.js";import{t as _}from"./ProfileMenuModal-z1lW089K.js";var v=class extends o{constructor(...e){super(...e),this.draft=``,this.busy=!1,this.error=``}createRenderRoot(){return this}willUpdate(e){e.has(`player`)&&(this.draft=this.player?.usernameBase??``,this.error=``,this.draft===``&&!this.player?.username&&this.seedFromPersona())}async seedFromPersona(){let e=await c.getUser().then(e=>e?.name??null).catch(()=>null),t=u(e);t!==null&&this.draft===``&&(this.player?.usernameBase||this.player?.username||(this.draft=t))}cooldownEnd(){let e=this.player.nextUsernameChangeAt;if(!e)return null;let t=new Date(e);return t.getTime()>Date.now()?t:null}isTemporary(){let e=this.player.usernameStatus;return(e===`premium`||e===`indefinite`)&&d(this.player.usernameBase)}formatDate(e){return e.toLocaleDateString(void 0,{year:`numeric`,month:`short`,day:`numeric`})}handleInput(t){this.draft=t.target.value;let n=this.draft.trim();if(n.length===0){this.error=``;return}let r=e(n);this.error=r.isValid?``:r.error??``}async handleSave(){if(this.busy)return;let n=this.draft.trim(),r=e(n);if(!r.isValid){this.error=r.error??``;return}let i=this.player.usernameBase,a=[s(`account_modal.username_confirm_body`)];i!=null&&(n.toLowerCase()===i.toLowerCase()&&a.push(s(`account_modal.username_confirm_case_only`)),this.player.usernameStatus===`claimed`&&a.push(s(`account_modal.username_confirm_abandon`,{name:i}))),await f(a.join(` `),{heading:s(`account_modal.username_confirm_heading`),variant:`warning`,confirmText:s(`account_modal.username_confirm_button`)})&&(this.busy=!0,await this.finishSave(n,await t(n),!1))}async finishSave(e,n,r){if(n.ok)r||await this.warnBareClaimUnavailable(e,n.data),p(s(`account_modal.username_saved`)),history.replaceState(history.state,``,window.location.pathname+window.location.search),window.location.reload();else if(n.code===`bare_taken`&&!r){if(!await f(s(`account_modal.username_bare_taken_body`,{requested:n.base}),{heading:s(`account_modal.username_bare_taken_heading`),variant:`warning`,confirmText:s(`account_modal.username_bare_taken_confirm`)})){this.busy=!1;return}await this.finishSave(e,await t(e,{acceptSuffixed:!0}),!0)}else this.busy=!1,this.error=this.errorMessage(n)}async warnBareClaimUnavailable(e,t){if(t.bareClaim!==`unavailable`)return;let n=t.nextUsernameChangeAt;await m(n===null?s(`account_modal.username_bare_unavailable_no_date`,{requested:e,name:t.username}):s(`account_modal.username_bare_unavailable`,{requested:e,name:t.username,date:this.formatDate(new Date(n))}))}errorMessage(e){switch(e.code){case`profane`:return s(`account_modal.username_error_profane`);case`taken`:case`bare_taken`:return s(`account_modal.username_error_taken`);case`cooldown`:return e.retryAfterSeconds===null?s(`account_modal.username_error_failed`):s(`account_modal.username_error_cooldown`,{days:Math.max(1,Math.ceil(e.retryAfterSeconds/86400))});case`invalid`:return e.message??s(`account_modal.username_error_failed`);default:return s(`account_modal.username_error_failed`)}}renderNotices(){if(this.isTemporary())return this.renderNotice(s(`account_modal.username_temporary_notice`));let e=this.player.usernameClaimExpiresAt;return this.player.usernameStatus===`claimed`&&e?this.renderNotice(s(`account_modal.username_grace_warning`,{name:this.player.usernameBase??``,date:this.formatDate(new Date(e))})):n}renderNotice(e){return r`
      <div
        class="flex items-start gap-2.5 px-3 py-2.5 rounded-lg border border-amber-500/40 bg-amber-500/10 text-amber-200 text-sm"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="w-4 h-4 shrink-0 mt-0.5"
          aria-hidden="true"
        >
          <path
            d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"
          />
          <line x1="12" y1="9" x2="12" y2="13" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
        <span>${e}</span>
      </div>
    `}renderCooldownPill(e){let t=`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider border shrink-0`;return e===null?r`<span
        class="${t} bg-green-500/10 border-green-500/30 text-green-300"
      >
        <span class="w-1.5 h-1.5 rounded-full bg-green-400"></span>
        ${s(`account_modal.username_change_ready`)}
      </span>`:r`<span
      class="${t} bg-amber-500/10 border-amber-500/30 text-amber-300"
    >
      <span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
      ${s(`account_modal.username_locked_until`,{date:this.formatDate(e)})}
    </span>`}render(){if(!this.player||this.player.usernameStatus===void 0)return n;let e=this.cooldownEnd(),t=e!==null,a=this.draft.trim(),o=!t&&!this.busy&&a.length>=3&&this.error===``;return r`
      <div class="flex flex-col gap-4">
        <div
          class="rounded-xl border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.02] p-5 flex flex-col gap-4"
        >
          <div class="flex items-start justify-between gap-3 flex-wrap">
            <div class="flex flex-col gap-1 min-w-0">
              <span
                class="text-[10px] uppercase tracking-widest text-white/40 font-bold"
              >
                ${s(`account_modal.username_current_label`)}
              </span>
              ${this.player.username?r`<div
                      class="text-xl font-bold text-white leading-tight break-all"
                    >
                      ${i(this.player.username,`text-white`)}
                    </div>`:r`<div class="text-sm text-white/50">
                      ${s(`account_modal.username_not_set`)}
                    </div>`}
            </div>
            ${this.renderCooldownPill(e)}
          </div>
          ${this.renderNotices()}

          <div class="border-t border-white/10 pt-4 flex flex-col gap-2">
            <label
              for="username-panel-input"
              class="text-[10px] uppercase tracking-widest text-white/40 font-bold"
            >
              ${s(`account_modal.username_new_label`)}
            </label>
            <input
              id="username-panel-input"
              type="text"
              .value=${this.draft}
              @input=${this.handleInput}
              @keydown=${e=>{e.key===`Enter`&&o&&this.handleSave()}}
              placeholder=${s(`account_modal.username_placeholder`)}
              maxlength=${20}
              ?disabled=${t||this.busy}
              class="w-full px-4 py-3 bg-white/5 border rounded-xl text-white placeholder-white/20 focus:outline-none focus:ring-2 transition-all font-medium hover:bg-white/10 disabled:opacity-50 disabled:hover:bg-white/5 ${this.error?`border-red-500/50 focus:ring-red-500/40 focus:border-red-500/50`:`border-white/10 focus:ring-malibu-blue/50 focus:border-malibu-blue/50`}"
            />
            <div class="flex items-start justify-between gap-3 min-h-[1.25rem]">
              <span class="text-sm text-red-400">${this.error}</span>
              <span
                class="text-xs text-white/30 tabular-nums shrink-0 leading-5"
              >
                ${a.length}/${20}
              </span>
            </div>
            <o-button
              variant="primary"
              width="block"
              size="md"
              translationKey="account_modal.username_save"
              .disable=${!o}
              @click=${this.handleSave}
            ></o-button>
          </div>
        </div>
      </div>
    `}};l([h({attribute:!1})],v.prototype,`player`,void 0),l([a()],v.prototype,`draft`,void 0),l([a()],v.prototype,`busy`,void 0),l([a()],v.prototype,`error`,void 0),v=l([g(`username-panel`)],v);var y=class extends _{constructor(...e){super(...e),this.routerName=`change-username`,this.titleKey=`change_username_modal.title`}renderSignedIn(e){let t=e.player;return t.usernameStatus===void 0?r`
        <div class="p-6">
          <div
            class="bg-white/5 rounded-xl border border-white/10 p-8 text-center"
          >
            <p class="text-white/60 text-sm">
              ${s(`change_username_modal.unavailable`)}
            </p>
          </div>
        </div>
      `:r`
      <div class="custom-scrollbar mr-1">
        <div class="p-6">
          <username-panel .player=${t}></username-panel>
        </div>
      </div>
    `}};y=l([g(`change-username-modal`)],y);export{y as ChangeUsernameModal};