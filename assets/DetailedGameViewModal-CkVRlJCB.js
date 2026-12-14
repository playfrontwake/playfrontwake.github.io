import{Ar as e,Cc as t,Cu as n,Do as r,Er as i,Gr as a,Ho as o,Ko as s,Kr as c,Mc as ee,Nc as te,No as ne,Or as re,So as l,To as u,Tr as d,Wr as f,Xr as ie,Ya as ae,Yr as oe,Zr as se,_o as p,cr as ce,cu as le,ds as m,es as h,fr as ue,gu as g,ho as _,jc as de,kr as fe,ou as v,qr as pe,sr as me,wr as he,yo as ge}from"./index-B8Thjv12.js";import{t as y}from"./repeat-BGkaXp4c.js";import{t as b}from"./StyledSelect-D4_IkX0B.js";var x=[`ffa`,`teams`,`hvn`],S=[`public`,`hosted`],C=[v,n,g],w=[`2`,`3`,`4`,`5`,`6`,`7`,`8`],_e=[...C,...w],T={modes:[],sources:[],teamConfigs:[],hideEmpty:!1,minJoined:null,maxJoined:null,minCapacity:null,maxCapacity:null,minTeamSize:null,maxTeamSize:null},ve={[v]:2,[n]:3,[g]:4};function ye(e){let t=e.gameConfig,n=t?.maxPlayers??null,r=t?.playerTeams,i=e.publicGameType===`hosted`?`hosted`:`public`,a=e.numClients??0;if(t?.gameMode!==le.Team)return{mode:`ffa`,source:i,joined:a,capacity:n,teamConfig:null,teamCount:null,teamSize:null};if(r===`Humans Vs Nations`)return{mode:`hvn`,source:i,joined:a,capacity:n,teamConfig:null,teamCount:null,teamSize:null};let o=null,s=null,c=null;if(typeof r==`number`)o=String(r),s=r,c=n!==null&&r>0?Math.floor(n/r):null;else if(typeof r==`string`){let e=ve[r];e!==void 0&&(o=r,c=e,s=n===null?null:Math.floor(n/e))}return{mode:`teams`,source:i,joined:a,capacity:n,teamConfig:o,teamCount:s,teamSize:c}}function E(e){return e?Object.values(e).flat().filter(e=>e!==void 0):[]}function D(e,t,n){return t===null&&n===null||!(e===null||t!==null&&e<t||n!==null&&e>n)}function be(e,t){let n=ye(e);return!(t.modes.length>0&&!t.modes.includes(n.mode)||t.sources.length>0&&!t.sources.includes(n.source)||t.teamConfigs.length>0&&(n.teamConfig===null||!t.teamConfigs.includes(n.teamConfig))||t.hideEmpty&&n.joined===0||!D(n.joined,t.minJoined,t.maxJoined)||!D(n.capacity,t.minCapacity,t.maxCapacity)||!D(n.teamSize,t.minTeamSize,t.maxTeamSize))}function xe(e,t){return e.startsAt===void 0&&t.startsAt===void 0?0:e.startsAt===void 0?1:t.startsAt===void 0?-1:e.startsAt-t.startsAt}function Se(e,t){return e.filter(e=>be(e,t)).sort(xe)}function O(e){let n=t.currentPlayerId();return n===null?e:`${e}:${n}`}function k(){if(t.currentPlayerId()===null)return;let e=O(A);if(localStorage.getItem(e)!==null)return;let n=localStorage.getItem(A);if(n===null)return;let r=localStorage.getItem(j),i=O(j);try{localStorage.setItem(e,n),r!==null&&localStorage.setItem(i,r)}catch(t){throw localStorage.removeItem(e),r!==null&&localStorage.removeItem(i),t}localStorage.removeItem(A),r!==null&&localStorage.removeItem(j)}var A=`detailed-view-filter-profiles`,j=`detailed-view-default-filter-profile`,Ce=32;function M(e,t){return Array.isArray(e)?[...new Set(e.filter(e=>typeof e==`string`))].filter(e=>t.includes(e)).sort((e,n)=>t.indexOf(e)-t.indexOf(n)):[]}function N(e){if(typeof e!=`number`||!Number.isFinite(e))return null;let t=Math.floor(e);return t<0?null:t}function P(e){if(typeof e!=`object`||!e)return{...T};let t=e;return{modes:M(t.modes,x),sources:M(t.sources,S),teamConfigs:M(t.teamConfigs,_e),hideEmpty:t.hideEmpty===!0,minJoined:N(t.minJoined),maxJoined:N(t.maxJoined),minCapacity:N(t.minCapacity),maxCapacity:N(t.maxCapacity),minTeamSize:N(t.minTeamSize),maxTeamSize:N(t.maxTeamSize)}}function F(){return Object.create(null)}function I(e,t){return Object.prototype.hasOwnProperty.call(e,t)}function L(){let e;try{k();let t=localStorage.getItem(O(A));if(t===null)return F();e=JSON.parse(t)}catch(e){return console.warn(`Failed to read saved lobby filter profiles`,e),F()}if(typeof e!=`object`||!e||Array.isArray(e))return F();let t=F();for(let[n,r]of Object.entries(e))t[n]=P(r);return t}function R(e){try{localStorage.setItem(O(A),JSON.stringify(e))}catch(e){console.warn(`Failed to save lobby filter profiles`,e)}}function we(e,t){let n=e.trim().slice(0,Ce),r=L();return n===``||!I(r,n)&&Object.keys(r).length>=20||(r[n]=P(t),R(r)),r}function Te(e){let t=L();return I(t,e)&&(delete t[e],R(t),z()===e&&V(``)),t}function z(){try{return k(),localStorage.getItem(O(`detailed-view-default-filter-profile`))??``}catch(e){return console.warn(`Failed to read default lobby filter profile`,e),``}}function B(e){let t=z();return I(e,t)?t:``}function V(e){try{e===``?localStorage.removeItem(O(j)):localStorage.setItem(O(j),e)}catch(e){console.warn(`Failed to save default lobby filter profile`,e)}}var H=[`ffa`,`team`,`special`],U=12,W=`all`,G=`h-40`,Ee=160,K=`px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wider border transition-colors`,De=`bg-malibu-blue text-white border-malibu-blue`,Oe=`bg-white/5 text-white/60 border-white/10 hover:bg-white/10 hover:text-white`,q=`block text-sm font-bold uppercase tracking-widest text-white`,J=`block text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1.5`,Y=`px-2 py-1.5 rounded-lg bg-black/30 border border-white/10 text-white text-xs focus:outline-none focus:border-malibu-blue`,X=`px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider border border-white/10 bg-white/5 text-white/80 hover:bg-white/10 hover:text-white transition-colors`,Z=class extends ce{constructor(){super(),this.routerName=`detailed-view`,this.lobbies=null,this.filters={...T},this.showFilters=!1,this.profiles={},this.selectedProfile=``,this.defaultProfile=``,this.profileName=``,this.desktopUpdateState=null,this.viewerTrusted=!1,this.viewerSignedIn=!1,this.showTrustRequired=!1,this.desktopSessionState=null,this.serverTimeOffset=0,this.countdownTimer=null,this.lobbySocket=new e(e=>{this.lobbies=e,this.serverTimeOffset=ne(e.serverTime);for(let t of E(e.games))pe.ensure(t.gameConfig?.gameMap,()=>this.requestUpdate())}),this.appliedForAccount=void 0,this.onDesktopUpdateState=e=>{this.desktopUpdateState=e.detail},this.onUserMe=e=>{this.applyUserMe(e.detail)},this.onDesktopSessionState=e=>{this.desktopSessionState=e.detail},this.slotTops=new Map,this.id=`page-detailed-view`,this.activeTab=W}modalConfig(){return{tabs:[...H.map(e=>({key:e,label:m(`detailed_view.pane_${e}`)})),{key:W,label:m(`detailed_view.tab_all`)}]}}loadAccountProfiles(){this.profiles=L(),this.defaultProfile=B(this.profiles);let e=t.currentPlayerId();this.appliedForAccount!==e&&(this.appliedForAccount=e,this.filters={...T},this.selectedProfile=``,this.profileName=``,this.applyProfile(this.defaultProfile))}onOpen(){this.loadAccountProfiles(),this.lobbySocket.start(),this.countdownTimer??=window.setInterval(()=>this.requestUpdate(),1e3)}onClose(){this.lobbySocket.stop(),this.lobbies=null,this.countdownTimer!==null&&(clearInterval(this.countdownTimer),this.countdownTimer=null)}connectedCallback(){super.connectedCallback(),document.addEventListener(`desktop-update-state`,this.onDesktopUpdateState),document.addEventListener(`userMeResponse`,this.onUserMe);let e=i();e!==null&&this.applyUserMe(e.response),ee()&&(this.desktopUpdateState=de()),te()&&(this.desktopSessionState=ae()),document.addEventListener(`desktop-session-state`,this.onDesktopSessionState)}disconnectedCallback(){document.removeEventListener(`desktop-update-state`,this.onDesktopUpdateState),document.removeEventListener(`userMeResponse`,this.onUserMe),document.removeEventListener(`desktop-session-state`,this.onDesktopSessionState),this.onClose(),super.disconnectedCallback()}applyUserMe(e){this.viewerSignedIn=ie(e),this.viewerTrusted=se(e),this.loadAccountProfiles(),r.isOnGamePortal()&&r.getUserProfile().then(e=>{e!==null&&(this.viewerSignedIn=!0)})}slotElements(){return Array.from(this.querySelectorAll(`[data-lobby-slot]`))}willUpdate(e){super.willUpdate(e),this.slotTops=new Map(this.slotElements().map(e=>[e.dataset.lobbySlot??``,e.getBoundingClientRect().top]))}updated(){if(!ue())for(let e of this.slotElements()){let t=this.slotTops.get(e.dataset.lobbySlot??``);if(t===void 0)continue;let n=t-e.getBoundingClientRect().top;Math.abs(n)<1||(e.style.transition=`none`,e.style.transform=`translateY(${n}px)`,requestAnimationFrame(()=>{e.style.transition=`transform ${Ee}ms ease-out`,e.style.transform=``}))}}createRenderRoot(){return this}renderHeaderSlot(){let e=this.activeFilterCount();return me({title:m(`detailed_view.title`),onBack:()=>this.close(),ariaLabel:m(`common.back`),rightContent:u`<o-button
        variant=${this.showFilters?`primary`:`secondary`}
        size="sm"
        title=${e>0?m(`detailed_view.filters_with_count`,{count:e}):m(`detailed_view.filters`)}
        @click=${()=>this.showFilters=!this.showFilters}
      ></o-button>`})}renderBody(e){if(this.lobbies===null)return this.renderLoadingSpinner();let t=E(this.lobbies.games),n=Se(t,this.filters),r=(e,t)=>e.filter(e=>e.publicGameType===t);return u`
      <div class="custom-scrollbar p-4 lg:p-6 flex flex-col gap-4">
        ${this.showTrustRequired?oe(this.viewerSignedIn,()=>this.showTrustRequired=!1):l}
        ${this.showFilters?this.renderFilterPanel():l}
        ${n.length===0?u`<p class="py-12 text-center text-sm text-white/50">
                ${m(`detailed_view.no_lobbies`)}
              </p>`:e===W?u`
                  <!-- One pane per scheduled bucket, cards stacked within it. -->
                  <div
                    class="grid grid-cols-1 sm:grid-cols-3 gap-4 items-start"
                  >
                    ${H.map(e=>this.renderPane(m(`detailed_view.pane_${e}`),r(n,e),r(t,e).length))}
                  </div>
                  ${this.renderHostedPane(r(n,`hosted`))}
                `:this.renderTypeTab(r(n,e),r(t,e).length)}
      </div>
    `}renderTypeTab(e,t){let n=Math.max(0,U-t);return e.length===0&&n===0?u`<p class="py-12 text-center text-sm text-white/50">
        ${m(`detailed_view.pane_empty`)}
      </p>`:u`
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        ${this.renderSlots(e,n)}
      </div>
    `}paneHeading(e,t){return m(`detailed_view.pane_heading`,{name:e,count:t})}renderPane(e,t,n){let r=Math.max(0,U-n);return u`
      <section class="flex flex-col gap-2 min-w-0">
        <h3 class="${q}">
          ${this.paneHeading(e,t.length)}
        </h3>
        <div class="flex flex-col gap-4">
          ${t.length===0&&r===0?u`<p
                  class="py-6 text-center text-xs text-white/30 rounded-xl border border-dashed border-white/10"
                >
                  ${m(`detailed_view.pane_empty`)}
                </p>`:l}
          ${this.renderSlots(t,r)}
        </div>
      </section>
    `}renderSlots(e,t){return u`
      ${y(e,e=>e.gameID,e=>u`<div class="${G}" data-lobby-slot=${e.gameID}>
            ${this.renderCard(e)}
          </div>`)}
      ${Array.from({length:t},()=>this.renderSpawningSlot())}
    `}renderSpawningSlot(){return u`
      <div
        class="${G} flex flex-col items-center justify-center gap-3 rounded-2xl bg-surface border border-white/10"
      >
        <span
          class="w-8 h-8 border-[3px] border-blue-500/30 border-t-blue-500 rounded-full animate-spin"
        ></span>
        <span class="text-xs uppercase tracking-widest text-white/50">
          ${m(`detailed_view.spawning`)}
        </span>
      </div>
    `}renderHostedPane(e){return e.length===0?l:u`
      <section class="flex flex-col gap-2">
        <h3 class="${q}">
          ${this.paneHeading(m(`detailed_view.pane_hosted`),e.length)}
        </h3>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          ${this.renderSlots(e,0)}
        </div>
      </section>
    `}renderCard(e){let t=e.gameConfig;if(!t)return l;let n=e.startsAt??e.autoStartAt;return c({lobby:e,subtitle:o(t),timeDisplay:this.timeDisplay(e,n),timeDisplayUppercase:n===void 0,heightClass:`h-full`,blocked:d(this.desktopUpdateState,this.desktopSessionState),viewerTrusted:this.viewerTrusted,onClick:()=>this.join(e),scenario:e.scenario&&{name:re(e.scenario.id,()=>this.requestUpdate())??m(`scenario_picker.lobby_label`),thumbnailUrl:fe(e.scenario.id,e.scenario.version)}})}timeDisplay(e,t){if(t===void 0){if(e.publicGameType===`hosted`)return m(`public_lobby.waiting_for_players`);let t=((this.lobbies?.games[e.publicGameType]?.filter(e=>e.startsAt===void 0))?.findIndex(t=>t.gameID===e.gameID)??-1)+1;return m(`detailed_view.queue_position`,{position:t})}let n=s(t,this.serverTimeOffset);return n>0?h(n):m(`public_lobby.starting_game`)}renderFilterPanel(){return u`
      <div
        class="flex flex-col gap-4 p-4 rounded-2xl bg-black/20 border border-white/10"
      >
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          ${this.renderChipGroup(m(`detailed_view.mode`),x.map(e=>({value:e,label:m(`detailed_view.mode_${e}`),active:this.filters.modes.includes(e)})),e=>this.patchFilters({modes:Q(this.filters.modes,e)}))}
          ${this.renderChipGroup(m(`detailed_view.source`),S.map(e=>({value:e,label:m(`detailed_view.source_${e}`),active:this.filters.sources.includes(e)})),e=>this.patchFilters({sources:Q(this.filters.sources,e)}))}
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          ${this.renderChipGroup(m(`detailed_view.per_team`),C.map(e=>({value:e,label:m(`detailed_view.layout_${e.toLowerCase()}`),active:this.filters.teamConfigs.includes(e)})),e=>this.toggleTeamConfig(e))}
          ${this.renderChipGroup(m(`detailed_view.team_count`),w.map(e=>({value:e,label:e,active:this.filters.teamConfigs.includes(e)})),e=>this.toggleTeamConfig(e))}
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          ${this.renderRange(m(`detailed_view.joined_players`),`minJoined`,`maxJoined`)}
          ${this.renderRange(m(`detailed_view.capacity`),`minCapacity`,`maxCapacity`)}
          ${this.renderRange(m(`detailed_view.team_size`),`minTeamSize`,`maxTeamSize`)}
        </div>

        <div class="flex items-center justify-between gap-3 flex-wrap">
          <label
            class="flex items-center gap-2 text-xs text-white/70 cursor-pointer"
          >
            <input
              type="checkbox"
              class="w-4 h-4 accent-malibu-blue"
              .checked=${this.filters.hideEmpty}
              @change=${e=>this.patchFilters({hideEmpty:e.target.checked})}
            />
            ${m(`detailed_view.hide_empty`)}
          </label>
          <button @click=${()=>this.resetFilters()} class="${X}">
            ${m(`detailed_view.reset`)}
          </button>
        </div>

        ${this.renderProfiles()}
      </div>
    `}renderChipGroup(e,t,n){return u`
      <div>
        <span class="${J}">${e}</span>
        <div class="flex flex-wrap gap-1.5">
          ${t.map(e=>u`<button
                @click=${()=>n(e.value)}
                aria-pressed=${e.active?`true`:`false`}
                class="${K} ${e.active?De:Oe}"
              >
                ${e.label}
              </button>`)}
        </div>
      </div>
    `}renderRange(e,t,n){return u`
      <div>
        <span class="${J}">${e}</span>
        <div class="flex items-center gap-2">
          <input
            type="number"
            min="0"
            class="${Y} w-full min-w-0 text-center"
            aria-label="${e} ${m(`detailed_view.min`)}"
            placeholder=${m(`detailed_view.min`)}
            .value=${$(this.filters[t])}
            @change=${e=>this.setBound(t,e)}
          />
          <span class="text-xs text-white/30">–</span>
          <input
            type="number"
            min="0"
            class="${Y} w-full min-w-0 text-center"
            aria-label="${e} ${m(`detailed_view.max`)}"
            placeholder=${m(`detailed_view.max`)}
            .value=${$(this.filters[n])}
            @change=${e=>this.setBound(n,e)}
          />
        </div>
      </div>
    `}renderProfiles(){let e=Object.keys(this.profiles).sort((e,t)=>e.localeCompare(t));return u`
      <div class="pt-3 border-t border-white/10">
        <span class="${J}"
          >${m(`detailed_view.profiles`)}</span
        >
        <div class="flex flex-wrap items-center gap-2">
          ${b({options:[{value:``,label:m(`detailed_view.no_profile`)},...e.map(e=>({value:e,label:e}))],value:this.selectedProfile,onChange:e=>this.applyProfile(e),ariaLabel:m(`detailed_view.profiles`),className:`flex-1 min-w-[8rem]`})}
          <input
            type="text"
            maxlength="32"
            class="${Y} flex-1 min-w-[8rem]"
            placeholder=${m(`detailed_view.profile_name`)}
            aria-label=${m(`detailed_view.profile_name`)}
            .value=${this.profileName}
            @input=${e=>this.profileName=e.target.value}
          />
          <button @click=${()=>this.saveProfile()} class="${X}">
            ${m(`detailed_view.save_profile`)}
          </button>
          <button
            @click=${()=>this.deleteProfile()}
            ?disabled=${this.selectedProfile===``}
            class="${X} ${this.selectedProfile===``?`opacity-40 cursor-not-allowed`:``}"
          >
            ${m(`detailed_view.delete_profile`)}
          </button>
        </div>
        <span class="${J} mt-3"
          >${m(`detailed_view.default_profile`)}</span
        >
        ${b({options:[{value:``,label:m(`detailed_view.no_default_profile`)},...e.map(e=>({value:e,label:e}))],value:this.defaultProfile,onChange:e=>this.setDefaultProfile(e),ariaLabel:m(`detailed_view.default_profile`),className:`w-full sm:w-1/2`})}
      </div>
    `}activeFilterCount(){let e=this.filters,t=[e.minJoined,e.maxJoined,e.minCapacity,e.maxCapacity,e.minTeamSize,e.maxTeamSize];return+(e.modes.length>0)+ +(e.sources.length>0)+ +(e.teamConfigs.length>0)+ +!!e.hideEmpty+t.filter(e=>e!==null).length}toggleTeamConfig(e){this.patchFilters({teamConfigs:Q(this.filters.teamConfigs,e)})}patchFilters(e){this.filters={...this.filters,...e}}setBound(e,t){let n=t.target.value.trim();if(n===``){this.patchFilters({[e]:null});return}let r=Number(n);this.patchFilters({[e]:Number.isFinite(r)&&r>=0?Math.floor(r):null})}resetFilters(){this.filters={...T},this.selectedProfile=``}applyProfile(e){if(this.selectedProfile=e,e===``)return;let t=I(this.profiles,e)?this.profiles[e]:void 0;t&&(this.filters={...t},this.profileName=e)}saveProfile(){let e=this.profileName.trim();e!==``&&(this.profiles=we(e,this.filters),this.selectedProfile=I(this.profiles,e)?e:this.selectedProfile)}deleteProfile(){this.selectedProfile!==``&&(this.profiles=Te(this.selectedProfile),this.selectedProfile=``,this.defaultProfile=B(this.profiles))}setDefaultProfile(e){V(e),this.defaultProfile=B(this.profiles)}canPlay(){let e=document.querySelector(`username-input`);return!e||e.canPlay()}blockedFromLobbyJoin(){return d(this.desktopUpdateState,this.desktopSessionState)?(he(!1),!0):!1}join(e){this.canPlay()&&(this.blockedFromLobbyJoin()||(a(e,this.viewerTrusted)?(this.close(),e.publicGameType===`hosted`?f(`join-lobby-modal`,()=>document.querySelector(`join-lobby-modal`)?.open({lobbyId:e.gameID})):this.dispatchEvent(new CustomEvent(`join-lobby`,{detail:{gameID:e.gameID,source:`public`,publicLobbyInfo:e},bubbles:!0,composed:!0,cancelable:!0}))):this.showTrustRequired=!0))}};_([p()],Z.prototype,`lobbies`,void 0),_([p()],Z.prototype,`filters`,void 0),_([p()],Z.prototype,`showFilters`,void 0),_([p()],Z.prototype,`profiles`,void 0),_([p()],Z.prototype,`selectedProfile`,void 0),_([p()],Z.prototype,`defaultProfile`,void 0),_([p()],Z.prototype,`profileName`,void 0),_([p()],Z.prototype,`desktopUpdateState`,void 0),_([p()],Z.prototype,`viewerTrusted`,void 0),_([p()],Z.prototype,`viewerSignedIn`,void 0),_([p()],Z.prototype,`showTrustRequired`,void 0),_([p()],Z.prototype,`desktopSessionState`,void 0),Z=_([ge(`detailed-view-modal`)],Z);function Q(e,t){return e.includes(t)?e.filter(e=>e!==t):[...e,t]}function $(e){return e===null?``:String(e)}export{Z as DetailedGameViewModal};