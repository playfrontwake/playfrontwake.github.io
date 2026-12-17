import{A as e,B as t,C as n,D as r,E as i,F as a,I as o,L as s,M as c,O as l,P as u,R as d,S as f,T as p,_ as m,b as h,c as g,d as ee,f as te,g as ne,h as re,j as _,k as ie,l as v,m as ae,p as oe,r as se,s as y,u as ce,v as le,w as b,x,y as ue,z as de}from"./ScenarioBundle-D6Bvi5D0.js";import{_ as fe,w as pe}from"./vendor-C9ox6zgW.js";import{Ao as me,Bt as he,Bu as S,Cn as ge,Cu as C,Di as _e,Do as w,Ho as ve,Io as T,Iu as ye,Ju as E,Ka as be,Kc as D,Lo as O,Mo as xe,No as Se,Oi as Ce,On as we,Po as Te,Ti as Ee,Tn as k,Ts as A,Tu as De,_s as Oe,bu as j,ji as ke,jo as M,ko as N,ll as P,tl as Ae,us as F,vu as je,wn as Me,wu as Ne,xu as Pe,yc as Fe,zo as I,zt as Ie}from"./index-DMCBZdJD.js";import{Cn as Le,Yt as Re,n as ze,t as Be}from"./gl-BuDAtiUQ.js";import{t as Ve}from"./RenderSettings-BGtnw8nD.js";import{t as He}from"./countries-BwkZSJ0T.js";import{D as Ue,E as We,W as Ge,d as Ke,k as qe}from"./PlayerPalette-MEQBTawq.js";import{n as Je,t as Ye}from"./ReplayCamera-laxCw_6b.js";import{t as Xe}from"./GameView-CXLvOLGc.js";import{t as Ze}from"./WebGLFrameBuilder-DFuAsPfI.js";import{n as L}from"./WorkerClient-Cdh48N1X.js";import{c as Qe,d as $e,l as et,n as tt,o as R,r as nt,u as rt}from"./ScenariosApi-Cxt9HgN2.js";import{mapGameStart as it,scenarioGameStart as at}from"./ScenarioStart-BbyRdTrs.js";var z=ge(class extends Me{constructor(e){if(super(e),e.type!==k.PROPERTY&&e.type!==k.ATTRIBUTE&&e.type!==k.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Ie(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===O||t===T)return t;let n=e.element,r=e.name;if(e.type===k.PROPERTY){if(t===n[r])return O}else if(e.type===k.BOOLEAN_ATTRIBUTE){if(!!t===n.hasAttribute(r))return O}else if(e.type===k.ATTRIBUTE&&n.getAttribute(r)===t+``)return O;return he(e),t}});function B(e,t,{terrain:n=!0}={}){if(n){let n=[];e.terrain.forEach((e,t)=>{e!==0&&n.push(t)}),V(n,n.map(t=>e.terrain[t]),t),t({type:`end_terrain_edit`})}let r=e.nations.map(()=>[]);e.owners.forEach((e,t)=>{e!==0&&r[e-1].push(t)}),e.nations.forEach((e,n)=>{t({type:`add_nation`,id:e.id,name:e.name,flag:e.flag}),t({type:`set_nation`,id:e.id,troops:e.troops,gold:e.gold,playable:e.playable}),r[n].length>0&&t({type:`set_owner`,tiles:r[n],owner:e.id})});for(let n of e.structures)t({type:`place_structure`,unit:n.type,tile:n.tile,nation:n.nation,level:n.level});for(let n of e.warships)t({type:`place_warship`,tile:n.tile,nation:n.nation});for(let n of e.alliances)t({type:`add_alliance`,nations:n})}function V(e,t,n,r=s){for(let i=0;i<e.length;i+=r)n({type:`set_terrain`,tiles:e.slice(i,i+r),terrain:t.slice(i,i+r)})}var ot=v.partial().extend({type:fe(`set_map_nation`),id:pe()}),st=class{constructor(e,t,n=s){this.doc=e,this.send=t,this.terrainBatch=n,this.undoStack=[],this.redoStack=[],this.open=[],this.openTerrain=!1,this.revision=0}apply(e){this.run(e),this.redoStack=[]}commit(){this.open.length>0&&this.undoStack.push(this.closeStep())}canUndo(){return this.open.length>0||this.undoStack.length>0}canRedo(){return this.redoStack.length>0}undo(){this.commit();let e=this.undoStack.pop();e!==void 0&&this.redoStack.push(this.applyStep(e))}redo(){let e=this.redoStack.pop();e!==void 0&&this.undoStack.push(this.applyStep(e))}applyStep(e){for(let t of e)this.run(t);return this.closeStep()}run(e){this.open.push(this.applyEdit(e)),this.revision++,e.type===`set_terrain`&&(this.openTerrain=!0)}closeStep(){this.openTerrain&&this.send({type:`end_terrain_edit`});let e=this.open.reverse().flat();return this.open=[],this.openTerrain=!1,e}applyEdit(e){let t=this.doc;switch(e.type){case`add_nation`:{let n=te.parse(e.nation),r=e.index??t.nations.length;if(t.nations.some(e=>e.id===n.id))throw Error(`nation ${n.id} already exists`);if(t.nations.length>=400)throw Error(`a scenario has at most 400 nations`);if(r<0||r>t.nations.length)throw Error(`no place ${r} in the nation list`);t.nations.splice(r,0,n);let i=t.owners;for(let e=0;e<i.length;e++)i[e]>r&&i[e]++;return this.send({type:`add_nation`,id:n.id,name:n.name,flag:n.flag}),this.send({type:`set_nation`,id:n.id,troops:n.troops,gold:n.gold,playable:n.playable}),[{type:`remove_nation`,id:n.id}]}case`remove_nation`:{let n=l(t,e.id),r=n+1,i=[],a=t.owners;for(let e=0;e<a.length;e++)a[e]===r?(i.push(e),a[e]=0):a[e]>r&&a[e]--;let o=t.structures.filter(t=>t.nation===e.id);t.structures=t.structures.filter(t=>t.nation!==e.id);let s=this.removeWarships(t=>t.nation===e.id),c=t.alliances.filter(t=>t.includes(e.id));t.alliances=t.alliances.filter(t=>!t.includes(e.id));let[u]=t.nations.splice(n,1);return this.send({type:`remove_nation`,id:e.id}),[{type:`add_nation`,nation:u,index:n},...i.length>0?[{type:`set_owner`,tiles:i,owner:e.id}]:[],...o.map(e=>({type:`place_structure`,structure:e})),...s,...c.map(e=>({type:`add_alliance`,nations:e}))]}case`set_nation`:{let{type:n,id:r,...i}=d.parse(e),a=t.nations[l(t,r)],o=Object.keys(i).filter(e=>i[e]!==void 0),s=Object.fromEntries(o.map(e=>[e,i[e]])),c=Object.fromEntries(o.map(e=>[e,a[e]]));return Object.assign(a,s),this.send({type:n,id:r,...s}),[{type:n,id:r,...c}]}case`add_map_nation`:{let n=v.parse(e.nation),r=e.index??t.mapNations.length;if(t.mapNations.some(e=>e.id===n.id))throw Error(`map nation ${n.id} already exists`);if(t.mapNations.length>=400)throw Error(`a map has at most 400 nations`);if(r<0||r>t.mapNations.length)throw Error(`no place ${r} in the map's nation list`);return n.spawn!==null&&h(t.terrain,n.spawn),t.mapNations.splice(r,0,n),[{type:`remove_map_nation`,id:n.id}]}case`remove_map_nation`:{let n=H(t,e.id),[r]=t.mapNations.splice(n,1);return[{type:`add_map_nation`,nation:r,index:n}]}case`set_map_nation`:{let n=t.mapNations[H(t,e.id)],{type:r,id:i,...a}=ot.parse(e);a.spawn!==void 0&&a.spawn!==null&&h(t.terrain,a.spawn);let o=Object.keys(a).filter(e=>a[e]!==void 0),s=Object.fromEntries(o.map(e=>[e,n[e]]));return Object.assign(n,Object.fromEntries(o.map(e=>[e,a[e]]))),[{type:r,id:i,...s}]}case`set_owner`:{let n=e.owner===null?0:l(t,e.owner)+1;for(let r of e.tiles)if(x(t,r),n!==0&&!b(t.terrain[r]))throw Error(`tile ${r} can't be owned`);let r=new Map;for(let i of e.tiles){let e=t.owners[i];e!==n&&(r.has(e)||r.set(e,[]),r.get(e).push(i),t.owners[i]=n)}let i=this.removeStructures(e=>t.owners[e.tile]!==l(t,e.nation)+1);return this.send({type:`set_owner`,tiles:e.tiles,owner:e.owner}),[...this.ownerEdits(r),...i]}case`place_structure`:{let n=oe.parse(e.structure);ne(t,n);let{type:r,...i}=n;return this.send({type:`place_structure`,unit:r,...i}),[{type:`remove_structure`,tile:n.tile}]}case`add_alliance`:{let n=re(t,...e.nations);return this.send({type:`add_alliance`,nations:n}),[{type:`remove_alliance`,nations:n}]}case`remove_alliance`:{let n=le(t,...e.nations);if(n===-1)throw Error(`${e.nations.join(` and `)} are not allies`);let[r]=t.alliances.splice(n,1);return this.send({type:`remove_alliance`,nations:r}),[{type:`add_alliance`,nations:r}]}case`set_config`:{let n=ce.parse(e.config),r=t.config;t.config=n;let i=n.disabledUnits??[],a=t.structures.filter(e=>i.includes(e.type));t.structures=t.structures.filter(e=>!i.includes(e.type));let s=o(n)?[]:t.warships;s.length>0&&(t.warships=[]);let c=ue(n)?[]:t.alliances;c.length>0&&(t.alliances=[]);for(let e of a)this.send({type:`remove_structure`,tile:e.tile});for(let e of s)this.send({type:`remove_warship`,tile:e.tile});for(let e of c)this.send({type:`remove_alliance`,nations:e});return[{type:`set_config`,config:r},...a.map(e=>({type:`place_structure`,structure:e})),...s.map(e=>({type:`place_warship`,warship:e})),...c.map(e=>({type:`add_alliance`,nations:e}))]}case`remove_structure`:{x(t,e.tile);let n=u(t,e.tile);if(n===void 0)throw Error(`tile ${e.tile} has no structure`);return t.structures=t.structures.filter(e=>e!==n),this.send({type:`remove_structure`,tile:e.tile}),[{type:`place_structure`,structure:n}]}case`place_warship`:{let n=ae.parse(e.warship);return m(t,n),this.send({type:`place_warship`,...n}),[{type:`remove_warship`,tile:n.tile}]}case`remove_warship`:{x(t,e.tile);let n=a(t,e.tile);if(n===void 0)throw Error(`tile ${e.tile} has no warship`);return t.warships=t.warships.filter(e=>e!==n),this.send({type:`remove_warship`,tile:e.tile}),[{type:`place_warship`,warship:n}]}case`set_terrain`:{if(e.tiles.length!==e.terrain.length)throw Error(`${e.tiles.length} tiles but ${e.terrain.length} terrain values`);let r=new Map;e.tiles.forEach((i,a)=>{if(x(t,i),!n(e.terrain[a]))throw Error(`${e.terrain[a]} is not an authored terrain`);r.set(i,e.terrain[a])});let a=[...r.keys()],o=a.map(e=>t.terrain[e]),s=new Map,c=new Set;for(let[e,n]of r){if(U(t.terrain[e])===U(n))continue;c.add(e);let r=t.owners[e];r!==0&&(s.has(r)||s.set(r,[]),s.get(r).push(e),t.owners[e]=0)}let l=[...this.removeStructures(e=>c.has(e.tile)),...this.removeWarships(e=>c.has(e.tile)),...this.removeMapNations(e=>c.has(e))],u=[];for(let e=0;e<a.length;e+=this.terrainBatch){let n=a.slice(e,e+this.terrainBatch);for(let e of n)t.terrain[e]=r.get(e);let s=this.removeStructures(e=>e.type===S.Port&&!i(t,e.tile));for(let e of s)l.push(e);u.unshift({type:`set_terrain`,tiles:n,terrain:o.slice(e,e+this.terrainBatch)})}return V(a,[...r.values()],this.send,this.terrainBatch),[...u,...this.ownerEdits(s),...l]}}}removeStructures(e){let t=this.doc.structures.filter(e);return this.doc.structures=this.doc.structures.filter(t=>!e(t)),t.map(e=>({type:`place_structure`,structure:e}))}removeWarships(e){let t=this.doc.warships.filter(e);return this.doc.warships=this.doc.warships.filter(t=>!e(t)),t.map(e=>({type:`place_warship`,warship:e}))}removeMapNations(e){let t=t=>t.spawn!==null&&e(t.spawn),n=this.doc.mapNations.flatMap((e,n)=>t(e)?[{type:`add_map_nation`,nation:e,index:n}]:[]);return this.doc.mapNations=this.doc.mapNations.filter(e=>!t(e)),n}ownerEdits(e){return[...e].map(([e,t])=>({type:`set_owner`,tiles:t,owner:e===0?null:this.doc.nations[e-1].id}))}};function H(e,t){let n=e.mapNations.findIndex(e=>e.id===t);if(n===-1)throw Error(`no map nation ${t}`);return n}function U(e){return e===0?`water`:e===159?`impassable`:`land`}var ct=32;function W(){return{gameID:`SCENARIO`,lobbyCreatedAt:0,config:{gameMap:j,gameMapSize:C.Normal,gameMode:Ne.FFA,gameType:De.Singleplayer,difficulty:Pe.Medium,nations:`disabled`,bots:0,donateGold:!1,donateTroops:!1,infiniteGold:!1,infiniteTroops:!1,instantBuild:!1,randomSpawn:!1},players:[]}}function G(e,t){let n=(e,t)=>({width:e,height:t,num_land_tiles:0});return{id:`Scenario`,name:`Scenario`,translation_key:`map.scenario`,categories:[`fictional`],nations:[],map:n(e,t),map4x:n(e/2,t/2),map16x:n(e/4,t/4)}}function lt(e,t){let n=(e,t)=>new Uint8Array(e*t).fill(ct);return{map:j,mapSize:C.Normal,manifest:G(e,t),mapBin:n(e,t),map4xBin:n(e/2,t/2)}}function ut(e,t){let{width:n,height:r}=t.manifest.map;if(!p(n,r))throw Error(`a ${n}x${r} map can't be a scenario`);let i=_(e,n,r);t.mapBin.forEach((e,t)=>{i.terrain[t]=de(e)});let a=G(n,r);return a.map.num_land_tiles=t.manifest.map.num_land_tiles,a.map4x.num_land_tiles=t.manifest.map4x.num_land_tiles,{doc:i,files:{map:j,mapSize:C.Normal,manifest:a,mapBin:t.mapBin,map4xBin:t.map4xBin}}}async function dt(e,t,n){let r=await t(n??lt(e.width,e.height));return B(e,r,{terrain:n===void 0}),r}function ft(e){return e&128?(e&31)==31?2:1:0}var K=Uint8Array.from({length:256},(e,t)=>ft(t));K.map(e=>1<<e);function pt(e,t,n,r){let i=Math.max(1,Math.floor(t/2)),a=Math.max(1,Math.floor(n/2)),o=new Uint8Array(i*a*4);for(let s=0;s<a;s++){let a=Math.min(2*s,n-1)*t;for(let n=0;n<i;n++){let c=a+Math.min(2*n,t-1),l=e[c],u=K[l];if(u===2)continue;let d=!!(l&64),f,p,m,h=255;if(u===0){if(h=0,d)[f,p,m]=[100,143,255];else{let e=Math.min(l&31,10);[f,p,m]=[71-e,133-e,181-e]}}else{let e=r?r[c]:2*(l&31);d?[f,p,m]=[204,203,158]:e<20?[f,p,m]=[190,220-e,138]:e<40?[f,p,m]=[200+e,183+e,138+e]:f=p=m=230+(e>>2)}let g=(s*i+n)*4;o[g]=f,o[g+1]=p,o[g+2]=m,o[g+3]=h}}return{rgba:o,width:i,height:a}}function mt(e,t,n){let r=new Uint8Array(t*n),i=new Uint8Array(t*n),{pix:a}=e,o=null;if(e.kind===`nrgba8`){o=new Uint8Array(65536);for(let e=0;e<256;e++)for(let t=0;t<256;t++)o[e*256+t]=Math.floor(t*257*e/255)>>8}let s=e.kind===`rgba64`?8:0;for(let c=0;c<n;c++){let n=c*e.width*4,l=c*t;for(let e=0;e<t;e++,n+=4,l++){let e=a[n+3]>>s,t=a[n]>>s,c=a[n+1]>>s,u=a[n+2]>>s;if(o!==null){let n=e*256;t=o[n+t],c=o[n+c],u=o[n+u]}if(e<20||u===106)continue;if(t===0&&c===0&&u===0){r[l]=159;continue}let d=Math.min(200,Math.max(140,u))-140;i[l]=d,r[l]=128|d+1>>1}}return{terrain:r,elevation:i}}function ht(e,t){let n=e=>Math.min(y,e-e%4),r={width:n(e),height:n(t)};return r.width<100||r.height<100?null:r}function gt(e,t,n,r){let i=_(e,t,n);return i.terrain.set(mt({kind:`nrgba8`,width:t,height:n,pix:r},t,n).terrain),i}function _t(e,t,n){let r=new OffscreenCanvas(t,n).getContext(`2d`,{willReadFrequently:!0});if(r===null)throw Error(`no 2d canvas`);r.drawImage(e,0,0);let{data:i}=r.getImageData(0,0,t,n);return new Uint8Array(i.buffer,i.byteOffset,i.length)}function vt(e){return createImageBitmap(e,{colorSpaceConversion:`none`,premultiplyAlpha:`none`})}async function yt(e,t,{scenario:n,gitCommit:r,kinds:i=[`scenario`],startEngine:a=wt,renderThumbnail:o=Dt}){let s=structuredClone(e);if(i.includes(`map`)&&!q(s.meta.name))throw Error(`"${s.meta.name}" can't be a map's name`);if(i.length>1&&!bt(s))throw Error(`the map's nations aren't the scenario's`);let c=await t({type:`export_terrain`});if(c===void 0)throw Error(`export_terrain wrote no files`);let l=null;if(i.includes(`scenario`)){let e=await a(Ct(s),Tt(c));try{let t=[];B(s,n=>t.push(e.command(n)),{terrain:!1}),t.push(e.command({type:`finalize`})),await Promise.all(t),l=await e.snapshot(r)}finally{e.close()}}return se({header:{scenario:n,engineCommit:r,nations:i.includes(`scenario`)?s.nations.map(({id:e,name:t,flag:n,playable:r})=>({id:e,name:t,flag:n,playable:r})):xt(s).map(({id:e,name:t,flag:n})=>({id:e,name:t,flag:n,playable:!1})),kinds:i},files:i.includes(`map`)?{...c,manifest:St(s,c.manifest)}:c,snapshot:l,thumbnail:await o(c)})}function q(e){return t.shape.name.safeParse(e).success}function bt(e){return e.mapNations.length===e.nations.length&&e.mapNations.every((t,n)=>t.name===e.nations[n].name&&t.flag===e.nations[n].flag)}function xt(e){return e.mapNations.flatMap(e=>e.spawn===null?[]:[{...e,spawn:e.spawn}])}function St(e,t){return{...t,name:e.meta.name,nations:xt(e).map(t=>({name:t.name,coordinates:[t.spawn%e.width,Math.floor(t.spawn/e.width)],...t.flag===null?{}:{flag:t.flag}}))}}function Ct(e){let t=W();return{...t,config:{...t.config,...e.config}}}async function wt(e,t){let n=new L(e,void 0,void 0,t);return await n.initialize(),{command:e=>n.editorCommand(e),snapshot:e=>n.snapshot(e),close:()=>n.cleanup()}}function Tt(e){return{...e,mapBin:e.mapBin?.slice(),map4xBin:e.map4xBin?.slice(),map16xBin:e.map16xBin?.slice()}}function Et(e){let{width:t,height:n}=e.manifest.map4x,{rgba:r}=pt(e.map4xBin,t,n);return new Uint8ClampedArray(r.buffer)}async function Dt(e){let t=Et(e),n=Math.max(1,Math.floor(e.manifest.map4x.width/2)),r=new OffscreenCanvas(n,t.length/4/n);r.getContext(`2d`).putImageData(new ImageData(t,n,r.height),0,0);let i=await r.convertToBlob({type:`image/webp`,quality:.45});if(i.type!==`image/webp`)throw Error(`this browser can't encode a webp thumbnail`);return new Uint8Array(await i.arrayBuffer())}function Ot(e,t,n,r,i,a,o){let s=[],c=new Set,l=Math.abs(n-e),u=-Math.abs(r-t),d=e<n?1:-1,f=t<r?1:-1,p=l+u,m=e,h=t;for(;kt(s,c,m,h,i,a,o),m!==n||h!==r;){let e=2*p;e>=u&&(p+=u,m+=d),e<=l&&(p+=l,h+=f)}return s}function kt(e,t,n,r,i,a,o){let s=i*i+i,c=Math.max(0,n-i),l=Math.min(a-1,n+i),u=Math.max(0,r-i),d=Math.min(o-1,r+i);for(let i=u;i<=d;i++){let o=i-r;for(let r=c;r<=l;r++){let c=r-n;if(c*c+o*o>s)continue;let l=i*a+r;if(t!==null){if(t.has(l))continue;t.add(l)}e.push(l)}}}var At=class{constructor(e,t,n,r){this.editor=e,this.radius=t,this.changes=n,this.edit=r,this.last=null,this.pending=new Set,this.changed=!1}moveTo(e,t){let{width:n,height:r}=this.editor.doc,i=this.last??{x:e,y:t},a=Ot(i.x,i.y,e,t,this.radius,n,r);for(let e of a)this.changes(e)&&this.pending.add(e);this.last={x:e,y:t}}flush(){if(this.pending.size===0)return;let e=[...this.pending];this.pending.clear(),this.editor.apply(this.edit(e)),this.changed=!0}end(){return this.flush(),this.editor.commit(),this.changed}},jt=class extends At{constructor(e,t,n){let{doc:r}=e;super(e,n,e=>r.terrain[e]!==t,e=>({type:`set_terrain`,tiles:e,terrain:e.map(()=>t)}))}},Mt=class extends At{constructor(e,t,n){let{doc:r}=e;super(e,n,e=>{let n=r.owners[e];return t===null?n!==0:b(r.terrain[e])&&(n===0||r.nations[n-1].id!==t)},e=>({type:`set_owner`,tiles:e,owner:t}))}};function Nt(e,t,n,r,a,o){let s=Pt(e,t,o);if(s!==null)return s;if(e.config.disabledUnits?.includes(n))return`disabled`;if(n===S.Warship)return a===null?`no_nation`:e.terrain[t]===0?e.warships.length>=1e3?`too_many`:{type:`place_warship`,warship:{nation:a,tile:t}}:`land`;let c=e.owners[t];return c===0?`unowned`:n===S.Port&&!i(e,t)?`no_shore`:{type:`place_structure`,structure:{type:n,tile:t,nation:e.nations[c-1].id,level:f(n)?r:1}}}function Pt(e,t,n){let r=t%e.width,i=Math.floor(t/e.width),a=null,o=n*n,s=t=>{let n=t%e.width-r,a=Math.floor(t/e.width)-i,s=n*n+a*a;return s>o?!1:(o=s,!0)};for(let t of e.structures)s(t.tile)&&(a={type:`remove_structure`,tile:t.tile});for(let t of e.warships)s(t.tile)&&(a={type:`remove_warship`,tile:t.tile});return a}var Ft=1e6,It=128;async function Lt(e,t,n=zt){return e.publish({scenarioId:t.id,title:Rt(t.name),description:t.description.trim()===``?A(`scenario_editor.workshop_description`):t.description,previewPng:await n(t.thumbnail,Ft),changeNote:A(`scenario_editor.version`,{version:t.version})})}function Rt(e){let t=new TextEncoder,n=e.trim()||A(`scenario_editor.untitled`);for(;t.encode(n).length>It;)n=Array.from(n).slice(0,-1).join(``);return n}async function zt(e,t){let n=await createImageBitmap(new Blob([e],{type:`image/webp`}));try{let{width:e,height:r}=n;for(;;){let i=new OffscreenCanvas(e,r);i.getContext(`2d`).drawImage(n,0,0,e,r);let a=await i.convertToBlob({type:`image/png`}),o=new Uint8Array(await a.arrayBuffer());if(o.length<=t||e===1&&r===1)return o;let s=Math.sqrt(t/o.length)*.9;e=Math.max(1,Math.floor(e*s)),r=Math.max(1,Math.floor(r*s))}}finally{n.close()}}var Bt=1.0015,Vt=50,Ht=8,J={terrain:[`terrain`,`spawn`],scenario:[`territory`,`units`]};function Ut(e,t){return J[t].includes(e)?e:e===`spawn`?`territory`:e===`territory`?`spawn`:J[t][0]}function Wt(e){return e.mapNations.map(({id:e,name:t,spawn:n})=>({id:e,name:t,tile:n}))}var Gt=[`territory`,`borderStamp`,`name`,`structure`,`unit`,`bar`],Y=10,Kt=100,qt={terrain:`scenario_editor.tool_terrain`,territory:`scenario_editor.tool_nations`,units:`scenario_editor.tool_units`,spawn:`scenario_editor.tool_nations`},Jt={[S.City]:`unit_type.city`,[S.DefensePost]:`unit_type.defense_post`,[S.SAMLauncher]:`unit_type.sam_launcher`,[S.MissileSilo]:`unit_type.missile_silo`,[S.Port]:`unit_type.port`,[S.Factory]:`unit_type.factory`,[S.MilitaryBase]:`unit_type.military_base`,[S.MilitaryAirbase]:`unit_type.military_airbase`,[S.RadarStation]:`unit_type.radar_station`,[S.AntiAircraftBattery]:`unit_type.anti_aircraft_battery`,[S.CyberCommandCenter]:`unit_type.cyber_command_center`,[S.Warship]:`unit_type.warship`},Yt={disabled:`scenario_editor.unit_disabled`,unowned:`scenario_editor.structure_unowned`,no_shore:`scenario_editor.structure_no_shore`,no_nation:`scenario_editor.warship_no_nation`,land:`scenario_editor.warship_land`,too_many:`scenario_editor.warship_too_many`},Xt=[[S.City,`unit_type.city`],[S.DefensePost,`unit_type.defense_post`],[S.Port,`unit_type.port`],[S.Warship,`unit_type.warship`],[S.TransportShip,`unit_type.boat`],[S.MissileSilo,`unit_type.missile_silo`],[S.SAMLauncher,`unit_type.sam_launcher`],[S.AtomBomb,`unit_type.atom_bomb`],[S.HydrogenBomb,`unit_type.hydrogen_bomb`],[S.MIRV,`unit_type.mirv`],[S.Factory,`unit_type.factory`]],Zt=5,X=He.filter(e=>e.code!==`xx`&&e.restricted!==!0),Qt={unauthorized:`scenario_editor.error_unauthorized`,entitlement:`scenario_editor.error_entitlement`,limit:`scenario_editor.error_limit`,conflict:`scenario_editor.error_conflict`,rejected:`scenario_editor.error_rejected`,name_not_allowed:`scenario_editor.error_name_not_allowed`,description_not_allowed:`scenario_editor.error_description_not_allowed`,nation_not_allowed:`scenario_editor.error_nation_not_allowed`,map_name_not_allowed:`scenario_editor.error_map_name_not_allowed`,unpublished:`scenario_editor.error_unpublished`,not_found:`scenario_editor.draft_not_found`,request_failed:`scenario_editor.error_request_failed`};function Z(e){return A(Qt[e])}var Q=1e3;function $t(e){return{...e,mapBin:e.mapBin?.slice(),map4xBin:e.map4xBin?.slice()}}var $=class extends Te{constructor(...e){super(...e),this.draftId=null,this.status=`start`,this.error=``,this.drafts=[],this.listError=``,this.localDrafts=[],this.moving=null,this.name=``,this.width=Q,this.height=Q,this.stockMap=``,this.stockSize=null,this.doc=null,this.tab=`terrain`,this.tool=`terrain`,this.terrainKind=`land`,this.elevation=0,this.brushRadius=2,this.unitType=S.City,this.structureLevel=1,this.unitProblem=null,this.spawnProblem=!1,this.mapNationId=null,this.placingSpawn=!1,this.nationId=null,this.playMenu=!1,this.settingsOpen=!1,this.settingsRemoved=null,this.starting=!1,this.publishing=!1,this.publishedVersion=null,this.alsoWorkshop=!0,this.publishScenario=!0,this.publishMap=!1,this.publishDialog=!1,this.publishedToWorkshop=!1,this.editor=null,this.sessionDoc=null,this.saver=null,this.session=null,this.camera=null,this.gestures=null,this.stroke=null,this.pendingClick=null,this.hover=null,this.spawnList=null,this.spawnsPlacedAt=null,this.hudBus=new be,this.abort=new AbortController}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),window.addEventListener(`keydown`,e=>this.onKey(e),{signal:this.abort.signal}),window.addEventListener(`beforeunload`,e=>{this.saver?.pending()&&e.preventDefault()},{signal:this.abort.signal}),this.draftId===null?this.listDrafts():this.openDraft(this.draftId)}disconnectedCallback(){super.disconnectedCallback(),this.abort.abort(),this.saver?.flush(),this.endSession()}updated(){this.spawnsPlacedAt=null}async listDrafts(){let[e,t]=await Promise.all([R(),$e.list().catch(e=>(console.error(`scenario editor: listing local drafts failed:`,e),[]))]);typeof e==`string`?(this.drafts=[],this.listError=Z(e)):(this.drafts=e,this.listError=``),this.localDrafts=t}async moveDraft(e){if(this.moving===null){this.moving=e;try{let t=await et(e);typeof t==`string`&&w(Z(t))}catch(e){console.error(`scenario editor: moving the draft failed:`,e),w(A(`scenario_editor.move_failed`))}finally{this.moving=null}await this.listDrafts()}}async openDraft(e){this.status=`loading`;try{let t=await Qe(e);if(this.abort.signal.aborted)return;if(typeof t==`string`){this.fail(Z(t));return}let n=t??await this.blankDraft(e);if(this.abort.signal.aborted)return;if(typeof n==`string`){this.fail(Z(n));return}this.setDraft(e);let r=this.startSession(n);t===null&&this.saveDraft(),await r}catch(e){console.error(`scenario editor: opening the draft failed:`,e),this.fail(A(`scenario_editor.open_failed`))}}async blankDraft(e){let t=await R();if(typeof t==`string`)return t;let n=t.find(t=>t.id===e);if(n===void 0)return`not_found`;let r=_(n.name,Q,Q);return{...r,meta:{...r.meta,description:n.description}}}async createBlank(){if(!p(this.width,this.height)||!this.draftNameOk())return;let e=_(this.draftName(),this.width,this.height);await this.create(async()=>({doc:e}))}async createFromStock(){let e=E.find(e=>e.type===this.stockMap);e!==void 0&&this.draftNameOk()&&await this.create(async()=>ut(this.draftName(),await Ce(_e,e.type,C.Normal)))}async create(e){this.status=`loading`;try{let{doc:t,files:n}=await e(),r=await nt(t.meta);if(this.abort.signal.aborted)return;if(typeof r==`string`){this.fail(Z(r));return}this.setDraft(r.id);let i=this.startSession(t,n);this.saveDraft(),await i}catch(e){console.error(`scenario editor: creating the draft failed:`,e),this.fail(A(`scenario_editor.create_failed`))}}draftName(){let e=A(`scenario_editor.untitled`);return this.name.trim()||(q(e)?e:`Untitled scenario`)}draftNameOk(){return this.name.trim()===``||q(this.name.trim())}setDraft(e){this.draftId=e,this.saver=new tt(e,()=>this.editor?.doc??this.sessionDoc,()=>this.requestUpdate()),history.replaceState(history.state,``,window.location.pathname+window.location.search+we(e))}fail(e){this.endSession(),this.error=e,this.status=`error`}async pickStockMap(e){this.stockMap=e,this.stockSize=null;let t=E.find(t=>t.type===e);if(t!==void 0)try{let{width:n,height:r}=(await Ee(t.type)).map;this.stockMap===e&&(this.stockSize={width:n,height:r})}catch(e){console.error(`scenario editor: loading the map's manifest failed:`,e)}}async resize(){let e=this.doc,t=this.draftId;if(!(e===null||t===null||this.starting)&&p(this.width,this.height)&&(this.width!==e.width||this.height!==e.height)){this.endStroke(),this.status=`loading`;try{let t=c(e,this.width,this.height),n=this.startSession(t);this.saveDraft(),await n}catch(e){console.error(`scenario editor: resizing failed:`,e),this.fail(A(`scenario_editor.open_failed`))}}}async createFromHeightmap(e){let t=e.files?.[0];if(e.value=``,t===void 0||this.status!==`start`||!this.draftNameOk())return;let n=this.draftName(),r,i=null;try{i=await vt(t);let e=ht(i.width,i.height);if(e===null){w(A(`scenario_editor.import_heightmap_too_small`,{width:i.width,height:i.height,min:100}));return}let{width:a,height:o}=e;r=gt(n,a,o,_t(i,a,o))}catch(e){console.error(`scenario editor: reading the heightmap failed:`,e),w(A(`scenario_editor.import_heightmap_failed`));return}finally{i?.close()}this.status!==`start`||this.abort.signal.aborted||await this.create(async()=>({doc:r}))}async createFromFile(e){let t=e.files?.[0];if(e.value=``,t===void 0||this.status!==`start`||!this.draftNameOk())return;let n=this.draftName(),r;try{r=ee.parse(JSON.parse(await t.text()))}catch(e){console.error(`scenario editor: reading the scenario file failed:`,e),w(A(`scenario_editor.import_file_failed`));return}this.status!==`start`||this.abort.signal.aborted||(q(r.meta.name)||(r={...r,meta:{...r.meta,name:n}}),await this.create(async()=>({doc:r})))}undoOrRedo(e){let t=this.editor;t===null||this.status!==`ready`||this.starting||this.stroke===null&&((e?!t.canRedo():!t.canUndo())||(e?t.redo():t.undo(),this.settingsRemoved=null,this.saveDraft(),this.requestUpdate()))}saveDraft(){this.saver?.changed()}selectedNation(){return this.doc?.nations.find(e=>e.id===this.nationId)??null}applyEdit(e){let t=this.editor;t===null||this.status!==`ready`||this.starting||(this.endStroke(),this.settingsRemoved=null,t.apply(e),t.commit(),this.saveDraft(),this.requestUpdate())}selectedMapNation(){return this.doc?.mapNations.find(e=>e.id===this.mapNationId)??null}placingNation(){return this.placingSpawn?this.selectedMapNation():null}pickMapNation(e){e!==this.mapNationId&&(this.placingSpawn=!1),this.mapNationId=e,this.spawnProblem=!1}setMapNation(e,t){Object.keys(t).every(n=>t[n]===e[n])||!v.safeParse({...e,...t}).success?this.requestUpdate():this.applyEdit({type:`set_map_nation`,id:e.id,...t})}addNation(){let t=this.doc;if(t===null||t.nations.length>=400)return;let n=e(t,e=>A(`scenario_editor.new_nation_name`,{n:e}));this.applyEdit({type:`add_nation`,nation:n}),this.nationId=n.id}setNation(e,t){let n={type:`set_nation`,id:e.id,...t};Object.keys(t).every(n=>t[n]===e[n])||!d.safeParse(n).success?this.requestUpdate():this.applyEdit(n)}onKey(e){if(this.publishDialog&&e.key===`Escape`){this.publishDialog=!1;return}if(this.placingSpawn&&e.key===`Escape`){this.placingSpawn=!1,this.spawnProblem=!1;return}let t=e.target;if(t instanceof HTMLInputElement&&(t.type===`text`||t.type===`number`))return;let n=t instanceof HTMLInputElement||t instanceof HTMLSelectElement;if(!e.metaKey&&(e.key===`[`||e.key===`]`)){if(n)return;this.setBrushRadius(this.brushRadius+(e.key===`]`?1:-1));return}if(!(e.ctrlKey||e.metaKey)||e.altKey)return;let r=e.key.toLowerCase();if(r===`z`)this.undoOrRedo(e.shiftKey);else if(r===`y`)this.undoOrRedo(!0);else return;e.preventDefault()}onPlay(){if(this.tab===`terrain`){this.playMap();return}let e=this.doc?.nations.filter(e=>e.playable)??[];e.length===1?this.playScenario(e[0].id):this.playMenu=!this.playMenu,this.playMenu&&(this.settingsOpen=!1)}setTab(e){e!==this.tab&&(this.endStroke(),this.pendingClick=null,this.tab=e,this.tool=Ut(this.tool,e),this.unitProblem=null,this.spawnProblem=!1,this.placingSpawn=!1,e===`terrain`&&(this.settingsOpen=!1,this.playMenu=!1),this.showScenarioPasses())}showScenarioPasses(){let e=this.session?.passes;if(e!=null)for(let t of Gt)e.live[t]=this.tab===`scenario`&&e.shown[t]}currentSpawnMarkers(e){let t=this.spawnList;if(t?.editor===e&&t.revision===e.revision)return t.markers;let n=Wt(e.doc);return this.spawnList={editor:e,revision:e.revision,markers:n},n}toggleSettings(){this.settingsOpen=!this.settingsOpen,this.settingsRemoved=null,this.settingsOpen&&(this.playMenu=!1)}setSetting(e,t){let n=this.doc;if(n===null)return;let r={...n.config,[e]:t};if(t===void 0&&delete r[e],JSON.stringify(t)===JSON.stringify(n.config[e])||!ce.safeParse(r).success){this.requestUpdate();return}let i=this.counts(n);this.applyEdit({type:`set_config`,config:r});let a=this.counts(n),o={structures:i.structures-a.structures,warships:i.warships-a.warships,alliances:i.alliances-a.alliances};this.settingsRemoved=Object.values(o).some(e=>e>0)?o:null}counts(e){return{structures:e.structures.length,warships:e.warships.length,alliances:e.alliances.length}}playScenario(e){this.testPlay([`scenario`],(t,n,r)=>at(t,e,r))}playMap(){let e=this.doc;e===null||this.status!==`ready`||this.starting||(q(e.meta.name)?(this.endStroke(),e.terrain.some(b)?this.testPlay([`map`],it):w(A(`scenario_editor.play_map_no_land`))):w(A(`scenario_editor.play_map_name_invalid`)))}async testPlay(e,t){let n=this.editor,r=this.session?.worker??null,i=this.draftId,a=this.saver;if(n!==null&&r!==null&&i!==null&&a!==null&&!(this.status!==`ready`||this.starting)){this.endStroke(),this.playMenu=!1,this.starting=!0;try{let o=await a.flush();if(o!==null){w(Z(o));return}let s=await yt(n.doc,e=>r.editorCommand(e),{scenario:{id:i,version:0},gitCommit:P.gitCommit(),kinds:e}),c=document.querySelector(`username-input`),l=c?.resolvedName()??ve(),u=new D().anonymizeToggle()?null:c?.getClanTag()??null,d=await t(s,i,{username:l.name,clanTag:u});if(this.abort.signal.aborted)return;Oe(we(i)),this.dispatchEvent(new CustomEvent(`join-lobby`,{detail:d,bubbles:!0,composed:!0,cancelable:!0}))}catch(e){console.error(`scenario editor: test play failed:`,e),w(A(`scenario_editor.play_failed`))}finally{this.starting=!1}}}async publish(){let e=this.editor,t=this.session?.worker??null,n=this.draftId,r=this.saver;if(e===null||t===null||n===null||r===null||this.status!==`ready`||this.starting)return;let i=[...this.publishScenario?[`scenario`]:[],...this.publishMap?[`map`]:[]];if(i.length===0)return;if(this.publishMap&&!q(e.doc.meta.name)){w(A(`scenario_editor.map_name_invalid`));return}let a=e.doc.mapNations.find(e=>e.spawn===null);if(this.publishMap&&a!==void 0){w(A(`scenario_editor.map_nation_no_spawn`,{name:a.name}));return}if(i.length>1&&!bt(e.doc)){w(A(`scenario_editor.map_nations_mismatch`));return}this.publishDialog=!1,this.endStroke(),this.playMenu=!1,this.starting=!0,this.publishing=!0;let o=this.alsoWorkshop?Fe():null;try{let a=await r.flush();if(a!==null){w(Z(a));return}let s=await R();if(typeof s==`string`){w(Z(s));return}let c=s.find(e=>e.id===n);if(c===void 0){w(Z(`not_found`));return}let l=(c.latestVersion??0)+1,{meta:u}=e.doc,d=new Uint8Array,f=await yt(e.doc,e=>t.editorCommand(e),{scenario:{id:n,version:l},gitCommit:P.gitCommit(),kinds:i,renderThumbnail:async e=>d=await Dt(e)}),p=await rt(n,f);if(this.abort.signal.aborted)return;if(typeof p==`string`){w(Z(p));return}this.publishedVersion=p.version,this.publishedToWorkshop=!1,o!==null&&await this.publishWorkshop(o,{id:n,name:u.name,description:u.description,version:p.version,thumbnail:d})}catch(e){console.error(`scenario editor: publishing failed:`,e),w(A(`scenario_editor.publish_failed`))}finally{this.starting=!1,this.publishing=!1}}async publishWorkshop(e,t){try{let n=await Lt(e,t);if(this.abort.signal.aborted)return;if(!n.ok)throw Error(n.error);this.publishedToWorkshop=!0,n.legalAgreementRequired&&(e.open(n.itemId).catch(()=>{}),w(A(`scenario_editor.workshop_agreement`)))}catch(e){if(console.error(`scenario editor: Workshop publishing failed:`,e),this.abort.signal.aborted)return;w(A(`scenario_editor.workshop_failed`))}}async startSession(e,t){this.endSession(),this.status=`loading`,this.sessionDoc=e,this.doc=null,this.editor=null,this.width=e.width,this.height=e.height;let n={abort:new AbortController,worker:null,view:null,canvas:null,rafId:null,passes:null};this.session=n;let{signal:r}=n.abort;if(await Promise.all([ze(),this.updateComplete]),r.aborted)return;let i=new D,a=W(),o=new Le(a.config,!1),s=null,c=null,l=this.querySelector(`player-info-overlay`),u=await dt(e,async e=>{let t=await ke($t(e));if(r.aborted)throw new DOMException(`closed`,`AbortError`);let u=new L(a,void 0,void 0,e);if(n.worker=u,await u.initialize(),r.aborted)throw u.cleanup(),new DOMException(`closed`,`AbortError`);let d=new Xe(u,o,t,void 0,``,null,a.gameID,[]);return s=d,c=this.createView(n,t.gameMap,d,o,i),u.start(e=>{`errMsg`in e?console.error(`scenario editor: engine error:`,e.errMsg):(d.update(e),c?.update(d),l?.tick())}),e=>{u.editorCommand(e).catch(t=>{console.error(`scenario editor: command failed:`,e.type,t)})}},t).catch(e=>{if(r.aborted)return null;throw e});u===null||r.aborted||(this.editor=new st(e,u),this.settingsRemoved=null,this.doc=e,this.status=`ready`,l!==null&&s!==null&&(l.game=s,l.eventBus=this.hudBus,l.transform=this.transform(n.canvas),l.init()))}createView(e,t,n,r,i){let a=t.width(),o=t.height(),s=document.createElement(`canvas`);s.className=`absolute inset-0 w-full h-full`,this.querySelector(`#scenario-editor-canvas`).replaceChildren(s),e.canvas=s;let c=Ve();Ke(c,i.graphicsOverrides());let l=null,u;try{u=new Be(s,{mapWidth:a,mapHeight:o,unitTypes:[...Ge],players:[],maxPlayers:1024},()=>{let e=new Uint8Array(a*o);for(let n=0;n<e.length;n++)e[n]=t.terrainByte(n);return e},new Float32Array(32768),r,c,e=>(l=e,0),()=>{l=null})}catch(e){throw e instanceof Ue&&qe(e.glStatus),e}e.view=u,e.passes={live:c.passEnabled,shown:{...c.passEnabled}},this.showScenarioPasses();let d=new Ze(u);u.onContextRestored=()=>d.restoreContext(n);let f=new Je(a,o);f.fit(s.clientWidth,s.clientHeight),this.camera=f,this.gestures=new Ye(f);let p=null,m=t=>{f.step(p===null?0:t-p),p=t,u.setCameraState(f.x,f.y,f.zoom*We());let n=l;l=null,n?.(t),e.rafId=requestAnimationFrame(m),this.stroke?.confirmed&&this.stroke.brush.flush(),this.placeBrushPreview(s),this.placeSpawnMarkers(s)};return e.rafId=requestAnimationFrame(m),d}transform(e){return{screenToWorldCoordinates:(t,n)=>{let r=e.getBoundingClientRect(),i=this.camera.worldAt(t-r.left,n-r.top,r.width,r.height);return new je(Math.floor(i.x),Math.floor(i.y))}}}endSession(){let e=this.session;e!==null&&(this.session=null,e.abort.abort(),e.rafId!==null&&cancelAnimationFrame(e.rafId),e.view?.dispose(),e.canvas?.remove(),e.worker?.cleanup(),this.stroke=null,this.pendingClick=null,this.camera=null,this.gestures=null,this.hudBus=new be)}onPointerDown(e){let t=e.currentTarget;t.setPointerCapture(e.pointerId);let n=t.getBoundingClientRect(),r=e.clientX-n.left,i=e.clientY-n.top,a=this.stroke;if(a!==null)a.confirmed?this.endStroke():this.stroke=null,this.gestures?.down(a.pointerId,a.x,a.y);else if(this.tool===`units`||this.tool===`spawn`)this.pendingClick=e.button===0&&this.gestures?.active===!1?{pointerId:e.pointerId,x:r,y:i}:null;else if(e.button===0&&this.gestures?.active===!1&&this.startStroke(e.pointerId,e.pointerType!==`touch`,r,i,n))return;this.gestures?.down(e.pointerId,r,i)}startStroke(e,t,n,i,a){let o=this.editor;if(o===null||this.status!==`ready`||this.starting)return!1;this.settingsRemoved=null;let s=this.terrainKind===`water`?0:this.terrainKind===`land`?r(this.elevation):159,c=this.tool===`terrain`?new jt(o,s,this.brushRadius):new Mt(o,this.selectedNation()?.id??null,this.brushRadius);return this.stroke={pointerId:e,brush:c,x:n,y:i,startX:n,startY:i,confirmed:t},this.paint(n,i,a),!0}paint(e,t,n){let r=this.stroke,i=this.camera;if(r===null||i===null)return;r.x=e,r.y=t;let a=i.worldAt(e,t,n.width,n.height);r.brush.moveTo(Math.floor(a.x),Math.floor(a.y))}endStroke(){let e=this.stroke;e!==null&&(this.stroke=null,e.brush.end()&&this.saveDraft(),this.requestUpdate())}onPointerMove(e){let t=e.currentTarget.getBoundingClientRect();this.hover={x:e.clientX-t.left,y:e.clientY-t.top};let n=this.pendingClick;n?.pointerId===e.pointerId&&Math.hypot(this.hover.x-n.x,this.hover.y-n.y)>Ht&&(this.pendingClick=null);let r=this.stroke;if(r?.pointerId===e.pointerId){if(e.buttons&1){let{x:e,y:n}=this.hover;Math.hypot(e-r.startX,n-r.startY)>Ht&&(r.confirmed=!0),this.paint(e,n,t);return}this.endStroke(),this.gestures?.down(e.pointerId,this.hover.x,this.hover.y)}let i=this.gestures;this.status===`ready`&&i?.active===!1&&this.hudBus.emit(new Re(e.clientX,e.clientY)),i?.move(e.pointerId,e.clientX-t.left,e.clientY-t.top,t.width,t.height)}onPointerCancel(e){this.pendingClick=null,this.stroke?.pointerId===e.pointerId&&!this.stroke.confirmed&&(this.stroke=null),this.onPointerUp(e)}onPointerUp(e){if(this.stroke?.pointerId===e.pointerId&&this.endStroke(),this.pendingClick?.pointerId===e.pointerId){this.pendingClick=null;let t=e.currentTarget.getBoundingClientRect(),n=e.clientX-t.left,r=e.clientY-t.top;if(this.tool===`units`)this.clickUnit(n,r,t);else if(this.placingNation()!==null)this.placeSpawn(n,r,t);else{let e=this.markerAt(n,r,t);e!==null&&this.pickMapNation(e)}}this.gestures?.up(e.pointerId),e.pointerType!==`mouse`&&(this.hover=null)}clickUnit(e,t,n){let r=this.doc,i=this.camera;if(r===null||i===null)return;let a=i.worldAt(e,t,n.width,n.height),o=Math.floor(a.x),s=Math.floor(a.y);if(o<0||s<0||o>=r.width||s>=r.height)return;let c=Nt(r,s*r.width+o,this.placedType(r),this.structureLevel,this.selectedNation()?.id??null,Y/i.zoom);typeof c==`string`?this.unitProblem=c:(this.unitProblem=null,this.applyEdit(c))}tileAt(e,t,n){let r=this.doc,i=this.camera;if(r===null||i===null)return null;let a=i.worldAt(e,t,n.width,n.height),o=Math.floor(a.x),s=Math.floor(a.y);return o<0||s<0||o>=r.width||s>=r.height?null:s*r.width+o}markerAt(e,t,n){let r=this.doc,i=this.camera;if(r===null||i===null)return null;let a=Math.max(Y,Math.max(12,i.zoom)/2),o=null,s=a;for(let a of r.mapNations){if(a.spawn===null)continue;let c=(a.spawn%r.width+.5-i.x)*i.zoom+n.width/2,l=(Math.floor(a.spawn/r.width)+.5-i.y)*i.zoom+n.height/2,u=Math.hypot(e-c,t-l);(u<s||u===s&&(o===null||o!==this.mapNationId))&&(s=u,o=a.id)}return o}addMapNation(){let e=this.doc;if(e===null||e.mapNations.length>=400)return;let t=ie(e,e=>A(`scenario_editor.new_nation_name`,{n:e}));this.applyEdit({type:`add_map_nation`,nation:t}),this.pickMapNation(t.id)}placeSpawn(e,t,n){let r=this.doc,i=this.placingNation(),a=this.tileAt(e,t,n);r!==null&&i!==null&&a!==null&&(this.spawnProblem=!b(r.terrain[a]),this.spawnProblem||(this.placingSpawn=!1,i.spawn!==a&&this.applyEdit({type:`set_map_nation`,id:i.id,spawn:a})))}setBrushRadius(e){this.brushRadius=Math.max(0,Math.min(Vt,e))}placeBrushPreview(e){let t=this.brushPreview,n=this.camera,r=this.hover;if(t===null)return;if(r===null||n===null){t.style.display=`none`;return}let i=e.clientWidth,a=e.clientHeight,o=n.worldAt(r.x,r.y,i,a),s=(Math.floor(o.x)+.5-n.x)*n.zoom+i/2,c=(Math.floor(o.y)+.5-n.y)*n.zoom+a/2,l=(2*(this.stroke?.brush.radius??(this.tool===`units`||this.tool===`spawn`?0:this.brushRadius))+1)*n.zoom;t.style.display=`block`,t.style.left=`${s-l/2}px`,t.style.top=`${c-l/2}px`,t.style.width=`${l}px`,t.style.height=`${l}px`}placeSpawnMarkers(e){let t=this.spawnLayer,n=this.camera,r=this.doc;if(t===null||n===null||r===null)return;let i=e.clientWidth,a=e.clientHeight,o=this.editor?.revision,s=this.placingNation(),c=s!==null&&this.hover!==null?{id:s.id,...this.hover}:null,l=c===null?``:`${c.id} ${c.x} ${c.y}`,u=`${o} ${n.x} ${n.y} ${n.zoom} ${i} ${a} ${l}`;if(u===this.spawnsPlacedAt)return;this.spawnsPlacedAt=u;let d=new Map(r.mapNations.map(e=>[e.id,e.spawn]));t.style.setProperty(`--spawn-size`,`${Math.max(12,n.zoom)}px`);for(let e of t.children){let t=e.dataset.spawnMarker;if(c?.id===t){e.hidden=!d.has(t),e.style.transform=`translate(${c.x}px, ${c.y}px)`;continue}let o=e.dataset.tile===``?null:Number(e.dataset.tile);if(e.hidden=o===null||d.get(t)!==o,o===null)continue;let s=o%r.width+.5,l=Math.floor(o/r.width)+.5;e.style.transform=`translate(${(s-n.x)*n.zoom+i/2}px, ${(l-n.y)*n.zoom+a/2}px)`}}onWheel(e){e.preventDefault();let t=e.currentTarget.getBoundingClientRect();this.camera?.zoomAt(e.clientX-t.left,e.clientY-t.top,Bt**+-e.deltaY,t.width,t.height)}render(){return I`
      <!-- Below the game's modals (z-[9999] and up), like the replay viewer. -->
      <div class="fixed inset-0 z-[9000] bg-black text-white">
        <div id="scenario-editor-canvas" class="absolute inset-0"></div>
        <div
          class="absolute inset-0 touch-none cursor-crosshair"
          @pointerdown=${this.onPointerDown}
          @pointermove=${this.onPointerMove}
          @pointerup=${this.onPointerUp}
          @pointercancel=${this.onPointerCancel}
          @pointerleave=${()=>this.hover=null}
          @wheel=${this.onWheel}
          @contextmenu=${e=>{e.preventDefault()}}
        ></div>
        ${this.status===`ready`?I`
                <!-- The frame loop places it (placeBrushPreview). -->
                <div
                  id="scenario-editor-brush"
                  class="pointer-events-none absolute hidden rounded-full border border-white/80 shadow-[0_0_0_1px_rgba(0,0,0,0.6)]"
                ></div>
                ${this.tab===`terrain`?this.renderSpawnMarkers():T}
              `:T}
        <!-- Its offset puts the hover card below the bar. The Terrain tab
             hides the territory and units it describes. -->
        <player-info-overlay
          class=${this.tab===`terrain`?`hidden`:``}
          style="--game-health-offset: 3.5rem"
        ></player-info-overlay>
        ${this.status===`ready`?this.renderBar():T}
        ${this.status===`ready`?this.renderTools():T}
        ${this.status===`ready`&&this.publishDialog?this.renderPublishDialog():T}
        ${this.status===`start`?this.renderStart():T}
        ${this.status===`loading`?this.renderPanel(I`<p>${A(`scenario_editor.loading`)}</p>`):T}
        ${this.status===`error`?this.renderPanel(I`
                <p class="mb-4">${this.error}</p>
                <a class="underline" href=${F()}>
                  ${A(`scenario_editor.exit`)}
                </a>
              `):T}
      </div>
    `}renderSpawnMarkers(){let e=this.selectedMapNation()?.id;return I`
      <div
        id="scenario-editor-spawns"
        class="pointer-events-none absolute inset-0 overflow-hidden"
      >
        ${this.currentSpawnMarkers(this.editor).map(t=>{let n=t.id===e,r=n?`border-yellow-300`:`border-white`,i=n?`bg-yellow-300/50`:`bg-white/40`;return I`<div
            class="absolute top-0 left-0 ${n?`z-10`:``}"
            data-spawn-marker=${t.id}
            data-tile=${t.tile??``}
          >
            <div
              class="absolute size-[var(--spawn-size)] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 shadow-[0_0_0_1px_rgba(0,0,0,0.6)] ${r} ${i}"
            ></div>
            <span
              class="absolute top-[calc(var(--spawn-size)/2_+_2px)] -translate-x-1/2 whitespace-nowrap text-xs [text-shadow:0_0_3px_black] ${n?`font-semibold text-yellow-300`:`text-white`}"
              >${t.name}</span
            >
          </div>`})}
      </div>
    `}renderPanel(e){return I`
      <div class="absolute inset-0 flex items-center justify-center p-4">
        <div
          class="w-full max-w-lg max-h-full overflow-y-auto rounded-lg bg-zinc-900 p-6 shadow-xl"
        >
          ${e}
        </div>
      </div>
    `}sizeInputs(){let e=p(this.width,this.height);return I`
      <label class="flex items-center gap-1">
        ${A(`scenario_editor.width`)}
        <input
          type="number"
          step="4"
          class="w-24 rounded bg-zinc-800 px-2 py-1 text-white"
          .value=${String(this.width)}
          @input=${e=>this.width=Number(e.target.value)}
        />
      </label>
      <label class="flex items-center gap-1">
        ${A(`scenario_editor.height`)}
        <input
          type="number"
          step="4"
          class="w-24 rounded bg-zinc-800 px-2 py-1 text-white"
          .value=${String(this.height)}
          @input=${e=>this.height=Number(e.target.value)}
        />
      </label>
      ${e?T:I`<p class="w-full text-sm text-red-400">
              ${A(`scenario_editor.size_rule`,{max:y.toLocaleString()})}
            </p>`}
    `}renderStart(){let e=`rounded bg-blue-600 px-3 py-1 hover:bg-blue-500 disabled:opacity-50`,t=this.stockSize,n=t!==null&&p(t.width,t.height),r=this.draftNameOk(),i=`${e} ${r?`cursor-pointer`:`pointer-events-none opacity-50`}`,a=E.filter(e=>e.hidden!==!0).map(e=>({type:e.type,name:A(e.translationKey)})).sort((e,t)=>e.name.localeCompare(t.name));return this.renderPanel(I`
      <h1 class="mb-4 text-2xl font-bold">
        ${A(`scenario_editor.title`)}
      </h1>
      ${this.listError===``?T:I`<p class="mb-4 text-sm text-red-400">${this.listError}</p>`}
      ${this.drafts.length>0?I`
              <h2 class="mb-2 font-semibold">
                ${A(`scenario_editor.drafts`)}
              </h2>
              <ul class="mb-4 flex flex-col gap-1">
                ${this.drafts.map(e=>I`
                    <li>
                      <button
                        class="w-full rounded bg-zinc-800 px-3 py-2 text-left hover:bg-zinc-700"
                        @click=${()=>void this.openDraft(e.id)}
                      >
                        ${e.name}
                        <span class="text-sm text-zinc-400">
                          ${e.latestVersion===null?A(`scenario_editor.unpublished`):A(`scenario_editor.version`,{version:e.latestVersion})}
                        </span>
                      </button>
                    </li>
                  `)}
              </ul>
            `:T}
      ${this.localDrafts.length>0?I`
              <h2 class="mb-1 font-semibold">
                ${A(`scenario_editor.local_drafts`)}
              </h2>
              <p class="mb-2 text-sm text-zinc-400">
                ${A(`scenario_editor.local_drafts_hint`)}
              </p>
              <ul class="mb-4 flex flex-col gap-1">
                ${this.localDrafts.map(t=>I`
                    <li
                      class="flex items-center gap-2 rounded bg-zinc-800 px-3 py-2"
                    >
                      <span class="min-w-0 flex-1 truncate">${t.name}</span>
                      <button
                        class=${e}
                        ?disabled=${this.moving!==null}
                        @click=${()=>void this.moveDraft(t.id)}
                      >
                        ${A(this.moving===t.id?`scenario_editor.moving`:`scenario_editor.move_to_account`)}
                      </button>
                    </li>
                  `)}
              </ul>
            `:T}
      <h2 class="mb-2 font-semibold">
        ${A(`scenario_editor.new_scenario`)}
      </h2>
      <label class="mb-3 flex flex-col gap-1">
        ${A(`scenario_editor.name`)}
        <input
          class="rounded bg-zinc-800 px-2 py-1 text-white"
          maxlength="29"
          .value=${this.name}
          @input=${e=>this.name=e.target.value}
        />
        ${r?T:I`<span class="text-sm text-red-400" data-name-invalid>
                ${A(`scenario_editor.name_invalid`)}
              </span>`}
      </label>
      <div class="mb-2 flex flex-wrap items-center gap-3">
        ${this.sizeInputs()}
        <button
          class=${e}
          ?disabled=${!r||!p(this.width,this.height)}
          @click=${()=>void this.createBlank()}
        >
          ${A(`scenario_editor.create_blank`)}
        </button>
      </div>
      <div class="mt-4 flex flex-wrap items-center gap-3">
        <select
          class="rounded bg-zinc-800 px-2 py-1 text-white"
          .value=${this.stockMap}
          @change=${e=>void this.pickStockMap(e.target.value)}
        >
          <option value="">
            ${A(`scenario_editor.pick_stock_map`)}
          </option>
          ${a.map(e=>I`<option value=${e.type}>${e.name}</option>`)}
        </select>
        <button
          class=${e}
          ?disabled=${!r||!n}
          @click=${()=>void this.createFromStock()}
        >
          ${A(`scenario_editor.create_from_stock`)}
        </button>
        ${t===null?T:I`<p class="w-full text-sm ${n?``:`text-red-400`}">
                ${A(n?`scenario_editor.stock_size`:`scenario_editor.stock_too_large`,{width:t.width,height:t.height,max:y.toLocaleString()})}
              </p>`}
      </div>
      <div class="mt-4 flex flex-wrap items-center gap-3">
        <label class=${i}>
          ${A(`scenario_editor.create_from_heightmap`)}
          <input
            type="file"
            accept="image/png"
            class="hidden"
            ?disabled=${!r}
            @change=${e=>void this.createFromHeightmap(e.target)}
          />
        </label>
        <p class="w-full text-sm text-zinc-400">
          ${A(`scenario_editor.heightmap_hint`,{min:100,max:y.toLocaleString()})}
        </p>
      </div>
      <div class="mt-4 flex flex-wrap items-center gap-3">
        <label class=${i}>
          ${A(`scenario_editor.import_file`)}
          <input
            type="file"
            accept=".json,application/json"
            class="hidden"
            ?disabled=${!r}
            @change=${e=>void this.createFromFile(e.target)}
          />
        </label>
        <p class="w-full text-sm text-zinc-400">
          ${A(`scenario_editor.import_file_hint`)}
        </p>
      </div>
    `)}renderBar(){let e=this.doc,t=`rounded bg-zinc-700 px-3 py-1 hover:bg-zinc-600 disabled:opacity-50`,n=(e,t,n)=>I`<button
        class="flex-1 border-b-4 border-transparent px-4 text-base font-semibold text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100 aria-selected:border-blue-500 aria-selected:bg-zinc-800 aria-selected:text-white"
        role="tab"
        aria-selected=${this.tab===e}
        title=${A(n)}
        data-tab=${e}
        @click=${()=>this.setTab(e)}
      >
        ${A(t)}
      </button>`;return I`
      <div
        class="absolute top-0 left-0 right-0 flex min-h-12 flex-wrap items-center gap-3 bg-zinc-900/90 px-4"
      >
        <span class="font-semibold">${e.meta.name}</span>
        <div class="flex max-w-xl flex-1 self-stretch" role="tablist">
          ${n(`terrain`,`scenario_editor.tab_terrain`,`scenario_editor.tab_terrain_hint`)}
          ${n(`scenario`,`scenario_editor.tab_scenario`,`scenario_editor.tab_scenario_hint`)}
        </div>
        ${this.renderSaveState()}
        ${this.tab===`scenario`?I`<button
                class=${t}
                aria-expanded=${this.settingsOpen}
                @click=${()=>this.toggleSettings()}
              >
                ${A(`scenario_editor.settings`)}
              </button>`:T}
        <button
          class=${t}
          aria-expanded=${this.playMenu}
          ?disabled=${this.starting}
          @click=${()=>this.onPlay()}
        >
          ${A(this.starting&&!this.publishing?`scenario_editor.starting`:`scenario_editor.play`)}
        </button>
        ${this.publishedVersion===null?T:I`<span class="text-sm text-green-400">
                ${A(this.publishedToWorkshop?`scenario_editor.published_workshop`:`scenario_editor.published`,{version:this.publishedVersion})}
              </span>`}
        <button
          class=${t}
          aria-haspopup="dialog"
          ?disabled=${this.starting}
          @click=${()=>this.openPublishDialog()}
        >
          ${A(this.publishing?`scenario_editor.publishing`:`scenario_editor.publish`)}
        </button>
        <a class=${t} href=${F()}>
          ${A(`scenario_editor.exit`)}
        </a>
      </div>
      ${this.playMenu?this.renderPlayMenu():T}
      ${this.settingsOpen?this.renderSettings():T}
    `}renderSaveState(){let e=this.saver;if(e===null)return T;let t=e.error;return t===null?I`<span class="ml-auto text-sm text-zinc-400">
      ${A(e.pending()?`scenario_editor.saving`:`scenario_editor.saved`)}
    </span>`:I`
        <span class="ml-auto text-sm text-red-400">
          ${A(`scenario_editor.save_failed`,{error:Z(t)})}
        </span>
        <button
          class="rounded bg-zinc-700 px-3 py-1 hover:bg-zinc-600"
          @click=${()=>void e.flush()}
        >
          ${A(`scenario_editor.retry`)}
        </button>
      `}openPublishDialog(){this.endStroke(),this.playMenu=!1,this.settingsOpen=!1,this.publishDialog=!0}renderPublishDialog(){let e=(e,t,n,r)=>I`
      <label class="flex items-start gap-2">
        <input
          type="checkbox"
          class="mt-1"
          .checked=${z(e)}
          @change=${e=>t(e.target.checked)}
        />
        <span>
          <span class="font-semibold">${A(n)}</span>
          <span class="block text-zinc-400">${A(r)}</span>
        </span>
      </label>
    `;return I`
      <div
        class="absolute inset-0 z-10 flex items-center justify-center bg-black/60"
        @click=${e=>{e.target===e.currentTarget&&(this.publishDialog=!1)}}
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="scenario-editor-publish-title"
          class="flex w-96 max-w-[calc(100%-2rem)] flex-col gap-3 rounded-lg bg-zinc-900 p-4 text-sm"
        >
          <h2
            id="scenario-editor-publish-title"
            class="text-base font-semibold"
          >
            ${A(`scenario_editor.publish_as`)}
          </h2>
          ${e(this.publishScenario,e=>this.publishScenario=e,`scenario_editor.publish_scenario`,`scenario_editor.publish_scenario_hint`)}
          ${e(this.publishMap,e=>this.publishMap=e,`scenario_editor.publish_map`,`scenario_editor.publish_map_hint`)}
          ${Fe()===null?T:I`<label class="flex items-center gap-2">
                  <input
                    type="checkbox"
                    .checked=${z(this.alsoWorkshop)}
                    @change=${e=>this.alsoWorkshop=e.target.checked}
                  />
                  ${A(`scenario_editor.publish_workshop`)}
                </label>`}
          <div class="flex justify-end gap-2">
            <button
              class=${`rounded bg-zinc-700 px-3 py-1 hover:bg-zinc-600 disabled:opacity-50`}
              @click=${()=>this.publishDialog=!1}
            >
              ${A(`common.cancel`)}
            </button>
            <button
              class="rounded bg-blue-600 px-3 py-1 hover:bg-blue-500 disabled:opacity-50"
              ?disabled=${this.starting||!this.publishScenario&&!this.publishMap}
              @click=${()=>void this.publish()}
            >
              ${A(`scenario_editor.publish`)}
            </button>
          </div>
        </div>
      </div>
    `}renderPlayMenu(){let e=this.doc.nations.filter(e=>e.playable),t=`rounded bg-zinc-700 px-2 py-1 hover:bg-zinc-600 disabled:opacity-50`;return I`
      <div
        class="absolute top-14 left-1/2 flex max-h-[calc(100%-4.5rem)] w-64 -translate-x-1/2 flex-col gap-2 overflow-y-auto rounded-lg bg-zinc-900/90 p-3 text-sm"
      >
        ${e.length===0?I`<p>${A(`scenario_editor.play_no_playable`)}</p>`:I`
                <h2 class="font-semibold">
                  ${A(`scenario_editor.play_as`)}
                </h2>
                <ul class="flex flex-col gap-1">
                  ${e.map(e=>I`<li>
                        <button
                          class="${t} w-full truncate text-left"
                          @click=${()=>this.playScenario(e.id)}
                        >
                          ${e.name}
                        </button>
                      </li>`)}
                </ul>
              `}
        <button class=${t} @click=${()=>this.playMenu=!1}>
          ${A(`common.cancel`)}
        </button>
      </div>
    `}renderSettings(){let e=this.doc.config,t=`rounded bg-zinc-800 px-2 py-1 text-white`,n=e=>e.target,r=(t,r)=>I`<label class="flex items-center gap-2">
        <input
          type="checkbox"
          .checked=${z(e[t])}
          @change=${e=>this.setSetting(t,n(e).checked)}
        />
        ${A(r)}
      </label>`,i=e.disabledUnits??[],a=e.doomsdayClock?.enabled===!0,o=e.overtime?.enabled===!0;return I`
      <!-- Inert while a test play starts, as the tools panel is. Above
           the tools panel, which it overlaps on a narrow screen. -->
      <div
        class="absolute top-14 left-1/2 z-10 flex max-h-[calc(100%-4.5rem)] w-72 -translate-x-1/2 flex-col gap-2 overflow-y-auto rounded-lg bg-zinc-900/90 p-3 text-sm ${this.starting?`opacity-50`:``}"
        ?inert=${this.starting}
      >
        <h2 class="font-semibold">
          ${A(`scenario_editor.settings`)}
        </h2>
        ${this.settingsRemoved===null?T:I`<p class="text-amber-300" role="status">
                ${A(`scenario_editor.settings_removed`,this.settingsRemoved)}
              </p>`}
        <label class="flex flex-col gap-1">
          ${A(`difficulty.difficulty`)}
          <select
            class=${t}
            @change=${e=>this.setSetting(`difficulty`,e.target.value)}
          >
            ${Object.values(Pe).map(t=>I`<option value=${t} .selected=${t===e.difficulty}>
                  ${A(`difficulty.${t.toLowerCase()}`)}
                </option>`)}
          </select>
        </label>
        ${r(`instantBuild`,`game_settings.instant_build`)}
        ${r(`infiniteGold`,`game_settings.infinite_gold`)}
        ${r(`infiniteTroops`,`game_settings.infinite_troops`)}
        ${r(`donateGold`,`host_modal.donate_gold`)}
        ${r(`donateTroops`,`host_modal.donate_troops`)}
        <label class="flex items-center gap-2">
          <input
            type="checkbox"
            .checked=${z(e.waterNukes===!0)}
            @change=${e=>this.setSetting(`waterNukes`,n(e).checked||void 0)}
          />
          ${A(`game_settings.water_nukes`)}
        </label>
        <div class="flex items-center gap-2">
          <label class="flex flex-1 items-center gap-2">
            <input
              type="checkbox"
              .checked=${z(a)}
              @change=${e=>this.setSetting(`doomsdayClock`,n(e).checked?{enabled:!0,speed:`normal`}:void 0)}
            />
            ${A(`game_settings.doomsday_clock`)}
          </label>
          ${a?I`<select
                  class=${t}
                  @change=${e=>this.setSetting(`doomsdayClock`,{enabled:!0,speed:e.target.value})}
                >
                  ${Ae.map(t=>I`<option
                        value=${t}
                        .selected=${t===(e.doomsdayClock?.speed??`normal`)}
                      >
                        ${A(`doomsday_clock_speed.${t}`)}
                      </option>`)}
                </select>`:T}
        </div>
        ${this.numberSetting(`game_settings.max_timer`,e.maxTimerValue??void 0,{min:1,max:120,step:`1`,start:30},e=>this.setSetting(`maxTimerValue`,e))}
        ${this.numberSetting(`game_settings.gold_multiplier`,e.goldMultiplier??void 0,{min:.1,max:1e3,step:`any`,start:2},e=>this.setSetting(`goldMultiplier`,e))}
        ${this.numberSetting(`game_settings.custom_alliances`,e.customAllianceDuration??void 0,{min:0,max:15,step:`1`,start:Zt},e=>this.setSetting(`customAllianceDuration`,e))}
        ${e.customAllianceDuration===0?I`<p class="text-zinc-400">
                ${A(`public_game_modifier.disable_alliances`)}
              </p>`:T}
        ${this.numberSetting(`game_settings.overtime`,o?e.overtime?.startMinutes:void 0,{min:1,max:120,step:`1`,start:30},e=>this.setSetting(`overtime`,e===void 0?void 0:{enabled:!0,startMinutes:e}),o)}
        <div class="flex flex-col gap-1 border-t border-zinc-700 pt-2">
          ${A(`game_settings.disable_units`)}
          ${Xt.map(([e,t])=>I`<label class="flex items-center gap-2">
                <input
                  type="checkbox"
                  .checked=${z(i.includes(e))}
                  @change=${t=>{let r=i.filter(t=>t!==e);n(t).checked&&r.push(e),this.setSetting(`disabledUnits`,r.length>0?r:void 0)}}
                />
                ${A(t)}
              </label>`)}
        </div>
      </div>
    `}numberSetting(e,t,n,r,i=t!==void 0){return I`
      <div class="flex items-center gap-2">
        <label class="flex flex-1 items-center gap-2">
          <input
            type="checkbox"
            .checked=${z(i)}
            @change=${e=>r(e.target.checked?n.start:void 0)}
          />
          ${A(e)}
        </label>
        <input
          type="number"
          min=${n.min}
          max=${n.max}
          step=${n.step}
          class="w-20 rounded bg-zinc-800 px-2 py-1 text-white disabled:opacity-50"
          aria-label=${A(e)}
          ?disabled=${!i}
          .value=${z(i?String(t??n.start):``)}
          @change=${e=>r(e.target.valueAsNumber)}
        />
      </div>
    `}renderTools(){let e=this.editor,t=`rounded px-2 py-1 disabled:opacity-50 aria-pressed:bg-blue-600 bg-zinc-700 hover:bg-zinc-600 aria-pressed:hover:bg-blue-500`,n=(e,n,r,i)=>I`<button
        class="${t} flex-1"
        aria-pressed=${e===n}
        @click=${i}
      >
        ${A(r)}
      </button>`,r=e=>I`<button
        class="flex-1 border-b-2 border-transparent px-2 py-1 font-semibold text-zinc-400 hover:text-zinc-100 aria-pressed:border-blue-500 aria-pressed:text-white"
        aria-pressed=${e===this.tool}
        @click=${()=>{this.tool=e,this.placingSpawn=!1}}
      >
        ${A(qt[e])}
      </button>`,i=(e,t)=>n(e,this.terrainKind,t,()=>this.terrainKind=e);return I`
      <!-- Inert while a test play starts, whose export reads the document:
           applyEdit ignores edits then, and an input mustn't show one. -->
      <div
        class="absolute top-14 right-2 flex max-h-[calc(100%-4.5rem)] w-64 flex-col gap-2 overflow-y-auto rounded-lg bg-zinc-900/90 p-3 text-sm ${this.starting?`opacity-50`:``}"
        ?inert=${this.starting}
      >
        <div class="flex border-b border-zinc-700">
          ${J[this.tab].map(r)}
        </div>
        <div class="flex gap-1">
          <button
            class="${t} flex-1"
            ?disabled=${!e.canUndo()}
            @click=${()=>this.undoOrRedo(!1)}
          >
            ${A(`scenario_editor.undo`)}
          </button>
          <button
            class="${t} flex-1"
            ?disabled=${!e.canRedo()}
            @click=${()=>this.undoOrRedo(!0)}
          >
            ${A(`scenario_editor.redo`)}
          </button>
        </div>
        ${this.tool===`terrain`?I`
                <div class="flex gap-1">
                  ${i(`water`,`scenario_editor.water`)}
                  ${i(`land`,`scenario_editor.land`)}
                  ${i(`impassable`,`scenario_editor.impassable`)}
                </div>
                ${this.terrainKind===`land`?I`<label class="flex flex-col gap-1">
                        ${A(`scenario_editor.elevation`,{value:this.elevation})}
                        <input
                          type="range"
                          min="0"
                          max=${30}
                          .value=${String(this.elevation)}
                          @input=${e=>this.elevation=Number(e.target.value)}
                        />
                      </label>`:T}
                ${this.renderBrushSize()} ${this.renderMapSize()}
              `:T}
        ${this.tool===`spawn`?this.renderMapNations():T}
        ${this.tool===`territory`?I`${this.renderBrushSize()} ${this.renderNations()}`:T}
        ${this.tool===`units`?this.renderUnitTool():T}
      </div>
    `}renderBrushSize(){return I`
      <label
        class="flex flex-col gap-1"
        title=${A(`scenario_editor.brush_size_keys`)}
      >
        ${A(`scenario_editor.brush_size`,{value:this.brushRadius})}
        <input
          type="range"
          min="0"
          max=${Vt}
          .value=${String(this.brushRadius)}
          @input=${e=>this.setBrushRadius(Number(e.target.value))}
        />
      </label>
    `}renderMapSize(){let e=this.doc;return I`
      <div
        class="flex flex-wrap items-center gap-2 border-t border-zinc-700 pt-2"
      >
        ${this.sizeInputs()}
        <button
          class="rounded bg-zinc-700 px-2 py-1 hover:bg-zinc-600 disabled:opacity-50"
          ?disabled=${!p(this.width,this.height)||this.width===e.width&&this.height===e.height}
          @click=${()=>void this.resize()}
        >
          ${A(`scenario_editor.resize`)}
        </button>
      </div>
    `}unitTypes(e){let t=e.config.disabledUnits??[];return[...ye.types,S.Warship].filter(e=>!t.includes(e))}placedType(e){let t=this.unitTypes(e);return t.includes(this.unitType)?this.unitType:t[0]??this.unitType}renderUnitTool(){let e=this.doc,t=this.unitTypes(e),n=this.placedType(e),r=n===S.Warship,i=!r&&f(n),a=this.selectedNation();return I`
      <label class="flex flex-col gap-1">
        ${A(`scenario_editor.unit_type`)}
        <select
          class="rounded bg-zinc-800 px-2 py-1 text-white"
          @change=${e=>{this.unitType=e.target.value,this.unitProblem=null}}
        >
          ${t.map(e=>I`<option value=${e} .selected=${e===n}>
                ${A(Jt[e])}
              </option>`)}
        </select>
      </label>
      ${r?I`<label class="flex flex-col gap-1">
              ${A(`scenario_editor.warship_nation`)}
              <select
                class="rounded bg-zinc-800 px-2 py-1 text-white"
                @change=${e=>{this.nationId=e.target.value||null,this.unitProblem=null}}
              >
                <option value="" .selected=${a===null}>
                  ${A(`scenario_editor.no_nation`)}
                </option>
                ${e.nations.map(e=>I`<option value=${e.id} .selected=${e.id===a?.id}>
                      ${e.name}
                    </option>`)}
              </select>
            </label>`:I`<label
              class="flex flex-col gap-1 ${i?``:`opacity-50`}"
            >
              ${A(`scenario_editor.structure_level`)}
              <input
                type="number"
                min="1"
                max=${Kt}
                step="1"
                class="rounded bg-zinc-800 px-2 py-1 text-white"
                ?disabled=${!i}
                .value=${z(String(i?this.structureLevel:1))}
                @change=${e=>{let t=e.target.valueAsNumber;Number.isInteger(t)&&(this.structureLevel=Math.max(1,Math.min(Kt,t))),this.requestUpdate()}}
              />
            </label>`}
      <p class="text-zinc-400">
        ${A(r?`scenario_editor.warship_hint`:`scenario_editor.structure_hint`)}
      </p>
      ${this.unitProblem===null?T:I`<p class="text-red-400">
              ${A(Yt[this.unitProblem],{max:g})}
            </p>`}
    `}renderNations(){let e=this.doc,t=this.selectedNation(),n=`rounded px-2 py-1 disabled:opacity-50 aria-pressed:bg-blue-600 bg-zinc-700 hover:bg-zinc-600 aria-pressed:hover:bg-blue-500`,r=(e,r)=>I`<li>
        <button
          class="${n} w-full truncate text-left"
          aria-pressed=${(t?.id??null)===e}
          @click=${()=>{this.nationId=e,this.spawnProblem=!1}}
        >
          ${r}
        </button>
      </li>`;return I`
      <div
        class="flex items-center justify-between gap-2 border-t border-zinc-700 pt-2"
      >
        <h2 class="font-semibold">
          ${A(`scenario_editor.nations`,{count:e.nations.length,max:400})}
        </h2>
        <button
          class=${n}
          ?disabled=${e.nations.length>=400}
          @click=${()=>this.addNation()}
        >
          ${A(`scenario_editor.add_nation`)}
        </button>
      </div>
      <ul class="flex max-h-60 shrink-0 flex-col gap-1 overflow-y-auto">
        ${r(null,A(`scenario_editor.nobody`))}
        ${e.nations.map(e=>r(e.id,e.name))}
      </ul>
      ${t===null?T:this.renderNation(t)}
    `}renderMapNations(){let e=this.doc,t=this.selectedMapNation(),n=`rounded px-2 py-1 disabled:opacity-50 aria-pressed:bg-blue-600 bg-zinc-700 hover:bg-zinc-600 aria-pressed:hover:bg-blue-500`;return I`
      <p class="text-zinc-400">
        ${A(`scenario_editor.spawn_add_hint`)}
      </p>
      ${this.spawnProblem?I`<p class="text-red-400">
              ${A(`scenario_editor.spawn_land`)}
            </p>`:T}
      <div
        class="flex items-center justify-between gap-2 border-t border-zinc-700 pt-2"
      >
        <h2 class="font-semibold">
          ${A(`scenario_editor.nations`,{count:e.mapNations.length,max:400})}
        </h2>
        <button
          class=${n}
          ?disabled=${e.mapNations.length>=400}
          @click=${()=>this.addMapNation()}
        >
          ${A(`scenario_editor.add_nation`)}
        </button>
      </div>
      ${e.mapNations.length===0?I`<p class="text-zinc-400">
              ${A(`scenario_editor.map_nations_empty`)}
            </p>`:I`<ul
              class="flex max-h-60 shrink-0 flex-col gap-1 overflow-y-auto"
            >
              ${e.mapNations.map(e=>I`<li>
                    <button
                      class="${n} w-full truncate text-left"
                      aria-pressed=${t?.id===e.id}
                      @click=${()=>this.pickMapNation(e.id)}
                    >
                      ${e.name}
                    </button>
                  </li>`)}
            </ul>`}
      ${t===null?T:this.renderMapNation(t)}
    `}renderMapNation(e){let t=this.doc;return I`
      <div class="flex flex-col gap-2 border-t border-zinc-700 pt-2">
        ${this.renderNameAndFlag(e,t=>this.setMapNation(e,t))}
        ${e.spawn===null?I`<p class="text-amber-300">
                ${A(`scenario_editor.spawn_none`)}
              </p>`:I`<p>
                ${A(`scenario_editor.spawn_at`,{x:e.spawn%t.width,y:Math.floor(e.spawn/t.width)})}
              </p>`}
        <button
          class="rounded bg-zinc-700 px-2 py-1 hover:bg-zinc-600 aria-pressed:bg-blue-600 aria-pressed:hover:bg-blue-500"
          aria-pressed=${this.placingSpawn}
          @click=${()=>{this.placingSpawn=!this.placingSpawn,this.spawnProblem=!1}}
        >
          ${A(`scenario_editor.spawn_set`)}
        </button>
        ${this.placingSpawn?I`<p class="text-zinc-400">
                ${A(`scenario_editor.spawn_set_hint`)}
              </p>`:T}
        <button
          class="rounded bg-red-700 px-2 py-1 hover:bg-red-600"
          @click=${()=>this.applyEdit({type:`remove_map_nation`,id:e.id})}
        >
          ${A(`scenario_editor.remove_nation`)}
        </button>
      </div>
    `}renderNameAndFlag(e,t){let n=`rounded bg-zinc-800 px-2 py-1 text-white`,r=e.flag===null||X.some(t=>t.code===e.flag)?X:[{code:e.flag,name:e.flag},...X];return I`
      <label class="flex flex-col gap-1">
        ${A(`scenario_editor.name`)}
        <input
          class=${n}
          maxlength="64"
          .value=${z(e.name)}
          @change=${e=>t({name:e.target.value.trim()})}
        />
      </label>
      <label class="flex flex-col gap-1">
        ${A(`scenario_editor.flag`)}
        <select
          class=${n}
          @change=${e=>t({flag:e.target.value||null})}
        >
          <option value="" .selected=${e.flag===null}>
            ${A(`scenario_editor.no_flag`)}
          </option>
          ${r.map(t=>I`<option value=${t.code} .selected=${t.code===e.flag}>
                ${t.name}
              </option>`)}
        </select>
      </label>
    `}renderNation(e){return I`
      <div class="flex flex-col gap-2 border-t border-zinc-700 pt-2">
        ${this.renderNameAndFlag(e,t=>this.setNation(e,t))}
        ${this.renderScenarioFields(e)} ${this.renderAllies(e)}
        <button
          class="rounded bg-red-700 px-2 py-1 hover:bg-red-600"
          @click=${()=>this.applyEdit({type:`remove_nation`,id:e.id})}
        >
          ${A(`scenario_editor.remove_nation`)}
        </button>
      </div>
    `}renderScenarioFields(e){let t=`rounded bg-zinc-800 px-2 py-1 text-white`,n=e=>e.target;return I`
      <label class="flex flex-col gap-1">
        ${A(`scenario_editor.troops`)}
        <input
          type="number"
          min="0"
          step="1"
          class=${t}
          .value=${z(String(e.troops))}
          @change=${t=>this.setNation(e,{troops:n(t).valueAsNumber})}
        />
      </label>
      <label class="flex flex-col gap-1">
        ${A(`scenario_editor.gold`)}
        <input
          type="number"
          min="0"
          step="1"
          class=${t}
          .value=${z(String(e.gold))}
          @change=${t=>this.setNation(e,{gold:n(t).valueAsNumber})}
        />
      </label>
      <label
        class="flex items-center gap-2"
        title=${A(`scenario_editor.playable_hint`)}
      >
        <input
          type="checkbox"
          .checked=${z(e.playable)}
          @change=${t=>this.setNation(e,{playable:n(t).checked})}
        />
        ${A(`scenario_editor.playable`)}
      </label>
    `}renderAllies(e){let t=this.doc,n=t.nations.filter(t=>t.id!==e.id);return n.length===0||!ue(t.config)?T:I`
      <div
        class="flex flex-col gap-1"
        title=${A(`scenario_editor.allies_hint`)}
      >
        ${A(`scenario_editor.allies`)}
        <ul class="flex max-h-40 flex-col gap-1 overflow-y-auto">
          ${n.map(n=>{let r=le(t,e.id,n.id)!==-1;return I`<li>
              <label class="flex items-center gap-2">
                <input
                  type="checkbox"
                  .checked=${z(r)}
                  @change=${()=>this.applyEdit({type:r?`remove_alliance`:`add_alliance`,nations:[e.id,n.id]})}
                />
                <span class="truncate">${n.name}</span>
              </label>
            </li>`})}
        </ul>
      </div>
    `}};N([xe({type:String})],$.prototype,`draftId`,void 0),N([M()],$.prototype,`status`,void 0),N([M()],$.prototype,`error`,void 0),N([M()],$.prototype,`drafts`,void 0),N([M()],$.prototype,`listError`,void 0),N([M()],$.prototype,`localDrafts`,void 0),N([M()],$.prototype,`moving`,void 0),N([M()],$.prototype,`name`,void 0),N([M()],$.prototype,`width`,void 0),N([M()],$.prototype,`height`,void 0),N([M()],$.prototype,`stockMap`,void 0),N([M()],$.prototype,`stockSize`,void 0),N([M()],$.prototype,`doc`,void 0),N([M()],$.prototype,`tab`,void 0),N([M()],$.prototype,`tool`,void 0),N([M()],$.prototype,`terrainKind`,void 0),N([M()],$.prototype,`elevation`,void 0),N([M()],$.prototype,`brushRadius`,void 0),N([M()],$.prototype,`unitType`,void 0),N([M()],$.prototype,`structureLevel`,void 0),N([M()],$.prototype,`unitProblem`,void 0),N([M()],$.prototype,`spawnProblem`,void 0),N([M()],$.prototype,`mapNationId`,void 0),N([M()],$.prototype,`placingSpawn`,void 0),N([M()],$.prototype,`nationId`,void 0),N([M()],$.prototype,`playMenu`,void 0),N([M()],$.prototype,`settingsOpen`,void 0),N([M()],$.prototype,`settingsRemoved`,void 0),N([M()],$.prototype,`starting`,void 0),N([M()],$.prototype,`publishing`,void 0),N([M()],$.prototype,`publishedVersion`,void 0),N([M()],$.prototype,`alsoWorkshop`,void 0),N([M()],$.prototype,`publishScenario`,void 0),N([M()],$.prototype,`publishMap`,void 0),N([M()],$.prototype,`publishDialog`,void 0),N([M()],$.prototype,`publishedToWorkshop`,void 0),N([me(`#scenario-editor-brush`)],$.prototype,`brushPreview`,void 0),N([me(`#scenario-editor-spawns`)],$.prototype,`spawnLayer`,void 0),$=N([Se(`scenario-editor`)],$);export{$ as ScenarioEditor,J as TAB_TOOLS,Wt as spawnMarkers,Ut as toolOnTab};