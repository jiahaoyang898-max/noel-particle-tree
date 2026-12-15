var Yt=Object.defineProperty;var Kt=(a,t,e)=>t in a?Yt(a,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[t]=e;var c=(a,t,e)=>Kt(a,typeof t!="symbol"?t+"":t,e);import{C as Zt,V as A,M as ct,T as lt,Q as Et,S as At,a as G,R as Xt,P as Wt,b as mt,c as Q,O as Qt,B as q,F as Rt,d as K,U as wt,W as bt,H as yt,N as $t,e as qt,f as C,A as J,g as Tt,h as Jt,i as te,j as ee,L as ie,k as se,l as oe,m as jt,n as ae,o as ne,G as nt,p as Nt,q as ot,r as re,s as le,t as ce,u as he,v as ue,w as Dt,x as de,y as R,z as tt,D as pe,E as me,I as fe,J as ge,K as ve,X as Lt,Y as be}from"./three-BVUMmb-V.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const n of s.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&i(n)}).observe(document,{childList:!0,subtree:!0});function e(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(o){if(o.ep)return;o.ep=!0;const s=e(o);fetch(o.href,s)}})();const kt=[{midi:67,beats:1.5,velocity:.72},{midi:69,beats:.5,velocity:.65},{midi:67,beats:1,velocity:.68},{midi:64,beats:3,velocity:.72},{midi:67,beats:1.5,velocity:.72},{midi:69,beats:.5,velocity:.65},{midi:67,beats:1,velocity:.68},{midi:64,beats:3,velocity:.72},{midi:74,beats:2,velocity:.76},{midi:74,beats:1,velocity:.7},{midi:71,beats:3,velocity:.75},{midi:72,beats:2,velocity:.76},{midi:72,beats:1,velocity:.7},{midi:67,beats:3,velocity:.72},{midi:69,beats:2,velocity:.72},{midi:69,beats:1,velocity:.66},{midi:72,beats:1.5,velocity:.74},{midi:71,beats:.5,velocity:.68},{midi:69,beats:1,velocity:.68},{midi:67,beats:1.5,velocity:.72},{midi:69,beats:.5,velocity:.66},{midi:67,beats:1,velocity:.68},{midi:64,beats:3,velocity:.74},{midi:74,beats:2,velocity:.78},{midi:74,beats:1,velocity:.72},{midi:77,beats:1.5,velocity:.8},{midi:74,beats:.5,velocity:.7},{midi:71,beats:1,velocity:.7},{midi:72,beats:3,velocity:.78},{midi:76,beats:3,velocity:.82},{midi:72,beats:1.5,velocity:.74},{midi:67,beats:.5,velocity:.64},{midi:64,beats:1,velocity:.62},{midi:67,beats:1.5,velocity:.68},{midi:65,beats:.5,velocity:.62},{midi:62,beats:1,velocity:.64},{midi:60,beats:3.5,velocity:.75}],ye={0:[48,55,60],4:[48,55,60],8:[55,59,62],11:[48,55,60],14:[53,57,60],19:[48,55,60],23:[55,59,62],28:[48,55,60],30:[48,52,55],33:[55,59,62]};function It(a){return 440*Math.pow(2,(a-69)/12)}function we(a,t=2.6,e=2.6){const i=a.sampleRate,o=Math.floor(i*t),s=a.createBuffer(2,o,i);for(let n=0;n<2;n++){const r=s.getChannelData(n);for(let l=0;l<o;l++){const m=Math.pow(1-l/o,e);r[l]=(Math.random()*2-1)*m}}return s}class Me{constructor(){c(this,"ctx",null);c(this,"masterGain",null);c(this,"dryBus",null);c(this,"reverbBus",null);c(this,"playing",!1);c(this,"stepIdx",0);c(this,"nextNoteTime",0);c(this,"timerId",null);c(this,"tempoSecPerBeat",60/90);c(this,"lastPulseTime",0);c(this,"scheduler",()=>{if(!this.playing||!this.ctx)return;const t=.25;for(;this.nextNoteTime<this.ctx.currentTime+t;){const e=this.stepIdx%kt.length,i=kt[e];this.triggerTine(i.midi,this.nextNoteTime,i.velocity??.7,2.05),this.lastPulseTime=this.nextNoteTime;const o=ye[e];if(o)for(const s of o)this.triggerWarmPad(s,this.nextNoteTime,.14,2.8);this.nextNoteTime+=i.beats*this.tempoSecPerBeat,this.stepIdx++}this.timerId=window.setTimeout(this.scheduler,60)})}isPlaying(){return this.playing}getBeatPulse(){if(!this.playing||!this.ctx)return 0;const t=this.ctx.currentTime-this.lastPulseTime;return t>=0&&t<.7?Math.exp(-t*4.5):0}ensureContext(){if(typeof window>"u")return null;const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;if(!this.ctx){this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=.25;const e=this.ctx.createGain();e.gain.value=.7;const i=this.ctx.createGain();i.gain.value=.48;const o=this.ctx.createConvolver();o.buffer=we(this.ctx,2.6,2.7),e.connect(this.masterGain),o.connect(i),i.connect(this.masterGain),this.masterGain.connect(this.ctx.destination),this.dryBus=e,this.reverbBus=o}return this.ctx}async toggle(){return this.playing?(this.stop(),!1):(await this.start(),this.playing)}async start(){const t=this.ensureContext();t&&(t.state==="suspended"&&await t.resume(),!this.playing&&(this.playing=!0,this.nextNoteTime=t.currentTime+.08,this.scheduler()))}stop(){this.playing=!1,this.timerId!==null&&(window.clearTimeout(this.timerId),this.timerId=null)}playSparkleChime(){if(!this.playing||!this.ctx||this.ctx.state!=="running")return;const t=[72,76,79,84,88,91],e=t[Math.floor(Math.random()*t.length)];this.triggerTine(e,this.ctx.currentTime+.01,.35,1.3)}playWaterfallCascade(){if(!this.playing||!this.ctx||this.ctx.state!=="running")return;const t=[96,91,88,84,79,84,88,96],e=this.ctx.currentTime+.01;t.forEach((i,o)=>{this.triggerTine(i,e+o*.048,.28+o*.02,1.45)})}triggerWarmPad(t,e,i,o){if(!this.ctx||!this.reverbBus)return;const s=this.ctx.createOscillator();s.type="sine",s.frequency.setValueAtTime(It(t),e);const n=this.ctx.createGain();n.gain.setValueAtTime(1e-4,e),n.gain.linearRampToValueAtTime(i,e+.35),n.gain.exponentialRampToValueAtTime(1e-4,e+o),s.connect(n),n.connect(this.reverbBus),s.start(e),s.stop(e+o+.05)}triggerTine(t,e,i,o){if(!this.ctx||!this.dryBus||!this.reverbBus)return;const s=It(t),n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(s,e);const r=this.ctx.createOscillator();r.type="triangle",r.frequency.setValueAtTime(s*2,e);const l=this.ctx.createGain();l.gain.setValueAtTime(1e-4,e),l.gain.linearRampToValueAtTime(.18*i,e+.006),l.gain.exponentialRampToValueAtTime(1e-4,e+.35);const m=this.ctx.createGain();m.gain.setValueAtTime(1e-4,e),m.gain.linearRampToValueAtTime(.32*i,e+.008),m.gain.exponentialRampToValueAtTime(1e-4,e+o),n.connect(m),r.connect(l),l.connect(m),m.connect(this.dryBus),m.connect(this.reverbBus),n.start(e),r.start(e),n.stop(e+o+.05),r.stop(e+o+.05)}dispose(){this.stop(),this.ctx&&(this.ctx.close(),this.ctx=null)}}const U={rose:{id:"rose",name:"粉雪星尘",swatch:"#f4a8ca",bg:"#05030a",core:"#6c224b",mid:"#ed92bd",tip:"#fff5fa",ribbon:"#ffd8ec",topper:"#ff8cc2",accent:"#f4a8ca",gold:"#f5cfa0",aurora:"#9c3e78",giftRibbon:"#f292bc",glow:"rgba(244, 168, 202, 0.42)"},gold:{id:"gold",name:"香槟金夜",swatch:"#efc164",bg:"#070503",core:"#6d4110",mid:"#ebb754",tip:"#fffaf0",ribbon:"#ffe5a8",topper:"#ffd573",accent:"#efc164",gold:"#ffe19c",aurora:"#9e6e22",giftRibbon:"#e6b450",glow:"rgba(239, 193, 100, 0.42)"},ice:{id:"ice",name:"冰川极光",swatch:"#7fd6ff",bg:"#040812",core:"#144469",mid:"#72cbf7",tip:"#f2fcff",ribbon:"#c4efff",topper:"#75deff",accent:"#7fd6ff",gold:"#cdeeff",aurora:"#2b78ad",giftRibbon:"#6ec8f5",glow:"rgba(127, 214, 255, 0.42)"},pine:{id:"pine",name:"冷杉初雪",swatch:"#5bc489",bg:"#030806",core:"#14472c",mid:"#52c285",tip:"#fff5dc",ribbon:"#ffc8a6",topper:"#ffd87e",accent:"#6ed99e",gold:"#f5d288",aurora:"#257a4c",giftRibbon:"#e86b6b",glow:"rgba(91, 196, 137, 0.42)"}},pt=["rose","gold","ice","pine"],B={to:"亲爱的你",title:"Merry Christmas",msg:`圣诞快乐！
但愿这个冬天，爱与好运同在，
在无法预料的未来里，
我们平安就好。
祝眉目舒展，顺问冬安。`,theme:"rose",top:"heart",typo:"calli",seal:"冬安",density:"ultra",code:!0},xe=[{id:"winter-peace",label:"平安冬安",title:"Merry Christmas",to:"亲爱的你",seal:"冬安",msg:`圣诞快乐！
但愿这个冬天，爱与好运同在，
在无法预料的未来里，
我们平安就好。
祝眉目舒展，顺问冬安。`},{id:"romance",label:"浪漫告白",title:"Merry Christmas",to:"心动的人",seal:"倾心",msg:`雪落满枝桠的时候，
最想把一整棵星光送给你。
愿岁岁常欢愉，万事皆胜意，
这个冬天，有你就是好天气。`},{id:"friends",label:"挚友祝愿",title:"Merry Christmas",to:"最好的朋友",seal:"常欢",msg:`又是一年铃铛响！
感谢你在忙碌日子里给我的所有光亮。
祝你新的一年：
钱包鼓鼓，烦恼清零，永远自由热忱！`},{id:"solstice",label:"星河岁暮",title:"Winter Solstice",to:"远方的星",seal:"顺遂",msg:`凛冬散尽，星河长明。
愿此刻眼底所有的微光，
都化作来年奔赴山海的温柔底气。
平安喜乐，岁岁常安。`}],Te=new Set(pt),Pe=new Set(["heart","star","armillary"]);function it(a,t){return a.replace(/\r\n/g,`
`).trim().slice(0,t)}function Ce(a){const t=new URLSearchParams(a),e=t.get("to"),i=t.get("title"),o=t.get("msg"),s=t.get("theme"),n=t.get("top"),r=t.get("typo"),l=t.get("seal"),m=t.get("density"),g=t.get("code"),M=e!==null&&it(e,40)||B.to,v=i!==null&&it(i,40)||B.title,h=o!==null&&it(o,240)||B.msg,y=s&&Te.has(s)?s:B.theme,d=n&&Pe.has(n)?n:B.top,w=r==="vertical"||r==="calli"?r:B.typo,p=l!==null&&it(l,4)||B.seal,f=m==="balanced"||m==="ultra"?m:B.density,T=g==="0"?!1:g==="1"?!0:B.code;return{to:M,title:v,msg:h,theme:y,top:d,typo:w,seal:p,density:f,code:T}}function _e(a,t){const e=new URL(window.location.href);e.search="",e.hash="";const i=it(a.to,40)||B.to,o=it(a.title,40)||B.title,s=it(a.msg,240)||B.msg,n=it(a.seal,4)||B.seal;return i!==B.to&&e.searchParams.set("to",i),o!==B.title&&e.searchParams.set("title",o),s!==B.msg&&e.searchParams.set("msg",s),a.theme!==B.theme&&e.searchParams.set("theme",a.theme),a.top!==B.top&&e.searchParams.set("top",a.top),a.typo!==B.typo&&e.searchParams.set("typo",a.typo),n!==B.seal&&e.searchParams.set("seal",n),a.density!==B.density&&e.searchParams.set("density",a.density),a.code!==B.code&&e.searchParams.set("code",a.code?"1":"0"),e.toString()}const Bt={type:"change"},Pt={type:"start"},Vt={type:"end"},ft=new Xt,Ot=new Wt,Se=Math.cos(70*mt.DEG2RAD),V=new A,Z=2*Math.PI,D={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Mt=1e-6;class Ee extends Zt{constructor(t,e=null){super(t,e),this.state=D.NONE,this.enabled=!0,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ct.ROTATE,MIDDLE:ct.DOLLY,RIGHT:ct.PAN},this.touches={ONE:lt.ROTATE,TWO:lt.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new A,this._lastQuaternion=new Et,this._lastTargetPosition=new A,this._quat=new Et().setFromUnitVectors(t.up,new A(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new At,this._sphericalDelta=new At,this._scale=1,this._panOffset=new A,this._rotateStart=new G,this._rotateEnd=new G,this._rotateDelta=new G,this._panStart=new G,this._panEnd=new G,this._panDelta=new G,this._dollyStart=new G,this._dollyEnd=new G,this._dollyDelta=new G,this._dollyDirection=new A,this._mouse=new G,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Re.bind(this),this._onPointerDown=Ae.bind(this),this._onPointerUp=Ne.bind(this),this._onContextMenu=Fe.bind(this),this._onMouseWheel=ke.bind(this),this._onKeyDown=Ie.bind(this),this._onTouchStart=Be.bind(this),this._onTouchMove=Oe.bind(this),this._onMouseDown=De.bind(this),this._onMouseMove=Le.bind(this),this._interceptControlDown=Ge.bind(this),this._interceptControlUp=ze.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Bt),this.update(),this.state=D.NONE}update(t=null){const e=this.object.position;V.copy(e).sub(this.target),V.applyQuaternion(this._quat),this._spherical.setFromVector3(V),this.autoRotate&&this.state===D.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(i)&&isFinite(o)&&(i<-Math.PI?i+=Z:i>Math.PI&&(i-=Z),o<-Math.PI?o+=Z:o>Math.PI&&(o-=Z),i<=o?this._spherical.theta=Math.max(i,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+o)/2?Math.max(i,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const n=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=n!=this._spherical.radius}if(V.setFromSpherical(this._spherical),V.applyQuaternion(this._quatInverse),e.copy(this.target).add(V),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let n=null;if(this.object.isPerspectiveCamera){const r=V.length();n=this._clampDistance(r*this._scale);const l=r-n;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const r=new A(this._mouse.x,this._mouse.y,0);r.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const m=new A(this._mouse.x,this._mouse.y,0);m.unproject(this.object),this.object.position.sub(m).add(r),this.object.updateMatrixWorld(),n=V.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;n!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(n).add(this.object.position):(ft.origin.copy(this.object.position),ft.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ft.direction))<Se?this.object.lookAt(this.target):(Ot.setFromNormalAndCoplanarPoint(this.object.up,this.target),ft.intersectPlane(Ot,this.target))))}else if(this.object.isOrthographicCamera){const n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),n!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Mt||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Mt||this._lastTargetPosition.distanceToSquared(this.target)>Mt?(this.dispatchEvent(Bt),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Z/60*this.autoRotateSpeed*t:Z/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){V.setFromMatrixColumn(e,0),V.multiplyScalar(-t),this._panOffset.add(V)}_panUp(t,e){this.screenSpacePanning===!0?V.setFromMatrixColumn(e,1):(V.setFromMatrixColumn(e,0),V.crossVectors(this.object.up,V)),V.multiplyScalar(t),this._panOffset.add(V)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;V.copy(o).sub(this.target);let s=V.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/i.clientHeight,this.object.matrix),this._panUp(2*e*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),o=t-i.left,s=e-i.top,n=i.width,r=i.height;this._mouse.x=o/n*2-1,this._mouse.y=-(s/r)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Z*this._rotateDelta.x/e.clientHeight),this._rotateUp(Z*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Z*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Z*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Z*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Z*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),o=.5*(t.pageY+e.y);this._rotateStart.set(i,o)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),o=.5*(t.pageY+e.y);this._panStart.set(i,o)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,o=t.pageY-e.y,s=Math.sqrt(i*i+o*o);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),o=.5*(t.pageX+i.x),s=.5*(t.pageY+i.y);this._rotateEnd.set(o,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Z*this._rotateDelta.x/e.clientHeight),this._rotateUp(Z*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),o=.5*(t.pageY+e.y);this._panEnd.set(i,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,o=t.pageY-e.y,s=Math.sqrt(i*i+o*o);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const n=(t.pageX+e.x)*.5,r=(t.pageY+e.y)*.5;this._updateZoomParameters(n,r)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new G,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Ae(a){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(a.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(a)&&(this._addPointer(a),a.pointerType==="touch"?this._onTouchStart(a):this._onMouseDown(a)))}function Re(a){this.enabled!==!1&&(a.pointerType==="touch"?this._onTouchMove(a):this._onMouseMove(a))}function Ne(a){switch(this._removePointer(a),this._pointers.length){case 0:this.domElement.releasePointerCapture(a.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Vt),this.state=D.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function De(a){let t;switch(a.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ct.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(a),this.state=D.DOLLY;break;case ct.ROTATE:if(a.ctrlKey||a.metaKey||a.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(a),this.state=D.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(a),this.state=D.ROTATE}break;case ct.PAN:if(a.ctrlKey||a.metaKey||a.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(a),this.state=D.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(a),this.state=D.PAN}break;default:this.state=D.NONE}this.state!==D.NONE&&this.dispatchEvent(Pt)}function Le(a){switch(this.state){case D.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(a);break;case D.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(a);break;case D.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(a);break}}function ke(a){this.enabled===!1||this.enableZoom===!1||this.state!==D.NONE||(a.preventDefault(),this.dispatchEvent(Pt),this._handleMouseWheel(this._customWheelEvent(a)),this.dispatchEvent(Vt))}function Ie(a){this.enabled!==!1&&this._handleKeyDown(a)}function Be(a){switch(this._trackPointer(a),this._pointers.length){case 1:switch(this.touches.ONE){case lt.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(a),this.state=D.TOUCH_ROTATE;break;case lt.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(a),this.state=D.TOUCH_PAN;break;default:this.state=D.NONE}break;case 2:switch(this.touches.TWO){case lt.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(a),this.state=D.TOUCH_DOLLY_PAN;break;case lt.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(a),this.state=D.TOUCH_DOLLY_ROTATE;break;default:this.state=D.NONE}break;default:this.state=D.NONE}this.state!==D.NONE&&this.dispatchEvent(Pt)}function Oe(a){switch(this._trackPointer(a),this.state){case D.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(a),this.update();break;case D.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(a),this.update();break;case D.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(a),this.update();break;case D.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(a),this.update();break;default:this.state=D.NONE}}function Fe(a){this.enabled!==!1&&a.preventDefault()}function Ge(a){a.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ze(a){a.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Ht={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class ut{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Ue=new Qt(-1,1,1,-1,0,1);class We extends q{constructor(){super(),this.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Rt([0,2,0,0,2,0],2))}}const je=new We;class Ct{constructor(t){this._mesh=new Q(je,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Ue)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Ve extends ut{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof K?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=wt.clone(t.uniforms),this.material=new K({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Ct(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Ft extends ut{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const o=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let n,r;this.inverse?(n=0,r=1):(n=1,r=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),s.buffers.stencil.setFunc(o.ALWAYS,n,4294967295),s.buffers.stencil.setClear(r),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(o.EQUAL,1,4294967295),s.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),s.buffers.stencil.setLocked(!0)}}class He extends ut{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Ye{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new G);this._width=i.width,this._height=i.height,e=new bt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:yt}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ve(Ht),this.copyPass.material.blending=$t,this.clock=new qt}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let o=0,s=this.passes.length;o<s;o++){const n=this.passes[o];if(n.enabled!==!1){if(n.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),n.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),n.needsSwap){if(i){const r=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}Ft!==void 0&&(n instanceof Ft?i=!0:n instanceof He&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new G);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(i,o),this.renderTarget2.setSize(i,o);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,o)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Ke extends ut{constructor(t,e,i=null,o=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=o,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new C}render(t,e,i){const o=t.autoClear;t.autoClear=!1;let s,n;this.overrideMaterial!==null&&(n=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=n),t.autoClear=o}}const Ze={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new C(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class ht extends ut{constructor(t,e,i,o){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=o,this.resolution=t!==void 0?new G(t.x,t.y):new G(256,256),this.clearColor=new C(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);this.renderTargetBright=new bt(s,n,{type:yt}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let M=0;M<this.nMips;M++){const v=new bt(s,n,{type:yt});v.texture.name="UnrealBloomPass.h"+M,v.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(v);const h=new bt(s,n,{type:yt});h.texture.name="UnrealBloomPass.v"+M,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),s=Math.round(s/2),n=Math.round(n/2)}const r=Ze;this.highPassUniforms=wt.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new K({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);for(let M=0;M<this.nMips;M++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[M])),this.separableBlurMaterials[M].uniforms.invSize.value=new G(1/s,1/n),s=Math.round(s/2),n=Math.round(n/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const m=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=m,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const g=Ht;this.copyUniforms=wt.clone(g.uniforms),this.blendMaterial=new K({uniforms:this.copyUniforms,vertexShader:g.vertexShader,fragmentShader:g.fragmentShader,blending:J,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new C,this.oldClearAlpha=1,this.basic=new Tt,this.fsQuad=new Ct(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),o=Math.round(e/2);this.renderTargetBright.setSize(i,o);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,o),this.renderTargetsVertical[s].setSize(i,o),this.separableBlurMaterials[s].uniforms.invSize.value=new G(1/i,1/o),i=Math.round(i/2),o=Math.round(o/2)}render(t,e,i,o,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const n=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let r=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[l].uniforms.direction.value=ht.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ht.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),r=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=n}getSeparableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new K({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new G(.5,.5)},direction:{value:new G(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new K({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}ht.BlurDirectionX=new G(1,0);ht.BlurDirectionY=new G(0,1);const Xe={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Qe extends ut{constructor(){super();const t=Xe;this.uniforms=wt.clone(t.uniforms),this.material=new Jt({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Ct(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},te.getTransfer(this._outputColorSpace)===ee&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ie?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===se?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===oe?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===jt?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ae?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ne&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function $e(){const a=document.createElement("canvas");a.width=256,a.height=256;const t=a.getContext("2d");if(t){const i=t.createLinearGradient(0,0,256,256);i.addColorStop(0,"#f7f3f6"),i.addColorStop(.5,"#eae2e9"),i.addColorStop(1,"#f4eef3"),t.fillStyle=i,t.fillRect(0,0,256,256),t.strokeStyle="rgba(255, 255, 255, 0.32)",t.lineWidth=1;for(let o=-256;o<512;o+=8)t.beginPath(),t.moveTo(o,0),t.lineTo(o+256,256),t.stroke();t.strokeStyle="rgba(180, 155, 175, 0.14)";for(let o=-256;o<512;o+=8)t.beginPath(),t.moveTo(o+256,0),t.lineTo(o,256),t.stroke()}const e=new ue(a);return e.wrapS=Dt,e.wrapT=Dt,e.colorSpace=de,e}function qe(){const a=new nt;a.position.set(0,-3.32,0);const t=$e(),e=new Nt({map:t,color:new C("#efe7ee"),roughness:.48,metalness:.06,emissive:new C("#22111d"),emissiveIntensity:.14}),i=new Nt({color:new C("#f292bc"),roughness:.28,metalness:.18,emissive:new C("#f292bc"),emissiveIntensity:.28}),o=new Tt({color:new C("#ffd6ea"),transparent:!0,opacity:.2}),s=[],n=new ot(.62,.44,.62);s.push(n);const r=new Q(n,e);r.position.y=.22,a.add(r);const l=new ot(.642,.445,.11),m=new ot(.11,.445,.642);s.push(l,m);const g=new Q(l,i);g.position.y=.22;const M=new Q(m,i);M.position.y=.22,a.add(g,M);const v=new re(.52,.52);s.push(v);const h=new Q(v,o);h.rotation.x=-Math.PI/2,h.position.y=.445,a.add(h);const y=new le("#ffb6da",.8,3.6,1.8);y.position.set(0,.56,0),a.add(y);const d=new nt;d.position.set(0,.44,-.32),a.add(d);const w=new nt;w.position.set(0,0,.32),d.add(w);const p=new ot(.68,.12,.68);s.push(p);const f=new Q(p,e);f.position.y=.04,w.add(f);const T=new ot(.7,.132,.115),u=new ot(.115,.132,.7);s.push(T,u);const b=new Q(T,i);b.position.y=.045;const P=new Q(u,i);P.position.y=.045,w.add(b,P);const _=new nt;_.position.set(0,.125,0),w.add(_);const L=new ce(.12,.028,12,28);s.push(L);const E=[{rotY:.45,rotZ:.36,posX:-.1,posZ:.03},{rotY:-.45,rotZ:-.36,posX:.1,posZ:-.03},{rotY:2,rotZ:.32,posX:-.05,posZ:-.08},{rotY:-2,rotZ:-.32,posX:.05,posZ:.08}];for(const z of E){const x=new Q(L,i);x.scale.set(1.25,.78,.68),x.rotation.set(.28,z.rotY,z.rotZ),x.position.set(z.posX,.045,z.posZ),_.add(x)}const k=new he(.055,16,12);s.push(k);const W=new Q(k,i);W.scale.set(1.1,.8,1.1),W.position.y=.03,_.add(W);const O=new ot(.075,.015,.24);s.push(O);const Y=new Q(O,i);Y.position.set(-.11,.005,.15),Y.rotation.set(.16,.48,0);const j=new Q(O,i);return j.position.set(.11,.005,.15),j.rotation.set(.16,-.48,0),_.add(Y,j),{group:a,update(z,x,F,I){const H=.72+.28*F,st=1+Math.sin(z*2.1)*.018*(1-x*.5);a.scale.setScalar(H*st),a.rotation.y=Math.sin(z*.45)*.08+.35,d.rotation.x=-x*.92,i.color.copy(I),i.emissive.copy(I),i.emissiveIntensity=.24+x*.42,o.color.copy(I).lerp(new C("#ffffff"),.65),o.opacity=.12+x*.72,y.color.copy(I).lerp(new C("#ffffff"),.45),y.intensity=.4+x*2.4},dispose(){t.dispose(),e.dispose(),i.dispose(),o.dispose();for(const z of s)z.dispose()}}}function Je(a,t,e){const s=-3.18+a*6.42,n=1-a,r=2.46*Math.pow(n,.87)+.04,m=a*16,g=m-Math.floor(m),M=Math.pow(1-g,.62),v=7-Math.floor(a*2.5),h=a*2.6,y=.82+.18*Math.cos(t*v+h),w=r*(.62+.38*M)*y*e,p=-.28*Math.pow(e,1.45)*(.3+.7*n),f=s+p+(Math.random()-.5)*.055,T=Math.cos(t)*w,u=Math.sin(t)*w,b=Math.pow(e,1.35),P=(1-g)*.24,_=mt.clamp(b*.78+P+a*.12,0,1);return{pos:new A(T,f,u),colorMix:_}}function Gt(a){const t=a,e=new Float32Array(t*3),i=new Float32Array(t*3),o=new Float32Array(t*3),s=new Float32Array(t*3),n=new Float32Array(t*3),r=new Float32Array(t),l=new Float32Array(t*4),m=Math.min(1,36e3/t);for(let y=0;y<t;y++){const d=y*3,w=y*4,p=Math.pow(Math.random(),.72)*.24,f=Math.random()*Math.PI*2;i[d]=Math.cos(f)*p,i[d+1]=-3+Math.random()*.28,i[d+2]=Math.sin(f)*p;const T=Math.random()*Math.PI*2,u=Math.pow(Math.random(),.58)*3.15,b=1+.15*Math.sin(T*4+u*2.1);o[d]=Math.cos(T)*u*b,o[d+1]=-1.75+(Math.random()-.5)*.44*(1-u/4.2),o[d+2]=Math.sin(T)*u*b;const P=Math.pow(Math.random(),1.24),_=Math.random()*Math.PI*2,L=Math.random()<.62?.52+.48*Math.pow(Math.random(),.55):Math.random()*.64,E=Je(P,_,L);s[d]=E.pos.x,s[d+1]=E.pos.y,s[d+2]=E.pos.z,e[d]=E.pos.x,e[d+1]=E.pos.y,e[d+2]=E.pos.z,r[y]=E.colorMix;const k=y%3,W=.8+Math.pow(Math.random(),.7)*5.8,O=k*(Math.PI*2/3)+W*.62+(Math.random()-.5)*1.1,Y=(Math.random()-.5)*3.3*(1-W/8.5)+.15*Math.sin(W*1.5);n[d]=Math.cos(O)*W,n[d+1]=Y,n[d+2]=Math.sin(O)*W;const j=Math.random()<.1?1:0;l[w]=j>.5?1.45+Math.random()*1.25:.52+Math.random()*.95,l[w+1]=Math.random()*Math.PI*2,l[w+2]=P,l[w+3]=j}const g=new q;g.setAttribute("position",new R(e,3)),g.setAttribute("aGiftPos",new R(i,3)),g.setAttribute("aDiscPos",new R(o,3)),g.setAttribute("aTreePos",new R(s,3)),g.setAttribute("aNebulaPos",new R(n,3)),g.setAttribute("aColorMix",new R(r,1)),g.setAttribute("aRandom",new R(l,4));const M={uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uScatter:{value:0},uGather:{value:0},uTreeForm:{value:0},uNebula:{value:0},uCoreColor:{value:new C("#6c224b")},uMidColor:{value:new C("#ed92bd")},uTipColor:{value:new C("#fff5fa")},uRippleOrigin:{value:new A(0,-100,0)},uRippleTime:{value:999},uPointerPos:{value:new A(0,0,0)},uPointerStrength:{value:0},uBeatPulse:{value:0}},v=new K({uniforms:M,transparent:!0,depthWrite:!1,blending:J,vertexShader:`
      uniform float uTime;
      uniform float uPixelRatio;
      uniform float uScatter;
      uniform float uGather;
      uniform float uTreeForm;
      uniform float uNebula;
      uniform vec3 uRippleOrigin;
      uniform float uRippleTime;
      uniform vec3 uPointerPos;
      uniform float uPointerStrength;
      uniform float uBeatPulse;

      attribute vec3 aGiftPos;
      attribute vec3 aDiscPos;
      attribute vec3 aTreePos;
      attribute vec3 aNebulaPos;
      attribute float aColorMix;
      attribute vec4 aRandom;

      varying float vColorMix;
      varying float vAlpha;
      varying float vSpark;
      varying float vTwinkle;

      const float DENSITY_SCALE = ${m.toFixed(4)};

      vec3 rotateY(vec3 p, float a) {
        float c = cos(a);
        float s = sin(a);
        return vec3(p.x * c - p.z * s, p.y, p.x * s + p.z * c);
      }

      void main() {
        float sizeRand = aRandom.x;
        float phase = aRandom.y;
        float hNorm = aRandom.z;
        float isSpark = aRandom.w;

        float localForm = clamp((uTreeForm * 1.28 - hNorm * 0.36) / 0.92, 0.0, 1.0);
        float formEase = localForm * localForm * (3.0 - 2.0 * localForm);

        vec3 pDisc = mix(aGiftPos, aDiscPos, uScatter);
        float swirlStrength = (1.0 - formEase) * uGather * 3.8;
        vec3 pTreeSwirl = rotateY(aTreePos, swirlStrength * (0.4 + hNorm));
        vec3 pos = mix(pDisc, pTreeSwirl, formEase);

        // Living wind + gentle continuous rotation shimmer
        float sway = sin(uTime * 1.15 + phase + aTreePos.y * 0.9) * 0.026 * formEase;
        pos.x += sway;
        pos.z += cos(uTime * 0.9 + phase) * 0.022 * formEase;

        // Interactive Nebula scatter morph
        if (uNebula > 0.001) {
          float nebSpin = uTime * 0.16;
          vec3 nebRotated = rotateY(aNebulaPos, nebSpin);
          nebRotated.y += sin(uTime * 1.2 + phase) * 0.18;
          pos = mix(pos, nebRotated, uNebula);
        }

        // Interactive Pointer Curl-Swirl Force Field
        float pointerBoost = 0.0;
        if (uPointerStrength > 0.01) {
          vec3 dp = pos - uPointerPos;
          float d2 = dot(dp, dp);
          if (d2 < 2.1) {
            float d = sqrt(max(d2, 0.0001));
            float falloff = pow(1.0 - d / 1.45, 2.0) * uPointerStrength;
            vec3 swirl = cross(normalize(dp + vec3(0.0, 0.01, 0.0)), vec3(0.0, 1.0, 0.25));
            pos += (normalize(dp) * 0.35 + swirl * 0.42) * falloff;
            pointerBoost = falloff;
          }
        }

        // Click shockwave ripple
        float rippleBoost = 0.0;
        if (uRippleTime < 2.2) {
          float dist = distance(pos, uRippleOrigin);
          float waveRadius = uRippleTime * 3.6;
          float band = exp(-pow((dist - waveRadius) * 2.2, 2.0)) * (1.0 - uRippleTime / 2.2);
          vec3 dir = normalize(pos - uRippleOrigin + vec3(0.0001, 0.05, 0.0001));
          pos += dir * band * 0.46;
          rippleBoost = band;
        }

        // Travelling upward aurora energy wave along tree height
        float wavePos = mod(uTime * 0.28, 1.35) - 0.15;
        float dw = hNorm - wavePos;
        float apexAtten = 1.0 - pow(hNorm, 3.0) * 0.48;
        float energyWave = exp(-dw * dw * 32.0) * 0.42 * formEase * apexAtten;

        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mvPosition;

        float twinkle = 0.72 + 0.28 * sin(uTime * (2.5 + isSpark * 2.2) + phase);
        float visibility = smoothstep(0.02, 0.28, uScatter);
        float pointSize = sizeRand * (13.8 + (rippleBoost + energyWave + pointerBoost) * 12.0 + uBeatPulse * 2.5) * (0.7 + 0.3 * visibility);
        gl_PointSize = clamp(pointSize * uPixelRatio / max(-mvPosition.z, 1.5), 1.0, 38.0);

        vColorMix = clamp(aColorMix + rippleBoost * 0.45 + energyWave * 0.35 + pointerBoost * 0.35, 0.0, 1.0);
        float baseAlpha = 0.18 + 0.42 * aColorMix;
        vAlpha = visibility * (baseAlpha * (0.48 + 0.52 * DENSITY_SCALE) + (rippleBoost + energyWave * 0.55 + pointerBoost * 0.5) * 0.42) * twinkle * apexAtten;
        vSpark = isSpark;
        vTwinkle = twinkle;
      }
    `,fragmentShader:`
      uniform vec3 uCoreColor;
      uniform vec3 uMidColor;
      uniform vec3 uTipColor;

      varying float vColorMix;
      varying float vAlpha;
      varying float vSpark;
      varying float vTwinkle;

      void main() {
        vec2 uv = gl_PointCoord - 0.5;
        float d = length(uv);
        if (d > 0.5) discard;

        float softDisc = exp(-d * d * 17.0);
        float ax = abs(uv.x);
        float ay = abs(uv.y);
        float crossRays = exp(-ax * 28.0) * exp(-ay * 5.2) + exp(-ay * 28.0) * exp(-ax * 5.2);
        float shape = mix(softDisc, max(softDisc, crossRays * 0.95), vSpark);

        vec3 col = mix(uCoreColor, uMidColor, smoothstep(0.0, 0.55, vColorMix));
        col = mix(col, uTipColor, smoothstep(0.5, 1.0, vColorMix));
        col += uTipColor * (vSpark * 0.26 * vTwinkle);

        float alpha = shape * vAlpha;
        if (alpha < 0.005) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `}),h=new tt(g,v);return h.frustumCulled=!1,{points:h,uniforms:M,dispose(){g.dispose(),v.dispose()}}}function ti(a){const t=a?7e3:14e3,e=new Float32Array(t*3),i=new Float32Array(t),o=new Float32Array(t*4),s=4.75,n=-3.1,r=6.24;for(let v=0;v<t;v++){const h=v*3,y=v*4,d=v%2,w=Math.floor(v/2)/(t/2-1);i[v]=w;const p=(d===0?1:-1)*w*s*Math.PI*2+(d===1?Math.PI*.65:0),f=1-w,T=2.5*Math.pow(f,.86)+.08,u=.88+.12*Math.cos(p*(7-Math.floor(w*2.5))+w*2.6),b=T*u+(Math.random()-.5)*.15,P=(1-w*.55)*.16,_=n+w*r+(Math.random()-.5)*P;e[h]=Math.cos(p)*b,e[h+1]=_,e[h+2]=Math.sin(p)*b,o[y]=d===0?.75+Math.random()*1.2:.6+Math.random()*1.05,o[y+1]=Math.random()*Math.PI*2,o[y+2]=Math.random(),o[y+3]=d}const l=new q;l.setAttribute("position",new R(e,3)),l.setAttribute("aProgress",new R(i,1)),l.setAttribute("aRandom",new R(o,4));const m={uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uProgress:{value:0},uNebula:{value:0},uColor:{value:new C("#ffd8ec")},uGoldColor:{value:new C("#f5cfa0")},uTipColor:{value:new C("#ffffff")}},g=new K({uniforms:m,transparent:!0,depthWrite:!1,blending:J,vertexShader:`
      uniform float uTime;
      uniform float uPixelRatio;
      uniform float uProgress;
      uniform float uNebula;

      attribute float aProgress;
      attribute vec4 aRandom;

      varying float vAlpha;
      varying float vCore;
      varying float vStream;

      void main() {
        float streamId = aRandom.w;
        float visible = smoothstep(aProgress - 0.04, aProgress, uProgress);
        float headGlow = exp(-pow((uProgress - aProgress) * 14.0, 2.0)) * step(aProgress, uProgress + 0.02);

        vec3 pos = position;
        pos.y += sin(uTime * 1.6 + aRandom.y) * 0.02;

        if (uNebula > 0.001) {
          float angle = uTime * 0.25 + aProgress * 8.0 + streamId * 3.14;
          vec3 burst = vec3(cos(angle) * 4.8, (aProgress - 0.5) * 4.2, sin(angle) * 4.8);
          pos = mix(pos, burst, uNebula);
        }

        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mvPosition;

        float dir = streamId < 0.5 ? -3.2 : 2.6;
        float wave = 0.68 + 0.32 * sin(aProgress * 20.0 + uTime * dir);
        float size = aRandom.x * (12.5 + headGlow * 12.0) * visible;
        gl_PointSize = clamp(size * uPixelRatio / max(-mvPosition.z, 1.5), 0.0, 38.0);

        float baseAlpha = streamId < 0.5 ? 0.34 : 0.26;
        vAlpha = visible * (baseAlpha + 0.32 * wave + headGlow * 0.35) * (1.0 - uNebula * 0.45);
        vCore = clamp(aRandom.z * 0.6 + headGlow * 0.7, 0.0, 1.0);
        vStream = streamId;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform vec3 uGoldColor;
      uniform vec3 uTipColor;

      varying float vAlpha;
      varying float vCore;
      varying float vStream;

      void main() {
        if (vAlpha <= 0.006) discard;
        vec2 uv = gl_PointCoord - 0.5;
        float d = length(uv);
        if (d > 0.5) discard;

        float glow = exp(-d * d * 15.0);
        vec3 base = mix(uColor, uGoldColor, vStream);
        vec3 col = mix(base, uTipColor, vCore * 0.62);
        gl_FragColor = vec4(col, glow * vAlpha);
      }
    `}),M=new tt(l,g);return M.frustumCulled=!1,{points:M,uniforms:m,dispose(){l.dispose(),g.dispose()}}}function ei(){const a=new nt,t=1400,e=new Float32Array(t*3),i=new Float32Array(t),o=new Float32Array(t),s=h=>{const y=h*3.1*Math.PI*2-.6,d=.16+Math.pow(h,.78)*1.95*(1-.28*Math.pow(h,2)),w=-2.95+h*5.2;return new A(Math.cos(y)*d,w,Math.sin(y)*d)};for(let h=0;h<t;h++){const y=h*3,d=h/(t-1);i[h]=d;const w=s(d),p=h%26===0?1:0;o[h]=p;const f=p>.5?.065:.028;e[y]=w.x+(Math.random()-.5)*f,e[y+1]=w.y+(Math.random()-.5)*f,e[y+2]=w.z+(Math.random()-.5)*f}const n=new q;n.setAttribute("position",new R(e,3)),n.setAttribute("aProgress",new R(i,1)),n.setAttribute("aFlare",new R(o,1));const r={uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uProgress:{value:0},uFadeOut:{value:0},uColor:{value:new C("#ffd3e8")}},l=new K({uniforms:r,transparent:!0,depthWrite:!1,blending:J,vertexShader:`
      uniform float uTime;
      uniform float uPixelRatio;
      uniform float uProgress;
      uniform float uFadeOut;

      attribute float aProgress;
      attribute float aFlare;

      varying float vAlpha;
      varying float vFlare;

      void main() {
        float drawn = step(aProgress, uProgress);
        float age = max(0.0, uProgress - aProgress);
        float trailFade = exp(-age * 1.05) * (1.0 - uFadeOut);

        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;

        float twinkle = 0.75 + 0.25 * sin(uTime * 6.0 + aProgress * 30.0);
        float size = mix(15.0, 56.0, aFlare) * drawn * twinkle * (0.52 + 0.48 * trailFade);
        gl_PointSize = clamp(size * uPixelRatio / max(-mvPosition.z, 1.5), 0.0, 68.0);

        vAlpha = drawn * trailFade * mix(0.75, 0.95, aFlare);
        vFlare = aFlare;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      varying float vAlpha;
      varying float vFlare;

      void main() {
        if (vAlpha <= 0.01) discard;
        vec2 uv = gl_PointCoord - 0.5;
        float d = length(uv);
        if (d > 0.5) discard;

        float core = exp(-d * d * 24.0);
        float ax = abs(uv.x);
        float ay = abs(uv.y);
        float star = exp(-ax * 22.0) * exp(-ay * 5.0) + exp(-ay * 22.0) * exp(-ax * 5.0);
        float shape = mix(core, max(core, star * 1.15), vFlare);

        vec3 col = mix(uColor, vec3(1.0), 0.65);
        gl_FragColor = vec4(col, shape * vAlpha);
      }
    `}),m=new tt(n,l);m.frustumCulled=!1,a.add(m);const g=new q;g.setAttribute("position",new R(new Float32Array([0,0,0]),3));const M=new K({uniforms:{uPixelRatio:r.uPixelRatio,uColor:r.uColor,uOpacity:{value:0}},transparent:!0,depthWrite:!1,blending:J,vertexShader:`
      uniform float uPixelRatio;
      uniform float uOpacity;
      varying float vOpacity;
      void main() {
        vOpacity = uOpacity;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        gl_PointSize = clamp(150.0 * uPixelRatio / max(-mvPosition.z, 1.5), 0.0, 180.0);
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      varying float vOpacity;
      void main() {
        if (vOpacity <= 0.01) discard;
        vec2 uv = gl_PointCoord - 0.5;
        float d = length(uv);
        if (d > 0.5) discard;
        float orb = exp(-d * d * 28.0);
        float halo = exp(-d * 6.5) * 0.65;
        float streak = exp(-abs(uv.y) * 40.0) * exp(-abs(uv.x) * 4.5) * 0.85;
        float intensity = orb + halo + streak;
        vec3 col = mix(uColor, vec3(1.0), orb);
        gl_FragColor = vec4(col, intensity * vOpacity);
      }
    `}),v=new tt(g,M);return v.frustumCulled=!1,a.add(v),{group:a,uniforms:r,updateHead(h,y,d){r.uProgress.value=h,r.uFadeOut.value=y,r.uColor.value.copy(d);const w=h>.01&&y<.99;if(a.visible=w,!w)return;const p=s(h);v.position.copy(p),M.uniforms.uOpacity.value=(1-y)*Math.min(1,h*6)},dispose(){n.dispose(),l.dispose(),g.dispose(),M.dispose()}}}function ii(){const i=new Float32Array(16200),o=new Float32Array(5400*3),s=new Float32Array(5400*3),n=new Float32Array(5400*4),r=3.58;for(let v=0;v<5400;v++){const h=v*3,y=v*4;if(v<4200){const d=Math.random()*Math.PI*2,w=.78+.22*Math.pow(Math.random(),.5),p=16*Math.pow(Math.sin(d),3),f=13*Math.cos(d)-5*Math.cos(2*d)-2*Math.cos(3*d)-Math.cos(4*d),T=(Math.random()-.5)*.22*(1-.4*Math.abs(Math.cos(d)));i[h]=p*.029*w+(Math.random()-.5)*.022,i[h+1]=r+f*.026*w+(Math.random()-.5)*.022,i[h+2]=T;const u=8,b=Math.PI*2/(u*2),P=Math.floor(Math.random()*(u*2)),_=Math.random(),L=P*b+Math.PI/2,E=(P+1)*b+Math.PI/2,k=P%2===0?P%4===0?.5:.34:.14,W=(P+1)%2===0?(P+1)%4===0?.5:.34:.14,O=.8+.2*Math.random();o[h]=mt.lerp(Math.cos(L)*k,Math.cos(E)*W,_)*O,o[h+1]=r+mt.lerp(Math.sin(L)*k,Math.sin(E)*W,_)*O,o[h+2]=(Math.random()-.5)*.14;const Y=v%4;if(Y===3){const j=Math.acos(2*Math.random()-1),z=Math.random()*Math.PI*2,x=.13*Math.pow(Math.random(),.5);s[h]=Math.sin(j)*Math.cos(z)*x,s[h+1]=r+Math.cos(j)*x,s[h+2]=Math.sin(j)*Math.sin(z)*x}else{const j=Math.random()*Math.PI*2,z=.4+(Math.random()-.5)*.035;let x=Math.cos(j)*z,F=Math.sin(j)*z,I=(Math.random()-.5)*.03;const H=Y===0?.55:Y===1?-.55:1.1,st=Math.cos(H),N=Math.sin(H),S=F*st-I*N,$=F*N+I*st;if(Y===1){const dt=x*.7-$*.71;I=x*.71+$*.7,x=dt,F=S}else F=S,I=$;s[h]=x,s[h+1]=r+F,s[h+2]=I}n[y]=.65+Math.random()*1.15,n[y+1]=Math.random()*Math.PI*2,n[y+2]=Math.random()<.18?1:0,n[y+3]=0}else{const d=(v-4200)%2,w=Math.random()*Math.PI*2,p=(d===0?.64:.76)+(Math.random()-.5)*.025,f=d===0?.42:-.38,T=Math.cos(w)*p,u=Math.sin(w)*p*Math.sin(f),b=Math.sin(w)*p*Math.cos(f);i[h]=o[h]=s[h]=T,i[h+1]=o[h+1]=s[h+1]=r+u,i[h+2]=o[h+2]=s[h+2]=b,n[y]=.65+Math.random()*.95,n[y+1]=Math.random()*Math.PI*2,n[y+2]=v%15===0?1:0,n[y+3]=d===0?1:2}}const l=new q;l.setAttribute("position",new R(i,3)),l.setAttribute("aStarPos",new R(o,3)),l.setAttribute("aArmillaryPos",new R(s,3)),l.setAttribute("aRandom",new R(n,4));const m={uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uProgress:{value:0},uWeights:{value:new A(1,0,0)},uNebula:{value:0},uColor:{value:new C("#ff8cc2")},uGoldColor:{value:new C("#f5cfa0")},uTipColor:{value:new C("#fff5fa")}},g=new K({uniforms:m,transparent:!0,depthWrite:!1,blending:J,vertexShader:`
      uniform float uTime;
      uniform float uPixelRatio;
      uniform float uProgress;
      uniform vec3 uWeights;
      uniform float uNebula;

      attribute vec3 aStarPos;
      attribute vec3 aArmillaryPos;
      attribute vec4 aRandom;

      varying float vAlpha;
      varying float vSpark;
      varying float vRing;

      vec3 rotY(vec3 p, float a) {
        float c = cos(a);
        float s = sin(a);
        return vec3(p.x * c - p.z * s, p.y, p.x * s + p.z * c);
      }

      void main() {
        vec3 basePos = position * uWeights.x + aStarPos * uWeights.y + aArmillaryPos * uWeights.z;
        vec3 centered = basePos - vec3(0.0, 3.58, 0.0);

        float ringType = aRandom.w;
        float spin = ringType < 0.5
          ? mix(sin(uTime * 0.75) * 0.36, uTime * 0.45, uWeights.z)
          : (ringType < 1.5 ? uTime * 0.65 : -uTime * 0.48);

        vec3 spun = rotY(centered, spin);
        vec3 pos = spun * (0.3 + 0.7 * uProgress) + vec3(0.0, 3.58 + (1.0 - uProgress) * 0.35, 0.0);

        if (uNebula > 0.001) {
          pos.y += uNebula * 1.25;
          pos.xz *= (1.0 + uNebula * 2.5);
        }

        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mvPosition;

        float twinkle = 0.72 + 0.28 * sin(uTime * 3.8 + aRandom.y);
        float size = aRandom.x * 13.5 * uProgress * twinkle;
        gl_PointSize = clamp(size * uPixelRatio / max(-mvPosition.z, 1.5), 0.0, 34.0);

        vAlpha = uProgress * twinkle * (ringType < 0.5 ? 0.52 : 0.45);
        vSpark = aRandom.z;
        vRing = ringType;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform vec3 uGoldColor;
      uniform vec3 uTipColor;

      varying float vAlpha;
      varying float vSpark;
      varying float vRing;

      void main() {
        if (vAlpha <= 0.006) discard;
        vec2 uv = gl_PointCoord - 0.5;
        float d = length(uv);
        if (d > 0.5) discard;

        float core = exp(-d * d * 18.0);
        float ax = abs(uv.x);
        float ay = abs(uv.y);
        float star = exp(-ax * 26.0) * exp(-ay * 5.5) + exp(-ay * 26.0) * exp(-ax * 5.5);
        float shape = mix(core, max(core, star * 0.95), vSpark);

        vec3 base = vRing > 0.5 ? uGoldColor : uColor;
        vec3 col = mix(base, uTipColor, 0.38 + 0.5 * vSpark);
        gl_FragColor = vec4(col, shape * vAlpha);
      }
    `}),M=new tt(l,g);return M.frustumCulled=!1,{points:M,uniforms:m,dispose(){l.dispose(),g.dispose()}}}function si(a){const t=a?9e3:18e3,e=new Float32Array(t*3),i=new Float32Array(t*4),o=Math.floor(t*.58),s=Math.floor(t*.27);for(let f=0;f<t;f++){const T=f*3,u=f*4;if(f<o){const b=f%5,P=.5+Math.pow(Math.random(),.72)*4.6,_=b*(Math.PI*2/5)+P*.72+(Math.random()-.5)*1.15;e[T]=Math.cos(_)*P,e[T+1]=-3.32+(Math.random()-.5)*.08,e[T+2]=Math.sin(_)*P,i[u]=.5+Math.random()*1,i[u+1]=Math.random()*Math.PI*2,i[u+2]=Math.max(0,1-P/5.2),i[u+3]=0}else if(f<o+s){const b=Math.pow(Math.random(),1.25),P=Math.random()*Math.PI*2,_=(2.42*Math.pow(1-b,.87)+.05)*(.45+.55*Math.random());e[T]=Math.cos(P)*_,e[T+1]=-3.38-b*1.85,e[T+2]=Math.sin(P)*_,i[u]=.55+Math.random()*.9,i[u+1]=Math.random()*Math.PI*2,i[u+2]=(1-b)*.65,i[u+3]=1}else{const b=f%3,P=b===0?1.55:b===1?2.55:3.65,_=f%12===0,L=Math.random()*Math.PI*2,E=P+(_?(Math.random()-.5)*.14:(Math.random()-.5)*.03);e[T]=Math.cos(L)*E,e[T+1]=-3.31,e[T+2]=Math.sin(L)*E,i[u]=_?1.25:.72,i[u+1]=Math.random()*Math.PI*2,i[u+2]=b===1?-1:1,i[u+3]=2}}const n=new q;n.setAttribute("position",new R(e,3)),n.setAttribute("aRandom",new R(i,4));const r={uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uFloorReveal:{value:0},uColor:{value:new C("#ed92bd")},uGoldColor:{value:new C("#f5cfa0")},uTipColor:{value:new C("#fff5fa")},uAuroraColor:{value:new C("#9c3e78")}},l=new K({uniforms:r,transparent:!0,depthWrite:!1,blending:J,vertexShader:`
      uniform float uTime;
      uniform float uPixelRatio;
      uniform float uFloorReveal;

      attribute vec4 aRandom;
      varying float vAlpha;
      varying float vMix;
      varying float vType;

      void main() {
        float type = aRandom.w;
        float spin = type > 1.5
          ? uTime * 0.09 * aRandom.z
          : (type > 0.5 ? uTime * 0.14 : uTime * 0.11);

        float c = cos(spin);
        float s = sin(spin);
        vec3 pos = vec3(position.x * c - position.z * s, position.y, position.x * s + position.z * c);

        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mvPosition;

        float twinkle = 0.65 + 0.35 * sin(uTime * 2.4 + aRandom.y);
        float size = aRandom.x * (type > 1.5 ? 11.5 : 10.5) * uFloorReveal;
        gl_PointSize = clamp(size * uPixelRatio / max(-mvPosition.z, 1.5), 0.0, 22.0);

        float baseAlpha = type > 1.5 ? 0.36 : (type > 0.5 ? 0.14 * aRandom.z : (0.12 + 0.32 * aRandom.z));
        vAlpha = uFloorReveal * baseAlpha * twinkle;
        vMix = type > 1.5 ? 1.0 : aRandom.z;
        vType = type;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform vec3 uGoldColor;
      uniform vec3 uTipColor;

      varying float vAlpha;
      varying float vMix;
      varying float vType;

      void main() {
        if (vAlpha <= 0.005) discard;
        vec2 uv = gl_PointCoord - 0.5;
        float d = length(uv);
        if (d > 0.5) discard;
        float glow = exp(-d * d * 16.0);
        vec3 col = vType > 1.5 ? mix(uGoldColor, uTipColor, 0.35) : mix(uColor, uTipColor, vMix * 0.45);
        gl_FragColor = vec4(col, glow * vAlpha);
      }
    `}),m=new tt(n,l);m.frustumCulled=!1;const g=a?3200:6e3,M=new Float32Array(g*3),v=new Float32Array(g*4),h=Math.floor(g*.36);for(let f=0;f<g;f++){const T=f*3,u=f*4;if(f<h){const b=f/h,P=(b-.5)*24,_=-9.5+Math.sin(b*Math.PI*3)*2.4+(Math.random()-.5)*1.4,L=2.6+Math.pow(Math.random(),.7)*5.2+Math.cos(b*Math.PI*2)*.8;M[T]=P,M[T+1]=L,M[T+2]=_,v[u]=2.2+Math.random()*2.4,v[u+1]=b*Math.PI*6,v[u+2]=-1,v[u+3]=Math.random()}else{M[T]=(Math.random()-.5)*28,M[T+1]=(Math.random()-.5)*17,M[T+2]=(Math.random()-.5)*22-1.5;const b=Math.random()<.12;v[u]=b?2.4+Math.random()*1.8:.45+Math.random()*1.15,v[u+1]=Math.random()*Math.PI*2,v[u+2]=Math.random()<.62?.18+Math.random()*.52:0,v[u+3]=b?1:Math.random()*.8}}const y=new q;y.setAttribute("position",new R(M,3)),y.setAttribute("aRandom",new R(v,4));const d={uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uFloorReveal:{value:1},uColor:{value:new C("#ed92bd")},uGoldColor:{value:new C("#f5cfa0")},uTipColor:{value:new C("#ffffff")},uAuroraColor:{value:new C("#9c3e78")}},w=new K({uniforms:d,transparent:!0,depthWrite:!1,blending:J,vertexShader:`
      uniform float uTime;
      uniform float uPixelRatio;

      attribute vec4 aRandom;
      varying float vAlpha;
      varying float vTint;
      varying float vIsAurora;

      void main() {
        vec3 pos = position;
        float speed = aRandom.z;
        float isAurora = speed < -0.5 ? 1.0 : 0.0;

        if (isAurora > 0.5) {
          pos.y += sin(uTime * 0.45 + aRandom.y) * 0.55;
          pos.z += cos(uTime * 0.35 + aRandom.y) * 0.45;
        } else if (speed > 0.01) {
          pos.y = mod(pos.y - uTime * speed + 8.5, 17.0) - 8.5;
          pos.x += sin(uTime * 0.45 + aRandom.y) * 0.42;
        }

        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mvPosition;

        float twinkle = 0.5 + 0.5 * sin(uTime * (1.4 + aRandom.x * 0.5) + aRandom.y);
        float size = isAurora > 0.5 ? aRandom.x * 26.0 : aRandom.x * (speed > 0.01 ? 13.0 : 8.5);
        gl_PointSize = clamp(size * uPixelRatio / max(-mvPosition.z, 2.0), 0.8, 56.0);

        vAlpha = isAurora > 0.5
          ? (0.045 + 0.035 * twinkle)
          : (speed > 0.01 ? (aRandom.w > 0.9 ? 0.24 : 0.48) : 0.32) * twinkle;
        vTint = aRandom.w;
        vIsAurora = isAurora;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform vec3 uTipColor;
      uniform vec3 uAuroraColor;

      varying float vAlpha;
      varying float vTint;
      varying float vIsAurora;

      void main() {
        vec2 uv = gl_PointCoord - 0.5;
        float d = length(uv);
        if (d > 0.5) discard;
        float glow = exp(-d * d * (vIsAurora > 0.5 ? 7.0 : 18.0));
        vec3 col = vIsAurora > 0.5
          ? mix(uAuroraColor, uColor, vTint)
          : mix(uColor, uTipColor, 0.5 + 0.5 * vTint);
        gl_FragColor = vec4(col, glow * vAlpha);
      }
    `}),p=new tt(y,w);return p.frustumCulled=!1,{floorPoints:m,snowPoints:p,floorUniforms:r,snowUniforms:d,dispose(){n.dispose(),l.dispose(),y.dispose(),w.dispose()}}}function oi(){const i=new Float32Array(18e3),o=new Float32Array(6e3),s=new Float32Array(6e3*3),n=new Float32Array(6e3*3),r=new Float32Array(6e3*4);for(let d=0;d<4;d++)for(let w=0;w<1500;w++){const p=d*1500+w,f=p*3,T=p*4;o[p]=d;const u=w/1500*Math.PI*2+(Math.random()-.5)*.45,b=.25+Math.pow(Math.random(),.6)*1.45;s[f]=Math.cos(u)*b,s[f+1]=(Math.random()-.4)*1.15,s[f+2]=Math.sin(u)*b;const P=1.25+Math.pow(Math.random(),.75)*2.55,_=.85+Math.random()*2.35;n[f]=Math.cos(u)*P,n[f+1]=_,n[f+2]=Math.sin(u)*P,r[T]=1.05+Math.random()*1.55,r[T+1]=Math.random()*Math.PI*2,r[T+2]=2.45+Math.random()*1.45,r[T+3]=Math.random()}const l=new q;l.setAttribute("position",new R(i,3)),l.setAttribute("aSlot",new R(o,1)),l.setAttribute("aStartOffset",new R(s,3)),l.setAttribute("aLaunchVel",new R(n,3)),l.setAttribute("aMeta",new R(r,4));const m=[new A(0,-100,0),new A(0,-100,0),new A(0,-100,0),new A(0,-100,0)],g=[99,99,99,99],M={uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uBurstOrigins:{value:m},uBurstTimes:{value:g},uAccentColor:{value:new C("#f4a8ca")},uGoldColor:{value:new C("#f5cfa0")},uTipColor:{value:new C("#ffffff")}},v=new K({uniforms:M,transparent:!0,depthWrite:!1,blending:J,vertexShader:`
      uniform float uTime;
      uniform float uPixelRatio;
      uniform vec3 uBurstOrigins[4];
      uniform float uBurstTimes[4];

      attribute float aSlot;
      attribute vec3 aStartOffset;
      attribute vec3 aLaunchVel;
      attribute vec4 aMeta;

      varying float vAlpha;
      varying float vMix;
      varying float vTwinkle;

      void main() {
        int slot = int(aSlot + 0.5);
        float age = 99.0;
        vec3 origin = vec3(0.0, -100.0, 0.0);
        if (slot == 0) { age = uBurstTimes[0]; origin = uBurstOrigins[0]; }
        else if (slot == 1) { age = uBurstTimes[1]; origin = uBurstOrigins[1]; }
        else if (slot == 2) { age = uBurstTimes[2]; origin = uBurstOrigins[2]; }
        else { age = uBurstTimes[3]; origin = uBurstOrigins[3]; }

        if (age > 4.6 || age < 0.0) {
          gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
          gl_PointSize = 0.0;
          vAlpha = 0.0;
          return;
        }

        float sizeRand = aMeta.x;
        float phase = aMeta.y;
        float gravity = aMeta.z;
        float colorMix = aMeta.w;

        // Air-drag damped horizontal expansion + graceful gravity waterfall cascade
        float tDrag = (1.0 - exp(-age * 1.15)) / 1.15;
        vec3 pos = origin + aStartOffset * (0.4 + 0.6 * min(1.0, age * 3.0));
        pos.x += aLaunchVel.x * tDrag + sin(age * 3.4 + phase) * 0.16 * age;
        pos.z += aLaunchVel.z * tDrag + cos(age * 3.1 + phase) * 0.16 * age;
        pos.y += aLaunchVel.y * age - 0.5 * gravity * age * age;

        // Soft ice floor skim & bounce at y = -3.32
        if (pos.y < -3.32) {
          float over = -3.32 - pos.y;
          pos.y = -3.32 + abs(sin(over * 2.2)) * 0.28 * exp(-over * 0.9);
          pos.xz += normalize(aLaunchVel.xz + vec2(0.001)) * over * 0.45;
        }

        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mvPosition;

        float fadeIn = smoothstep(0.0, 0.14, age);
        float fadeOut = 1.0 - smoothstep(2.6, 4.5, age);
        float twinkle = 0.55 + 0.45 * sin(uTime * 11.0 + phase * 3.0);

        float size = sizeRand * (20.0 + 8.0 * twinkle) * fadeIn * (0.4 + 0.6 * fadeOut);
        gl_PointSize = clamp(size * uPixelRatio / max(-mvPosition.z, 1.5), 0.0, 42.0);

        vAlpha = fadeIn * fadeOut * (0.68 + 0.32 * twinkle);
        vMix = colorMix;
        vTwinkle = twinkle;
      }
    `,fragmentShader:`
      uniform vec3 uAccentColor;
      uniform vec3 uGoldColor;
      uniform vec3 uTipColor;

      varying float vAlpha;
      varying float vMix;
      varying float vTwinkle;

      void main() {
        if (vAlpha <= 0.01) discard;
        vec2 uv = gl_PointCoord - 0.5;
        float d = length(uv);
        if (d > 0.5) discard;

        // Crisp 4-pointed diamond star + bright pinprick core
        float core = exp(-d * d * 36.0);
        float ax = abs(uv.x);
        float ay = abs(uv.y);
        float rays = exp(-ax * 30.0) * exp(-ay * 4.5) + exp(-ay * 30.0) * exp(-ax * 4.5);
        float shape = max(core, rays * 1.15);

        vec3 col = vMix < 0.4 ? uGoldColor : (vMix < 0.78 ? uAccentColor : uTipColor);
        col = mix(col, uTipColor, core * 0.75 + vTwinkle * 0.2);

        gl_FragColor = vec4(col, shape * vAlpha);
      }
    `}),h=new tt(l,v);h.frustumCulled=!1;let y=0;return{points:h,uniforms:M,trigger(d){m[y].set(d.x*.35,mt.clamp(d.y,-2,2.8),d.z*.35),g[y]=0,y=(y+1)%4},update(d,w){M.uTime.value=w;for(let p=0;p<4;p++)g[p]<10&&(g[p]+=d)},dispose(){l.dispose(),v.dispose()}}}function ai(){const a=new nt,t=900,e=new Float32Array(t*3),i=new Float32Array(t),o=new Float32Array(t*3);for(let u=0;u<t;u++){const b=u*3,P=u/(t-1);i[u]=P;const _=P*5.2*Math.PI*2,L=2.6*(1-P*.88)+.12,E=-3.1+P*6.65;e[b]=Math.cos(_)*L,e[b+1]=E,e[b+2]=Math.sin(_)*L,o[b]=(Math.random()-.5)*.14,o[b+1]=(Math.random()-.5)*.14,o[b+2]=.7+Math.random()*1.4}const s=new q;s.setAttribute("position",new R(e,3)),s.setAttribute("aProgress",new R(i,1)),s.setAttribute("aJitter",new R(o,3));const n={uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uWishAge:{value:99},uGoldColor:{value:new C("#f5cfa0")},uTipColor:{value:new C("#ffffff")}},r=new K({uniforms:n,transparent:!0,depthWrite:!1,blending:J,vertexShader:`
      uniform float uPixelRatio;
      uniform float uWishAge;

      attribute float aProgress;
      attribute vec3 aJitter;

      varying float vAlpha;
      varying float vHead;

      void main() {
        float head = uWishAge / 2.8;
        if (uWishAge > 4.2 || head < aProgress) {
          gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
          gl_PointSize = 0.0;
          vAlpha = 0.0;
          return;
        }
        float age = head - aProgress;
        float tail = exp(-age * 4.2) * (1.0 - smoothstep(2.8, 4.1, uWishAge));
        vec3 pos = position + vec3(aJitter.x, aJitter.y - age * 0.25, aJitter.x * 0.5);

        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mvPosition;

        float isHead = exp(-age * 16.0);
        float size = aJitter.z * (16.0 + isHead * 22.0) * tail;
        gl_PointSize = clamp(size * uPixelRatio / max(-mvPosition.z, 1.5), 0.0, 48.0);

        vAlpha = tail * 0.92;
        vHead = isHead;
      }
    `,fragmentShader:`
      uniform vec3 uGoldColor;
      uniform vec3 uTipColor;
      varying float vAlpha;
      varying float vHead;
      void main() {
        if (vAlpha <= 0.01) discard;
        vec2 uv = gl_PointCoord - 0.5;
        float d = length(uv);
        if (d > 0.5) discard;
        float glow = exp(-d * d * 20.0);
        vec3 col = mix(uGoldColor, uTipColor, 0.35 + vHead * 0.65);
        gl_FragColor = vec4(col, glow * vAlpha);
      }
    `}),l=new tt(s,r);l.frustumCulled=!1,a.add(l);const m=240,g=new Float32Array(m*3),M=new Float32Array(m);M.fill(-99);const v=new q,h=new R(g,3),y=new R(M,1);v.setAttribute("position",h),v.setAttribute("aBorn",y);const d={uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uGoldColor:{value:new C("#f5cfa0")},uTipColor:{value:new C("#ffffff")}},w=new K({uniforms:d,transparent:!0,depthWrite:!1,blending:J,vertexShader:`
      uniform float uTime;
      uniform float uPixelRatio;
      attribute float aBorn;
      varying float vAlpha;
      void main() {
        float age = uTime - aBorn;
        if (age < 0.0 || age > 1.1) {
          gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
          gl_PointSize = 0.0;
          vAlpha = 0.0;
          return;
        }
        vec3 pos = position + vec3(0.0, age * 0.32, 0.0);
        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        float life = 1.0 - age / 1.1;
        gl_PointSize = clamp((16.0 * life) * uPixelRatio / max(-mvPosition.z, 1.5), 0.0, 28.0);
        vAlpha = life * 0.78;
      }
    `,fragmentShader:`
      uniform vec3 uGoldColor;
      uniform vec3 uTipColor;
      varying float vAlpha;
      void main() {
        if (vAlpha <= 0.01) discard;
        vec2 uv = gl_PointCoord - 0.5;
        float d = length(uv);
        if (d > 0.5) discard;
        float glow = exp(-d * d * 22.0);
        gl_FragColor = vec4(mix(uGoldColor, uTipColor, 0.45), glow * vAlpha);
      }
    `}),p=new tt(v,w);p.frustumCulled=!1,a.add(p);let f=0,T=0;return{group:a,launchWish(){n.uWishAge.value=0},emitTrail(u){for(let b=0;b<2;b++){const P=f*3;g[P]=u.x+(Math.random()-.5)*.14,g[P+1]=u.y+(Math.random()-.5)*.14,g[P+2]=u.z+(Math.random()-.5)*.14,M[f]=T,f=(f+1)%m}h.needsUpdate=!0,y.needsUpdate=!0},update(u,b,P,_){T=b,n.uWishAge.value<10&&(n.uWishAge.value+=u),n.uGoldColor.value.copy(P),n.uTipColor.value.copy(_),d.uTime.value=b,d.uGoldColor.value.copy(P),d.uTipColor.value.copy(_)},dispose(){s.dispose(),r.dispose(),v.dispose(),w.dispose()}}}class ni{constructor(t,e,i,o={}){c(this,"renderer");c(this,"scene");c(this,"camera");c(this,"controls");c(this,"composer");c(this,"bloomPass");c(this,"treeGroup");c(this,"giftRig");c(this,"treeSystem");c(this,"ribbonSystem");c(this,"cometSystem");c(this,"topperSystem");c(this,"ambientSystems");c(this,"waterfallSystem");c(this,"wishTrailSystem");c(this,"hitMesh");c(this,"raycaster",new pe);c(this,"pointerPlane",new Wt(new A(0,0,1),0));c(this,"pointerWorld",new A);c(this,"pointerDownPos",new G);c(this,"pointerDownTime",0);c(this,"pointerStrength",0);c(this,"currentBg",new C(U.rose.bg));c(this,"targetBg",new C(U.rose.bg));c(this,"currentCore",new C(U.rose.core));c(this,"targetCore",new C(U.rose.core));c(this,"currentMid",new C(U.rose.mid));c(this,"targetMid",new C(U.rose.mid));c(this,"currentTip",new C(U.rose.tip));c(this,"targetTip",new C(U.rose.tip));c(this,"currentRibbon",new C(U.rose.ribbon));c(this,"targetRibbon",new C(U.rose.ribbon));c(this,"currentTopper",new C(U.rose.topper));c(this,"targetTopper",new C(U.rose.topper));c(this,"currentGold",new C(U.rose.gold));c(this,"targetGold",new C(U.rose.gold));c(this,"currentAurora",new C(U.rose.aurora));c(this,"targetAurora",new C(U.rose.aurora));c(this,"currentGiftRibbon",new C(U.rose.giftRibbon));c(this,"targetGiftRibbon",new C(U.rose.giftRibbon));c(this,"rippleTimer",999);c(this,"hasTriggeredOrbit",!1);c(this,"callbacks");c(this,"isMobileViewport");c(this,"currentDensity");c(this,"cameraPreset","panoramic");c(this,"cameraAnimActive",!1);c(this,"camGoalPos",new A);c(this,"camGoalTarget",new A);c(this,"disposed",!1);c(this,"handlePointerMove",t=>{this.updateRayFromEvent(t);const e=new A;this.camera.getWorldDirection(e),this.pointerPlane.setFromNormalAndCoplanarPoint(e,new A(0,0,0)),this.raycaster.ray.intersectPlane(this.pointerPlane,this.pointerWorld)&&(this.pointerStrength=1,this.wishTrailSystem.emitTrail(this.pointerWorld))});c(this,"handlePointerLeave",()=>{this.pointerStrength=0});c(this,"handlePointerDown",t=>{this.pointerDownPos.set(t.clientX,t.clientY),this.pointerDownTime=performance.now()});c(this,"handlePointerUp",t=>{var r,l,m,g;const e=t.clientX-this.pointerDownPos.x,i=t.clientY-this.pointerDownPos.y,o=performance.now()-this.pointerDownTime;if(Math.hypot(e,i)>8||o>450)return;if(this.updateRayFromEvent(t),this.raycaster.intersectObject(this.giftRig.group,!0).length>0){this.triggerWaterfall(new A(0,-1.5,0)),(l=(r=this.callbacks).onGiftClick)==null||l.call(r);return}const n=this.raycaster.intersectObject(this.hitMesh,!1);n.length>0&&(this.triggerWaterfall(n[0].point),(g=(m=this.callbacks).onTreeWaterfall)==null||g.call(m))});c(this,"handleResize",()=>{if(this.disposed)return;const t=window.innerWidth,e=window.innerHeight;this.isMobileViewport=t<768;const i=Math.min(window.devicePixelRatio||1,2);this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.applyResponsiveCamera(t,e,!0),this.renderer.setPixelRatio(i),this.renderer.setSize(t,e,!1),this.composer.setSize(t,e),this.bloomPass.setSize(t,e),this.treeSystem.uniforms.uPixelRatio.value=i,this.ribbonSystem.uniforms.uPixelRatio.value=i,this.cometSystem.uniforms.uPixelRatio.value=i,this.topperSystem.uniforms.uPixelRatio.value=i,this.ambientSystems.floorUniforms.uPixelRatio.value=i,this.ambientSystems.snowUniforms.uPixelRatio.value=i,this.waterfallSystem.uniforms.uPixelRatio.value=i});this.callbacks=o,this.currentDensity=i;const s=window.innerWidth,n=window.innerHeight;this.isMobileViewport=s<768,this.renderer=new me({canvas:t,antialias:!0,powerPreference:"high-performance",alpha:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(s,n,!1),this.renderer.toneMapping=jt,this.renderer.toneMappingExposure=1.02,this.scene=new fe,this.scene.background=this.currentBg,this.camera=new ge(44,s/n,.1,80),this.controls=new Ee(this.camera,t),this.controls.enableDamping=!0,this.controls.dampingFactor=.055,this.controls.enablePan=!1,this.controls.minDistance=4.2,this.controls.maxDistance=24,this.controls.minPolarAngle=Math.PI*.14,this.controls.maxPolarAngle=Math.PI*.62,this.applyResponsiveCamera(s,n,!0),this.controls.autoRotate=!1,this.controls.autoRotateSpeed=.42,this.controls.addEventListener("start",()=>{var v,h;this.cameraAnimActive=!1,this.hasTriggeredOrbit||(this.hasTriggeredOrbit=!0,(h=(v=this.callbacks).onFirstOrbit)==null||h.call(v))});const r=new ve("#f7dce8",.9),l=new Lt("#fff2f8",1.45);l.position.set(3.5,6,5.5);const m=new Lt("#f4a8ca",.85);m.position.set(-4,2,-4.5),this.scene.add(r,l,m),this.composer=new Ye(this.renderer),this.composer.addPass(new Ke(this.scene,this.camera)),this.bloomPass=new ht(new G(s,n),.66,.56,.29),this.composer.addPass(this.bloomPass),this.composer.addPass(new Qe),this.treeGroup=new nt,this.scene.add(this.treeGroup),this.giftRig=qe(),this.treeGroup.add(this.giftRig.group),this.treeSystem=Gt(this.getTreeCount(i)),this.ribbonSystem=ti(this.isMobileViewport),this.cometSystem=ei(),this.topperSystem=ii(),this.ambientSystems=si(this.isMobileViewport),this.waterfallSystem=oi(),this.wishTrailSystem=ai(),this.treeGroup.add(this.treeSystem.points,this.ribbonSystem.points,this.cometSystem.group,this.topperSystem.points,this.ambientSystems.floorPoints,this.waterfallSystem.points,this.wishTrailSystem.group),this.scene.add(this.ambientSystems.snowPoints);const g=new be(2.65,6.95,16,1),M=new Tt({visible:!1});this.hitMesh=new Q(g,M),this.hitMesh.position.y=.05,this.treeGroup.add(this.hitMesh),this.setTheme(e,!0),t.addEventListener("pointerdown",this.handlePointerDown),t.addEventListener("pointermove",this.handlePointerMove),t.addEventListener("pointerleave",this.handlePointerLeave),t.addEventListener("pointerup",this.handlePointerUp),window.addEventListener("resize",this.handleResize)}getTreeCount(t){return this.isMobileViewport?t==="ultra"?48e3:28e3:t==="ultra"?96e3:48e3}setDensity(t){t!==this.currentDensity&&(this.currentDensity=t,this.treeGroup.remove(this.treeSystem.points),this.treeSystem.dispose(),this.treeSystem=Gt(this.getTreeCount(t)),this.treeGroup.add(this.treeSystem.points))}applyResponsiveCamera(t,e,i){const o=t/Math.max(e,1);if(o<.85){const s=Math.min(21.5,11.2/Math.max(o*1.15,.52));this.camGoalTarget.set(0,-.55,0),this.camGoalPos.set(0,.55,s)}else this.camGoalTarget.set(0,-.1,0),this.camGoalPos.set(0,.35,10.6);i&&(this.controls.target.copy(this.camGoalTarget),this.camera.position.copy(this.camGoalPos))}cycleCameraPreset(){const t=["panoramic","upward","crown"];this.cameraPreset=t[(t.indexOf(this.cameraPreset)+1)%t.length];const i=window.innerWidth/Math.max(window.innerHeight,1)<.85?1.45:1;return this.cameraPreset==="panoramic"?this.applyResponsiveCamera(window.innerWidth,window.innerHeight,!1):this.cameraPreset==="upward"?(this.camGoalTarget.set(0,.65,0),this.camGoalPos.set(1.8*i,-2.1,8.6*i)):(this.camGoalTarget.set(0,2.75,0),this.camGoalPos.set(-1.4*i,3.6,5.4*i)),this.cameraAnimActive=!0,this.cameraPreset}setTheme(t,e=!1){const i=U[t];this.targetBg.set(i.bg),this.targetCore.set(i.core),this.targetMid.set(i.mid),this.targetTip.set(i.tip),this.targetRibbon.set(i.ribbon),this.targetTopper.set(i.topper),this.targetGold.set(i.gold),this.targetAurora.set(i.aurora),this.targetGiftRibbon.set(i.giftRibbon),e&&(this.currentBg.copy(this.targetBg),this.currentCore.copy(this.targetCore),this.currentMid.copy(this.targetMid),this.currentTip.copy(this.targetTip),this.currentRibbon.copy(this.targetRibbon),this.currentTopper.copy(this.targetTopper),this.currentGold.copy(this.targetGold),this.currentAurora.copy(this.targetAurora),this.currentGiftRibbon.copy(this.targetGiftRibbon))}triggerRipple(t=new A(0,.2,0)){this.treeSystem.uniforms.uRippleOrigin.value.copy(t),this.rippleTimer=0}triggerWaterfall(t=new A(0,.85,0)){this.waterfallSystem.trigger(t),this.triggerRipple(t)}launchWish(){this.wishTrailSystem.launchWish()}update(t,e,i=0){if(this.disposed)return;const o=1-Math.exp(-t*7.2);this.currentBg.lerp(this.targetBg,o),this.currentCore.lerp(this.targetCore,o),this.currentMid.lerp(this.targetMid,o),this.currentTip.lerp(this.targetTip,o),this.currentRibbon.lerp(this.targetRibbon,o),this.currentTopper.lerp(this.targetTopper,o),this.currentGold.lerp(this.targetGold,o),this.currentAurora.lerp(this.targetAurora,o),this.currentGiftRibbon.lerp(this.targetGiftRibbon,o),this.rippleTimer+=t,this.pointerStrength=Math.max(0,this.pointerStrength-t*2.2);const s=e.elapsed;if(this.cameraAnimActive){const h=1-Math.exp(-t*4.2);this.camera.position.lerp(this.camGoalPos,h),this.controls.target.lerp(this.camGoalTarget,h),this.camera.position.distanceTo(this.camGoalPos)<.04&&(this.cameraAnimActive=!1)}this.controls.autoRotate=e.isComplete&&!this.hasTriggeredOrbit&&!this.cameraAnimActive,this.controls.update(),this.giftRig.update(s,e.giftOpen,e.giftPresence,this.currentGiftRibbon);const n=Math.min(1,e.scatter*1.35);this.cometSystem.uniforms.uTime.value=s,this.cometSystem.updateHead(e.spiral,n,this.currentRibbon);const r=this.treeSystem.uniforms;r.uTime.value=s,r.uScatter.value=e.scatter,r.uGather.value=e.gather,r.uTreeForm.value=e.treeForm,r.uNebula.value=e.nebulaMix,r.uCoreColor.value.copy(this.currentCore),r.uMidColor.value.copy(this.currentMid),r.uTipColor.value.copy(this.currentTip),r.uRippleTime.value=this.rippleTimer,r.uPointerPos.value.copy(this.pointerWorld),r.uPointerStrength.value=this.pointerStrength,r.uBeatPulse.value=i;const l=this.ribbonSystem.uniforms;l.uTime.value=s,l.uProgress.value=e.ribbon,l.uNebula.value=e.nebulaMix,l.uColor.value.copy(this.currentRibbon),l.uGoldColor.value.copy(this.currentGold),l.uTipColor.value.copy(this.currentTip);const m=this.topperSystem.uniforms;m.uTime.value=s,m.uProgress.value=e.topper,m.uWeights.value.set(e.topperWeights[0],e.topperWeights[1],e.topperWeights[2]),m.uNebula.value=e.nebulaMix,m.uColor.value.copy(this.currentTopper),m.uGoldColor.value.copy(this.currentGold),m.uTipColor.value.copy(this.currentTip);const g=this.ambientSystems.floorUniforms;g.uTime.value=s,g.uFloorReveal.value=Math.min(1,e.treeForm*1.15)*(1-e.nebulaMix*.7),g.uColor.value.copy(this.currentMid),g.uGoldColor.value.copy(this.currentGold),g.uTipColor.value.copy(this.currentTip);const M=this.ambientSystems.snowUniforms;M.uTime.value=s,M.uColor.value.copy(this.currentMid),M.uTipColor.value.copy(this.currentTip),M.uAuroraColor.value.copy(this.currentAurora);const v=this.waterfallSystem.uniforms;v.uAccentColor.value.copy(this.currentMid),v.uGoldColor.value.copy(this.currentGold),v.uTipColor.value.copy(this.currentTip),this.waterfallSystem.update(t,s),this.wishTrailSystem.update(t,s,this.currentGold,this.currentTip),this.composer.render()}updateRayFromEvent(t){const e=this.renderer.domElement.getBoundingClientRect(),i=new G((t.clientX-e.left)/e.width*2-1,-((t.clientY-e.top)/e.height)*2+1);this.raycaster.setFromCamera(i,this.camera)}dispose(){this.disposed=!0;const t=this.renderer.domElement;t.removeEventListener("pointerdown",this.handlePointerDown),t.removeEventListener("pointermove",this.handlePointerMove),t.removeEventListener("pointerleave",this.handlePointerLeave),t.removeEventListener("pointerup",this.handlePointerUp),window.removeEventListener("resize",this.handleResize),this.controls.dispose(),this.giftRig.dispose(),this.treeSystem.dispose(),this.ribbonSystem.dispose(),this.cometSystem.dispose(),this.topperSystem.dispose(),this.ambientSystems.dispose(),this.waterfallSystem.dispose(),this.wishTrailSystem.dispose(),this.hitMesh.geometry.dispose(),this.hitMesh.material.dispose(),this.composer.dispose(),this.renderer.dispose()}}function _t(a){return a<0?0:a>1?1:a}function gt(a){const t=_t(a);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}function rt(a){const t=_t(a);return 1-Math.pow(1-t,3)}function zt(a){const t=_t(a);return 1-Math.pow(1-t,5)}function X(a,t,e){return a<=t?0:a>=e?1:(a-t)/(e-t)}const at=17.5,ri={unbox:1.6,gather:8.4,ribbon:12.2,blessing:at};function li(a,t,e){const i=(a.trim()||"Merry Christmas").slice(0,24).replace(/"/g,'\\"');return[{lineNumber:1,text:"// Winter Solstice · 2026",startSec:.15,endSec:.7},{lineNumber:2,text:`const tree = new Pine({ grains: ${e==="balanced"?48e3:96e3} });`,startSec:.72,endSec:1.45},{lineNumber:3,text:"",startSec:1.45,endSec:1.5},{lineNumber:4,text:'const light = gift.unseal("XII·XXV");',startSec:1.6,endSec:2.5},{lineNumber:5,text:"await light.spiral({ flares: true });",startSec:2.9,endSec:3.9},{lineNumber:6,text:"const dust = light.scatter();",startSec:5.35,endSec:6.35},{lineNumber:7,text:"await dust.curlSwirlInto(tree);",startSec:7.05,endSec:8.1},{lineNumber:8,text:"",startSec:8.1,endSec:8.15},{lineNumber:9,text:"tree.formFrom(dust);",startSec:8.2,endSec:9.2},{lineNumber:10,text:"",startSec:9.2,endSec:9.25},{lineNumber:11,text:"await dust.braid(silkStream, shimmer);",startSec:11.15,endSec:12.3},{lineNumber:12,text:`tree.crown = ${t==="star"?"astrolabe(star)":t==="armillary"?"astrolabe(sphere)":"astrolabe(heart)"};`,startSec:13.35,endSec:14.3},{lineNumber:13,text:`write("${i}");`,startSec:15,endSec:16.2}]}function Ut(a){return a==="star"?[0,1,0]:a==="armillary"?[0,0,1]:[1,0,0]}class ci{constructor(t,e=!1){c(this,"elapsed",0);c(this,"nebulaMix",0);c(this,"nebulaTarget",0);c(this,"topperWeights");c(this,"topperTarget");c(this,"reducedMotion");c(this,"unsealedManually",!1);this.reducedMotion=e,this.topperWeights=Ut(t),this.topperTarget=[...this.topperWeights],e&&(this.elapsed=at,this.unsealedManually=!0)}replay(){this.nebulaTarget=0,this.unsealedManually=!1,this.elapsed=this.reducedMotion?at:0}unsealNow(){this.unsealedManually=!0,this.elapsed<1.65&&(this.elapsed=1.65)}jumpToChapter(t){this.nebulaTarget=0,this.unsealedManually=!0,this.elapsed=ri[t]}jumpToEnd(){this.unsealedManually=!0,this.elapsed=Math.max(this.elapsed,at)}setNebulaScattered(t){this.nebulaTarget=t?1:0,t&&this.jumpToEnd()}isNebulaScattered(){return this.nebulaTarget>.5}setTopper(t){this.topperTarget=Ut(t)}update(t){const e=Math.min(Math.max(t,0),.1);this.elapsed+=e;const i=1-Math.exp(-e*3.8);this.nebulaMix+=(this.nebulaTarget-this.nebulaMix)*i;const o=1-Math.exp(-e*5.2);for(let f=0;f<3;f++)this.topperWeights[f]+=(this.topperTarget[f]-this.topperWeights[f])*o;const s=this.elapsed,n=rt(X(s,1.6,2.7)),r=gt(X(s,7.6,9.2)),l=n*(1-.72*r),m=gt(X(s,2.9,5.4)),g=zt(X(s,5.4,7.1)),M=gt(X(s,7.1,10.6)),v=rt(X(s,7.4,11.2)),h=gt(X(s,11.2,13.4)),y=zt(X(s,13.4,15)),d=rt(X(s,15,17.5)),w=s<7?"unbox":s<11.2?"gather":s<15?"ribbon":"blessing",p=this.unsealedManually||s>=2.3?0:s<1.5?rt(X(s,0,.5)):1-rt(X(s,1.5,2.3));return{elapsed:s,totalDuration:at,isComplete:s>=at,activeChapter:w,unboxPromptAlpha:p,giftOpen:l,giftPresence:rt(X(s,0,.7)),spiral:m,scatter:g,gather:M,treeForm:v,ribbon:h,topper:y,blessing:d,nebulaMix:this.nebulaMix,topperWeights:[this.topperWeights[0],this.topperWeights[1],this.topperWeights[2]]}}getCodeLines(t,e,i){const o=li(t,e,i),s=this.elapsed;let n=-1;for(let r=0;r<o.length;r++)s>=o[r].startSec&&o[r].text.length>0&&(n=r);return o.map((r,l)=>{if(r.text.length===0)return{lineNumber:r.lineNumber,fullText:"",visibleText:"",isActive:!1};const m=X(s,r.startSec,r.endSec),g=Math.floor(m*r.text.length+1e-4);return{lineNumber:r.lineNumber,fullText:r.text,visibleText:r.text.slice(0,g),isActive:l===n&&s<at+1}})}}function hi(){const a="http://www.w3.org/2000/svg",t=document.createElementNS(a,"svg");t.setAttribute("viewBox","0 0 340 42"),t.setAttribute("class","blessing-flourish"),t.setAttribute("aria-hidden","true");const e=document.createElementNS(a,"path");e.setAttribute("d","M6,22 C58,8 128,34 170,21 C212,8 282,34 334,20 C324,14 316,22 323,27"),e.setAttribute("fill","none"),e.setAttribute("stroke","currentColor"),e.setAttribute("stroke-width","1.1"),e.setAttribute("opacity","0.72");const i=document.createElementNS(a,"path");return i.setAttribute("d","M170,13 L172,19 L178,21 L172,23 L170,29 L168,23 L162,21 L168,19 Z"),i.setAttribute("fill","currentColor"),i.setAttribute("opacity","0.92"),t.append(e,i),t}class ui{constructor(t){c(this,"root");c(this,"lastKey","");c(this,"animNodes",[]);this.root=t}setContent(t){const e=`${t.typo}
${t.title}
${t.to}
${t.seal}
${t.msg}`;if(e===this.lastKey)return;this.lastKey=e;const i=t.msg.split(`
`).map(f=>f.trim()).filter(f=>f.length>0),o=Array.from(t.seal.trim()||"冬安").slice(0,4);if(this.animNodes=[],this.root.classList.toggle("is-vertical",t.typo==="vertical"),t.typo==="vertical"){const f=document.createElement("div");f.className="vertical-layout";const T=document.createElement("div");T.className="vertical-columns";const u=document.createElement("p");u.className="vertical-to",u.textContent=`致 · ${t.to}`,T.appendChild(u),this.animNodes.push(u);for(const L of i){const E=document.createElement("p");E.className="vertical-line",E.textContent=L,T.appendChild(E),this.animNodes.push(E)}const b=document.createElement("div");b.className="vertical-spine";const P=document.createElement("span");P.className="vertical-latin gold-foil-text",P.textContent=t.title;const _=document.createElement("div");_.className="cinnabar-seal";for(const L of o.slice(0,2)){const E=document.createElement("span");E.textContent=L,_.appendChild(E)}b.append(P,_),this.animNodes.push(P),f.append(T,b),this.root.replaceChildren(f);return}const s=document.createElement("div");s.className="calli-layout";const n=document.createElement("h1");n.className="blessing-title gold-foil-text",n.textContent=t.title;const r=hi(),l=document.createElement("div");l.className="blessing-to-row";const m=document.createElement("span");m.className="blessing-to-tag",m.textContent="TO";const g=document.createElement("span");g.className="blessing-to-rule";const M=document.createElement("span");M.className="blessing-to-name",M.textContent=t.to,l.append(m,g,M);const v=document.createElement("div");v.className="blessing-body",this.animNodes.push(n,l);for(const f of i){const T=document.createElement("p");T.className="blessing-line",T.textContent=f,v.appendChild(T),this.animNodes.push(T)}const h=document.createElement("div");h.className="blessing-colophon";const y=document.createElement("div");y.className="cinnabar-seal";for(const f of o.slice(0,2)){const T=document.createElement("span");T.textContent=f,y.appendChild(T)}const d=document.createElement("div");d.className="colophon-meta";const w=document.createElement("div");w.className="colophon-roman",w.textContent="XII · XXV · MMXXVI";const p=document.createElement("div");p.className="colophon-sub",p.textContent="Édition Étoile de Neige",d.append(w,p),h.append(y,d),this.animNodes.push(h),s.append(n,r,l,v,h),this.root.replaceChildren(s)}updateProgress(t){this.root.style.opacity=t<=.005?"0":"1",this.root.style.pointerEvents=t>.25?"auto":"none";const e=Math.max(1,this.animNodes.length);for(let i=0;i<this.animNodes.length;i++){const o=i/e*.65,s=Math.min(1,Math.max(0,(t-o)/.34)),n=this.animNodes[i];n.style.opacity=String(s),n.style.transform=`translateY(${(1-s)*10}px)`}}}function vt(a,t,e){if(!t)return;if(!e){a.appendChild(document.createTextNode(t));return}const i=document.createElement("span");i.className=e,i.textContent=t,a.appendChild(i)}function di(a,t){if(t.startsWith("//")){vt(a,t,"tok-comment");return}const e=/("([^"\\]|\\.)*"?|\b(?:const|new|await|true)\b|\b(?:Pine|gift|light|dust|tree|ribbon|heart|star|sphere|astrolabe|unseal|curlSwirlInto|braid|silkStream|shimmer|write)\b|[().;=:{},])/g;let i=0,o;for(;(o=e.exec(t))!==null;){o.index>i&&vt(a,t.slice(i,o.index));const s=o[0];let n;s.startsWith('"')?n="tok-string":s==="const"||s==="new"||s==="await"||s==="true"?n="tok-kw":s==="Pine"||s==="heart"||s==="star"||s==="sphere"||s==="astrolabe"||s==="unseal"||s==="curlSwirlInto"||s==="braid"||s==="write"?n="tok-fn":s==="gift"||s==="light"||s==="dust"||s==="tree"||s==="ribbon"||s==="silkStream"||s==="shimmer"?n="tok-var":n="tok-punct",vt(a,s,n),i=e.lastIndex}i<t.length&&vt(a,t.slice(i))}class pi{constructor(t,e){c(this,"root");c(this,"linesEl");c(this,"lastKey","");this.root=t,this.linesEl=e}setVisible(t){this.root.classList.toggle("is-hidden",!t)}render(t){const e=t.map(o=>`${o.lineNumber}:${o.visibleText}:${o.isActive?1:0}`).join("|");if(e===this.lastKey)return;this.lastKey=e;const i=document.createDocumentFragment();for(const o of t){const s=document.createElement("div");s.className="code-line"+(o.isActive?" is-active":"");const n=document.createElement("span");n.className="code-ln",n.textContent=String(o.lineNumber),s.appendChild(n);const r=document.createElement("span");if(r.className="code-text",o.visibleText.length>0?di(r,o.visibleText):r.textContent=" ",o.isActive){const l=document.createElement("span");l.className="code-caret",l.setAttribute("aria-hidden","true"),r.appendChild(l)}s.appendChild(r),i.appendChild(s)}this.linesEl.replaceChildren(i)}}function et(a,t){const e="http://www.w3.org/2000/svg",i=document.createElementNS(e,"svg");i.setAttribute("viewBox","0 0 24 24"),i.setAttribute("width","16"),i.setAttribute("height","16"),i.setAttribute("fill","none"),i.setAttribute("stroke","currentColor"),i.setAttribute("stroke-width","1.75"),i.setAttribute("stroke-linecap","round"),i.setAttribute("stroke-linejoin","round"),i.setAttribute("aria-hidden","true");const o=document.createElementNS(e,"path");if(o.setAttribute("d",a),i.appendChild(o),t){const s=document.createElementNS(e,"path");s.setAttribute("d",t),i.appendChild(s)}return i}const mi=[{id:"unbox",label:"启盒"},{id:"gather",label:"聚林"},{id:"ribbon",label:"缠光"},{id:"blessing",label:"祈愿"}];class fi{constructor(t,e,i,o,s,n){c(this,"dockEl");c(this,"chapterEl");c(this,"drawerRoot");c(this,"toastRoot");c(this,"config");c(this,"handlers");c(this,"scatterBtn");c(this,"themeBtn");c(this,"chapterBtns",new Map);c(this,"drawerBackdrop");c(this,"drawerOpen",!1);c(this,"toastTimer",null);c(this,"toInput");c(this,"sealInput");c(this,"titleInput");c(this,"msgInput");c(this,"codeToggle");c(this,"swatchBtns",new Map);c(this,"topperBtns",new Map);c(this,"typoBtns",new Map);c(this,"densityBtns",new Map);this.dockEl=t,this.chapterEl=e,this.drawerRoot=i,this.toastRoot=o,this.config={...s},this.handlers=n,this.buildChapterBar(),this.buildDock(),this.buildDrawer(),this.syncDrawerFields()}buildChapterBar(){const t=document.createDocumentFragment();mi.forEach((e,i)=>{if(i>0){const r=document.createElement("span");r.className="chapter-sep",r.setAttribute("aria-hidden","true"),t.appendChild(r)}const o=document.createElement("button");o.type="button",o.className="chapter-btn",o.dataset.testid=`chapter-${e.id}`;const s=document.createElement("span");s.className="chapter-dot";const n=document.createElement("span");n.textContent=e.label,o.append(s,n),o.addEventListener("click",()=>this.handlers.onJumpChapter(e.id)),this.chapterBtns.set(e.id,o),t.appendChild(o)}),this.chapterEl.replaceChildren(t)}setActiveChapter(t){for(const[e,i]of this.chapterBtns.entries())i.classList.toggle("is-active",e===t)}createDockButton(t,e,i,o){const s=document.createElement("button");s.type="button",s.className="dock-btn",s.setAttribute("aria-label",t),s.dataset.testid=o;const n=document.createElement("span");n.className="dock-icon",n.appendChild(e);const r=document.createElement("span");return r.className="dock-label",r.textContent=t,s.append(n,r),s.addEventListener("click",i),s}buildDock(){const t=this.createDockButton("重播",et("M3 12a9 9 0 1 0 3-6.7L3 8","M3 3v5h5"),()=>this.handlers.onReplay(),"btn-replay");this.scatterBtn=this.createDockButton("星云散开",et("M12 3v3m0 12v3M3 12h3m12 0h3m-3.6-6.4-2.1 2.1M7.7 16.3l-2.1 2.1m12.8 0-2.1-2.1M7.7 7.7 5.6 5.6","M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"),()=>this.handlers.onToggleScatter(),"btn-scatter");const e=this.createDockButton("视角",et("M2 12a10 10 0 1 0 20 0 10 10 0 0 0-20 0Z","M12 8v8M8 12h8"),()=>{const s=this.handlers.onCycleCamera();this.showToast(`切换镜头：${s}`)},"btn-camera"),i=this.createDockButton("星愿",et("M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6z"),()=>this.handlers.onLaunchWish(),"btn-wish");this.themeBtn=this.createDockButton("换色",et("M12 2a10 10 0 1 0 10 10c0-1.1-.9-2-2-2h-2.5a1.5 1.5 0 0 1-1.5-1.5c0-.4.15-.77.4-1.05.5-.55.6-1.35.2-2.05A9.97 9.97 0 0 0 12 2z"),()=>this.handlers.onCycleTheme(),"btn-theme");const o=this.createDockButton("定制礼盒",et("M12 20h9","M16.5 3.5a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4Z"),()=>this.toggleDrawer(!0),"btn-share");o.classList.add("is-primary-action"),this.dockEl.replaceChildren(t,this.scatterBtn,e,i,this.themeBtn,o)}buildDrawer(){this.drawerBackdrop=document.createElement("div"),this.drawerBackdrop.className="drawer-backdrop",this.drawerBackdrop.setAttribute("aria-hidden","true"),this.drawerBackdrop.addEventListener("click",N=>{N.target===this.drawerBackdrop&&this.toggleDrawer(!1)});const t=document.createElement("div");t.className="share-drawer",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.setAttribute("aria-label","定制专属高定礼盒");const e=document.createElement("div");e.className="drawer-header";const i=document.createElement("div"),o=document.createElement("h2");o.textContent="L'Atelier 定制礼盒";const s=document.createElement("p");s.textContent="14.5万粒子 · 艺术花体/竖排诗笺 · 生成永久分享链接",i.append(o,s);const n=document.createElement("button");n.type="button",n.className="drawer-close",n.setAttribute("aria-label","关闭"),n.dataset.testid="btn-drawer-close",n.appendChild(et("M18 6 6 18M6 6l12 12")),n.addEventListener("click",()=>this.toggleDrawer(!1)),e.append(i,n);const r=document.createElement("div");r.className="drawer-body";const l=document.createElement("div");l.className="field-group";const m=document.createElement("span");m.className="field-label",m.textContent="诗意灵感模板";const g=document.createElement("div");g.className="chip-row";for(const N of xe){const S=document.createElement("button");S.type="button",S.className="preset-chip",S.textContent=N.label,S.addEventListener("click",()=>{this.updateConfig({...this.config,title:N.title,to:N.to,seal:N.seal,msg:N.msg},!0)}),g.appendChild(S)}l.append(m,g);const M=document.createElement("div");M.className="field-group";const v=document.createElement("span");v.className="field-label",v.textContent="艺术字体排版";const h=document.createElement("div");h.className="seg-row";for(const N of[{id:"calli",label:"流金铜版花体"},{id:"vertical",label:"竖排诗笺印章"}]){const S=document.createElement("button");S.type="button",S.className="seg-btn",S.textContent=N.label,S.dataset.testid=`typo-${N.id}`,S.addEventListener("click",()=>{this.updateConfig({...this.config,typo:N.id},!0)}),this.typoBtns.set(N.id,S),h.appendChild(S)}M.append(v,h);const y=document.createElement("div");y.className="field-group";const d=document.createElement("span");d.className="field-label",d.textContent="星尘粒子规模（3 倍超密渲染）";const w=document.createElement("div");w.className="seg-row";for(const N of[{id:"ultra",label:"极致 · 14.5万粒子"},{id:"balanced",label:"丝滑 · 7万粒子"}]){const S=document.createElement("button");S.type="button",S.className="seg-btn",S.textContent=N.label,S.dataset.testid=`density-${N.id}`,S.addEventListener("click",()=>{this.updateConfig({...this.config,density:N.id},!1)}),this.densityBtns.set(N.id,S),w.appendChild(S)}y.append(d,w);const p=document.createElement("div");p.className="two-col-row";const f=document.createElement("label");f.className="field-group";const T=document.createElement("span");T.className="field-label",T.textContent="收件人称呼 (TO:)",this.toInput=document.createElement("input"),this.toInput.type="text",this.toInput.maxLength=40,this.toInput.dataset.testid="input-to",this.toInput.addEventListener("input",()=>{this.updateConfig({...this.config,to:this.toInput.value||"亲爱的你"},!0)}),f.append(T,this.toInput);const u=document.createElement("label");u.className="field-group";const b=document.createElement("span");b.className="field-label",b.textContent="印章落款 (2字)",this.sealInput=document.createElement("input"),this.sealInput.type="text",this.sealInput.maxLength=4,this.sealInput.dataset.testid="input-seal",this.sealInput.addEventListener("input",()=>{this.updateConfig({...this.config,seal:this.sealInput.value||"冬安"},!0)}),u.append(b,this.sealInput),p.append(f,u);const P=document.createElement("label");P.className="field-group";const _=document.createElement("span");_.className="field-label",_.textContent="主标题",this.titleInput=document.createElement("input"),this.titleInput.type="text",this.titleInput.maxLength=40,this.titleInput.dataset.testid="input-title",this.titleInput.addEventListener("input",()=>{this.updateConfig({...this.config,title:this.titleInput.value||"Merry Christmas"},!0)}),P.append(_,this.titleInput);const L=document.createElement("label");L.className="field-group";const E=document.createElement("span");E.className="field-label",E.textContent="冬夜祝福语（换行自动排版）",this.msgInput=document.createElement("textarea"),this.msgInput.rows=3,this.msgInput.maxLength=240,this.msgInput.dataset.testid="input-msg",this.msgInput.addEventListener("input",()=>{this.updateConfig({...this.config,msg:this.msgInput.value},!0)}),L.append(E,this.msgInput);const k=document.createElement("div");k.className="field-group";const W=document.createElement("span");W.className="field-label",W.textContent="星尘主题配色";const O=document.createElement("div");O.className="swatch-row";for(const N of pt){const S=U[N],$=document.createElement("button");$.type="button",$.className="swatch-btn",$.dataset.theme=N,$.dataset.testid=`swatch-${N}`;const dt=document.createElement("span");dt.className="swatch-dot",dt.style.background=`radial-gradient(circle at 30% 30%, ${S.tip}, ${S.swatch} 65%, ${S.core})`;const St=document.createElement("span");St.textContent=S.name,$.append(dt,St),$.addEventListener("click",()=>{this.updateConfig({...this.config,theme:N},!1)}),this.swatchBtns.set(N,$),O.appendChild($)}k.append(W,O);const Y=document.createElement("div");Y.className="field-group";const j=document.createElement("span");j.className="field-label",j.textContent="纯粒子树顶星冠";const z=document.createElement("div");z.className="seg-row-3";for(const N of[{id:"heart",label:"星轨爱心"},{id:"star",label:"八芒星冠"},{id:"armillary",label:"陀飞轮仪"}]){const S=document.createElement("button");S.type="button",S.className="seg-btn",S.textContent=N.label,S.dataset.testid=`topper-${N.id}`,S.addEventListener("click",()=>{this.updateConfig({...this.config,top:N.id},!1)}),this.topperBtns.set(N.id,S),z.appendChild(S)}Y.append(j,z);const x=document.createElement("label");x.className="toggle-row";const F=document.createElement("span");F.textContent="显示左侧 noel.js 动态代码",this.codeToggle=document.createElement("input"),this.codeToggle.type="checkbox",this.codeToggle.addEventListener("change",()=>{this.updateConfig({...this.config,code:this.codeToggle.checked},!1)}),x.append(F,this.codeToggle),r.append(l,M,y,p,P,L,k,Y,x);const I=document.createElement("div");I.className="drawer-footer";const H=document.createElement("button");H.type="button",H.className="btn-copy-link",H.dataset.testid="btn-copy-link",H.append(et("M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71","M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"));const st=document.createElement("span");st.textContent="生成并复制专属分享链接",H.appendChild(st),H.addEventListener("click",()=>this.copyShareLink()),I.appendChild(H),t.append(e,r,I),this.drawerBackdrop.appendChild(t),this.drawerRoot.replaceChildren(this.drawerBackdrop)}setConfig(t){this.config={...t},this.syncDrawerFields()}updateConfig(t,e){this.config=t,this.syncDrawerFields(),this.handlers.onConfigChange(t,e)}syncDrawerFields(){document.activeElement!==this.toInput&&(this.toInput.value=this.config.to),document.activeElement!==this.sealInput&&(this.sealInput.value=this.config.seal),document.activeElement!==this.titleInput&&(this.titleInput.value=this.config.title),document.activeElement!==this.msgInput&&(this.msgInput.value=this.config.msg),this.codeToggle.checked=this.config.code;for(const[t,e]of this.swatchBtns.entries()){const i=t===this.config.theme;e.classList.toggle("is-active",i),e.setAttribute("aria-pressed",String(i))}for(const[t,e]of this.topperBtns.entries()){const i=t===this.config.top;e.classList.toggle("is-active",i),e.setAttribute("aria-pressed",String(i))}for(const[t,e]of this.typoBtns.entries()){const i=t===this.config.typo;e.classList.toggle("is-active",i),e.setAttribute("aria-pressed",String(i))}for(const[t,e]of this.densityBtns.entries()){const i=t===this.config.density;e.classList.toggle("is-active",i),e.setAttribute("aria-pressed",String(i))}}setScatterActive(t){this.scatterBtn.classList.toggle("is-active",t),this.scatterBtn.setAttribute("aria-pressed",String(t));const e=this.scatterBtn.querySelector(".dock-label");e&&(e.textContent=t?"聚合成树":"星云散开")}toggleDrawer(t){this.drawerOpen=t!==void 0?t:!this.drawerOpen,this.drawerBackdrop.classList.toggle("is-open",this.drawerOpen),this.drawerBackdrop.setAttribute("aria-hidden",String(!this.drawerOpen))}isDrawerOpen(){return this.drawerOpen}async copyShareLink(){const t=_e(this.config);window.history.replaceState(null,"",t);try{await navigator.clipboard.writeText(t),this.showToast("专属链接已复制，发给 TA 打开吧")}catch{const e=document.createElement("textarea");e.value=t,e.style.position="fixed",e.style.opacity="0",document.body.appendChild(e),e.select(),document.execCommand("copy"),document.body.removeChild(e),this.showToast("专属链接已生成，可从地址栏直接分享")}return t}showToast(t){const e=document.createElement("div");e.className="toast-pill",e.textContent=t,this.toastRoot.replaceChildren(e),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{e.classList.add("is-fading"),window.setTimeout(()=>{this.toastRoot.contains(e)&&this.toastRoot.removeChild(e)},280)},2600)}}function xt(a){const t=U[a.theme],e=document.documentElement;e.style.setProperty("--bg",t.bg),e.style.setProperty("--accent",t.accent),e.style.setProperty("--gold",t.gold),e.style.setProperty("--accent-glow",t.glow);const i=document.querySelector('meta[name="theme-color"]');i&&i.setAttribute("content",t.bg),document.title=`${a.title} · L'Atelier Noël`}function gi(){const a=document.getElementById("scene-canvas"),t=document.getElementById("code-overlay"),e=document.getElementById("code-badge"),i=document.getElementById("code-lines"),o=document.getElementById("blessing-overlay"),s=document.getElementById("unbox-overlay"),n=document.getElementById("btn-wax-unseal"),r=document.getElementById("seal-disc-char"),l=document.getElementById("top-music-pill"),m=document.getElementById("top-music-label"),g=document.getElementById("btn-cinema"),M=document.getElementById("cinema-exit-btn"),v=document.getElementById("chapter-bar"),h=document.getElementById("control-dock"),y=document.getElementById("share-drawer-root"),d=document.getElementById("toast-root"),w=document.getElementById("gesture-hint");if(!a||!t||!e||!i||!o||!s||!n||!r||!l||!m||!g||!M||!v||!h||!y||!d||!w)return;let p=Ce(window.location.search);xt(p);const f=()=>{const x=window.innerWidth<768,F=p.density==="balanced"?x?"50K":"96K":x?"74K":"145K";e.textContent=`${F} · GPU`,r.textContent=p.seal.slice(0,2)||"拆封"};f();const T=window.matchMedia("(prefers-reduced-motion: reduce)").matches,u=new ci(p.top,T),b=new Me,P=new pi(t,i);P.setVisible(p.code);const _=new ui(o);_.setContent(p);let L=!1;const E=()=>{L=!0,w.classList.remove("is-visible")};let k;const W=x=>{l.classList.toggle("is-playing",x),l.setAttribute("aria-pressed",String(x)),m.textContent=x?"Silent Night · 播放中":"Silent Night · 八音盒"},O=new ni(a,p.theme,p.density,{onTreeWaterfall:()=>{b.playWaterfallCascade(),E()},onGiftClick:()=>{b.playWaterfallCascade(),E(),u.isNebulaScattered()?(u.setNebulaScattered(!1),k.setScatterActive(!1)):u.replay()},onFirstOrbit:()=>{E()}});n.addEventListener("click",()=>{u.unsealNow(),O.triggerWaterfall(),b.start().then(()=>W(b.isPlaying()))}),l.addEventListener("click",()=>{b.toggle().then(W)}),g.addEventListener("click",()=>{document.body.classList.add("is-cinema")}),M.addEventListener("click",()=>{document.body.classList.remove("is-cinema")}),k=new fi(h,v,y,d,p,{onReplay:()=>{u.replay(),k.setScatterActive(!1)},onToggleScatter:()=>{const x=!u.isNebulaScattered();u.setNebulaScattered(x),k.setScatterActive(x)},onCycleCamera:()=>{const x=O.cycleCameraPreset();return x==="panoramic"?"全景构图":x==="upward"?"仰望星杉":"星冠微距"},onLaunchWish:()=>{O.launchWish(),b.playWaterfallCascade(),k.showToast("许愿流星已点亮升空")},onToggleMusic:async()=>{const x=await b.toggle();return W(x),x},onCycleTheme:()=>{const x=pt.indexOf(p.theme),F=pt[(x+1)%pt.length];p={...p,theme:F},xt(p),O.setTheme(F),k.setConfig(p),k.showToast(`已切换至「${U[F].name}」`)},onJumpChapter:x=>{u.jumpToChapter(x),k.setScatterActive(!1)},onConfigChange:(x,F)=>{const I=x.density!==p.density;p=x,xt(p),f(),O.setTheme(p.theme),I&&O.setDensity(p.density),u.setTopper(p.top),P.setVisible(p.code),_.setContent(p),F&&u.jumpToEnd()}}),window.addEventListener("keydown",x=>{var I;const F=(I=x.target)==null?void 0:I.tagName;if(F==="INPUT"||F==="TEXTAREA"){x.key==="Escape"&&k.toggleDrawer(!1);return}if(x.key==="Escape")document.body.classList.contains("is-cinema")?document.body.classList.remove("is-cinema"):k.isDrawerOpen()&&k.toggleDrawer(!1);else if(x.code==="Space"){x.preventDefault();const H=!u.isNebulaScattered();u.setNebulaScattered(H),k.setScatterActive(H)}else x.key==="f"||x.key==="F"?(O.triggerWaterfall(),b.playWaterfallCascade()):x.key==="w"||x.key==="W"?O.launchWish():(x.key==="m"||x.key==="M")&&b.toggle().then(W)}),window.__NOEL_APP__={getState:()=>({config:p,scattered:u.isNebulaScattered()}),replay:()=>u.replay(),jumpToEnd:()=>u.jumpToEnd(),burstWaterfall:()=>O.triggerWaterfall()};let Y=performance.now(),j=0;const z=x=>{const F=(x-Y)/1e3;Y=x;const I=u.update(F);O.update(F,I,b.getBeatPulse()),P.render(u.getCodeLines(p.title,p.top,p.density)),_.updateProgress(I.blessing),k.setActiveChapter(I.activeChapter);const H=I.unboxPromptAlpha>.25;s.style.opacity=String(I.unboxPromptAlpha),s.style.pointerEvents=H?"auto":"none",s.setAttribute("aria-hidden",String(!H)),I.isComplete&&!L&&!k.isDrawerOpen()&&w.classList.add("is-visible"),j=requestAnimationFrame(z)};j=requestAnimationFrame(z),window.addEventListener("beforeunload",()=>{cancelAnimationFrame(j),b.dispose(),O.dispose()})}gi();
