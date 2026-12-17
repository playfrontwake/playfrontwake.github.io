const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./WorkerClient-Cdh48N1X.js","./rolldown-runtime-DRW34idl.js","./index-DMCBZdJD.js","./vendor-C9ox6zgW.js","./index-AyMiW4LD.css","./ScenarioStart-BbyRdTrs.js","./ScenarioBundle-D6Bvi5D0.js","./BrowserGzip-eFMswVgo.js"])))=>i.map(i=>d[i]);
import{$c as e,Br as t,Bu as n,Cu as r,D as i,Di as a,Do as o,Gi as s,Ho as c,Ii as l,Io as ee,Kc as u,Ku as d,Lr as f,Mo as p,Ni as m,No as h,O as te,Oo as ne,Pa as g,Po as _,Ra as v,Sr as re,Ts as y,Tu as b,Ur as ie,Vo as x,Wu as ae,Yo as oe,Zi as S,bu as C,el as se,is as ce,jo as w,ko as T,ll as le,ms as ue,qa as de,w as fe,wu as E,xr as pe,xu as D,ys as O,za as k,zo as A}from"./index-DMCBZdJD.js";import{a as me,i as he}from"./ScenarioPickerPanel-DDmYtcP9.js";import{a as j,i as ge,n as _e,r as ve,t as ye}from"./SavedGamesApi-D0_mW9y5.js";import{a as M,o as N,r as be,t as xe}from"./ScenarioPicker-vCCqY8Zj.js";import{s as Se}from"./ScenariosApi-Cxt9HgN2.js";import{o as P,t as Ce}from"./ScenarioBundle-D6Bvi5D0.js";import{a as we,c as F,i as Te,l as I,n as Ee,o as L,r as R,s as z,t as De,u as B}from"./GameConfigHelpers-BYyq-_jn.js";var V=/^[A-Za-z0-9_-]{1,64}$/;function H(e){let t=e.trim();if(V.test(t))return t;try{let e=new URL(t),n=new URLSearchParams(e.hash.slice(1)).get(`save`);return n!==null&&V.test(n)?n:null}catch{return null}}function Oe(e){return`${le.shareOrigin()}/#modal=single-player&save=${encodeURIComponent(e)}`}var U=class extends _{constructor(...e){super(...e),this.signedIn=!1,this.sharedId=null,this.busy=!1,this.expanded=!1,this.saves=`loading`,this.shared=null,this.renamingId=null,this.renameValue=``,this.pendingId=null,this.rowError=null,this.codeValue=``,this.codeInvalid=!1}createRenderRoot(){return this}willUpdate(e){e.has(`signedIn`)&&e.get(`signedIn`)!==void 0&&this.refresh(),e.has(`sharedId`)&&(this.sharedId!==null&&this.expand(),this.loadShared())}expand(){this.expanded||(this.expanded=!0,this.refresh())}toggle(){this.expanded?this.expanded=!1:this.expand()}async refresh(){if(!this.signedIn||!this.expanded)return;this.saves=`loading`;let e=await ge();this.saves=e===!1?`error`:e}async loadShared(){let e=this.sharedId;if(e===null){this.shared=null;return}this.shared=`loading`;let t=await ve(e);this.sharedId===e&&(this.shared=t)}load(e,t){this.dispatchEvent(new CustomEvent(`load-saved-game`,{detail:{id:e,shared:t},bubbles:!0,composed:!0}))}openCode(e){e?.preventDefault();let t=H(this.codeValue);this.codeInvalid=t===null,t!==null&&(this.codeValue=``,t===this.sharedId?this.loadShared():this.dispatchEvent(new CustomEvent(`open-shared-save`,{detail:t,bubbles:!0,composed:!0})))}async pasteCode(){try{this.codeValue=(await navigator.clipboard.readText()).trim(),this.codeInvalid=!1}catch(e){console.warn(`Failed to read clipboard contents: `,e)}}replace(e){Array.isArray(this.saves)&&(this.saves=this.saves.map(t=>t.id===e.id?e:t))}errorText(e,t){return y(e===`rejected`?t?`saved_games.error.name_not_shareable`:`saved_games.error.name_invalid`:e===`not_found`?`saved_games.error.not_found`:`saved_games.error.request_failed`)}async run(e,t,n){this.pendingId=e.id,this.rowError=null;try{let r=await t();return typeof r==`string`?(this.rowError={id:e.id,message:this.errorText(r,n)},!1):(this.replace(r),!0)}finally{this.pendingId=null}}async toggleShared(e){let t=!e.public;await this.run(e,()=>j(e.id,{public:t}),t)&&t&&await this.copyLink(e.id)}async copyLink(e){try{await oe(Oe(e)),O(y(`saved_games.link_copied`),`green`)}catch{O(y(`saved_games.error.copy_failed`),`red`)}}startRename(e){this.renamingId=e.id,this.renameValue=e.name,this.rowError=null}async submitRename(e){let t=this.renameValue.trim();(t===``||t===e.name||await this.run(e,()=>j(e.id,{name:t}),e.public))&&(this.renamingId=null)}async deleteSave(e){if(await ne(y(`saved_games.delete_confirm`,{name:e.name}))){this.pendingId=e.id,this.rowError=null;try{let t=await ye(e.id);if(t===!0||t===`not_found`){Array.isArray(this.saves)&&(this.saves=this.saves.filter(t=>t.id!==e.id));return}this.rowError={id:e.id,message:this.errorText(t,!1)}}finally{this.pendingId=null}}}details(e){return[ce(e.map)??e.map,ue(e.tick/10),new Date(e.createdAt).toLocaleDateString()].join(` · `)}button(e,t,n={}){let r=n.primary?`bg-blue-600 hover:bg-blue-500 text-white`:`bg-white/5 hover:bg-white/10 text-white/80 border border-white/10`;return A`<button
      type="button"
      class="px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${r}"
      data-action=${n.attr??``}
      ?disabled=${n.disabled??!1}
      @click=${t}
    >
      ${e}
    </button>`}renderCodeForm(){return A`<form class="flex flex-col gap-1" @submit=${this.openCode}>
      <div class="flex gap-2">
        <input
          type="text"
          class="flex-1 min-w-0 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
          placeholder=${y(`saved_games.code_placeholder`)}
          aria-label=${y(`saved_games.code_placeholder`)}
          data-save-code
          aria-invalid=${this.codeInvalid?`true`:`false`}
          aria-errormessage=${this.codeInvalid?`saved-game-code-error`:ee}
          .value=${this.codeValue}
          @input=${e=>{this.codeValue=e.target.value,this.codeInvalid=!1}}
        />
        ${this.button(y(`common.paste`),()=>void this.pasteCode(),{attr:`paste-code`})}
        ${this.button(y(`saved_games.open`),()=>this.openCode(),{primary:!0,disabled:this.codeValue.trim()===``,attr:`open-code`})}
      </div>
      ${this.codeInvalid?A`<div
              id="saved-game-code-error"
              class="text-xs text-red-400"
              data-code-error
            >
              ${y(`saved_games.error.code_invalid`)}
            </div>`:null}
    </form>`}renderShared(){let e=this.shared;if(e===null)return null;let t;return t=e===`loading`?A`<div class="text-sm text-white/50">
        ${y(`saved_games.loading`)}
      </div>`:typeof e==`string`?A`<div class="text-sm text-red-400" data-shared-error>
        ${y(e===`not_found`?`saved_games.error.shared_not_found`:`saved_games.error.request_failed`)}
      </div>`:A`<div class="flex items-center gap-3">
        <div class="flex-1 min-w-0">
          <div class="font-semibold text-white truncate">${e.name}</div>
          <div class="text-xs text-white/50">${this.details(e)}</div>
        </div>
        ${this.button(y(`saved_games.play`),()=>this.load(e.id,!0),{primary:!0,disabled:this.busy,attr:`play-shared`})}
      </div>`,A`<div
      class="rounded-xl border border-blue-500/30 bg-blue-500/10 p-4"
      data-shared-save
    >
      <div
        class="mb-2 text-[11px] font-bold uppercase tracking-wider text-blue-300/80"
      >
        ${y(`saved_games.shared_title`)}
      </div>
      ${t}
    </div>`}renderRow(e){let t=this.pendingId===e.id,n=this.renamingId===e.id,r=this.rowError?.id===e.id?this.rowError.message:null;return A`<li
      class="flex flex-col gap-2 rounded-lg bg-white/5 border border-white/10 p-3"
      data-save-id=${e.id}
    >
      <div class="flex items-center gap-3">
        <div class="flex-1 min-w-0">
          ${n?A`<input
                  class="w-full rounded-md bg-black/30 border border-white/20 px-2 py-1 text-sm text-white"
                  maxlength="64"
                  aria-label=${y(`saved_games.rename`)}
                  .value=${this.renameValue}
                  @input=${e=>this.renameValue=e.target.value}
                  @keydown=${t=>{t.key===`Enter`&&this.submitRename(e),t.key===`Escape`&&(t.stopPropagation(),this.renamingId=null)}}
                />`:A`<div class="flex items-center gap-2">
                  <span class="font-semibold text-white truncate"
                    >${e.name}</span
                  >
                  ${e.public?A`<span
                          class="shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-green-500/20 text-green-300"
                          >${y(`saved_games.shared_badge`)}</span
                        >`:null}
                </div>`}
          <div class="text-xs text-white/50">${this.details(e)}</div>
        </div>
        ${this.button(y(`saved_games.play`),()=>this.load(e.id,!1),{primary:!0,disabled:this.busy||t,attr:`play`})}
      </div>
      <div class="flex flex-wrap gap-2">
        ${n?A`${this.button(y(`saved_games.rename_save`),()=>void this.submitRename(e),{disabled:t,attr:`rename-save`})}
              ${this.button(y(`common.cancel`),()=>this.renamingId=null,{disabled:t})}`:this.button(y(`saved_games.rename`),()=>this.startRename(e),{disabled:t,attr:`rename`})}
        ${this.button(y(e.public?`saved_games.unshare`:`saved_games.share`),()=>void this.toggleShared(e),{disabled:t,attr:`toggle-share`})}
        ${e.public?this.button(y(`saved_games.copy_link`),()=>void this.copyLink(e.id),{attr:`copy-link`}):null}
        ${this.button(y(`saved_games.delete`),()=>void this.deleteSave(e),{disabled:t,attr:`delete`})}
      </div>
      ${r===null?null:A`<div class="text-xs text-red-400" data-row-error>
              ${r}
            </div>`}
    </li>`}renderOwn(){if(!this.signedIn)return null;let e=this.saves,t;return t=e===`loading`?A`<div class="text-sm text-white/50">
        ${y(`saved_games.loading`)}
      </div>`:e===`error`?A`<div class="text-sm text-red-400">
        ${y(`saved_games.error.list_failed`)}
      </div>`:e.length===0?A`<div class="text-sm text-white/50" data-saves-empty>
        ${y(`saved_games.empty`)}
      </div>`:A`<ul class="flex flex-col gap-2">
        ${e.map(e=>this.renderRow(e))}
      </ul>`,A`<div data-own-saves>${t}</div>`}render(){let e=this.expanded;return A`<div class="w-full">
      <button
        type="button"
        aria-expanded=${e}
        data-saved-games-toggle
        @click=${this.toggle}
        class="w-full flex items-center gap-3 px-4 py-3 rounded-xl border text-sm font-bold text-white uppercase tracking-wider transition-all duration-200 active:scale-[0.99] ${e?`bg-malibu-blue/20 border-malibu-blue/50`:`bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20`}"
      >
        <svg
          class="w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${e?`rotate-90`:``}"
          viewBox="0 0 12 12"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M4 2l5 4-5 4z" />
        </svg>
        ${y(`saved_games.title`)}
      </button>
      ${e?A`<div class="mt-4 flex flex-col gap-4">
              ${this.renderCodeForm()}${this.renderShared()}${this.renderOwn()}
            </div>`:null}
    </div>`}};T([p({type:Boolean})],U.prototype,`signedIn`,void 0),T([p({attribute:!1})],U.prototype,`sharedId`,void 0),T([p({type:Boolean})],U.prototype,`busy`,void 0),T([w()],U.prototype,`expanded`,void 0),T([w()],U.prototype,`saves`,void 0),T([w()],U.prototype,`shared`,void 0),T([w()],U.prototype,`renamingId`,void 0),T([w()],U.prototype,`renameValue`,void 0),T([w()],U.prototype,`pendingId`,void 0),T([w()],U.prototype,`rowError`,void 0),T([w()],U.prototype,`codeValue`,void 0),T([w()],U.prototype,`codeInvalid`,void 0),U=T([h(`saved-games-panel`)],U);var W=20,G=class extends _{constructor(...e){super(...e),this.signedIn=!1,this.busy=!1,this.selected=null,this.mine=`loading`,this.shared=[],this.sharedState=`loading`,this.nextPage=1,this.generation=0}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.signedIn&&this.loadMine(),this.loadShared()}willUpdate(e){e.has(`signedIn`)&&this.signedIn&&this.hasUpdated&&this.loadMine()}disconnectedCallback(){this.generation++,super.disconnectedCallback()}async loadMine(){let e=this.generation;this.mine=`loading`;let t=await be();e===this.generation&&(this.mine=t)}async loadShared(){let e=this.generation;this.sharedState=`loading`;let t=await Se(this.nextPage,W,`map`);if(e!==this.generation)return;if(typeof t==`string`){this.sharedState=t;return}let n=new Set(this.shared.map(e=>e.id));this.shared=[...this.shared,...t.filter(e=>!n.has(e.id)).map(e=>({id:e.id,name:e.name,description:e.description,version:e.latestVersion}))],this.nextPage++,this.sharedState=t.length<W?`done`:`more`}pick(e){this.dispatchEvent(new CustomEvent(`custom-map-pick`,{detail:e,bubbles:!0,composed:!0}))}message(e){return A`<div class="text-sm text-white/50">${y(e)}</div>`}errorText(e){return A`<div class="text-sm text-red-400" data-custom-map-error>
      ${y(N(e))}
    </div>`}button(e,t,n=!1){return A`<button
      type="button"
      class="self-center px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors bg-white/5 hover:bg-white/10 text-white/80 border border-white/10 disabled:opacity-50"
      ?disabled=${n}
      @click=${t}
    >
      ${y(e)}
    </button>`}renderStatus(e){let t=this.selected;if(t===null||t.entry.id!==e.id)return null;let{download:n}=t;return n===`loading`?A`<div class="flex items-center gap-2 text-sm text-white/50">
        <div
          class="size-4 shrink-0 rounded-full border-2 border-white/20 border-t-white animate-spin"
        ></div>
        ${y(`custom_maps.downloading`)}
      </div>`:typeof n==`string`?A`<div class="flex items-center gap-3">
        <div class="flex-1">${this.errorText(n)}</div>
        ${this.button(`scenario_picker.retry`,()=>this.pick(e),this.busy)}
      </div>`:null}renderEntry(e){let t=this.selected?.entry.id===e.id;return A`<li class="flex flex-col gap-2">
      <button
        type="button"
        class="w-full flex items-center gap-3 rounded-lg border p-3 text-left transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${t?`bg-malibu-blue/20 border-malibu-blue/50`:`bg-white/5 border-white/10 hover:bg-white/10`}"
        aria-pressed=${t}
        data-custom-map-id=${e.id}
        ?disabled=${this.busy}
        @click=${()=>this.pick(e)}
      >
        <img
          class="w-20 h-14 shrink-0 rounded-md object-cover bg-black/30 border border-white/10"
          src=${ie(e.id,e.version)}
          alt=""
          loading="lazy"
        />
        <div class="flex-1 min-w-0">
          <div class="font-semibold text-white truncate">${e.name}</div>
          ${e.description===``?null:A`<div class="text-xs text-white/50 line-clamp-2">
                  ${e.description}
                </div>`}
        </div>
      </button>
      ${this.renderStatus(e)}
    </li>`}renderList(e){return A`<ul class="flex flex-col gap-2">
      ${e.map(e=>this.renderEntry(e))}
    </ul>`}heading(e){return A`<h4
      class="text-xs font-bold text-white/40 uppercase tracking-widest pl-2"
    >
      ${y(e)}
    </h4>`}renderMine(){let e=this.mine,t;return t=e===`loading`?this.message(`scenario_picker.loading`):typeof e==`string`?A`${this.errorText(e)}
      ${e===`unauthorized`?null:this.button(`scenario_picker.retry`,()=>void this.loadMine())}`:e.length===0?this.message(`custom_maps.mine_empty`):this.renderList(e),A`<div class="flex flex-col gap-2" data-my-maps>
      ${this.heading(`custom_maps.mine`)} ${t}
    </div>`}renderShared(){let e=this.sharedState,t=e!==`loading`&&e!==`more`&&e!==`done`,n=new Set(Array.isArray(this.mine)?this.mine.map(e=>e.id):[]),r=this.shared.filter(e=>!n.has(e.id)),i=null;r.length>0?i=this.renderList(r):e===`done`?i=this.message(`custom_maps.shared_empty`):e===`loading`&&(i=this.message(`scenario_picker.loading`));let a=t||this.shared.length>0&&e!==`done`;return A`<div class="flex flex-col gap-2" data-shared-maps>
      ${this.heading(`custom_maps.shared`)} ${i}
      ${t?this.errorText(e):null}
      ${a?this.button(e===`loading`?`scenario_picker.loading`:t?`scenario_picker.retry`:`scenario_picker.load_more`,()=>void this.loadShared(),e===`loading`):null}
    </div>`}render(){return A`<div class="flex flex-col gap-6">
      ${this.signedIn?this.renderMine():null} ${this.renderShared()}
    </div>`}};T([p({type:Boolean})],G.prototype,`signedIn`,void 0),T([p({type:Boolean})],G.prototype,`busy`,void 0),T([p({attribute:!1})],G.prototype,`selected`,void 0),T([w()],G.prototype,`mine`,void 0),T([w()],G.prototype,`shared`,void 0),T([w()],G.prototype,`sharedState`,void 0),G=T([h(`custom-map-list`)],G);var K=15e3,q=6e4;function J(e,t,n){let r,i=new Promise(e=>{r=setTimeout(()=>e(n()),t)});return Promise.race([e,i]).finally(()=>clearTimeout(r))}var Y=class extends Error{constructor(e){super(e),this.messageKey=e}},ke=[n.City,n.DefensePost,n.Factory,n.SAMLauncher,n.HydrogenBomb,n.MIRV],X={selectedMap:d.World,selectedDifficulty:D.Easy,bots:400,infiniteGold:!1,infiniteTroops:!1,compactMap:!1,maxTimer:!1,maxTimerValue:void 0,instantBuild:!1,randomSpawn:!1,crowdControl:!1,useRandomMap:!1,gameMode:E.FFA,teamCount:2,goldMultiplier:!1,goldMultiplierValue:void 0,startingGold:!1,startingGoldValue:void 0,disabledUnits:[],customAlliances:!1,customAllianceMinutes:void 0,waterNukes:!1,doomsdayClock:!1,doomsdayClockSpeed:`normal`,overtime:!1,overtimeStartMinutes:void 0},Z=null,Q=null;async function Ae(){return Z||(Q??=(async()=>{let e=new Set,t=!1;return await Promise.all(ae.map(async n=>{try{(await a.getMapData(n.type).manifest()).nations.length>0&&e.add(n.type)}catch{t=!0}})),t?(Q=null,null):(Z=e,e)})(),Q)}var $=class extends re{constructor(...t){super(...t),this.routerName=`single-player`,this.asiaOpen=!1,this.country=null,this.selectedMap=X.selectedMap,this.selectedDifficulty=X.selectedDifficulty,this.nations=0,this.defaultNationCount=0,this.bots=X.bots,this.infiniteGold=X.infiniteGold,this.infiniteTroops=X.infiniteTroops,this.compactMap=X.compactMap,this.maxTimer=X.maxTimer,this.maxTimerValue=X.maxTimerValue,this.instantBuild=X.instantBuild,this.randomSpawn=X.randomSpawn,this.crowdControl=X.crowdControl,this.crowdControlConnected=l().isConnected(),this.stopWatchingCrowdControl=null,this.useRandomMap=X.useRandomMap,this.gameMode=X.gameMode,this.teamCount=X.teamCount,this.showAchievements=!1,this.mapWins=new Map,this.eligibleMaps=null,this.userMeResponse=!1,this.goldMultiplier=X.goldMultiplier,this.goldMultiplierValue=X.goldMultiplierValue,this.startingGold=X.startingGold,this.startingGoldValue=X.startingGoldValue,this.disabledUnits=[...X.disabledUnits],this.customAlliances=X.customAlliances,this.customAllianceMinutes=X.customAllianceMinutes,this.waterNukes=X.waterNukes,this.doomsdayClock=X.doomsdayClock,this.doomsdayClockSpeed=X.doomsdayClockSpeed,this.overtime=X.overtime,this.overtimeStartMinutes=X.overtimeStartMinutes,this.starting=!1,this.sharedSaveId=null,this.scenarioSelection=null,this.customMap=null,this.customMapPick=0,this.startAttempt=0,this.overlayAttempt=0,this.mapLoader=a,this.userSettings=new u,this.lobbyPresets=[],this.selectedPresetName=``,this.toggleAchievements=()=>{this.showAchievements=!this.showAchievements,this.showAchievements&&this.ensureEligibleMaps()},this.handleUserMeResponse=e=>{this.userMeResponse=e.detail,M(e.detail)||(this.scenarioSelection=null,this.customMap!==null&&(this.clearCustomMap(),this.loadNationCount())),this.applyAchievements(e.detail)},this.handlePresetSelect=e=>{this.selectedPresetName=e.detail},this.handlePresetLoad=async e=>{let t=e.detail,n=this.lobbyPresets.find(e=>e.name.toLowerCase()===t.toLowerCase());n&&(await this.importPresetConfig(n.config),this.selectedPresetName=n.name,O(y(`lobby_config.preset.loaded`),`green`))},this.handlePresetSave=e=>{if(this.customMap!==null){O(y(`lobby_config.preset.no_custom_map`),`red`);return}let t=e.detail,n=this.exportPresetConfig(),r=se(t,n,this.userSettings);if(!r){O(y(`lobby_config.preset.save_failed`),`red`);return}this.lobbyPresets=r;let i=r.find(e=>e.name.toLowerCase()===t.trim().toLowerCase());this.selectedPresetName=i?i.name:t.trim(),O(y(`lobby_config.preset.saved`),`green`)},this.handlePresetDelete=t=>{let n=t.detail,r=e(n,this.userSettings);r?(this.lobbyPresets=r,this.selectedPresetName.toLowerCase()===n.toLowerCase()&&(this.selectedPresetName=``),O(y(`lobby_config.preset.deleted`),`green`)):O(y(`lobby_config.preset.delete_failed`),`red`)},this.handleConfigRandomMapSelected=()=>{this.handleSelectRandomMap()},this.handleCustomMapPick=async e=>{let t=e.detail;if(this.starting)return;let n=++this.customMapPick;this.useRandomMap=!1,this.customMap={entry:t,download:`loading`};let r=await xe(t.id);n===this.customMapPick&&(this.customMap={entry:t,download:r},typeof r!=`string`&&this.setNationCount(r.bundle.files.manifest.nations.length))},this.handleConfigMapSelected=e=>{let t=e;this.handleMapSelection(t.detail.map)},this.handleConfigDifficultySelected=e=>{let t=e;this.handleDifficultySelection(t.detail.difficulty)},this.handleConfigDoomsdayClockSpeedSelected=e=>{let t=e;this.doomsdayClockSpeed=t.detail.speed},this.handleConfigGameModeSelected=e=>{let t=e;this.handleGameModeSelection(t.detail.mode)},this.handleConfigTeamCountSelected=e=>{let t=e;this.handleTeamCountSelection(t.detail.count)},this.handleConfigOptionToggleChanged=e=>{let{labelKey:t,checked:n}=e.detail;switch(t){case`game_settings.instant_build`:this.instantBuild=n;break;case`game_settings.random_spawn`:this.randomSpawn=n;break;case`game_settings.crowd_control`:this.crowdControl=n;break;case`game_settings.infinite_gold`:this.infiniteGold=n;break;case`game_settings.infinite_troops`:this.infiniteTroops=n;break;case`game_settings.compact_map`:this.handleCompactMapChange(n);break;case`game_settings.water_nukes`:this.waterNukes=n;break;case`game_settings.doomsday_clock`:this.doomsdayClock=n}},this.handleConfigUnitToggleChanged=e=>{let{unit:t,checked:n}=e.detail;this.disabledUnits=Te(this.disabledUnits,t,n)},this.handleBotsChange=e=>{let t=e.detail.value;isNaN(t)||t<0||t>1e3||(this.bots=t)},this.handleNationsChange=e=>{let t=e.detail.value;isNaN(t)||t<0||t>400||(this.nations=t)},this.handleMaxTimerToggle=(e,t)=>{this.maxTimer=e,this.maxTimerValue=B(t)},this.handleGoldMultiplierToggle=(e,t)=>{this.goldMultiplier=e,this.goldMultiplierValue=B(t)},this.handleStartingGoldToggle=(e,t)=>{this.startingGold=e,this.startingGoldValue=B(t)},this.handleCustomAlliancesToggle=(e,t)=>{this.customAlliances=e,this.customAllianceMinutes=B(t)},this.handleOvertimeToggle=(e,t)=>{this.overtime=e,this.overtimeStartMinutes=B(t)},this.handleOvertimeMinutesKeyDown=e=>{F(e,[`-`,`+`,`e`])},this.handleOvertimeMinutesInput=e=>{let t=e.target,n=z(t,{min:1,max:120,stripPattern:/[e+-]/gi});n!==void 0&&(this.overtimeStartMinutes=n)},this.handleCustomAllianceMinutesKeyDown=e=>{F(e,[`-`,`+`,`e`])},this.handleCustomAllianceMinutesInput=e=>{let t=e.target,n=z(t,{min:0,max:15});n!==void 0&&(this.customAllianceMinutes=n)},this.handleMaxTimerValueKeyDown=e=>{F(e,[`-`,`+`,`e`])},this.handleMaxTimerValueChanges=e=>{let t=e.target,n=z(t,{min:1,max:120,stripPattern:/[e+-]/gi});this.maxTimerValue=n},this.handleGoldMultiplierValueKeyDown=e=>{F(e,[`+`,`-`,`e`,`E`])},this.handleGoldMultiplierValueChanges=e=>{let t=e.target,n=L(t,{min:.1,max:1e3});n===void 0?(this.goldMultiplierValue=void 0,t.value=``):this.goldMultiplierValue=n},this.handleStartingGoldValueKeyDown=e=>{F(e,[`-`,`+`,`e`,`E`])},this.handleStartingGoldValueChanges=e=>{let t=e.target,n=L(t,{min:.1,max:1e3});n===void 0?(this.startingGoldValue=void 0,t.value=``):this.startingGoldValue=n},this.handleLoadSavedGame=e=>{let{id:t,shared:n}=e.detail;this.startSavedGame(t,n)},this.handleScenarioSelection=e=>{e.currentTarget.isConnected&&(this.scenarioSelection=e.detail)},this.handleStart=()=>{if(this.asiaOpen){this.country&&this.startAsia(this.country);return}let e=this.scenarioSelection;e!==`pending`&&(e===null?this.startGame():this.startScenario(e.bundle,e.nationID))}}connectedCallback(){super.connectedCallback(),this.stopWatchingCrowdControl=l().onChange(()=>{this.crowdControlConnected=l().isConnected()}),this.lobbyPresets=this.userSettings.getLobbyPresets(),document.addEventListener(`userMeResponse`,this.handleUserMeResponse);let e=t();e!==null&&(this.userMeResponse=e.response,this.applyAchievements(e.response)),this.loadNationCount()}disconnectedCallback(){this.stopWatchingCrowdControl?.(),this.stopWatchingCrowdControl=null,document.removeEventListener(`userMeResponse`,this.handleUserMeResponse),super.disconnectedCallback()}async ensureEligibleMaps(){if(this.eligibleMaps)return;let e=await Ae();e&&(this.eligibleMaps=e)}medalCounts(){let e={[D.Easy]:0,[D.Medium]:0,[D.Hard]:0,[D.Impossible]:0};if(!this.eligibleMaps)return e;for(let[t,n]of this.mapWins)if(this.eligibleMaps.has(t))for(let t of n)e[t]++;return e}renderNotLoggedInBanner(){return x.isOnGamePortal()?A``:A`<button
      class="px-3 py-2 text-xs font-bold uppercase tracking-wider transition-colors duration-200 rounded-lg bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 whitespace-nowrap shrink-0 cursor-pointer hover:bg-yellow-500/30"
      @click=${()=>{this.close(),window.showPage?.(`page-account`)}}
    >
      ${y(`single_modal.sign_in_for_achievements`)}
    </button>`}applyAchievements(e){if(!e){this.mapWins=new Map;return}let t=e.player.achievements.singleplayerMap,n=new Map;for(let e of t){let{mapName:t,difficulty:r}=e??{},i=typeof t==`string`&&Object.values(d).includes(t),a=typeof r==`string`&&Object.values(D).includes(r);if(!i||!a)continue;let o=t,s=n.get(o)??new Set;s.add(r),n.set(o,s)}this.mapWins=n}renderHeaderSlot(){let e=g(this.userMeResponse);return pe({title:y(`main.solo`)||`Solo`,onBack:()=>this.close(),ariaLabel:y(`common.back`),rightContent:A`<div class="flex flex-wrap items-center gap-2">
          <lobby-preset-controls
            .presets=${this.lobbyPresets}
            .selectedName=${this.selectedPresetName}
            @preset-select=${this.handlePresetSelect}
            @preset-load=${this.handlePresetLoad}
            @preset-save=${this.handlePresetSave}
            @preset-delete=${this.handlePresetDelete}
          ></lobby-preset-controls>
          ${e?A`<button
                  @click=${this.toggleAchievements}
                  class="flex items-center gap-2 px-3 py-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all shrink-0 ${this.showAchievements?`bg-yellow-500/10 border-yellow-500/30 text-yellow-400`:`text-white/60`}"
                >
                  <img
                    src=${de(`images/MedalIconWhite.svg`)}
                    class="w-4 h-4 opacity-80 shrink-0"
                    style="${this.showAchievements?``:`filter: grayscale(1);`}"
                  />
                  <span
                    class="text-xs font-bold uppercase tracking-wider whitespace-nowrap"
                    >${y(`single_modal.toggle_achievements`)}</span
                  >
                </button>`:this.renderNotLoggedInBanner()}
        </div>
        ${e&&this.showAchievements?this.renderMedalOverview():null}`})}renderMedalOverview(){let e=this.medalCounts(),t=this.eligibleMaps?.size??null;return A`<div class="basis-full w-full">
      <div
        class="flex flex-wrap items-center gap-x-5 gap-y-2 px-4 py-2.5 rounded-xl border border-yellow-500/20 bg-yellow-500/5"
      >
        <span
          class="text-[11px] font-bold uppercase tracking-wider text-yellow-400/80 shrink-0"
        >
          ${y(`single_modal.medals_earned`)}
        </span>
        <div class="flex flex-wrap items-center gap-x-4 gap-y-1.5">
          ${he.map(t=>this.renderMedalStat(t,e[t]))}
        </div>
        <span
          class="ml-auto text-[11px] font-semibold uppercase tracking-wider text-white/40 shrink-0"
        >
          ${y(`single_modal.medals_of_maps`,{total:t??`…`})}
        </span>
      </div>
    </div>`}renderMedalStat(e,t){return A`<div
      class="flex items-center gap-1.5"
      title=${y(`difficulty.${e.toLowerCase()}`)}
    >
      ${me(e,`w-4 h-4`)}
      <span class="text-xs font-medium text-white/50 hidden sm:inline"
        >${y(`difficulty.${e.toLowerCase()}`)}</span
      >
      <span class="text-sm font-bold text-white tabular-nums">${t}</span>
    </div>`}renderBody(){let e=[A`<toggle-input-card
        .labelKey=${`game_settings.max_timer`}
        .checked=${this.maxTimer}
        .inputId=${`end-timer-value`}
        .inputMin=${1}
        .inputMax=${120}
        .inputValue=${this.maxTimerValue}
        .inputAriaLabel=${y(`game_settings.max_timer`)}
        .inputPlaceholder=${y(`game_settings.mins_placeholder`)}
        .defaultInputValue=${30}
        .minValidOnEnable=${1}
        .onToggle=${this.handleMaxTimerToggle}
        .onInput=${this.handleMaxTimerValueChanges}
        .onKeyDown=${this.handleMaxTimerValueKeyDown}
      ></toggle-input-card>`,A`<toggle-input-card
        .labelKey=${`game_settings.gold_multiplier`}
        .checked=${this.goldMultiplier}
        .inputId=${`gold-multiplier-value`}
        .inputMin=${.1}
        .inputMax=${1e3}
        .inputStep=${`any`}
        .inputValue=${this.goldMultiplierValue}
        .inputAriaLabel=${y(`game_settings.gold_multiplier`)}
        .inputPlaceholder=${`2.0x`}
        .defaultInputValue=${2}
        .minValidOnEnable=${.1}
        .onToggle=${this.handleGoldMultiplierToggle}
        .onChange=${this.handleGoldMultiplierValueChanges}
        .onKeyDown=${this.handleGoldMultiplierValueKeyDown}
      ></toggle-input-card>`,A`<toggle-input-card
        .labelKey=${`game_settings.starting_gold`}
        .checked=${this.startingGold}
        .inputId=${`starting-gold-value`}
        .inputMin=${.1}
        .inputMax=${1e3}
        .inputStep=${`any`}
        .inputValue=${this.startingGoldValue}
        .inputAriaLabel=${y(`game_settings.starting_gold`)}
        .inputPlaceholder=${`5`}
        .defaultInputValue=${5}
        .minValidOnEnable=${.1}
        .onToggle=${this.handleStartingGoldToggle}
        .onChange=${this.handleStartingGoldValueChanges}
        .onKeyDown=${this.handleStartingGoldValueKeyDown}
      ></toggle-input-card>`,A`<toggle-input-card
        .labelKey=${`game_settings.custom_alliances`}
        .checked=${this.customAlliances}
        .inputMin=${0}
        .inputMax=${15}
        .inputStep=${1}
        .inputValue=${this.customAllianceMinutes}
        .inputAriaLabel=${y(`game_settings.custom_alliances`)}
        .inputPlaceholder=${y(`game_settings.mins_placeholder`)}
        .defaultInputValue=${0}
        .minValidOnEnable=${0}
        .zeroLabel=${`(${y(`public_game_modifier.disable_alliances`)})`}
        .onToggle=${this.handleCustomAlliancesToggle}
        .onInput=${this.handleCustomAllianceMinutesInput}
        .onKeyDown=${this.handleCustomAllianceMinutesKeyDown}
      ></toggle-input-card>`,A`<toggle-input-card
        .labelKey=${`game_settings.overtime`}
        .checked=${this.overtime}
        .inputMin=${1}
        .inputMax=${120}
        .inputStep=${1}
        .inputValue=${this.overtimeStartMinutes}
        .inputAriaLabel=${y(`game_settings.overtime`)}
        .inputPlaceholder=${y(`game_settings.mins_placeholder`)}
        .defaultInputValue=${30}
        .minValidOnEnable=${1}
        .onToggle=${this.handleOvertimeToggle}
        .onInput=${this.handleOvertimeMinutesInput}
        .onKeyDown=${this.handleOvertimeMinutesKeyDown}
      ></toggle-input-card>`];return A`
      <div class="flex flex-col h-full">
        <div
          class="flex-1 min-h-0 overflow-y-auto custom-scrollbar px-6 pt-4 pb-6 mr-1 mx-auto w-full max-w-5xl"
        >
          <button
            class="asia-toggle"
            ?disabled=${this.starting}
            @click=${()=>{this.asiaOpen=!this.asiaOpen,this.country=null}}
          >
            ${this.asiaOpen?`← SOLO SETTINGS`:`ASIA / WORLD · CHOOSE COUNTRY`}
          </button>
          ${this.asiaOpen?A`<asia-picker @country-picked=${e=>this.country=e.detail}></asia-picker>`:null}
          <div ?hidden=${this.asiaOpen}>
            <saved-games-panel
              class="block mb-6"
              .signedIn=${g(this.userMeResponse)}
              .sharedId=${this.sharedSaveId}
              .busy=${this.starting}
              @load-saved-game=${this.handleLoadSavedGame}
              @open-shared-save=${e=>this.sharedSaveId=e.detail}
            ></saved-games-panel>
            ${M(this.userMeResponse)?A`<scenario-picker-panel
                    class="block mb-6"
                    .signedIn=${g(this.userMeResponse)}
                    .busy=${this.starting}
                    @scenario-selection=${this.handleScenarioSelection}
                  ></scenario-picker-panel>`:null}
            <game-config-settings
              class="block"
              .sectionGapClass=${`space-y-6`}
              .settings=${{map:{selected:this.customMap===null?this.selectedMap:C,useRandom:this.useRandomMap,showMedals:this.showAchievements,mapWins:this.mapWins,customTab:M(this.userMeResponse)?A`<custom-map-list
                        .signedIn=${g(this.userMeResponse)}
                        .busy=${this.starting}
                        .selected=${this.customMap}
                        @custom-map-pick=${this.handleCustomMapPick}
                      ></custom-map-list>`:void 0},difficulty:{selected:this.selectedDifficulty,disabled:this.nations===0},gameMode:{selected:this.gameMode},teamCount:{selected:this.teamCount},options:{bots:{value:this.bots,labelKey:`game_settings.bots`,disabledKey:`common.disabled`},nations:{value:this.nations,defaultValue:this.defaultNationCount,labelKey:`game_settings.nations`,disabledKey:`common.disabled`},toggles:[{labelKey:`game_settings.instant_build`,checked:this.instantBuild},{labelKey:`game_settings.random_spawn`,checked:this.randomSpawn},...this.crowdControlConnected?[{labelKey:`game_settings.crowd_control`,checked:this.crowdControl}]:[],{labelKey:`game_settings.infinite_gold`,checked:this.infiniteGold},{labelKey:`game_settings.infinite_troops`,checked:this.infiniteTroops},{labelKey:`game_settings.compact_map`,checked:this.compactMap},{labelKey:`game_settings.water_nukes`,checked:this.waterNukes},{labelKey:`game_settings.doomsday_clock`,checked:this.doomsdayClock,doomsdayClockSpeed:this.doomsdayClockSpeed}],inputCards:e},unitTypes:{titleKey:`game_settings.disable_units`,disabledUnits:this.disabledUnits}}}
              @map-selected=${this.handleConfigMapSelected}
              @random-map-selected=${this.handleConfigRandomMapSelected}
              @difficulty-selected=${this.handleConfigDifficultySelected}
              @doomsday-clock-speed-selected=${this.handleConfigDoomsdayClockSpeedSelected}
              @game-mode-selected=${this.handleConfigGameModeSelected}
              @team-count-selected=${this.handleConfigTeamCountSelected}
              @bots-changed=${this.handleBotsChange}
              @nations-changed=${this.handleNationsChange}
              @option-toggle-changed=${this.handleConfigOptionToggleChanged}
              @unit-toggle-changed=${this.handleConfigUnitToggleChanged}
            ></game-config-settings>
          </div>
        </div>

        <!-- Footer Action -->
        <div
          class="p-6 compact:py-3 border-t border-white/10 bg-black/20 shrink-0"
        >
          ${g(this.userMeResponse)&&this.scenarioSelection===null&&!this.asiaOpen&&this.hasOptionsChanged()?A`<div
                  class="mb-4 px-4 py-3 rounded-xl bg-yellow-500/20 border border-yellow-500/30 text-yellow-400 text-xs font-bold uppercase tracking-wider text-center"
                >
                  ${y(`single_modal.options_changed_no_achievements`)}
                </div>`:null}
          <o-button
            variant="primary"
            width="block"
            size="lg"
            translationKey=${this.starting?`game_settings.starting`:`game_settings.start`}
            .disable=${this.starting||(this.asiaOpen?!this.country:this.scenarioSelection===`pending`||this.scenarioSelection===null&&!this.customMapReady())}
            @click=${this.handleStart}
          ></o-button>
        </div>
      </div>
    `}hasOptionsChanged(){return this.nations!==this.defaultNationCount||this.bots!==X.bots||this.infiniteGold!==X.infiniteGold||this.infiniteTroops!==X.infiniteTroops||this.compactMap!==X.compactMap||this.maxTimer!==X.maxTimer||this.instantBuild!==X.instantBuild||this.randomSpawn!==X.randomSpawn||this.crowdControl!==X.crowdControl||this.gameMode!==X.gameMode||this.goldMultiplier!==X.goldMultiplier||this.startingGold!==X.startingGold||this.customAlliances!==X.customAlliances||this.customAllianceMinutes!==X.customAllianceMinutes||this.waterNukes!==X.waterNukes||this.doomsdayClock!==X.doomsdayClock||this.doomsdayClock&&this.doomsdayClockSpeed!==X.doomsdayClockSpeed||this.overtime!==X.overtime||this.disabledUnits.length>0}onClose(){if(this.startAttempt++,this.overlayAttempt!==0){this.overlayAttempt=0;let e=document.querySelector(`game-starting-modal`);e instanceof f&&e.hide()}this.asiaOpen=!1,this.country=null,this.sharedSaveId=null,this.scenarioSelection=null,this.querySelector(`scenario-picker-panel`)?.reset(),this.resetOptions()}async startTutorial(){S(),this.starting||await this.launch(async({resolvedName:e,cosmetics:t},n)=>{let i=k();return{gameID:i,gameStartInfo:{gameID:i,players:[{clientID:v(),username:e.name,clanTag:this.resolveClanTag(n,E.FFA),cosmetics:t}],config:{gameMap:d.Tutorial,gameMapSize:r.Normal,gameType:b.Singleplayer,gameMode:E.FFA,difficulty:D.Easy,bots:0,nations:`default`,infiniteGold:!1,donateGold:!1,donateTroops:!1,infiniteTroops:!1,instantBuild:!1,randomSpawn:!1,disableAlliances:!0,disabledUnits:ke,startingGold:75e4,tutorial:!0},lobbyCreatedAt:Date.now()},source:`singleplayer`}})}async startSoloWithGuide(){S(),this.resetOptions(),await this.loadNationCount(),new u().setTutorialDismissed(!1),await this.startGame()}resetOptions(){this.starting=!1,this.selectedPresetName=``,this.selectedMap=X.selectedMap,this.clearCustomMap(),this.selectedDifficulty=X.selectedDifficulty,this.gameMode=X.gameMode,this.useRandomMap=X.useRandomMap,this.bots=X.bots,this.nations=0,this.defaultNationCount=0,this.infiniteGold=X.infiniteGold,this.infiniteTroops=X.infiniteTroops,this.compactMap=X.compactMap,this.maxTimer=X.maxTimer,this.maxTimerValue=X.maxTimerValue,this.instantBuild=X.instantBuild,this.randomSpawn=X.randomSpawn,this.crowdControl=X.crowdControl,this.teamCount=X.teamCount,this.disabledUnits=[...X.disabledUnits],this.goldMultiplier=X.goldMultiplier,this.goldMultiplierValue=X.goldMultiplierValue,this.startingGold=X.startingGold,this.startingGoldValue=X.startingGoldValue,this.customAlliances=X.customAlliances,this.customAllianceMinutes=X.customAllianceMinutes,this.waterNukes=X.waterNukes,this.doomsdayClock=X.doomsdayClock,this.doomsdayClockSpeed=X.doomsdayClockSpeed,this.overtime=X.overtime,this.overtimeStartMinutes=X.overtimeStartMinutes}onOpen(e){this.crowdControlConnected=l().isConnected(),this.lobbyPresets=this.userSettings.getLobbyPresets();let t=e?.save;this.sharedSaveId=typeof t==`string`?H(t):null,this.querySelector(`saved-games-panel`)?.refresh(),this.loadNationCount(),S()}exportPresetConfig(){return{gameMap:this.selectedMap,useRandomMap:this.useRandomMap,compactMap:this.compactMap,difficulty:this.selectedDifficulty,gameMode:this.gameMode,teamCount:this.teamCount,bots:this.bots,nations:I(this.nations,this.defaultNationCount),infiniteGold:this.infiniteGold,infiniteTroops:this.infiniteTroops,instantBuild:this.instantBuild,randomSpawn:this.randomSpawn,maxTimer:this.maxTimer,maxTimerValue:this.maxTimerValue,disabledUnits:[...this.disabledUnits],goldMultiplier:this.goldMultiplier,goldMultiplierValue:this.goldMultiplierValue,startingGold:this.startingGold,startingGoldValue:this.startingGoldValue,customAlliances:this.customAlliances,customAllianceMinutes:this.customAllianceMinutes,waterNukes:this.waterNukes,doomsdayClock:this.doomsdayClock,doomsdayClockSpeed:this.doomsdayClockSpeed,overtime:this.overtime,overtimeStartMinutes:this.overtimeStartMinutes}}async importPresetConfig(e){this.clearCustomMap(),this.useRandomMap=e.useRandomMap??!1,this.selectedMap=this.useRandomMap?R():e.gameMap,this.compactMap=e.compactMap??!1,this.selectedDifficulty=e.difficulty,this.gameMode=e.gameMode,this.teamCount=e.teamCount,this.bots=e.bots,this.infiniteGold=e.infiniteGold??!1,this.infiniteTroops=e.infiniteTroops??!1,this.instantBuild=e.instantBuild??!1,this.randomSpawn=e.randomSpawn??!1,this.maxTimer=e.maxTimer??!1,this.maxTimerValue=e.maxTimerValue,this.disabledUnits=e.disabledUnits?[...e.disabledUnits]:[],this.goldMultiplier=e.goldMultiplier??!1,this.goldMultiplierValue=e.goldMultiplierValue,this.startingGold=e.startingGold??!1,this.startingGoldValue=e.startingGoldValue,this.customAlliances=e.customAlliances??!1,this.customAllianceMinutes=e.customAllianceMinutes,this.waterNukes=e.waterNukes??!1,this.doomsdayClock=e.doomsdayClock??!1,this.doomsdayClockSpeed=e.doomsdayClockSpeed??`normal`,this.overtime=e.overtime??!1,this.overtimeStartMinutes=e.overtimeStartMinutes,await this.loadNationCount(),e.nations!==void 0&&(this.nations=we(e.nations,this.defaultNationCount))}handleSelectRandomMap(){this.clearCustomMap(),this.useRandomMap=!0,this.selectedMap=R(),this.loadNationCount()}handleMapSelection(e){this.clearCustomMap(),this.selectedMap=e,this.useRandomMap=!1,this.loadNationCount()}clearCustomMap(){this.customMapPick++,this.customMap=null}customMapReady(){return this.customMap===null||typeof this.customMap.download!=`string`}handleDifficultySelection(e){this.selectedDifficulty=e}handleCompactMapChange(e){this.compactMap=e,this.bots=De(this.bots,e),this.nations=Ee(this.nations,this.defaultNationCount,e)}getEndTimerInput(){return this.renderRoot.querySelector(`#end-timer-value`)??this.querySelector(`#end-timer-value`)}handleGameModeSelection(e){this.gameMode=e}handleTeamCountSelection(e){this.teamCount=e}async resolveNameAndCosmetics(e){let t=()=>e?.resolvedName()??c();return await J((async()=>{await e?.whenSeeded();let t=e?.rerollIfAnonymized()??c(),n=new u().anonymizeToggle();return{resolvedName:t,cosmetics:await s({verified:t.verified,anonymized:n})}})(),K,()=>{console.warn(`Start preparation exceeded its deadline; starting on defaults`);let e=t();return{resolvedName:e,cosmetics:e.verified?{verified:!0}:{}}})}awaitMidgameAd(){return J(x.requestMidgameAd(),q,()=>{console.warn(`Midgame ad never signalled completion; starting anyway`)})}resolveClanTag(e,t){return this.userSettings.anonymizeToggle()&&(t===E.FFA||this.userSettings.anonymizeHideClanTagInTeams())?null:e?.getClanTag()??null}async startGame(){if(this.starting)return;let e;if(this.maxTimer){if(!this.maxTimerValue||this.maxTimerValue<=0){console.error(`Max timer is enabled but no valid value is set`),await o(y(`single_modal.max_timer_invalid`)||`Please enter a valid max timer value (1-120 minutes)`);let e=this.getEndTimerInput();e&&(e.focus(),e.select());return}e=Math.max(1,Math.min(120,this.maxTimerValue))}let t=this.customMap?.download,i=t===void 0||typeof t==`string`?null:t,a=i===null?void 0:()=>P(i.bundle);await this.launch(async({resolvedName:t,cosmetics:a},o)=>{console.log(i===null?`Starting single player game with map: ${d[this.selectedMap]}${this.useRandomMap?` (Randomly selected)`:``}`:`Starting single player game on custom map ${i.customMap.id} v${i.customMap.version}`);let s=v(),c=k();return{gameID:c,gameStartInfo:{gameID:c,players:[{clientID:s,username:t.name,clanTag:this.resolveClanTag(o,this.gameMode),cosmetics:a}],config:{...i===null?{gameMap:this.selectedMap}:{gameMap:C,customMap:i.customMap},gameMapSize:this.compactMap?r.Compact:r.Normal,gameType:b.Singleplayer,gameMode:this.gameMode,playerTeams:this.teamCount,difficulty:this.selectedDifficulty,maxTimerValue:e,bots:this.bots,infiniteGold:this.infiniteGold,donateGold:this.gameMode===E.Team,donateTroops:this.gameMode===E.Team,infiniteTroops:this.infiniteTroops,instantBuild:this.instantBuild,randomSpawn:this.randomSpawn,...this.crowdControl?{crowdControl:!0}:{},disabledUnits:this.disabledUnits.filter(e=>Object.values(n).includes(e)),nations:I(this.nations,this.defaultNationCount),...this.goldMultiplier&&this.goldMultiplierValue?{goldMultiplier:this.goldMultiplierValue}:{},...this.startingGold&&this.startingGoldValue!==void 0?{startingGold:Math.round(this.startingGoldValue*1e6)}:{},...this.customAlliances?{customAllianceDuration:this.customAllianceMinutes??0}:{},...this.waterNukes?{waterNukes:!0}:{},...this.doomsdayClock?{doomsdayClock:{enabled:!0,speed:this.doomsdayClockSpeed}}:{},...this.overtime?{overtime:{enabled:!0,startMinutes:this.overtimeStartMinutes??30}}:{}},lobbyCreatedAt:Date.now()},source:`singleplayer`}},a)}async startSavedGame(e,t){if(!this.starting)try{await this.launch(async({resolvedName:n,cosmetics:r},i)=>{let a=await _e(e,t);if(typeof a==`string`)throw new Y(a===`not_found`?`saved_games.error.not_found`:`saved_games.error.download_failed`);let{readSnapshotHeader:o}=await m(async()=>{let{readSnapshotHeader:e}=await import(`./WorkerClient-Cdh48N1X.js`).then(e=>e.r);return{readSnapshotHeader:e}},__vite__mapDeps([0,1,2,3,4]),import.meta.url),s;try{s=await o(a)}catch(e){throw console.warn(`Saved game is not a snapshot this build reads`,e),new Y(`saved_games.error.unreadable`)}let c=s.humans[0];if(s.gameConfig.gameType!==b.Singleplayer||s.humans.length!==1)throw new Y(`saved_games.error.not_singleplayer`);console.log(`Resuming saved game ${e} on ${s.gameConfig.gameMap} at tick ${s.tick}`);let l=k();return{gameID:l,gameStartInfo:{gameID:l,players:[{clientID:c.clientID,username:n.name,clanTag:this.resolveClanTag(i,s.gameConfig.gameMode),cosmetics:r}],config:s.gameConfig,lobbyCreatedAt:Date.now()},snapshot:a,source:`singleplayer`}})}catch(e){e instanceof Y||console.error(`Failed to start the saved game`,e),await o(y(e instanceof Y?e.messageKey:`saved_games.error.load_failed`))}}async startAsia(e){if(this.starting)return;let t=this.startAttempt+1,n;try{await this.launch(async({cosmetics:t})=>{let[{files:r,hash:o},{localMapStart:s}]=await Promise.all([fe(e),m(()=>import(`./ScenarioStart-BbyRdTrs.js`),__vite__mapDeps([5,2,1,3,4,0,6,7]),import.meta.url)]);return n=()=>{let t=te(e.map).path;a.setCustomMap(r,t+`thumb.webp`),a.getMapData(C).layerImage=async()=>{let e=await fetch(t+`borders.webp`);if(!e.ok)throw Error(`Missing FRONTWAKE borders`);return createImageBitmap(await e.blob())}},s(i(e),o,{username:e.name,clanTag:null,cosmetics:{...t,flag:`/flags/${e.flag}.svg`}})},()=>n())}catch(e){console.error(`Asia start failed`,e),t===this.startAttempt&&await o(y(`scenario_picker.error.start_failed`))}}async startScenario(e,t){if(this.starting)return;let n=this.startAttempt+1;try{await this.launch(async({resolvedName:n,cosmetics:r},i)=>{let{scenarioBundleGameStart:a}=await m(async()=>{let{scenarioBundleGameStart:e}=await import(`./ScenarioStart-BbyRdTrs.js`);return{scenarioBundleGameStart:e}},__vite__mapDeps([5,2,1,3,4,0,6,7]),import.meta.url);return a(e,t,{username:n.name,clanTag:this.resolveClanTag(i,E.FFA),cosmetics:r})},()=>P(e))}catch(e){if(console.error(`Failed to start the scenario`,e),n!==this.startAttempt)return;await o(y(e instanceof Ce?N(e.problem):`scenario_picker.error.start_failed`))}}async launch(e,t){this.starting=!0;let n=++this.startAttempt,r=document.querySelector(`game-starting-modal`),i=r instanceof f?r:null;this.overlayAttempt=n,i?.show();try{let r=document.querySelector(`username-input`),i=await this.resolveNameAndCosmetics(r);if(n!==this.startAttempt)return;let a=await e(i,r);if(n!==this.startAttempt||(await this.awaitMidgameAd(),n!==this.startAttempt))return;t?.(),this.dispatchEvent(new CustomEvent(`join-lobby`,{detail:a,bubbles:!0,composed:!0,cancelable:!0})),this.overlayAttempt=0,this.close()}finally{n===this.startAttempt&&(this.starting=!1),this.overlayAttempt===n&&(this.overlayAttempt=0,i?.hide())}}async loadNationCount(){let e=this.selectedMap;try{let t=await this.mapLoader.getMapData(e).manifest();this.selectedMap===e&&this.customMap===null&&this.setNationCount(t.nations.length)}catch(e){console.warn(`Failed to load nation count`,e)}}setNationCount(e){this.defaultNationCount=e,this.nations=this.compactMap?Math.max(0,Math.floor(e*.25)):e}};T([w()],$.prototype,`asiaOpen`,void 0),T([w()],$.prototype,`country`,void 0),T([w()],$.prototype,`selectedMap`,void 0),T([w()],$.prototype,`selectedDifficulty`,void 0),T([w()],$.prototype,`nations`,void 0),T([w()],$.prototype,`defaultNationCount`,void 0),T([w()],$.prototype,`bots`,void 0),T([w()],$.prototype,`infiniteGold`,void 0),T([w()],$.prototype,`infiniteTroops`,void 0),T([w()],$.prototype,`compactMap`,void 0),T([w()],$.prototype,`maxTimer`,void 0),T([w()],$.prototype,`maxTimerValue`,void 0),T([w()],$.prototype,`instantBuild`,void 0),T([w()],$.prototype,`randomSpawn`,void 0),T([w()],$.prototype,`crowdControl`,void 0),T([w()],$.prototype,`crowdControlConnected`,void 0),T([w()],$.prototype,`useRandomMap`,void 0),T([w()],$.prototype,`gameMode`,void 0),T([w()],$.prototype,`teamCount`,void 0),T([w()],$.prototype,`showAchievements`,void 0),T([w()],$.prototype,`mapWins`,void 0),T([w()],$.prototype,`eligibleMaps`,void 0),T([w()],$.prototype,`userMeResponse`,void 0),T([w()],$.prototype,`goldMultiplier`,void 0),T([w()],$.prototype,`goldMultiplierValue`,void 0),T([w()],$.prototype,`startingGold`,void 0),T([w()],$.prototype,`startingGoldValue`,void 0),T([w()],$.prototype,`disabledUnits`,void 0),T([w()],$.prototype,`customAlliances`,void 0),T([w()],$.prototype,`customAllianceMinutes`,void 0),T([w()],$.prototype,`waterNukes`,void 0),T([w()],$.prototype,`doomsdayClock`,void 0),T([w()],$.prototype,`doomsdayClockSpeed`,void 0),T([w()],$.prototype,`overtime`,void 0),T([w()],$.prototype,`overtimeStartMinutes`,void 0),T([w()],$.prototype,`starting`,void 0),T([w()],$.prototype,`sharedSaveId`,void 0),T([w()],$.prototype,`scenarioSelection`,void 0),T([w()],$.prototype,`customMap`,void 0),T([w()],$.prototype,`lobbyPresets`,void 0),T([w()],$.prototype,`selectedPresetName`,void 0),$=T([h(`single-player-modal`)],$);export{q as MIDGAME_AD_DEADLINE_MS,K as START_PREPARE_DEADLINE_MS,$ as SinglePlayerModal};