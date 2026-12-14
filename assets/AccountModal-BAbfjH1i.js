const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./PrestigeFlow-0FvSov8v.js","./index-B8Thjv12.js","./rolldown-runtime-DRW34idl.js","./vendor-C9ox6zgW.js","./index-CJj5pQrC.css","./MomentShare-5etmtD1J.js","./CapIcon-CDP9Du-J.js","./Ceremony-BgwcB2wB.js","./PlayerProfileModal-BqxvqFWr.js","./LeaderboardTribeTable-BW0EhLtA.js","./CopyButton-BtGb46GS.js","./LeaderboardModal-FZWOLNf4.js","./ProgressionAccount-DaDasCpZ.js","./OfstatsCredit-bl2U1rQL.js","./CurrencyDisplay-C3EEsOmV.js","./PlutoniumIcon-CBsNxUF4.js","./GameStatsModal-BbE_ptC6.js","./Format-Dhp90E0J.js","./SignedOutNotice-BXEb7G9V.js","./ProfileIdentity-wRcV8LIp.js","./RewardClaims-CRNacUfr.js","./CosmeticPreview-Cl_co8Mz.js","./ProfileShare-D5NpyaJS.js"])))=>i.map(i=>d[i]);
import{$ as e,Al as t,Ci as n,Ct as r,Dc as i,Do as a,Dr as o,Es as s,G as c,J as l,Ja as ee,Jc as u,K as te,Kc as d,Lo as ne,Mc as re,Na as f,Nc as p,Oc as m,Pn as ie,Q as ae,Qa as oe,Rs as h,So as g,St as se,Tl as ce,To as _,Us as le,Vn as ue,Vo as de,X as v,Y as y,Z as b,_o as x,ao as fe,as as S,ba as pe,bo as C,cr as me,ds as w,dt as he,fo as ge,ho as T,io as _e,ki as ve,ks as ye,lo as be,mo as xe,mr as Se,nt as Ce,oo as we,po as E,q as D,qa as O,ro as k,so as Te,sr as Ee,va as De,vo as A,wo as Oe,yi as ke,yo as j,ys as Ae,zl as je,zn as M,zs as N}from"./index-B8Thjv12.js";import{t as Me}from"./PlayerCard-B_mezEVO.js";import{i as Ne}from"./ProfileIdentity-wRcV8LIp.js";import{c as P,l as F,r as I}from"./PlayerProfileModal-BqxvqFWr.js";import"./CopyButton-BtGb46GS.js";import"./CurrencyDisplay-C3EEsOmV.js";import"./Difficulties-BlgWebld.js";import{n as Pe,t as Fe}from"./LinkResult-B1W1tVuq.js";import"./RewardsPanel-DL_dqc1L.js";import"./GameStatsModal-BbE_ptC6.js";var Ie=`https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/1/en_US/appleid.auth.js`,Le={"openfront.io":`io.openfront.web`,"openfront.dev":`io.openfront.web.staging`};function Re(){if(re())return null;let e=window.location.hostname,t=Le[e];return t===void 0||window.location.origin!==`https://${e}`||u.jwtAudience()!==e?null:t}var L=null;function R(){return window.AppleID?Promise.resolve():(L??=new Promise((e,t)=>{let n=document.createElement(`script`);n.src=Ie,n.async=!0,n.onload=()=>e(),n.onerror=()=>{L=null,n.remove(),t(Error(`Failed to load Sign in with Apple`))},document.head.appendChild(n)}),L)}var ze=new Set([`popup_closed_by_user`,`user_cancelled_authorize`]);async function Be(e){try{await R();let t=window.AppleID;if(!t)return{status:`failed`};t.auth.init({clientId:e,scope:`email`,redirectURI:`https://${u.jwtAudience()}/`,usePopup:!0});let n=await t.auth.signIn();return{status:`ok`,code:n.authorization.code,hiddenEmail:z(n.authorization.id_token),firstTime:n.user!==void 0}}catch(e){let t=e?.error;return typeof t==`string`&&ze.has(t)?{status:`cancelled`}:(console.warn(`Sign in with Apple failed`,e),{status:`failed`})}}function z(e){try{let t=je(e).is_private_email;return t===!0||t===`true`}catch{return!1}}function B(){let e=i();if(e!==null)return{client:`ios`,signIn:async()=>{let t=await e();return t.status===`ok`?{status:`ok`,code:t.authorizationCode,hiddenEmail:t.idToken!==void 0&&z(t.idToken),firstTime:t.firstTime}:t.status===`cancelled`?{status:`cancelled`}:{status:`failed`}}};let t=Re();return t===null?null:{client:`web`,signIn:()=>Be(t)}}function V(){return B()!==null}async function H(e){return(await e.json().catch(()=>null))?.reason}async function Ve(){let e=B();if(e===null)return;let t=await e.signIn();if(t.status!==`cancelled`){if(t.status===`failed`)E(w(`account_modal.apple_sign_in_failed`));else try{let n=await fetch(`${d()}/auth/apple`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({code:t.code,client:e.client}),credentials:`include`});if(n.ok){t.hiddenEmail&&t.firstTime&&await E(w(`account_modal.apple_hidden_email_new_account`)),window.location.reload();return}console.error(`Apple sign-in failed`,n.status);let r=n.status===409&&await H(n)===`email_exists`;E(w(r?`account_modal.login_email_exists`:`account_modal.apple_sign_in_failed`))}catch(e){console.warn(`Apple sign-in failed`,e),E(w(`account_modal.apple_sign_in_failed`))}}}async function He(){let e=B();if(e===null)return!1;let t=await ee();if(t===``)return!1;let n=await e.signIn();if(n.status===`cancelled`)return!0;if(n.status===`failed`)return E(w(`account_modal.link_apple_error`)),!0;try{let r=await fetch(`${d()}/auth/apple/link`,{method:`POST`,headers:{Authorization:t,"Content-Type":`application/json`},body:JSON.stringify({code:n.code,client:e.client})});if(r.ok){let e=new URLSearchParams(window.location.hash.slice(1));return e.set(`link`,`apple`),history.replaceState(null,``,`#${e}`),window.location.reload(),!0}console.error(`Apple link failed`,r.status);let i=r.status===409&&await H(r)===`already_linked`;E(w(i?`account_modal.link_apple_already_linked`:`account_modal.link_apple_error`))}catch(e){console.warn(`Apple link failed`,e),E(w(`account_modal.link_apple_error`))}return!0}var U=class extends C{constructor(...e){super(...e),this._data=null}createRenderRoot(){return this}get data(){return this._data}set data(e){this._data=e,this.requestUpdate()}get avatarUrl(){let e=this._data;return e?de(e):null}get discordDisplayName(){return this._data?.username??``}render(){let e=`https://cdn.discordapp.com/embed/avatars/0.png`,t=this.avatarUrl??e;return _`
      <div class="flex items-center gap-2">
        ${this._data?_`
                <div class="p-[3px] rounded-full bg-gray-500">
                  <img
                    class="w-12 h-12 rounded-full block"
                    src="${t}"
                    alt="${w(`discord_user_header.avatar_alt`)}"
                    @error=${t=>{t.target.src=e}}
                  />
                </div>
              `:null}
        <span class="font-semibold text-white">${this.discordDisplayName}</span>
      </div>
    `}};T([x()],U.prototype,`_data`,void 0),T([A({attribute:!1})],U.prototype,`data`,null),U=T([j(`discord-user-header`)],U);var W=class extends C{constructor(...e){super(...e),this._data=null,this._avatarError=!1}createRenderRoot(){return this}get data(){return this._data}set data(e){this._data=e,this._avatarError=!1,this.requestUpdate()}render(){if(!this._data)return _``;let e=this._data.personaName?.trim()?this._data.personaName:w(`steam_user_header.default_name`),t=this._data.avatarUrl;return _`
      <div class="flex items-center gap-2">
        ${t&&!this._avatarError?_`
                <div class="p-[3px] rounded-full bg-gray-500">
                  <img
                    class="w-12 h-12 rounded-full block"
                    src="${t}"
                    alt="${w(`steam_user_header.avatar_alt`)}"
                    @error=${()=>{this._avatarError=!0}}
                  />
                </div>
              `:null}
        <span class="font-semibold text-white">${e}</span>
      </div>
    `}};T([x()],W.prototype,`_data`,void 0),T([x()],W.prototype,`_avatarError`,void 0),T([A({attribute:!1})],W.prototype,`data`,null),W=T([j(`steam-user-header`)],W);var G=class extends C{constructor(...e){super(...e),this.creator=void 0,this.draft=``,this.busy=!1,this.error=``,this.armed=null}createRenderRoot(){return this}willUpdate(e){if(e.has(`creator`)||e.has(`prefillCode`)){if(this.creator||this.prefillCode===void 0)this.draft=this.creator?``:this.prefillCode??``,this.error=``;else{let e=n(this.prefillCode);this.draft=e??this.prefillCode,this.error=e===null?w(`creator_code.errors.invalid`):``}this.armed=null}}cooldownEnd(){if(!this.creator)return null;let e=this.creator.canChangeAt;if(!e)return null;let t=new Date(e);return t.getTime()>Date.now()?t:null}daysUntil(e){return Math.max(1,Math.ceil((e.getTime()-Date.now())/864e5))}formatDate(e){return e.toLocaleDateString(void 0,{year:`numeric`,month:`short`,day:`numeric`})}handleInput(e){this.draft=e.target.value,this.armed=null;let t=this.draft.trim();this.error=t.length===0?``:n(t)===null?w(`creator_code.errors.invalid`):``}async handleSet(){if(this.busy||this.cooldownEnd()!==null)return;let e=n(this.draft);if(e===null){this.error=w(`creator_code.errors.invalid`);return}if(this.armed!==`set`){this.armed=`set`;return}this.armed=null,this.busy=!0;let t=await le(e);t.ok?(await this.refreshAfterChange(),this.busy=!1):(this.busy=!1,this.error=this.errorMessage(t))}async handleUnsupport(){if(this.busy)return;if(this.armed!==`unsupport`){this.armed=`unsupport`;return}this.armed=null,this.busy=!0;let e=await Ae();e.ok?(await this.refreshAfterChange(),this.busy=!1):(this.busy=!1,this.error=w(e.code===`rate_limited`?`creator_code.errors.rate_limited`:`creator_code.errors.failed`))}async refreshAfterChange(){let e=await h();e!==!1&&this.dispatchEvent(new CustomEvent(`creator-changed`,{detail:{creator:e.player.creator??null},bubbles:!0,composed:!0}))}errorMessage(e){switch(e.code){case`invalid`:return w(`creator_code.errors.invalid`);case`not_found`:return w(`creator_code.errors.not_found`);case`self_referral`:return w(`creator_code.errors.self_referral`);case`rate_limited`:return w(`creator_code.errors.rate_limited`);case`cooldown`:return e.retryAfterSeconds===null?w(`creator_code.errors.cooldown`):w(`creator_code.cooldown_days`,{days:Math.max(1,Math.ceil(e.retryAfterSeconds/86400))});default:return w(`creator_code.errors.failed`)}}renderStatus(e,t){return _`
      <div class="flex flex-col gap-1">
        <div class="text-xl font-bold text-white leading-tight break-all">
          ${w(`creator_code.supporting`,{name:e.displayName,code:e.code})}
        </div>
        <div class="text-xs text-white/50">
          ${w(`creator_code.since`,{date:this.formatDate(new Date(e.sinceAt))})}
        </div>
        ${t?_`<div class="text-xs text-amber-300">
                ${w(`creator_code.cooldown_days`,{days:this.daysUntil(this.cooldownEnd())})}
              </div>`:g}
      </div>
    `}render(){if(this.creator===void 0)return g;let e=this.cooldownEnd()!==null,t=n(this.draft),r=!e&&!this.busy&&t!==null,i=this.armed===`set`,a=this.armed===`unsupport`;return _`
      <div
        class="rounded-xl border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.02] p-5 flex flex-col gap-4"
      >
        <div class="flex flex-col gap-1">
          <span
            class="text-[10px] uppercase tracking-widest text-white/40 font-bold"
          >
            ${w(`creator_code.title`)}
          </span>
          ${this.creator?this.renderStatus(this.creator,e):g}
        </div>

        <div
          class="${this.creator?`border-t border-white/10 pt-4`:``} flex flex-col gap-2"
        >
          <label
            for="creator-code-panel-input"
            class="text-[10px] uppercase tracking-widest text-white/40 font-bold"
          >
            ${w(`creator_code.input_label`)}
          </label>
          <div data-creator-code-row class="flex items-stretch gap-2">
            <input
              id="creator-code-panel-input"
              type="text"
              .value=${this.draft}
              @input=${this.handleInput}
              @keydown=${e=>{e.key===`Enter`&&r&&this.handleSet()}}
              placeholder=${w(`creator_code.input_placeholder`)}
              ?disabled=${e||this.busy}
              class="w-full px-4 py-3 bg-white/5 border rounded-xl text-white placeholder-white/20 focus:outline-none focus:ring-2 transition-all font-medium hover:bg-white/10 disabled:opacity-50 disabled:hover:bg-white/5 ${this.error?`border-red-500/50 focus:ring-red-500/40 focus:border-red-500/50`:`border-white/10 focus:ring-malibu-blue/50 focus:border-malibu-blue/50`}"
            />
            <o-button
              variant=${i?`warning`:`primary`}
              width="auto"
              size="md"
              translationKey=${i?`creator_code.confirm_lock`:this.creator?`creator_code.change`:`creator_code.support`}
              .disable=${!r}
              @click=${this.handleSet}
            ></o-button>
          </div>
          <div class="text-sm text-red-400 min-h-[1.25rem]">${this.error}</div>
        </div>

        ${this.creator?_`<o-button
                class="self-start"
                variant=${a?`warning`:`dangerLink`}
                width="auto"
                size="sm"
                translationKey=${a?`creator_code.confirm_unsupport`:`creator_code.unsupport`}
                .disable=${this.busy}
                @click=${this.handleUnsupport}
              ></o-button>`:g}
      </div>
    `}};T([A({attribute:!1})],G.prototype,`creator`,void 0),T([A({attribute:!1})],G.prototype,`prefillCode`,void 0),T([x()],G.prototype,`draft`,void 0),T([x()],G.prototype,`busy`,void 0),T([x()],G.prototype,`error`,void 0),T([x()],G.prototype,`armed`,void 0),G=T([j(`creator-code-panel`)],G);var Ue=`M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z`,K=e=>_`
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    class=${e}
    aria-hidden="true"
  >
    ${Oe`<path d=${Ue}></path>`}
  </svg>
`,q=(e,t,n=`small`)=>_`
  <button
    @click=${e}
    class="w-full px-6 ${n===`large`?`py-4`:`py-3`} text-white bg-black hover:bg-[#1a1a1a] border border-white/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white transition-colors duration-200 flex items-center justify-center gap-3 shadow-lg"
  >
    ${K(n===`large`?`w-6 h-6 shrink-0`:`w-5 h-5 shrink-0`)}
    <span class="font-bold tracking-wide">${w(t)}</span>
  </button>
`,J=20;function Y(e){if(!/^https?:\/\//i.test(e))return e;let t;try{t=new URL(e)}catch{return e}let n=se(t.pathname);if(n!==null)return n;let r=new URLSearchParams(t.hash.replace(/^#/,``)).get(`publicID`);return r===null||r===``?e:r}var X=class extends C{constructor(...e){super(...e),this.myPublicId=``,this.loading=!0,this.actionPending=!1,this.friends=[],this.friendsTotal=0,this.friendsPage=0,this.incoming=[],this.outgoing=[],this.addInput=``,this.requestsSeq=0,this.handleRequestsUpdated=e=>{let t=e.detail;t.seq<=this.requestsSeq||(this.requestsSeq=t.seq,this.incoming=t.incoming,this.outgoing=t.outgoing)}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),document.addEventListener(c,this.handleRequestsUpdated),this.loadAll()}disconnectedCallback(){document.removeEventListener(c,this.handleRequestsUpdated),super.disconnectedCallback()}async loadAll(){this.loading=!0;try{let e=o(),t=v(),[n,r]=await Promise.all([l(),y(1,J)]);if(await this.resyncIfAccountChanged(e))return;n&&b(n,t),r&&(this.friends=r.results,this.friendsTotal=r.total,this.friendsPage=r.page)}finally{this.loading=!1}}async resyncIfAccountChanged(e){return e!==o()&&(await this.loadAll(),!0)}async loadMore(){if(!this.actionPending){this.actionPending=!0;try{let e=await y(this.friendsPage+1,J);if(!e){S(w(`friends.load_failed`),`red`);return}this.friends=[...this.friends,...e.results],this.friendsPage=e.page,this.friendsTotal=e.total}finally{this.actionPending=!1}}}async refreshFriends(){let e=Math.max(1,this.friendsPage),t=[],n=this.friendsTotal,r=0;for(let i=1;i<=e;i++){let e=await y(i,J);if(!e)return;if(t.push(...e.results),n=e.total,r=e.page,e.results.length<J)break}this.friends=t,this.friendsTotal=n,this.friendsPage=r}async handleSend(){let t=Y(this.addInput.trim()).trim().replace(/\s*#\s*/g,`.`);if(t){if(t===this.myPublicId)S(w(`friends.cannot_friend_self`),`red`);else if(!this.actionPending){this.actionPending=!0;try{let n=await e(t);if(typeof n==`string`){S(w(this.errorKey(n)),`red`);return}if(this.addInput=``,n.status===`accepted`)S(w(`friends.request_auto_accepted`),`green`),await this.loadAll();else{S(w(`friends.request_sent`),`green`);let e=o(),t=v(),n=await l();if(await this.resyncIfAccountChanged(e))return;n&&b(n,t)}}finally{this.actionPending=!1}}}}async handleAccept(e){if(!this.actionPending){this.actionPending=!0;try{let t=o(),n=await te(e);if(await this.resyncIfAccountChanged(t))return;if(n!==!0){S(w(this.errorKey(n)),`red`);return}this.incoming=this.incoming.filter(t=>t.publicId!==e),b({incoming:this.incoming,outgoing:this.outgoing},v()),this.friends=[{publicId:e,createdAt:new Date().toISOString()},...this.friends],this.friendsTotal++,S(w(`friends.request_accepted`),`green`),await this.refreshFriends()}finally{this.actionPending=!1}}}async handleDenyOrWithdraw(e,t){if(!this.actionPending){this.actionPending=!0;try{let n=o(),r=await D(e);if(await this.resyncIfAccountChanged(n))return;if(r!==!0){S(w(this.errorKey(r)),`red`);return}t===`incoming`?(this.incoming=this.incoming.filter(t=>t.publicId!==e),b({incoming:this.incoming,outgoing:this.outgoing},v()),S(w(`friends.request_denied`),`green`)):(this.outgoing=this.outgoing.filter(t=>t.publicId!==e),b({incoming:this.incoming,outgoing:this.outgoing},v()),S(w(`friends.request_withdrawn`),`green`))}finally{this.actionPending=!1}}}async handleRemove(e){if(!this.actionPending&&await xe(w(`friends.confirm_remove`,{publicId:e}))){this.actionPending=!0;try{let t=await ae(e);if(t!==!0){S(w(this.errorKey(t)),`red`);return}this.friends=this.friends.filter(t=>t.publicId!==e),this.friendsTotal=Math.max(0,this.friendsTotal-1),S(w(`friends.friend_removed`),`green`),await this.refreshFriends()}finally{this.actionPending=!1}}}errorKey(e){switch(e){case`not_found`:return`friends.error_not_found`;case`conflict`:return`friends.error_conflict`;case`bad_request`:return`friends.error_bad_request`;default:return`common.error_generic`}}formatDate(e){return new Date(e).toLocaleDateString()}render(){return this.loading?_`
        <div class="flex items-center justify-center p-12">
          <div
            class="w-10 h-10 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin"
          ></div>
        </div>
      `:_`
      <div class="flex flex-col gap-6">
        ${this.renderTeamInfo()} ${this.renderAddSection()}
        ${this.renderRequestsSection()} ${this.renderFriendsSection()}
      </div>
    `}renderTeamInfo(){return _`
      <div
        class="bg-blue-500/10 border border-blue-500/30 rounded-xl p-3 flex items-center gap-3"
      >
        <span class="text-blue-400 text-lg shrink-0">🛡️</span>
        <p class="text-sm text-white/80">
          ${w(`friends.team_info`)}
        </p>
      </div>
    `}renderAddSection(){return _`
      <div class="bg-white/5 rounded-xl border border-white/10 p-6">
        <h3 class="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <span class="text-blue-400">➕</span>
          ${w(`friends.add_friend`)}
        </h3>
        <div class="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            .value=${this.addInput}
            @input=${e=>this.addInput=Y(e.target.value)}
            @keydown=${e=>{e.key===`Enter`&&this.handleSend()}}
            class="flex-1 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-malibu-blue/50 focus:border-malibu-blue/50 transition-all font-mono text-sm"
            placeholder=${w(`friends.public_id_placeholder`)}
            maxlength="200"
            ?disabled=${this.actionPending}
          />
          <button
            @click=${()=>void this.handleSend()}
            ?disabled=${this.actionPending||this.addInput.trim().length===0}
            class="px-4 py-2 text-sm font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors disabled:opacity-50 disabled:pointer-events-none"
          >
            ${w(`friends.send_request`)}
          </button>
        </div>
      </div>
    `}renderRequestsSection(){return this.incoming.length===0&&this.outgoing.length===0?``:_`
      <div class="bg-white/5 rounded-xl border border-white/10 p-6">
        <h3 class="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <span class="text-blue-400">✉️</span>
          ${w(`friends.pending_requests`)}
        </h3>
        ${this.incoming.length>0?_`
                <div
                  class="text-[10px] font-bold uppercase tracking-wider text-white/40 mb-2"
                >
                  ${w(`friends.incoming`)}
                </div>
                <div class="space-y-2 mb-4">
                  ${this.incoming.map(e=>this.renderRequestRow(e,`incoming`))}
                </div>
              `:``}
        ${this.outgoing.length>0?_`
                <div
                  class="text-[10px] font-bold uppercase tracking-wider text-white/40 mb-2"
                >
                  ${w(`friends.outgoing`)}
                </div>
                <div class="space-y-2">
                  ${this.outgoing.map(e=>this.renderRequestRow(e,`outgoing`))}
                </div>
              `:``}
      </div>
    `}renderRequestRow(e,t){return _`
      <div
        class="flex items-center gap-3 bg-white/5 rounded-lg border border-white/10 p-3"
      >
        <div class="flex-1 min-w-0">
          ${P(this,e.username,e.publicId)}
          <div class="text-white/30 text-[10px] mt-0.5">
            ${this.formatDate(e.createdAt)}
          </div>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          ${t===`incoming`?_`
                  <button
                    @click=${()=>void this.handleAccept(e.publicId)}
                    ?disabled=${this.actionPending}
                    class="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-lg bg-green-500/20 text-green-400 border border-green-500/30 hover:bg-green-500/30 transition-all disabled:opacity-50 disabled:pointer-events-none"
                  >
                    ${w(`friends.accept`)}
                  </button>
                  <button
                    @click=${()=>void this.handleDenyOrWithdraw(e.publicId,`incoming`)}
                    ?disabled=${this.actionPending}
                    class="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-lg bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30 transition-all disabled:opacity-50 disabled:pointer-events-none"
                  >
                    ${w(`friends.deny`)}
                  </button>
                `:_`
                  <button
                    @click=${()=>void this.handleDenyOrWithdraw(e.publicId,`outgoing`)}
                    ?disabled=${this.actionPending}
                    class="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-lg bg-white/10 text-white/70 border border-white/10 hover:bg-white/20 transition-all disabled:opacity-50 disabled:pointer-events-none"
                  >
                    ${w(`friends.withdraw`)}
                  </button>
                `}
        </div>
      </div>
    `}renderFriendsSection(){if(this.friendsTotal===0)return _`
        <div
          class="bg-white/5 rounded-xl border border-white/10 p-12 flex flex-col items-center justify-center text-center"
        >
          <div class="text-4xl mb-3">👥</div>
          <p class="text-white/60 text-sm">
            ${w(`friends.no_friends`)}
          </p>
        </div>
      `;let e=this.friends.length<this.friendsTotal;return _`
      <div class="bg-white/5 rounded-xl border border-white/10 p-6">
        <h3 class="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <span class="text-blue-400">👥</span>
          ${w(`friends.your_friends`)}
          <span class="text-xs text-white/40 font-medium">
            (${this.friendsTotal})
          </span>
        </h3>
        <div class="space-y-2">
          ${this.friends.map(e=>_`
              <div
                class="flex items-center gap-3 bg-white/5 rounded-lg border border-white/10 p-3"
              >
                <div class="flex-1 min-w-0">
                  ${P(this,e.username,e.publicId)}
                  <div class="text-white/30 text-[10px] mt-0.5">
                    ${w(`friends.friends_since`,{date:this.formatDate(e.createdAt)})}
                  </div>
                </div>
                <button
                  @click=${()=>void this.handleRemove(e.publicId)}
                  ?disabled=${this.actionPending}
                  class="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-lg bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30 transition-all disabled:opacity-50 disabled:pointer-events-none shrink-0"
                >
                  ${w(`friends.remove`)}
                </button>
              </div>
            `)}
        </div>
        ${e?_`
                <div class="flex justify-center mt-4">
                  <button
                    @click=${()=>void this.loadMore()}
                    ?disabled=${this.actionPending}
                    class="px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg bg-white/10 text-white/80 border border-white/10 hover:bg-white/20 transition-all disabled:opacity-50 disabled:pointer-events-none"
                  >
                    ${w(`friends.load_more`)}
                  </button>
                </div>
              `:``}
      </div>
    `}};T([A({type:String})],X.prototype,`myPublicId`,void 0),T([x()],X.prototype,`loading`,void 0),T([x()],X.prototype,`actionPending`,void 0),T([x()],X.prototype,`friends`,void 0),T([x()],X.prototype,`friendsTotal`,void 0),T([x()],X.prototype,`friendsPage`,void 0),T([x()],X.prototype,`incoming`,void 0),T([x()],X.prototype,`outgoing`,void 0),T([x()],X.prototype,`addInput`,void 0),X=T([j(`friends-list`)],X);var Z=e=>_`
  <svg
    class=${e}
    viewBox="0 0 91.05 91.21"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      d="M45.45,0C21.49,0,1.87,18.47,0,41.95l24.44,10.11c2.07-1.42,4.57-2.24,7.27-2.24,.24,0,.48,0,.72,.02l10.87-15.76c0-.07,0-.15,0-.22,0-9.48,7.72-17.2,17.2-17.2s17.2,7.72,17.2,17.2-7.72,17.2-17.2,17.2c-.13,0-.26,0-.39,0l-15.5,11.06c0,.2,.01,.41,.01,.61,0,7.12-5.79,12.91-12.91,12.91-6.25,0-11.47-4.46-12.66-10.37L1.57,58.03c5.41,19.14,23,33.18,43.88,33.18,25.19,0,45.6-20.42,45.6-45.6S70.63,0,45.45,0Z"
    />
    <path
      d="M28.58,69.2l-5.6-2.31c.99,2.07,2.71,3.8,4.99,4.75,4.93,2.05,10.61-.29,12.67-5.22,.99-2.39,1-5.02,.01-7.41-.98-2.39-2.84-4.26-5.23-5.25-2.37-.99-4.91-.95-7.14-.11l5.79,2.39c3.64,1.52,5.36,5.69,3.84,9.33-1.51,3.64-5.69,5.36-9.33,3.84Z"
    />
    <path
      d="M71.96,33.85c0-6.32-5.14-11.46-11.46-11.46s-11.46,5.14-11.46,11.46,5.14,11.46,11.46,11.46,11.46-5.14,11.46-11.46Zm-20.05-.02c0-4.75,3.86-8.61,8.61-8.61s8.61,3.85,8.61,8.61-3.85,8.61-8.61,8.61-8.61-3.85-8.61-8.61Z"
    />
  </svg>
`,We=(e,t=`account_modal.link_steam`)=>_`
  <button
    @click=${e}
    class="w-full px-6 py-3 text-white bg-[#1b2838] hover:bg-[#2a475e] border border-[#66c0f4]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#66c0f4] transition-colors duration-200 flex items-center justify-center gap-3 shadow-lg"
  >
    ${Z(`w-5 h-5 shrink-0`)}
    <span class="font-bold tracking-wide">${w(t)}</span>
  </button>
`,Ge=[`email_exists`,`deleted`,`error`,`no_account`];function Ke(e){let t=typeof e?.login==`string`?e.login:void 0;if(t===void 0)return;let n=new URLSearchParams(window.location.hash.slice(1));n.delete(`login`);let r=n.toString();return history.replaceState(null,``,r?`#${r}`:window.location.pathname+window.location.search),Ge.includes(t)?t:void 0}var qe={email_exists:`account_modal.login_email_exists`,deleted:`account_modal.login_deleted`,error:`account_modal.login_error`,no_account:`account_modal.login_no_account`},Q=null;function Je(){return Q??=ke(()=>import(`./PrestigeFlow-0FvSov8v.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22]),import.meta.url).catch(e=>{throw Q=null,e}),Q}var Ye=0,$=class extends me{constructor(){super(),this.routerName=`account`,this.email=``,this.isLoadingUser=!1,this.openCount=0,this.loadPrestigeFlow=Je,this.progression=null,this.progressionFor=null,this.progressionLoad=0,this.requestedTab=null,this.portalUser=null,this.ffaGlobalPosition=null,this.userMeResponse=null,this.statsTree=null,this.displayClanTag=null,this.gameHistoryCache=null,this.gamesScrollTop=0,this.restoreGamesScrollAfterOpen=!1,this.cardCosmetics=null,this.cardCosmeticsRequested=!1,this.handleTrackRewardsChanged=e=>{this.handleRewardsChanged(e),this.refreshUserMe().then(()=>this.requestUpdate())},this.handleRewardsChanged=e=>{this.userMeResponse&&(this.userMeResponse.player.rewards=e.detail.rewards,e.detail.currency&&(this.userMeResponse.player.currency=e.detail.currency),this.requestUpdate())},this.handleCreatorChanged=e=>{this.userMeResponse&&(this.userMeResponse.player.creator=e.detail.creator,this.prefillCreatorCode=void 0,this.requestUpdate())},this.handlePrestigeRequest=async()=>{if(!this.userMeResponse?.player?.progress)return;try{await this.loadPrestigeFlow()}catch(e){console.warn(`AccountModal: prestige flow failed to load`,e),await E(w(`prestige.load_failed`));return}let e=this.userMeResponse?.player?.progress;e&&this.querySelector(`prestige-flow`)?.open(e)},this.handlePrestiged=e=>{if(!this.userMeResponse)return;let t=this.userMeResponse.player;t.progress=e.detail.progress;let n=new Set((t.rewards??[]).map(e=>e.id)),r=e.detail.rewards.filter(e=>!n.has(e.id));r.length>0&&(t.rewards=[...t.rewards??[],...r]),this.dropProgression(),this.requestUpdate(),this.refreshUserMe()},this.handlePrestigeStale=async()=>{let e=await this.refreshUserMe();await E(w(e===!1?`prestige.stale_failed`:`prestige.stale`))},this.handleLinkSteam=async()=>{await _e()||await E(w(`account_modal.link_steam_failed`))},this.handleLinkApple=async()=>{await He()||await E(w(`account_modal.link_apple_error`))},this.handleLinkGoogle=async()=>{await k()||await E(w(`account_modal.link_google_failed`))},document.addEventListener(ie,e=>{ue(e).length>0&&this.rereadProgression(),this.requestUpdate()}),document.addEventListener(`userMeResponse`,e=>{this.refreshPortalUser();let t=e;if(t.detail){let e=this.userMeResponse?.player?.publicId;this.userMeResponse=t.detail,this.prefetchPrestigeFlow(),this.userMeResponse?.player?.publicId!==e&&(this.resetPlayerData(),this.requestUpdate())}else this.resetPlayerData(),this.requestUpdate()})}refreshPortalUser(){a.isOnGamePortal()&&a.getUserProfile().then(e=>{this.portalUser=e,this.requestUpdate()})}hasAnyStats(){return this.statsTree?Object.keys(this.statsTree).length>0&&Object.values(this.statsTree).some(e=>e&&Object.keys(e).length>0):!1}renderHeaderSlot(){let e=!!this.userMeResponse?.user,t=this.userMeResponse?.player?.publicId??``;return Ee({title:w(`account_modal.title`),onBack:()=>this.close(),ariaLabel:w(`common.back`),rightContent:e&&!this.isLoadingUser&&t&&a.name()!==`poki`?_`
              <copy-button
                class="shrink-0"
                .copyText=${r(t)}
                .displayText=${w(`player_profile.share`)}
                .showVisibilityToggle=${!1}
              ></copy-button>
            `:void 0})}isLinkedAccount(){return De(this.userMeResponse?.user)||!!this.portalUser&&this.userMeResponse!==null}modalConfig(){return this.isLoadingUser||!this.isLinkedAccount()?{}:{tabs:[{key:`account`,label:w(`account_modal.tab_account`)},{key:`stats`,label:w(`account_modal.tab_stats`)},{key:`games`,label:w(`account_modal.tab_games`)},...this.hasProgress()?[{key:`progression`,label:w(`account_modal.tab_progression`)}]:[],{key:`friends`,label:w(`account_modal.tab_friends`)}]}}hasProgress(){let e=this.userMeResponse?.player;return!!e?.publicId&&!!e.progress}renderBody(e){return this.isLoadingUser?this.renderLoadingSpinner(w(`account_modal.fetching_account`)):this.isLinkedAccount()?_`
      <div class="custom-scrollbar mr-1">
        <div class="p-6">${this.renderTab(e)}</div>
      </div>
      <prestige-flow
        .publicId=${this.userMeResponse?.player?.publicId??``}
        @prestiged=${this.handlePrestiged}
        @prestige-stale=${this.handlePrestigeStale}
      ></prestige-flow>
    `:_`<div class="custom-scrollbar mr-1">
        ${a.isOnGamePortal()?this.renderPortalSignIn():this.renderLoginOptions()}
      </div>`}renderTab(e){switch(e){case`stats`:return this.renderStatsTab();case`games`:return this.renderGamesTab();case`progression`:return this.renderProgressionTab();case`friends`:return this.renderFriendsTab();default:return this.renderAccountTab()}}renderEmailField(){return _`
      <input
        type="email"
        .value=${this.email}
        @input=${this.handleEmailInput}
        placeholder=${w(`account_modal.email_placeholder`)}
        class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-malibu-blue/50 focus:border-malibu-blue/50 transition-all font-medium hover:bg-white/10"
      />
      <o-button
        variant="primary"
        width="block"
        size="md"
        translationKey="account_modal.get_magic_link"
        @click=${this.handleSubmit}
      ></o-button>
    `}renderFriendsTab(){let e=this.userMeResponse?.player?.publicId??``;return _`<friends-list
      .myPublicId=${e}
      @view-profile=${e=>this.openPlayerProfile(e.detail.publicId)}
    ></friends-list>`}openPlayerProfile(e){document.querySelector(`player-profile-modal`)?.openFromAccount(e)}returnToFriends(){this.open({tab:`friends`})}editCard(){window.location.hash=Se}renderAccountTab(){return this.portalUser?this.renderPortalAccount(this.portalUser):_`
      <div class="flex flex-col gap-6">
        ${this.renderAccountHeader()}
        <div
          data-account-panels
          class="grid gap-6 md:grid-cols-2 md:items-start"
        >
          <div class="flex flex-col gap-6">
            <div class="bg-white/5 rounded-xl border border-white/10 p-6">
              <div class="flex flex-col items-center gap-4">
                <div
                  class="text-xs text-white/40 uppercase tracking-widest font-bold border-b border-white/5 pb-2 px-8"
                >
                  ${w(`account_modal.connected_as`)}
                </div>
                <div class="flex items-center gap-8 justify-center flex-wrap">
                  <discord-user-header
                    .data=${this.userMeResponse?.user?.discord??null}
                  ></discord-user-header>
                  ${this.userMeResponse?.user?.steam?_`<steam-user-header
                          .data=${this.userMeResponse.user.steam}
                        ></steam-user-header>`:null}
                  ${this.renderLoggedInAs()}
                </div>
              </div>
            </div>
            ${this.renderRewardsPanel()} ${this.renderDesktopLinkGateAction()}
          </div>
          ${this.renderCreatorCodePanel()}
        </div>
      </div>
    `}headerCosmetics(){return this.cardCosmeticsRequested||(this.cardCosmeticsRequested=!0,ve().then(e=>{this.cardCosmetics=e,this.requestUpdate()}).catch(()=>{})),this.cardCosmetics}renderAccountHeader(){let e=this.userMeResponse?.player;if(!e||!t(e.flares??[]))return _`<div class="flex flex-col gap-1.5">
        ${this.renderProfileCard(`compact`)}
        <button
          type="button"
          data-account-get-card
          class="self-end text-xs font-bold text-sky-300 hover:underline"
          @click=${()=>this.editCard()}
        >
          ${w(`account_modal.get_card_background`)}
        </button>
      </div>`;let n=e.progress&&e.publicId?M(e.publicId,e.progress):null,r=n?.progress??e.progress,i=this.headerCosmetics(),a=e.card??{trackers:[]},o={...a,background:ce(a.background,e.flares??[],e=>i?.cardBackgrounds?.[e]!==void 0)},s=Me({username:e.username??e.publicId??``,clanTag:this.displayClanTag,badge:r?{level:r.level,prestige:r.prestige,legend:r.legend}:null,card:o},i),c=(r?.canPrestige===!0&&!n?.provisional?_`<button
            type="button"
            data-account-prestige
            class="self-end rounded-xl border border-yellow-300/70 bg-gradient-to-b from-yellow-300 to-amber-500 px-6 py-2.5 text-sm font-black uppercase tracking-widest text-zinc-900 transition-transform hover:-translate-y-0.5"
            @click=${this.handlePrestigeRequest}
          >
            ${w(`prestige.button`)}
          </button>`:null)??(r?.xpInLevel!==void 0&&r.xpForNext!==void 0?_`<div class="flex items-center gap-3 text-xs font-bold">
            <span class="shrink-0 uppercase text-white/60"
              >${w(`progression.level`,{level:r.level})}</span
            >
            ${Ne(r.legend?1:he(r.xpInLevel,r.xpForNext),!0)}
            <span class="shrink-0 tabular-nums text-white/60"
              >${Ce(r.xpInLevel,r.xpForNext)}</span
            >
          </div>`:g),l=n?.provisional?_`<div
          data-account-provisional
          class="text-xs font-semibold text-amber-200/80"
        >
          ${w(`progression.provisional_label`)}
        </div>`:g;return _`<div data-account-card-header class="flex flex-col gap-2">
      <button
        type="button"
        data-account-edit-card
        class="self-end text-xs font-bold text-sky-300 hover:underline"
        @click=${()=>this.editCard()}
      >
        ${w(`account_modal.edit_card`)}
      </button>
      <player-card size="account" animated .view=${s}></player-card>
      ${c} ${l}
    </div>`}renderDesktopLinkGateAction(){return m()===null?g:_`
      <o-button
        variant="secondary"
        width="block"
        size="md"
        translationKey="account_modal.link_existing_account"
        @click=${this.handleShowLinkGate}
      ></o-button>
    `}handleShowLinkGate(){m()?.showLinkGate().catch(e=>{console.error(`AccountModal: showLinkGate failed`,e)})}renderPortalAccount(e){return _`
      <div class="flex flex-col gap-6">
        ${this.renderProfileCard(`compact`)}
        <div class="bg-white/5 rounded-xl border border-white/10 p-6">
          <div class="flex flex-col items-center gap-4">
            <div
              class="text-xs text-white/40 uppercase tracking-widest font-bold border-b border-white/5 pb-2 px-8"
            >
              ${w(`account_modal.connected_as`)}
            </div>
            <div class="flex flex-col items-center gap-3">
              ${e.profilePictureUrl===null?g:_`<img
                      src=${e.profilePictureUrl}
                      alt=${e.username}
                      class="w-16 h-16 rounded-full object-cover"
                      referrerpolicy="no-referrer"
                    />`}
              <div class="text-white text-lg font-medium">${e.username}</div>
              ${this.renderCurrency()}
            </div>
          </div>
        </div>
        ${this.renderRewardsPanel()}
      </div>
    `}renderPortalSignIn(){return _`
      <div class="flex items-center justify-center p-6 min-h-full">
        <div
          class="w-full max-w-md bg-white/5 rounded-2xl border border-white/10 p-8 text-center"
        >
          <p class="text-white/50 text-sm font-medium mb-6">
            ${w(`account_modal.sign_in_desc`)}
          </p>
          <o-button
            variant="primary"
            width="block"
            size="md"
            translationKey=${a.name()===`viverse`?`account_modal.sign_in_viverse`:`main.sign_in`}
            @click=${this.handlePortalSignIn}
          ></o-button>
        </div>
      </div>
    `}renderStatsTab(){return _`
      ${this.renderProfileCard(`full`)}
      ${this.hasAnyStats()?_`<player-stats-tree-view
              .statsTree=${this.statsTree}
            ></player-stats-tree-view>`:this.renderEmptyState(`📊`,w(`account_modal.no_stats`))}
    `}renderGamesTab(){let e=this.userMeResponse?.player?.publicId??``;return e?_`
      <player-game-history-view
        .publicId=${e}
        .cachedState=${this.gameHistoryCache?.publicId===e?this.gameHistoryCache:null}
        @history-updated=${e=>{this.gameHistoryCache=e.detail}}
        @view-stats=${e=>this.openGameStats(e.detail.gameId)}
        @view-game=${e=>void this.viewGame(e.detail.gameId)}
      ></player-game-history-view>
    `:this.renderEmptyState(`🎮`,w(`account_modal.no_games`))}renderProgressionTab(){let e=this.userMeResponse?.player?.publicId;if(!e||!this.hasProgress())return this.renderAccountTab();if(this.progression===null)return this.renderLoadingSpinner(w(`common.loading`));let t=M(e,this.progression);return _`<profile-progression
      .progress=${t.progress}
      .confirmedLevel=${t.confirmedLevel}
      .provisional=${t.provisional}
      .publicId=${e}
      .popKey=${`account-${this.openCount}`}
      @rewards-changed=${this.handleTrackRewardsChanged}
    ></profile-progression>`}updated(e){super.updated(e),this.ensureProgression()}ensureProgression(){if(this.activeTab!==`progression`||this.isLoadingUser||!this.isOpen()||!this.hasProgress())return;let e=this.userMeResponse.player.publicId;if(this.progressionFor===e)return;this.progressionFor=e,this.progression=null;let t=++this.progressionLoad;I(e).then(e=>{t===this.progressionLoad&&(this.progression=e??this.userMeResponse?.player?.progress??null)})}dropProgression(){this.progressionLoad++,this.progressionFor=null,this.progression=null}rereadProgression(){let e=this.progressionFor;if(e===null||this.progression===null||!this.isConnected||!this.isOpen())return;let t=++this.progressionLoad;I(e).then(e=>{t===this.progressionLoad&&e!==null&&(this.progression=e)})}renderEmptyState(e,t){return _`
      <div
        class="bg-white/5 rounded-xl border border-white/10 p-12 flex flex-col items-center justify-center text-center"
      >
        <div class="text-4xl mb-3">${e}</div>
        <p class="text-white/60 text-sm">${t}</p>
      </div>
    `}renderRewardsPanel(){let e=this.userMeResponse?.player?.rewards??[];return e.length===0?``:_`<rewards-panel
      .rewards=${e}
      .signedIn=${pe(this.userMeResponse??!1)||this.portalUser!==null}
      @rewards-changed=${this.handleRewardsChanged}
    ></rewards-panel>`}renderCreatorCodePanel(){return _`<creator-code-panel
      .creator=${this.userMeResponse?.player?.creator}
      .prefillCode=${this.prefillCreatorCode}
      @creator-changed=${this.handleCreatorChanged}
    ></creator-code-panel>`}renderProfileCard(e){let t=this.userMeResponse?.player,n=F(t?.leaderboard?.ffa),r=n?.kind===`rated`?{...n,globalPosition:this.ffaGlobalPosition}:n;if(t?.publicId&&!t.progress)return e===`full`&&r!==null?_`<ffa-rating-summary
            class="mb-4 block"
            .rating=${r}
          ></ffa-rating-summary>`:g;if(!t?.publicId||!t.progress)return g;let i=M(t.publicId,t.progress);return _`<profile-card
      class=${e===`full`?`mb-4 block`:`block`}
      .variant=${e}
      .username=${t.username??t.publicId}
      .clanTag=${this.displayClanTag}
      .progress=${i.progress}
      .provisional=${i.provisional}
      .ffaRating=${r}
      .openKey=${`account-${this.openCount}`}
      prestigeable
      @prestige-request=${this.handlePrestigeRequest}
    ></profile-card>`}prefetchPrestigeFlow(){this.userMeResponse?.player?.progress?.canPrestige&&this.loadPrestigeFlow().catch(e=>console.warn(`AccountModal: prestige flow failed to load`,e))}async refreshUserMe(){N();let e=await h();return e!==!1&&(document.dispatchEvent(new CustomEvent(`userMeResponse`,{detail:e,bubbles:!0,cancelable:!0})),e)}confirmBeforeClose(){return!this.querySelector(`prestige-flow`)?.isOpen&&super.confirmBeforeClose()}renderCurrency(){let e=this.userMeResponse?.player?.currency;return e?_`
      <currency-display
        .hard=${e.hard}
        .soft=${e.soft}
      ></currency-display>
    `:_``}renderLoggedInAs(){let e=this.userMeResponse?.user;return e?.discord?_`
        <div class="flex flex-col items-center gap-3 w-full">
          ${this.renderCurrency()} ${this.renderGoogleLink()}
          ${this.renderAppleLink()} ${this.renderSteamLink()}
        </div>
      `:e?.google?_`
        <div class="flex flex-col items-center gap-3 w-full">
          <div class="text-white text-lg font-medium">
            ${w(`account_modal.linked_account`,{account_name:e.google.email})}
          </div>
          ${this.renderCurrency()} ${this.renderAppleLink()}
          ${this.renderSteamLink()}
        </div>
      `:e?.email?_`
        <div class="flex flex-col items-center gap-3 w-full">
          <div class="text-white text-lg font-medium">
            ${w(`account_modal.linked_account`,{account_name:e.email})}
          </div>
          ${this.renderCurrency()} ${this.renderGoogleLink()}
          ${this.renderAppleLink()} ${this.renderSteamLink()}
        </div>
      `:e?.apple?_`
        <div class="flex flex-col items-center gap-3 w-full">
          <div class="text-white text-lg font-medium">
            ${w(`account_modal.signed_in_with_apple`)}
          </div>
          ${this.renderCurrency()} ${this.renderGoogleLink()}
          ${this.renderSteamLink()}
        </div>
      `:e?.steam?_`
        <div class="flex flex-col items-center gap-3 w-full">
          ${this.renderCurrency()}
        </div>
      `:_``}renderGoogleLink(){let e=this.userMeResponse?.user?.google;if(e){let t=e.email?w(`account_modal.linked_to_google_email`,{email:e.email}):w(`account_modal.linked_to_google`);return _`
        <div class="flex items-center gap-2 text-white/70 text-sm">
          <img
            src=${f(`images/GoogleLogo.svg`)}
            alt=${w(`account_modal.google_alt`)}
            class="w-4 h-4"
          />
          <span>${t}</span>
        </div>
      `}return this.renderLinkGoogleButton()}renderLinkGoogleButton(){return this.userMeResponse?.user?.google?_``:Pe(this.handleLinkGoogle,p()?`account_modal.link_google_on_web`:`account_modal.link_google`)}renderAppleLink(){return this.userMeResponse?.user?.apple?_`
        <div class="flex items-center gap-2 text-white/70 text-sm">
          ${K(`w-4 h-4`)}
          <span>${w(`account_modal.linked_to_apple`)}</span>
        </div>
      `:V()?q(this.handleLinkApple,`account_modal.link_apple`):_``}renderSteamLink(){return p()?_``:this.userMeResponse?.user?.steam?_`
        <div class="flex flex-col items-center gap-1">
          <div class="flex items-center gap-2 text-white/70 text-sm">
            ${Z(`w-4 h-4 shrink-0`)}
            <span>${w(`account_modal.linked_to_steam`)}</span>
          </div>
          <span class="text-white/40 text-xs text-center">
            ${w(`account_modal.link_steam_permanent`)}
          </span>
        </div>
      `:_`
      <div class="w-full flex flex-col gap-1">
        ${We(this.handleLinkSteam)}
        <span class="text-white/40 text-xs text-center">
          ${w(`account_modal.link_steam_permanent`)}
        </span>
      </div>
    `}async viewGame(e){this.close();let t=encodeURIComponent(e),n=ne(u.gamePath(e));history.pushState({join:e},``,n),window.dispatchEvent(new CustomEvent(`join-changed`,{detail:{gameId:t}}))}openGameStats(e){this.gamesScrollTop=this.modalEl?.getScrollTop()??0,document.querySelector(`game-stats-modal`)?.openFromAccount(e)}returnToGames(){this.restoreGamesScrollAfterOpen=!0,this.open({tab:`games`})}async restoreGamesScroll(){await this.updateComplete,await this.modalEl?.updateComplete,await this.querySelector(`player-game-history-view`)?.updateComplete,this.modalEl?.setScrollTop(this.gamesScrollTop)}finishLoadingUser(e){if(e!==this.openCount)return;this.isLoadingUser=!1,this.requestUpdate();let t=this.requestedTab;this.requestedTab=null,t!==null&&this.isOpen()&&this.setActiveTab(t),this.restoreGamesScrollAfterOpen&&(this.restoreGamesScrollAfterOpen=!1,this.restoreGamesScroll())}resetPlayerData(){this.statsTree=null,this.displayClanTag=null,this.dropProgression(),this.gameHistoryCache=null,this.gamesScrollTop=0,this.restoreGamesScrollAfterOpen=!1}renderLoginError(){return this.loginError===void 0?_``:_`
      <div
        class="mb-6 flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4"
      >
        <span class="text-red-400 text-lg leading-none" aria-hidden="true">
          &#9888;
        </span>
        <p class="flex-1 text-sm text-red-200">
          ${w(qe[this.loginError])}
        </p>
        <button
          class="text-red-200/60 hover:text-red-200 text-lg leading-none"
          aria-label=${w(`common.close`)}
          @click=${()=>this.loginError=void 0}
        >
          &times;
        </button>
      </div>
    `}renderLoginOptions(){let e=p();return _`
      <div class="flex items-center justify-center p-6 min-h-full">
        <div
          class="w-full max-w-md bg-white/5 rounded-2xl border border-white/10 p-8"
        >
          <div class="text-center mb-8">
            <div
              class="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-white/10 shadow-inner"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="w-8 h-8 text-blue-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
                <polyline points="10 17 15 12 10 7"></polyline>
                <line x1="15" y1="12" x2="3" y2="12"></line>
              </svg>
            </div>
            <p class="text-white/50 text-sm font-medium">
              ${w(`account_modal.sign_in_desc`)}
            </p>
            ${e?_`<p class="text-white/40 text-xs">
                    ${w(`account_modal.desktop_sign_in_desc`)}
                  </p>`:g}
            ${this.renderCurrency()}
          </div>

          ${this.renderLoginError()}

          <div class="space-y-6">
            <!-- Discord Login Button -->
            <button
              @click="${this.handleDiscordLogin}"
              class="w-full px-6 py-4 text-white bg-[#5865F2] hover:bg-[#4752C4] border border-transparent rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#5865F2] transition-colors duration-200 flex items-center justify-center gap-3 group relative overflow-hidden shadow-lg hover:shadow-[#5865F2]/20"
            >
              <img
                src=${f(`images/DiscordLogo.svg`)}
                alt="Discord"
                class="w-6 h-6 relative z-10"
              />
              <span class="font-bold relative z-10 tracking-wide"
                >${e?w(`account_modal.desktop_login_discord`):w(`main.login_discord`)||w(`account_modal.link_discord`)}</span
              >
            </button>

            <!-- Google Login Button (Google brand guidelines: white surface,
                 dark text, the multicolor "G" mark) -->
            <button
              @click="${this.handleGoogleLogin}"
              class="w-full px-6 py-4 text-[#1f1f1f] bg-white hover:bg-[#f7f8f8] border border-[#dadce0] rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#4285F4] transition-colors duration-200 flex items-center justify-center gap-3 group relative overflow-hidden shadow-lg"
            >
              <img
                src=${f(`images/GoogleLogo.svg`)}
                alt=${w(`account_modal.google_alt`)}
                class="w-6 h-6 relative z-10"
              />
              <span class="font-bold relative z-10 tracking-wide"
                >${w(e?`account_modal.desktop_login_google`:`main.login_google`)}</span
              >
            </button>

            <!-- Sign in with Apple: on the website and in the iOS app only
                 (appleSignInAvailable). -->
            ${V()?q(this.handleAppleLogin,`main.login_apple`,`large`):g}

            <!-- Sign in through Steam. Hidden inside the desktop shell: the
                 player is already signed in there through the native Steam
                 ticket, so the button would be a no-op that looks like an
                 option. -->
            ${e?g:_`<button
                    @click="${this.handleSteamLogin}"
                    class="w-full px-6 py-4 text-white bg-[#1b2838] hover:bg-[#2a475e] border border-[#66c0f4]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#66c0f4] transition-colors duration-200 flex items-center justify-center gap-3 shadow-lg"
                  >
                    ${Z(`w-6 h-6 shrink-0`)}
                    <span class="font-bold tracking-wide"
                      >${w(`main.login_steam`)}</span
                    >
                  </button>`}

            <!-- Divider -->
            <div class="flex items-center gap-4 py-2">
              <div class="h-px bg-white/10 flex-1"></div>
              <span
                class="text-[10px] uppercase tracking-widest text-white/30 font-bold"
              >
                ${w(`account_modal.or`)}
              </span>
              <div class="h-px bg-white/10 flex-1"></div>
            </div>

            <!-- Email Recovery -->
            <div class="space-y-3">${this.renderEmailField()}</div>
          </div>

          <!-- Not on Steam: the Steam ticket re-creates the session on reload. -->
          ${ge.isOnSteam()?g:_`<div
                  class="mt-8 text-center border-t border-white/10 pt-6"
                >
                  <button
                    @click="${this.handleLogout}"
                    class="text-[10px] font-bold text-white/20 hover:text-red-400 transition-colors uppercase tracking-widest pb-0.5"
                  >
                    ${w(`account_modal.clear_session`)}
                  </button>
                </div>`}
        </div>
      </div>
    `}handleEmailInput(e){let t=e.target;this.email=t.value}async handleSubmit(){if(!this.email){await E(w(`account_modal.enter_email_address`));return}let e=await Te(this.email);await E(e?w(`account_modal.recovery_email_sent`,{email:this.email}):w(`account_modal.failed_to_send_recovery_email`))}async handlePortalSignIn(){await a.showAuthPrompt();let e=await a.getUserProfile();if(!e)return;N(),await we();let t=await h();t&&(this.userMeResponse=t,this.prefetchPrestigeFlow()),this.portalUser=e,this.requestUpdate()}handleDiscordLogin(){O()}handleGoogleLogin(){oe()}handleSteamLogin(){be()}handleAppleLogin(){Ve()}consumeCreatorCodeArg(e){let t=typeof e?.creatorCode==`string`?e.creatorCode:void 0;if(!t)return;let n=new URLSearchParams(window.location.hash.slice(1));n.delete(`creatorCode`);let r=n.toString();return history.replaceState(null,``,r?`#${r}`:window.location.pathname+window.location.search),t}onOpen(e){let t=this.openCount=++Ye;this.dropProgression(),this.cardCosmetics===null&&(this.cardCosmeticsRequested=!1),this.isLoadingUser=!0,this.requestedTab=typeof e?.tab==`string`?e.tab:null,Fe(e),this.loginError=Ke(e),this.prefillCreatorCode=this.consumeCreatorCodeArg(e),this.refreshPortalUser(),h().then(e=>{e&&(this.userMeResponse=e,this.prefetchPrestigeFlow(),this.userMeResponse?.player?.publicId&&(this.loadPlayerProfile(this.userMeResponse.player.publicId),this.loadFfaGlobalPosition(this.userMeResponse))),this.finishLoadingUser(t)}).catch(e=>{console.warn(`Failed to fetch user info in AccountModal.open():`,e),this.finishLoadingUser(t)}),this.requestUpdate()}async loadFfaGlobalPosition(e){if(this.ffaGlobalPosition=null,F(e.player.leaderboard?.ffa)?.kind!==`rated`)return;let t=await s();this.userMeResponse?.player?.publicId===e.player.publicId&&(this.ffaGlobalPosition=t?.globalPosition??null)}onClose(){this.dispatchEvent(new CustomEvent(`close`,{bubbles:!0,composed:!0}))}async handleLogout(){await fe(),this.close(),window.location.reload()}async loadPlayerProfile(e){try{let t=await ye(e);if(!t){this.requestUpdate();return}this.statsTree=t.stats,this.displayClanTag=t.displayClanTag??null,this.requestUpdate()}catch(e){console.warn(`Failed to load player data:`,e),this.requestUpdate()}}};T([x()],$.prototype,`email`,void 0),T([x()],$.prototype,`isLoadingUser`,void 0),T([x()],$.prototype,`progression`,void 0),T([x()],$.prototype,`portalUser`,void 0),T([x()],$.prototype,`loginError`,void 0),T([x()],$.prototype,`prefillCreatorCode`,void 0),T([x()],$.prototype,`ffaGlobalPosition`,void 0),T([x()],$.prototype,`userMeResponse`,void 0),$=T([j(`account-modal`)],$);export{$ as AccountModal};