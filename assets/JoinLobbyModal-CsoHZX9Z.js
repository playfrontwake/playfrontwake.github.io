import{$r as e,$s as t,Ar as n,Do as r,Fa as i,Ga as a,Hi as o,Ho as s,Ia as c,Jc as l,Kc as u,Ko as d,Mi as f,Mu as p,Na as m,No as h,Or as ee,Qo as g,Ra as _,Rs as v,So as y,To as b,Ul as x,Va as te,Wo as S,Yi as C,Ys as w,Zs as ne,_o as T,ai as re,as as E,bo as ie,ci as D,cr as O,cu as k,dc as A,ds as j,es as M,gn as ae,go as oe,ho as N,ki as P,kr as se,lu as F,ms as I,ni as L,or as R,pi as z,po as B,qo as V,rc as H,rr as U,sc as W,si as G,sr as K,vo as ce,yo as q,za as le,zi as ue}from"./index-B8Thjv12.js";import"./InsufficientCurrencyDialog-BTcoUtpU.js";import{t as de}from"./LobbyScenarioCard-BjZaJnFz.js";import"./PlutoniumIcon-CBsNxUF4.js";import{t as fe}from"./GameStartAlertController-_iZpFOj1.js";import{a as pe,d as me,p as he}from"./GameConfigHelpers-SZGsWJM_.js";import"./CopyButton-BtGb46GS.js";import{t as ge}from"./FeaturedPicks-CvqGYMTV.js";import{c as _e,i as ve}from"./CosmeticPreview-Cl_co8Mz.js";import"./CosmeticCard-B7Oz9hPn.js";import{n as ye}from"./PurchaseButton-D-ohvaKQ.js";import"./CosmeticPreviewModal-CQ6hOtWh.js";import"./InventoryBuyDialog-Bh1AWd0y.js";function be(e,t,n){let r=e.findIndex(e=>e.gameID===t),i=e[(r<0?e.length:r)-1];return i!==void 0&&i.startsAt===void 0&&!n(i)}var J={kind:`join_lobby`},Y=5,xe=83,Se=8,X=72,Ce=new Set([`pattern`,`skin`,`flag`,`crown`,`effect`]);function we(e){let t=e.filter(e=>e.relationship===`purchasable`&&Ce.has(e.type)),{deal:n,new:r,sale:i}=ge(t,1/0),a=[...n?[n]:[],...r,...i],o=new Set(a.flatMap(e=>e.map(e=>e.key))),s=e=>e.type===`pattern`||e.type===`skin`,c=[...f(t.filter(s)),...t.filter(e=>!s(e)).map(e=>[e])].filter(e=>!e.some(e=>o.has(e.key)));return[...a,...c].map(e=>e[0])}var Z=class extends ie{constructor(...e){super(...e),this.picks=[],this.perRow=Y,this.start=0,this.viewing=null,this.previewing=null,this.openedAs=null,this.tracker=null,this.loadSeq=0,this.resize=null,this.measured=null,this.onChanged=()=>{this.load()}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.tracker=new te,document.addEventListener(i,this.onChanged),document.addEventListener(`userMeResponse`,this.onChanged),this.load()}disconnectedCallback(){document.removeEventListener(i,this.onChanged),document.removeEventListener(`userMeResponse`,this.onChanged),this.tracker?.flush(),this.tracker?.dispose(),this.tracker=null,this.resize?.disconnect(),this.resize=null,this.measured=null,super.disconnectedCallback()}async load(){let e=++this.loadSeq;try{let[t,n]=await Promise.all([P(),v()]);if(e!==this.loadSeq)return;this.picks=we(o(t,n,null)),this.start>=this.picks.length&&(this.start=0)}catch{e===this.loadSeq&&(this.picks=[])}}updated(){this.watchWidth();let e=this.tracker;if(e!==null&&typeof IntersectionObserver<`u`){e.releaseDetached();for(let t of this.querySelectorAll(`[data-lobby-store-item][data-cosmetic-key]`))e.observe(t,t.dataset.cosmeticKey,J)}}trackClick(e){try{this.tracker?.click(e.key,J)}catch{}}watchWidth(){let e=this.querySelector(`[data-lobby-store]`);e!==this.measured&&typeof ResizeObserver<`u`&&(this.resize??=new ResizeObserver(([e])=>this.fit(e.contentRect.width)),this.resize.disconnect(),this.measured=e,e&&this.resize.observe(e))}fit(e){let t=Math.floor((e-X+Se)/91);this.perRow=Math.max(1,Math.min(Y,t))}visible(){let e=this.picks.length;return Array.from({length:Math.min(this.perRow,e)},(t,n)=>this.picks[(this.start+n)%e])}step(e){let t=this.picks.length;this.start=((this.start+e)%t+t)%t}renderArrow(e){if(this.picks.length<=this.perRow)return y;let t=e>0;return b`<button
      type="button"
      ?data-lobby-store-next=${t}
      ?data-lobby-store-previous=${!t}
      aria-label=${j(t?`public_lobby.store_row_next`:`public_lobby.store_row_previous`)}
      class="flex h-11 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-2xl font-bold text-white/60 hover:bg-white/10 hover:text-white"
      @click=${()=>this.step(e)}
    >
      ${t?`›`:`‹`}
    </button>`}open(e){this.trackClick(e),this.openedAs=a(),ye(e)?this.previewing=e:this.viewing=e}async buy(e,t,n){let r=await ue(e,t,J,void 0,this.openedAs,n);switch(r.kind){case`owned`:this.viewing=null,this.previewing=null,r.notice&&await B(r.notice);return;case`insufficient`:return r.info;case`unreachable`:await B(j(`win_modal.server_unreachable`));return;case`unconfirmed`:await B(j(`win_modal.purchase_unconfirmed`));return;case`signed_out`:case`failed`:await B(j(`win_modal.purchase_failed_not_charged`));return;default:return}}renderDialog(){let e=this.viewing;return e===null?y:b`<inventory-buy-dialog
      .resolved=${e}
      .onPurchase=${(t,n)=>this.buy(e,t,n)}
      .onClose=${()=>this.viewing=null}
    ></inventory-buy-dialog>`}renderPreview(){let e=this.previewing;return e===null?y:b`<cosmetic-preview-modal
      .resolved=${e}
      .action=${this.renderBuy(e)}
      @close-preview=${()=>this.previewing=null}
    ></cosmetic-preview-modal>`}renderBuy(e){let t=e.cosmetic;if(t===null)return;let n=C(t,`hard`),r=C(t,`soft`);return b`<purchase-button
      .priceHard=${n?.price??null}
      .priceSoft=${r?.price??null}
      .listPriceHard=${n?.listPrice??null}
      .listPriceSoft=${r?.listPrice??null}
      .promotion=${t.promotion??null}
      .rarity=${e.cosmetic?.rarity??`common`}
      .itemName=${_e(e)}
      .busyKey=${e.key}
      .onPurchaseHard=${n?t=>this.buy(e,`hard`,t):void 0}
      .onPurchaseSoft=${r?t=>this.buy(e,`soft`,t):void 0}
    ></purchase-button>`}render(){if(this.picks.length===0)return y;let e=this.visible();return b`
      <section data-lobby-store class="mt-6 pb-6">
        <h3
          class="mb-3 text-center text-[10px] font-bold uppercase tracking-widest text-white/40"
        >
          ${j(`public_lobby.store_row_title`)}
        </h3>
        <div class="flex items-center justify-center gap-1">
          ${this.renderArrow(-this.perRow)}
          <div
            class="grid gap-2"
            style="grid-template-columns: repeat(${e.length}, ${xe}px)"
          >
            ${e.map(e=>b`
                <button
                  type="button"
                  data-lobby-store-item
                  data-cosmetic-key=${e.key}
                  aria-label=${ve(e)}
                  class="block h-full min-w-0 cursor-pointer rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
                  @click=${()=>this.open(e)}
                >
                  <cosmetic-card
                    class="block h-full"
                    showNewBadge
                    compact
                    .showName=${!1}
                    .showSwatches=${!1}
                    .interactive=${!1}
                    .resolved=${e}
                  ></cosmetic-card>
                </button>
              `)}
          </div>
          ${this.renderArrow(this.perRow)}
        </div>
        ${this.renderDialog()} ${this.renderPreview()}
      </section>
    `}};N([T()],Z.prototype,`picks`,void 0),N([T()],Z.prototype,`perRow`,void 0),N([T()],Z.prototype,`start`,void 0),N([T()],Z.prototype,`viewing`,void 0),N([T()],Z.prototype,`previewing`,void 0),Z=N([q(`lobby-store-row`)],Z);var Q=`lobby_store`,$=class extends O{constructor(...e){super(...e),this.eventBus=null,this.players=[],this.playerCount=0,this.gameConfig=null,this.currentLobbyId=``,this.currentClientID=``,this.myFriends=[],this.clanOverflowBlocked=!1,this.nationCount=0,this.scenario=null,this.lobbyStartAt=null,this.serverTimeOffset=0,this.isConnecting=!0,this.lobbyCreatorClientID=null,this.hostedLobbies=[],this.hostedLobbiesLoaded=!1,this.scheduledQueue=null,this.boosted=null,this.publicQueues={},this.boostPriceHard=null,this.boostRequestInFlight=!1,this.boostRetryHeld=!1,this.showBoostConfirm=!1,this.insufficientInfo=null,this.showStoreRow=!1,this.storeArmDecidedFor=``,this.storeArmAwaitsAccount=!1,this.hardBalance=0,this.hostedServerTimeOffset=0,this.gameStartAlert=new fe(this,()=>this.currentLobbyId!==``),this.leaveLobbyOnClose=!0,this.countdownTimerId=null,this.handledJoinTimeout=!1,this.pendingPlayAttempt=!1,this.hostedLobbySocket=new n(e=>{this.hostedServerTimeOffset=h(e.serverTime),this.hostedLobbies=e.games?.hosted??[],this.publicQueues=e.games??{},this.hostedLobbiesLoaded=!0}),this.handleLobbyInfo=e=>{let t=e.lobby,n=this.clanOverflowBlocked;this.currentClientID=e.myClientID,this.myFriends=e.myFriends??[],this.clanOverflowBlocked=e.clanOverflowBlocked,this.isConnecting&&t.clients&&(this.isConnecting=!1),this.updateFromLobby({...t,startsAt:t.startsAt??void 0}),this.isSpectating&&this.clanOverflowBlocked?(!n||this.pendingPlayAttempt)&&this.showMessage(j(`private_lobby.clan_team_full`),`red`):n&&!this.clanOverflowBlocked&&!this.isSpectating&&this.showMessage(j(`private_lobby.clan_team_promoted`),`green`),this.pendingPlayAttempt=!1},this.onSessionReauth=()=>{this.storeArmDecidedFor=``,this.showStoreRow=!1,this.storeArmAwaitsAccount=!0},this.onExperimentsChanged=()=>{this.storeArmAwaitsAccount&&(this.storeArmAwaitsAccount=!1,this.requestUpdate())}}isPrivateLobby(){return this.gameConfig?.gameType===F.Private}get isSpectating(){return this.players.find(e=>e.clientID===this.currentClientID)?.spectator===!0}setSpectating(e){this.pendingPlayAttempt=!e,this.eventBus?.emit(new U(e))}renderHeaderSlot(){if(!this.currentLobbyId)return K({title:j(`private_lobby.title`),onBack:()=>this.closeAndLeave(),ariaLabel:j(`common.close`)});let e=this.gameConfig?.gameType===F.Public&&this.gameConfig.gameMode!==k.Team,t=this.gameConfig!==null&&!e,n=t?b`<copy-button .lobbyId=${this.currentLobbyId}></copy-button>`:void 0,r=t?de():void 0;return K({titleContent:b`<span class="${R}"
          >${j(`public_lobby.title`)}</span
        >
        <div class="ml-auto flex items-center gap-2">
          ${this.renderQueuePosition()}${this.renderBoost()}${this.gameStartAlert.renderBell()}
        </div>`,onBack:()=>this.closeAndLeave(),ariaLabel:j(`common.close`),rightContent:r?b`<div class="flex items-center gap-2">${n}${r}</div>`:n})}renderSpectateToggle(){if(this.isConnecting)return b``;let e=this.isSpectating,t=this.clanOverflowBlocked,n=e=>`px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-widest transition ${e?`bg-white text-black`:`text-white/60 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:text-white/60`}`;return b`
      <div class="flex items-center gap-1 rounded-xl bg-white/5 p-1">
        <button
          class=${n(!e)}
          ?disabled=${!e||t}
          title=${t?j(`private_lobby.clan_team_full`):y}
          @click=${()=>this.setSpectating(!1)}
        >
          ${j(`private_lobby.play`)}
        </button>
        <button
          class=${n(e&&!t)}
          ?disabled=${e&&!t}
          @click=${()=>this.setSpectating(!0)}
        >
          ${j(`private_lobby.spectate`)}
        </button>
      </div>
    `}queuePosition(){if(this.scheduledQueue===null||this.isConnecting)return null;let e=(this.publicQueues[this.scheduledQueue]??[]).findIndex(e=>e.gameID===this.currentLobbyId);return e<0?null:e+1}renderQueuePosition(){let e=this.queuePosition();return e===null?y:b`<span
      class="text-[10px] font-bold uppercase tracking-widest text-white/60 shrink-0 tabular-nums"
      >${j(`public_lobby.queue_position`,{position:e})}</span
    >`}renderBoost(){return this.scheduledQueue===null||this.isConnecting?y:this.boosted?b`<span
        class="px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full bg-green-500/15 text-green-400 border border-green-500/30 shrink-0"
        title=${j(`public_lobby.boosted_tooltip`)}
        >${j(`public_lobby.boosted`)}</span
      >`:this.boosted===null||this.boostPriceHard===null||!this.boostRetryHeld&&(this.lobbyStartAt!==null||!be(this.publicQueues[this.scheduledQueue]??[],this.currentLobbyId,e=>e.boosted===!0||e.custom===!0))?y:b`<button
      class="flex items-center gap-1.5 px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full bg-green-500/15 text-green-400 border border-green-500/30 hover:bg-green-500/25 transition-all shrink-0 disabled:opacity-50"
      title=${j(`public_lobby.boost_tooltip`)}
      ?disabled=${this.boostRequestInFlight}
      @click=${()=>this.showBoostConfirm=!0}
    >
      ${j(`public_lobby.boost`)}
      <plutonium-icon .size=${12}></plutonium-icon>
      <span class="tabular-nums">${this.boostPriceHard}</span>
    </button>`}async handleBoost(){let e=this.boostPriceHard,t=this.currentLobbyId;if(this.boostRequestInFlight||e===null||!t)return;this.boostRequestInFlight=!0;let n=await I(t);n.ok||this.currentLobbyId!==t||(this.boostRequestInFlight=!1,n.status===402?this.insufficientInfo={currency:j(`cosmetics.hard`),shortfall:Math.max(1,e-this.hardBalance),item:j(`public_lobby.boost_item`),canTopUp:!0}:(this.boostRetryHeld=n.status!==409&&n.status!==403,E(j(n.status===409?`public_lobby.boost_unavailable`:`public_lobby.boost_failed`),`red`,3e3)))}willUpdate(e){super.willUpdate(e),this.decideStoreArm()}decideStoreArm(){if(!this.isModalOpen||!this.currentLobbyId||this.isConnecting||this.storeArmAwaitsAccount||this.storeArmDecidedFor===this.currentLobbyId)return;this.storeArmDecidedFor=this.currentLobbyId;let e=le(Q);this.showStoreRow=e!==null&&e.variant!==`control`,e!==null&&_(Q,`ui`)}renderBody(){if(!this.currentLobbyId)return this.renderJoinForm();let e=this.lobbyStartAt===null?null:d(this.lobbyStartAt,this.serverTimeOffset),t=e===null?this.isPrivateLobby()?j(`private_lobby.joined_waiting`):j(`public_lobby.waiting_for_players`):e>0?j(`public_lobby.starting_in`,{time:M(e)}):j(`public_lobby.started`),n=this.gameConfig?.maxPlayers??0,r=this.players?.filter(e=>!e.spectator).length??0,i=this.isPrivateLobby()?this.lobbyCreatorClientID??``:``;return b`
      <div class="flex flex-col h-full">
        <div class="flex-1 custom-scrollbar p-6 space-y-4 mr-1">
          <jj-tracker></jj-tracker>
          ${this.isConnecting?b`
                  <div
                    class="min-h-[240px] flex flex-col items-center justify-center gap-4"
                  >
                    <div
                      class="w-12 h-12 border-4 border-white/20 border-t-white rounded-full animate-spin"
                    ></div>
                    <p class="text-center text-white/80 text-sm">
                      ${j(`public_lobby.connecting`)}
                    </p>
                  </div>
                `:b`
                  ${this.gameConfig?this.renderGameConfig():b``}
                  ${this.showStoreRow?b`<lobby-store-row></lobby-store-row>`:y}
                  ${this.players.length>0?b`
                          <lobby-player-view
                            class="mt-6"
                            .gameMode=${this.gameConfig?.gameMode??k.FFA}
                            .clients=${this.players}
                            .lobbyCreatorClientID=${i}
                            .currentClientID=${this.currentClientID}
                            .myFriends=${this.myFriends}
                            .anonymizeNames=${this.gameConfig?.anonymizeNames??!1}
                            .teamCount=${this.gameConfig?.playerTeams??2}
                            .isPublicGame=${this.gameConfig?.gameType===F.Public}
                            .nationCount=${this.scenario===null?pe(this.gameConfig?.nations??`default`,this.nationCount):0}
                          ></lobby-player-view>
                        `:``}
                `}
        </div>

        ${b`
          <div
            class="p-6 lg:p-6 border-t border-white/10 bg-black/60 backdrop-blur-md shrink-0 sticky bottom-0 z-10"
          >
            <div
              class="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 flex items-center justify-between gap-3"
            >
              <div class="flex flex-col">
                <span
                  class="text-[10px] font-bold uppercase tracking-widest text-white/40"
                  >${j(`public_lobby.status`)}</span
                >
                <span class="text-sm font-bold text-white">${t}</span>
              </div>
              ${this.renderSpectateToggle()}
              ${n>0?b`
                      <div
                        class="flex items-center gap-2 text-white/80 text-xs font-bold uppercase tracking-widest"
                      >
                        <span>${r}/${n}</span>
                        <svg
                          class="w-4 h-4 text-white"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.972 0 004 15v3H1v-3a3 3 0 013.75-2.906z"
                          ></path>
                        </svg>
                      </div>
                    `:b``}
            </div>
          </div>
        `}
        ${this.showBoostConfirm&&this.boostPriceHard!==null?b`<confirm-dialog
                .heading=${j(`public_lobby.boost_confirm_title`)}
                .message=${j(`public_lobby.boost_confirm_body`,{price:this.boostPriceHard})}
                variant="warning"
                .confirmText=${j(`public_lobby.boost_confirm`)}
                @cancel=${()=>this.showBoostConfirm=!1}
                @confirm=${()=>{this.showBoostConfirm=!1,this.handleBoost()}}
              ></confirm-dialog>`:``}
        <insufficient-currency-dialog
          .info=${this.insufficientInfo}
          @close=${()=>this.insufficientInfo=null}
        ></insufficient-currency-dialog>
      </div>
    `}renderJoinForm(){return b`
      <div class="custom-scrollbar p-6 space-y-4 mr-1">
        <form @submit=${this.joinLobbyFromInput}>
          <div class="flex flex-col gap-3">
            <div class="flex gap-2">
              <input
                type="text"
                id="lobbyIdInput"
                placeholder=${j(`private_lobby.enter_id`)}
                @keyup=${this.handleChange}
                class="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all font-mono text-sm tracking-wider"
              />
              <o-button
                variant="ghost"
                size="md"
                iconPosition="only"
                .title=${j(`common.paste`)}
                .icon=${b`<svg
                  stroke="currentColor"
                  fill="currentColor"
                  stroke-width="0"
                  viewBox="0 0 32 32"
                  height="18px"
                  width="18px"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M 15 3 C 13.742188 3 12.847656 3.890625 12.40625 5 L 5 5 L 5 28 L 13 28 L 13 30 L 27 30 L 27 14 L 25 14 L 25 5 L 17.59375 5 C 17.152344 3.890625 16.257813 3 15 3 Z M 15 5 C 15.554688 5 16 5.445313 16 6 L 16 7 L 19 7 L 19 9 L 11 9 L 11 7 L 14 7 L 14 6 C 14 5.445313 14.445313 5 15 5 Z M 7 7 L 9 7 L 9 11 L 21 11 L 21 7 L 23 7 L 23 14 L 13 14 L 13 26 L 7 26 Z M 15 16 L 25 16 L 25 28 L 15 28 Z"
                  ></path>
                </svg>`}
                @click=${this.pasteFromClipboard}
              ></o-button>
            </div>
            <div class="flex gap-2">
              <div class="flex-[2]">
                <o-button
                  title=${j(`private_lobby.join_lobby`)}
                  width="block"
                  submit
                ></o-button>
              </div>
              <div class="flex-1">
                <o-button
                  variant="ghost"
                  title=${j(`private_lobby.spectate`)}
                  width="block"
                  @click=${this.spectateLobbyFromInput}
                ></o-button>
              </div>
            </div>
          </div>
        </form>
        ${this.renderHostedLobbies()}
      </div>
    `}renderHostedLobbies(){let e;return e=this.hostedLobbiesLoaded?this.hostedLobbies.length===0?b`<p class="text-sm text-white/50">
        ${j(`private_lobby.no_open_lobbies`)}
      </p>`:b`<div class="flex flex-col gap-2">
        ${this.hostedLobbies.map(e=>this.renderHostedLobbyRow(e))}
      </div>`:b`<div class="flex justify-center py-3">
        <div
          class="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin"
        ></div>
      </div>`,b`
      <div class="pt-2">
        <div
          class="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-2"
        >
          ${j(`private_lobby.open_lobbies`)}
        </div>
        ${e}
      </div>
    `}renderHostedLobbyRow(e){let t=e.gameConfig,n=e.scenario,r=n?ee(n.id,()=>this.requestUpdate())??j(`scenario_picker.lobby_label`):t?S(t.gameMap)??t.gameMap:``,i=n?se(n.id,n.version):t?m(`maps/${encodeURIComponent(g(t.gameMap))}/thumbnail.webp`):``,a=t&&!n?D(t,null):[],o=n?0:t?.disabledUnits?.length??0,c=e.featured?e.label:void 0,l=c===void 0?`text-white`:{gold:`text-amber-300`,blue:`text-sky-300`,green:`text-emerald-300`,red:`text-rose-300`}[e.accent??`gold`],u=t?s(t):``,f=c?[r,u].filter(Boolean).join(` · `):u,p=e.startsAt??e.autoStartAt,h=p===void 0?void 0:d(p,this.hostedServerTimeOffset);return b`
      <button
        type="button"
        @click=${()=>this.joinHostedLobby(e)}
        class="w-full px-3 py-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 active:bg-white/15 transition-all flex items-center gap-3 text-left"
      >
        <img
          src=${i}
          alt=${r}
          class="w-12 h-12 rounded-lg object-cover border border-white/10 shrink-0"
          @error=${e=>{e.target.style.display=`none`}}
        />
        <div class="flex flex-col flex-1 min-w-0">
          <div class="flex items-center gap-2 min-w-0">
            <span class="text-sm font-bold truncate ${l}"
              >${c??r}</span
            >
            ${e.custom?b`<span
                    class="px-1.5 py-0.5 bg-orange-500 text-white text-[10px] rounded font-bold uppercase tracking-wider shrink-0"
                    >${j(`public_lobby.custom`)}</span
                  >`:``}
          </div>
          <span class="text-xs text-white/60">${f}</span>
          ${a.length>0||o>0?b`<div class="flex flex-wrap gap-1 mt-1">
                  ${a.map(e=>b`<span
                      class="px-1.5 py-0.5 bg-white/10 text-white/70 text-[10px] rounded font-bold"
                      >${G(e)}</span
                    >`)}
                  ${o>0?b`<span
                          class="px-1.5 py-0.5 bg-red-500/20 text-red-200 text-[10px] rounded font-bold border border-red-500/30"
                          >${j(`private_lobby.disabled_units`)}:
                          ${o}</span
                        >`:``}
                </div>`:``}
        </div>
        <div class="flex flex-col items-end gap-1 shrink-0">
          <div class="flex items-center gap-1 text-white/80 text-xs font-bold">
            ${e.numClients}${t?.maxPlayers?`/${t.maxPlayers}`:``}
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path
                d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.972 0 004 15v3H1v-3a3 3 0 013.75-2.906z"
              ></path>
            </svg>
          </div>
          ${h===void 0?``:b`<span
                  class="text-amber-300 text-xs font-bold tabular-nums"
                  title=${j(`host_modal.auto_start_timer`)}
                  >${h>0?M(h):j(`public_lobby.starting_game`)}</span
                >`}
        </div>
      </button>
    `}async joinHostedLobby(e){let t=e.gameID;this.startTrackingLobby(t,e);try{await this.checkActiveLobby(t)||(this.resetTrackingState(),this.showMessage(j(`private_lobby.not_found`),`red`))}catch(e){console.error(`Error joining hosted lobby:`,e),this.resetTrackingState(),this.showMessage(j(`private_lobby.error`),`red`)}}onOpen(e){this.leaveLobbyOnClose=!0,this.hostedLobbiesLoaded=!1,this.hostedLobbySocket.start(),v().then(e=>{this.hardBalance=e===!1?0:e.player.currency?.hard??0}),P().then(e=>{this.boostPriceHard=e?.mapBoost?.priceHard??null});let t=typeof e?.lobbyId==`string`?e.lobbyId:``,n=e?.lobbyInfo;t&&(this.startTrackingLobby(t,n),n||this.handleUrlJoin(t,e?.spectate===!0))}async handleUrlJoin(e,t=!1){try{if(await this.checkActiveLobby(e,t))return;switch(await this.checkArchivedGame(e)){case`success`:case`redirected`:return;case`not_found`:this.resetTrackingState(),this.showMessage(j(`private_lobby.not_found`),`red`);return;case`version_mismatch`:this.resetTrackingState(),this.showMessage(j(`private_lobby.version_mismatch`),`red`);return;case`error`:this.resetTrackingState(),this.showMessage(j(`private_lobby.error`),`red`);return}}catch(e){console.warn(`Error checking lobby from URL:`,e),this.resetTrackingState(),this.showMessage(j(`private_lobby.error`),`red`)}}startTrackingLobby(e,t){this.currentLobbyId=e,this.currentClientID=``,this.myFriends=[],this.clanOverflowBlocked=!1,this.pendingPlayAttempt=!1,this.gameConfig=null,this.players=[],this.nationCount=0,this.scenario=null,this.lobbyStartAt=null,this.serverTimeOffset=0,this.lobbyCreatorClientID=null,this.resetBoost(),this.gameStartAlert.reset(),this.isConnecting=!0,this.handledJoinTimeout=!1,this.startLobbyUpdates(),t&&(this.updateFromLobby(t),`clients`in t&&t.clients&&(this.isConnecting=!1))}resetTrackingState(){this.stopLobbyUpdates(),this.currentLobbyId=``,this.currentClientID=``,this.myFriends=[],this.clanOverflowBlocked=!1,this.pendingPlayAttempt=!1,this.isConnecting=!1}leaveLobby(){this.currentLobbyId&&this.dispatchEvent(new CustomEvent(`leave-lobby`,{detail:{lobby:this.currentLobbyId},bubbles:!0,composed:!0}))}confirmBeforeClose(){return!this.currentLobbyId||this.confirmClose(j(`host_modal.leave_confirmation`))}onClose(){this.hostedLobbySocket.stop(),this.hostedLobbies=[],this.hostedLobbiesLoaded=!1,this.clearCountdownTimer(),this.stopLobbyUpdates(),this.leaveLobbyOnClose&&(this.leaveLobby(),this.updateHistory(`/`)),this.lobbyIdInput&&(this.lobbyIdInput.value=``),this.gameConfig=null,this.players=[],this.currentLobbyId=``,this.currentClientID=``,this.myFriends=[],this.clanOverflowBlocked=!1,this.pendingPlayAttempt=!1,this.nationCount=0,this.scenario=null,this.lobbyStartAt=null,this.serverTimeOffset=0,this.lobbyCreatorClientID=null,this.resetBoost(),this.publicQueues={},this.gameStartAlert.reset(),this.isConnecting=!0,this.storeArmDecidedFor=``,this.showStoreRow=!1}resetBoost(){this.scheduledQueue=null,this.boosted=null,this.boostRequestInFlight=!1,this.boostRetryHeld=!1,this.showBoostConfirm=!1,this.insufficientInfo=null}connectedCallback(){super.connectedCallback(),document.addEventListener(`session-reauth`,this.onSessionReauth),document.addEventListener(c,this.onExperimentsChanged)}disconnectedCallback(){document.removeEventListener(`session-reauth`,this.onSessionReauth),document.removeEventListener(c,this.onExperimentsChanged),this.hostedLobbySocket.stop(),this.clearCountdownTimer(),this.stopLobbyUpdates(),super.disconnectedCallback()}closeAndLeave(){this.leaveLobby();try{this.updateHistory(`/`)}catch(e){console.warn(`Failed to restore URL on leave:`,e)}this.leaveLobbyOnClose=!1,this.close()}disarmLeaveOnClose(){this.leaveLobbyOnClose=!1}closeWithoutLeaving(){this.disarmLeaveOnClose(),this.close()}updateHistory(e){r.isOnGamePortal()||history.replaceState(null,``,e)}renderGameConfig(){if(!this.gameConfig)return b``;if(this.scenario!==null)return b`<lobby-scenario-card
        class="block mb-6"
        .scenario=${this.scenario}
      ></lobby-scenario-card>`;let t=this.gameConfig,n=S(t.gameMap),r=g(t.gameMap),i=m(`maps/${encodeURIComponent(r)}/thumbnail.webp`),a=s(t),o=D(t,this.nationCount).map(t=>b`<span class="${e}"
          >${G(t)}</span
        >`),c=p.find(e=>e.type===t.gameMap),l=me(c);return b`
      <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-3">
        <span class="text-lg font-bold text-white">${n}</span>
        <span class="text-sm text-white/60">${a}</span>
      </div>
      <div class="flex flex-col sm:flex-row gap-4 mb-6">
        <div
          data-test-map-preview
          class="flex items-center justify-center w-full ${o.length>0||l?`sm:w-3/5`:``} shrink-0 rounded-lg border border-white/10 bg-black/20 overflow-hidden"
        >
          <img
            src=${i}
            alt=${n??t.gameMap}
            class="block w-full max-h-60 object-contain"
            @error=${e=>{let t=e.target.parentElement;t&&(t.style.display=`none`)}}
          />
        </div>
        ${o.length>0||l?b`<div class="flex flex-col gap-3 min-w-0 flex-1">
                ${o.length>0?b`<div
                        data-test-lobby-settings
                        class="flex flex-wrap content-start gap-1 uppercase"
                      >
                        ${o}
                      </div>`:b``}
                ${l?b`<div
                        data-test-map-details
                        class="flex flex-col gap-1 text-xs text-white/80"
                      >
                        ${he(c)}
                      </div>`:b``}
              </div>`:b``}
      </div>
      ${L(t,`mt-4 mb-6`)} ${re(t,`mt-4 mb-6`)}
    `}updateFromLobby(e){if(this.players=`clients`in e?e.clients??[]:[],`serverTime`in e&&typeof e.serverTime==`number`&&(this.serverTimeOffset=h(e.serverTime)),this.lobbyStartAt=e.startsAt??null,this.syncCountdownTimer(),this.scenario=(`scenario`in e?e.scenario:void 0)??null,e.gameConfig){let t=this.gameConfig?.gameMap!==e.gameConfig.gameMap;this.gameConfig=e.gameConfig,t&&this.loadNationCount()}this.lobbyCreatorClientID=`lobbyCreatorClientID`in e?e.lobbyCreatorClientID??null:null;let t=A.safeParse(e.publicGameType);this.scheduledQueue=t.success&&e.gameConfig?.gameType===F.Public?t.data:null;let n=`boostedBy`in e?e.boostedBy:void 0,r=n!==void 0||`boosted`in e&&e.boosted===!0,i=this.players.find(e=>e.clientID===n);r&&this.boosted===!1&&i!==void 0&&E(j(`public_lobby.boosted_by`,{name:i.username}),`green`),this.boosted=r}startLobbyUpdates(){this.stopLobbyUpdates(),this.eventBus?this.eventBus.on(W,this.handleLobbyInfo):console.warn(`JoinLobbyModal: eventBus not set, cannot subscribe to lobby updates`)}stopLobbyUpdates(){this.eventBus?.off(W,this.handleLobbyInfo)}syncCountdownTimer(){this.lobbyStartAt===null?this.clearCountdownTimer():this.countdownTimerId===null&&(this.countdownTimerId=window.setInterval(()=>{this.checkForJoinTimeout(),this.requestUpdate()},1e3))}clearCountdownTimer(){this.countdownTimerId!==null&&(clearInterval(this.countdownTimerId),this.countdownTimerId=null)}checkForJoinTimeout(){!this.handledJoinTimeout&&this.isConnecting&&this.lobbyStartAt!==null&&this.isModalOpen&&(V(this.serverTimeOffset)<this.lobbyStartAt||(this.handledJoinTimeout=!0,window.dispatchEvent(new CustomEvent(`show-message`,{detail:{message:j(`public_lobby.join_timeout`),color:`red`,duration:3500}})),this.closeAndLeave()))}async loadNationCount(){if(!this.gameConfig||this.gameConfig.gameMap===`Custom`){this.nationCount=0;return}let e=this.gameConfig.gameMap;try{let t=await z.getMapData(e).manifest();this.gameConfig?.gameMap===e&&(this.nationCount=t.nations.length)}catch(t){console.warn(`Failed to load nation count`,t),this.gameConfig?.gameMap===e&&(this.nationCount=0)}}isValidLobbyId(e){return x.test(e)}normalizeLobbyId(e){let t=e.trim();if(!t)return null;let n=this.extractLobbyIdFromUrl(t).trim();return this.isValidLobbyId(n)?n:null}sanitizeForLog(e){return e.replace(/[\r\n]/g,``)}extractLobbyIdFromUrl(e){if(!e.startsWith(`http`))return e;try{let t=new URL(e);for(let e of[`gdgameId`,`gameId`]){let n=t.searchParams.get(e);if(n&&x.test(n))return n}let n=t.pathname.match(/game\/([^/]+)/)?.[1];return n&&x.test(n)?n:e}catch(t){return console.warn(`Failed to parse lobby URL`,t),e}}setLobbyId(e){this.lobbyIdInput&&(this.lobbyIdInput.value=this.extractLobbyIdFromUrl(e))}handleChange(e){let t=e.target.value.trim();this.setLobbyId(t)}async pasteFromClipboard(){try{let e=await navigator.clipboard.readText();this.setLobbyId(e)}catch(e){console.warn(`Failed to read clipboard contents: `,e)}}joinLobbyFromInput(e){return e.preventDefault(),this.enterLobbyFromInput(!1)}spectateLobbyFromInput(){return this.enterLobbyFromInput(!0)}async enterLobbyFromInput(e){let t=this.normalizeLobbyId(this.lobbyIdInput.value);if(!t)this.showMessage(j(`private_lobby.not_found`),`red`);else{this.lobbyIdInput.value=t,console.log(`Joining lobby with ID: ${this.sanitizeForLog(t)}`),this.startTrackingLobby(t);try{if(await this.checkActiveLobby(t,e))return;switch(await this.checkArchivedGame(t)){case`success`:case`redirected`:return;case`not_found`:this.resetTrackingState(),this.showMessage(j(`private_lobby.not_found`),`red`);return;case`version_mismatch`:this.resetTrackingState(),this.showMessage(j(`private_lobby.version_mismatch`),`red`);return;case`error`:this.resetTrackingState(),this.showMessage(j(`private_lobby.error`),`red`);return}}catch(e){console.warn(`Error checking lobby existence:`,e),this.resetTrackingState(),this.showMessage(j(`private_lobby.error`),`red`)}}}showMessage(e,t=`green`){window.dispatchEvent(new CustomEvent(`show-message`,{detail:{message:e,duration:3e3,color:t}}))}async checkActiveLobby(e,t=!1){if(await w(),ne(e,t))return!0;let n;try{let t=`${l.gameHttpBase(e)}/${l.gameWorkerPath(e)}/api/game/${e}/exists`;n=await fetch(t,{method:`GET`,headers:{"Content-Type":`application/json`}})}catch{return!1}if(!n.ok||!(n.headers.get(`content-type`)??``).includes(`application/json`))return!1;let r;try{r=await n.json()}catch(e){return console.warn(`Failed to parse active lobby response`,e),!1}return r.exists?(this.showMessage(j(t?`private_lobby.spectating`:`private_lobby.joined_waiting`)),this.dispatchEvent(new CustomEvent(`join-lobby`,{detail:{gameID:e,source:`private`,spectator:t},bubbles:!0,composed:!0,cancelable:!0})),!0):!1}async checkArchivedGame(e){let t=await fetch(`${u()}/game/${e}`,{method:`GET`,headers:{"Content-Type":`application/json`}});if(t.status===404)return`not_found`;if(t.status!==200)return`error`;let n=await t.json(),r=H.safeParse(n);if(!r.success)return`version_mismatch`;let i=l.gitCommit();if(i!==`DEV`&&r.data.gitCommit!==i){let t=this.sanitizeForLog(e);return console.warn(`Git commit hash mismatch for game ${t}`,n.details),await this.redirectToVersionedShell(e)?`redirected`:`version_mismatch`}return this.leaveLobbyOnClose=!1,ae(e,r.data)?(this.close(),`success`):(this.dispatchEvent(new CustomEvent(`join-lobby`,{detail:{gameID:e,gameRecord:r.data,source:`private`},bubbles:!0,composed:!0,cancelable:!0})),`success`)}async redirectToVersionedShell(e){let n=await t(l.jwtAudience(),e,window.location.hostname);return n!==null&&(window.location.href=n,!0)}};N([oe(`#lobbyIdInput`)],$.prototype,`lobbyIdInput`,void 0),N([ce({attribute:!1})],$.prototype,`eventBus`,void 0),N([T()],$.prototype,`players`,void 0),N([T()],$.prototype,`playerCount`,void 0),N([T()],$.prototype,`gameConfig`,void 0),N([T()],$.prototype,`currentLobbyId`,void 0),N([T()],$.prototype,`currentClientID`,void 0),N([T()],$.prototype,`myFriends`,void 0),N([T()],$.prototype,`clanOverflowBlocked`,void 0),N([T()],$.prototype,`nationCount`,void 0),N([T()],$.prototype,`scenario`,void 0),N([T()],$.prototype,`lobbyStartAt`,void 0),N([T()],$.prototype,`serverTimeOffset`,void 0),N([T()],$.prototype,`isConnecting`,void 0),N([T()],$.prototype,`lobbyCreatorClientID`,void 0),N([T()],$.prototype,`hostedLobbies`,void 0),N([T()],$.prototype,`hostedLobbiesLoaded`,void 0),N([T()],$.prototype,`scheduledQueue`,void 0),N([T()],$.prototype,`boosted`,void 0),N([T()],$.prototype,`publicQueues`,void 0),N([T()],$.prototype,`boostPriceHard`,void 0),N([T()],$.prototype,`boostRequestInFlight`,void 0),N([T()],$.prototype,`boostRetryHeld`,void 0),N([T()],$.prototype,`showBoostConfirm`,void 0),N([T()],$.prototype,`insufficientInfo`,void 0),N([T()],$.prototype,`showStoreRow`,void 0),$=N([q(`join-lobby-modal`)],$);export{$ as JoinLobbyModal};