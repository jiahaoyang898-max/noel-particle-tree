var Bt=Object.defineProperty;var Ft=(a,t,e)=>t in a?Bt(a,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[t]=e;var c=(a,t,e)=>Ft(a,typeof t!="symbol"?t+"":t,e);import{C as zt,V as N,M as tt,T as $,Q as Mt,S as _t,a as P,R as Gt,P as Ut,b as pt,c as j,O as jt,B as K,F as xt,d as Y,U as mt,W as ut,H as dt,N as Yt,e as Ht,f as v,A as Z,g as bt,h as Vt,i as Kt,j as Zt,L as Wt,k as Xt,l as Qt,m as Nt,n as qt,o as $t,G as J,p as Tt,q as W,r as Jt,s as te,t as ee,u as ie,v as se,w as Pt,x as oe,y as D,z as Q,D as ae,E as ne,I as re,J as le,K as ce,X as Ct,Y as he}from"./three-BVUMmb-V.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const n of s.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&i(n)}).observe(document,{childList:!0,subtree:!0});function e(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(o){if(o.ep)return;o.ep=!0;const s=e(o);fetch(o.href,s)}})();const St=[{midi:67,beats:1.5,velocity:.72},{midi:69,beats:.5,velocity:.65},{midi:67,beats:1,velocity:.68},{midi:64,beats:3,velocity:.72},{midi:67,beats:1.5,velocity:.72},{midi:69,beats:.5,velocity:.65},{midi:67,beats:1,velocity:.68},{midi:64,beats:3,velocity:.72},{midi:74,beats:2,velocity:.76},{midi:74,beats:1,velocity:.7},{midi:71,beats:3,velocity:.75},{midi:72,beats:2,velocity:.76},{midi:72,beats:1,velocity:.7},{midi:67,beats:3,velocity:.72},{midi:69,beats:2,velocity:.72},{midi:69,beats:1,velocity:.66},{midi:72,beats:1.5,velocity:.74},{midi:71,beats:.5,velocity:.68},{midi:69,beats:1,velocity:.68},{midi:67,beats:1.5,velocity:.72},{midi:69,beats:.5,velocity:.66},{midi:67,beats:1,velocity:.68},{midi:64,beats:3,velocity:.74},{midi:74,beats:2,velocity:.78},{midi:74,beats:1,velocity:.72},{midi:77,beats:1.5,velocity:.8},{midi:74,beats:.5,velocity:.7},{midi:71,beats:1,velocity:.7},{midi:72,beats:3,velocity:.78},{midi:76,beats:3,velocity:.82},{midi:72,beats:1.5,velocity:.74},{midi:67,beats:.5,velocity:.64},{midi:64,beats:1,velocity:.62},{midi:67,beats:1.5,velocity:.68},{midi:65,beats:.5,velocity:.62},{midi:62,beats:1,velocity:.64},{midi:60,beats:3.5,velocity:.75}],ue={0:48,4:48,8:55,11:48,14:53,19:48,23:55,28:48,30:48,33:55};function de(a){return 440*Math.pow(2,(a-69)/12)}function pe(a,t=2.4,e=2.6){const i=a.sampleRate,o=Math.floor(i*t),s=a.createBuffer(2,o,i);for(let n=0;n<2;n++){const r=s.getChannelData(n);for(let l=0;l<o;l++){const d=Math.pow(1-l/o,e);r[l]=(Math.random()*2-1)*d}}return s}class me{constructor(){c(this,"ctx",null);c(this,"masterGain",null);c(this,"wetGain",null);c(this,"playing",!1);c(this,"stepIdx",0);c(this,"nextNoteTime",0);c(this,"timerId",null);c(this,"tempoSecPerBeat",60/92);c(this,"dryBus",null);c(this,"reverbBus",null);c(this,"scheduler",()=>{if(!this.playing||!this.ctx)return;const t=.25;for(;this.nextNoteTime<this.ctx.currentTime+t;){const e=this.stepIdx%St.length,i=St[e];this.triggerTine(i.midi,this.nextNoteTime,i.velocity??.7,2);const o=ue[e];o!==void 0&&this.triggerTine(o,this.nextNoteTime,.38,2.6),this.nextNoteTime+=i.beats*this.tempoSecPerBeat,this.stepIdx++}this.timerId=window.setTimeout(this.scheduler,60)})}isPlaying(){return this.playing}ensureContext(){if(typeof window>"u")return null;const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;if(!this.ctx){this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=.24;const e=this.ctx.createGain();e.gain.value=.72,this.wetGain=this.ctx.createGain(),this.wetGain.gain.value=.42;const i=this.ctx.createConvolver();i.buffer=pe(this.ctx,2.3,2.8),e.connect(this.masterGain),i.connect(this.wetGain),this.wetGain.connect(this.masterGain),this.masterGain.connect(this.ctx.destination),this.dryBus=e,this.reverbBus=i}return this.ctx}async toggle(){return this.playing?(this.stop(),!1):(await this.start(),this.playing)}async start(){const t=this.ensureContext();t&&(t.state==="suspended"&&await t.resume(),!this.playing&&(this.playing=!0,this.nextNoteTime=t.currentTime+.08,this.scheduler()))}stop(){this.playing=!1,this.timerId!==null&&(window.clearTimeout(this.timerId),this.timerId=null)}playSparkleChime(){if(!this.playing||!this.ctx||this.ctx.state!=="running")return;const t=[72,76,79,84,88,91],e=t[Math.floor(Math.random()*t.length)];this.triggerTine(e,this.ctx.currentTime+.01,.35,1.3)}triggerTine(t,e,i,o){if(!this.ctx||!this.dryBus||!this.reverbBus)return;const s=de(t),n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(s,e);const r=this.ctx.createOscillator();r.type="triangle",r.frequency.setValueAtTime(s*2,e);const l=this.ctx.createGain();l.gain.setValueAtTime(1e-4,e),l.gain.linearRampToValueAtTime(.18*i,e+.006),l.gain.exponentialRampToValueAtTime(1e-4,e+.35);const d=this.ctx.createGain();d.gain.setValueAtTime(1e-4,e),d.gain.linearRampToValueAtTime(.32*i,e+.008),d.gain.exponentialRampToValueAtTime(1e-4,e+o),n.connect(d),r.connect(l),l.connect(d),d.connect(this.dryBus),d.connect(this.reverbBus),n.start(e),r.start(e),n.stop(e+o+.05),r.stop(e+o+.05)}dispose(){this.stop(),this.ctx&&(this.ctx.close(),this.ctx=null)}}const I={rose:{id:"rose",name:"粉雪星尘",swatch:"#f4a8ca",bg:"#050308",core:"#7c2d57",mid:"#f29ec6",tip:"#fff2f8",ribbon:"#ffd3e8",topper:"#ff88be",accent:"#f4a8ca",giftRibbon:"#f292bc",glow:"rgba(244, 168, 202, 0.35)"},ice:{id:"ice",name:"冰川极光",swatch:"#7fd6ff",bg:"#030812",core:"#1c5278",mid:"#7fd6ff",tip:"#f0fbff",ribbon:"#b8ecff",topper:"#72dcff",accent:"#8ce0ff",giftRibbon:"#6ec8f5",glow:"rgba(127, 214, 255, 0.35)"},gold:{id:"gold",name:"香槟金夜",swatch:"#efc164",bg:"#080603",core:"#7d4e15",mid:"#efc164",tip:"#fff8e3",ribbon:"#ffe094",topper:"#ffd066",accent:"#f2c66d",giftRibbon:"#e5b34f",glow:"rgba(239, 193, 100, 0.35)"},pine:{id:"pine",name:"冷杉初雪",swatch:"#5bc489",bg:"#030906",core:"#1a5234",mid:"#5bc489",tip:"#fff1cf",ribbon:"#ffbe99",topper:"#ffd578",accent:"#82deb0",giftRibbon:"#e86b6b",glow:"rgba(91, 196, 137, 0.35)"}},ot=["rose","ice","gold","pine"],B={to:"亲爱的你",title:"Merry Christmas",msg:`圣诞快乐！
但愿这个冬天，爱与好运同在，
在无法预料的未来里，
我们平安就好。
祝眉目舒展，顺问冬安。`,theme:"rose",top:"heart",code:!0},fe=[{id:"winter-peace",label:"平安冬安",title:"Merry Christmas",to:"亲爱的你",msg:`圣诞快乐！
但愿这个冬天，爱与好运同在，
在无法预料的未来里，
我们平安就好。
祝眉目舒展，顺问冬安。`},{id:"romance",label:"浪漫告白",title:"Merry Christmas",to:"心动的人",msg:`雪落满枝桠的时候，
最想把一整棵星光送给你。
愿岁岁常欢愉，万事皆胜意，
这个冬天，有你就是好天气。`},{id:"friends",label:"挚友祝愿",title:"Merry Christmas",to:"最好的朋友",msg:`又是一年铃铛响！
感谢你在忙碌日子里给我的所有光亮。
祝你新的一年：
钱包鼓鼓，烦恼清零，永远自由热忱！`}],ge=new Set(ot);function et(a,t){return a.replace(/\r\n/g,`
`).trim().slice(0,t)}function be(a){const t=new URLSearchParams(a),e=t.get("to"),i=t.get("title"),o=t.get("msg"),s=t.get("theme"),n=t.get("top"),r=t.get("code"),l=e!==null&&et(e,40)||B.to,d=i!==null&&et(i,40)||B.title,m=o!==null&&et(o,240)||B.msg,u=s&&ge.has(s)?s:B.theme,f=n==="star"||n==="heart"?n:B.top,h=r==="0"?!1:r==="1"?!0:B.code;return{to:l,title:d,msg:m,theme:u,top:f,code:h}}function ve(a,t){const e=new URL(window.location.href);e.search="",e.hash="";const i=et(a.to,40)||B.to,o=et(a.title,40)||B.title,s=et(a.msg,240)||B.msg;return i!==B.to&&e.searchParams.set("to",i),o!==B.title&&e.searchParams.set("title",o),s!==B.msg&&e.searchParams.set("msg",s),a.theme!==B.theme&&e.searchParams.set("theme",a.theme),a.top!==B.top&&e.searchParams.set("top",a.top),a.code!==B.code&&e.searchParams.set("code",a.code?"1":"0"),e.toString()}const Et={type:"change"},vt={type:"start"},kt={type:"end"},rt=new Gt,Rt=new Ut,ye=Math.cos(70*pt.DEG2RAD),O=new N,U=2*Math.PI,x={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ft=1e-6;class we extends zt{constructor(t,e=null){super(t,e),this.state=x.NONE,this.enabled=!0,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:tt.ROTATE,MIDDLE:tt.DOLLY,RIGHT:tt.PAN},this.touches={ONE:$.ROTATE,TWO:$.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new Mt,this._lastTargetPosition=new N,this._quat=new Mt().setFromUnitVectors(t.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new _t,this._sphericalDelta=new _t,this._scale=1,this._panOffset=new N,this._rotateStart=new P,this._rotateEnd=new P,this._rotateDelta=new P,this._panStart=new P,this._panEnd=new P,this._panDelta=new P,this._dollyStart=new P,this._dollyEnd=new P,this._dollyDelta=new P,this._dollyDirection=new N,this._mouse=new P,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=_e.bind(this),this._onPointerDown=Me.bind(this),this._onPointerUp=xe.bind(this),this._onContextMenu=Ae.bind(this),this._onMouseWheel=Ce.bind(this),this._onKeyDown=Se.bind(this),this._onTouchStart=Ee.bind(this),this._onTouchMove=Re.bind(this),this._onMouseDown=Te.bind(this),this._onMouseMove=Pe.bind(this),this._interceptControlDown=De.bind(this),this._interceptControlUp=Ne.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Et),this.update(),this.state=x.NONE}update(t=null){const e=this.object.position;O.copy(e).sub(this.target),O.applyQuaternion(this._quat),this._spherical.setFromVector3(O),this.autoRotate&&this.state===x.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(i)&&isFinite(o)&&(i<-Math.PI?i+=U:i>Math.PI&&(i-=U),o<-Math.PI?o+=U:o>Math.PI&&(o-=U),i<=o?this._spherical.theta=Math.max(i,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+o)/2?Math.max(i,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const n=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=n!=this._spherical.radius}if(O.setFromSpherical(this._spherical),O.applyQuaternion(this._quatInverse),e.copy(this.target).add(O),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let n=null;if(this.object.isPerspectiveCamera){const r=O.length();n=this._clampDistance(r*this._scale);const l=r-n;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const r=new N(this._mouse.x,this._mouse.y,0);r.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const d=new N(this._mouse.x,this._mouse.y,0);d.unproject(this.object),this.object.position.sub(d).add(r),this.object.updateMatrixWorld(),n=O.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;n!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(n).add(this.object.position):(rt.origin.copy(this.object.position),rt.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(rt.direction))<ye?this.object.lookAt(this.target):(Rt.setFromNormalAndCoplanarPoint(this.object.up,this.target),rt.intersectPlane(Rt,this.target))))}else if(this.object.isOrthographicCamera){const n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),n!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>ft||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ft||this._lastTargetPosition.distanceToSquared(this.target)>ft?(this.dispatchEvent(Et),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?U/60*this.autoRotateSpeed*t:U/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){O.setFromMatrixColumn(e,0),O.multiplyScalar(-t),this._panOffset.add(O)}_panUp(t,e){this.screenSpacePanning===!0?O.setFromMatrixColumn(e,1):(O.setFromMatrixColumn(e,0),O.crossVectors(this.object.up,O)),O.multiplyScalar(t),this._panOffset.add(O)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;O.copy(o).sub(this.target);let s=O.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/i.clientHeight,this.object.matrix),this._panUp(2*e*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),o=t-i.left,s=e-i.top,n=i.width,r=i.height;this._mouse.x=o/n*2-1,this._mouse.y=-(s/r)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(U*this._rotateDelta.x/e.clientHeight),this._rotateUp(U*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(U*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-U*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(U*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-U*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),o=.5*(t.pageY+e.y);this._rotateStart.set(i,o)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),o=.5*(t.pageY+e.y);this._panStart.set(i,o)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,o=t.pageY-e.y,s=Math.sqrt(i*i+o*o);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),o=.5*(t.pageX+i.x),s=.5*(t.pageY+i.y);this._rotateEnd.set(o,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(U*this._rotateDelta.x/e.clientHeight),this._rotateUp(U*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),o=.5*(t.pageY+e.y);this._panEnd.set(i,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,o=t.pageY-e.y,s=Math.sqrt(i*i+o*o);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const n=(t.pageX+e.x)*.5,r=(t.pageY+e.y)*.5;this._updateZoomParameters(n,r)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new P,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Me(a){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(a.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(a)&&(this._addPointer(a),a.pointerType==="touch"?this._onTouchStart(a):this._onMouseDown(a)))}function _e(a){this.enabled!==!1&&(a.pointerType==="touch"?this._onTouchMove(a):this._onMouseMove(a))}function xe(a){switch(this._removePointer(a),this._pointers.length){case 0:this.domElement.releasePointerCapture(a.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(kt),this.state=x.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Te(a){let t;switch(a.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case tt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(a),this.state=x.DOLLY;break;case tt.ROTATE:if(a.ctrlKey||a.metaKey||a.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(a),this.state=x.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(a),this.state=x.ROTATE}break;case tt.PAN:if(a.ctrlKey||a.metaKey||a.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(a),this.state=x.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(a),this.state=x.PAN}break;default:this.state=x.NONE}this.state!==x.NONE&&this.dispatchEvent(vt)}function Pe(a){switch(this.state){case x.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(a);break;case x.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(a);break;case x.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(a);break}}function Ce(a){this.enabled===!1||this.enableZoom===!1||this.state!==x.NONE||(a.preventDefault(),this.dispatchEvent(vt),this._handleMouseWheel(this._customWheelEvent(a)),this.dispatchEvent(kt))}function Se(a){this.enabled!==!1&&this._handleKeyDown(a)}function Ee(a){switch(this._trackPointer(a),this._pointers.length){case 1:switch(this.touches.ONE){case $.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(a),this.state=x.TOUCH_ROTATE;break;case $.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(a),this.state=x.TOUCH_PAN;break;default:this.state=x.NONE}break;case 2:switch(this.touches.TWO){case $.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(a),this.state=x.TOUCH_DOLLY_PAN;break;case $.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(a),this.state=x.TOUCH_DOLLY_ROTATE;break;default:this.state=x.NONE}break;default:this.state=x.NONE}this.state!==x.NONE&&this.dispatchEvent(vt)}function Re(a){switch(this._trackPointer(a),this.state){case x.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(a),this.update();break;case x.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(a),this.update();break;case x.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(a),this.update();break;case x.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(a),this.update();break;default:this.state=x.NONE}}function Ae(a){this.enabled!==!1&&a.preventDefault()}function De(a){a.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ne(a){a.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Ot={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class st{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ke=new jt(-1,1,1,-1,0,1);class Oe extends K{constructor(){super(),this.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new xt([0,2,0,0,2,0],2))}}const Le=new Oe;class yt{constructor(t){this._mesh=new j(Le,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,ke)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Ie extends st{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Y?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=mt.clone(t.uniforms),this.material=new Y({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new yt(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class At extends st{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const o=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let n,r;this.inverse?(n=0,r=1):(n=1,r=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),s.buffers.stencil.setFunc(o.ALWAYS,n,4294967295),s.buffers.stencil.setClear(r),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(o.EQUAL,1,4294967295),s.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),s.buffers.stencil.setLocked(!0)}}class Be extends st{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Fe{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new P);this._width=i.width,this._height=i.height,e=new ut(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:dt}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ie(Ot),this.copyPass.material.blending=Yt,this.clock=new Ht}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let o=0,s=this.passes.length;o<s;o++){const n=this.passes[o];if(n.enabled!==!1){if(n.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),n.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),n.needsSwap){if(i){const r=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}At!==void 0&&(n instanceof At?i=!0:n instanceof Be&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new P);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(i,o),this.renderTarget2.setSize(i,o);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,o)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class ze extends st{constructor(t,e,i=null,o=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=o,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new v}render(t,e,i){const o=t.autoClear;t.autoClear=!1;let s,n;this.overrideMaterial!==null&&(n=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=n),t.autoClear=o}}const Ge={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new v(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class it extends st{constructor(t,e,i,o){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=o,this.resolution=t!==void 0?new P(t.x,t.y):new P(256,256),this.clearColor=new v(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);this.renderTargetBright=new ut(s,n,{type:dt}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new ut(s,n,{type:dt});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const h=new ut(s,n,{type:dt});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),s=Math.round(s/2),n=Math.round(n/2)}const r=Ge;this.highPassUniforms=mt.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Y({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new P(1/s,1/n),s=Math.round(s/2),n=Math.round(n/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const d=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=d,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const m=Ot;this.copyUniforms=mt.clone(m.uniforms),this.blendMaterial=new Y({uniforms:this.copyUniforms,vertexShader:m.vertexShader,fragmentShader:m.fragmentShader,blending:Z,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new v,this.oldClearAlpha=1,this.basic=new bt,this.fsQuad=new yt(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),o=Math.round(e/2);this.renderTargetBright.setSize(i,o);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,o),this.renderTargetsVertical[s].setSize(i,o),this.separableBlurMaterials[s].uniforms.invSize.value=new P(1/i,1/o),i=Math.round(i/2),o=Math.round(o/2)}render(t,e,i,o,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const n=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let r=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[l].uniforms.direction.value=it.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=it.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),r=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=n}getSeparableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new Y({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new P(.5,.5)},direction:{value:new P(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Y({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}it.BlurDirectionX=new P(1,0);it.BlurDirectionY=new P(0,1);const Ue={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class je extends st{constructor(){super();const t=Ue;this.uniforms=mt.clone(t.uniforms),this.material=new Vt({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new yt(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Kt.getTransfer(this._outputColorSpace)===Zt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Wt?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Xt?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Qt?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Nt?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===qt?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===$t&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function Ye(){const a=document.createElement("canvas");a.width=256,a.height=256;const t=a.getContext("2d");if(t){const i=t.createLinearGradient(0,0,256,256);i.addColorStop(0,"#f7f3f6"),i.addColorStop(.5,"#eae2e9"),i.addColorStop(1,"#f4eef3"),t.fillStyle=i,t.fillRect(0,0,256,256),t.strokeStyle="rgba(255, 255, 255, 0.32)",t.lineWidth=1;for(let o=-256;o<512;o+=8)t.beginPath(),t.moveTo(o,0),t.lineTo(o+256,256),t.stroke();t.strokeStyle="rgba(180, 155, 175, 0.14)";for(let o=-256;o<512;o+=8)t.beginPath(),t.moveTo(o+256,0),t.lineTo(o,256),t.stroke()}const e=new se(a);return e.wrapS=Pt,e.wrapT=Pt,e.colorSpace=oe,e}function He(){const a=new J;a.position.set(0,-3.32,0);const t=Ye(),e=new Tt({map:t,color:new v("#efe7ee"),roughness:.48,metalness:.06,emissive:new v("#22111d"),emissiveIntensity:.14}),i=new Tt({color:new v("#f292bc"),roughness:.28,metalness:.18,emissive:new v("#f292bc"),emissiveIntensity:.28}),o=new bt({color:new v("#ffd6ea"),transparent:!0,opacity:.2}),s=[],n=new W(.62,.44,.62);s.push(n);const r=new j(n,e);r.position.y=.22,a.add(r);const l=new W(.642,.445,.11),d=new W(.11,.445,.642);s.push(l,d);const m=new j(l,i);m.position.y=.22;const u=new j(d,i);u.position.y=.22,a.add(m,u);const f=new Jt(.52,.52);s.push(f);const h=new j(f,o);h.rotation.x=-Math.PI/2,h.position.y=.445,a.add(h);const p=new te("#ffb6da",.8,3.6,1.8);p.position.set(0,.56,0),a.add(p);const g=new J;g.position.set(0,.44,-.32),a.add(g);const b=new J;b.position.set(0,0,.32),g.add(b);const M=new W(.68,.12,.68);s.push(M);const _=new j(M,e);_.position.y=.04,b.add(_);const y=new W(.7,.132,.115),C=new W(.115,.132,.7);s.push(y,C);const k=new j(y,i);k.position.y=.045;const F=new j(C,i);F.position.y=.045,b.add(k,F);const z=new J;z.position.set(0,.125,0),b.add(z);const w=new ee(.12,.028,12,28);s.push(w);const R=[{rotY:.45,rotZ:.36,posX:-.1,posZ:.03},{rotY:-.45,rotZ:-.36,posX:.1,posZ:-.03},{rotY:2,rotZ:.32,posX:-.05,posZ:-.08},{rotY:-2,rotZ:-.32,posX:.05,posZ:.08}];for(const L of R){const G=new j(w,i);G.scale.set(1.25,.78,.68),G.rotation.set(.28,L.rotY,L.rotZ),G.position.set(L.posX,.045,L.posZ),z.add(G)}const S=new ie(.055,16,12);s.push(S);const A=new j(S,i);A.scale.set(1.1,.8,1.1),A.position.y=.03,z.add(A);const V=new W(.075,.015,.24);s.push(V);const T=new j(V,i);T.position.set(-.11,.005,.15),T.rotation.set(.16,.48,0);const E=new j(V,i);return E.position.set(.11,.005,.15),E.rotation.set(.16,-.48,0),z.add(T,E),{group:a,update(L,G,at,nt){const Lt=.72+.28*at,It=1+Math.sin(L*2.1)*.018*(1-G*.5);a.scale.setScalar(Lt*It),a.rotation.y=Math.sin(L*.45)*.08+.35,g.rotation.x=-G*.92,i.color.copy(nt),i.emissive.copy(nt),i.emissiveIntensity=.24+G*.42,o.color.copy(nt).lerp(new v("#ffffff"),.65),o.opacity=.12+G*.72,p.color.copy(nt).lerp(new v("#ffffff"),.45),p.intensity=.4+G*2.4},dispose(){t.dispose(),e.dispose(),i.dispose(),o.dispose();for(const L of s)L.dispose()}}}function Ve(a,t,e){const s=-3.15+a*6.35,n=1-a,r=2.42*Math.pow(n,.88)+.04,d=a*13,m=d-Math.floor(d),u=Math.pow(1-m,.62),f=7-Math.floor(a*2.5),h=a*2.4,p=.82+.18*Math.cos(t*f+h),b=r*(.64+.36*u)*p*e,M=-.26*Math.pow(e,1.45)*(.3+.7*n),_=s+M+(Math.random()-.5)*.06,y=Math.cos(t)*b,C=Math.sin(t)*b,k=Math.pow(e,1.35),F=(1-m)*.25,z=pt.clamp(k*.78+F+a*.14,0,1);return{pos:new N(y,_,C),colorMix:z}}function Ke(a){const t=a?16500:32e3,e=new Float32Array(t*3),i=new Float32Array(t*3),o=new Float32Array(t*3),s=new Float32Array(t*3),n=new Float32Array(t*3),r=new Float32Array(t),l=new Float32Array(t*4);for(let h=0;h<t;h++){const p=h*3,g=h*4,b=Math.pow(Math.random(),.7)*.24,M=Math.random()*Math.PI*2;i[p]=Math.cos(M)*b,i[p+1]=-3+Math.random()*.28,i[p+2]=Math.sin(M)*b;const _=Math.random()*Math.PI*2,y=Math.pow(Math.random(),.58)*3.1,C=1+.14*Math.sin(_*4+y*2.1);o[p]=Math.cos(_)*y*C,o[p+1]=-1.75+(Math.random()-.5)*.42*(1-y/4.2),o[p+2]=Math.sin(_)*y*C;const k=Math.pow(Math.random(),1.24),F=Math.random()*Math.PI*2,z=Math.random()<.62?.58+.42*Math.pow(Math.random(),.55):Math.random()*.65,w=Ve(k,F,z);s[p]=w.pos.x,s[p+1]=w.pos.y,s[p+2]=w.pos.z,e[p]=w.pos.x,e[p+1]=w.pos.y,e[p+2]=w.pos.z,r[h]=w.colorMix;const R=h%3,S=.8+Math.pow(Math.random(),.7)*5.8,A=R*(Math.PI*2/3)+S*.62+(Math.random()-.5)*1.1,V=(Math.random()-.5)*3.2*(1-S/8.5)+.15*Math.sin(S*1.5);n[p]=Math.cos(A)*S,n[p+1]=V,n[p+2]=Math.sin(A)*S;const T=Math.random()<.11?1:0;l[g]=T>.5?1.65+Math.random()*1.4:.65+Math.random()*1.15,l[g+1]=Math.random()*Math.PI*2,l[g+2]=k,l[g+3]=T}const d=new K;d.setAttribute("position",new D(e,3)),d.setAttribute("aGiftPos",new D(i,3)),d.setAttribute("aDiscPos",new D(o,3)),d.setAttribute("aTreePos",new D(s,3)),d.setAttribute("aNebulaPos",new D(n,3)),d.setAttribute("aColorMix",new D(r,1)),d.setAttribute("aRandom",new D(l,4));const m={uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uScatter:{value:0},uGather:{value:0},uTreeForm:{value:0},uNebula:{value:0},uCoreColor:{value:new v("#7c2d57")},uMidColor:{value:new v("#f29ec6")},uTipColor:{value:new v("#fff2f8")},uRippleOrigin:{value:new N(0,-100,0)},uRippleTime:{value:999}},u=new Y({uniforms:m,transparent:!0,depthWrite:!1,blending:Z,vertexShader:`
      uniform float uTime;
      uniform float uPixelRatio;
      uniform float uScatter;
      uniform float uGather;
      uniform float uTreeForm;
      uniform float uNebula;
      uniform vec3 uRippleOrigin;
      uniform float uRippleTime;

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

        // Bottom-to-top staggered formation inside gather/treeForm
        float localForm = clamp((uTreeForm * 1.28 - hNorm * 0.36) / 0.92, 0.0, 1.0);
        float formEase = localForm * localForm * (3.0 - 2.0 * localForm);

        // Phase 1: gift -> flat horizontal disc
        vec3 pDisc = mix(aGiftPos, aDiscPos, uScatter);

        // Swirling vortex twist during gather -> tree
        float swirlStrength = (1.0 - formEase) * uGather * 3.8;
        vec3 pTreeSwirl = rotateY(aTreePos, swirlStrength * (0.4 + hNorm));
        vec3 pos = mix(pDisc, pTreeSwirl, formEase);

        // Subtle living wind / breathing sway once formed
        float sway = sin(uTime * 1.15 + phase + aTreePos.y * 0.9) * 0.028 * formEase;
        pos.x += sway;
        pos.z += cos(uTime * 0.9 + phase) * 0.022 * formEase;

        // Interactive Nebula scatter morph
        if (uNebula > 0.001) {
          float nebSpin = uTime * 0.16;
          vec3 nebRotated = rotateY(aNebulaPos, nebSpin);
          nebRotated.y += sin(uTime * 1.2 + phase) * 0.18;
          pos = mix(pos, nebRotated, uNebula);
        }

        // Click/tap shockwave ripple
        float rippleBoost = 0.0;
        if (uRippleTime < 2.2) {
          float dist = distance(pos, uRippleOrigin);
          float waveRadius = uRippleTime * 3.4;
          float band = exp(-pow((dist - waveRadius) * 2.2, 2.0)) * (1.0 - uRippleTime / 2.2);
          vec3 dir = normalize(pos - uRippleOrigin + vec3(0.0001, 0.05, 0.0001));
          pos += dir * band * 0.42;
          rippleBoost = band;
        }

        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mvPosition;

        float twinkle = 0.72 + 0.28 * sin(uTime * (2.4 + isSpark * 2.1) + phase);
        float visibility = smoothstep(0.02, 0.28, uScatter);
        float pointSize = sizeRand * (16.5 + rippleBoost * 16.0) * (0.7 + 0.3 * visibility);
        gl_PointSize = clamp(pointSize * uPixelRatio / max(-mvPosition.z, 1.5), 1.2, 42.0);

        vColorMix = clamp(aColorMix + rippleBoost * 0.45, 0.0, 1.0);
        vAlpha = visibility * (0.34 + 0.56 * aColorMix + rippleBoost * 0.35) * twinkle;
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

        // Soft glowing core
        float softDisc = exp(-d * d * 16.0);

        // 4-point diamond star glint for sparkle particles
        float ax = abs(uv.x);
        float ay = abs(uv.y);
        float crossRays = exp(-ax * 26.0) * exp(-ay * 5.0) + exp(-ay * 26.0) * exp(-ax * 5.0);
        float shape = mix(softDisc, max(softDisc, crossRays * 0.95), vSpark);

        // 3-stop palette blend: deep rose core -> sakura mid -> snow-white tips
        vec3 col = mix(uCoreColor, uMidColor, smoothstep(0.0, 0.55, vColorMix));
        col = mix(col, uTipColor, smoothstep(0.5, 1.0, vColorMix));
        col += uTipColor * (vSpark * 0.28 * vTwinkle);

        float alpha = shape * vAlpha;
        if (alpha < 0.008) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `}),f=new Q(d,u);return f.frustumCulled=!1,{points:f,uniforms:m,dispose(){d.dispose(),u.dispose()}}}function Ze(a){const t=a?2400:4500,e=new Float32Array(t*3),i=new Float32Array(t),o=new Float32Array(t*3),s=4.65,n=-3.08,r=6.18;for(let f=0;f<t;f++){const h=f*3,p=f/(t-1);i[f]=p;const g=p*s*Math.PI*2,b=1-p,M=2.48*Math.pow(b,.86)+.09,_=.88+.12*Math.cos(g*(7-Math.floor(p*2.5))+p*2.4),y=M*_+(Math.random()-.5)*.14,C=(1-p*.6)*.16,k=n+p*r+(Math.random()-.5)*C;e[h]=Math.cos(g)*y,e[h+1]=k,e[h+2]=Math.sin(g)*y,o[h]=.8+Math.random()*1.4,o[h+1]=Math.random()*Math.PI*2,o[h+2]=Math.random()}const l=new K;l.setAttribute("position",new D(e,3)),l.setAttribute("aProgress",new D(i,1)),l.setAttribute("aRandom",new D(o,3));const d={uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uProgress:{value:0},uNebula:{value:0},uColor:{value:new v("#ffd3e8")},uTipColor:{value:new v("#ffffff")}},m=new Y({uniforms:d,transparent:!0,depthWrite:!1,blending:Z,vertexShader:`
      uniform float uTime;
      uniform float uPixelRatio;
      uniform float uProgress;
      uniform float uNebula;

      attribute float aProgress;
      attribute vec3 aRandom;

      varying float vAlpha;
      varying float vCore;

      void main() {
        float visible = smoothstep(aProgress - 0.04, aProgress, uProgress);
        float headGlow = exp(-pow((uProgress - aProgress) * 14.0, 2.0)) * step(aProgress, uProgress + 0.02);

        vec3 pos = position;
        pos.y += sin(uTime * 1.5 + aRandom.y) * 0.018;

        // Disperse gently when nebula mode is toggled
        if (uNebula > 0.001) {
          float angle = uTime * 0.25 + aProgress * 8.0;
          vec3 burst = vec3(cos(angle) * 4.5, (aProgress - 0.5) * 4.2, sin(angle) * 4.5);
          pos = mix(pos, burst, uNebula);
        }

        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mvPosition;

        // Travelling luminous pulse along ribbon
        float wave = 0.72 + 0.28 * sin(aProgress * 18.0 - uTime * 3.2);
        float size = aRandom.x * (18.0 + headGlow * 14.0) * visible;
        gl_PointSize = clamp(size * uPixelRatio / max(-mvPosition.z, 1.5), 0.0, 44.0);

        vAlpha = visible * (0.48 + 0.42 * wave + headGlow * 0.4) * (1.0 - uNebula * 0.45);
        vCore = clamp(aRandom.z * 0.6 + headGlow * 0.7, 0.0, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform vec3 uTipColor;

      varying float vAlpha;
      varying float vCore;

      void main() {
        if (vAlpha <= 0.01) discard;
        vec2 uv = gl_PointCoord - 0.5;
        float d = length(uv);
        if (d > 0.5) discard;

        float glow = exp(-d * d * 14.0);
        vec3 col = mix(uColor, uTipColor, vCore * 0.65);
        gl_FragColor = vec4(col, glow * vAlpha);
      }
    `}),u=new Q(l,m);return u.frustumCulled=!1,{points:u,uniforms:d,dispose(){l.dispose(),m.dispose()}}}function We(){const a=new J,t=900,e=new Float32Array(t*3),i=new Float32Array(t),o=new Float32Array(t),s=h=>{const p=h*3.1*Math.PI*2-.6,g=.16+Math.pow(h,.78)*1.95*(1-.28*Math.pow(h,2)),b=-2.95+h*5.2;return new N(Math.cos(p)*g,b,Math.sin(p)*g)};for(let h=0;h<t;h++){const p=h*3,g=h/(t-1);i[h]=g;const b=s(g),M=h%24===0?1:0;o[h]=M;const _=M>.5?.06:.025;e[p]=b.x+(Math.random()-.5)*_,e[p+1]=b.y+(Math.random()-.5)*_,e[p+2]=b.z+(Math.random()-.5)*_}const n=new K;n.setAttribute("position",new D(e,3)),n.setAttribute("aProgress",new D(i,1)),n.setAttribute("aFlare",new D(o,1));const r={uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uProgress:{value:0},uFadeOut:{value:0},uColor:{value:new v("#ffd3e8")}},l=new Y({uniforms:r,transparent:!0,depthWrite:!1,blending:Z,vertexShader:`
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
        float size = mix(17.0, 56.0, aFlare) * drawn * twinkle * (0.52 + 0.48 * trailFade);
        gl_PointSize = clamp(size * uPixelRatio / max(-mvPosition.z, 1.5), 0.0, 68.0);

        vAlpha = drawn * trailFade * mix(0.86, 0.98, aFlare);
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
    `}),d=new Q(n,l);d.frustumCulled=!1,a.add(d);const m=new K;m.setAttribute("position",new D(new Float32Array([0,0,0]),3));const u=new Y({uniforms:{uPixelRatio:r.uPixelRatio,uColor:r.uColor,uOpacity:{value:0}},transparent:!0,depthWrite:!1,blending:Z,vertexShader:`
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
        // Subtle horizontal anamorphic streak matching step_31_shot_1.png
        float streak = exp(-abs(uv.y) * 40.0) * exp(-abs(uv.x) * 4.5) * 0.85;
        float intensity = orb + halo + streak;
        vec3 col = mix(uColor, vec3(1.0), orb);
        gl_FragColor = vec4(col, intensity * vOpacity);
      }
    `}),f=new Q(m,u);return f.frustumCulled=!1,a.add(f),{group:a,uniforms:r,updateHead(h,p,g){r.uProgress.value=h,r.uFadeOut.value=p,r.uColor.value.copy(g);const b=h>.01&&p<.99;if(a.visible=b,!b)return;const M=s(h);f.position.copy(M),u.uniforms.uOpacity.value=(1-p)*Math.min(1,h*6)},dispose(){n.dispose(),l.dispose(),m.dispose(),u.dispose()}}}function Xe(){const t=new Float32Array(5100),e=new Float32Array(1700*3),i=new Float32Array(1700*3),o=3.55;for(let d=0;d<1700;d++){const m=d*3,u=Math.random()*Math.PI*2,f=.78+.22*Math.pow(Math.random(),.5),h=16*Math.pow(Math.sin(u),3),p=13*Math.cos(u)-5*Math.cos(2*u)-2*Math.cos(3*u)-Math.cos(4*u),g=(Math.random()-.5)*.22*(1-.4*Math.abs(Math.cos(u))),b=.0285*f,M=.0255*f;t[m]=h*b+(Math.random()-.5)*.024,t[m+1]=o+p*M+(Math.random()-.5)*.024,t[m+2]=g;const _=5,y=Math.PI*2/(_*2),C=Math.floor(Math.random()*(_*2)),k=Math.random(),F=C*y+Math.PI/2,z=(C+1)*y+Math.PI/2,w=C%2===0?.44:.19,R=(C+1)%2===0?.44:.19,S=.8+.2*Math.random(),A=pt.lerp(Math.cos(F)*w,Math.cos(z)*R,k)*S,V=pt.lerp(Math.sin(F)*w,Math.sin(z)*R,k)*S,T=(Math.random()-.5)*.16;e[m]=A+(Math.random()-.5)*.02,e[m+1]=o+V+(Math.random()-.5)*.02,e[m+2]=T,i[m]=.75+Math.random()*1.45,i[m+1]=Math.random()*Math.PI*2,i[m+2]=Math.random()<.18?1:0}const s=new K;s.setAttribute("position",new D(t,3)),s.setAttribute("aStarPos",new D(e,3)),s.setAttribute("aRandom",new D(i,3));const n={uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uProgress:{value:0},uMorph:{value:0},uNebula:{value:0},uColor:{value:new v("#ff88be")},uTipColor:{value:new v("#fff5fa")}},r=new Y({uniforms:n,transparent:!0,depthWrite:!1,blending:Z,vertexShader:`
      uniform float uTime;
      uniform float uPixelRatio;
      uniform float uProgress;
      uniform float uMorph;
      uniform float uNebula;

      attribute vec3 aStarPos;
      attribute vec3 aRandom;

      varying float vAlpha;
      varying float vSpark;

      void main() {
        vec3 basePos = mix(position, aStarPos, uMorph);

        // Gentle front-facing sway around Y so heart/star silhouette stays readable
        float spin = sin(uTime * 0.78) * 0.36;
        float c = cos(spin);
        float s = sin(spin);
        vec3 centered = basePos - vec3(0.0, 3.55, 0.0);
        vec3 spun = vec3(centered.x * c - centered.z * s, centered.y, centered.x * s + centered.z * c);
        vec3 pos = spun * (0.3 + 0.7 * uProgress) + vec3(0.0, 3.55 + (1.0 - uProgress) * 0.35, 0.0);

        if (uNebula > 0.001) {
          pos.y += uNebula * 1.2;
          pos.xz *= (1.0 + uNebula * 2.4);
        }

        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mvPosition;

        float twinkle = 0.72 + 0.28 * sin(uTime * 3.5 + aRandom.y);
        float size = aRandom.x * 20.0 * uProgress * twinkle;
        gl_PointSize = clamp(size * uPixelRatio / max(-mvPosition.z, 1.5), 0.0, 40.0);

        vAlpha = uProgress * twinkle * (0.65 + 0.35 * aRandom.z);
        vSpark = aRandom.z;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform vec3 uTipColor;

      varying float vAlpha;
      varying float vSpark;

      void main() {
        if (vAlpha <= 0.01) discard;
        vec2 uv = gl_PointCoord - 0.5;
        float d = length(uv);
        if (d > 0.5) discard;

        float core = exp(-d * d * 18.0);
        float ax = abs(uv.x);
        float ay = abs(uv.y);
        float star = exp(-ax * 24.0) * exp(-ay * 5.5) + exp(-ay * 24.0) * exp(-ax * 5.5);
        float shape = mix(core, max(core, star * 0.9), vSpark);

        vec3 col = mix(uColor, uTipColor, 0.45 + 0.45 * vSpark);
        gl_FragColor = vec4(col, shape * vAlpha);
      }
    `}),l=new Q(s,r);return l.frustumCulled=!1,{points:l,uniforms:n,dispose(){s.dispose(),r.dispose()}}}function Qe(a){const t=a?2200:4200,e=new Float32Array(t*3),i=new Float32Array(t*3);for(let g=0;g<t;g++){const b=g*3,M=Math.random()*Math.PI*2,_=.55+Math.pow(Math.random(),.75)*4.4,y=_*.55;e[b]=Math.cos(M+y)*_,e[b+1]=-3.32+(Math.random()-.5)*.11,e[b+2]=Math.sin(M+y)*_,i[b]=.55+Math.random()*1.15,i[b+1]=Math.random()*Math.PI*2,i[b+2]=Math.max(0,1-_/5)}const o=new K;o.setAttribute("position",new D(e,3)),o.setAttribute("aRandom",new D(i,3));const s={uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uFloorReveal:{value:0},uColor:{value:new v("#f29ec6")},uTipColor:{value:new v("#fff2f8")}},n=new Y({uniforms:s,transparent:!0,depthWrite:!1,blending:Z,vertexShader:`
      uniform float uTime;
      uniform float uPixelRatio;
      uniform float uFloorReveal;

      attribute vec3 aRandom;
      varying float vAlpha;
      varying float vMix;

      void main() {
        float spin = uTime * 0.085;
        float c = cos(spin);
        float s = sin(spin);
        vec3 pos = vec3(position.x * c - position.z * s, position.y, position.x * s + position.z * c);

        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mvPosition;

        float twinkle = 0.65 + 0.35 * sin(uTime * 2.2 + aRandom.y);
        float size = aRandom.x * 13.0 * uFloorReveal;
        gl_PointSize = clamp(size * uPixelRatio / max(-mvPosition.z, 1.5), 0.0, 26.0);

        vAlpha = uFloorReveal * (0.14 + 0.42 * aRandom.z) * twinkle;
        vMix = aRandom.z;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform vec3 uTipColor;
      varying float vAlpha;
      varying float vMix;
      void main() {
        if (vAlpha <= 0.008) discard;
        vec2 uv = gl_PointCoord - 0.5;
        float d = length(uv);
        if (d > 0.5) discard;
        float glow = exp(-d * d * 16.0);
        vec3 col = mix(uColor, uTipColor, vMix * 0.55);
        gl_FragColor = vec4(col, glow * vAlpha);
      }
    `}),r=new Q(o,n);r.frustumCulled=!1;const l=a?750:1350,d=new Float32Array(l*3),m=new Float32Array(l*4);for(let g=0;g<l;g++){const b=g*3,M=g*4;d[b]=(Math.random()-.5)*26,d[b+1]=(Math.random()-.5)*16,d[b+2]=(Math.random()-.5)*20-2,m[M]=.5+Math.random()*1.3,m[M+1]=Math.random()*Math.PI*2,m[M+2]=Math.random()<.55?.15+Math.random()*.45:0,m[M+3]=Math.random()}const u=new K;u.setAttribute("position",new D(d,3)),u.setAttribute("aRandom",new D(m,4));const f={uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uFloorReveal:{value:1},uColor:{value:new v("#f4a8ca")},uTipColor:{value:new v("#ffffff")}},h=new Y({uniforms:f,transparent:!0,depthWrite:!1,blending:Z,vertexShader:`
      uniform float uTime;
      uniform float uPixelRatio;

      attribute vec4 aRandom;
      varying float vAlpha;
      varying float vTint;

      void main() {
        vec3 pos = position;
        float speed = aRandom.z;
        if (speed > 0.01) {
          pos.y = mod(pos.y - uTime * speed + 8.0, 16.0) - 8.0;
          pos.x += sin(uTime * 0.45 + aRandom.y) * 0.35;
        }

        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mvPosition;

        float twinkle = 0.5 + 0.5 * sin(uTime * (1.5 + aRandom.x) + aRandom.y);
        float size = aRandom.x * (speed > 0.01 ? 14.0 : 9.0);
        gl_PointSize = clamp(size * uPixelRatio / max(-mvPosition.z, 2.0), 0.8, 18.0);

        vAlpha = (speed > 0.01 ? 0.52 : 0.36) * twinkle;
        vTint = aRandom.w;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform vec3 uTipColor;
      varying float vAlpha;
      varying float vTint;

      void main() {
        vec2 uv = gl_PointCoord - 0.5;
        float d = length(uv);
        if (d > 0.5) discard;
        float glow = exp(-d * d * 18.0);
        vec3 col = mix(uColor, uTipColor, 0.5 + 0.5 * vTint);
        gl_FragColor = vec4(col, glow * vAlpha);
      }
    `}),p=new Q(u,h);return p.frustumCulled=!1,{floorPoints:r,snowPoints:p,floorUniforms:s,snowUniforms:f,dispose(){o.dispose(),n.dispose(),u.dispose(),h.dispose()}}}class qe{constructor(t,e,i={}){c(this,"renderer");c(this,"scene");c(this,"camera");c(this,"controls");c(this,"composer");c(this,"bloomPass");c(this,"treeGroup");c(this,"giftRig");c(this,"treeSystem");c(this,"ribbonSystem");c(this,"cometSystem");c(this,"topperSystem");c(this,"ambientSystems");c(this,"hitMesh");c(this,"raycaster",new ae);c(this,"pointerDownPos",new P);c(this,"pointerDownTime",0);c(this,"currentBg",new v(I.rose.bg));c(this,"targetBg",new v(I.rose.bg));c(this,"currentCore",new v(I.rose.core));c(this,"targetCore",new v(I.rose.core));c(this,"currentMid",new v(I.rose.mid));c(this,"targetMid",new v(I.rose.mid));c(this,"currentTip",new v(I.rose.tip));c(this,"targetTip",new v(I.rose.tip));c(this,"currentRibbon",new v(I.rose.ribbon));c(this,"targetRibbon",new v(I.rose.ribbon));c(this,"currentTopper",new v(I.rose.topper));c(this,"targetTopper",new v(I.rose.topper));c(this,"currentGiftRibbon",new v(I.rose.giftRibbon));c(this,"targetGiftRibbon",new v(I.rose.giftRibbon));c(this,"rippleTimer",999);c(this,"hasTriggeredOrbit",!1);c(this,"callbacks");c(this,"disposed",!1);c(this,"handlePointerDown",t=>{this.pointerDownPos.set(t.clientX,t.clientY),this.pointerDownTime=performance.now()});c(this,"handlePointerUp",t=>{var d,m,u,f;const e=t.clientX-this.pointerDownPos.x,i=t.clientY-this.pointerDownPos.y,o=performance.now()-this.pointerDownTime;if(Math.hypot(e,i)>7||o>420)return;const s=this.renderer.domElement.getBoundingClientRect(),n=new P((t.clientX-s.left)/s.width*2-1,-((t.clientY-s.top)/s.height)*2+1);if(this.raycaster.setFromCamera(n,this.camera),this.raycaster.intersectObject(this.giftRig.group,!0).length>0){this.triggerRipple(new N(0,-2.8,0)),(m=(d=this.callbacks).onGiftClick)==null||m.call(d);return}const l=this.raycaster.intersectObject(this.hitMesh,!1);l.length>0&&(this.triggerRipple(l[0].point),(f=(u=this.callbacks).onTreeSparkle)==null||f.call(u))});c(this,"handleResize",()=>{if(this.disposed)return;const t=window.innerWidth,e=window.innerHeight,i=Math.min(window.devicePixelRatio||1,2);this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.applyResponsiveCamera(t,e,!0),this.renderer.setPixelRatio(i),this.renderer.setSize(t,e,!1),this.composer.setSize(t,e),this.bloomPass.setSize(t,e),this.treeSystem.uniforms.uPixelRatio.value=i,this.ribbonSystem.uniforms.uPixelRatio.value=i,this.cometSystem.uniforms.uPixelRatio.value=i,this.topperSystem.uniforms.uPixelRatio.value=i,this.ambientSystems.floorUniforms.uPixelRatio.value=i,this.ambientSystems.snowUniforms.uPixelRatio.value=i});this.callbacks=i;const o=window.innerWidth,s=window.innerHeight,n=o<768;this.renderer=new ne({canvas:t,antialias:!0,powerPreference:"high-performance",alpha:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(o,s,!1),this.renderer.toneMapping=Nt,this.renderer.toneMappingExposure=1.05,this.scene=new re,this.scene.background=this.currentBg,this.camera=new le(44,o/s,.1,80),this.controls=new we(this.camera,t),this.controls.enableDamping=!0,this.controls.dampingFactor=.055,this.controls.enablePan=!1,this.controls.minDistance=5.4,this.controls.maxDistance=24,this.controls.minPolarAngle=Math.PI*.18,this.controls.maxPolarAngle=Math.PI*.56,this.applyResponsiveCamera(o,s,!0),this.controls.autoRotate=!1,this.controls.autoRotateSpeed=.45,this.controls.addEventListener("start",()=>{var f,h;this.hasTriggeredOrbit||(this.hasTriggeredOrbit=!0,(h=(f=this.callbacks).onFirstOrbit)==null||h.call(f))});const r=new ce("#f7dce8",.9),l=new Ct("#fff2f8",1.45);l.position.set(3.5,6,5.5);const d=new Ct("#f4a8ca",.85);d.position.set(-4,2,-4.5),this.scene.add(r,l,d),this.composer=new Fe(this.renderer),this.composer.addPass(new ze(this.scene,this.camera)),this.bloomPass=new it(new P(o,s),.72,.58,.26),this.composer.addPass(this.bloomPass),this.composer.addPass(new je),this.treeGroup=new J,this.scene.add(this.treeGroup),this.giftRig=He(),this.treeGroup.add(this.giftRig.group),this.treeSystem=Ke(n),this.ribbonSystem=Ze(n),this.cometSystem=We(),this.topperSystem=Xe(),this.ambientSystems=Qe(n),this.treeGroup.add(this.treeSystem.points,this.ribbonSystem.points,this.cometSystem.group,this.topperSystem.points,this.ambientSystems.floorPoints),this.scene.add(this.ambientSystems.snowPoints);const m=new he(2.55,6.8,12,1),u=new bt({visible:!1});this.hitMesh=new j(m,u),this.hitMesh.position.y=.05,this.treeGroup.add(this.hitMesh),this.setTheme(e,!0),t.addEventListener("pointerdown",this.handlePointerDown),t.addEventListener("pointerup",this.handlePointerUp),window.addEventListener("resize",this.handleResize)}applyResponsiveCamera(t,e,i){const o=t/Math.max(e,1);if(o<.85){const s=Math.min(21.5,11.2/Math.max(o*1.15,.52));this.controls.target.set(0,-.55,0),i&&this.camera.position.set(0,.55,s)}else this.controls.target.set(0,-.1,0),i&&this.camera.position.set(0,.35,10.6)}setTheme(t,e=!1){const i=I[t];this.targetBg.set(i.bg),this.targetCore.set(i.core),this.targetMid.set(i.mid),this.targetTip.set(i.tip),this.targetRibbon.set(i.ribbon),this.targetTopper.set(i.topper),this.targetGiftRibbon.set(i.giftRibbon),e&&(this.currentBg.copy(this.targetBg),this.currentCore.copy(this.targetCore),this.currentMid.copy(this.targetMid),this.currentTip.copy(this.targetTip),this.currentRibbon.copy(this.targetRibbon),this.currentTopper.copy(this.targetTopper),this.currentGiftRibbon.copy(this.targetGiftRibbon))}triggerRipple(t=new N(0,.2,0)){this.treeSystem.uniforms.uRippleOrigin.value.copy(t),this.rippleTimer=0}update(t,e){if(this.disposed)return;const i=1-Math.exp(-t*7.2);this.currentBg.lerp(this.targetBg,i),this.currentCore.lerp(this.targetCore,i),this.currentMid.lerp(this.targetMid,i),this.currentTip.lerp(this.targetTip,i),this.currentRibbon.lerp(this.targetRibbon,i),this.currentTopper.lerp(this.targetTopper,i),this.currentGiftRibbon.lerp(this.targetGiftRibbon,i),this.rippleTimer+=t;const o=e.elapsed;this.controls.autoRotate=e.isComplete&&!this.hasTriggeredOrbit,this.controls.update(),this.giftRig.update(o,e.giftOpen,e.giftPresence,this.currentGiftRibbon);const s=Math.min(1,e.scatter*1.35);this.cometSystem.uniforms.uTime.value=o,this.cometSystem.updateHead(e.spiral,s,this.currentRibbon);const n=this.treeSystem.uniforms;n.uTime.value=o,n.uScatter.value=e.scatter,n.uGather.value=e.gather,n.uTreeForm.value=e.treeForm,n.uNebula.value=e.nebulaMix,n.uCoreColor.value.copy(this.currentCore),n.uMidColor.value.copy(this.currentMid),n.uTipColor.value.copy(this.currentTip),n.uRippleTime.value=this.rippleTimer;const r=this.ribbonSystem.uniforms;r.uTime.value=o,r.uProgress.value=e.ribbon,r.uNebula.value=e.nebulaMix,r.uColor.value.copy(this.currentRibbon),r.uTipColor.value.copy(this.currentTip);const l=this.topperSystem.uniforms;l.uTime.value=o,l.uProgress.value=e.topper,l.uMorph.value=e.topperMorph,l.uNebula.value=e.nebulaMix,l.uColor.value.copy(this.currentTopper),l.uTipColor.value.copy(this.currentTip);const d=this.ambientSystems.floorUniforms;d.uTime.value=o,d.uFloorReveal.value=Math.min(1,e.treeForm*1.15)*(1-e.nebulaMix*.7),d.uColor.value.copy(this.currentMid),d.uTipColor.value.copy(this.currentTip);const m=this.ambientSystems.snowUniforms;m.uTime.value=o,m.uColor.value.copy(this.currentMid),m.uTipColor.value.copy(this.currentTip),this.composer.render()}dispose(){this.disposed=!0;const t=this.renderer.domElement;t.removeEventListener("pointerdown",this.handlePointerDown),t.removeEventListener("pointerup",this.handlePointerUp),window.removeEventListener("resize",this.handleResize),this.controls.dispose(),this.giftRig.dispose(),this.treeSystem.dispose(),this.ribbonSystem.dispose(),this.cometSystem.dispose(),this.topperSystem.dispose(),this.ambientSystems.dispose(),this.hitMesh.geometry.dispose(),this.hitMesh.material.dispose(),this.composer.dispose(),this.renderer.dispose()}}function wt(a){return a<0?0:a>1?1:a}function lt(a){const t=wt(a);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}function ct(a){const t=wt(a);return 1-Math.pow(1-t,3)}function Dt(a){const t=wt(a);return 1-Math.pow(1-t,5)}function H(a,t,e){return a<=t?0:a>=e?1:(a-t)/(e-t)}const q=17.5;function $e(a,t){const e=(a.trim()||"Merry Christmas").slice(0,24).replace(/"/g,'\\"');return[{lineNumber:1,text:"// Christmas Eve",startSec:.15,endSec:.7},{lineNumber:2,text:"const tree = new Pine();",startSec:.72,endSec:1.45},{lineNumber:3,text:"",startSec:1.45,endSec:1.5},{lineNumber:4,text:"const light = gift.open();",startSec:1.6,endSec:2.5},{lineNumber:5,text:"await light.spiral();",startSec:2.9,endSec:3.9},{lineNumber:6,text:"const dust = light.scatter();",startSec:5.35,endSec:6.35},{lineNumber:7,text:"await dust.gather();",startSec:7.05,endSec:7.95},{lineNumber:8,text:"",startSec:7.95,endSec:8},{lineNumber:9,text:"tree.formFrom(dust);",startSec:8.2,endSec:9.2},{lineNumber:10,text:"",startSec:9.2,endSec:9.25},{lineNumber:11,text:"await dust.trace(ribbon);",startSec:11.15,endSec:12.2},{lineNumber:12,text:`tree.tip = ${t==="star"?"star(dust)":"heart(dust)"};`,startSec:13.35,endSec:14.3},{lineNumber:13,text:`write("${e}");`,startSec:15,endSec:16.2}]}class Je{constructor(t,e=!1){c(this,"elapsed",0);c(this,"nebulaMix",0);c(this,"nebulaTarget",0);c(this,"topperMorph",0);c(this,"topperTarget",0);c(this,"reducedMotion");this.reducedMotion=e,this.topperMorph=t==="star"?1:0,this.topperTarget=this.topperMorph,e&&(this.elapsed=q)}replay(){this.nebulaTarget=0,this.elapsed=this.reducedMotion?q:0}jumpToEnd(){this.elapsed=Math.max(this.elapsed,q)}setNebulaScattered(t){this.nebulaTarget=t?1:0,t&&this.jumpToEnd()}isNebulaScattered(){return this.nebulaTarget>.5}setTopper(t){this.topperTarget=t==="star"?1:0}update(t){const e=Math.min(Math.max(t,0),.1);this.elapsed+=e;const i=1-Math.exp(-e*3.8);this.nebulaMix+=(this.nebulaTarget-this.nebulaMix)*i;const o=1-Math.exp(-e*5.2);this.topperMorph+=(this.topperTarget-this.topperMorph)*o;const s=this.elapsed,n=ct(H(s,1.6,2.7)),r=lt(H(s,7.6,9.2)),l=n*(1-.72*r),d=lt(H(s,2.9,5.4)),m=Dt(H(s,5.4,7.1)),u=lt(H(s,7.1,10.6)),f=ct(H(s,7.4,11.2)),h=lt(H(s,11.2,13.4)),p=Dt(H(s,13.4,15)),g=ct(H(s,15,17.5));return{elapsed:s,totalDuration:q,isComplete:s>=q,giftOpen:l,giftPresence:ct(H(s,0,.7)),spiral:d,scatter:m,gather:u,treeForm:f,ribbon:h,topper:p,blessing:g,nebulaMix:this.nebulaMix,topperMorph:this.topperMorph}}getCodeLines(t,e){const i=$e(t,e),o=this.elapsed;let s=-1;for(let n=0;n<i.length;n++)o>=i[n].startSec&&i[n].text.length>0&&(s=n);return i.map((n,r)=>{if(n.text.length===0)return{lineNumber:n.lineNumber,fullText:"",visibleText:"",isActive:!1};const l=H(o,n.startSec,n.endSec),d=Math.floor(l*n.text.length+1e-4);return{lineNumber:n.lineNumber,fullText:n.text,visibleText:n.text.slice(0,d),isActive:r===s&&o<q+1}})}}class ti{constructor(t,e,i,o){c(this,"root");c(this,"titleEl");c(this,"toEl");c(this,"bodyEl");c(this,"lastContentKey","");c(this,"lineEls",[]);this.root=t,this.titleEl=e,this.toEl=i,this.bodyEl=o}setContent(t){const e=`${t.title}
${t.to}
${t.msg}`;if(e===this.lastContentKey)return;this.lastContentKey=e,this.titleEl.textContent=t.title,this.toEl.textContent=`TO: ${t.to}`;const i=t.msg.split(`
`).map(s=>s.trim()).filter(s=>s.length>0),o=document.createDocumentFragment();this.lineEls=[];for(const s of i){const n=document.createElement("p");n.className="blessing-line",n.textContent=s,o.appendChild(n),this.lineEls.push(n)}this.bodyEl.replaceChildren(o)}updateProgress(t){this.root.style.opacity=t<=.005?"0":"1",this.root.style.pointerEvents=t>.2?"auto":"none";const e=Math.min(1,t/.35);this.titleEl.style.opacity=String(e),this.titleEl.style.transform=`translateY(${(1-e)*12}px)`;const i=Math.min(1,Math.max(0,(t-.16)/.3));this.toEl.style.opacity=String(i),this.toEl.style.transform=`translateY(${(1-i)*10}px)`;const o=Math.max(1,this.lineEls.length);for(let s=0;s<this.lineEls.length;s++){const n=.28+s/o*.45,r=Math.min(1,Math.max(0,(t-n)/.28)),l=this.lineEls[s];l.style.opacity=String(r),l.style.transform=`translateY(${(1-r)*9}px)`}}}function ht(a,t,e){if(!t)return;if(!e){a.appendChild(document.createTextNode(t));return}const i=document.createElement("span");i.className=e,i.textContent=t,a.appendChild(i)}function ei(a,t){if(t.startsWith("//")){ht(a,t,"tok-comment");return}const e=/("([^"\\]|\\.)*"?|\b(?:const|new|await)\b|\b(?:Pine|gift|light|dust|tree|ribbon|heart|star|write)\b|[().;=])/g;let i=0,o;for(;(o=e.exec(t))!==null;){o.index>i&&ht(a,t.slice(i,o.index));const s=o[0];let n;s.startsWith('"')?n="tok-string":s==="const"||s==="new"||s==="await"?n="tok-kw":s==="Pine"||s==="heart"||s==="star"||s==="write"?n="tok-fn":s==="gift"||s==="light"||s==="dust"||s==="tree"||s==="ribbon"?n="tok-var":n="tok-punct",ht(a,s,n),i=e.lastIndex}i<t.length&&ht(a,t.slice(i))}class ii{constructor(t,e){c(this,"root");c(this,"linesEl");c(this,"lastKey","");this.root=t,this.linesEl=e}setVisible(t){this.root.classList.toggle("is-hidden",!t)}render(t){const e=t.map(o=>`${o.lineNumber}:${o.visibleText}:${o.isActive?1:0}`).join("|");if(e===this.lastKey)return;this.lastKey=e;const i=document.createDocumentFragment();for(const o of t){const s=document.createElement("div");s.className="code-line"+(o.isActive?" is-active":"");const n=document.createElement("span");n.className="code-ln",n.textContent=String(o.lineNumber),s.appendChild(n);const r=document.createElement("span");if(r.className="code-text",o.visibleText.length>0?ei(r,o.visibleText):r.textContent=" ",o.isActive){const l=document.createElement("span");l.className="code-caret",l.setAttribute("aria-hidden","true"),r.appendChild(l)}s.appendChild(r),i.appendChild(s)}this.linesEl.replaceChildren(i)}}function X(a,t){const e="http://www.w3.org/2000/svg",i=document.createElementNS(e,"svg");i.setAttribute("viewBox","0 0 24 24"),i.setAttribute("width","18"),i.setAttribute("height","18"),i.setAttribute("fill","none"),i.setAttribute("stroke","currentColor"),i.setAttribute("stroke-width","1.8"),i.setAttribute("stroke-linecap","round"),i.setAttribute("stroke-linejoin","round"),i.setAttribute("aria-hidden","true");const o=document.createElementNS(e,"path");if(o.setAttribute("d",a),i.appendChild(o),t){const s=document.createElementNS(e,"path");s.setAttribute("d",t),i.appendChild(s)}return i}class si{constructor(t,e,i,o,s){c(this,"dockEl");c(this,"drawerRoot");c(this,"toastRoot");c(this,"config");c(this,"handlers");c(this,"scatterBtn");c(this,"musicBtn");c(this,"themeBtn");c(this,"drawerBackdrop");c(this,"drawerOpen",!1);c(this,"toastTimer",null);c(this,"toInput");c(this,"titleInput");c(this,"msgInput");c(this,"codeToggle");c(this,"swatchBtns",new Map);c(this,"topperBtns",new Map);this.dockEl=t,this.drawerRoot=e,this.toastRoot=i,this.config={...o},this.handlers=s,this.buildDock(),this.buildDrawer(),this.syncDrawerFields()}createDockButton(t,e,i,o){const s=document.createElement("button");s.type="button",s.className="dock-btn",s.setAttribute("aria-label",t),s.dataset.testid=o;const n=document.createElement("span");n.className="dock-icon",n.appendChild(e);const r=document.createElement("span");return r.className="dock-label",r.textContent=t,s.append(n,r),s.addEventListener("click",i),s}buildDock(){const t=this.createDockButton("重播",X("M3 12a9 9 0 1 0 3-6.7L3 8","M3 3v5h5"),()=>this.handlers.onReplay(),"btn-replay");this.scatterBtn=this.createDockButton("星云散开",X("M12 3v3m0 12v3M3 12h3m12 0h3m-3.6-6.4-2.1 2.1M7.7 16.3l-2.1 2.1m12.8 0-2.1-2.1M7.7 7.7 5.6 5.6","M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"),()=>this.handlers.onToggleScatter(),"btn-scatter"),this.musicBtn=this.createDockButton("八音盒",X("M9 18V5l12-2v13","M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm12-2a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"),async()=>{const i=await this.handlers.onToggleMusic();this.setMusicPlaying(i)},"btn-music"),this.themeBtn=this.createDockButton("换色",X("M12 2a10 10 0 1 0 10 10c0-1.1-.9-2-2-2h-2.5a1.5 1.5 0 0 1-1.5-1.5c0-.4.15-.77.4-1.05.5-.55.6-1.35.2-2.05A9.97 9.97 0 0 0 12 2z"),()=>this.handlers.onCycleTheme(),"btn-theme");const e=this.createDockButton("定制分享",X("M12 20h9","M16.5 3.5a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4Z"),()=>this.toggleDrawer(!0),"btn-share");e.classList.add("is-primary-action"),this.dockEl.replaceChildren(t,this.scatterBtn,this.musicBtn,this.themeBtn,e)}buildDrawer(){this.drawerBackdrop=document.createElement("div"),this.drawerBackdrop.className="drawer-backdrop",this.drawerBackdrop.setAttribute("aria-hidden","true"),this.drawerBackdrop.addEventListener("click",T=>{T.target===this.drawerBackdrop&&this.toggleDrawer(!1)});const t=document.createElement("div");t.className="share-drawer",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.setAttribute("aria-label","定制专属圣诞树");const e=document.createElement("div");e.className="drawer-header";const i=document.createElement("div"),o=document.createElement("h2");o.textContent="定制你的专属圣诞树";const s=document.createElement("p");s.textContent="修改内容会实时呈现在画布中，生成一条专属链接直接发给朋友",i.append(o,s);const n=document.createElement("button");n.type="button",n.className="drawer-close",n.setAttribute("aria-label","关闭"),n.appendChild(X("M18 6 6 18M6 6l12 12")),n.addEventListener("click",()=>this.toggleDrawer(!1)),e.append(i,n);const r=document.createElement("div");r.className="drawer-body";const l=document.createElement("div");l.className="field-group";const d=document.createElement("span");d.className="field-label",d.textContent="灵感模板";const m=document.createElement("div");m.className="chip-row";for(const T of fe){const E=document.createElement("button");E.type="button",E.className="preset-chip",E.textContent=T.label,E.addEventListener("click",()=>{this.updateConfig({...this.config,title:T.title,to:T.to,msg:T.msg},!0)}),m.appendChild(E)}l.append(d,m);const u=document.createElement("label");u.className="field-group";const f=document.createElement("span");f.className="field-label",f.textContent="收件人称呼 (TO:)",this.toInput=document.createElement("input"),this.toInput.type="text",this.toInput.maxLength=40,this.toInput.placeholder="例如：亲爱的你 / 小王",this.toInput.dataset.testid="input-to",this.toInput.addEventListener("input",()=>{this.updateConfig({...this.config,to:this.toInput.value||"亲爱的你"},!0)}),u.append(f,this.toInput);const h=document.createElement("label");h.className="field-group";const p=document.createElement("span");p.className="field-label",p.textContent="主标题",this.titleInput=document.createElement("input"),this.titleInput.type="text",this.titleInput.maxLength=40,this.titleInput.placeholder="Merry Christmas",this.titleInput.dataset.testid="input-title",this.titleInput.addEventListener("input",()=>{this.updateConfig({...this.config,title:this.titleInput.value||"Merry Christmas"},!0)}),h.append(p,this.titleInput);const g=document.createElement("label");g.className="field-group";const b=document.createElement("span");b.className="field-label",b.textContent="冬夜祝福语（换行自动排版）",this.msgInput=document.createElement("textarea"),this.msgInput.rows=4,this.msgInput.maxLength=240,this.msgInput.dataset.testid="input-msg",this.msgInput.addEventListener("input",()=>{this.updateConfig({...this.config,msg:this.msgInput.value},!0)}),g.append(b,this.msgInput);const M=document.createElement("div");M.className="field-group";const _=document.createElement("span");_.className="field-label",_.textContent="星尘配色";const y=document.createElement("div");y.className="swatch-row";for(const T of ot){const E=I[T],L=document.createElement("button");L.type="button",L.className="swatch-btn",L.dataset.theme=T,L.dataset.testid=`swatch-${T}`;const G=document.createElement("span");G.className="swatch-dot",G.style.background=`radial-gradient(circle at 30% 30%, ${E.tip}, ${E.swatch} 65%, ${E.core})`;const at=document.createElement("span");at.textContent=E.name,L.append(G,at),L.addEventListener("click",()=>{this.updateConfig({...this.config,theme:T},!1)}),this.swatchBtns.set(T,L),y.appendChild(L)}M.append(_,y);const C=document.createElement("div");C.className="field-group";const k=document.createElement("span");k.className="field-label",k.textContent="树顶星光";const F=document.createElement("div");F.className="seg-row";const z=[{id:"heart",label:"粒子爱心"},{id:"star",label:"星辰之冠"}];for(const T of z){const E=document.createElement("button");E.type="button",E.className="seg-btn",E.textContent=T.label,E.dataset.testid=`topper-${T.id}`,E.addEventListener("click",()=>{this.updateConfig({...this.config,top:T.id},!1)}),this.topperBtns.set(T.id,E),F.appendChild(E)}C.append(k,F);const w=document.createElement("label");w.className="toggle-row";const R=document.createElement("span");R.textContent="显示左侧 noel.js 浪漫代码",this.codeToggle=document.createElement("input"),this.codeToggle.type="checkbox",this.codeToggle.addEventListener("change",()=>{this.updateConfig({...this.config,code:this.codeToggle.checked},!1)}),w.append(R,this.codeToggle),r.append(l,u,h,g,M,C,w);const S=document.createElement("div");S.className="drawer-footer";const A=document.createElement("button");A.type="button",A.className="btn-copy-link",A.dataset.testid="btn-copy-link",A.append(X("M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71","M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"));const V=document.createElement("span");V.textContent="复制专属分享链接",A.appendChild(V),A.addEventListener("click",()=>this.copyShareLink()),S.appendChild(A),t.append(e,r,S),this.drawerBackdrop.appendChild(t),this.drawerRoot.replaceChildren(this.drawerBackdrop)}setConfig(t){this.config={...t},this.syncDrawerFields()}updateConfig(t,e){this.config=t,this.syncDrawerFields(),this.handlers.onConfigChange(t,e)}syncDrawerFields(){document.activeElement!==this.toInput&&(this.toInput.value=this.config.to),document.activeElement!==this.titleInput&&(this.titleInput.value=this.config.title),document.activeElement!==this.msgInput&&(this.msgInput.value=this.config.msg),this.codeToggle.checked=this.config.code;for(const[t,e]of this.swatchBtns.entries()){const i=t===this.config.theme;e.classList.toggle("is-active",i),e.setAttribute("aria-pressed",String(i))}for(const[t,e]of this.topperBtns.entries()){const i=t===this.config.top;e.classList.toggle("is-active",i),e.setAttribute("aria-pressed",String(i))}}setScatterActive(t){this.scatterBtn.classList.toggle("is-active",t),this.scatterBtn.setAttribute("aria-pressed",String(t));const e=this.scatterBtn.querySelector(".dock-label");e&&(e.textContent=t?"聚合成树":"星云散开")}setMusicPlaying(t){this.musicBtn.classList.toggle("is-active",t),this.musicBtn.setAttribute("aria-pressed",String(t))}toggleDrawer(t){this.drawerOpen=t!==void 0?t:!this.drawerOpen,this.drawerBackdrop.classList.toggle("is-open",this.drawerOpen),this.drawerBackdrop.setAttribute("aria-hidden",String(!this.drawerOpen))}isDrawerOpen(){return this.drawerOpen}async copyShareLink(){const t=ve(this.config);window.history.replaceState(null,"",t);try{await navigator.clipboard.writeText(t),this.showToast("专属链接已复制，发给 TA 打开吧")}catch{const e=document.createElement("textarea");e.value=t,e.style.position="fixed",e.style.opacity="0",document.body.appendChild(e),e.select(),document.execCommand("copy"),document.body.removeChild(e),this.showToast("专属链接已生成，可从地址栏直接分享")}return t}showToast(t){const e=document.createElement("div");e.className="toast-pill",e.textContent=t,this.toastRoot.replaceChildren(e),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{e.classList.add("is-fading"),window.setTimeout(()=>{this.toastRoot.contains(e)&&this.toastRoot.removeChild(e)},280)},2600)}}function gt(a){const t=I[a.theme],e=document.documentElement;e.style.setProperty("--bg",t.bg),e.style.setProperty("--accent",t.accent),e.style.setProperty("--accent-glow",t.glow);const i=document.querySelector('meta[name="theme-color"]');i&&i.setAttribute("content",t.bg),document.title=`${a.title} · 专属粒子圣诞树`}function oi(){const a=document.getElementById("scene-canvas"),t=document.getElementById("code-overlay"),e=document.getElementById("code-lines"),i=document.getElementById("blessing-overlay"),o=document.getElementById("blessing-title"),s=document.getElementById("blessing-to"),n=document.getElementById("blessing-body"),r=document.getElementById("control-dock"),l=document.getElementById("share-drawer-root"),d=document.getElementById("toast-root"),m=document.getElementById("gesture-hint");if(!a||!t||!e||!i||!o||!s||!n||!r||!l||!d||!m)return;let u=be(window.location.search);gt(u);const f=window.matchMedia("(prefers-reduced-motion: reduce)").matches,h=new Je(u.top,f),p=new me,g=new ii(t,e);g.setVisible(u.code);const b=new ti(i,o,s,n);b.setContent(u);let M=!1;const _=()=>{M=!0,m.classList.remove("is-visible")};let y;const C=new qe(a,u.theme,{onTreeSparkle:()=>{p.playSparkleChime(),_()},onGiftClick:()=>{p.playSparkleChime(),_(),h.isNebulaScattered()?(h.setNebulaScattered(!1),y.setScatterActive(!1)):h.replay()},onFirstOrbit:()=>{_()}});y=new si(r,l,d,u,{onReplay:()=>{h.replay(),y.setScatterActive(!1)},onToggleScatter:()=>{const w=!h.isNebulaScattered();h.setNebulaScattered(w),y.setScatterActive(w)},onToggleMusic:async()=>p.toggle(),onCycleTheme:()=>{const w=ot.indexOf(u.theme),R=ot[(w+1)%ot.length];u={...u,theme:R},gt(u),C.setTheme(R),y.setConfig(u),y.showToast(`已切换至「${I[R].name}」`)},onConfigChange:(w,R)=>{u=w,gt(u),C.setTheme(u.theme),h.setTopper(u.top),g.setVisible(u.code),b.setContent(u),R&&h.jumpToEnd()}}),window.addEventListener("keydown",w=>{var S;const R=(S=w.target)==null?void 0:S.tagName;if(R==="INPUT"||R==="TEXTAREA"){w.key==="Escape"&&y.toggleDrawer(!1);return}if(w.key==="Escape"&&y.isDrawerOpen())y.toggleDrawer(!1);else if(w.code==="Space"){w.preventDefault();const A=!h.isNebulaScattered();h.setNebulaScattered(A),y.setScatterActive(A)}else(w.key==="m"||w.key==="M")&&p.toggle().then(A=>y.setMusicPlaying(A))}),window.__NOEL_APP__={getState:()=>({config:u,scattered:h.isNebulaScattered()}),replay:()=>h.replay(),jumpToEnd:()=>h.jumpToEnd()};let k=performance.now(),F=0;const z=w=>{const R=(w-k)/1e3;k=w;const S=h.update(R);C.update(R,S),g.render(h.getCodeLines(u.title,u.top)),b.updateProgress(S.blessing),S.isComplete&&!M&&!y.isDrawerOpen()&&m.classList.add("is-visible"),F=requestAnimationFrame(z)};F=requestAnimationFrame(z),window.addEventListener("beforeunload",()=>{cancelAnimationFrame(F),p.dispose(),C.dispose()})}oi();
