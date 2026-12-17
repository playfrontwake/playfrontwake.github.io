import{To as e,_o as t,cr as n,ds as r,fl as i,ho as a,sr as o,yo as s}from"./index-B8Thjv12.js";import"./RewardsPanel-DL_dqc1L.js";var c=class extends n{constructor(...e){super(...e),this.rewards=[],this.signedIn=!1,this.handleRewardsChanged=e=>{this.rewards=e.detail.rewards,this.hasClaimable()||this.close()}}modalConfig(){return{maxWidth:`620px`}}openWithRewards(e,t){this.rewards=e,this.signedIn=t,this.open()}hasClaimable(){return this.rewards.some(i)}open(e){this.hasClaimable()&&super.open(e)}renderHeaderSlot(){return o({title:r(`rewards_modal.title`),onBack:()=>this.close(),ariaLabel:r(`common.back`)})}renderBody(){return e`
      <div class="p-6">
        <rewards-panel
          .rewards=${this.rewards}
          .signedIn=${this.signedIn}
          @rewards-changed=${this.handleRewardsChanged}
        ></rewards-panel>
      </div>
    `}};a([t()],c.prototype,`rewards`,void 0),a([t()],c.prototype,`signedIn`,void 0),c=a([s(`rewards-modal`)],c);export{c as RewardsModal};