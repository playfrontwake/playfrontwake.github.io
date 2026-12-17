import{Dl as e,No as t,Sr as n,Ts as r,jo as i,ko as a,xr as o,zo as s}from"./index-nHRZnbPu.js";import"./RewardsPanel-D-dC-3f3.js";var c=class extends n{constructor(...e){super(...e),this.rewards=[],this.signedIn=!1,this.handleRewardsChanged=e=>{this.rewards=e.detail.rewards,this.hasClaimable()||this.close()}}modalConfig(){return{maxWidth:`620px`}}openWithRewards(e,t){this.rewards=e,this.signedIn=t,this.open()}hasClaimable(){return this.rewards.some(e)}open(e){this.hasClaimable()&&super.open(e)}renderHeaderSlot(){return o({title:r(`rewards_modal.title`),onBack:()=>this.close(),ariaLabel:r(`common.back`)})}renderBody(){return s`
      <div class="p-6">
        <rewards-panel
          .rewards=${this.rewards}
          .signedIn=${this.signedIn}
          @rewards-changed=${this.handleRewardsChanged}
        ></rewards-panel>
      </div>
    `}};a([i()],c.prototype,`rewards`,void 0),a([i()],c.prototype,`signedIn`,void 0),c=a([t(`rewards-modal`)],c);export{c as RewardsModal};