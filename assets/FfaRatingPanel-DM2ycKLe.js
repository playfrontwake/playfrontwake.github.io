import{Io as e,Mo as t,No as n,Po as r,Ts as i,_l as a,co as o,fr as s,ko as c,sl as l,ur as u,zo as d}from"./index-DMCBZdJD.js";import{a as f,c as p,i as m,r as h,s as g}from"./OfstatsCredit-Cg4jNK7o.js";async function _(e,t){try{let n=await o();if(n===``)return{status:`unavailable`};let r=await fetch(`${l()}/users/@me/ffa_rating/${encodeURIComponent(e)}`,{headers:{Accept:`application/json`,Authorization:n},signal:s(t)});if(r.status===404)return{status:`pending`,notFound:!0};if(r.status===429)return{status:`pending`,rateLimited:!0};if(r.status===401||r.status===403)return{status:`unavailable`};if(!r.ok)return console.warn(`fetchMyFfaGameRating: unexpected status`,r.status),{status:`pending`};let i=a.safeParse(await r.json());return i.success?{status:`ok`,data:i.data}:(console.warn(`fetchMyFfaGameRating: Zod validation failed`,i.error),{status:`unavailable`})}catch(e){return t?.aborted||console.warn(`fetchMyFfaGameRating: request failed`,e),{status:`pending`}}}function v(e,t={}){return u(n=>(t.fetcher??_)(e,n),t)}var y=10;function b(e){if(e===null)return{kind:`hidden`};if(e.calibrating)return{kind:`calibrating`,calibrationGames:e.calibrationGames};let{ratingBefore:t,ratingAfter:n,uncertaintyAfter:r,tierBefore:i,tierAfter:a,expected:o,deltaResult:s,deltaPlace:c}=e;return e.revealed===!0&&n!==void 0&&r!==void 0&&a!==void 0?{kind:`revealed`,ratingAfter:n,uncertaintyAfter:r,tierAfter:a}:t===void 0||n===void 0||r===void 0||i===void 0||a===void 0||o===void 0||s===void 0||c===void 0?{kind:`hidden`}:{kind:`result`,result:{gameId:e.gameId,calibrating:e.calibrating,calibrationGames:e.calibrationGames,ratingBefore:t,ratingAfter:n,uncertaintyAfter:r,tierBefore:i,tierAfter:a,expected:o,deltaResult:s,deltaPlace:c}}}var x=`ffa-rating-panel-styles`,S=`
@keyframes ffa-tier-up-in {
  from { opacity: 0; transform: scale(0.6); }
  to { opacity: 1; transform: scale(1); }
}

:where(:root:not(.reduce-motion)) .ffa-tier-up {
  animation: ffa-tier-up-in 0.5s cubic-bezier(0.2, 1.4, 0.4, 1) 1 both;
}
`;function C(){if(document.getElementById(x))return;let e=document.createElement(`style`);e.id=x,e.textContent=S,document.head.appendChild(e)}function w(e){let t=Math.round(e);return t>0?`text-green-400`:t<0?`text-red-400`:`text-white/50`}var T=class extends r{constructor(...e){super(...e),this.gameId=``,this.lobbyHumans=0,this.poll=(e,t)=>v(e,{signal:t}),this.view={kind:`hidden`},this.polledGameId=null,this.abort=null}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.abort?.abort(),this.abort=null,this.polledGameId=null}updated(){if(!this.isConnected||this.gameId===``||this.lobbyHumans<10||this.polledGameId===this.gameId)return;C(),this.abort?.abort();let e=new AbortController;this.abort=e,this.polledGameId=this.gameId,this.view={kind:`pending`},this.requestUpdate(),this.poll(this.gameId,e.signal).then(t=>this.settle(e,b(t)),()=>this.settle(e,{kind:`hidden`}))}settle(e,t){e.signal.aborted||(this.view=t,this.requestUpdate())}render(){let t=this.view;switch(t.kind){case`hidden`:return e;case`pending`:return this.section(`pending`,d`<p class="text-sm text-white/70">
            ${i(`ffa_rating.pending`)}
          </p>`);case`calibrating`:return this.section(`calibrating`,d`<ffa-tier-badge
              size="md"
              .calibrationGames=${t.calibrationGames}
            ></ffa-tier-badge>
            <ofstats-credit></ofstats-credit>`);case`revealed`:return this.section(`revealed`,d`<p data-ffa-calibration-complete class="text-sm text-white/70">
              ${i(`ffa_rating.calibration_complete`)}
            </p>
            <div class="flex items-center gap-2">
              <ffa-tier-badge
                size="md"
                .tier=${t.tierAfter}
              ></ffa-tier-badge>
              <span
                data-ffa-rating-after
                class="text-lg font-bold tabular-nums text-white"
                >${p(t.ratingAfter,t.uncertaintyAfter)}</span
              >
            </div>
            <ofstats-credit></ofstats-credit>`);case`result`:return this.section(`result`,this.renderResult(t.result))}}section(e,t){return d`<section
      data-ffa-rating-panel=${e}
      class="flex flex-col gap-1.5 mb-3 text-center items-center"
    >
      <h3 class="text-xs font-bold uppercase tracking-wide text-white/70">
        ${i(`ffa_rating.title`)}
      </h3>
      ${t}
    </section>`}renderResult(t){let n=t.ratingAfter-t.ratingBefore,r=m(t.tierBefore),a=m(t.tierAfter),o=r!==null&&a!==null&&a>r;return d`<div class="flex items-center gap-2">
        <ffa-tier-badge size="md" .tier=${t.tierAfter}></ffa-tier-badge>
        <span
          data-ffa-rating-after
          class="text-lg font-bold tabular-nums text-white"
          >${p(t.ratingAfter,t.uncertaintyAfter)}</span
        >
        <span
          data-ffa-rating-change
          class="text-sm font-bold tabular-nums ${w(n)}"
          >${g(n)}</span
        >
      </div>
      <span data-ffa-rating-expected class="text-xs text-white/70"
        >${i(`ffa_rating.expected`,{pct:f(t.expected)})}</span
      >
      <div class="flex gap-4 text-xs text-white/70">
        <div data-ffa-rating-result>
          ${i(`ffa_rating.result`)}
          <span class="font-bold tabular-nums ${w(t.deltaResult)}"
            >${g(t.deltaResult)}</span
          >
        </div>
        <div data-ffa-rating-placement>
          ${i(`ffa_rating.placement`)}
          <span class="font-bold tabular-nums ${w(t.deltaPlace)}"
            >${g(t.deltaPlace)}</span
          >
        </div>
      </div>
      ${o?d`<p
              data-ffa-tier-up
              class="ffa-tier-up text-sm font-bold text-yellow-400"
            >
              ${i(`ffa_rating.tier_up`,{tier:h(t.tierAfter)})}
            </p>`:e}
      <ofstats-credit></ofstats-credit>`}};c([t({type:String})],T.prototype,`gameId`,void 0),c([t({type:Number})],T.prototype,`lobbyHumans`,void 0),c([t({attribute:!1})],T.prototype,`poll`,void 0),T=c([n(`ffa-rating-panel`)],T);export{y as FFA_RATING_MIN_HUMANS,T as FfaRatingPanel,b as ffaRatingPanelView};