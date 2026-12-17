import{No as e,Pa as t,Qs as n,Sr as r,To as i,Ts as a,Vo as o,ci as s,di as c,jo as l,ko as u,li as d,xr as f,zo as p}from"./index-DMCBZdJD.js";var m=class extends r{isRankedEligible(){return t(this.userMeResponse)||this.portalSignedIn}constructor(){super(),this.routerName=`ranked`,this.elo=`...`,this.elo2v2=`...`,this.userMeResponse=!1,this.errorMessage=null,this.loading=!0,this.showTrustRequired=!1,this.portalSignedIn=!1,this.handleUserMeResponse=e=>{this.errorMessage=null,this.userMeResponse=e.detail,this.updateElo()},this.id=`page-ranked`}connectedCallback(){super.connectedCallback(),document.addEventListener(`userMeResponse`,this.handleUserMeResponse)}disconnectedCallback(){document.removeEventListener(`userMeResponse`,this.handleUserMeResponse),super.disconnectedCallback()}updateElo(){if(this.errorMessage)this.elo=a(`map_component.error`),this.elo2v2=a(`map_component.error`);else if(this.isRankedEligible()){let e=this.userMeResponse?this.userMeResponse.player.leaderboard:void 0,t=a(`matchmaking_modal.no_elo`);this.elo=e?.oneVone?.elo??t,this.elo2v2=e?.twoVtwo?.elo??t}}async onOpen(){this.loading=!0,this.showTrustRequired=!1,this.elo=`...`,this.elo2v2=`...`,this.errorMessage=null;try{let e=await n();this.userMeResponse=e,this.portalSignedIn=o.isOnGamePortal()&&await o.getUserProfile()!==null}catch(e){console.warn(`Failed to fetch user profile for ranked modal`,e),this.userMeResponse=!1,this.errorMessage=a(`map_component.error`),this.elo=a(`map_component.error`),this.elo2v2=a(`map_component.error`)}finally{this.loading=!1,this.updateElo()}}createRenderRoot(){return this}renderHeaderSlot(){return f({title:a(`mode_selector.ranked_title`),onBack:()=>this.close(),ariaLabel:a(`common.back`)})}renderBody(){return p`
      <div class="custom-scrollbar p-6">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          ${this.renderCard(a(`mode_selector.ranked_1v1_title`),this.errorMessage??(this.isRankedEligible()?a(`matchmaking_modal.elo`,{elo:this.elo}):a(`mode_selector.ranked_title`)),()=>this.handleRanked(`1v1`))}
          ${this.renderCard(a(`mode_selector.ranked_2v2_title`),this.errorMessage??(this.isRankedEligible()?a(`matchmaking_modal.elo`,{elo:this.elo2v2}):a(`mode_selector.ranked_title`)),()=>this.handleRanked(`2v2`))}
          ${this.renderCard(a(`mode_selector.ranked_clanwars_title`),this.errorMessage??a(`mode_selector.ranked_clanwars_subtitle`),()=>this.handleRanked(`clanwars`),!0)}
        </div>
        <p class="mt-6 text-xs text-white/60 leading-relaxed text-center">
          ${a(`mode_selector.ranked_pairing_note`)}
        </p>
        ${this.showTrustRequired?d(this.isRankedEligible(),()=>this.showTrustRequired=!1,`ranked`):``}
      </div>
    `}renderCard(e,t,n,r=!1){let i=this.trustKnown()?s(c(this.userMeResponse),{tooltipTitle:a(`mode_selector.ranked_trust_tooltip_title`)}):``;return p`
      <button
        @click=${n}
        class="${r?`sm:col-span-2 `:``}relative flex flex-col w-full h-28 sm:h-32 rounded-2xl bg-malibu-blue border-0 transition-all duration-200 hover:bg-aquarius hover:scale-[1.03] hover:shadow-[var(--shadow-action-card-hover)] active:bg-malibu-blue/80 active:scale-[0.98] p-6 items-center justify-center gap-3"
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
            ${t}
          </p>
        </div>
        ${i}
      </button>
    `}trustKnown(){return!this.loading&&this.errorMessage===null}async handleRanked(e){this.trustKnown()&&!c(this.userMeResponse)?this.showTrustRequired=!0:await i()===!1?(this.close(),window.showPage?.(`page-account`)):document.dispatchEvent(new CustomEvent(`open-matchmaking`,{detail:{mode:e}}))}};u([l()],m.prototype,`elo`,void 0),u([l()],m.prototype,`elo2v2`,void 0),u([l()],m.prototype,`userMeResponse`,void 0),u([l()],m.prototype,`errorMessage`,void 0),u([l()],m.prototype,`loading`,void 0),u([l()],m.prototype,`showTrustRequired`,void 0),u([l()],m.prototype,`portalSignedIn`,void 0),m=u([e(`ranked-modal`)],m);export{m as RankedModal};