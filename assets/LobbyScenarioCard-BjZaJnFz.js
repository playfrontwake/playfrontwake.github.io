import{A as e,Aa as t,Cc as n,D as r,E as i,Eu as a,I as o,L as s,M as c,N as l,O as u,P as d,R as f,Rl as p,Sa as m,So as h,To as g,Yo as _,_o as v,bo as y,cu as b,ds as x,ho as S,hu as C,ia as w,j as T,k as E,ka as D,ki as O,kr as k,mu as A,ns as j,ru as M,vo as N,xi as P,xt as F,yo as I}from"./index-B8Thjv12.js";import{n as L,t as R}from"./OwnLevelBadge-Chcckb-b.js";import{t as z}from"./repeat-BGkaXp4c.js";import{i as B,o as V,r as H,t as U}from"./StillCardBackdrop-ykSr16JE.js";import{a as W}from"./ScenariosApi-Dp7Ll01J.js";import{i as G}from"./ScenarioPicker-0Pp0rL1S.js";import{n as K,t as q}from"./LobbyScenario-DWrVQ_OP.js";var J=class extends y{constructor(...e){super(...e),this.feed=l,this.unsubscribe=null}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.syncHost(),o()&&(this.unsubscribe=s.subscribe(e=>{this.feed=e,this.syncHost()}))}disconnectedCallback(){super.disconnectedCallback(),this.unsubscribe?.(),this.unsubscribe=null}syncHost(){this.style.display=this.feed.mode===`off`?`none`:`block`}render(){let t=this.feed;if(t.mode===`off`)return h;let n=t.totals,a;a=t.mode===`ended`?g`<div class="text-[12.5px] text-white">
        ${n?x(`jingle_jam.thanks_short`,{amount:d(n.raisedPence)}):x(`jingle_jam.thanks`)}
      </div>`:t.mode===`live`&&n?g`<div class="text-[12.5px] leading-tight">
          ${n.approx?g`<span class="text-white/60"
                  >${x(`jingle_jam.approx`)}</span
                >`:h}
          <b class="text-white text-sm font-black tabular-nums"
            >${d(n.raisedPence)}</b
          >
          <span class="text-white/65"
            >${x(`jingle_jam.raised_for`)}</span
          >
        </div>
        ${r(t)?g`<div
                class="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5"
              >
                <div class="min-w-[96px] flex-1">
                  ${u(f(n.matchPence,n.matchCapPence),!0)}
                </div>
                <span
                  class="whitespace-nowrap text-[11px] tabular-nums text-white/60"
                  >${x(`jingle_jam.matched_short`,{matched:d(n.matchPence),cap:d(n.matchCapPence)})}</span
                >
              </div>`:h}`:g`<div class="text-[12.5px] text-white">
        ${x(`jingle_jam.tracker_static`)}
      </div>`;let o=T(t,`sm`);return g`<div
      class="flex min-h-12 flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border border-white/10 border-l-[3px] border-l-cyber-yellow bg-white/[0.03] px-3 py-2 sm:flex-nowrap"
      data-mode="${t.mode}"
    >
      <!-- Phones: logo and buttons on top, the total full width below. -->
      <span class="hidden shrink-0 sm:contents"
        >${E(`sm`)}</span
      >
      ${e(`sm`)}
      <div
        class="order-last min-w-0 basis-full sm:order-none sm:basis-auto sm:flex-1"
      >
        ${a}
        <div class="mt-0.5 text-[10px] leading-snug text-white/45">
          ${x(`jingle_jam.charity_line`)}
        </div>
        ${c(t,`m-0 mt-0.5 text-[10px] leading-snug text-white/45`)}
      </div>
      <span
        class="ml-auto flex shrink-0 items-center gap-2 sm:ml-0 ${o===h?``:`basis-full [&>*]:flex-1 sm:basis-auto sm:[&>*]:flex-none`}"
        >${t.mode===`ended`?h:i(t.donateUrl,`sm`)}${o}</span
      >
    </div>`}};S([v()],J.prototype,`feed`,void 0),J=S([I(`jj-tracker`)],J);function Y(e,t){return e===t||e!==void 0&&t!==void 0&&e.level===t.level&&e.prestige===t.prestige&&e.legend===t.legend}var X=class extends y{constructor(...e){super(...e),this.gameMode=b.FFA,this.clients=[],this.teamPreview=[],this.teamMaxSize=0,this.lobbyCreatorClientID=``,this.currentClientID=``,this.teamCount=2,this.nameReveals=[],this.anonymizeNames=!1,this.myFriends=[],this.nationCount=0,this.isPublicGame=!1,this.showTeamColors=!1,this._clanUpdateTimeout=null,this._teamClanTags=new Map,this._viewerFriends=new Set,this._ownHiddenBadge=R(),this._cosmetics=w(),this._catalogueRequest=new B(()=>O(),e=>{this._cosmetics=e}),this._onArtLoaded=()=>this.requestUpdate(),this.userSettings=new n}get theme(){return V.current()}get activePlayers(){return this.clients.filter(e=>!e.spectator)}get spectators(){return this.clients.filter(e=>e.spectator===!0)}get effectiveNationCount(){return this.isPublicGame&&this.teamCount===`Humans Vs Nations`?this.activePlayers.length:this.nationCount}willUpdate(e){if(e.has(`clients`)&&this._cosmetics===null&&this.clients.some(e=>e.cardBackground!==void 0)&&this._catalogueRequest.request(),e.has(`myFriends`)&&(this._viewerFriends=new Set(this.myFriends??[])),(e.has(`currentClientID`)||e.has(`clients`))&&this.currentClientID){let e=this.currentClientID;L().then(t=>{this.currentClientID===e&&(Y(t,this._ownHiddenBadge)||(this._ownHiddenBadge=t))})}if(e.has(`gameMode`)||e.has(`clients`)||e.has(`teamCount`)||e.has(`nationCount`)||e.has(`isPublicGame`)||e.has(`myFriends`)||e.has(`currentClientID`)||e.has(`anonymizeNames`)){let e=this.getTeamList();this.computeTeamPreview(e),this.showTeamColors=e.length<=7}}disconnectedCallback(){super.disconnectedCallback(),this._clanUpdateTimeout!==null&&(window.clearTimeout(this._clanUpdateTimeout),this._clanUpdateTimeout=null)}render(){return g`
      <div class="border-t border-white/10 pt-6">
        <div class="flex justify-between items-center mb-4">
          <div
            class="text-xs font-bold text-white/40 uppercase tracking-widest"
          >
            ${this.activePlayers.length}
            ${this.activePlayers.length===1?x(`host_modal.player`):x(`host_modal.players`)}
            <span style="margin: 0 8px;">•</span>
            ${this.effectiveNationCount}
            ${this.effectiveNationCount===1?x(`host_modal.nation_player`):x(`host_modal.nation_players`)}
          </div>
        </div>
        <div
          class="players-list block rounded-lg border border-white/10 bg-white/5 p-2"
        >
          ${this.gameMode===b.Team?this.renderTeamMode():this.renderFreeForAll()}
        </div>
        ${this.renderSpectators()}
      </div>
    `}renderSpectators(){let e=this.spectators;return e.length===0?g``:g`
      <div class="mt-4">
        <div
          class="text-xs font-bold text-white/40 uppercase tracking-widest mb-4"
        >
          ${e.length}
          ${e.length===1?x(`host_modal.spectator`):x(`host_modal.spectators`)}
        </div>
        <div
          class="players-list block rounded-lg border border-white/10 bg-white/5 p-2"
        >
          ${z(e,e=>e.clientID??e.username,e=>this.renderPlayerChip(e))}
        </div>
      </div>
    `}createRenderRoot(){return this}renderTeamRowControls(e,t){return g`${this.renderRevealToggle(e.clientID)}${e.clientID===this.lobbyCreatorClientID?g`<span class="ml-2 text-[11px] text-green-300"
            >(${x(`host_modal.host_badge`)})</span
          >`:this.onKickPlayer?g`<button
              class="remove-player-btn ml-2"
              @click=${()=>this.onKickPlayer?.(e.clientID)}
              aria-label=${x(`host_modal.remove_player`,{username:t})}
            >
              <svg
                class="h-2.5 w-2.5 stroke-white"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
                stroke-linecap="round"
              >
                <line x1="4" y1="4" x2="12" y2="12" />
                <line x1="12" y1="4" x2="4" y2="12" />
              </svg>
            </button>`:g``}`}renderTeamPlayerRow(e,t,n){let r=this.getClientDisplayName(e),i=this.isCurrentPlayer(e)?`bg-malibu-blue/20 border-sky-500/40`:`bg-gray-700/70 border-transparent`;return n?g`<div
      class="px-2 py-1 rounded-sm mb-1 text-xs text-white border break-words flex items-center justify-between ${i}"
      style=${F(this.tagBackdrop(e))}
    >
      <span class="flex items-center gap-1 min-w-0">
        ${this.renderLevelBadge(e,t)}<span
          class="truncate text-white"
          >${r}</span
        >
        ${this.renderVerifiedBadge(e)} ${this.renderFriendBadge(e)}
      </span>
      ${this.renderTeamRowControls(e,r)}
    </div>`:g`<div
        class="px-2 py-1 rounded-sm mb-1 text-xs text-white border break-words ${i}"
        style=${F(this.tagBackdrop(e))}
      >
        ${this.renderLevelBadge(e,t)}${r}
        ${this.renderVerifiedBadge(e)} ${this.renderFriendBadge(e)}
      </div>`}renderAssignedTeamsColumn(e,t,n){return g`<div class="flex-1 flex flex-col gap-3 md:gap-4 md:pr-1">
      <div>
        <div class="font-semibold text-gray-200 mb-1 text-sm">
          ${x(`host_modal.assigned_teams`)}
        </div>
        ${n?g`<div
                class="bg-gray-800/80 border border-gray-700 rounded-xl p-4 text-xs italic text-gray-400"
              >
                ${x(`host_modal.teams_hidden_anonymized`)}
              </div>`:g`<div
                class="w-full grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3"
              >
                ${z(e,e=>e.team,e=>this.renderTeamCard(e,!1))}
              </div>`}
      </div>
      ${!n&&t.length>0?g`<div>
              <div class="font-semibold text-gray-200 mb-1 text-sm">
                ${x(`host_modal.empty_teams`)}
              </div>
              <div
                class="w-full grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3"
              >
                ${z(t,e=>e.team,e=>this.renderTeamCard(e,!0))}
              </div>
            </div>`:g``}
    </div>`}renderTeamMode(){let e=this.teamPreview.filter(e=>e.players.length>0||e.team===M.Nations),t=this.teamPreview.filter(e=>e.players.length===0&&e.team!==M.Nations),n=this.anonymizeNames&&this.teamPreview.length===0,r=this.anyVisibleLevelBadge(this.activePlayers);return g` <div
      class="flex flex-col md:flex-row gap-3 md:gap-4 items-stretch"
    >
      <div
        class="w-full md:w-60 bg-gray-800 p-2 border border-gray-700 rounded-lg"
      >
        <div class="font-bold mb-1.5 text-gray-300 text-sm">
          ${x(`host_modal.players`)}
        </div>
        ${z(this.activePlayers,e=>e.clientID??e.username,e=>this.renderTeamPlayerRow(e,r,n))}
      </div>
      ${this.renderAssignedTeamsColumn(e,t,n)}
    </div>`}renderRevealToggle(e){if(!this.onToggleNameReveal||!this.anonymizeNames)return g``;let t=this.nameReveals.includes(e);return g`<button
      @click=${()=>this.onToggleNameReveal?.(e)}
      title=${x(`host_modal.toggle_name_reveal`)}
      style="background:none;border:none;cursor:pointer;font-size:13px;line-height:1;margin-left:4px;opacity:${t?`1`:`0.35`};"
    >
      👁
    </button>`}renderPlayerChip(e){let t=this.getClientDisplayName(e);return g`<span
      class="player-tag ${this.isCurrentPlayer(e)?`current-player`:``}"
      style=${F(this.tagBackdrop(e))}
    >
      <span class="text-white"
        >${this.renderLevelBadge(e,!1)}${t}
        ${this.renderVerifiedBadge(e)}
        ${this.renderFriendBadge(e)}</span
      >
      ${this.renderRevealToggle(e.clientID)}
      ${e.clientID===this.lobbyCreatorClientID?g`<span class="host-badge"
              >(${x(`host_modal.host_badge`)})</span
            >`:this.onKickPlayer?g`<button
                class="remove-player-btn"
                @click=${()=>this.onKickPlayer?.(e.clientID)}
                aria-label=${x(`host_modal.remove_player`,{username:t})}
              >
                <svg
                  class="h-2.5 w-2.5 stroke-white"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.5"
                  stroke-linecap="round"
                >
                  <line x1="4" y1="4" x2="12" y2="12" />
                  <line x1="12" y1="4" x2="4" y2="12" />
                </svg>
              </button>`:g``}
    </span>`}renderFreeForAll(){return g`${z(this.activePlayers,e=>e.clientID??e.username,e=>this.renderPlayerChip(e))} `}renderTeamCard(e,t=!1){let n=e.team===M.Nations?this.effectiveNationCount:e.players.length,r=e.team===M.Nations?this.effectiveNationCount:this.teamMaxSize,i=this._teamClanTags.get(e.team)??null,a=_(e.team,i),o=this.anyVisibleLevelBadge(e.players);return g`
      <div
        class="bg-gray-800 border rounded-xl flex flex-col
          ${this.teamContainsCurrentPlayer(e)?`border-sky-500/60`:`border-gray-700`}"
      >
        <div
          class="px-2 py-1 font-bold flex items-center justify-between text-white rounded-t-xl text-[13px] gap-2 bg-gray-700/70"
        >
          <div class="flex items-center gap-1.5 min-w-0">
            ${this.showTeamColors?g` <span
                    class="inline-block w-2.5 h-2.5 rounded-full border-2 border-white/90 shadow-inner bg-(--bg) shrink-0"
                    style="--bg:${this.teamHeaderColor(e.team)};"
                  ></span>`:null}
            <span class="truncate">${a}</span>
          </div>
          <span class="text-white/90 font-bold text-[13px] shrink-0"
            >${n}/${r}</span
          >
        </div>
        <div class="p-2 ${t?``:`flex flex-col gap-1.5`}">
          ${t?g`<div class="text-[11px] italic text-gray-400">
                  ${x(`host_modal.empty_team`)}
                </div>`:z(e.players,e=>e.clientID??e.username,e=>{let t=this.getClientDisplayName(e);return g` <div
                      class="px-2 py-1 rounded-sm text-xs flex items-center justify-between border
                      ${this.isCurrentPlayer(e)?`bg-malibu-blue/20 border-sky-500/40`:`bg-gray-700/70 border-transparent`}"
                      style=${F(this.tagBackdrop(e))}
                    >
                      <span class="flex items-center gap-1 min-w-0">
                        ${this.renderLevelBadge(e,o)}
                        <span class="truncate text-white">${t}</span>
                        ${this.renderVerifiedBadge(e)}
                        ${this.renderFriendBadge(e)}
                      </span>
                      ${this.renderTeamRowControls(e,t)}
                    </div>`})}
        </div>
      </div>
    `}getTeamList(){if(this.gameMode!==b.Team)return[];let e=this.activePlayers.length+this.effectiveNationCount,n=this.teamCount;if(n===`Humans Vs Nations`)return[M.Humans,M.Nations];let r;if(typeof n==`number`)r=Math.max(2,n);else{let i=t(n)??2;r=Math.max(2,Math.ceil(e/i))}for(let e of this.activePlayers)e.teamIndex!==void 0&&e.teamIndex+1>r&&(r=e.teamIndex+1);return r<8?[M.Red,M.Blue,M.Yellow,M.Green,M.Purple,M.Orange,M.Teal].slice(0,r):Array.from({length:r},(e,t)=>`Team ${t+1}`)}teamHeaderColor(e){try{return this.theme.teamColor(e).toHex()}catch{return`#3b3f46`}}clearTeamPreviewState(){this.teamPreview=[],this.teamMaxSize=0,this._teamClanTags.clear(),this._clanUpdateTimeout!==null&&(window.clearTimeout(this._clanUpdateTimeout),this._clanUpdateTimeout=null)}computeTeamPreview(e=[]){if(this.gameMode!==b.Team){this.clearTeamPreviewState();return}if(this.teamCount===`Humans Vs Nations`){this.teamMaxSize=this.activePlayers.length,this.teamPreview=[{team:M.Humans,players:[...this.activePlayers]},{team:M.Nations,players:[]}],this.triggerClanUpdate();return}let n=new Map;for(let t of e)n.set(t,[]);let r=this.activePlayers.some(e=>e.teamIndex!==void 0);if(this.anonymizeNames&&!r){this.clearTeamPreviewState();return}if(r&&!this.anonymizeNames)for(let t of this.activePlayers){if(t.teamIndex===void 0)continue;let r=e[t.teamIndex],i=r===void 0?void 0:n.get(r);i&&i.push(t)}else{let t=this.activePlayers.map(e=>new A(e.username,C.Human,e.clientID,e.clientID,!1,e.clanTag,e.clientID===this.currentClientID&&!(this.anonymizeNames||this.userSettings.anonymousNames())?this.myFriends??[]:[],e.teamIndex??null)),r=D(t,e,this.teamCount,this.effectiveNationCount);for(let[e,t]of r.entries()){if(t===`kicked`)continue;let r=n.get(t);if(!r)continue;let i=this.clients.find(t=>t.clientID===e.clientID);i&&r.push(i)}}let i=t(this.teamCount);this.teamMaxSize=i===void 0?Math.max(1,Math.ceil((this.activePlayers.length+this.effectiveNationCount)/e.length)):i,this.teamPreview=e.map(e=>({team:e,players:n.get(e)??[]})),this.triggerClanUpdate()}triggerClanUpdate(){this._teamClanTags.size===0?this.updateTeamClanTags():this.scheduleClanUpdate()}scheduleClanUpdate(){this._clanUpdateTimeout===null&&(this._clanUpdateTimeout=window.setTimeout(()=>{this.updateTeamClanTags(),this._clanUpdateTimeout=null,this.requestUpdate()},500))}updateTeamClanTags(){this._teamClanTags.clear();for(let e of this.teamPreview){let t=j(e.players);this._teamClanTags.set(e.team,t)}}isCurrentPlayer(e){return!!this.currentClientID&&e.clientID===this.currentClientID}teamContainsCurrentPlayer(e){return e.players.some(e=>this.isCurrentPlayer(e))}getClientDisplayName(e){let t=a(e.username,e.clanTag);if(!this.userSettings.anonymousNames()||this.currentClientID&&e.clientID===this.currentClientID)return t;let n=m(e.username,C.Human)??e.username;return a(n,e.clanTag)}tagBackdrop(e){if(this.userSettings.anonymousNames()&&!this.isCurrentPlayer(e))return;let t=U(e.cardBackground,this._cosmetics,this._onArtLoaded);return t===null?void 0:H(t,this.isCurrentPlayer(e))}renderVerifiedBadge(e){let t=this.userSettings.anonymousNames()&&!this.isCurrentPlayer(e);return e.verified!==!0||t?g``:g`<svg
      viewBox="0 0 24 24"
      class="inline-block w-3.5 h-3.5 align-[-2px] text-blue-400 shrink-0"
      aria-label=${x(`username.verified_heading`)}
    >
      <circle cx="12" cy="12" r="10" fill="currentColor"></circle>
      <path
        d="M7.5 12.5l3 3 6-6.5"
        stroke="white"
        stroke-width="2.2"
        fill="none"
        stroke-linecap="round"
        stroke-linejoin="round"
      ></path>
    </svg>`}visibleLevelBadge(e){return this.isCurrentPlayer(e)?p(e.levelBadge)??this._ownHiddenBadge:this.userSettings.anonymousNames()?void 0:p(e.levelBadge)}anyVisibleLevelBadge(e){return e.some(e=>this.visibleLevelBadge(e)!==void 0)}renderLevelBadge(e,t){let n=this.visibleLevelBadge(e);return n===void 0?t?g`<span
            class="lobby-level-slot inline-block w-6 h-6 align-[-7px] shrink-0 mr-1.5"
            aria-hidden="true"
          ></span>`:g``:g`<level-badge
      stagger
      class="inline-block align-[-7px] shrink-0 mr-1.5"
      .level=${n.level}
      .prestige=${n.prestige}
      ?legend=${n.legend}
      size="24"
    ></level-badge>`}renderFriendBadge(e){return!this._viewerFriends.has(e.clientID)||this.isCurrentPlayer(e)||this.userSettings.anonymousNames()?g``:g`<svg
      viewBox="0 0 24 24"
      class="lobby-friend-badge inline-block w-4 h-4 align-[-3px] text-emerald-400 shrink-0"
      fill="currentColor"
      aria-label=${x(`friends.lobby_marker`)}
    >
      <title>${x(`friends.lobby_marker`)}</title>
      <circle cx="9" cy="8" r="3.6"></circle>
      <path
        d="M9 13.2c-3.4 0-6.3 1.7-6.3 3.9V20h12.6v-2.9c0-2.2-2.9-3.9-6.3-3.9z"
      ></path>
      <circle cx="17.4" cy="8.6" r="2.9"></circle>
      <path
        d="M17.4 13.4c-.7 0-1.3.06-1.9.18 1.2 1 1.9 2.24 1.9 3.52V20h5.4v-2.6c0-1.9-2.4-4-5.4-4z"
      ></path>
    </svg>`}};S([N({type:String})],X.prototype,`gameMode`,void 0),S([N({type:Array})],X.prototype,`clients`,void 0),S([v()],X.prototype,`teamPreview`,void 0),S([v()],X.prototype,`teamMaxSize`,void 0),S([N({type:String})],X.prototype,`lobbyCreatorClientID`,void 0),S([N({type:String})],X.prototype,`currentClientID`,void 0),S([N({attribute:`team-count`})],X.prototype,`teamCount`,void 0),S([N({type:Function})],X.prototype,`onKickPlayer`,void 0),S([N({type:Function})],X.prototype,`onToggleNameReveal`,void 0),S([N({type:Array})],X.prototype,`nameReveals`,void 0),S([N({type:Boolean})],X.prototype,`anonymizeNames`,void 0),S([N({type:Array})],X.prototype,`myFriends`,void 0),S([N({type:Number})],X.prototype,`nationCount`,void 0),S([N({type:Boolean})],X.prototype,`isPublicGame`,void 0),S([v()],X.prototype,`showTeamColors`,void 0),S([v()],X.prototype,`_ownHiddenBadge`,void 0),S([v()],X.prototype,`_cosmetics`,void 0),X=S([I(`lobby-player-view`)],X);function Z(){if(!P.isAvailable())return;let e=x(`public_lobby.invite_friends`);return g`<button
    data-test-invite-friends
    type="button"
    @click=${()=>void P.openInviteDialog()}
    class="flex items-center gap-1.5 bg-white/5 hover:bg-white/10 rounded-lg px-2 py-1 border border-white/10 text-white/60 hover:text-white text-xs font-bold uppercase tracking-widest transition-colors"
    title=${e}
    aria-label=${e}
  >
    <svg
      class="w-4 h-4"
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        d="M8 9a3 3 0 100-6 3 3 0 000 6zM8 11a6 6 0 00-6 6v1h12v-1a6 6 0 00-6-6zM16 7a1 1 0 00-2 0v2h-2a1 1 0 000 2h2v2a1 1 0 002 0v-2h2a1 1 0 000-2h-2V7z"
      ></path>
    </svg>
    ${e}
  </button>`}var Q=class extends y{constructor(...e){super(...e),this.scenario=null,this.name=null,this.nameFailed=!1,this.status=`loading`,this.brokenThumb=!1,this.shown=null,this.loads=0}createRenderRoot(){return this}willUpdate(e){if(!e.has(`scenario`))return;let t=this.scenario,n=t===null?null:`${t.id}:${t.version}:${t.hash}`;n!==this.shown&&(this.shown=n,this.name=null,this.nameFailed=!1,this.brokenThumb=!1,t!==null&&(this.load(t,!1),W(t.id).then(e=>{this.shown===n&&(typeof e==`string`?this.nameFailed=!0:this.name=e.name)})))}async load(e,t){let n=++this.loads;this.status=`loading`;try{let{bundle:r}=await q(e,t);if(n!==this.loads)return;this.status={nations:G(r.header).length}}catch(e){if(n!==this.loads)return;console.warn(`lobby scenario failed to load`,e),this.status={errorKey:K(e)}}}renderStatus(){let e=this.status;if(e===`loading`)return g`<div
        class="flex items-center gap-2 text-sm text-white/50"
        data-scenario-loading
      >
        <div
          class="size-4 shrink-0 rounded-full border-2 border-white/20 border-t-white animate-spin"
        ></div>
        ${x(`scenario_picker.downloading`)}
      </div>`;if(`nations`in e)return g`<div class="text-sm text-white/70" data-scenario-nations>
        ${x(`scenario_picker.playable_nations`,{count:e.nations})}
      </div>`;let t=this.scenario;return g`<div class="flex items-center gap-3">
      <div class="text-sm text-red-400" data-scenario-error>
        ${x(e.errorKey)}
      </div>
      ${t===null?h:g`<button
              type="button"
              class="px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors bg-white/5 hover:bg-white/10 text-white/80 border border-white/10"
              data-scenario-retry
              @click=${()=>void this.load(t,!0)}
            >
              ${x(`scenario_picker.retry`)}
            </button>`}
    </div>`}render(){let e=this.scenario;return e===null?h:g`<div
      class="flex items-start gap-4 rounded-xl border border-blue-500/30 bg-blue-500/10 p-4"
      data-lobby-scenario
    >
      ${this.brokenThumb?h:g`<img
              class="w-32 h-24 shrink-0 rounded-md object-cover bg-black/30 border border-white/10"
              src=${k(e.id,e.version)}
              alt=""
              @error=${()=>this.brokenThumb=!0}
            />`}
      <div class="flex-1 min-w-0 flex flex-col gap-1">
        <div
          class="text-[11px] font-bold uppercase tracking-wider text-blue-300/80"
        >
          ${x(`scenario_picker.lobby_label`)}
        </div>
        ${this.nameFailed?h:this.name===null?g`<div
                  class="h-7 w-48 max-w-full rounded bg-white/10 animate-pulse"
                  data-scenario-name-loading
                ></div>`:g`<div
                  class="text-lg font-bold text-white truncate"
                  data-scenario-name
                >
                  ${this.name}
                </div>`}
        ${this.renderStatus()}
      </div>
      ${this.onClear===void 0?h:g`<button
              type="button"
              class="px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors bg-white/5 hover:bg-white/10 text-white/80 border border-white/10"
              data-scenario-clear
              @click=${()=>this.onClear?.()}
            >
              ${x(`scenario_picker.remove`)}
            </button>`}
    </div>`}};S([N({attribute:!1})],Q.prototype,`scenario`,void 0),S([N({attribute:!1})],Q.prototype,`onClear`,void 0),S([v()],Q.prototype,`name`,void 0),S([v()],Q.prototype,`nameFailed`,void 0),S([v()],Q.prototype,`status`,void 0),S([v()],Q.prototype,`brokenThumb`,void 0),Q=S([I(`lobby-scenario-card`)],Q);export{Z as t};