import{Do as e,No as t,Sr as n,Ts as r,ko as i,wo as a,xr as o,zo as s}from"./index-DMCBZdJD.js";import"./Difficulties-BV530yRv.js";var c=class extends n{constructor(){super(),this.isAttemptingLogin=!1,this.retryInterval=void 0,this.loginGeneration=0,this.token=null,this.email=null,this.attemptCount=0}modalConfig(){return{maxWidth:`620px`}}renderHeaderSlot(){return o({title:r(`token_login_modal.title`),onBack:()=>this.close(),ariaLabel:r(`common.back`)})}renderBody(){return s`
      <div class="flex-1 flex flex-col gap-4 p-6">
        ${this.email?this.loginSuccess(this.email):this.loggingIn()}
      </div>
    `}loggingIn(){let e=r(`token_login_modal.title`);return s`
      <div class="flex items-center gap-4">
        <div
          class="w-12 h-12 rounded-full border border-blue-400/40 bg-blue-500/10 flex items-center justify-center"
        >
          <div
            class="w-6 h-6 border-2 border-blue-400/30 border-t-blue-400 rounded-full animate-spin"
          ></div>
        </div>
        <div class="flex flex-col gap-2">
          <p class="text-lg font-semibold text-white">${e}</p>
          <div class="h-1 w-full bg-white/10 rounded-full overflow-hidden">
            <div class="h-full w-1/2 bg-blue-400/80 animate-pulse"></div>
          </div>
        </div>
      </div>
    `}loginSuccess(e){let t=r(`token_login_modal.success`,{email:e});return s`
      <div class="flex items-center gap-4">
        <div
          class="w-12 h-12 rounded-full border border-emerald-400/40 bg-emerald-500/10 flex items-center justify-center"
        >
          <div class="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
        </div>
        <p class="text-base text-white/90">${t}</p>
      </div>
    `}openWithToken(e){this.token=e,this.open()}open(e){this.token&&super.open(e)}onOpen(){this.loginGeneration++,this.email=null,this.attemptCount=0,this.isAttemptingLogin=!1,clearInterval(this.retryInterval),clearTimeout(this.successTimeout),this.requestUpdate(),this.retryInterval=setInterval(()=>this.tryLogin(),3e3),this.tryLogin()}onClose(){this.loginGeneration++,this.token=null,clearInterval(this.retryInterval),clearTimeout(this.successTimeout),this.attemptCount=0,this.isAttemptingLogin=!1}async tryLogin(){let t=this.loginGeneration;if(!this.isAttemptingLogin){if(this.attemptCount>3)this.close(),e(r(`error_modal.login_failed`));else if(this.attemptCount++,this.isAttemptingLogin=!0,this.token===null)this.close();else try{let n=await a(this.token);if(t!==this.loginGeneration||n.status===`retry`)return;if(n.status===`failed`){clearInterval(this.retryInterval),this.close();let t={consumed:`error_modal.login_token_consumed`,expired:`error_modal.login_token_expired`,invalid:`error_modal.login_token_invalid`}[n.code];e(r(t));return}this.email=n.email,clearInterval(this.retryInterval),this.successTimeout=setTimeout(()=>{t===this.loginGeneration&&(this.close(),window.location.reload())},1e3),this.requestUpdate()}catch(e){t===this.loginGeneration&&console.error(e)}finally{t===this.loginGeneration&&(this.isAttemptingLogin=!1)}}}};c=i([t(`token-login`)],c);export{c as TokenLoginModal};