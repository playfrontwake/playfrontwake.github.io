import{Do as e,Jr as t,Rs as n,To as r,Yr as i,Zr as a,_o as o,ba as s,cr as c,do as l,ds as u,ho as d,sr as f,yo as p}from"./index-B8Thjv12.js";var m=class extends c{isRankedEligible(){return s(this.userMeResponse)||this.portalSignedIn}constructor(){super(),this.routerName=`ranked`,this.elo=`...`,this.elo2v2=`...`,this.userMeResponse=!1,this.errorMessage=null,this.loading=!0,this.showTrustRequired=!1,this.portalSignedIn=!1,this.handleUserMeResponse=e=>{this.errorMessage=null,this.userMeResponse=e.detail,this.updateElo()},this.id=`page-ranked`}connectedCallback(){super.connectedCallback(),document.addEventListener(`userMeResponse`,this.handleUserMeResponse)}disconnectedCallback(){document.removeEventListener(`userMeResponse`,this.handleUserMeResponse),super.disconnectedCallback()}updateElo(){if(this.errorMessage)this.elo=u(`map_component.error`),this.elo2v2=u(`map_component.error`);else if(this.isRankedEligible()){let e=this.userMeResponse?this.userMeResponse.player.leaderboard:void 0,t=u(`matchmaking_modal.no_elo`);this.elo=e?.oneVone?.elo??t,this.elo2v2=e?.twoVtwo?.elo??t}}async onOpen(){this.loading=!0,this.showTrustRequired=!1,this.elo=`...`,this.elo2v2=`...`,this.errorMessage=null;try{let t=await n();this.userMeResponse=t,this.portalSignedIn=e.isOnGamePortal()&&await e.getUserProfile()!==null}catch(e){console.warn(`Failed to fetch user profile for ranked modal`,e),this.userMeResponse=!1,this.errorMessage=u(`map_component.error`),this.elo=u(`map_component.error`),this.elo2v2=u(`map_component.error`)}finally{this.loading=!1,this.updateElo()}}createRenderRoot(){return this}renderHeaderSlot(){return f({title:u(`mode_selector.ranked_title`),onBack:()=>this.close(),ariaLabel:u(`common.back`)})}renderBody(){return r`
      <div class="custom-scrollbar p-6">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          ${this.renderCard(u(`mode_selector.ranked_1v1_title`),this.errorMessage??(this.isRankedEligible()?u(`matchmaking_modal.elo`,{elo:this.elo}):u(`mode_selector.ranked_title`)),()=>this.handleRanked(`1v1`))}
          ${this.renderCard(u(`mode_selector.ranked_2v2_title`),this.errorMessage??(this.isRankedEligible()?u(`matchmaking_modal.elo`,{elo:this.elo2v2}):u(`mode_selector.ranked_title`)),()=>this.handleRanked(`2v2`))}
          ${this.renderCard(u(`mode_selector.ranked_clanwars_title`),this.errorMessage??u(`mode_selector.ranked_clanwars_subtitle`),()=>this.handleRanked(`clanwars`),!0)}
        </div>
        <p class="mt-6 text-xs text-white/60 leading-relaxed text-center">
          ${u(`mode_selector.ranked_pairing_note`)}
        </p>
        ${this.showTrustRequired?i(this.isRankedEligible(),()=>this.showTrustRequired=!1,`ranked`):``}
      </div>
    `}renderCard(e,n,i,o=!1){let s=this.trustKnown()?t(a(this.userMeResponse),{tooltipTitle:u(`mode_selector.ranked_trust_tooltip_title`)}):``;return r`
      <button
        @click=${i}
        class="${o?`sm:col-span-2 `:``}relative flex flex-col w-full h-28 sm:h-32 rounded-2xl bg-malibu-blue border-0 transition-all duration-200 hover:bg-aquarius hover:scale-[1.03] hover:shadow-[var(--shadow-action-card-hover)] active:bg-malibu-blue/80 active:scale-[0.98] p-6 items-center justify-center gap-3"
      >
        <div class="flex flex-col items-center gap-1 text-center">
          <h3
            class="text-lg sm:text-xl font-bold text-white uppercase tracking-widest leading-tight"
          >
            ${e}
          </h3>
          <p
            class="text-xs text-white/80 uppercase tracking-wider whitespace-pre-line leading-tight"
          >
            ${n}
          </p>
        </div>
        ${s}
      </button>
    `}trustKnown(){return!this.loading&&this.errorMessage===null}async handleRanked(e){this.trustKnown()&&!a(this.userMeResponse)?this.showTrustRequired=!0:await l()===!1?(this.close(),window.showPage?.(`page-account`)):document.dispatchEvent(new CustomEvent(`open-matchmaking`,{detail:{mode:e}}))}};d([o()],m.prototype,`elo`,void 0),d([o()],m.prototype,`elo2v2`,void 0),d([o()],m.prototype,`userMeResponse`,void 0),d([o()],m.prototype,`errorMessage`,void 0),d([o()],m.prototype,`loading`,void 0),d([o()],m.prototype,`showTrustRequired`,void 0),d([o()],m.prototype,`portalSignedIn`,void 0),m=d([p(`ranked-modal`)],m);export{m as RankedModal};