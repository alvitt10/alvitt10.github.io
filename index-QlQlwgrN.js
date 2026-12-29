(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&r(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();const wE="modulepreload",DE=function(o){return"/"+o},I_={},UE=function(e,i,r){let l=Promise.resolve();if(i&&i.length>0){let g=function(m){return Promise.all(m.map(v=>Promise.resolve(v).then(p=>({status:"fulfilled",value:p}),p=>({status:"rejected",reason:p}))))};document.getElementsByTagName("link");const h=document.querySelector("meta[property=csp-nonce]"),d=h?.nonce||h?.getAttribute("nonce");l=g(i.map(m=>{if(m=DE(m),m in I_)return;I_[m]=!0;const v=m.endsWith(".css"),p=v?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${m}"]${p}`))return;const y=document.createElement("link");if(y.rel=v?"stylesheet":wE,v||(y.as="script"),y.crossOrigin="",y.href=m,d&&y.setAttribute("nonce",d),document.head.appendChild(y),v)return new Promise((S,E)=>{y.addEventListener("load",S),y.addEventListener("error",()=>E(new Error(`Unable to preload CSS for ${m}`)))})}))}function c(h){const d=new Event("vite:preloadError",{cancelable:!0});if(d.payload=h,window.dispatchEvent(d),!d.defaultPrevented)throw h}return l.then(h=>{for(const d of h||[])d.status==="rejected"&&c(d.reason);return e().catch(c)})};var Dd={exports:{}},hl={};var B_;function NE(){if(B_)return hl;B_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(r,l,c){var h=null;if(c!==void 0&&(h=""+c),l.key!==void 0&&(h=""+l.key),"key"in l){c={};for(var d in l)d!=="key"&&(c[d]=l[d])}else c=l;return l=c.ref,{$$typeof:o,type:r,key:h,ref:l!==void 0?l:null,props:c}}return hl.Fragment=e,hl.jsx=i,hl.jsxs=i,hl}var F_;function LE(){return F_||(F_=1,Dd.exports=NE()),Dd.exports}var j=LE(),Ud={exports:{}},ue={};var H_;function OE(){if(H_)return ue;H_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),y=Symbol.for("react.view_transition"),S=Symbol.iterator;function E(B){return B===null||typeof B!="object"?null:(B=S&&B[S]||B["@@iterator"],typeof B=="function"?B:null)}var T={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,x={};function O(B,tt,k){this.props=B,this.context=tt,this.refs=x,this.updater=k||T}O.prototype.isReactComponent={},O.prototype.setState=function(B,tt){if(typeof B!="object"&&typeof B!="function"&&B!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,B,tt,"setState")},O.prototype.forceUpdate=function(B){this.updater.enqueueForceUpdate(this,B,"forceUpdate")};function N(){}N.prototype=O.prototype;function D(B,tt,k){this.props=B,this.context=tt,this.refs=x,this.updater=k||T}var F=D.prototype=new N;F.constructor=D,M(F,O.prototype),F.isPureReactComponent=!0;var z=Array.isArray;function P(){}var G={H:null,A:null,T:null,S:null},w=Object.prototype.hasOwnProperty;function C(B,tt,k){var Q=k.ref;return{$$typeof:o,type:B,key:tt,ref:Q!==void 0?Q:null,props:k}}function V(B,tt){return C(B.type,tt,B.props)}function it(B){return typeof B=="object"&&B!==null&&B.$$typeof===o}function ot(B){var tt={"=":"=0",":":"=2"};return"$"+B.replace(/[=:]/g,function(k){return tt[k]})}var ct=/\/+/g;function ht(B,tt){return typeof B=="object"&&B!==null&&B.key!=null?ot(""+B.key):tt.toString(36)}function q(B){switch(B.status){case"fulfilled":return B.value;case"rejected":throw B.reason;default:switch(typeof B.status=="string"?B.then(P,P):(B.status="pending",B.then(function(tt){B.status==="pending"&&(B.status="fulfilled",B.value=tt)},function(tt){B.status==="pending"&&(B.status="rejected",B.reason=tt)})),B.status){case"fulfilled":return B.value;case"rejected":throw B.reason}}throw B}function ft(B,tt,k,Q,_t){var At=typeof B;(At==="undefined"||At==="boolean")&&(B=null);var xt=!1;if(B===null)xt=!0;else switch(At){case"bigint":case"string":case"number":xt=!0;break;case"object":switch(B.$$typeof){case o:case e:xt=!0;break;case v:return xt=B._init,ft(xt(B._payload),tt,k,Q,_t)}}if(xt)return _t=_t(B),xt=Q===""?"."+ht(B,0):Q,z(_t)?(k="",xt!=null&&(k=xt.replace(ct,"$&/")+"/"),ft(_t,tt,k,"",function(I){return I})):_t!=null&&(it(_t)&&(_t=V(_t,k+(_t.key==null||B&&B.key===_t.key?"":(""+_t.key).replace(ct,"$&/")+"/")+xt)),tt.push(_t)),1;xt=0;var vt=Q===""?".":Q+":";if(z(B))for(var Gt=0;Gt<B.length;Gt++)Q=B[Gt],At=vt+ht(Q,Gt),xt+=ft(Q,tt,k,At,_t);else if(Gt=E(B),typeof Gt=="function")for(B=Gt.call(B),Gt=0;!(Q=B.next()).done;)Q=Q.value,At=vt+ht(Q,Gt++),xt+=ft(Q,tt,k,At,_t);else if(At==="object"){if(typeof B.then=="function")return ft(q(B),tt,k,Q,_t);throw tt=String(B),Error("Objects are not valid as a React child (found: "+(tt==="[object Object]"?"object with keys {"+Object.keys(B).join(", ")+"}":tt)+"). If you meant to render a collection of children, use an array instead.")}return xt}function J(B,tt,k){if(B==null)return B;var Q=[],_t=0;return ft(B,Q,"","",function(At){return tt.call(k,At,_t++)}),Q}function St(B){if(B._status===-1){var tt=B._result,k=tt();k.then(function(Q){(B._status===0||B._status===-1)&&(B._status=1,B._result=Q,k.status===void 0&&(k.status="fulfilled",k.value=Q))},function(Q){(B._status===0||B._status===-1)&&(B._status=2,B._result=Q,k.status===void 0&&(k.status="rejected",k.reason=Q))}),B._status===-1&&(B._status=0,B._result=k)}if(B._status===1)return B._result.default;throw B._result}var Et=typeof reportError=="function"?reportError:function(B){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var tt=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof B=="object"&&B!==null&&typeof B.message=="string"?String(B.message):String(B),error:B});if(!window.dispatchEvent(tt))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",B);return}console.error(B)};function Nt(B){var tt=G.T,k={};k.types=tt!==null?tt.types:null,G.T=k;try{var Q=B(),_t=G.S;_t!==null&&_t(k,Q),typeof Q=="object"&&Q!==null&&typeof Q.then=="function"&&Q.then(P,Et)}catch(At){Et(At)}finally{tt!==null&&k.types!==null&&(tt.types=k.types),G.T=tt}}function ae(B){var tt=G.T;if(tt!==null){var k=tt.types;k===null?tt.types=[B]:k.indexOf(B)===-1&&k.push(B)}else Nt(ae.bind(null,B))}var Se={map:J,forEach:function(B,tt,k){J(B,function(){tt.apply(this,arguments)},k)},count:function(B){var tt=0;return J(B,function(){tt++}),tt},toArray:function(B){return J(B,function(tt){return tt})||[]},only:function(B){if(!it(B))throw Error("React.Children.only expected to receive a single React element child.");return B}};return ue.Activity=p,ue.Children=Se,ue.Component=O,ue.Fragment=i,ue.Profiler=l,ue.PureComponent=D,ue.StrictMode=r,ue.Suspense=g,ue.ViewTransition=y,ue.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=G,ue.__COMPILER_RUNTIME={__proto__:null,c:function(B){return G.H.useMemoCache(B)}},ue.addTransitionType=ae,ue.cache=function(B){return function(){return B.apply(null,arguments)}},ue.cacheSignal=function(){return null},ue.cloneElement=function(B,tt,k){if(B==null)throw Error("The argument must be a React element, but you passed "+B+".");var Q=M({},B.props),_t=B.key;if(tt!=null)for(At in tt.key!==void 0&&(_t=""+tt.key),tt)!w.call(tt,At)||At==="key"||At==="__self"||At==="__source"||At==="ref"&&tt.ref===void 0||(Q[At]=tt[At]);var At=arguments.length-2;if(At===1)Q.children=k;else if(1<At){for(var xt=Array(At),vt=0;vt<At;vt++)xt[vt]=arguments[vt+2];Q.children=xt}return C(B.type,_t,Q)},ue.createContext=function(B){return B={$$typeof:h,_currentValue:B,_currentValue2:B,_threadCount:0,Provider:null,Consumer:null},B.Provider=B,B.Consumer={$$typeof:c,_context:B},B},ue.createElement=function(B,tt,k){var Q,_t={},At=null;if(tt!=null)for(Q in tt.key!==void 0&&(At=""+tt.key),tt)w.call(tt,Q)&&Q!=="key"&&Q!=="__self"&&Q!=="__source"&&(_t[Q]=tt[Q]);var xt=arguments.length-2;if(xt===1)_t.children=k;else if(1<xt){for(var vt=Array(xt),Gt=0;Gt<xt;Gt++)vt[Gt]=arguments[Gt+2];_t.children=vt}if(B&&B.defaultProps)for(Q in xt=B.defaultProps,xt)_t[Q]===void 0&&(_t[Q]=xt[Q]);return C(B,At,_t)},ue.createRef=function(){return{current:null}},ue.forwardRef=function(B){return{$$typeof:d,render:B}},ue.isValidElement=it,ue.lazy=function(B){return{$$typeof:v,_payload:{_status:-1,_result:B},_init:St}},ue.memo=function(B,tt){return{$$typeof:m,type:B,compare:tt===void 0?null:tt}},ue.startTransition=Nt,ue.unstable_useCacheRefresh=function(){return G.H.useCacheRefresh()},ue.use=function(B){return G.H.use(B)},ue.useActionState=function(B,tt,k){return G.H.useActionState(B,tt,k)},ue.useCallback=function(B,tt){return G.H.useCallback(B,tt)},ue.useContext=function(B){return G.H.useContext(B)},ue.useDebugValue=function(){},ue.useDeferredValue=function(B,tt){return G.H.useDeferredValue(B,tt)},ue.useEffect=function(B,tt){return G.H.useEffect(B,tt)},ue.useEffectEvent=function(B){return G.H.useEffectEvent(B)},ue.useId=function(){return G.H.useId()},ue.useImperativeHandle=function(B,tt,k){return G.H.useImperativeHandle(B,tt,k)},ue.useInsertionEffect=function(B,tt){return G.H.useInsertionEffect(B,tt)},ue.useLayoutEffect=function(B,tt){return G.H.useLayoutEffect(B,tt)},ue.useMemo=function(B,tt){return G.H.useMemo(B,tt)},ue.useOptimistic=function(B,tt){return G.H.useOptimistic(B,tt)},ue.useReducer=function(B,tt,k){return G.H.useReducer(B,tt,k)},ue.useRef=function(B){return G.H.useRef(B)},ue.useState=function(B){return G.H.useState(B)},ue.useSyncExternalStore=function(B,tt,k){return G.H.useSyncExternalStore(B,tt,k)},ue.useTransition=function(){return G.H.useTransition()},ue.version="19.3.1",ue}var G_;function dm(){return G_||(G_=1,Ud.exports=OE()),Ud.exports}var un=dm(),Nd={exports:{}},dl={},Ld={exports:{}},Od={};var V_;function zE(){return V_||(V_=1,(function(o){function e(q,ft){var J=q.length;q.push(ft);t:for(;0<J;){var St=J-1>>>1,Et=q[St];if(0<l(Et,ft))q[St]=ft,q[J]=Et,J=St;else break t}}function i(q){return q.length===0?null:q[0]}function r(q){if(q.length===0)return null;var ft=q[0],J=q.pop();if(J!==ft){q[0]=J;t:for(var St=0,Et=q.length,Nt=Et>>>1;St<Nt;){var ae=2*(St+1)-1,Se=q[ae],B=ae+1,tt=q[B];if(0>l(Se,J))B<Et&&0>l(tt,Se)?(q[St]=tt,q[B]=J,St=B):(q[St]=Se,q[ae]=J,St=ae);else if(B<Et&&0>l(tt,J))q[St]=tt,q[B]=J,St=B;else break t}}return ft}function l(q,ft){var J=q.sortIndex-ft.sortIndex;return J!==0?J:q.id-ft.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var g=[],m=[],v=1,p=null,y=3,S=!1,E=!1,T=!1,M=!1,x=typeof setTimeout=="function"?setTimeout:null,O=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;function D(q){for(var ft=i(m);ft!==null;){if(ft.callback===null)r(m);else if(ft.startTime<=q)r(m),ft.sortIndex=ft.expirationTime,e(g,ft);else break;ft=i(m)}}function F(q){if(T=!1,D(q),!E)if(i(g)!==null)E=!0,z||(z=!0,it());else{var ft=i(m);ft!==null&&ht(F,ft.startTime-q)}}var z=!1,P=-1,G=5,w=-1;function C(){return M?!0:!(o.unstable_now()-w<G)}function V(){if(M=!1,z){var q=o.unstable_now();w=q;var ft=!0;try{t:{E=!1,T&&(T=!1,O(P),P=-1),S=!0;var J=y;try{e:{for(D(q),p=i(g);p!==null&&!(p.expirationTime>q&&C());){var St=p.callback;if(typeof St=="function"){p.callback=null,y=p.priorityLevel;var Et=St(p.expirationTime<=q);if(q=o.unstable_now(),typeof Et=="function"){p.callback=Et,D(q),ft=!0;break e}p===i(g)&&r(g),D(q)}else r(g);p=i(g)}if(p!==null)ft=!0;else{var Nt=i(m);Nt!==null&&ht(F,Nt.startTime-q),ft=!1}}break t}finally{p=null,y=J,S=!1}ft=void 0}}finally{ft?it():z=!1}}}var it;if(typeof N=="function")it=function(){N(V)};else if(typeof MessageChannel<"u"){var ot=new MessageChannel,ct=ot.port2;ot.port1.onmessage=V,it=function(){ct.postMessage(null)}}else it=function(){x(V,0)};function ht(q,ft){P=x(function(){q(o.unstable_now())},ft)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(q){q.callback=null},o.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):G=0<q?Math.floor(1e3/q):5},o.unstable_getCurrentPriorityLevel=function(){return y},o.unstable_next=function(q){switch(y){case 1:case 2:case 3:var ft=3;break;default:ft=y}var J=y;y=ft;try{return q()}finally{y=J}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(q,ft){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var J=y;y=q;try{return ft()}finally{y=J}},o.unstable_scheduleCallback=function(q,ft,J){var St=o.unstable_now();switch(typeof J=="object"&&J!==null?(J=J.delay,J=typeof J=="number"&&0<J?St+J:St):J=St,q){case 1:var Et=-1;break;case 2:Et=250;break;case 5:Et=1073741823;break;case 4:Et=1e4;break;default:Et=5e3}return Et=J+Et,q={id:v++,callback:ft,priorityLevel:q,startTime:J,expirationTime:Et,sortIndex:-1},J>St?(q.sortIndex=J,e(m,q),i(g)===null&&q===i(m)&&(T?(O(P),P=-1):T=!0,ht(F,J-St))):(q.sortIndex=Et,e(g,q),E||S||(E=!0,z||(z=!0,it()))),q},o.unstable_shouldYield=C,o.unstable_wrapCallback=function(q){var ft=y;return function(){var J=y;y=ft;try{return q.apply(this,arguments)}finally{y=J}}}})(Od)),Od}var X_;function PE(){return X_||(X_=1,Ld.exports=zE()),Ld.exports}var zd={exports:{}},Nn={};var k_;function IE(){if(k_)return Nn;k_=1;var o=dm();function e(v){var p="https://react.dev/errors/"+v;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var y=2;y<arguments.length;y++)p+="&args[]="+encodeURIComponent(arguments[y])}return"Minified React error #"+v+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,p,y){var S=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:S==null?null:S===h?h:""+S,children:v,containerInfo:p,implementation:y}}var g=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(v,p){if(v==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Nn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Nn.browser=function(v){return{$$typeof:c,_reason:v}},Nn.createPortal=function(v,p){var y=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(e(299));return d(v,p,null,y)},Nn.flushSync=function(v){var p=g.T,y=r.p;try{if(g.T=null,r.p=2,v)return v()}finally{g.T=p,r.p=y,r.d.f()}},Nn.preconnect=function(v,p){typeof v=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,r.d.C(v,p))},Nn.prefetchDNS=function(v){typeof v=="string"&&r.d.D(v)},Nn.preinit=function(v,p){if(typeof v=="string"&&p&&typeof p.as=="string"){var y=p.as,S=m(y,p.crossOrigin),E=typeof p.integrity=="string"?p.integrity:void 0,T=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;y==="style"?r.d.S(v,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:S,integrity:E,fetchPriority:T}):y==="script"&&r.d.X(v,{crossOrigin:S,integrity:E,fetchPriority:T,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Nn.preinitModule=function(v,p){if(typeof v=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var y=m(p.as,p.crossOrigin);r.d.M(v,{crossOrigin:y,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&r.d.M(v)},Nn.preload=function(v,p){if(typeof v=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var y=p.as,S=m(y,p.crossOrigin);r.d.L(v,y,{crossOrigin:S,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Nn.preloadModule=function(v,p){if(typeof v=="string")if(p){var y=m(p.as,p.crossOrigin);r.d.m(v,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:y,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else r.d.m(v)},Nn.requestFormReset=function(v){r.d.r(v)},Nn.unstable_batchedUpdates=function(v,p){return v(p)},Nn.useFormState=function(v,p,y){return g.H.useFormState(v,p,y)},Nn.useFormStatus=function(){return g.H.useHostTransitionStatus()},Nn.version="19.3.1",Nn}var q_;function BE(){if(q_)return zd.exports;q_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),zd.exports=IE(),zd.exports}var Y_;function FE(){if(Y_)return dl;Y_=1;var o=PE(),e=dm(),i=BE();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function g(t){if(c(t)!==t)throw Error(r(188))}function m(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(s=u.return,s!==null){a=s;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return g(u),t;if(f===s)return g(u),n;f=f.sibling}throw Error(r(188))}if(a.return!==s.return)a=u,s=f;else{for(var _=!1,b=u.child;b;){if(b===a){_=!0,a=u,s=f;break}if(b===s){_=!0,s=u,a=f;break}b=b.sibling}if(!_){for(b=f.child;b;){if(b===a){_=!0,a=f,s=u;break}if(b===s){_=!0,s=f,a=u;break}b=b.sibling}if(!_)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function p(t,n,a,s,u,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,s,u,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&p(t.child,n,a,s,u,f))return!0;t=t.sibling}return!1}function y(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function S(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function E(t){var n=[null,null],a=y(t);return a===null||T(n,t,a.child,{foundSelf:!1}),n}function T(t,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&T(t,n,a.child,s))return!0;a=a.sibling}return!1}function M(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var x=null,O=null;function N(t,n,a){return t===a?!0:t===n?(x=t,!0):!1}function D(t,n,a){return t===a?(O=t,!1):t===n?(O!==null&&(x=t),!0):!1}function F(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function z(t,n,a){for(var s=0,u=t;u;u=a(u))s++;u=0;for(var f=n;f;f=a(f))u++;for(;0<s-u;)t=a(t),s--;for(;0<u-s;)n=a(n),u--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var P=Object.assign,G=Symbol.for("react.element"),w=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),V=Symbol.for("react.fragment"),it=Symbol.for("react.strict_mode"),ot=Symbol.for("react.profiler"),ct=Symbol.for("react.consumer"),ht=Symbol.for("react.context"),q=Symbol.for("react.forward_ref"),ft=Symbol.for("react.suspense"),J=Symbol.for("react.suspense_list"),St=Symbol.for("react.memo"),Et=Symbol.for("react.lazy"),Nt=Symbol.for("react.activity"),ae=Symbol.for("react.legacy_hidden"),Se=Symbol.for("react.memo_cache_sentinel"),B=Symbol.for("react.view_transition"),tt=Symbol.for("react.recoverable"),k=Symbol.iterator;function Q(t){return t===null||typeof t!="object"?null:(t=k&&t[k]||t["@@iterator"],typeof t=="function"?t:null)}var _t=Symbol.for("react.client.reference");function At(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===_t?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case V:return"Fragment";case ot:return"Profiler";case it:return"StrictMode";case ft:return"Suspense";case J:return"SuspenseList";case Nt:return"Activity";case B:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case C:return"Portal";case ht:return t.displayName||"Context";case ct:return(t._context.displayName||"Context")+".Consumer";case q:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case St:return n=t.displayName||null,n!==null?n:At(t.type)||"Memo";case Et:n=t._payload,t=t._init;try{return At(t(n))}catch{}}return null}var xt=Array.isArray,vt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Gt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,I={pending:!1,data:null,method:null,action:null},Ge=[],oe=-1;function Qt(t){return{current:t}}function Ot(t){0>oe||(t.current=Ge[oe],Ge[oe]=null,oe--)}function re(t,n){oe++,Ge[oe]=t.current,t.current=n}var Ht=Qt(null),le=Qt(null),Ye=Qt(null),je=Qt(null);function U(t,n){switch(re(Ye,n),re(le,t),re(Ht,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Y0(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Y0(n),t=W0(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Ot(Ht),re(Ht,t)}function A(){Ot(Ht),Ot(le),Ot(Ye)}function rt(t){var n=t.memoizedState;n!==null&&(Hs._currentValue=n.memoizedState,re(je,t)),n=Ht.current;var a=W0(n,t.type);n!==a&&(re(le,t),re(Ht,a))}function mt(t){le.current===t&&(Ot(Ht),Ot(le)),je.current===t&&(Ot(je),Hs._currentValue=I)}var Mt,dt;function kt(t){if(Mt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Mt=n&&n[1]||"",dt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Mt+t+dt}var wt=!1;function jt(t,n){if(!t||wt)return"";wt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var gt=function(){throw Error()};if(Object.defineProperty(gt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(gt,[])}catch(Lt){var W=Lt}Reflect.construct(t,[],gt)}else{try{gt.call()}catch(Lt){W=Lt}gt=!1;try{var at=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),gt=!0,new t}finally{gt&&(at!==void 0?Object.defineProperty(t.prototype,"props",at):delete t.prototype.props)}}}else{try{throw Error()}catch(Lt){W=Lt}(gt=t())&&typeof gt.catch=="function"&&gt.catch(function(){})}}catch(Lt){if(Lt&&W&&typeof Lt.stack=="string")return[Lt.stack,W.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=s.DetermineComponentFrameRoot(),_=f[0],b=f[1];if(_&&b){var L=_.split(`
`),K=b.split(`
`);for(u=s=0;s<L.length&&!L[s].includes("DetermineComponentFrameRoot");)s++;for(;u<K.length&&!K[u].includes("DetermineComponentFrameRoot");)u++;if(s===L.length||u===K.length)for(s=L.length-1,u=K.length-1;1<=s&&0<=u&&L[s]!==K[u];)u--;for(;1<=s&&0<=u;s--,u--)if(L[s]!==K[u]){if(s!==1||u!==1)do if(s--,u--,0>u||L[s]!==K[u]){var st=`
`+L[s].replace(" at new "," at ");return t.displayName&&st.includes("<anonymous>")&&(st=st.replace("<anonymous>",t.displayName)),st}while(1<=s&&0<=u);break}}}finally{wt=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?kt(a):""}function Kt(t,n){switch(t.tag){case 26:case 27:case 5:return kt(t.type);case 16:return kt("Lazy");case 13:return t.child!==n&&n!==null?kt("Suspense Fallback"):kt("Suspense");case 19:return kt("SuspenseList");case 0:case 15:return jt(t.type,!1);case 11:return jt(t.type.render,!1);case 1:return jt(t.type,!0);case 31:return kt("Activity");case 30:return kt("ViewTransition");default:return""}}function Rt(t){try{var n="",a=null;do n+=Kt(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var zt=Object.prototype.hasOwnProperty,ie=o.unstable_scheduleCallback,Zt=o.unstable_cancelCallback,Pt=o.unstable_shouldYield,fe=o.unstable_requestPaint,X=o.unstable_now,Ct=o.unstable_getCurrentPriorityLevel,Ut=o.unstable_ImmediatePriority,Xt=o.unstable_UserBlockingPriority,Tt=o.unstable_NormalPriority,yt=o.unstable_LowPriority,Wt=o.unstable_IdlePriority,ce=o.log,Ve=o.unstable_setDisableYieldValue,Te=null,tn=null;function vn(t){if(typeof ce=="function"&&Ve(t),tn&&typeof tn.setStrictMode=="function")try{tn.setStrictMode(Te,t)}catch{}}var On=Math.clz32?Math.clz32:Hl,na=Math.log,Mo=Math.LN2;function Hl(t){return t>>>=0,t===0?32:31-(na(t)/Mo|0)|0}var gr=256,ia=262144,vr=4194304;function di(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function _r(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var u=0,f=t.suspendedLanes,_=t.pingedLanes;t=t.warmLanes;var b=s&134217727;return b!==0?(s=b&~f,s!==0?u=di(s):(_&=b,_!==0?u=di(_):a||(a=b&~t,a!==0&&(u=di(a))))):(b=s&~f,b!==0?u=di(b):_!==0?u=di(_):a||(a=s&~t,a!==0&&(u=di(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function Da(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Gl(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var s=31-On(a),u=1<<s;n|=t[s],a&=~u}return n}function af(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Vl(){var t=vr;return vr<<=1,(vr&62914560)===0&&(vr=4194304),t}function Eo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function yr(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function rf(t,n,a,s,u,f){var _=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var b=t.entanglements,L=t.expirationTimes,K=t.hiddenUpdates;for(a=_&~a;0<a;){var st=31-On(a),gt=1<<st;b[st]=0,L[st]=-1;var W=K[st];if(W!==null)for(K[st]=null,st=0;st<W.length;st++){var at=W[st];at!==null&&(at.lane&=-536870913)}a&=~gt}s!==0&&R(t,s,0),f!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=f&~(_&~n))}function R(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-On(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function $(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-On(a),u=1<<s;u&n|t[s]&n&&(t[s]|=n),a&=~u}}function lt(t,n){var a=n&-n;return a=(a&42)!==0?1:ut(a),(a&(t.suspendedLanes|n))!==0?0:a}function ut(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function et(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function bt(){var t=Gt.p;return t!==0?t:(t=window.event,t===void 0?32:D_(t.type))}function It(t,n){var a=Gt.p;try{return Gt.p=t,n()}finally{Gt.p=a}}var Ft=Math.random().toString(36).slice(2),Dt="__reactFiber$"+Ft,qt="__reactProps$"+Ft,ne="__reactContainer$"+Ft,te="__reactEvents$"+Ft,ye="__reactListeners$"+Ft,ze="__reactHandles$"+Ft,Je="__reactResources$"+Ft,Ne="__reactMarker$"+Ft,Ce="__reactLoad$"+Ft;function ee(t){delete t[Dt],delete t[qt],delete t[ye],delete t[ze]}function Le(t){var n;if(n=t[Dt])return n;for(var a=t.parentNode;a;){if(n=a[ne]||a[Dt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=c_(t);t!==null;){if(a=t[Dt])return a;t=c_(t)}return n}t=a,a=t.parentNode}return null}function ge(t){if(t=t[Dt]||t[ne]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function _n(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function $n(t){var n=t[Je];return n||(n=t[Je]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function we(t){t[Ne]=!0}function Ua(t){t[Ce]=void 0}var Ze=new Set,Fn={};function cn(t,n){nn(t,n),nn(t+"Capture",n)}function nn(t,n){for(Fn[t]=n,t=0;t<n.length;t++)Ze.add(n[t])}var zn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),is={},Ii={};function jx(t){return zt.call(Ii,t)?!0:zt.call(is,t)?!1:zn.test(t)?Ii[t]=!0:(is[t]=!0,!1)}var De=!1;function Nm(){var t=De;return De=!1,t}function Xl(t,n,a){if(jx(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function kl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function aa(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,s)}}function ti(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Lm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Zx(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var u=s.get,f=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(_){a=""+_,f.call(this,_)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(_){a=""+_},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function sf(t){if(!t._valueTracker){var n=Lm(t)?"checked":"value";t._valueTracker=Zx(t,n,""+t[n])}}function Om(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=Lm(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}var Kx=/[\n"\\]/g;function pi(t){return t.replace(Kx,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function of(t,n,a,s,u,f,_,b){t.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?t.type=_:t.removeAttribute("type"),n!=null?_==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ti(n)):t.value!==""+ti(n)&&(t.value=""+ti(n)):_!=="submit"&&_!=="reset"||t.removeAttribute("value"),n!=null?_==="number"&&t.value==n?lf(t,ti(t.value)):lf(t,ti(n)):a!=null?lf(t,ti(a)):s!=null&&t.removeAttribute("value"),u==null&&f!=null&&(t.defaultChecked=!!f),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.name=""+ti(b):t.removeAttribute("name")}function zm(t,n,a,s,u,f,_,b){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){sf(t);return}a=a!=null?""+ti(a):"",n=n!=null?""+ti(n):a,b||n===t.value||(t.value=n),t.defaultValue=n}s=s??u,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=b?t.checked:!!s,t.defaultChecked=!!s,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(t.name=_),sf(t)}function lf(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function as(t,n,a,s){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&s&&(t[a].defaultSelected=!0)}else{for(a=""+ti(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,s&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function Pm(t,n,a){if(n!=null&&(n=""+ti(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ti(a):""}function Im(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(xt(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=ti(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),sf(t)}function rs(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Qx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Bm(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||Qx.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Fm(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",De=!0);for(var u in n)s=n[u],n.hasOwnProperty(u)&&a[u]!==s&&(Bm(t,u,s),De=!0)}else for(var f in n)n.hasOwnProperty(f)&&Bm(t,f,n[f])}function uf(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Jx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),$x=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ql(t){return $x.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Bi(){}var cf=null;function ff(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ss=null,os=null;function Hm(t){var n=ge(t);if(n&&(t=n.stateNode)){var a=t[qt]||null;t:switch(t=n.stateNode,n.type){case"input":if(of(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+pi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var u=s[qt]||null;if(!u)throw Error(r(90));of(s,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&Om(s)}break t;case"textarea":Pm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&as(t,!!a.multiple,n,!1)}}}var hf=!1;function Gm(t,n,a){if(hf)return t(n,a);hf=!0;try{var s=t(n);return s}finally{if(hf=!1,(ss!==null||os!==null)&&(qu(),ss&&(n=ss,t=os,os=ss=null,Hm(n),t)))for(n=0;n<t.length;n++)Hm(t[n])}}function To(t,n){var a=t.stateNode;if(a===null)return null;var s=a[qt]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var ra=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),df=!1;if(ra)try{var bo={};Object.defineProperty(bo,"passive",{get:function(){df=!0}}),window.addEventListener("test",bo,bo),window.removeEventListener("test",bo,bo)}catch{df=!1}var Na=null,pf=null,Yl=null;function Vm(){if(Yl)return Yl;var t,n=pf,a=n.length,s,u="value"in Na?Na.value:Na.textContent,f=u.length;for(t=0;t<a&&n[t]===u[t];t++);var _=a-t;for(s=1;s<=_&&n[a-s]===u[f-s];s++);return Yl=u.slice(t,1<s?1-s:void 0)}function Wl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function jl(){return!0}function Xm(){return!1}function Hn(t){function n(a,s,u,f,_){this._reactName=a,this._targetInst=u,this.type=s,this.nativeEvent=f,this.target=_,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(a=t[b],this[b]=a?a(f):f[b]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?jl:Xm,this.isPropagationStopped=Xm,this}return P(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=jl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=jl)},persist:function(){},isPersistent:jl}),n}var La={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Zl=Hn(La),Ao=P({},La,{view:0,detail:0}),tS=Hn(Ao),mf,gf,Ro,Kl=P({},Ao,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:_f,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ro&&(Ro&&t.type==="mousemove"?(mf=t.screenX-Ro.screenX,gf=t.screenY-Ro.screenY):gf=mf=0,Ro=t),mf)},movementY:function(t){return"movementY"in t?t.movementY:gf}}),km=Hn(Kl),eS=P({},Kl,{dataTransfer:0}),nS=Hn(eS),iS=P({},Ao,{relatedTarget:0}),vf=Hn(iS),aS=P({},La,{animationName:0,elapsedTime:0,pseudoElement:0}),rS=Hn(aS),sS=P({},La,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),oS=Hn(sS),lS=P({},La,{data:0}),qm=Hn(lS),uS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},cS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},fS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function hS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=fS[t])?!!n[t]:!1}function _f(){return hS}var dS=P({},Ao,{key:function(t){if(t.key){var n=uS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Wl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?cS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:_f,charCode:function(t){return t.type==="keypress"?Wl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Wl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),pS=Hn(dS),mS=P({},Kl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ym=Hn(mS),gS=P({},La,{submitter:0}),vS=Hn(gS),_S=P({},Ao,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:_f}),yS=Hn(_S),xS=P({},La,{propertyName:0,elapsedTime:0,pseudoElement:0}),SS=Hn(xS),MS=P({},Kl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),ES=Hn(MS),TS=P({},La,{newState:0,oldState:0,source:0}),bS=Hn(TS),AS=[9,13,27,32],yf=ra&&"CompositionEvent"in window,Co=null;ra&&"documentMode"in document&&(Co=document.documentMode);var RS=ra&&"TextEvent"in window&&!Co,Wm=ra&&(!yf||Co&&8<Co&&11>=Co),jm=" ",Zm=!1;function Km(t,n){switch(t){case"keyup":return AS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Qm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ls=!1;function CS(t,n){switch(t){case"compositionend":return Qm(n);case"keypress":return n.which!==32?null:(Zm=!0,jm);case"textInput":return t=n.data,t===jm&&Zm?null:t;default:return null}}function wS(t,n){if(ls)return t==="compositionend"||!yf&&Km(t,n)?(t=Vm(),Yl=pf=Na=null,ls=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Wm&&n.locale!=="ko"?null:n.data;default:return null}}var DS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Jm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!DS[t.type]:n==="textarea"}function $m(t,n,a,s){ss?os?os.push(s):os=[s]:ss=s,n=Qu(n,"onChange"),0<n.length&&(a=new Zl("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var wo=null,Do=null;function US(t){H0(t,0)}function Ql(t){var n=_n(t);if(Om(n))return t}function tg(t,n){if(t==="change")return n}var eg=!1;if(ra){var xf;if(ra){var Sf="oninput"in document;if(!Sf){var ng=document.createElement("div");ng.setAttribute("oninput","return;"),Sf=typeof ng.oninput=="function"}xf=Sf}else xf=!1;eg=xf&&(!document.documentMode||9<document.documentMode)}function ig(){wo&&(wo.detachEvent("onpropertychange",ag),Do=wo=null)}function ag(t){if(t.propertyName==="value"&&Ql(Do)){var n=[];$m(n,Do,t,ff(t)),Gm(US,n)}}function NS(t,n,a){t==="focusin"?(ig(),wo=n,Do=a,wo.attachEvent("onpropertychange",ag)):t==="focusout"&&ig()}function LS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Ql(Do)}function OS(t,n){if(t==="click")return Ql(n)}function zS(t,n){if(t==="input"||t==="change")return Ql(n)}function PS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ei=typeof Object.is=="function"?Object.is:PS;function Uo(t,n){if(ei(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var u=a[s];if(!zt.call(n,u)||!ei(t[u],n[u]))return!1}return!0}function Mf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function rg(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function sg(t,n){var a=rg(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=rg(a)}}function og(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?og(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function lg(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Mf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Mf(t.document)}return n}function Ef(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var IS=ra&&"documentMode"in document&&11>=document.documentMode,us=null,Tf=null,No=null,bf=!1;function ug(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;bf||us==null||us!==Mf(s)||(s=us,"selectionStart"in s&&Ef(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),No&&Uo(No,s)||(No=s,s=Qu(Tf,"onSelect"),0<s.length&&(n=new Zl("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=us)))}function xr(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var cs={animationend:xr("Animation","AnimationEnd"),animationiteration:xr("Animation","AnimationIteration"),animationstart:xr("Animation","AnimationStart"),transitionrun:xr("Transition","TransitionRun"),transitionstart:xr("Transition","TransitionStart"),transitioncancel:xr("Transition","TransitionCancel"),transitionend:xr("Transition","TransitionEnd")},Af={},cg={};ra&&(cg=document.createElement("div").style,"AnimationEvent"in window||(delete cs.animationend.animation,delete cs.animationiteration.animation,delete cs.animationstart.animation),"TransitionEvent"in window||delete cs.transitionend.transition);function Sr(t){if(Af[t])return Af[t];if(!cs[t])return t;var n=cs[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in cg)return Af[t]=n[a];return t}var fg=Sr("animationend"),hg=Sr("animationiteration"),dg=Sr("animationstart"),BS=Sr("transitionrun"),FS=Sr("transitionstart"),HS=Sr("transitioncancel"),pg=Sr("transitionend"),mg=new Map,Rf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Rf.push("scrollEnd");function bi(t,n){mg.set(t,n),cn(n,[t])}var GS=0;function sa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=wi.identifierPrefix;var a=GS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function gg(t){if(t==null||typeof t=="string")return t;var n=null,a=Ds;if(a!==null)for(var s=0;s<a.length;s++){var u=t[a[s]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??t.default}function oa(t,n){return t=gg(t),n=gg(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Jl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},mi=[],fs=0,Cf=0;function $l(){for(var t=fs,n=Cf=fs=0;n<t;){var a=mi[n];mi[n++]=null;var s=mi[n];mi[n++]=null;var u=mi[n];mi[n++]=null;var f=mi[n];if(mi[n++]=null,s!==null&&u!==null){var _=s.pending;_===null?u.next=u:(u.next=_.next,_.next=u),s.pending=u}f!==0&&vg(a,u,f)}}function tu(t,n,a,s){mi[fs++]=t,mi[fs++]=n,mi[fs++]=a,mi[fs++]=s,Cf|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function wf(t,n,a,s){return tu(t,n,a,s),eu(t)}function Mr(t,n){return tu(t,null,null,n),eu(t)}function vg(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var u=!1,f=t.return;f!==null;)f.childLanes|=a,s=f.alternate,s!==null&&(s.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(u=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,u&&n!==null&&(u=31-On(a),t=f.hiddenUpdates,s=t[u],s===null?t[u]=[n]:s.push(n),n.lane=a|536870912),f):null}function eu(t){if(50<tl)throw tl=0,ku=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var hs={};function VS(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Yn(t,n,a,s){return new VS(t,n,a,s)}function Df(t){return t=t.prototype,!(!t||!t.isReactComponent)}function la(t,n){var a=t.alternate;return a===null?(a=Yn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function _g(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function nu(t,n,a,s,u,f){var _=0;if(s=t,typeof s=="function")Df(s)&&(_=1);else if(typeof s=="string")_=gE(t,a,Ht.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case Nt:return t=Yn(31,a,n,u),t.elementType=Nt,t.lanes=f,t;case V:return Er(a.children,u,f,n);case it:_=8,u|=24;break;case ot:return t=Yn(12,a,n,u|2),t.elementType=ot,t.lanes=f,t;case ft:return t=Yn(13,a,n,u),t.elementType=ft,t.lanes=f,t;case J:return t=Yn(19,a,n,u),t.elementType=J,t.lanes=f,t;case ae:case B:return t=u|32,t=Yn(30,a,n,t),t.elementType=B,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case ht:_=10;break t;case ct:_=9;break t;case q:_=11;break t;case St:_=14;break t;case Et:_=16,s=null;break t}_=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=Yn(_,a,n,u),n.elementType=t,n.type=s,n.lanes=f,n}function Er(t,n,a,s){return t=Yn(7,t,s,n),t.lanes=a,t}function Uf(t,n,a){return t=Yn(6,t,null,n),t.lanes=a,t}function yg(t){var n=Yn(18,null,null,0);return n.stateNode=t,n}function Nf(t,n,a){return n=Yn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var xg=new WeakMap;function gi(t,n){if(typeof t=="object"&&t!==null){var a=xg.get(t);return a!==void 0?a:(n={value:t,source:n,stack:Rt(n)},xg.set(t,n),n)}return{value:t,source:n,stack:Rt(n)}}var ds=[],ps=0,iu=null,Lo=0,vi=[],_i=0,Oa=null,Fi=1,Hi="";function ua(t,n){ds[ps++]=Lo,ds[ps++]=iu,iu=t,Lo=n}function Sg(t,n,a){vi[_i++]=Fi,vi[_i++]=Hi,vi[_i++]=Oa,Oa=t;var s=Fi;t=Hi;var u=32-On(s)-1;s&=~(1<<u),a+=1;var f=32-On(n)+u;if(30<f){var _=u-u%5;f=(s&(1<<_)-1).toString(32),s>>=_,u-=_,Fi=1<<32-On(n)+u|a<<u|s,Hi=f+t}else Fi=1<<f|a<<u|s,Hi=t}function au(t){t.return!==null&&(ua(t,1),Sg(t,1,0))}function Lf(t){for(;t===iu;)iu=ds[--ps],ds[ps]=null,Lo=ds[--ps],ds[ps]=null;for(;t===Oa;)Oa=vi[--_i],vi[_i]=null,Hi=vi[--_i],vi[_i]=null,Fi=vi[--_i],vi[_i]=null}function Mg(t,n){vi[_i++]=Fi,vi[_i++]=Hi,vi[_i++]=Oa,Fi=n.id,Hi=n.overflow,Oa=t}var Mn=null,Ke=null,ve=!1,za=null,yi=!1,Of=Error(r(519));function Pa(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Oo(gi(n,t)),Of}function Eg(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[Dt]=t,n[qt]=s,a){case"dialog":Ee("cancel",n),Ee("close",n);break;case"iframe":case"object":case"embed":Ee("load",n);break;case"video":case"audio":for(a=0;a<nl.length;a++)Ee(nl[a],n);break;case"source":Ee("error",n);break;case"img":case"image":case"link":Ee("error",n),Ee("load",n);break;case"details":Ee("toggle",n);break;case"input":Ee("invalid",n),zm(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":Ee("invalid",n);break;case"textarea":Ee("invalid",n),Im(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||k0(n.textContent,a)?(s.popover!=null&&(Ee("beforetoggle",n),Ee("toggle",n)),s.onScroll!=null&&Ee("scroll",n),s.onScrollEnd!=null&&Ee("scrollend",n),s.onClick!=null&&(n.onclick=Bi),n=!0):n=!1,n||Pa(t,!0)}function ru(t){for(Mn=t.return;Mn;)switch(Mn.tag){case 5:case 31:case 13:yi=!1;return;case 27:case 3:yi=!0;return;default:Mn=Mn.return}}function ms(t){if(t!==Mn)return!1;if(!ve)return ru(t),ve=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||cd(t.type,t.memoizedProps)),a=!a),a&&Ke&&Pa(t),ru(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Ke=u_(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Ke=u_(t)}else n===27?(n=Ke,Ja(t.type)?(t=yd,yd=null,Ke=t):Ke=n):Ke=Mn?Si(t.stateNode.nextSibling):null;return!0}function Tr(){Ke=Mn=null,ve=!1}function zf(){var t=za;return t!==null&&(Zn===null?Zn=t:Zn.push.apply(Zn,t),za=null),t}function Oo(t){za===null?za=[t]:za.push(t)}var Pf=Qt(null),br=null,ca=null;function Ia(t,n,a){re(Pf,n._currentValue),n._currentValue=a}function fa(t){t._currentValue=Pf.current,Ot(Pf)}function su(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function If(t,n,a,s){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var f=u.dependencies;if(f!==null){var _=u.child;f=f.firstContext;t:for(;f!==null;){var b=f;f=u;for(var L=0;L<n.length;L++)if(b.context===n[L]){f.lanes|=a,b=f.alternate,b!==null&&(b.lanes|=a),su(f.return,a,t),s||(_=null);break t}f=b.next}}else if(u.tag===18){if(_=u.return,_===null)throw Error(r(341));_.lanes|=a,f=_.alternate,f!==null&&(f.lanes|=a),su(_,a,t),_=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,_=u.alternate,_!==null&&(_.lanes|=a),su(u.return,a,t),_=u.child,_=_!==null?_.sibling:null):_=u.child;if(_!==null)_.return=u;else for(_=u;_!==null;){if(_===t){_=null;break}if(u=_.sibling,u!==null){u.return=_.return,_=u;break}_=_.return}u=_}}function Ar(t,n,a,s){t=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var _=u.alternate;if(_===null)throw Error(r(387));if(_=_.memoizedProps,_!==null){var b=u.type;ei(u.pendingProps.value,_.value)||(t!==null?t.push(b):t=[b])}}else if(u===je.current){if(_=u.alternate,_===null)throw Error(r(387));_.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Hs):t=[Hs])}u=u.return}return t!==null&&If(n,t,a,s),n.flags|=262144,t!==null}function ou(t){for(t=t.firstContext;t!==null;){if(!ei(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Rr(t){br=t,ca=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Rn(t){return Tg(br,t)}function lu(t,n){return br===null&&Rr(t),Tg(t,n)}function Tg(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ca===null){if(t===null)throw Error(r(308));ca=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ca=ca.next=n;return a}var XS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},kS=o.unstable_scheduleCallback,qS=o.unstable_NormalPriority,fn={$$typeof:ht,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Bf(){return{controller:new XS,data:new Map,refCount:0}}function zo(t){t.refCount--,t.refCount===0&&kS(qS,function(){t.controller.abort()})}function bg(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];a.indexOf(s)===-1&&a.push(s)}}}var Po=null;function YS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Io=null,Ff=0,Cr=0,gs=null;function WS(t,n){if(Io===null){var a=Io=[];Ff=0,Cr=ed(),gs={status:"pending",value:void 0,then:function(s){a.push(s)}}}return Ff++,n.then(Ag,Ag),n}function Ag(){if(--Ff===0&&(Po=null,Io!==null)){gs!==null&&(gs.status="fulfilled");var t=Io;Io=null,Cr=0,gs=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function jS(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(s.status="rejected",s.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),s}var Rg=vt.S;vt.S=function(t,n){if(y0=X(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&WS(t,n),Po!==null)for(var a=Os;a!==null;)bg(a,Po),a=a.next;if(a=t.types,a!==null){for(var s=Os;s!==null;)bg(s,a),s=s.next;if(Cr!==0){s=Po,s===null&&(s=Po=[]);for(var u=0;u<a.length;u++){var f=a[u];s.indexOf(f)===-1&&s.push(f)}}}Rg!==null&&Rg(t,n)};var wr=Qt(null);function Hf(){var t=wr.current;return t!==null?t:We.pooledCache}function uu(t,n){n===null?re(wr,wr.current):re(wr,n.pool)}function Cg(){var t=Hf();return t===null?null:{parent:fn._currentValue,pool:t}}var vs=Error(r(460)),Gf=Error(r(474)),cu=Error(r(542)),fu={then:function(){}};function wg(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Dg(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Bi,Bi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Ng(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(Bi,Bi);else{if(t=We,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=s}},function(s){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Ng(t),t}throw Ur=n,vs}}function Dr(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ur=a,vs):a}}var Ur=null;function Ug(){if(Ur===null)throw Error(r(459));var t=Ur;return Ur=null,t}function Ng(t){if(t===vs||t===cu)throw Error(r(483))}var _s=null,Bo=0;function hu(t){var n=Bo;return Bo+=1,_s===null&&(_s=[]),Dg(_s,t,n)}function Ba(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function du(t,n){throw n.$$typeof===G?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Lg(t){function n(Z,H){if(t){var nt=Z.deletions;nt===null?(Z.deletions=[H],Z.flags|=16):nt.push(H)}}function a(Z,H){if(!t)return null;for(;H!==null;)n(Z,H),H=H.sibling;return null}function s(Z){for(var H=new Map;Z!==null;)Z.key===null?H.set(Z.index,Z):H.set(Z.key,Z),Z=Z.sibling;return H}function u(Z,H){return Z=la(Z,H),Z.index=0,Z.sibling=null,Z}function f(Z,H,nt){return Z.index=nt,t?(nt=Z.alternate,nt!==null?(nt=nt.index,nt<H?(Z.flags|=2,H):nt):(Z.flags|=134217730,H)):(Z.flags|=1048576,H)}function _(Z){return t&&Z.alternate===null&&(Z.flags|=134217730),Z}function b(Z,H,nt,pt){return H===null||H.tag!==6?(H=Uf(nt,Z.mode,pt),H.return=Z,H):(H=u(H,nt),H.return=Z,H)}function L(Z,H,nt,pt){var Vt=nt.type;return Vt===V?(Z=st(Z,H,nt.props.children,pt,nt.key),Ba(Z,nt),Z):H!==null&&(H.elementType===Vt||typeof Vt=="object"&&Vt!==null&&Vt.$$typeof===Et&&Dr(Vt)===H.type)?(H=u(H,nt.props),Ba(H,nt),H.return=Z,H):(H=nu(nt.type,nt.key,nt.props,null,Z.mode,pt),Ba(H,nt),H.return=Z,H)}function K(Z,H,nt,pt){return H===null||H.tag!==4||H.stateNode.containerInfo!==nt.containerInfo||H.stateNode.implementation!==nt.implementation?(H=Nf(nt,Z.mode,pt),H.return=Z,H):(H=u(H,nt.children||[]),H.return=Z,H)}function st(Z,H,nt,pt,Vt){return H===null||H.tag!==7?(H=Er(nt,Z.mode,pt,Vt),H.return=Z,H):(H=u(H,nt),H.return=Z,H)}function gt(Z,H,nt){if(typeof H=="string"&&H!==""||typeof H=="number"||typeof H=="bigint")return H=Uf(""+H,Z.mode,nt),H.return=Z,H;if(typeof H=="object"&&H!==null){switch(H.$$typeof){case w:return nt=nu(H.type,H.key,H.props,null,Z.mode,nt),Ba(nt,H),nt.return=Z,nt;case C:return H=Nf(H,Z.mode,nt),H.return=Z,H;case Et:return H=Dr(H),gt(Z,H,nt)}if(xt(H)||Q(H))return H=Er(H,Z.mode,nt,null),H.return=Z,H;if(typeof H.then=="function")return gt(Z,hu(H),nt);if(H.$$typeof===ht)return gt(Z,lu(Z,H),nt);du(Z,H)}return null}function W(Z,H,nt,pt){var Vt=H!==null?H.key:null;if(typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint")return Vt!==null?null:b(Z,H,""+nt,pt);if(typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case w:return nt.key===Vt?L(Z,H,nt,pt):null;case C:return nt.key===Vt?K(Z,H,nt,pt):null;case Et:return nt=Dr(nt),W(Z,H,nt,pt)}if(xt(nt)||Q(nt))return Vt!==null?null:st(Z,H,nt,pt,null);if(typeof nt.then=="function")return W(Z,H,hu(nt),pt);if(nt.$$typeof===ht)return W(Z,H,lu(Z,nt),pt);du(Z,nt)}return null}function at(Z,H,nt,pt,Vt){if(typeof pt=="string"&&pt!==""||typeof pt=="number"||typeof pt=="bigint")return Z=Z.get(nt)||null,b(H,Z,""+pt,Vt);if(typeof pt=="object"&&pt!==null){switch(pt.$$typeof){case w:return Z=Z.get(pt.key===null?nt:pt.key)||null,L(H,Z,pt,Vt);case C:return Z=Z.get(pt.key===null?nt:pt.key)||null,K(H,Z,pt,Vt);case Et:return pt=Dr(pt),at(Z,H,nt,pt,Vt)}if(xt(pt)||Q(pt))return Z=Z.get(nt)||null,st(H,Z,pt,Vt,null);if(typeof pt.then=="function")return at(Z,H,nt,hu(pt),Vt);if(pt.$$typeof===ht)return at(Z,H,nt,lu(H,pt),Vt);du(H,pt)}return null}function Lt(Z,H,nt,pt){for(var Vt=null,Ae=null,$t=H,se=H=0,pn=null;$t!==null&&se<nt.length;se++){$t.index>se?(pn=$t,$t=null):pn=$t.sibling;var Re=W(Z,$t,nt[se],pt);if(Re===null){$t===null&&($t=pn);break}t&&$t&&Re.alternate===null&&n(Z,$t),H=f(Re,H,se),Ae===null?Vt=Re:Ae.sibling=Re,Ae=Re,$t=pn}if(se===nt.length)return a(Z,$t),ve&&ua(Z,se),Vt;if($t===null){for(;se<nt.length;se++)$t=gt(Z,nt[se],pt),$t!==null&&(H=f($t,H,se),Ae===null?Vt=$t:Ae.sibling=$t,Ae=$t);return ve&&ua(Z,se),Vt}for($t=s($t);se<nt.length;se++)pn=at($t,Z,se,nt[se],pt),pn!==null&&(t&&(Re=pn.alternate,Re!==null&&$t.delete(Re.key===null?se:Re.key)),H=f(pn,H,se),Ae===null?Vt=pn:Ae.sibling=pn,Ae=pn);return t&&$t.forEach(function(ir){return n(Z,ir)}),ve&&ua(Z,se),Vt}function Yt(Z,H,nt,pt){if(nt==null)throw Error(r(151));for(var Vt=null,Ae=null,$t=H,se=H=0,pn=null,Re=nt.next();$t!==null&&!Re.done;se++,Re=nt.next()){$t.index>se?(pn=$t,$t=null):pn=$t.sibling;var ir=W(Z,$t,Re.value,pt);if(ir===null){$t===null&&($t=pn);break}t&&$t&&ir.alternate===null&&n(Z,$t),H=f(ir,H,se),Ae===null?Vt=ir:Ae.sibling=ir,Ae=ir,$t=pn}if(Re.done)return a(Z,$t),ve&&ua(Z,se),Vt;if($t===null){for(;!Re.done;se++,Re=nt.next())Re=gt(Z,Re.value,pt),Re!==null&&(H=f(Re,H,se),Ae===null?Vt=Re:Ae.sibling=Re,Ae=Re);return ve&&ua(Z,se),Vt}for($t=s($t);!Re.done;se++,Re=nt.next())Re=at($t,Z,se,Re.value,pt),Re!==null&&(t&&(pn=Re.alternate,pn!==null&&$t.delete(pn.key===null?se:pn.key)),H=f(Re,H,se),Ae===null?Vt=Re:Ae.sibling=Re,Ae=Re);return t&&$t.forEach(function(CE){return n(Z,CE)}),ve&&ua(Z,se),Vt}function de(Z,H,nt,pt){if(typeof nt=="object"&&nt!==null&&nt.type===V&&nt.key===null&&nt.props.ref===void 0&&(nt=nt.props.children),typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case w:t:{for(var Vt=nt.key;H!==null;){if(H.key===Vt){if(Vt=nt.type,Vt===V){if(H.tag===7){a(Z,H.sibling),pt=u(H,nt.props.children),Ba(pt,nt),pt.return=Z,Z=pt;break t}}else if(H.elementType===Vt||typeof Vt=="object"&&Vt!==null&&Vt.$$typeof===Et&&Dr(Vt)===H.type){a(Z,H.sibling),pt=u(H,nt.props),Ba(pt,nt),pt.return=Z,Z=pt;break t}a(Z,H);break}else n(Z,H);H=H.sibling}nt.type===V?(pt=Er(nt.props.children,Z.mode,pt,nt.key),Ba(pt,nt),pt.return=Z,Z=pt):(pt=nu(nt.type,nt.key,nt.props,null,Z.mode,pt),Ba(pt,nt),pt.return=Z,Z=pt)}return _(Z);case C:t:{for(Vt=nt.key;H!==null;){if(H.key===Vt)if(H.tag===4&&H.stateNode.containerInfo===nt.containerInfo&&H.stateNode.implementation===nt.implementation){a(Z,H.sibling),pt=u(H,nt.children||[]),pt.return=Z,Z=pt;break t}else{a(Z,H);break}else n(Z,H);H=H.sibling}pt=Nf(nt,Z.mode,pt),pt.return=Z,Z=pt}return _(Z);case Et:return nt=Dr(nt),de(Z,H,nt,pt)}if(xt(nt))return Lt(Z,H,nt,pt);if(Q(nt)){if(Vt=Q(nt),typeof Vt!="function")throw Error(r(150));return nt=Vt.call(nt),Yt(Z,H,nt,pt)}if(typeof nt.then=="function")return de(Z,H,hu(nt),pt);if(nt.$$typeof===ht)return de(Z,H,lu(Z,nt),pt);du(Z,nt)}return typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint"?(nt=""+nt,H!==null&&H.tag===6?(a(Z,H.sibling),pt=u(H,nt),pt.return=Z,Z=pt):(a(Z,H),pt=Uf(nt,Z.mode,pt),pt.return=Z,Z=pt),_(Z)):a(Z,H)}return function(Z,H,nt,pt){try{Bo=0;var Vt=de(Z,H,nt,pt);return _s=null,Vt}catch($t){if($t===vs||$t===cu)throw $t;var Ae=Yn(29,$t,null,Z.mode);return Ae.lanes=pt,Ae.return=Z,Ae}}}var Nr=Lg(!0),Og=Lg(!1),Fa=!1;function Vf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Xf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ha(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ga(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(Oe&2)!==0){var u=s.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),s.pending=n,n=eu(t),vg(t,null,a),n}return tu(t,s,n,a),eu(t)}function Fo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,$(t,a)}}function kf(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var _={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=_:f=f.next=_,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:s.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var qf=!1;function Ho(){if(qf){var t=gs;if(t!==null)throw t}}function Go(t,n,a,s){qf=!1;var u=t.updateQueue;Fa=!1;var f=u.firstBaseUpdate,_=u.lastBaseUpdate,b=u.shared.pending;if(b!==null){u.shared.pending=null;var L=b,K=L.next;L.next=null,_===null?f=K:_.next=K,_=L;var st=t.alternate;st!==null&&(st=st.updateQueue,b=st.lastBaseUpdate,b!==_&&(b===null?st.firstBaseUpdate=K:b.next=K,st.lastBaseUpdate=L))}if(f!==null){var gt=u.baseState;_=0,st=K=L=null,b=f;do{var W=b.lane&-536870913,at=W!==b.lane;if(at?(be&W)===W:(s&W)===W){W!==0&&W===Cr&&(qf=!0),st!==null&&(st=st.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var Lt=t,Yt=b;W=n;var de=a;switch(Yt.tag){case 1:if(Lt=Yt.payload,typeof Lt=="function"){gt=Lt.call(de,gt,W);break t}gt=Lt;break t;case 3:Lt.flags=Lt.flags&-65537|128;case 0:if(Lt=Yt.payload,W=typeof Lt=="function"?Lt.call(de,gt,W):Lt,W==null)break t;gt=P({},gt,W);break t;case 2:Fa=!0}}W=b.callback,W!==null&&(t.flags|=64,at&&(t.flags|=8192),at=u.callbacks,at===null?u.callbacks=[W]:at.push(W))}else at={lane:W,tag:b.tag,payload:b.payload,callback:b.callback,next:null},st===null?(K=st=at,L=gt):st=st.next=at,_|=W;if(b=b.next,b===null){if(b=u.shared.pending,b===null)break;at=b,b=at.next,at.next=null,u.lastBaseUpdate=at,u.shared.pending=null}}while(!0);st===null&&(L=gt),u.baseState=L,u.firstBaseUpdate=K,u.lastBaseUpdate=st,f===null&&(u.shared.lanes=0),ja|=_,t.lanes=_,t.memoizedState=gt}}function zg(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function Pg(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)zg(a[t],n)}var Va=Qt(null),pu=Qt(0);function Ig(t,n){t=ga,re(pu,t),re(Va,n),ga=t|n.baseLanes}function Yf(){re(pu,ga),re(Va,Va.current)}function Wf(){ga=pu.current,Ot(Va),Ot(pu)}var Cn=Qt(null),Pn=null;function Xa(t){var n=t.alternate;re(wn,wn.current&1),re(Cn,t),Pn===null&&(n===null||Va.current!==null||n.memoizedState!==null)&&(Pn=t)}function jf(t){re(wn,wn.current),re(Cn,t),Pn===null&&(Pn=t)}function Bg(t){t.tag===22?(re(wn,wn.current),re(Cn,t),Pn===null&&(Pn=t)):ka()}function ka(){re(wn,wn.current),re(Cn,Cn.current)}function ni(t){Ot(Cn),Pn===t&&(Pn=null),Ot(wn)}var wn=Qt(0);function Vo(t,n){re(Cn,Cn.current),re(wn,n)}function Zf(t){Ot(wn),Ot(Cn),Pn===t&&(Pn=null)}function mu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||vd(a)||_d(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ha=0,he=null,Xe=null,hn=null,gu=!1,ys=!1,Lr=!1,vu=0,Xo=0,xs=null,ZS=0;function an(){throw Error(r(321))}function Kf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ei(t[a],n[a]))return!1;return!0}function Qf(t,n,a,s,u,f){return ha=f,he=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,vt.H=t===null||t.memoizedState===null?Sv:Mv,Lr=!1,f=a(s,u),Lr=!1,ys&&(f=Hg(n,a,s,u)),Fg(t),f}function Fg(t){vt.H=Tu;var n=Xe!==null&&Xe.next!==null;if(ha=0,hn=Xe=he=null,gu=!1,Xo=0,xs=null,n)throw Error(r(300));t===null||dn||(t=t.dependencies,t!==null&&ou(t)&&(dn=!0))}function Hg(t,n,a,s){he=t;var u=0;do{if(ys&&(xs=null),Xo=0,ys=!1,25<=u)throw Error(r(301));if(u+=1,hn=Xe=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}vt.H=iM,f=n(a,s)}while(ys);return f}function KS(){var t=vt.H,n=t.useState()[0];return n=typeof n.then=="function"?ko(n):n,t=t.useState()[0],(Xe!==null?Xe.memoizedState:null)!==t&&(he.flags|=1024),n}function Jf(){var t=vu!==0;return vu=0,t}function $f(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function th(t){if(gu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}gu=!1}ha=0,hn=Xe=he=null,ys=!1,Xo=vu=0,xs=null}function Gn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return hn===null?he.memoizedState=hn=t:hn=hn.next=t,hn}function ln(){if(Xe===null){var t=he.alternate;t=t!==null?t.memoizedState:null}else t=Xe.next;var n=hn===null?he.memoizedState:hn.next;if(n!==null)hn=n,Xe=t;else{if(t===null)throw he.alternate===null?Error(r(467)):Error(r(310));Xe=t,t={memoizedState:Xe.memoizedState,baseState:Xe.baseState,baseQueue:Xe.baseQueue,queue:Xe.queue,next:null},hn===null?he.memoizedState=hn=t:hn=hn.next=t}return hn}function _u(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ko(t){var n=Xo;return Xo+=1,xs===null&&(xs=[]),t=Dg(xs,t,n),n=he,(hn===null?n.memoizedState:hn.next)===null&&(n=n.alternate,vt.H=n===null||n.memoizedState===null?Sv:Mv),t}function yu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return ko(t);if(t.$$typeof===tt)return;if(t.$$typeof===ht)return Rn(t)}throw Error(r(438,String(t)))}function eh(t){var n=null,a=he.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=he.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=_u(),he.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=Se;return n.index++,a}function da(t,n){return typeof n=="function"?n(t):n}function xu(t){var n=ln();return nh(n,Xe,t)}function nh(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var u=t.baseQueue,f=s.pending;if(f!==null){if(u!==null){var _=u.next;u.next=f.next,f.next=_}n.baseQueue=u=f,s.pending=null}if(f=t.baseState,u===null)t.memoizedState=f;else{n=u.next;var b=_=null,L=null,K=n,st=!1;do{var gt=K.lane&-536870913;if(gt!==K.lane?(be&gt)===gt:(ha&gt)===gt){var W=K.revertLane;if(W===0)L!==null&&(L=L.next={lane:0,revertLane:0,gesture:null,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null}),gt===Cr&&(st=!0);else if((ha&W)===W){K=K.next,W===Cr&&(st=!0);continue}else gt={lane:0,revertLane:K.revertLane,gesture:null,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},L===null?(b=L=gt,_=f):L=L.next=gt,he.lanes|=W,ja|=W;gt=K.action,Lr&&a(f,gt),f=K.hasEagerState?K.eagerState:a(f,gt)}else W={lane:gt,revertLane:K.revertLane,gesture:K.gesture,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},L===null?(b=L=W,_=f):L=L.next=W,he.lanes|=gt,ja|=gt;K=K.next}while(K!==null&&K!==n);if(L===null?_=f:L.next=b,!ei(f,t.memoizedState)&&(dn=!0,st&&(a=gs,a!==null)))throw a;t.memoizedState=f,t.baseState=_,t.baseQueue=L,s.lastRenderedState=f}return u===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function ih(t){var n=ln(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var _=u=u.next;do f=t(f,_.action),_=_.next;while(_!==u);ei(f,n.memoizedState)||(dn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,s]}function Gg(t,n,a){var s=he,u=ln(),f=ve;if(f){if(a===void 0)throw Error(r(407));a=a()}else a=n();var _=!ei((Xe||u).memoizedState,a);if(_&&(u.memoizedState=a,dn=!0),u=u.queue,sh(kg.bind(null,s,u,t),[t]),t=u.getSnapshot!==n||_||hn!==null&&(hn.memoizedState.tag&1)!==0,Ss(t?9:8,{destroy:void 0},Xg.bind(null,s,u,a,n),null),t){if(s.flags|=2048,We===null)throw Error(r(349));f||(ha&127)!==0||Vg(s,n,a)}return a}function Vg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=he.updateQueue,n===null?(n=_u(),he.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Xg(t,n,a,s){n.value=a,n.getSnapshot=s,qg(n)&&Yg(t)}function kg(t,n,a){return a(function(){qg(n)&&Yg(t)})}function qg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ei(t,a)}catch{return!0}}function Yg(t){var n=Mr(t,2);n!==null&&Kn(n,t,2)}function ah(t){var n=Gn();if(typeof t=="function"){var a=t;if(t=a(),Lr){vn(!0);try{a()}finally{vn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:t},n}function Wg(t,n,a,s){return t.baseState=a,nh(t,Xe,typeof s=="function"?s:da)}function QS(t,n,a,s,u){if(Eu(t))throw Error(r(485));if(t=n.action,t!==null){var f={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){f.listeners.push(_)}};vt.T!==null?a(!0):f.isTransition=!1,s(f),a=n.pending,a===null?(f.next=n.pending=f,jg(n,f)):(f.next=a.next,n.pending=a.next=f)}}function jg(t,n){var a=n.action,s=n.payload,u=t.state;if(n.isTransition){var f=vt.T,_={};_.types=f!==null?f.types:null,vt.T=_;try{var b=a(u,s),L=vt.S;L!==null&&L(_,b),Zg(t,n,b)}catch(K){rh(t,n,K)}finally{f!==null&&_.types!==null&&(f.types=_.types),vt.T=f}}else try{f=a(u,s),Zg(t,n,f)}catch(K){rh(t,n,K)}}function Zg(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){Kg(t,n,s)},function(s){return rh(t,n,s)}):Kg(t,n,a)}function Kg(t,n,a){n.status="fulfilled",n.value=a,Qg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,jg(t,a)))}function rh(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,Qg(n),n=n.next;while(n!==s)}t.action=null}function Qg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Jg(t,n){return n}function $g(t,n){if(ve){var a=We.formState;if(a!==null){t:{var s=he;if(ve){if(Ke){e:{for(var u=Ke,f=yi;u.nodeType!==8;){if(!f){u=null;break e}if(u=Si(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){Ke=Si(u.nextSibling),s=u.data==="F!";break t}}Pa(s)}s=!1}s&&(n=a[0])}}return a=Gn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Jg,lastRenderedState:n},a.queue=s,a=_v.bind(null,he,s),s.dispatch=a,s=ah(!1),f=fh.bind(null,he,!1,s.queue),s=Gn(),u={state:n,dispatch:null,action:t,pending:null},s.queue=u,a=QS.bind(null,he,u,f,a),u.dispatch=a,s.memoizedState=t,[n,a,!1]}function tv(t){var n=ln();return ev(n,Xe,t)}function ev(t,n,a){if(n=nh(t,n,Jg)[0],t=xu(da)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=ko(n)}catch(_){throw _===vs?cu:_}else s=n;n=ln();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(he.flags|=2048,Ss(9,{destroy:void 0},JS.bind(null,u,a),null)),[s,f,t]}function JS(t,n){t.action=n}function nv(t){var n=ln(),a=Xe;if(a!==null)return ev(n,a,t);ln(),n=n.memoizedState,a=ln();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function Ss(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=he.updateQueue,n===null&&(n=_u(),he.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function iv(){return ln().memoizedState}function Su(t,n,a,s){var u=Gn();he.flags|=t,u.memoizedState=Ss(1|n,{destroy:void 0},a,s===void 0?null:s)}function Mu(t,n,a,s){var u=ln();s=s===void 0?null:s;var f=u.memoizedState.inst;Xe!==null&&s!==null&&Kf(s,Xe.memoizedState.deps)?u.memoizedState=Ss(n,f,a,s):(he.flags|=t,u.memoizedState=Ss(1|n,f,a,s))}function av(t,n){Su(8390656,8,t,n)}function sh(t,n){Mu(2048,8,t,n)}function $S(t){he.flags|=4;var n=he.updateQueue;if(n===null)n=_u(),he.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function rv(t){var n=ln().memoizedState;return $S({ref:n,nextImpl:t}),function(){if((Oe&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function sv(t,n){return Mu(4,2,t,n)}function ov(t,n){return Mu(4,4,t,n)}function lv(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function uv(t,n,a){a=a!=null?a.concat([t]):null,Mu(4,4,lv.bind(null,n,t),a)}function oh(){}function cv(t,n){var a=ln();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&Kf(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function fv(t,n){var a=ln();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&Kf(n,s[1]))return s[0];if(s=t(),Lr){vn(!0);try{t()}finally{vn(!1)}}return a.memoizedState=[s,n],s}function lh(t,n,a){return a===void 0||(ha&1073741824)!==0&&(be&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=S0(),he.lanes|=t,ja|=t,a)}function hv(t,n,a,s){return ei(a,n)?a:Va.current!==null?(t=lh(t,a,s),ei(t,n)||(dn=!0),t):(ha&106)===0||(ha&1073741824)!==0&&(be&261930)===0?(dn=!0,t.memoizedState=a):(t=S0(),he.lanes|=t,ja|=t,n)}function dv(t,n,a,s,u){var f=Gt.p;Gt.p=f!==0&&8>f?f:8;var _=vt.T,b={};b.types=_!==null?_.types:null,vt.T=b,fh(t,!1,n,a);try{var L=u(),K=vt.S;if(K!==null&&K(b,L),L!==null&&typeof L=="object"&&typeof L.then=="function"){var st=jS(L,s);qo(t,n,st,si(t))}else qo(t,n,s,si(t))}catch(gt){qo(t,n,{then:function(){},status:"rejected",reason:gt},si())}finally{Gt.p=f,_!==null&&b.types!==null&&(_.types=b.types),vt.T=_}}function tM(){}function uh(t,n,a,s){if(t.tag!==5)throw Error(r(476));var u=pv(t).queue;dv(t,u,n,I,a===null?tM:function(){return mv(t),a(s)})}function pv(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:I,baseState:I,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:I},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function mv(t){var n=pv(t);n.next===null&&(n=t.alternate.memoizedState),qo(t,n.next.queue,{},si())}function ch(){return Rn(Hs)}function gv(){return ln().memoizedState}function vv(){return ln().memoizedState}function eM(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=si();t=Ha(a);var s=Ga(n,t,a);s!==null&&(Kn(s,n,a),Fo(s,n,a)),n={cache:Bf()},t.payload=n;return}n=n.return}}function nM(t,n,a){var s=si();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Eu(t)?yv(n,a):(a=wf(t,n,a,s),a!==null&&(Kn(a,t,s),xv(a,n,s)))}function _v(t,n,a){var s=si();qo(t,n,a,s)}function qo(t,n,a,s){var u={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Eu(t))yv(n,u);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var _=n.lastRenderedState,b=f(_,a);if(u.hasEagerState=!0,u.eagerState=b,ei(b,_))return tu(t,n,u,0),We===null&&$l(),!1}catch{}if(a=wf(t,n,u,s),a!==null)return Kn(a,t,s),xv(a,n,s),!0}return!1}function fh(t,n,a,s){if(s={lane:2,revertLane:ed(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},Eu(t)){if(n)throw Error(r(479))}else n=wf(t,a,s,2),n!==null&&Kn(n,t,2)}function Eu(t){var n=t.alternate;return t===he||n!==null&&n===he}function yv(t,n){ys=gu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function xv(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,$(t,a)}}var Tu={readContext:Rn,use:yu,useCallback:an,useContext:an,useEffect:an,useImperativeHandle:an,useLayoutEffect:an,useInsertionEffect:an,useMemo:an,useReducer:an,useRef:an,useState:an,useDebugValue:an,useDeferredValue:an,useTransition:an,useSyncExternalStore:an,useId:an,useHostTransitionStatus:an,useFormState:an,useActionState:an,useOptimistic:an,useMemoCache:an,useCacheRefresh:an,useEffectEvent:an},Sv={readContext:Rn,use:yu,useCallback:function(t,n){return Gn().memoizedState=[t,n===void 0?null:n],t},useContext:Rn,useEffect:av,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,Su(4194308,4,lv.bind(null,n,t),a)},useLayoutEffect:function(t,n){return Su(4194308,4,t,n)},useInsertionEffect:function(t,n){Su(4,2,t,n)},useMemo:function(t,n){var a=Gn();n=n===void 0?null:n;var s=t();if(Lr){vn(!0);try{t()}finally{vn(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=Gn();if(a!==void 0){var u=a(n);if(Lr){vn(!0);try{a(n)}finally{vn(!1)}}}else u=n;return s.memoizedState=s.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},s.queue=t,t=t.dispatch=nM.bind(null,he,t),[s.memoizedState,t]},useRef:function(t){var n=Gn();return t={current:t},n.memoizedState=t},useState:function(t){t=ah(t);var n=t.queue,a=_v.bind(null,he,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:oh,useDeferredValue:function(t,n){var a=Gn();return lh(a,t,n)},useTransition:function(){var t=ah(!1);return t=dv.bind(null,he,t.queue,!0,!1),Gn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=he,u=Gn();if(ve){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),We===null)throw Error(r(349));(be&127)!==0||Vg(s,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,av(kg.bind(null,s,f,t),[t]),s.flags|=2048,Ss(9,{destroy:void 0},Xg.bind(null,s,f,a,n),null),a},useId:function(){var t=Gn(),n=We.identifierPrefix;if(ve){var a=Hi,s=Fi;a=(s&~(1<<32-On(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=vu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=ZS++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:ch,useFormState:$g,useActionState:$g,useOptimistic:function(t){var n=Gn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=fh.bind(null,he,!0,a),a.dispatch=n,[t,n]},useMemoCache:eh,useCacheRefresh:function(){return Gn().memoizedState=eM.bind(null,he)},useEffectEvent:function(t){var n=Gn(),a={impl:t};return n.memoizedState=a,function(){if((Oe&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},Mv={readContext:Rn,use:yu,useCallback:cv,useContext:Rn,useEffect:sh,useImperativeHandle:uv,useInsertionEffect:sv,useLayoutEffect:ov,useMemo:fv,useReducer:xu,useRef:iv,useState:function(){return xu(da)},useDebugValue:oh,useDeferredValue:function(t,n){var a=ln();return hv(a,Xe.memoizedState,t,n)},useTransition:function(){var t=xu(da)[0],n=ln().memoizedState;return[typeof t=="boolean"?t:ko(t),n]},useSyncExternalStore:Gg,useId:gv,useHostTransitionStatus:ch,useFormState:tv,useActionState:tv,useOptimistic:function(t,n){var a=ln();return Wg(a,Xe,t,n)},useMemoCache:eh,useCacheRefresh:vv,useEffectEvent:rv},iM={readContext:Rn,use:yu,useCallback:cv,useContext:Rn,useEffect:sh,useImperativeHandle:uv,useInsertionEffect:sv,useLayoutEffect:ov,useMemo:fv,useReducer:ih,useRef:iv,useState:function(){return ih(da)},useDebugValue:oh,useDeferredValue:function(t,n){var a=ln();return Xe===null?lh(a,t,n):hv(a,Xe.memoizedState,t,n)},useTransition:function(){var t=ih(da)[0],n=ln().memoizedState;return[typeof t=="boolean"?t:ko(t),n]},useSyncExternalStore:Gg,useId:gv,useHostTransitionStatus:ch,useFormState:nv,useActionState:nv,useOptimistic:function(t,n){var a=ln();return Xe!==null?Wg(a,Xe,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:eh,useCacheRefresh:vv,useEffectEvent:rv};function hh(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:P({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var dh={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=si(),u=Ha(s);u.payload=n,a!=null&&(u.callback=a),n=Ga(t,u,s),n!==null&&(Kn(n,t,s),Fo(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=si(),u=Ha(s);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Ga(t,u,s),n!==null&&(Kn(n,t,s),Fo(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=si(),s=Ha(a);s.tag=2,n!=null&&(s.callback=n),n=Ga(t,s,a),n!==null&&(Kn(n,t,a),Fo(n,t,a))}};function Ev(t,n,a,s,u,f,_){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,f,_):n.prototype&&n.prototype.isPureReactComponent?!Uo(a,s)||!Uo(u,f):!0}function Tv(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&dh.enqueueReplaceState(n,n.state,null)}function Or(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=P({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function bv(t){Jl(t)}function Av(t){console.error(t)}function Rv(t){Jl(t)}function bu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function Cv(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function ph(t,n,a){return a=Ha(a),a.tag=3,a.payload={element:null},a.callback=function(){bu(t,n)},a}function wv(t){return t=Ha(t),t.tag=3,t}function Dv(t,n,a,s){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=s.value;t.payload=function(){return u(f)},t.callback=function(){Cv(n,a,s)}}var _=a.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(t.callback=function(){Cv(n,a,s),typeof u!="function"&&(Za===null?Za=new Set([this]):Za.add(this));var b=s.stack;this.componentDidCatch(s.value,{componentStack:b!==null?b:""})})}function aM(t,n,a,s,u){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&Ar(n,a,u,!0),a=Cn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Pn===null?Yu():a.alternate===null&&rn===0&&(rn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,s===fu?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),Jh(t,s,u)),!1;case 22:return a.flags|=65536,s===fu?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),Jh(t,s,u)),!1}throw Error(r(435,a.tag))}return Jh(t,s,u),Yu(),!1}if(ve)return n=Cn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,s!==Of&&(t=Error(r(422),{cause:s}),Oo(gi(t,a)))):(s!==Of&&(n=Error(r(423),{cause:s}),Oo(gi(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,s=gi(s,a),u=ph(t.stateNode,s,u),kf(t,u),rn!==4&&(rn=2)),!1;var f=Error(r(520),{cause:s});if(f=gi(f,a),$o===null?$o=[f]:$o.push(f),rn!==4&&(rn=2),n===null)return!0;s=gi(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=ph(a.stateNode,s,t),kf(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Za===null||!Za.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=wv(u),Dv(u,t,a,s),kf(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var mh=Error(r(461)),dn=!1;function yn(t,n,a,s){n.child=t===null?Og(n,null,a,s):Nr(n,t.child,a,s)}function Uv(t,n,a,s,u){a=a.render;var f=n.ref;if("ref"in s){var _={};for(var b in s)b!=="ref"&&(_[b]=s[b])}else _=s;return Rr(n),s=Qf(t,n,a,_,f,u),b=Jf(),t!==null&&!dn?($f(t,n,u),pa(t,n,u)):(ve&&b&&au(n),n.flags|=1,yn(t,n,s,u),n.child)}function Nv(t,n,a,s,u){if(t===null){var f=a.type;return typeof f=="function"&&!Df(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,Lv(t,n,f,s,u)):(t=nu(a.type,null,s,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!Eh(t,u)){var _=f.memoizedProps;if(a=a.compare,a=a!==null?a:Uo,a(_,s)&&t.ref===n.ref)return pa(t,n,u)}return n.flags|=1,t=la(f,s),t.ref=n.ref,t.return=n,n.child=t}function Lv(t,n,a,s,u){if(t!==null){var f=t.memoizedProps;if(Uo(f,s)&&t.ref===n.ref)if(dn=!1,n.pendingProps=s=f,Eh(t,u))(t.flags&131072)!==0&&(dn=!0);else return n.lanes=t.lanes,pa(t,n,u)}return gh(t,n,a,s,u)}function Ov(t,n,a,s){var u=s.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(s=n.child=t.child,u=0;s!==null;)u=u|s.lanes|s.childLanes,s=s.sibling;s=u&~f}else s=0,n.child=null;return zv(t,n,f,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&uu(n,f!==null?f.cachePool:null),f!==null?Ig(n,f):Yf(),Bg(n);else return s=n.lanes=536870912,zv(t,n,f!==null?f.baseLanes|a:a,a,s)}else f!==null?(uu(n,f.cachePool),Ig(n,f),ka(),n.memoizedState=null):(t!==null&&uu(n,null),Yf(),ka());return yn(t,n,u,a),n.child}function Yo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function zv(t,n,a,s,u){var f=Hf();return f=f===null?null:{parent:fn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&uu(n,null),Yf(),Bg(n),t!==null&&Ar(t,n,s,!0),n.childLanes=u,null}function Au(t,n){return n=Ru({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Pv(t,n,a){return Nr(n,t.child,null,a),t=Au(n,n.pendingProps),t.flags|=2,ni(n),n.memoizedState=null,t}function rM(t,n,a){var s=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(ve){if(s.mode==="hidden")return t=Au(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Yo(null,t);if(jf(n),(t=Ke)?(t=l_(t,yi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Oa!==null?{id:Fi,overflow:Hi}:null,retryLane:536870912,hydrationErrors:null},a=yg(t),a.return=n,n.child=a,Mn=n,Ke=null)):t=null,t===null)throw Pa(n);return n.lanes=536870912,null}return Au(n,s)}var f=t.memoizedState;if(f!==null){var _=f.dehydrated;if(jf(n),u)if(n.flags&256)n.flags&=-257,n=Pv(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(dn||Ar(t,n,a,!1),u=(a&t.childLanes)!==0,dn||u){if(Va.current===null){if(s=We,s!==null&&(_=lt(s,a),_!==0&&_!==f.retryLane))throw f.retryLane=_,Mr(t,_),Kn(s,t,_),mh;Yu()}n=Pv(t,n,a)}else t=f.treeContext,Ke=Si(_.nextSibling),Mn=n,ve=!0,za=null,yi=!1,t!==null&&Mg(n,t),n=Au(n,s),n.flags|=134221824;return n}return t=la(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Ms(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function gh(t,n,a,s,u){return Rr(n),a=Qf(t,n,a,s,void 0,u),s=Jf(),t!==null&&!dn?($f(t,n,u),pa(t,n,u)):(ve&&s&&au(n),n.flags|=1,yn(t,n,a,u),n.child)}function Iv(t,n,a,s,u,f){return Rr(n),n.updateQueue=null,a=Hg(n,s,a,u),Fg(t),s=Jf(),t!==null&&!dn?($f(t,n,f),pa(t,n,f)):(ve&&s&&au(n),n.flags|=1,yn(t,n,a,f),n.child)}function Bv(t,n,a,s,u){if(Rr(n),n.stateNode===null){var f=hs,_=a.contextType;typeof _=="object"&&_!==null&&(f=Rn(_)),f=new a(s,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=dh,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=s,f.state=n.memoizedState,f.refs={},Vf(n),_=a.contextType,f.context=typeof _=="object"&&_!==null?Rn(_):hs,f.state=n.memoizedState,_=a.getDerivedStateFromProps,typeof _=="function"&&(hh(n,a,_,s),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(_=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),_!==f.state&&dh.enqueueReplaceState(f,f.state,null),Go(n,s,f,u),Ho(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){f=n.stateNode;var b=n.memoizedProps,L=Or(a,b);f.props=L;var K=f.context,st=a.contextType;_=hs,typeof st=="object"&&st!==null&&(_=Rn(st));var gt=a.getDerivedStateFromProps;st=typeof gt=="function"||typeof f.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,st||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(b||K!==_)&&Tv(n,f,s,_),Fa=!1;var W=n.memoizedState;f.state=W,Go(n,s,f,u),Ho(),K=n.memoizedState,b||W!==K||Fa?(typeof gt=="function"&&(hh(n,a,gt,s),K=n.memoizedState),(L=Fa||Ev(n,a,L,s,W,K,_))?(st||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=K),f.props=s,f.state=K,f.context=_,s=L):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{f=n.stateNode,Xf(t,n),_=n.memoizedProps,st=Or(a,_),f.props=st,gt=n.pendingProps,W=f.context,K=a.contextType,L=hs,typeof K=="object"&&K!==null&&(L=Rn(K)),b=a.getDerivedStateFromProps,(K=typeof b=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(_!==gt||W!==L)&&Tv(n,f,s,L),Fa=!1,W=n.memoizedState,f.state=W,Go(n,s,f,u),Ho();var at=n.memoizedState;_!==gt||W!==at||Fa||t!==null&&t.dependencies!==null&&ou(t.dependencies)?(typeof b=="function"&&(hh(n,a,b,s),at=n.memoizedState),(st=Fa||Ev(n,a,st,s,W,at,L)||t!==null&&t.dependencies!==null&&ou(t.dependencies))?(K||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(s,at,L),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(s,at,L)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||_===t.memoizedProps&&W===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&W===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=at),f.props=s,f.state=at,f.context=L,s=st):(typeof f.componentDidUpdate!="function"||_===t.memoizedProps&&W===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&W===t.memoizedState||(n.flags|=1024),s=!1)}return f=s,Ms(t,n),s=(n.flags&128)!==0,f||s?(f=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&s?(n.child=Nr(n,t.child,null,u),n.child=Nr(n,null,a,u)):yn(t,n,a,u),n.memoizedState=f.state,t=n.child):t=pa(t,n,u),t}function Fv(t,n,a,s){return Tr(),n.flags|=256,yn(t,n,a,s),n.child}var vh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function _h(t){return{baseLanes:t,cachePool:Cg()}}function yh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=ri),t}function Hv(t,n,a){var s=n.pendingProps,u=!1,f=(n.flags&128)!==0,_;if((_=f)||(_=t!==null&&t.memoizedState===null?!1:(wn.current&2)!==0),_&&(u=!0,n.flags&=-129),_=(n.flags&32)!==0,n.flags&=-33,t===null){if(ve){if(u?Xa(n):ka(),(t=Ke)?(t=l_(t,yi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Oa!==null?{id:Fi,overflow:Hi}:null,retryLane:536870912,hydrationErrors:null},a=yg(t),a.return=n,n.child=a,Mn=n,Ke=null)):t=null,t===null)throw Pa(n);return _d(t)?n.lanes=32:n.lanes=536870912,null}return f=s.children,s=s.fallback,u?(ka(),u=n.mode,f=Ru({mode:"hidden",children:f},u),s=Er(s,u,a,null),f.return=n,s.return=n,f.sibling=s,n.child=f,s=n.child,s.memoizedState=_h(a),s.childLanes=yh(t,_,a),n.memoizedState=vh,Yo(null,s)):(Xa(n),xh(n,f))}var b=t.memoizedState;if(b!==null){var L=b.dehydrated;if(L!==null)return sM(t,n,f,_,s,L,b,a)}return u?(ka(),u=s.fallback,f=n.mode,b=t.child,L=b.sibling,s=la(b,{mode:"hidden",children:s.children}),s.subtreeFlags=b.subtreeFlags&1206910976,L!==null?u=la(L,u):(u=Er(u,f,a,null),u.flags|=2),u.return=n,s.return=n,s.sibling=u,n.child=s,Yo(null,s),s=n.child,u=t.child.memoizedState,u===null?u=_h(a):(f=u.cachePool,f!==null?(b=fn._currentValue,f=f.parent!==b?{parent:b,pool:b}:f):f=Cg(),u={baseLanes:u.baseLanes|a,cachePool:f}),s.memoizedState=u,s.childLanes=yh(t,_,a),n.memoizedState=vh,Yo(t.child,s)):(Xa(n),a=t.child,t=a.sibling,a=la(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(_=n.deletions,_===null?(n.deletions=[t],n.flags|=16):_.push(t)),n.child=a,n.memoizedState=null,a)}function xh(t,n){return n=Ru({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Ru(t,n){return t=Yn(22,t,null,n),t.lanes=0,t}function Cu(t,n,a){return Nr(n,t.child,null,a),t=xh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function sM(t,n,a,s,u,f,_,b){if(a)return n.flags&256?(Xa(n),n.flags&=-257,Cu(t,n,b)):n.memoizedState!==null?(ka(),n.child=t.child,n.flags|=128,null):(ka(),f=u.fallback,_=n.mode,u=Ru({mode:"visible",children:u.children},_),f=Er(f,_,b,null),f.flags|=2,u.return=n,f.return=n,u.sibling=f,n.child=u,Nr(n,t.child,null,b),u=n.child,u.memoizedState=_h(b),u.childLanes=yh(t,s,b),n.memoizedState=vh,Yo(null,u));if(Xa(n),_d(f)){if(s=f.nextSibling&&f.nextSibling.dataset,s)var L=s.dgst;return s=L,s!==""&&(u=Error(r(419)),u.stack="",u.digest=s,Oo({value:u,source:null,stack:null})),Cu(t,n,b)}if(dn||Ar(t,n,b,!1),s=(b&t.childLanes)!==0,dn||s){if(Va.current!==null)return Cu(t,n,b);if(s=We,s!==null&&(u=lt(s,b),u!==0&&u!==_.retryLane))throw _.retryLane=u,Mr(t,u),Kn(s,t,u),mh;return vd(f)||Yu(),Cu(t,n,b)}return vd(f)?(n.flags|=192,n.child=t.child,null):(t=_.treeContext,Ke=Si(f.nextSibling),Mn=n,ve=!0,za=null,yi=!1,t!==null&&Mg(n,t),n=xh(n,u.children),n.flags|=134221824,n)}function Gv(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),su(t.return,n,a)}function Vv(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&mu(a)===null&&(n=t),t=t.sibling}return n}function wu(t,n,a,s,u,f){var _=t.memoizedState;_===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:u,treeForkCount:f}:(_.isBackwards=n,_.rendering=null,_.renderingStartTime=0,_.last=s,_.tail=a,_.tailMode=u,_.treeForkCount=f)}function Sh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function Mh(t,n,a){var s=n.pendingProps,u=s.revealOrder,f=s.tail;s=s.children;var _=wn.current;if(n.flags&128)return Vo(n,_),null;var b=(_&2)!==0;if(b?(_=_&1|2,n.flags|=128):_&=1,Vo(n,_),u==="backwards"&&t!==null?(Sh(t),yn(t,n,s,a),Sh(t)):yn(t,n,s,a),s=ve?Lo:0,!b&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Gv(t,a,n);else if(t.tag===19)Gv(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":a=Vv(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,Sh(n)),wu(n,!0,u,null,f,s);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&mu(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}wu(n,!0,a,null,f,s);break;case"together":wu(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=Vv(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),wu(n,!1,u,a,f,s)}return n.child}function Xv(t,n,a){var s=n.pendingProps;return Ia(n,n.type,s.value),yn(t,n,s.children,a),n.child}function pa(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),ja|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Ar(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=la(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=la(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function Eh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&ou(t)))}function oM(t,n,a){switch(n.tag){case 3:U(n,n.stateNode.containerInfo),Ia(n,fn,t.memoizedState.cache),Tr();break;case 27:case 5:rt(n);break;case 4:U(n,n.stateNode.containerInfo);break;case 10:Ia(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,jf(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return Xa(n),n.flags|=128,null;s=Ar(t,n,a,!1);var u=n.child.childLanes;return s||(a&u)!==0?Hv(t,n,a):(Xa(n),t=pa(t,n,a),t!==null?t.sibling:null)}Xa(n);break;case 19:if(n.flags&128)return Mh(t,n,a);if(u=(t.flags&128)!==0,s=(a&n.childLanes)!==0,s||(Ar(t,n,a,!1),s=(a&n.childLanes)!==0),u){if(s)return Mh(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Vo(n,wn.current),s)break;return null;case 22:return n.lanes=0,Ov(t,n,a,n.pendingProps);case 24:Ia(n,fn,t.memoizedState.cache)}return pa(t,n,a)}function kv(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)dn=!0;else{if(!Eh(t,a)&&(n.flags&128)===0)return dn=!1,oM(t,n,a);dn=(t.flags&131072)!==0}else dn=!1,ve&&(n.flags&1048576)!==0&&Sg(n,Lo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=Dr(n.elementType),n.type=t,typeof t=="function")Df(t)?(s=Or(t,s),n.tag=1,n=Bv(null,n,t,s,a)):(n.tag=0,n=gh(null,n,t,s,a));else{if(t!=null){var u=t.$$typeof;if(u===q){n.tag=11,n=Uv(null,n,t,s,a);break t}else if(u===St){n.tag=14,n=Nv(null,n,t,s,a);break t}else if(u===ht){n.tag=10,n.type=t,n=Xv(null,n,a);break t}}throw n=At(t)||t,Error(r(306,n,""))}}return n;case 0:return gh(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,u=Or(s,n.pendingProps),Bv(t,n,s,u,a);case 3:t:{if(U(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var f=n.memoizedState;u=f.element,Xf(t,n),Go(n,s,null,a);var _=n.memoizedState;if(s=_.cache,Ia(n,fn,s),s!==f.cache&&If(n,[fn],a,!0),Ho(),s=_.element,f.isDehydrated)if(f={element:s,isDehydrated:!1,cache:_.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Fv(t,n,s,a);break t}else if(s!==u){u=gi(Error(r(424)),n),Oo(u),n=Fv(t,n,s,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Ke=Si(t.firstChild),Mn=n,ve=!0,za=null,yi=!0,a=Og(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(Tr(),s===u){n=pa(t,n,a);break t}yn(t,n,s,a)}n=n.child}return n;case 26:return Ms(t,n),t===null?(a=m_(n.type,null,n.pendingProps,null))?n.memoizedState=a:ve||(n.stateNode=j0(n.type,n.pendingProps,Ye.current,n)):n.memoizedState=m_(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return rt(n),t===null&&ve&&(s=n.stateNode=f_(n.type,n.pendingProps,Ye.current),Mn=n,yi=!0,u=Ke,Ja(n.type)?(yd=u,Ke=Si(s.firstChild)):Ke=u),yn(t,n,n.pendingProps.children,a),Ms(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&ve&&((u=s=Ke)&&(s=eE(s,n.type,n.pendingProps,yi),s!==null?(n.stateNode=s,Mn=n,Ke=Si(s.firstChild),yi=!1,u=!0):u=!1),u||Pa(n)),rt(n),u=n.type,f=n.pendingProps,_=t!==null?t.memoizedProps:null,s=f.children,cd(u,f)?s=null:_!==null&&cd(u,_)&&(n.flags|=32),n.memoizedState!==null&&(u=Qf(t,n,KS,null,null,a),Hs._currentValue=u),Ms(t,n),yn(t,n,s,a),n.child;case 6:return t===null&&ve&&((t=a=Ke)&&(a=nE(a,n.pendingProps,yi),a!==null?(n.stateNode=a,Mn=n,Ke=null,t=!0):t=!1),t||Pa(n)),null;case 13:return Hv(t,n,a);case 4:return U(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=Nr(n,null,s,a):yn(t,n,s,a),n.child;case 11:return Uv(t,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,Ms(t,n),yn(t,n,s,a),n.child;case 8:return yn(t,n,n.pendingProps.children,a),n.child;case 12:return yn(t,n,n.pendingProps.children,a),n.child;case 10:return Xv(t,n,a);case 9:return u=n.type._context,s=n.pendingProps.children,Rr(n),u=Rn(u),s=s(u),n.flags|=1,yn(t,n,s,a),n.child;case 14:return Nv(t,n,n.type,n.pendingProps,a);case 15:return Lv(t,n,n.type,n.pendingProps,a);case 19:return Mh(t,n,a);case 31:return rM(t,n,a);case 22:return Ov(t,n,a,n.pendingProps);case 24:return Rr(n),s=Rn(fn),t===null?(u=Hf(),u===null&&(u=We,f=Bf(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:s,cache:u},Vf(n),Ia(n,fn,u)):((t.lanes&a)!==0&&(Xf(t,n),Go(n,null,null,a),Ho()),u=t.memoizedState,f=n.memoizedState,u.parent!==s?(u={parent:s,cache:s},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Ia(n,fn,s)):(s=f.cache,Ia(n,fn,s),s!==u.cache&&If(n,[fn],a,!0))),yn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:ve&&au(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:Ms(t,n),yn(t,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function ma(t){t.flags|=4}function Th(t,n,a,s,u){var f;if((f=(t.mode&32)!==0)&&(f=a===null?y_(n,s):y_(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(b0())t.flags|=8192;else throw Ur=fu,Gf}else t.flags&=-16777217}function qv(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!x_(n))if(b0())t.flags|=8192;else throw Ur=fu,Gf}function Du(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Vl():536870912,t.lanes|=n,Rs|=n)}function Wo(t,n){if(!ve)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Qe(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags&1206910976,s|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags,s|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function lM(t,n,a){var s=n.pendingProps;switch(Lf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qe(n),null;case 1:return Qe(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),fa(fn),A(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(ms(n)?ma(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,zf())),Qe(n),null;case 26:var u=n.type,f=n.memoizedState;return t===null?(ma(n),f!==null?(Qe(n),qv(n,f)):(Qe(n),Th(n,u,null,s,a))):f?f!==t.memoizedState?(ma(n),Qe(n),qv(n,f)):(Qe(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&ma(n),Qe(n),Th(n,u,t,s,a)),null;case 27:if(mt(n),a=Ye.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&ma(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Qe(n),n.subtreeFlags&=-33554433,null}t=Ht.current,ms(n)?Eg(n):(t=f_(u,s,a),n.stateNode=t,ma(n))}return Qe(n),n.subtreeFlags&=-33554433,null;case 5:if(mt(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&ma(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Qe(n),n.subtreeFlags&=-33554433,null}if(f=Ht.current,ms(n))Eg(n);else{var _=al(Ye.current);switch(f){case 1:f=_.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=_.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=_.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof s.is=="string"?_.createElement("select",{is:s.is}):_.createElement("select"),s.multiple?f.multiple=!0:s.size&&(f.size=s.size);break;default:f=typeof s.is=="string"?_.createElement(u,{is:s.is}):_.createElement(u)}}f[Dt]=n,f[qt]=s;t:for(_=n.child;_!==null;){if(_.tag===5||_.tag===6)f.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===n)break t;for(;_.sibling===null;){if(_.return===null||_.return===n)break t;_=_.return}_.sibling.return=_.return,_=_.sibling}n.stateNode=f;t:switch(Un(f,u,s),u){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&ma(n)}}return Qe(n),n.subtreeFlags&=-33554433,Th(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&ma(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=Ye.current,ms(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,u=Mn,u!==null)switch(u.tag){case 27:case 5:s=u.memoizedProps}t[Dt]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||k0(t.nodeValue,a)),t||Pa(n,!0)}else t=al(t).createTextNode(s),t[Dt]=n,n.stateNode=t}return Qe(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=ms(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[Dt]=n}else Tr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),t=!1}else a=zf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ni(n),n):(ni(n),null);if((n.flags&128)!==0)throw Error(r(558))}return Qe(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=ms(n),s!==null&&s.dehydrated!==null){if(t===null){if(!u)throw Error(r(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(r(317));u[Dt]=n}else Tr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),u=!1}else u=zf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(ni(n),n):(ni(n),null)}return ni(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,u=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(u=s.alternate.memoizedState.cachePool.pool),f=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(f=s.memoizedState.cachePool.pool),f!==u&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Du(n,n.updateQueue),Qe(n),null);case 4:return A(),t===null&&rd(n.stateNode.containerInfo),n.flags|=67108864,Qe(n),null;case 10:return fa(n.type),Qe(n),null;case 19:if(Zf(n),s=n.memoizedState,s===null)return Qe(n),null;if(u=(n.flags&128)!==0,f=s.rendering,f===null)if(u)Wo(s,!1);else{if(rn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=mu(t),f!==null){for(n.flags|=128,Wo(s,!1),t=f.updateQueue,n.updateQueue=t,Du(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)_g(a,t),a=a.sibling;return Vo(n,wn.current&1|2),ve&&ua(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&X()>Vu&&(n.flags|=128,u=!0,Wo(s,!1),n.lanes=4194304)}else{if(!u)if(t=mu(f),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,Du(n,t),Wo(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!f.alternate&&!ve)return Qe(n),null}else 2*X()-s.renderingStartTime>Vu&&a!==536870912&&(n.flags|=128,u=!0,Wo(s,!1),n.lanes=4194304);s.isBackwards?(f.sibling=n.child,n.child=f):(t=s.last,t!==null?t.sibling=f:n.child=f,s.last=f)}if(s.tail!==null){t=s.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=X(),t.sibling=null,f=wn.current,f=u?f&1|2:f&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||ve?Vo(n,f):(a=f,re(Cn,n),re(wn,a),Pn===null&&(Pn=n)),ve&&ua(n,s.treeForkCount),t}return Qe(n),null;case 22:case 23:return ni(n),Wf(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(Qe(n),n.subtreeFlags&6&&(n.flags|=8192)):Qe(n),a=n.updateQueue,a!==null&&Du(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&Ot(wr),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),fa(fn),Qe(n),null;case 25:return null;case 30:return n.flags|=33554432,Qe(n),null}throw Error(r(156,n.tag))}function uM(t,n){switch(Lf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return fa(fn),A(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return mt(n),null;case 31:if(n.memoizedState!==null){if(ni(n),n.alternate===null)throw Error(r(340));Tr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ni(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Tr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Zf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return A(),null;case 10:return fa(n.type),null;case 22:case 23:return ni(n),Wf(),t!==null&&Ot(wr),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return fa(fn),null;case 25:return null;default:return null}}function Yv(t,n){switch(Lf(n),n.tag){case 3:fa(fn),A();break;case 26:case 27:case 5:mt(n);break;case 4:A();break;case 31:n.memoizedState!==null&&ni(n);break;case 13:ni(n);break;case 19:Zf(n);break;case 10:fa(n.type);break;case 22:case 23:ni(n),Wf(),t!==null&&Ot(wr);break;case 24:fa(fn)}}function jo(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var u=s.next;a=u;do{if((a.tag&t)===t){s=void 0;var f=a.create,_=a.inst;s=f(),_.destroy=s}a=a.next}while(a!==u)}}catch(b){Be(n,n.return,b)}}function qa(t,n,a){try{var s=n.updateQueue,u=s!==null?s.lastEffect:null;if(u!==null){var f=u.next;s=f;do{if((s.tag&t)===t){var _=s.inst,b=_.destroy;if(b!==void 0){_.destroy=void 0,u=n;var L=a,K=b;try{K()}catch(st){Be(u,L,st)}}}s=s.next}while(s!==f)}}catch(st){Be(n,n.return,st)}}function Wv(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{Pg(n,a)}catch(s){Be(t,t.return,s)}}}function jv(t,n,a){a.props=Or(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){Be(t,n,s)}}function Gi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var u=t.stateNode,f=sa(t.memoizedProps,u);(u.ref===null||u.ref.name!==f)&&(u.ref=e_(f)),s=u.ref;break;case 7:if(t.stateNode===null){var _=new oi(t);p(t.child,!1,$M,_,void 0,void 0),t.stateNode=_}s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(b){Be(t,n,b)}}function Dn(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(u){Be(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Be(t,n,u)}else a.current=null}function Uu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)o_(t.stateNode,n[a])}function Zv(t){for(var n=t.return;n!==null&&(Ah(n)&&o_(t.stateNode,n.stateNode),!bh(n));)n=n.return}function Zo(t){for(var n=t.return;n!==null&&(Ah(n)&&tE(t.stateNode,n.stateNode),!bh(n));)n=n.return}function bh(t){return t.tag===5||t.tag===3||t.tag===27}function Ah(t){return t&&t.tag===7&&t.stateNode!==null}function Rh(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(u){Be(t,t.return,u)}}function Ch(t,n,a){try{var s=t.stateNode;zM(s,t.type,a,n),s[qt]=n}catch(u){Be(t,t.return,u)}}function Kv(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Ja(t.type)||t.tag===4}function wh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Kv(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Ja(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Dh(t,n,a,s){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Bi)),Uu(t,s),De=!0;else if(u!==4&&(u===27&&(Uu(t,s),s=null,Ja(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(Dh(t,n,a,s),t=t.sibling;t!==null;)Dh(t,n,a,s),t=t.sibling}function Nu(t,n,a,s){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?a.insertBefore(u,n):a.appendChild(u),Uu(t,s),De=!0;else if(u!==4&&(u===27&&(Uu(t,s),s=null,Ja(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Nu(t,n,a,s),t=t.sibling;t!==null;)Nu(t,n,a,s),t=t.sibling}function Qv(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Un(n,s,a),n[Dt]=t,n[qt]=a}catch(f){Be(t,t.return,f)}}var Lu=!1,ii=null;function Jv(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Lu=!0)}var Vi=null;function $v(){var t=Vi;return Vi=null,t}var Wn=0;function Es(t,n,a,s,u){return Wn=0,t0(t.child,n,a,s,u)}function t0(t,n,a,s,u){for(var f=!1;t!==null;){if(t.tag===5){var _=t.stateNode;if(s!==null){var b=dd(_);s.push(b),b.view&&(f=!0)}else f||dd(_).view&&(f=!0);Lu=!0,$0(_,Wn===0?n:n+"_"+Wn,a),Wn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||t0(t.child,n,a,s,u)&&(f=!0));t=t.sibling}return f}function Xi(t,n){for(;t!==null;)t.tag===5?t_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Xi(t.child,n)),t=t.sibling}function Ou(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Ou(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=oa(n.default,n.share),n!=="none"&&(Es(t,a,n,null,!1)||Xi(t.child,!1))}t=t.sibling}}function Uh(t,n){if(t.tag===30){var a=t.stateNode,s=t.memoizedProps,u=sa(s,a),f=oa(s.default,a.paired?s.share:s.enter);f!=="none"?Es(t,u,f,null,!1)?(Ou(t),a.paired||n||Us(t,s.onEnter)):Xi(t.child,!1):Ou(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Uh(t,n),t=t.sibling;else Ou(t)}function Nh(t){if(ii!==null&&ii.size!==0){var n=ii;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var u=n.get(s);if(u!==void 0){var f=oa(a.default,a.share);if(f!=="none"&&(Es(t,s,f,null,!1)?(f=t.stateNode,u.paired=f,f.paired=u,Us(t,a.onShare)):Xi(t.child,!1)),n.delete(s),n.size===0)break}}}Nh(t)}t=t.sibling}}}function Lh(t){if(t.tag===30){var n=t.memoizedProps,a=sa(n,t.stateNode),s=ii!==null?ii.get(a):void 0,u=oa(n.default,s!==void 0?n.share:n.exit);u!=="none"&&(Es(t,a,u,null,!1)?s!==void 0?(u=t.stateNode,s.paired=u,u.paired=s,ii.delete(a),Us(t,n.onShare)):Us(t,n.onExit):Xi(t.child,!1)),ii!==null&&Nh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Lh(t),t=t.sibling;else ii!==null&&Nh(t)}function e0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=sa(n,t.stateNode);n=oa(n.default,n.update),t.flags&=-5,n!=="none"&&Es(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&e0(t);t=t.sibling}}function Oh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Xi(t.child,!1))}Oh(t)}t=t.sibling}}function zu(t){if(t.tag===30)t.stateNode.paired=null,Xi(t.child,!1),Oh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)zu(t),t=t.sibling;else Oh(t)}function n0(t){for(t=t.child;t!==null;)t.tag===30?Xi(t.child,!1):(t.subtreeFlags&33554432)!==0&&n0(t),t=t.sibling}function zh(t,n,a,s,u,f,_){for(var b=!1;n!==null;){if(n.tag===5){var L=n.stateNode;if(f!==null&&Wn<f.length){var K=f[Wn],st=dd(L);(K.view||st.view)&&(b=!0);var gt;if(gt=(t.flags&4)===0)if(st.clip)gt=!0;else{gt=K.rect;var W=st.rect;gt=gt.y!==W.y||gt.x!==W.x||gt.height!==W.height||gt.width!==W.width}gt&&(t.flags|=4),st.abs?st=!K.abs:(K=K.rect,st=st.rect,st=K.height!==st.height||K.width!==st.width),st&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&$0(L,Wn===0?a:a+"_"+Wn,u),b&&(t.flags&4)!==0||(Vi===null&&(Vi=[]),Vi.push(L,Wn===0?s:s+"_"+Wn,n.memoizedProps)),Wn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&_?t.flags|=n.flags&32:zh(t,n.child,a,s,u,f,_)&&(b=!0));n=n.sibling}return b}function i0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,s=t.stateNode,u=sa(a,s),f=oa(a.default,a.update),_;_=t.memoizedState,t.memoizedState=null,s=t;var b=t.child;Wn=0,u=zh(s,b,u,u,f,_,!1),(t.flags&4)!==0&&u&&Us(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&i0(t);t=t.sibling}}var En=!1,Pe=!1,ki=!1,Ph=!1,a0=typeof WeakSet=="function"?WeakSet:Set,Tn=null,qi=!1,Ko=!1,Pu=!1,Ih=!1;function cM(t,n,a){if(t=t.containerInfo,ld=Gs,t=lg(t),Ef(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var u=s.getSelection&&s.getSelection();if(u&&u.rangeCount!==0){s=u.anchorNode;var f=u.anchorOffset,_=u.focusNode;u=u.focusOffset;try{s.nodeType,_.nodeType}catch{s=null;break t}var b=0,L=-1,K=-1,st=0,gt=0,W=t,at=null;e:for(;;){for(var Lt;W!==s||f!==0&&W.nodeType!==3||(L=b+f),W!==_||u!==0&&W.nodeType!==3||(K=b+u),W.nodeType===3&&(b+=W.nodeValue.length),(Lt=W.firstChild)!==null;)at=W,W=Lt;for(;;){if(W===t)break e;if(at===s&&++st===f&&(L=b),at===_&&++gt===u&&(K=b),(Lt=W.nextSibling)!==null)break;W=at,at=W.parentNode}W=Lt}s=L===-1||K===-1?null:{start:L,end:K}}else s=null}s=s||{start:0,end:0}}else s=null;for(ud={focusedElem:t,selectionRange:s},Gs=!1,a=(a&335544064)===a,Tn=n,n=a?9270:1024;Tn!==null;){if(t=Tn,a&&(s=t.deletions,s!==null))for(f=0;f<s.length;f++)a&&Lh(s[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&Jv(t),Iu(a);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&Lh(s),Iu(a);continue}else if(s!==null&&s.memoizedState!==null){a&&Jv(t),Iu(a);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,Tn=s):(a&&e0(t),Iu(a))}}ii=null}function Iu(t){for(;Tn!==null;){var n=Tn,a=t,s=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&s!==null){a=void 0,u=s.memoizedProps,s=s.memoizedState;var f=n.stateNode;try{var _=Or(n.type,u);a=f.getSnapshotBeforeUpdate(_,s),f.__reactInternalSnapshotBeforeUpdate=a}catch(b){Be(n,n.return,b)}}break;case 3:if((u&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)gd(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":gd(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=sa(s.memoizedProps,s.stateNode),u=n.memoizedProps,u=oa(u.default,u.update),u!=="none"&&Es(s,a,u,s.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,Tn=s;break}Tn=n.return}}function r0(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:Yi(t,a),s&4&&jo(5,a);break;case 1:if(Yi(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(_){Be(a,a.return,_)}else{var u=Or(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(_){Be(a,a.return,_)}}s&64&&Wv(a),s&512&&Gi(a,a.return);break;case 3:if(Yi(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Pg(t,n)}catch(_){Be(a,a.return,_)}}break;case 27:n===null&&s&4&&Qv(a);case 26:case 5:Yi(t,a),n===null&&s&4&&Rh(a),s&512&&Gi(a,a.return);break;case 12:Yi(t,a);break;case 31:Yi(t,a),s&4&&u0(t,a);break;case 13:Yi(t,a),s&4&&c0(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=MM.bind(null,a),iE(t,a))));break;case 22:if(s=a.memoizedState!==null||En,!s){var f=n!==null&&n.memoizedState!==null||Pe;n=En,u=Pe,En=s,(Pe=f)&&!u?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),Ci(t,a,s)):Yi(t,a),En=n,Pe=u}break;case 30:Yi(t,a),s&512&&Gi(a,a.return);break;case 7:s&512&&Gi(a,a.return);default:Yi(t,a)}}function Bh(t,n){for(t=t.child;t!==null;)s0(t,n),t=t.sibling}function s0(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var u=t.stateNode,f=t.memoizedProps.style,_=f!=null&&f.hasOwnProperty("display")?f.display:null;u.style.display=_==null||typeof _=="boolean"?"":(""+_).trim()}}catch(L){Be(t,t.return,L)}Fh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,De=!0}catch(L){Be(t,t.return,L)}break;case 18:try{var b=t.stateNode;n?J0(b,!0):J0(t.stateNode,!1)}catch(L){Be(t,t.return,L)}break;case 22:case 23:t.memoizedState===null&&Bh(t,n);break;default:Bh(t,n)}}function Fh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,s=n;switch(a.tag){case 4:s0(a,s);break t;case 22:a.memoizedState===null&&Fh(a,s);break t;default:Fh(a,s)}}t=t.sibling}}function o0(t){var n=t.alternate;n!==null&&(t.alternate=null,o0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&ee(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var $e=null,jn=!1;function Ai(t,n,a){for(a=a.child;a!==null;)l0(t,n,a),a=a.sibling}function l0(t,n,a){if(tn&&typeof tn.onCommitFiberUnmount=="function")try{tn.onCommitFiberUnmount(Te,a)}catch{}switch(a.tag){case 26:Pe||Dn(a,n),Ai(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Pe&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Pe||Dn(a,n),Zo(a);var s=$e,u=jn;Ja(a.type)&&($e=a.stateNode,jn=!1),Ai(t,n,a),h_(a.stateNode,a.type,a.memoizedProps),$e=s,jn=u;break;case 5:Pe||Dn(a,n),Zo(a);case 6:if(a.tag===6&&Zo(a),s=$e,u=jn,$e=null,Ai(t,n,a),$e=s,jn=u,$e!==null)if(jn)try{($e.nodeType===9?$e.body:$e.nodeName==="HTML"?$e.ownerDocument.body:$e).removeChild(a.stateNode),De=!0}catch(f){Be(a,n,f)}else try{$e.removeChild(a.stateNode),De=!0}catch(f){Be(a,n,f)}break;case 18:$e!==null&&(jn?(t=$e,Q0(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Vs(t)):Q0($e,a.stateNode));break;case 4:s=$e,u=jn,$e=a.stateNode.containerInfo,jn=!0,Ai(t,n,a),$e=s,jn=u;break;case 0:case 11:case 14:case 15:qa(2,a,n),Pe||qa(4,a,n),Ai(t,n,a);break;case 1:Pe||(Dn(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&jv(a,n,s)),Ai(t,n,a);break;case 21:Ai(t,n,a);break;case 22:Pe=(s=Pe)||a.memoizedState!==null,Ai(t,n,a),Pe=s;break;case 30:Dn(a,n),Ai(t,n,a);break;case 7:Pe||Dn(a,n),Ai(t,n,a);break;default:Ai(t,n,a)}}function u0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Vs(t)}catch(a){Be(n,n.return,a)}}}function c0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Vs(t)}catch(a){Be(n,n.return,a)}}function fM(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new a0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new a0),n;default:throw Error(r(435,t.tag))}}function Bu(t,n){var a=fM(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var u=EM.bind(null,t,s);s.then(u,u)}})}function Vn(t,n,a){var s=n.deletions;if(s!==null)for(var u=0;u<s.length;u++){var f=s[u],_=t,b=n,L=b;t:for(;L!==null;){switch(L.tag){case 27:if(Ja(L.type)){$e=L.stateNode,jn=!1;break t}break;case 5:$e=L.stateNode,jn=!1;break t;case 3:case 4:$e=L.stateNode.containerInfo,jn=!0;break t}L=L.return}if($e===null)throw Error(r(160));l0(_,b,f),$e=null,jn=!1,_=f.alternate,_!==null&&(_.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)f0(n,t,a),n=n.sibling}var Ri=null;function f0(t,n,a){var s=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var f=0;f<s.length;f++){var _=s[f];_.ref.impl=_.nextImpl}Vn(n,t,a),Xn(t),u&4&&(qa(3,t,t.return),jo(3,t),qa(5,t,t.return));break;case 1:Vn(n,t,a),Xn(t),u&512&&(Pe||s===null||Dn(s,s.return)),u&64&&En&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Ri,Vn(n,t,a),Xn(t),u&512&&(Pe||s===null||Dn(s,s.return)),u&4)if(u=s!==null?s.memoizedState:null,a=t.memoizedState,s===null)if(a===null)if(t.stateNode===null)if(En)t.stateNode=j0(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,u=f.ownerDocument||f;e:switch(n){case"title":s=u.getElementsByTagName("title")[0],(!s||s[Ne]||s[Dt]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=u.createElement(n),u.head.insertBefore(s,u.querySelector("head > title"))),Un(s,n,a),s[Dt]=t,we(s),n=s;break t;case"link":if(f=__("link","href",u).get(n+(a.href||""))){for(_=0;_<f.length;_++)if(s=f[_],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(_,1);break e}}s=u.createElement(n),Un(s,n,a),u.head.appendChild(s);break;case"meta":if(f=__("meta","content",u).get(n+(a.content||""))){for(_=0;_<f.length;_++)if(s=f[_],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(_,1);break e}}s=u.createElement(n),Un(s,n,a),u.head.appendChild(s);break;default:throw Error(r(468,n))}s[Dt]=t,we(s),n=s}t.stateNode=n}else En||Ed(f,t.type,t.stateNode);else t.stateNode=v_(f,a,t.memoizedProps);else u!==a?(u===null?(n=s.stateNode,n===null||Pe||n.parentNode.removeChild(n)):u.count--,a===null?En||Ed(f,t.type,t.stateNode):v_(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Ch(t,t.memoizedProps,s.memoizedProps);break;case 27:Vn(n,t,a),Xn(t),u&512&&(Pe||s===null||Dn(s,s.return)),s!==null&&u&4&&Ch(t,t.memoizedProps,s.memoizedProps);break;case 5:if(f=ki,ki=!1,Vn(n,t,a),ki=f,Xn(t),u&512&&(Pe||s===null||Dn(s,s.return)),t.flags&32){n=t.stateNode;try{rs(n,""),De=!0}catch(st){Be(t,t.return,st)}}u&4&&t.stateNode!=null&&(n=t.memoizedProps,Ch(t,n,s!==null?s.memoizedProps:n)),u&1024&&(Ph=!0);break;case 6:if(Vn(n,t,a),Xn(t),u&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,De=!0}catch(st){Be(t,t.return,st)}}break;case 3:if(De=!1,$u=null,f=Ri,Ri=rl(n.containerInfo),Vn(n,t,a),Ri=f,Xn(t),u&4&&s!==null&&s.memoizedState.isDehydrated)try{Vs(n.containerInfo)}catch(st){Be(t,t.return,st)}Ph&&(Ph=!1,h0(t)),De=!1;break;case 4:u=ki,ki=En,s=Nm(),f=Ri,Ri=rl(t.stateNode.containerInfo),Vn(n,t,a),Xn(t),Ri=f,De&&Ko&&(Pu=!0),De=s,ki=u;break;case 12:Vn(n,t,a),Xn(t);break;case 31:Vn(n,t,a),Xn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Bu(t,n)));break;case 13:Vn(n,t,a),Xn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Gu=X()),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Bu(t,n)));break;case 22:f=t.memoizedState!==null,_=s!==null&&s.memoizedState!==null;var b=En,L=Pe,K=ki;En=b||f,ki=K||f,Pe=L||_,Vn(n,t,a),Pe=L,ki=K,En=b,Xn(t),u&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||s===null||_||En||Pe||(n=_||Pe,a=En,s=Pe,En=f||En,Pe=n,Ya(t,2),En=a,Pe=s),!f&&ki||Bh(t,f)),u&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Bu(t,a))));break;case 19:Vn(n,t,a),Xn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Bu(t,n)));break;case 30:u&512&&(Pe||s===null||Dn(s,s.return)),u=Nm(),f=Ko,_=(a&335544064)===a,b=t.memoizedProps,Ko=_&&oa(b.default,b.update)!=="none",Vn(n,t,a),Xn(t),_&&s!==null&&De&&(t.flags|=4),Ko=f,De=u;break;case 21:break;case 7:u&512&&(Pe||s===null||Dn(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:Vn(n,t,a),Xn(t)}}function Xn(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(Kv(s)){a=s;break}s=s.return}s=null;for(var u=t.return;u!==null;){if(Ah(u)){var f=u.stateNode;s===null?s=[f]:s.push(f)}if(bh(u))break;u=u.return}var _=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var b=a.stateNode,L=wh(t);Nu(t,L,b,_);break;case 5:var K=a.stateNode;a.flags&32&&(rs(K,""),a.flags&=-33);var st=wh(t);Nu(t,st,K,_);break;case 3:case 4:var gt=a.stateNode.containerInfo,W=wh(t);Dh(t,W,gt,_);break;default:throw Error(r(161))}}catch(at){Be(t,t.return,at)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function h0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;h0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Gs=!0,n.reset(),Gs=!1),t=t.sibling}}function Ts(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)d0(n,t),n=n.sibling;else i0(n)}function d0(t,n){var a=t.alternate;if(a===null)Uh(t,!1);else switch(t.tag){case 3:if(Ih=qi=!1,$v(),Ts(n,t),!qi&&!Pu){if(t=Vi,t!==null)for(var s=0;s<t.length;s+=3){a=t[s];var u=t[s+1];t_(a,t[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Ih=!0}Vi=null;break;case 5:Ts(n,t);break;case 4:s=qi,qi=!1,Ts(n,t),qi&&(Pu=!0),qi=s;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?Uh(t,!1):Ts(n,t));break;case 30:s=qi,u=$v(),qi=!1,Ts(n,t),qi&&(t.flags|=4);var f=t.memoizedProps,_=t.stateNode;n=sa(f,_),_=sa(a.memoizedProps,_);var b=oa(f.default,f.update);b==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,Wn=0,n=zh(t,a,n,_,b,f,!0),Wn!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Us(t,t.memoizedProps.onUpdate),Vi=u):u!==null&&(u.push.apply(u,Vi),Vi=u),qi=(t.flags&32)!==0?!0:s;break;default:Ts(n,t)}}function Yi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)r0(t,n.alternate,n),n=n.sibling}function Ya(t,n){for(t=t.child;t!==null;){var a=t,s=n;switch(a.tag){case 0:case 11:case 14:case 15:qa(4,a,a.return),Ya(a,s);break;case 1:Dn(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&jv(a,a.return,u),Ya(a,s);break;case 27:(s&2)!==0&&h_(a.stateNode,a.type,a.memoizedProps);case 5:Dn(a,a.return),a.tag!==5&&a.tag!==27||Zo(a),Ya(a,s);break;case 6:Zo(a);break;case 26:Dn(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Pe||u.parentNode.removeChild(u),Ya(a,s);break;case 22:a.memoizedState===null&&Ya(a,s);break;case 30:Dn(a,a.return),Ya(a,s);break;case 7:Dn(a,a.return);default:Ya(a,s)}t=t.sibling}}function Ci(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,u=t,f=n,_=f.flags,b=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:Ci(u,f,a),jo(4,f);break;case 1:if(Ci(u,f,a),s=f,u=s.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(st){Be(s,s.return,st)}if(s=f,u=s.updateQueue,u!==null){var L=s.stateNode;try{var K=u.shared.hiddenCallbacks;if(K!==null)for(u.shared.hiddenCallbacks=null,u=0;u<K.length;u++)zg(K[u],L)}catch(st){Be(s,s.return,st)}}b&&_&64&&Wv(f),Gi(f,f.return);break;case 27:(a&2)!==0&&Qv(f);case 5:f.tag!==5&&f.tag!==27||Zv(f),Ci(u,f,a),b&&s===null&&_&4&&Rh(f),Gi(f,f.return);break;case 6:Zv(f);break;case 26:L=f.stateNode,f.memoizedState!==null||L===null||En||Ed(rl(L.ownerDocument),f.type,L),Ci(u,f,a),b&&s===null&&_&4&&Rh(f),Gi(f,f.return);break;case 12:Ci(u,f,a);break;case 31:Ci(u,f,a),b&&_&4&&u0(u,f);break;case 13:Ci(u,f,a),b&&_&4&&c0(u,f);break;case 22:f.memoizedState===null&&Ci(u,f,a),Gi(f,f.return);break;case 30:Ci(u,f,a),Gi(f,f.return);break;case 7:Gi(f,f.return);default:Ci(u,f,a)}n=n.sibling}}function Hh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&zo(a))}function Gh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&zo(t))}function xi(t,n,a,s){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)p0(t,n,a,s),n=n.sibling;else u&&n0(n)}function p0(t,n,a,s){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&zu(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:xi(t,n,a,s),f&2048&&jo(9,n);break;case 1:xi(t,n,a,s);break;case 3:xi(t,n,a,s),u&&Ih&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&zo(f)));break;case 12:if(f&2048){xi(t,n,a,s),f=n.stateNode;try{var _=n.memoizedProps,b=_.id,L=_.onPostCommit;typeof L=="function"&&L(b,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(K){Be(n,n.return,K)}}else xi(t,n,a,s);break;case 31:xi(t,n,a,s);break;case 13:xi(t,n,a,s);break;case 23:break;case 22:_=n.stateNode,b=n.alternate,n.memoizedState!==null?(u&&b!==null&&b.memoizedState===null&&zu(b),_._visibility&2?xi(t,n,a,s):Qo(t,n)):(u&&b!==null&&b.memoizedState!==null&&zu(n),_._visibility&2?xi(t,n,a,s):(_._visibility|=2,bs(t,n,a,s,(n.subtreeFlags&10256)!==0||!1))),f&2048&&Hh(b,n);break;case 24:xi(t,n,a,s),f&2048&&Gh(n.alternate,n);break;case 30:u&&(f=n.alternate,f!==null&&(Xi(f.child,!0),Xi(n.child,!0))),xi(t,n,a,s);break;default:xi(t,n,a,s)}}function bs(t,n,a,s,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,_=n,b=a,L=s,K=_.flags;switch(_.tag){case 0:case 11:case 15:bs(f,_,b,L,u),jo(8,_);break;case 23:break;case 22:var st=_.stateNode;_.memoizedState!==null?st._visibility&2?bs(f,_,b,L,u):Qo(f,_):(st._visibility|=2,bs(f,_,b,L,u)),u&&K&2048&&Hh(_.alternate,_);break;case 24:bs(f,_,b,L,u),u&&K&2048&&Gh(_.alternate,_);break;default:bs(f,_,b,L,u)}n=n.sibling}}function Qo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,u=s.flags;switch(s.tag){case 22:Qo(a,s),u&2048&&Hh(s.alternate,s);break;case 24:Qo(a,s),u&2048&&Gh(s.alternate,s);break;default:Qo(a,s)}n=n.sibling}}var zr=8192;function Pr(t,n,a){if(t.subtreeFlags&zr)for(t=t.child;t!==null;)m0(t,n,a),t=t.sibling}function m0(t,n,a){switch(t.tag){case 26:Pr(t,n,a),t.flags&zr&&(t.memoizedState!==null?vE(a,Ri,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&M_(a,t)));break;case 5:Pr(t,n,a),t.flags&zr&&(t=t.stateNode,(n&335544128)===n&&M_(a,t));break;case 3:case 4:var s=Ri;Ri=rl(t.stateNode.containerInfo),Pr(t,n,a),Ri=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=zr,zr=16777216,Pr(t,n,a),zr=s):Pr(t,n,a));break;case 30:if((t.flags&zr)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var u=t.stateNode;u.paired=null,ii===null&&(ii=new Map),ii.set(s,u)}Pr(t,n,a);break;default:Pr(t,n,a)}}function g0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Jo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Tn=s,_0(s,t)}g0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)v0(t),t=t.sibling}function v0(t){switch(t.tag){case 0:case 11:case 15:Jo(t),t.flags&2048&&qa(9,t,t.return);break;case 3:Jo(t);break;case 12:Jo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Fu(t)):Jo(t);break;default:Jo(t)}}function Fu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Tn=s,_0(s,t)}g0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:qa(8,n,n.return),Fu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Fu(n));break;default:Fu(n)}t=t.sibling}}function _0(t,n){for(;Tn!==null;){var a=Tn;switch(a.tag){case 0:case 11:case 15:qa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:zo(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,Tn=s;else t:for(a=t;Tn!==null;){s=Tn;var u=s.sibling,f=s.return;if(o0(s),s===a){Tn=null;break t}if(u!==null){u.return=f,Tn=u;break t}Tn=f}}}var hM={getCacheForType:function(t){var n=Rn(fn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Rn(fn).controller.signal}},dM=typeof WeakMap=="function"?WeakMap:Map,Oe=0,We=null,Me=null,be=0,Ie=0,ai=null,Wa=!1,As=!1,Vh=!1,ga=0,rn=0,ja=0,Ir=0,Hu=0,ri=0,Rs=0,$o=null,Zn=null,Xh=!1,Gu=0,y0=0,Vu=1/0,Xu=null,Za=null,en=0,wi=null,Br=null,Wi=0,kh=0,qh=null,x0=null,Cs=null,ws=null,Ds=null,tl=0,ku=null;function si(){return(Oe&2)!==0&&be!==0?be&-be:vt.T!==null?ed():bt()}function S0(){if(ri===0)if((be&536870912)===0||ve){var t=ia;ia<<=1,(ia&3932160)===0&&(ia=262144),ri=t}else ri=536870912;return t=Cn.current,t!==null&&(t.flags|=32),ri}function Us(t,n){if(n!=null){var a=t.stateNode,s=a.ref;s===null&&(s=a.ref=e_(sa(t.memoizedProps,a))),ws===null&&(ws=[]),ws.push(n.bind(null,s))}}function Kn(t,n,a){(t===We&&(Ie===2||Ie===9)||t.cancelPendingCommit!==null)&&(Ns(t,0),Ka(t,be,ri,!1)),yr(t,a),((Oe&2)===0||t!==We)&&(t===We&&((Oe&2)===0&&(Ir|=a),rn===4&&Ka(t,be,ri,!1)),ji(t))}function M0(t,n,a){if((Oe&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Da(t,n),u=s?gM(t,n):Wh(t,n,!0),f=s;do{if(u===0){As&&!s&&Ka(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!pM(a)){u=Wh(t,n,!1),f=!1;continue}if(u===2){if(f=n,t.errorRecoveryDisabledLanes&f)var _=0;else _=t.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){n=_;t:{var b=t;u=$o;var L=b.current.memoizedState.isDehydrated;if(L&&(Ns(b,_).flags|=256),_=Wh(b,_,!1),_!==2&&_!==6){if(Vh&&!L){b.errorRecoveryDisabledLanes|=f,Ir|=f,u=4;break t}f=Zn,Zn=u,f!==null&&(Zn===null?Zn=f:Zn.push.apply(Zn,f))}u=_}if(f=!1,u!==2)continue}}if(u===1){Ns(t,0),Ka(t,n,0,!0);break}t:{switch(s=t,f=u,f){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Ka(s,n,ri,!Wa);break t;case 2:Zn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(u=Gu+300-X(),10<u)){if(Ka(s,n,ri,!Wa),_r(s,0,!0)!==0)break t;Wi=n,s.timeoutHandle=hd(E0.bind(null,s,a,Zn,Xu,Xh,n,ri,Ir,Rs,Wa,f,"Throttled",-0,0),u);break t}E0(s,a,Zn,Xu,Xh,n,ri,Ir,Rs,Wa,f,null,-0,0)}}break}while(!0);ji(t)}function E0(t,n,a,s,u,f,_,b,L,K,st,gt,W,at){t.timeoutHandle=-1;var Lt=n.subtreeFlags,Yt=(f&335544064)===f;if(gt=null,(Yt||Lt&8192||(Lt&16785408)===16785408)&&(gt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Bi},ii=null,m0(n,f,gt),Yt&&(Lt=gt,Yt=t.containerInfo,Yt=(Yt.nodeType===9?Yt:Yt.ownerDocument).__reactViewTransition,Yt!=null&&(Lt.count++,Lt.waitingForViewTransition=!0,Lt=ll.bind(Lt),Yt.finished.then(Lt,Lt))),Lt=(f&62914560)===f?Gu-X():(f&4194048)===f?y0-X():0,Lt=_E(gt,Lt),Lt!==null)){Wi=f,t.cancelPendingCommit=Lt(U0.bind(null,t,n,f,a,s,u,_,b,L,K,st,gt,null,W,at)),Ka(t,f,_,!K);return}U0(t,n,f,a,s,u,_,b,L,K,st,gt)}function pM(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var u=a[s],f=u.getSnapshot;u=u.value;try{if(!ei(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ka(t,n,a,s){n=Gl(t,n),n&=~Hu,n&=~Ir,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var u=n;0<u;){var f=31-On(u),_=1<<f;s[f]=-1,u&=~_}a!==0&&R(t,a,n)}function qu(){return(Oe&6)===0?(el(0),!1):!0}function Yh(){if(Me!==null){if(Ie===0)var t=Me.return;else t=Me,ca=br=null,th(t),_s=null,Bo=0,t=Me;for(;t!==null;)Yv(t.alternate,t),t=t.return;Me=null}}function Ns(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,BM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Wi=0,Yh(),We=t,Me=a=la(t.current,null),be=n,Ie=0,ai=null,Wa=!1,As=Da(t,n),Vh=!1,Rs=ri=Hu=Ir=ja=rn=0,Zn=$o=null,Xh=!1,ga=Gl(t,n),$l(),a}function T0(t,n){he=null,vt.H=Tu,n===vs||n===cu?(n=Ug(),Ie=3):n===Gf?(n=Ug(),Ie=4):Ie=n===mh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ai=n,Me===null&&(rn=1,bu(t,gi(n,t.current)))}function b0(){var t=Cn.current;return t===null?!0:(be&4194048)===be?Pn===null:(be&62914560)===be||(be&536870912)!==0?t===Pn:!1}function A0(){var t=vt.H;return vt.H=Tu,t===null?Tu:t}function R0(){var t=vt.A;return vt.A=hM,t}function Yu(){rn=4,Wa||(be&4194048)!==be&&Cn.current!==null||(As=!0),(ja&134217727)===0&&(Ir&134217727)===0||We===null||Ka(We,be,ri,!1)}function Wh(t,n,a){var s=Oe;Oe|=2;var u=A0(),f=R0();(We!==t||be!==n)&&(Xu=null,Ns(t,n)),n=!1;var _=rn;t:do try{if(Ie!==0&&Me!==null){var b=Me,L=ai;switch(Ie){case 8:Yh(),_=6;break t;case 3:case 2:case 9:case 6:Cn.current===null&&(n=!0);var K=Ie;if(Ie=0,ai=null,Ls(t,b,L,K),a&&As){_=0;break t}break;default:K=Ie,Ie=0,ai=null,Ls(t,b,L,K)}}mM(),_=rn;break}catch(st){T0(t,st)}while(!0);return n&&t.shellSuspendCounter++,ca=br=null,Oe=s,vt.H=u,vt.A=f,Me===null&&(We=null,be=0,$l()),_}function mM(){for(;Me!==null;)C0(Me)}function gM(t,n){var a=Oe;Oe|=2;var s=A0(),u=R0();We!==t||be!==n?(Xu=null,Vu=X()+500,Ns(t,n)):As=Da(t,n);t:do try{if(Ie!==0&&Me!==null){n=Me;var f=ai;e:switch(Ie){case 1:Ie=0,ai=null,Ls(t,n,f,1);break;case 2:case 9:if(wg(f)){Ie=0,ai=null,w0(n);break}n=function(){Ie!==2&&Ie!==9||We!==t||(Ie=7),ji(t)},f.then(n,n);break t;case 3:Ie=7;break t;case 4:Ie=5;break t;case 7:wg(f)?(Ie=0,ai=null,w0(n)):(Ie=0,ai=null,Ls(t,n,f,7));break;case 5:var _=null;switch(Me.tag){case 26:_=Me.memoizedState;case 5:case 27:var b=Me;if(_?x_(_):b.stateNode.complete){Ie=0,ai=null;var L=b.sibling;if(L!==null)Me=L;else{var K=b.return;K!==null?(Me=K,Wu(K)):Me=null}break e}}Ie=0,ai=null,Ls(t,n,f,5);break;case 6:Ie=0,ai=null,Ls(t,n,f,6);break;case 8:Yh(),rn=6;break t;default:throw Error(r(462))}}vM();break}catch(st){T0(t,st)}while(!0);return ca=br=null,vt.H=s,vt.A=u,Oe=a,Me!==null?0:(We=null,be=0,$l(),rn)}function vM(){for(;Me!==null&&!Pt();)C0(Me)}function C0(t){var n=kv(t.alternate,t,ga);t.memoizedProps=t.pendingProps,n===null?Wu(t):Me=n}function w0(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=Iv(a,n,n.pendingProps,n.type,void 0,be);break;case 11:n=Iv(a,n,n.pendingProps,n.type.render,n.ref,be);break;case 5:th(n);var s=n;s===Mn&&(ve?(ru(s),s.tag===5&&s.stateNode!=null&&(Ke=s.stateNode)):(ru(s),ve=!0));default:Yv(a,n),n=Me=_g(n,ga),n=kv(a,n,ga)}t.memoizedProps=t.pendingProps,n===null?Wu(t):Me=n}function Ls(t,n,a,s){ca=br=null,th(n),_s=null,Bo=0;var u=n.return;try{if(aM(t,u,n,a,be)){rn=1,bu(t,gi(a,t.current)),Me=null;return}}catch(f){if(u!==null)throw Me=u,f;rn=1,bu(t,gi(a,t.current)),Me=null;return}n.flags&32768?(ve||s===1?t=!0:As||(be&536870912)!==0?t=!1:(Wa=t=!0,(s===2||s===9||s===3||s===6)&&(s=Cn.current,s!==null&&s.tag===13&&(s.flags|=16384))),D0(n,t)):Wu(n)}function Wu(t){var n=t;do{if((n.flags&32768)!==0){D0(n,Wa);return}t=n.return;var a=lM(n.alternate,n,ga);if(a!==null){Me=a;return}if(n=n.sibling,n!==null){Me=n;return}Me=n=t}while(n!==null);rn===0&&(rn=5)}function D0(t,n){do{var a=uM(t.alternate,t);if(a!==null){a.flags&=32767,Me=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Me=t;return}Me=t=a}while(t!==null);rn=6,Me=null}function U0(t,n,a,s,u,f,_,b,L,K,st,gt){t.cancelPendingCommit=null;do ju();while(en!==0);if((Oe&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===We&&(Me=We=null,be=0),Br=n,wi=t,Wi=a,qh=u,x0=s,_M(t,n,a,_,b,L,gt)}}function _M(t,n,a,s,u,f,_){var b=n.lanes|n.childLanes;if(kh=b,b|=Cf,rf(t,a,b,s,u,f),ws=null,(a&335544064)===a?(Ds=YS(t),s=10262):(Ds=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,TM(Tt,function(){return Qh(),null})):(t.callbackNode=null,t.callbackPriority=0),Lu=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=vt.T,vt.T=null,u=Gt.p,Gt.p=2,f=Oe,Oe|=4;try{cM(t,n,a)}finally{Oe=f,Gt.p=u,vt.T=s}}en=1,Lu?Cs=kM(_,t.containerInfo,Ds,jh,Zh,xM,Kh,Qh,yM):(jh(),Zh(),Kh())}function yM(t){if(en!==0){var n=wi.onRecoverableError;n(t,{componentStack:null})}}function xM(){en===3&&(en=0,d0(Br,wi),en=4)}function jh(){if(en===1){en=0;var t=wi,n=Br,a=Wi,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=vt.T,vt.T=null;var u=Gt.p;Gt.p=2;var f=Oe;Oe|=4;try{Ko=Pu=!1,f0(n,t,a),a=ud;var _=lg(t.containerInfo),b=a.focusedElem,L=a.selectionRange;if(_!==b&&b&&b.ownerDocument&&og(b.ownerDocument.documentElement,b)){if(L!==null&&Ef(b)){var K=L.start,st=L.end;if(st===void 0&&(st=K),"selectionStart"in b)b.selectionStart=K,b.selectionEnd=Math.min(st,b.value.length);else{var gt=b.ownerDocument||document,W=gt&&gt.defaultView||window;if(W.getSelection){var at=W.getSelection(),Lt=b.textContent.length,Yt=Math.min(L.start,Lt),de=L.end===void 0?Yt:Math.min(L.end,Lt);!at.extend&&Yt>de&&(_=de,de=Yt,Yt=_);var Z=sg(b,Yt),H=sg(b,de);if(Z&&H&&(at.rangeCount!==1||at.anchorNode!==Z.node||at.anchorOffset!==Z.offset||at.focusNode!==H.node||at.focusOffset!==H.offset)){var nt=gt.createRange();nt.setStart(Z.node,Z.offset),at.removeAllRanges(),Yt>de?(at.addRange(nt),at.extend(H.node,H.offset)):(nt.setEnd(H.node,H.offset),at.addRange(nt))}}}}for(gt=[],at=b;at=at.parentNode;)at.nodeType===1&&gt.push({element:at,left:at.scrollLeft,top:at.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<gt.length;b++){var pt=gt[b];pt.element.scrollLeft=pt.left,pt.element.scrollTop=pt.top}}Gs=!!ld,ud=ld=null}finally{Oe=f,Gt.p=u,vt.T=s}}t.current=n,en=2}}function Zh(){if(en===2){en=0;var t=wi,n=Br,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=vt.T,vt.T=null;var s=Gt.p;Gt.p=2;var u=Oe;Oe|=4;try{r0(t,n.alternate,n)}finally{Oe=u,Gt.p=s,vt.T=a}}en=3}}function Kh(){if(en===4||en===3){en=0;var t=Cs;Cs=null,fe();var n=wi,a=Br,s=Wi,u=x0,f=(s&335544064)===s?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?en=5:(en=0,Br=wi=null,N0(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(Za=null),et(s),a=a.stateNode,tn&&typeof tn.onCommitFiberRoot=="function")try{tn.onCommitFiberRoot(Te,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=vt.T,f=Gt.p,Gt.p=2,vt.T=null;try{for(var _=n.onRecoverableError,b=0;b<u.length;b++){var L=u[b];_(L.value,{componentStack:L.stack})}}finally{vt.T=a,Gt.p=f}}if(u=ws,_=Ds,Ds=null,u!==null&&(ws=null,_===null&&(_=[]),t!==null))for(L=0;L<u.length;L++)a=(0,u[L])(_),a!==void 0&&t.finished.finally(a);(Wi&3)!==0&&ju(),ji(n),f=n.pendingLanes,(s&261930)!==0&&(f&42)!==0?n===ku?tl++:(tl=0,ku=n):(tl=0,ku=null),el(0)}}function N0(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,zo(n)))}function ju(){return Cs!==null&&(Cs.skipTransition(),Cs=null),jh(),Zh(),Kh(),Qh()}function Qh(){if(en!==5)return!1;var t=wi,n=kh;kh=0;var a=et(Wi),s=vt.T,u=Gt.p;try{Gt.p=32>a?32:a,vt.T=null,a=qh,qh=null;var f=wi,_=Wi;if(en=0,Br=wi=null,Wi=0,(Oe&6)!==0)throw Error(r(331));var b=Oe;if(Oe|=4,v0(f.current),p0(f,f.current,_,a),Oe=b,el(0,!1),tn&&typeof tn.onPostCommitFiberRoot=="function")try{tn.onPostCommitFiberRoot(Te,f)}catch{}return!0}finally{Gt.p=u,vt.T=s,N0(t,n)}}function L0(t,n,a){n=gi(a,n),n=ph(t.stateNode,n,2),t=Ga(t,n,2),t!==null&&(yr(t,2),ji(t))}function Be(t,n,a){if(t.tag===3)L0(t,t,a);else for(;n!==null;){if(n.tag===3){L0(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(Za===null||!Za.has(s))){t=gi(a,t),a=wv(2),s=Ga(n,a,2),s!==null&&(Dv(a,s,n,t),yr(s,2),ji(s));break}}n=n.return}}function Jh(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new dM;var u=new Set;s.set(n,u)}else u=s.get(n),u===void 0&&(u=new Set,s.set(n,u));u.has(a)||(Vh=!0,u.add(a),t=SM.bind(null,t,n,a),n.then(t,t))}function SM(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,We===t&&(be&a)===a&&((rn===4||rn===3&&(be&62914560)===be&&300>X()-Gu)&&(Oe&2)===0?Ns(t,0):Hu|=a,Rs===be&&(Rs=0)),ji(t)}function O0(t,n){n===0&&(n=Vl()),t=Mr(t,n),t!==null&&(yr(t,n),ji(t))}function MM(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),O0(t,a)}function EM(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),O0(t,a)}function TM(t,n){return ie(t,n)}var Os=null,zs=null,$h=!1,Zu=!1,td=!1,Qa=0;function ji(t){t!==zs&&t.next===null&&(zs===null?Os=zs=t:zs=zs.next=t),Zu=!0,$h||($h=!0,AM())}function el(t,n){if(!td&&Zu){td=!0;do for(var a=!1,s=Os;s!==null;){if(t!==0){var u=s.pendingLanes;if(u===0)var f=0;else{var _=s.suspendedLanes,b=s.pingedLanes;f=(1<<31-On(42|t)+1)-1,f&=u&~(_&~b),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,B0(s,f))}else f=be,f=_r(s,s===We?f:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(f&3)===0||Da(s,f)||(a=!0,B0(s,f));s=s.next}while(a);td=!1}}function bM(){z0()}function z0(){Zu=$h=!1;var t=0;Qa!==0&&IM()&&(t=Qa);for(var n=X(),a=null,s=Os;s!==null;){var u=s.next,f=P0(s,n);f===0?(s.next=null,a===null?Os=u:a.next=u,u===null&&(zs=a)):(a=s,(t!==0||(f&3)!==0)&&(Zu=!0)),s=u}en!==0&&en!==5||el(t),Qa!==0&&(Qa=0)}function P0(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,u=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var _=31-On(f),b=1<<_,L=u[_];L===-1?((b&a)===0||(b&s)!==0)&&(u[_]=af(b,n)):L<=n&&(t.expiredLanes|=b),f&=~b}if(n=We,a=be,a=_r(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(Ie===2||Ie===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&Zt(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Da(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&Zt(s),et(a)){case 2:case 8:a=Xt;break;case 32:a=Tt;break;case 268435456:a=Wt;break;default:a=Tt}return s=I0.bind(null,t),a=ie(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&Zt(s),t.callbackPriority=2,t.callbackNode=null,2}function I0(t,n){if(en!==0&&en!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(ju()&&t.callbackNode!==a)return null;var s=be;return s=_r(t,t===We?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(M0(t,s,n),P0(t,X()),t.callbackNode!=null&&t.callbackNode===a?I0.bind(null,t):null)}function B0(t,n){if(ju())return null;M0(t,n,!0)}function AM(){FM(function(){(Oe&6)!==0?ie(Ut,bM):z0()})}function ed(){if(Qa===0){var t=Cr;t===0&&(t=gr,gr<<=1,(gr&261888)===0&&(gr=256)),Qa=t}return Qa}function F0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:ql(t)}function RM(t,n,a,s,u){if(n==="submit"&&a&&a.stateNode===u){var f=F0((u[qt]||null).action),_=s.submitter;_&&(n=(n=_[qt]||null)?F0(n.formAction):_.getAttribute("formAction"),n!==null&&(f=n,_=null));var b=new Zl("action","action",null,s,u);t.push({event:b,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(Qa!==0){var L=new FormData(u,_);uh(a,{pending:!0,data:L,method:u.method,action:f},null,L)}}else typeof f=="function"&&(b.preventDefault(),L=new FormData(u,_),uh(a,{pending:!0,data:L,method:u.method,action:f},f,L))},currentTarget:u}]})}}for(var nd=0;nd<Rf.length;nd++){var id=Rf[nd],CM=id.toLowerCase(),wM=id[0].toUpperCase()+id.slice(1);bi(CM,"on"+wM)}bi(fg,"onAnimationEnd"),bi(hg,"onAnimationIteration"),bi(dg,"onAnimationStart"),bi("dblclick","onDoubleClick"),bi("focusin","onFocus"),bi("focusout","onBlur"),bi(BS,"onTransitionRun"),bi(FS,"onTransitionStart"),bi(HS,"onTransitionCancel"),bi(pg,"onTransitionEnd"),nn("onMouseEnter",["mouseout","mouseover"]),nn("onMouseLeave",["mouseout","mouseover"]),nn("onPointerEnter",["pointerout","pointerover"]),nn("onPointerLeave",["pointerout","pointerover"]),cn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),cn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),cn("onBeforeInput",["compositionend","keypress","textInput","paste"]),cn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),cn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),cn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var nl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),DM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(nl));function H0(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],u=s.event;s=s.listeners;t:{var f=void 0;if(n)for(var _=s.length-1;0<=_;_--){var b=s[_],L=b.instance,K=b.currentTarget;if(b=b.listener,L!==f&&u.isPropagationStopped())break t;f=b,u.currentTarget=K;try{f(u)}catch(st){Jl(st)}u.currentTarget=null,f=L}else for(_=0;_<s.length;_++){if(b=s[_],L=b.instance,K=b.currentTarget,b=b.listener,L!==f&&u.isPropagationStopped())break t;f=b,u.currentTarget=K;try{f(u)}catch(st){Jl(st)}u.currentTarget=null,f=L}}}}function Ee(t,n){var a=n[te];a===void 0&&(a=n[te]=new Set);var s=t+"__bubble";a.has(s)||(G0(n,t,2,!1),a.add(s))}function ad(t,n,a){var s=0;n&&(s|=4),G0(a,t,s,n)}var Ku="_reactListening"+Math.random().toString(36).slice(2);function rd(t){if(!t[Ku]){t[Ku]=!0,Ze.forEach(function(a){a!=="selectionchange"&&(DM.has(a)||ad(a,!1,t),ad(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Ku]||(n[Ku]=!0,ad("selectionchange",!1,n))}}function G0(t,n,a,s){switch(D_(n)){case 2:var u=ME;break;case 8:u=EE;break;default:u=bd}a=u.bind(null,n,a,t),u=void 0,!df||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),s?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function sd(t,n,a,s,u){var f=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var _=s.tag;if(_===3||_===4){var b=s.stateNode.containerInfo;if(b===u)break;if(_===4)for(_=s.return;_!==null;){var L=_.tag;if((L===3||L===4)&&_.stateNode.containerInfo===u)return;_=_.return}for(;b!==null;){if(_=Le(b),_===null)return;if(L=_.tag,L===5||L===6||L===26||L===27){s=f=_;continue t}b=b.parentNode}}s=s.return}Gm(function(){var K=f,st=ff(a),gt=[];t:{var W=mg.get(t);if(W!==void 0){var at=Zl,Lt=t;switch(t){case"keypress":if(Wl(a)===0)break t;case"keydown":case"keyup":at=pS;break;case"focusin":Lt="focus",at=vf;break;case"focusout":Lt="blur",at=vf;break;case"beforeblur":case"afterblur":at=vf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":at=km;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":at=nS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":at=yS;break;case fg:case hg:case dg:at=rS;break;case pg:at=SS;break;case"scroll":case"scrollend":at=tS;break;case"wheel":at=ES;break;case"copy":case"cut":case"paste":at=oS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":at=Ym;break;case"submit":at=vS;break;case"toggle":case"beforetoggle":at=bS}var Yt=(n&4)!==0,de=!Yt&&(t==="scroll"||t==="scrollend"),Z=Yt?W!==null?W+"Capture":null:W;Yt=[];for(var H=K,nt;H!==null;){var pt=H;if(nt=pt.stateNode,pt=pt.tag,pt!==5&&pt!==26&&pt!==27||nt===null||Z===null||(pt=To(H,Z),pt!=null&&Yt.push(il(H,pt,nt))),de)break;H=H.return}0<Yt.length&&(W=new at(W,Lt,null,a,st),gt.push({event:W,listeners:Yt}))}}if((n&7)===0){t:{if(at=t==="mouseover"||t==="pointerover",W=t==="mouseout"||t==="pointerout",at&&a!==cf&&(Lt=a.relatedTarget||a.fromElement)&&(Le(Lt)||Lt[ne]))break t;(W||at)&&(Lt=st.window===st?st:(at=st.ownerDocument)?at.defaultView||at.parentWindow:window,W?(at=a.relatedTarget||a.toElement,W=K,at=at?Le(at):null,at!==null&&(de=c(at),Yt=at.tag,at!==de||Yt!==5&&Yt!==27&&Yt!==6)&&(at=null)):(W=null,at=K),W!==at&&(Yt=km,pt="onMouseLeave",Z="onMouseEnter",H="mouse",(t==="pointerout"||t==="pointerover")&&(Yt=Ym,pt="onPointerLeave",Z="onPointerEnter",H="pointer"),de=W==null?Lt:_n(W),nt=at==null?Lt:_n(at),Lt=new Yt(pt,H+"leave",W,a,st),Lt.target=de,Lt.relatedTarget=nt,pt=null,Le(st)===K&&(Yt=new Yt(Z,H+"enter",at,a,st),Yt.target=nt,Yt.relatedTarget=de,pt=Yt),de=pt,Yt=W&&at?z(W,at,UM):null,W!==null&&V0(gt,Lt,W,Yt,!1),at!==null&&de!==null&&V0(gt,de,at,Yt,!0)))}t:{if(W=K?_n(K):window,at=W.nodeName&&W.nodeName.toLowerCase(),at==="select"||at==="input"&&W.type==="file")var Vt=tg;else if(Jm(W))if(eg)Vt=zS;else{Vt=LS;var Ae=NS}else at=W.nodeName,!at||at.toLowerCase()!=="input"||W.type!=="checkbox"&&W.type!=="radio"?K&&uf(K.elementType)&&(Vt=tg):Vt=OS;if(Vt&&(Vt=Vt(t,K))){$m(gt,Vt,a,st);break t}Ae&&Ae(t,W,K)}switch(Ae=K?_n(K):window,t){case"focusin":(Jm(Ae)||Ae.contentEditable==="true")&&(us=Ae,Tf=K,No=null);break;case"focusout":No=Tf=us=null;break;case"mousedown":bf=!0;break;case"contextmenu":case"mouseup":case"dragend":bf=!1,ug(gt,a,st);break;case"selectionchange":if(IS)break;case"keydown":case"keyup":ug(gt,a,st)}var $t;if(yf)t:{switch(t){case"compositionstart":var se="onCompositionStart";break t;case"compositionend":se="onCompositionEnd";break t;case"compositionupdate":se="onCompositionUpdate";break t}se=void 0}else ls?Km(t,a)&&(se="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(se="onCompositionStart");se&&(Wm&&a.locale!=="ko"&&(ls||se!=="onCompositionStart"?se==="onCompositionEnd"&&ls&&($t=Vm()):(Na=st,pf="value"in Na?Na.value:Na.textContent,ls=!0)),Ae=Qu(K,se),0<Ae.length&&(se=new qm(se,t,null,a,st),gt.push({event:se,listeners:Ae}),$t?se.data=$t:($t=Qm(a),$t!==null&&(se.data=$t)))),($t=RS?CS(t,a):wS(t,a))&&(se=Qu(K,"onBeforeInput"),0<se.length&&(Ae=new qm("onBeforeInput","beforeinput",null,a,st),gt.push({event:Ae,listeners:se}),Ae.data=$t)),RM(gt,t,K,a,st)}H0(gt,n)})}function il(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Qu(t,n){for(var a=n+"Capture",s=[];t!==null;){var u=t,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=To(t,a),u!=null&&s.unshift(il(t,u,f)),u=To(t,n),u!=null&&s.push(il(t,u,f))),t.tag===3)return s;t=t.return}return[]}function UM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function V0(t,n,a,s,u){for(var f=n._reactName,_=[];a!==null&&a!==s;){var b=a,L=b.alternate,K=b.stateNode;if(b=b.tag,L!==null&&L===s)break;b!==5&&b!==26&&b!==27||K===null||(L=K,u?(K=To(a,f),K!=null&&_.unshift(il(a,K,L))):u||(K=To(a,f),K!=null&&_.push(il(a,K,L)))),a=a.return}_.length!==0&&t.push({event:n,listeners:_})}var NM=/\r\n?/g,LM=/\u0000|\uFFFD/g;function X0(t){return(typeof t=="string"?t:""+t).replace(NM,`
`).replace(LM,"")}function k0(t,n){return n=X0(n),X0(t)===n}function Fe(t,n,a,s,u,f){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||rs(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&rs(t,""+s);else return;break;case"className":kl(t,"class",s);break;case"tabIndex":kl(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":kl(t,a,s);break;case"style":Fm(t,s,f);return;case"data":if(n!=="object"){kl(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=ql(s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Fe(t,n,"name",u.name,u,null),Fe(t,n,"formEncType",u.formEncType,u,null),Fe(t,n,"formMethod",u.formMethod,u,null),Fe(t,n,"formTarget",u.formTarget,u,null)):(Fe(t,n,"encType",u.encType,u,null),Fe(t,n,"method",u.method,u,null),Fe(t,n,"target",u.target,u,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=ql(s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=Bi);return;case"onScroll":s!=null&&Ee("scroll",t);return;case"onScrollEnd":s!=null&&Ee("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));f?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=ql(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":Ee("beforetoggle",t),Ee("toggle",t),Xl(t,"popover",s);break;case"xlinkActuate":aa(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":aa(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":aa(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":aa(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":aa(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":aa(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":aa(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":aa(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":aa(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":Xl(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Jx.get(a)||a,Xl(t,a,s);else return}De=!0}function od(t,n,a,s,u,f){switch(a){case"style":Fm(t,s,f);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));f?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof s=="string")rs(t,s);else if(typeof s=="number"||typeof s=="bigint")rs(t,""+s);else return;break;case"onScroll":s!=null&&Ee("scroll",t);return;case"onScrollEnd":s!=null&&Ee("scrollend",t);return;case"onClick":s!=null&&(t.onclick=Bi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Fn.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),f=a.slice(2,u?a.length-7:void 0),n=t[qt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,u),typeof s=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,s,u);break t}De=!0,a in t?t[a]=s:s===!0?t.setAttribute(a,""):Xl(t,a,s)}return}De=!0}function Un(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ee("error",t),Ee("load",t);var s=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var _=a[f];if(_!=null)switch(f){case"src":s=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Fe(t,n,f,_,a,null)}}u&&Fe(t,n,"srcSet",a.srcSet,a,null),s&&Fe(t,n,"src",a.src,a,null);return;case"input":Ee("invalid",t);var b=f=_=u=null,L=null,K=null;for(s in a)if(a.hasOwnProperty(s)){var st=a[s];if(st!=null)switch(s){case"name":u=st;break;case"type":_=st;break;case"checked":L=st;break;case"defaultChecked":K=st;break;case"value":f=st;break;case"defaultValue":b=st;break;case"children":case"dangerouslySetInnerHTML":if(st!=null)throw Error(r(137,n));break;default:Fe(t,n,s,st,a,null)}}zm(t,f,b,L,K,_,u,!1);return;case"select":Ee("invalid",t),s=_=f=null;for(u in a)if(a.hasOwnProperty(u)&&(b=a[u],b!=null))switch(u){case"value":f=b;break;case"defaultValue":_=b;break;case"multiple":s=b;default:Fe(t,n,u,b,a,null)}n=f,a=_,t.multiple=!!s,n!=null?as(t,!!s,n,!1):a!=null&&as(t,!!s,a,!0);return;case"textarea":Ee("invalid",t),f=u=s=null;for(_ in a)if(a.hasOwnProperty(_)&&(b=a[_],b!=null))switch(_){case"value":s=b;break;case"defaultValue":u=b;break;case"children":f=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(r(91));break;default:Fe(t,n,_,b,a,null)}Im(t,s,u,f);return;case"option":for(L in a)a.hasOwnProperty(L)&&(s=a[L],s!=null)&&(L==="selected"?t.selected=s&&typeof s!="function"&&typeof s!="symbol":Fe(t,n,L,s,a,null));return;case"dialog":Ee("beforetoggle",t),Ee("toggle",t),Ee("cancel",t),Ee("close",t);break;case"iframe":case"object":Ee("load",t);break;case"video":case"audio":for(s=0;s<nl.length;s++)Ee(nl[s],t);break;case"image":Ee("error",t),Ee("load",t);break;case"details":Ee("toggle",t);break;case"embed":case"source":case"link":Ee("error",t),Ee("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(K in a)if(a.hasOwnProperty(K)&&(s=a[K],s!=null))switch(K){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Fe(t,n,K,s,a,null)}return;default:if(uf(n)){for(st in a)a.hasOwnProperty(st)&&(s=a[st],s!==void 0&&od(t,n,st,s,a,void 0));return}}for(b in a)a.hasOwnProperty(b)&&(s=a[b],s!=null&&Fe(t,n,b,s,a,null))}var OM={};function zM(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,_=null,b=null,L=null,K=null,st=null;for(at in a){var gt=a[at];if(a.hasOwnProperty(at)&&gt!=null)switch(at){case"checked":break;case"value":break;case"defaultValue":L=gt;default:s.hasOwnProperty(at)||Fe(t,n,at,null,s,gt)}}for(var W in s){var at=s[W];if(gt=a[W],s.hasOwnProperty(W)&&(at!=null||gt!=null))switch(W){case"type":at!==gt&&(De=!0),f=at;break;case"name":at!==gt&&(De=!0),u=at;break;case"checked":at!==gt&&(De=!0),K=at;break;case"defaultChecked":at!==gt&&(De=!0),st=at;break;case"value":at!==gt&&(De=!0),_=at;break;case"defaultValue":at!==gt&&(De=!0),b=at;break;case"children":case"dangerouslySetInnerHTML":if(at!=null)throw Error(r(137,n));break;default:at!==gt&&Fe(t,n,W,at,s,gt)}}of(t,_,b,L,K,st,f,u);return;case"select":at=_=b=W=null;for(f in a)if(L=a[f],a.hasOwnProperty(f)&&L!=null)switch(f){case"value":break;case"multiple":at=L;default:s.hasOwnProperty(f)||Fe(t,n,f,null,s,L)}for(u in s)if(f=s[u],L=a[u],s.hasOwnProperty(u)&&(f!=null||L!=null))switch(u){case"value":f!==L&&(De=!0),W=f;break;case"defaultValue":f!==L&&(De=!0),b=f;break;case"multiple":f!==L&&(De=!0),_=f;default:f!==L&&Fe(t,n,u,f,s,L)}n=b,a=_,s=at,W!=null?as(t,!!a,W,!1):!!s!=!!a&&(n!=null?as(t,!!a,n,!0):as(t,!!a,a?[]:"",!1));return;case"textarea":at=W=null;for(b in a)if(u=a[b],a.hasOwnProperty(b)&&u!=null&&!s.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:Fe(t,n,b,null,s,u)}for(_ in s)if(u=s[_],f=a[_],s.hasOwnProperty(_)&&(u!=null||f!=null))switch(_){case"value":u!==f&&(De=!0),W=u;break;case"defaultValue":u!==f&&(De=!0),at=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(r(91));break;default:u!==f&&Fe(t,n,_,u,s,f)}Pm(t,W,at);return;case"option":for(var Lt in a)W=a[Lt],a.hasOwnProperty(Lt)&&W!=null&&!s.hasOwnProperty(Lt)&&(Lt==="selected"?t.selected=!1:Fe(t,n,Lt,null,s,W));for(L in s)W=s[L],at=a[L],s.hasOwnProperty(L)&&W!==at&&(W!=null||at!=null)&&(L==="selected"?(W!==at&&(De=!0),t.selected=W&&typeof W!="function"&&typeof W!="symbol"):Fe(t,n,L,W,s,at));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Yt in a)W=a[Yt],a.hasOwnProperty(Yt)&&W!=null&&!s.hasOwnProperty(Yt)&&Fe(t,n,Yt,null,s,W);for(K in s)if(W=s[K],at=a[K],s.hasOwnProperty(K)&&W!==at&&(W!=null||at!=null))switch(K){case"children":case"dangerouslySetInnerHTML":if(W!=null)throw Error(r(137,n));break;default:Fe(t,n,K,W,s,at)}return;default:if(uf(n)){for(var de in a)W=a[de],a.hasOwnProperty(de)&&W!==void 0&&!s.hasOwnProperty(de)&&od(t,n,de,void 0,s,W);for(st in s)W=s[st],at=a[st],!s.hasOwnProperty(st)||W===at||W===void 0&&at===void 0||od(t,n,st,W,s,at);return}}for(var Z in a)W=a[Z],a.hasOwnProperty(Z)&&W!=null&&!s.hasOwnProperty(Z)&&Fe(t,n,Z,null,s,W);for(gt in s)W=s[gt],at=a[gt],!s.hasOwnProperty(gt)||W===at||W==null&&at==null||Fe(t,n,gt,W,s,at)}function q0(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function PM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var u=a[s],f=u.transferSize,_=u.initiatorType,b=u.duration;if(f&&b&&q0(_)){for(_=0,b=u.responseEnd,s+=1;s<a.length;s++){var L=a[s],K=L.startTime;if(K>b)break;var st=L.transferSize,gt=L.initiatorType;st&&q0(gt)&&(L=L.responseEnd,_+=st*(L<b?1:(b-K)/(L-K)))}if(--s,n+=8*(f+_)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var ld=null,ud=null;function al(t){return t.nodeType===9?t:t.ownerDocument}function Y0(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function W0(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function j0(t,n,a,s){return a=al(a).createElement(t),a[Dt]=s,a[qt]=n,Un(a,t,n),we(a),a}function cd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var fd=null;function IM(){var t=window.event;return t&&t.type==="popstate"?t===fd?!1:(fd=t,!0):(fd=null,!1)}var hd=typeof setTimeout=="function"?setTimeout:void 0,BM=typeof clearTimeout=="function"?clearTimeout:void 0,Z0=typeof Promise=="function"?Promise:void 0,K0=typeof requestAnimationFrame=="function"?requestAnimationFrame:hd,FM=typeof queueMicrotask=="function"?queueMicrotask:typeof Z0<"u"?function(t){return Z0.resolve(null).then(t).catch(HM)}:hd;function HM(t){setTimeout(function(){throw t})}function Ja(t){return t==="head"}function Q0(t,n){var a=n,s=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(u),Vs(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")xd(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,xd(a);for(var f=a.firstChild;f;){var _=f.nextSibling,b=f.nodeName;f[Ne]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=_}}else a==="body"&&xd(t.ownerDocument.body);a=u}while(a);Vs(n)}function J0(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function $0(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var u=s=0;u<n.length;u++){var f=n[u];0<f.width&&0<f.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function t_(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function GM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function dd(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return GM(n,a,t)}function VM(t){return t.documentElement.clientHeight}function XM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function kM(t,n,a,s,u,f,_,b,L){var K=n.nodeType===9?n:n.ownerDocument;try{var st=K.startViewTransition({update:function(){var W=K.defaultView,at=W.navigation&&W.navigation.transition,Lt=K.fonts.status;s();var Yt=[];if(Lt==="loaded"&&(VM(K),K.fonts.status==="loading"&&Yt.push(K.fonts.ready)),Lt=Yt.length,t!==null)for(var de=t.suspenseyImages,Z=0,H=0;H<de.length;H++){var nt=de[H];if(!nt.complete){var pt=nt.getBoundingClientRect();if(0<pt.bottom&&0<pt.right&&pt.top<W.innerHeight&&pt.left<W.innerWidth){if(Z+=S_(nt),Z>tc){Yt.length=Lt;break}nt=new Promise(XM.bind(nt)),Yt.push(nt)}}}if(0<Yt.length)return W=Promise.race([Promise.all(Yt),new Promise(function(Vt){return setTimeout(Vt,500)})]).then(u,u),(at?Promise.allSettled([at.finished,W]):W).then(f,f);if(u(),at)return at.finished.then(f,f);f()},types:a});K.__reactViewTransition=st;var gt=[];return st.ready.then(function(){for(var W=K.documentElement.getAnimations({subtree:!0}),at=0;at<W.length;at++){var Lt=W[at],Yt=Lt.effect,de=Yt.pseudoElement;if(de!=null&&de.startsWith("::view-transition")){gt.push(Lt),Lt=Yt.getKeyframes();for(var Z=de=void 0,H=!0,nt=0;nt<Lt.length;nt++){var pt=Lt[nt],Vt=pt.width;if(de===void 0)de=Vt;else if(de!==Vt){H=!1;break}if(Vt=pt.height,Z===void 0)Z=Vt;else if(Z!==Vt){H=!1;break}delete pt.width,delete pt.height,pt.transform==="none"&&delete pt.transform}H&&de!==void 0&&Z!==void 0&&(Yt.setKeyframes(Lt),H=getComputedStyle(Yt.target,Yt.pseudoElement),H.width!==de||H.height!==Z)&&(H=Lt[0],H.width=de,H.height=Z,H=Lt[Lt.length-1],H.width=de,H.height=Z,Yt.setKeyframes(Lt))}}_()},function(W){K.__reactViewTransition===st&&(K.__reactViewTransition=null);try{typeof W=="object"&&W!==null&&W.name==="InvalidStateError"&&(W.message==="View transition was skipped because document visibility state is hidden."||W.message==="Skipping view transition because document visibility state has become hidden."||W.message==="Skipping view transition because viewport size changed."||W.message==="Transition was aborted because of invalid state")&&(W=null),W!==null&&L(W)}finally{s(),u(),_()}}),st.finished.finally(function(){for(var W=0;W<gt.length;W++)gt[W].cancel();K.__reactViewTransition===st&&(K.__reactViewTransition=null),b()}),st}catch{return s(),u(),_(),null}}function Fr(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Fr.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:P({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Fr.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),s=[],u=0;u<a.length;u++){var f=a[u].effect;f!==null&&f.target===t&&f.pseudoElement===n&&s.push(a[u])}return s},Fr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function e_(t){return{name:t,group:new Fr("group",t),imagePair:new Fr("image-pair",t),old:new Fr("old",t),new:new Fr("new",t)}}function oi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}oi.prototype.addEventListener=function(t,n,a){var s=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(i_(f,t,n,a)===-1){var _=this,b=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(b=function(L){_.removeEventListener(t,n,a),typeof n=="function"?n.call(this,L):n.handleEvent(L)}),s!==null&&(u=_.removeEventListener.bind(_,t,n,a),s.addEventListener("abort",u,{once:!0}),u=s.removeEventListener.bind(s,"abort",u)),s=Ps(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:b,cleanup:u}),p(this._fragmentFiber.child,!1,qM,t,b,s)}this._eventListeners=f}};function qM(t,n,a,s){return M(t).addEventListener(n,a,s),!1}oi.prototype.removeEventListener=function(t,n,a){var s=this._eventListeners;if(s!==null&&(n=i_(s,t,n,a),n!==-1)){var u=s[n];a=u.attachedListener;var f=u.cleanup;u=Ps(u.optionsOrUseCapture),p(this._fragmentFiber.child,!1,YM,t,a,u),s.splice(n,1),f!==null&&f()}};function YM(t,n,a,s){return M(t).removeEventListener(n,a,s),!1}function Ps(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function n_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function i_(t,n,a,s){if(t.length===0)return-1;s=n_(s);for(var u=0;u<t.length;u++){var f=t[u];if(f.type===n&&f.listener===a&&n_(f.optionsOrUseCapture)===s)return u}return-1}oi.prototype.dispatchEvent=function(t){var n=y(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var f=a[u];s.addEventListener(f.type,f.attachedListener,Ps(f.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),a)for(u=0;u<a.length;u++)f=a[u],s.removeEventListener(f.type,f.attachedListener,Ps(f.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},oi.prototype.focus=function(t){p(this._fragmentFiber.child,!0,a_,t,void 0,void 0)};function a_(t,n){return t.tag===6?!1:(t=M(t),aE(t,n))}oi.prototype.focusLast=function(t){var n=[];p(this._fragmentFiber.child,!0,pd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!a_(n[a],t);a--);};function pd(t,n){return n.push(t),!1}oi.prototype.blur=function(){var t=y(this._fragmentFiber);t!==null&&(t=M(t),t=al(t).activeElement,t!==null&&p(this._fragmentFiber.child,!1,WM,t,void 0,void 0))};function WM(t,n){return t.tag===6?!1:(t=M(t),t===n||t.contains(n)?(n.blur(),!0):!1)}oi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),p(this._fragmentFiber.child,!1,jM,t,void 0,void 0)};function jM(t,n){return t.tag===6||(t=M(t),n.observe(t)),!1}oi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),p(this._fragmentFiber.child,!1,ZM,t,void 0,void 0);for(var a=n=0;a<Di.length;a++){var s=Di[a];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):Di[n++]=s}Di.length=n}};function ZM(t,n){return t.tag===6||(t=M(t),n.unobserve(t)),!1}var Di=[],md=!1;function KM(t,n,a){Di.push({fragmentInstance:t,observer:n,instance:a}),md||(md=!0,rE(function(){md=!1;var s=Di;Di=[];for(var u=0;u<s.length;u++){var f=s[u];f.observer.unobserve(f.instance)}}))}oi.prototype.getClientRects=function(){var t=[];return p(this._fragmentFiber.child,!1,QM,t,void 0,void 0),t};function QM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=M(t),n.push.apply(n,t.getClientRects());return!1}oi.prototype.getRootNode=function(t){var n=y(this._fragmentFiber);return n===null?this:M(n).getRootNode(t)},oi.prototype.compareDocumentPosition=function(t){var n=y(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];p(this._fragmentFiber.child,!1,pd,a,void 0,void 0);var s=M(n);if(a.length===0){if(a=s,S(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=s=a.compareDocumentPosition(t);return a===t?u=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=M(a).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),u=M(a[a.length-1]);var f=S(this._fragmentFiber)?n.parentElement:s;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var _=n.compareDocumentPosition(t),b=u.compareDocumentPosition(t),L=_&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=s&&f&&_&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||f&&u===t||L||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!f&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:_,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||JM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function JM(t,n,a,s,u){var f=Le(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=u.ownerDocument,u===f||u===f.documentElement||u===f.body;t:{for(f=n,n=y(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=z(a,f,F),n===null?n=!1:(p(n,!0,N,f,a),f=x,x=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===s)&&(n=z(s,f,F),n===null?n=!1:(p(n,!0,D,f,s),f=x,O=x=null,n=f!==null)),n):!1}function r_(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}oi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];p(this._fragmentFiber.child,!1,pd,n,void 0,void 0);var a=t!==!1;if(n.length===0){var s=E(this._fragmentFiber);if(s=a?s[1]||s[0]||y(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=M(s),r_(t,a);return}if(s=M(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var u=n[s];u.tag===6?(u=M(u),r_(u,a)):M(u).scrollIntoView(t),s+=a?-1:1}};function $M(t,n){return t=M(t),s_(t,n),!1}function s_(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function o_(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var u=a[s];t.addEventListener(u.type,u.attachedListener,Ps(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var _=0,b=0;b<Di.length;b++){var L=Di[b];(L.fragmentInstance!==n||L.observer!==f||L.instance!==t)&&(Di[_++]=L)}Di.length=_,f.observe(t)}),s_(t,n))}function tE(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var u=a[s];t.removeEventListener(u.type,u.attachedListener,Ps(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?KM(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function gd(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":gd(a),ee(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function eE(t,n,a,s){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[Ne])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=Si(t.nextSibling),t===null)break}return null}function nE(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Si(t.nextSibling),t===null))return null;return t}function l_(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Si(t.nextSibling),t===null))return null;return t}function vd(t){return t.data==="$?"||t.data==="$~"}function _d(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function iE(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function Si(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var yd=null;function u_(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Si(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function c_(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function aE(t,n){function a(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return s}function rE(t){K0(function(){K0(function(n){return t(n)})})}function f_(t,n,a){switch(n=al(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function h_(t,n,a){for(var s in a){var u=a[s];a.hasOwnProperty(s)&&u!=null&&Fe(t,n,s,null,OM,u)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Bi&&(t.onclick=null),ee(t)}function xd(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);ee(t)}var Mi=new Map,d_=new Set;function rl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var va=Gt.d;Gt.d={f:sE,r:oE,D:lE,C:uE,L:cE,m:fE,X:dE,S:hE,M:pE};function sE(){var t=va.f(),n=qu();return t||n}function oE(t){var n=ge(t);n!==null&&n.tag===5&&n.type==="form"?mv(n):va.r(t)}var Is=typeof document>"u"?null:document;function p_(t,n,a){var s=Is;if(s&&typeof n=="string"&&n){var u=pi(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),d_.has(u)||(d_.add(u),t={rel:t,crossOrigin:a,href:n},s.querySelector(u)===null&&(n=s.createElement("link"),Un(n,"link",t),we(n),s.head.appendChild(n)))}}function lE(t){va.D(t),p_("dns-prefetch",t,null)}function uE(t,n){va.C(t,n),p_("preconnect",t,n)}function cE(t,n,a){va.L(t,n,a);var s=Is;if(s&&t&&n){var u='link[rel="preload"][as="'+pi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+pi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+pi(a.imageSizes)+'"]')):u+='[href="'+pi(t)+'"]';var f=u;switch(n){case"style":f=Bs(t);break;case"script":f=Fs(t)}if(!(Mi.has(f)||(t=P({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Mi.set(f,t),s.querySelector(u)!==null||n==="style"&&s.querySelector(sl(f))||n==="script"&&s.querySelector(ol(f))))){var _=s.createElement("link");Un(_,"link",t),n==="style"&&(_[Ce]=!0,_.onload=_.onerror=function(){Ua(_)}),we(_),s.head.appendChild(_)}}}function fE(t,n){va.m(t,n);var a=Is;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+pi(s)+'"][href="'+pi(t)+'"]',f=u;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Fs(t)}if(!Mi.has(f)&&(t=P({rel:"modulepreload",href:t},n),Mi.set(f,t),a.querySelector(u)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(ol(f)))return}s=a.createElement("link"),Un(s,"link",t),we(s),a.head.appendChild(s)}}}function hE(t,n,a){va.S(t,n,a);var s=Is;if(s&&t){var u=$n(s).hoistableStyles,f=Bs(t);n=n||"default";var _=u.get(f);if(!_){var b={loading:0,preload:null};if(_=s.querySelector(sl(f)))b.loading=5;else{t=P({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Mi.get(f))&&Sd(t,a);var L=_=s.createElement("link");we(L),Un(L,"link",t),L._p=new Promise(function(K,st){L.onload=K,L.onerror=st}),L.addEventListener("load",function(){b.loading|=1}),L.addEventListener("error",function(){b.loading|=2}),b.loading|=4,Ju(_,n,s)}_={type:"stylesheet",instance:_,count:1,state:b},u.set(f,_)}}}function dE(t,n){va.X(t,n);var a=Is;if(a&&t){var s=$n(a).hoistableScripts,u=Fs(t),f=s.get(u);f||(f=a.querySelector(ol(u)),f||(t=P({src:t,async:!0},n),(n=Mi.get(u))&&Md(t,n),f=a.createElement("script"),we(f),Un(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},s.set(u,f))}}function pE(t,n){va.M(t,n);var a=Is;if(a&&t){var s=$n(a).hoistableScripts,u=Fs(t),f=s.get(u);f||(f=a.querySelector(ol(u)),f||(t=P({src:t,async:!0,type:"module"},n),(n=Mi.get(u))&&Md(t,n),f=a.createElement("script"),we(f),Un(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},s.set(u,f))}}function m_(t,n,a,s){var u=(u=Ye.current)?rl(u):null;if(!u)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Bs(a.href),n=$n(u).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Bs(a.href);var f=$n(u).hoistableStyles,_=f.get(t);if(_||(u=u.ownerDocument||u,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,_),(f=u.querySelector(sl(t)))?f._p||(_.instance=f,_.state.loading=5):(f=Mi.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Mi.set(t,f)),mE(u,t,f,_.state))),n&&s===null)throw Error(r(528,""));return _}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Fs(a),n=$n(u).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Bs(t){return'href="'+pi(t)+'"'}function sl(t){return'link[rel="stylesheet"]['+t+"]"}function g_(t){return P({},t,{"data-precedence":t.precedence,precedence:null})}function mE(t,n,a,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ce]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[Ce]=!0,n.onload=n.onerror=Ua.bind(null,n),Un(n,"link",a),we(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function Fs(t){return'[src="'+pi(t)+'"]'}function ol(t){return"script[async]"+t}function v_(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+pi(a.href)+'"]');if(s)return n.instance=s,we(s),s;var u=P({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),we(s),Un(s,"style",u),Ju(s,a.precedence,t),n.instance=s;case"stylesheet":u=Bs(a.href);var f=t.querySelector(sl(u));if(f)return n.state.loading|=4,n.instance=f,we(f),f;s=g_(a),(u=Mi.get(u))&&Sd(s,u),f=(t.ownerDocument||t).createElement("link"),we(f);var _=f;return _._p=new Promise(function(b,L){_.onload=b,_.onerror=L}),Un(f,"link",s),n.state.loading|=4,Ju(f,a.precedence,t),n.instance=f;case"script":return f=Fs(a.src),(u=t.querySelector(ol(f)))?(n.instance=u,we(u),u):(s=a,(u=Mi.get(f))&&(s=P({},a),Md(s,u)),t=t.ownerDocument||t,u=t.createElement("script"),we(u),Un(u,"link",s),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,Ju(s,a.precedence,t));return n.instance}function Ju(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=s.length?s[s.length-1]:null,f=u,_=0;_<s.length;_++){var b=s[_];if(b.dataset.precedence===n)f=b;else if(f!==u)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Sd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Md(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var $u=null;function __(t,n,a){if($u===null){var s=new Map,u=$u=new Map;u.set(a,s)}else u=$u,s=u.get(a),s||(s=new Map,u.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var f=a[u];if(!(f[Ne]||f[Dt]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var _=f.getAttribute(n)||"";_=t+_;var b=s.get(_);b?b.push(f):s.set(_,[f])}}return s}function Ed(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function gE(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function y_(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function x_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function S_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function M_(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=S_(n),t.suspenseyImages.push(n)),t=yE.bind(t),n.decode().then(t,t))}function vE(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Bs(s.href),f=n.querySelector(sl(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=ll.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,we(f);return}f=n.ownerDocument||n,s=g_(s),(u=Mi.get(u))&&Sd(s,u),f=f.createElement("link"),we(f);var _=f;_._p=new Promise(function(b,L){_.onload=b,_.onerror=L}),Un(f,"link",s),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=ll.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var tc=0;function _E(t,n){return t.stylesheets&&t.count===0&&nc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&nc(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&tc===0&&(tc=62500*PM());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&nc(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>tc?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(u)}}:null}function E_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)nc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function ll(){this.count--,E_(this)}function yE(){this.imgCount--,E_(this)}var ec=null;function nc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,ec=new Map,n.forEach(xE,t),ec=null,ll.call(t))}function xE(t,n){if(!(n.state.loading&4)){var a=ec.get(t);if(a)var s=a.get(null);else{a=new Map,ec.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var _=u[f];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(a.set(_.dataset.precedence,_),s=_)}s&&a.set(null,s)}u=n.instance,_=u.getAttribute("data-precedence"),f=a.get(_)||s,f===s&&a.set(null,u),a.set(_,u),this.count++,s=ll.bind(this),u.addEventListener("load",s),u.addEventListener("error",s),f?f.parentNode.insertBefore(u,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Hs={$$typeof:ht,Provider:null,Consumer:null,_currentValue:I,_currentValue2:I,_threadCount:0};function SE(t,n,a,s,u,f,_,b,L){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Eo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Eo(0),this.hiddenUpdates=Eo(null),this.identifierPrefix=s,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=L,this.transitionTypes=null,this.incompleteTransitions=new Map}function T_(t,n,a,s,u,f,_,b,L,K,st,gt){return t=new SE(t,n,a,_,L,K,st,gt,b),n=1,f===!0&&(n|=24),f=Yn(3,null,null,n),t.current=f,f.stateNode=t,n=Bf(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:s,isDehydrated:a,cache:n},Vf(f),t}function b_(t){return t?(t=hs,t):hs}function A_(t,n,a,s,u,f){u=b_(u),s.context===null?s.context=u:s.pendingContext=u,s=Ha(n),s.payload={element:a},f=f===void 0?null:f,f!==null&&(s.callback=f),a=Ga(t,s,n),a!==null&&(Kn(a,t,n),Fo(a,t,n))}function R_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function Td(t,n){R_(t,n),(t=t.alternate)&&R_(t,n)}function C_(t){if(t.tag===13||t.tag===31){var n=Mr(t,67108864);n!==null&&Kn(n,t,67108864),Td(t,67108864)}}function w_(t){if(t.tag===13||t.tag===31){var n=si();n=ut(n);var a=Mr(t,n);a!==null&&Kn(a,t,n),Td(t,n)}}var Gs=!0;function ME(t,n,a,s){var u=vt.T;vt.T=null;var f=Gt.p;try{Gt.p=2,bd(t,n,a,s)}finally{Gt.p=f,vt.T=u}}function EE(t,n,a,s){var u=vt.T;vt.T=null;var f=Gt.p;try{Gt.p=8,bd(t,n,a,s)}finally{Gt.p=f,vt.T=u}}function bd(t,n,a,s){if(Gs){var u=Ad(s);if(u===null)sd(t,n,s,ic,a),U_(t,s);else if(bE(u,t,n,a,s))s.stopPropagation();else if(U_(t,s),n&4&&-1<TE.indexOf(t)){for(;u!==null;){var f=ge(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var _=di(f.pendingLanes);if(_!==0){var b=f;for(b.pendingLanes|=2,b.entangledLanes|=2;_;){var L=1<<31-On(_);b.entanglements[1]|=L,_&=~L}ji(f),(Oe&6)===0&&(Vu=X()+500,el(0))}}break;case 31:case 13:b=Mr(f,2),b!==null&&Kn(b,f,2),qu(),Td(f,2)}if(f=Ad(s),f===null&&sd(t,n,s,ic,a),f===u)break;u=f}u!==null&&s.stopPropagation()}else sd(t,n,s,null,a)}}function Ad(t){return t=ff(t),Rd(t)}var ic=null;function Rd(t){if(ic=null,t=Le(t),t!==null){var n=c(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return ic=t,null}function D_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ct()){case Ut:return 2;case Xt:return 8;case Tt:case yt:return 32;case Wt:return 268435456;default:return 32}default:return 32}}var Cd=!1,$a=null,tr=null,er=null,ul=new Map,cl=new Map,nr=[],TE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function U_(t,n){switch(t){case"focusin":case"focusout":$a=null;break;case"dragenter":case"dragleave":tr=null;break;case"mouseover":case"mouseout":er=null;break;case"pointerover":case"pointerout":ul.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":cl.delete(n.pointerId)}}function fl(t,n,a,s,u,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:f,targetContainers:[u]},n!==null&&(n=ge(n),n!==null&&C_(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function bE(t,n,a,s,u){switch(n){case"focusin":return $a=fl($a,t,n,a,s,u),!0;case"dragenter":return tr=fl(tr,t,n,a,s,u),!0;case"mouseover":return er=fl(er,t,n,a,s,u),!0;case"pointerover":var f=u.pointerId;return ul.set(f,fl(ul.get(f)||null,t,n,a,s,u)),!0;case"gotpointercapture":return f=u.pointerId,cl.set(f,fl(cl.get(f)||null,t,n,a,s,u)),!0}return!1}function N_(t){var n=Le(t.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,It(t.priority,function(){w_(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,It(t.priority,function(){w_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ac(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=Ad(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);cf=s,a.target.dispatchEvent(s),cf=null}else return n=ge(a),n!==null&&C_(n),t.blockedOn=a,!1;n.shift()}return!0}function L_(t,n,a){ac(t)&&a.delete(n)}function AE(){Cd=!1,$a!==null&&ac($a)&&($a=null),tr!==null&&ac(tr)&&(tr=null),er!==null&&ac(er)&&(er=null),ul.forEach(L_),cl.forEach(L_)}function rc(t,n){t.blockedOn===n&&(t.blockedOn=null,Cd||(Cd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,AE)))}var sc=null;function O_(t){sc!==t&&(sc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){sc===t&&(sc=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],u=t[n+2];if(typeof s!="function"){if(Rd(s||a)===null)continue;break}var f=ge(a);f!==null&&(t.splice(n,3),n-=3,uh(f,{pending:!0,data:u,method:a.method,action:s},s,u))}}))}function Vs(t){function n(L){return rc(L,t)}$a!==null&&rc($a,t),tr!==null&&rc(tr,t),er!==null&&rc(er,t),ul.forEach(n),cl.forEach(n);for(var a=0;a<nr.length;a++){var s=nr[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<nr.length&&(a=nr[0],a.blockedOn===null);)N_(a),a.blockedOn===null&&nr.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var u=a[s],f=a[s+1],_=u[qt]||null;if(typeof f=="function")_||O_(a);else if(_){var b=null;if(f&&f.hasAttribute("formAction")){if(u=f,_=f[qt]||null)b=_.formAction;else if(Rd(u)!==null)continue}else b=_.action;typeof b=="function"?a[s+1]=b:(a.splice(s,3),s-=3),O_(a)}}}function z_(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(_){return u=_})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function wd(t){this._internalRoot=t}oc.prototype.render=wd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=si();A_(a,s,t,n,null,null)},oc.prototype.unmount=wd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;A_(t.current,2,null,t,null,null),qu(),n[ne]=null}};function oc(t){this._internalRoot=t}oc.prototype.unstable_scheduleHydration=function(t){if(t){var n=bt();t={blockedOn:null,target:t,priority:n};for(var a=0;a<nr.length&&n!==0&&n<nr[a].priority;a++);nr.splice(a,0,t),a===0&&N_(t)}};var P_=e.version;if(P_!=="19.3.1")throw Error(r(527,P_,"19.3.1"));Gt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=m(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var RE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:vt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var lc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!lc.isDisabled&&lc.supportsFiber)try{Te=lc.inject(RE),tn=lc}catch{}}return dl.createRoot=function(t,n){if(!l(t))throw Error(r(299));var a=!1,s="",u=bv,f=Av,_=Rv;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(_=n.onRecoverableError)),n=T_(t,1,!1,null,null,a,s,null,u,f,_,z_),t[ne]=n.current,rd(t),new wd(n)},dl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(r(299));var s=!1,u="",f=bv,_=Av,b=Rv,L=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(_=a.onCaughtError),a.onRecoverableError!==void 0&&(b=a.onRecoverableError),a.formState!==void 0&&(L=a.formState)),n=T_(t,1,!0,n,a??null,s,u,L,f,_,b,z_),n.context=b_(null),a=n.current,s=si(),s=ut(s),u=Ha(s),u.callback=null,Ga(a,u,s),a=s,n.current.lanes=a,yr(n,a),ji(n),t[ne]=n.current,rd(t),new oc(n)},dl.version="19.3.1",dl}var W_;function HE(){if(W_)return Nd.exports;W_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Nd.exports=FE(),Nd.exports}var GE=HE();const VE=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),rx=(...o)=>o.filter((e,i,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===i).join(" ").trim();var XE={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const kE=un.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:i=2,absoluteStrokeWidth:r,className:l="",children:c,iconNode:h,...d},g)=>un.createElement("svg",{ref:g,...XE,width:e,height:e,stroke:o,strokeWidth:r?Number(i)*24/Number(e):i,className:rx("lucide",l),...d},[...h.map(([m,v])=>un.createElement(m,v)),...Array.isArray(c)?c:[c]]));const pr=(o,e)=>{const i=un.forwardRef(({className:r,...l},c)=>un.createElement(kE,{ref:c,iconNode:e,className:rx(`lucide-${VE(o)}`,r),...l}));return i.displayName=`${o}`,i};const Pd=pr("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);const qE=pr("Instagram",[["rect",{width:"20",height:"20",x:"2",y:"2",rx:"5",ry:"5",key:"2e1cvw"}],["path",{d:"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z",key:"9exkf1"}],["line",{x1:"17.5",x2:"17.51",y1:"6.5",y2:"6.5",key:"r4j83e"}]]);const YE=pr("Linkedin",[["path",{d:"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",key:"c2jq9f"}],["rect",{width:"4",height:"12",x:"2",y:"9",key:"mk3on5"}],["circle",{cx:"4",cy:"4",r:"2",key:"bt5ra8"}]]);const sx=pr("Minus",[["path",{d:"M5 12h14",key:"1ays0h"}]]);const ox=pr("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);const lx=pr("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);const WE=pr("SendHorizontal",[["path",{d:"M3.714 3.048a.498.498 0 0 0-.683.627l2.843 7.627a2 2 0 0 1 0 1.396l-2.842 7.627a.498.498 0 0 0 .682.627l18-8.5a.5.5 0 0 0 0-.904z",key:"117uat"}],["path",{d:"M6 12h16",key:"s4cdu5"}]]);const jE=pr("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]),ux=matchMedia("(prefers-reduced-motion: reduce)"),Ca={topic:0,part:-1,item:-1,turn:0,sent:-5e3,failed:-1,count:3,version:0};function sw(){return!ux.matches}function yo(){Ca.version++,window.dispatchEvent(new Event("exhibit-change"))}ux.addEventListener("change",yo);const pm="180",ZE=0,j_=1,KE=2,cx=1,QE=2,Ea=3,dr=0,Jn=1,Ta=2,fr=0,co=1,jr=2,Z_=3,K_=4,JE=5,Zr=100,$E=101,tT=102,eT=103,nT=104,iT=200,aT=201,rT=202,sT=203,Sp=204,Mp=205,oT=206,lT=207,uT=208,cT=209,fT=210,hT=211,dT=212,pT=213,mT=214,Ep=0,Tp=1,bp=2,po=3,Ap=4,Rp=5,Cp=6,wp=7,fx=0,gT=1,vT=2,hr=0,_T=1,yT=2,xT=3,ST=4,MT=5,ET=6,TT=7,hx=300,mo=301,go=302,Dp=303,Up=304,ef=306,Zc=1e3,Qr=1001,Np=1002,fi=1003,bT=1004,uc=1005,Ki=1006,Id=1007,Jr=1008,$i=1009,dx=1010,px=1011,Cl=1012,mm=1013,$r=1014,Qi=1015,zl=1016,gm=1017,vm=1018,wl=1020,mx=35902,gx=35899,vx=1021,_x=1022,Pi=1023,Dl=1026,Ul=1027,_m=1028,ym=1029,yx=1030,xm=1031,Sm=1033,Vc=33776,Xc=33777,kc=33778,qc=33779,Lp=35840,Op=35841,zp=35842,Pp=35843,Ip=36196,Bp=37492,Fp=37496,Hp=37808,Gp=37809,Vp=37810,Xp=37811,kp=37812,qp=37813,Yp=37814,Wp=37815,jp=37816,Zp=37817,Kp=37818,Qp=37819,Jp=37820,$p=37821,tm=36492,em=36494,nm=36495,im=36283,am=36284,rm=36285,sm=36286,AT=3200,RT=3201,xx=0,CT=1,cr="",Ti="srgb",vo="srgb-linear",Kc="linear",ke="srgb",Xs=7680,Q_=519,wT=512,DT=513,UT=514,Sx=515,NT=516,LT=517,OT=518,zT=519,om=35044,PT=35048,J_="300 es",Ji=2e3,Qc=2001;class xo{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const l=r[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const l=r.slice(0);for(let c=0,h=l.length;c<h;c++)l[c].call(this,e);e.target=null}}}const In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let $_=1234567;const fo=Math.PI/180,Nl=180/Math.PI;function Aa(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(In[o&255]+In[o>>8&255]+In[o>>16&255]+In[o>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[i&63|128]+In[i>>8&255]+"-"+In[i>>16&255]+In[i>>24&255]+In[r&255]+In[r>>8&255]+In[r>>16&255]+In[r>>24&255]).toLowerCase()}function _e(o,e,i){return Math.max(e,Math.min(i,o))}function Mm(o,e){return(o%e+e)%e}function IT(o,e,i,r,l){return r+(o-e)*(l-r)/(i-e)}function BT(o,e,i){return o!==e?(i-o)/(e-o):0}function bl(o,e,i){return(1-i)*o+i*e}function FT(o,e,i,r){return bl(o,e,1-Math.exp(-i*r))}function HT(o,e=1){return e-Math.abs(Mm(o,e*2)-e)}function GT(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*(3-2*o))}function VT(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*o*(o*(o*6-15)+10))}function XT(o,e){return o+Math.floor(Math.random()*(e-o+1))}function kT(o,e){return o+Math.random()*(e-o)}function qT(o){return o*(.5-Math.random())}function YT(o){o!==void 0&&($_=o);let e=$_+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function WT(o){return o*fo}function jT(o){return o*Nl}function ZT(o){return(o&o-1)===0&&o!==0}function KT(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function QT(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function JT(o,e,i,r,l){const c=Math.cos,h=Math.sin,d=c(i/2),g=h(i/2),m=c((e+r)/2),v=h((e+r)/2),p=c((e-r)/2),y=h((e-r)/2),S=c((r-e)/2),E=h((r-e)/2);switch(l){case"XYX":o.set(d*v,g*p,g*y,d*m);break;case"YZY":o.set(g*y,d*v,g*p,d*m);break;case"ZXZ":o.set(g*p,g*y,d*v,d*m);break;case"XZX":o.set(d*v,g*E,g*S,d*m);break;case"YXY":o.set(g*S,d*v,g*E,d*m);break;case"ZYZ":o.set(g*E,g*S,d*v,d*m);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function zi(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function He(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const $T={DEG2RAD:fo,RAD2DEG:Nl,generateUUID:Aa,clamp:_e,euclideanModulo:Mm,mapLinear:IT,inverseLerp:BT,lerp:bl,damp:FT,pingpong:HT,smoothstep:GT,smootherstep:VT,randInt:XT,randFloat:kT,randFloatSpread:qT,seededRandom:YT,degToRad:WT,radToDeg:jT,isPowerOfTwo:ZT,ceilPowerOfTwo:KT,floorPowerOfTwo:QT,setQuaternionFromProperEuler:JT,normalize:He,denormalize:zi};class Jt{constructor(e=0,i=0){Jt.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,l=e.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=_e(this.x,e.x,i.x),this.y=_e(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=_e(this.x,e,i),this.y=_e(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(_e(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(_e(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),l=Math.sin(i),c=this.x-e.x,h=this.y-e.y;return this.x=c*r-h*l+e.x,this.y=c*l+h*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Pl{constructor(e=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=l}static slerpFlat(e,i,r,l,c,h,d){let g=r[l+0],m=r[l+1],v=r[l+2],p=r[l+3];const y=c[h+0],S=c[h+1],E=c[h+2],T=c[h+3];if(d===0){e[i+0]=g,e[i+1]=m,e[i+2]=v,e[i+3]=p;return}if(d===1){e[i+0]=y,e[i+1]=S,e[i+2]=E,e[i+3]=T;return}if(p!==T||g!==y||m!==S||v!==E){let M=1-d;const x=g*y+m*S+v*E+p*T,O=x>=0?1:-1,N=1-x*x;if(N>Number.EPSILON){const F=Math.sqrt(N),z=Math.atan2(F,x*O);M=Math.sin(M*z)/F,d=Math.sin(d*z)/F}const D=d*O;if(g=g*M+y*D,m=m*M+S*D,v=v*M+E*D,p=p*M+T*D,M===1-d){const F=1/Math.sqrt(g*g+m*m+v*v+p*p);g*=F,m*=F,v*=F,p*=F}}e[i]=g,e[i+1]=m,e[i+2]=v,e[i+3]=p}static multiplyQuaternionsFlat(e,i,r,l,c,h){const d=r[l],g=r[l+1],m=r[l+2],v=r[l+3],p=c[h],y=c[h+1],S=c[h+2],E=c[h+3];return e[i]=d*E+v*p+g*S-m*y,e[i+1]=g*E+v*y+m*p-d*S,e[i+2]=m*E+v*S+d*y-g*p,e[i+3]=v*E-d*p-g*y-m*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,l){return this._x=e,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,l=e._y,c=e._z,h=e._order,d=Math.cos,g=Math.sin,m=d(r/2),v=d(l/2),p=d(c/2),y=g(r/2),S=g(l/2),E=g(c/2);switch(h){case"XYZ":this._x=y*v*p+m*S*E,this._y=m*S*p-y*v*E,this._z=m*v*E+y*S*p,this._w=m*v*p-y*S*E;break;case"YXZ":this._x=y*v*p+m*S*E,this._y=m*S*p-y*v*E,this._z=m*v*E-y*S*p,this._w=m*v*p+y*S*E;break;case"ZXY":this._x=y*v*p-m*S*E,this._y=m*S*p+y*v*E,this._z=m*v*E+y*S*p,this._w=m*v*p-y*S*E;break;case"ZYX":this._x=y*v*p-m*S*E,this._y=m*S*p+y*v*E,this._z=m*v*E-y*S*p,this._w=m*v*p+y*S*E;break;case"YZX":this._x=y*v*p+m*S*E,this._y=m*S*p+y*v*E,this._z=m*v*E-y*S*p,this._w=m*v*p-y*S*E;break;case"XZY":this._x=y*v*p-m*S*E,this._y=m*S*p-y*v*E,this._z=m*v*E+y*S*p,this._w=m*v*p+y*S*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,l=Math.sin(r);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],l=i[4],c=i[8],h=i[1],d=i[5],g=i[9],m=i[2],v=i[6],p=i[10],y=r+d+p;if(y>0){const S=.5/Math.sqrt(y+1);this._w=.25/S,this._x=(v-g)*S,this._y=(c-m)*S,this._z=(h-l)*S}else if(r>d&&r>p){const S=2*Math.sqrt(1+r-d-p);this._w=(v-g)/S,this._x=.25*S,this._y=(l+h)/S,this._z=(c+m)/S}else if(d>p){const S=2*Math.sqrt(1+d-r-p);this._w=(c-m)/S,this._x=(l+h)/S,this._y=.25*S,this._z=(g+v)/S}else{const S=2*Math.sqrt(1+p-r-d);this._w=(h-l)/S,this._x=(c+m)/S,this._y=(g+v)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_e(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,l=e._y,c=e._z,h=e._w,d=i._x,g=i._y,m=i._z,v=i._w;return this._x=r*v+h*d+l*m-c*g,this._y=l*v+h*g+c*d-r*m,this._z=c*v+h*m+r*g-l*d,this._w=h*v-r*d-l*g-c*m,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const r=this._x,l=this._y,c=this._z,h=this._w;let d=h*e._w+r*e._x+l*e._y+c*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=r,this._y=l,this._z=c,this;const g=1-d*d;if(g<=Number.EPSILON){const S=1-i;return this._w=S*h+i*this._w,this._x=S*r+i*this._x,this._y=S*l+i*this._y,this._z=S*c+i*this._z,this.normalize(),this}const m=Math.sqrt(g),v=Math.atan2(m,d),p=Math.sin((1-i)*v)/m,y=Math.sin(i*v)/m;return this._w=h*p+this._w*y,this._x=r*p+this._x*y,this._y=l*p+this._y*y,this._z=c*p+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),c=Math.sqrt(r);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Y{constructor(e=0,i=0,r=0){Y.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(ty.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(ty.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*r+c[6]*l,this.y=c[1]*i+c[4]*r+c[7]*l,this.z=c[2]*i+c[5]*r+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,c=e.elements,h=1/(c[3]*i+c[7]*r+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*r+c[8]*l+c[12])*h,this.y=(c[1]*i+c[5]*r+c[9]*l+c[13])*h,this.z=(c[2]*i+c[6]*r+c[10]*l+c[14])*h,this}applyQuaternion(e){const i=this.x,r=this.y,l=this.z,c=e.x,h=e.y,d=e.z,g=e.w,m=2*(h*l-d*r),v=2*(d*i-c*l),p=2*(c*r-h*i);return this.x=i+g*m+h*p-d*v,this.y=r+g*v+d*m-c*p,this.z=l+g*p+c*v-h*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*r+c[8]*l,this.y=c[1]*i+c[5]*r+c[9]*l,this.z=c[2]*i+c[6]*r+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=_e(this.x,e.x,i.x),this.y=_e(this.y,e.y,i.y),this.z=_e(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=_e(this.x,e,i),this.y=_e(this.y,e,i),this.z=_e(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(_e(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,l=e.y,c=e.z,h=i.x,d=i.y,g=i.z;return this.x=l*g-c*d,this.y=c*h-r*g,this.z=r*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Bd.copy(this).projectOnVector(e),this.sub(Bd)}reflect(e){return this.sub(Bd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(_e(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,l=this.z-e.z;return i*i+r*r+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const l=Math.sin(i)*e;return this.x=l*Math.sin(r),this.y=Math.cos(i)*e,this.z=l*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Bd=new Y,ty=new Pl;class pe{constructor(e,i,r,l,c,h,d,g,m){pe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,l,c,h,d,g,m)}set(e,i,r,l,c,h,d,g,m){const v=this.elements;return v[0]=e,v[1]=l,v[2]=d,v[3]=i,v[4]=c,v[5]=g,v[6]=r,v[7]=h,v[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,c=this.elements,h=r[0],d=r[3],g=r[6],m=r[1],v=r[4],p=r[7],y=r[2],S=r[5],E=r[8],T=l[0],M=l[3],x=l[6],O=l[1],N=l[4],D=l[7],F=l[2],z=l[5],P=l[8];return c[0]=h*T+d*O+g*F,c[3]=h*M+d*N+g*z,c[6]=h*x+d*D+g*P,c[1]=m*T+v*O+p*F,c[4]=m*M+v*N+p*z,c[7]=m*x+v*D+p*P,c[2]=y*T+S*O+E*F,c[5]=y*M+S*N+E*z,c[8]=y*x+S*D+E*P,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],h=e[4],d=e[5],g=e[6],m=e[7],v=e[8];return i*h*v-i*d*m-r*c*v+r*d*g+l*c*m-l*h*g}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],h=e[4],d=e[5],g=e[6],m=e[7],v=e[8],p=v*h-d*m,y=d*g-v*c,S=m*c-h*g,E=i*p+r*y+l*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/E;return e[0]=p*T,e[1]=(l*m-v*r)*T,e[2]=(d*r-l*h)*T,e[3]=y*T,e[4]=(v*i-l*g)*T,e[5]=(l*c-d*i)*T,e[6]=S*T,e[7]=(r*g-m*i)*T,e[8]=(h*i-r*c)*T,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,l,c,h,d){const g=Math.cos(c),m=Math.sin(c);return this.set(r*g,r*m,-r*(g*h+m*d)+h+e,-l*m,l*g,-l*(-m*h+g*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(Fd.makeScale(e,i)),this}rotate(e){return this.premultiply(Fd.makeRotation(-e)),this}translate(e,i){return this.premultiply(Fd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Fd=new pe;function Mx(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Ll(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function t1(){const o=Ll("canvas");return o.style.display="block",o}const ey={};function Ol(o){o in ey||(ey[o]=!0,console.warn(o))}function e1(o,e,i){return new Promise(function(r,l){function c(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:r()}}setTimeout(c,i)})}const ny=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),iy=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function n1(){const o={enabled:!0,workingColorSpace:vo,spaces:{},convert:function(l,c,h){return this.enabled===!1||c===h||!c||!h||(this.spaces[c].transfer===ke&&(l.r=Ra(l.r),l.g=Ra(l.g),l.b=Ra(l.b)),this.spaces[c].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===ke&&(l.r=ho(l.r),l.g=ho(l.g),l.b=ho(l.b))),l},workingToColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},colorSpaceToWorking:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===cr?Kc:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,h){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,c){return Ol("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(l,c)},toWorkingColorSpace:function(l,c){return Ol("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(l,c)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[vo]:{primaries:e,whitePoint:r,transfer:Kc,toXYZ:ny,fromXYZ:iy,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ti},outputColorSpaceConfig:{drawingBufferColorSpace:Ti}},[Ti]:{primaries:e,whitePoint:r,transfer:ke,toXYZ:ny,fromXYZ:iy,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ti}}}),o}const Ue=n1();function Ra(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function ho(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let ks;class i1{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{ks===void 0&&(ks=Ll("canvas")),ks.width=e.width,ks.height=e.height;const l=ks.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),r=ks}return r.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Ll("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const l=r.getImageData(0,0,e.width,e.height),c=l.data;for(let h=0;h<c.length;h++)c[h]=Ra(c[h]/255)*255;return r.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(Ra(i[r]/255)*255):i[r]=Ra(i[r]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let a1=0;class Em{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:a1++}),this.uuid=Aa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?e.set(i.displayHeight,i.displayWidth,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?c.push(Hd(l[h].image)):c.push(Hd(l[h]))}else c=Hd(l);r.url=c}return i||(e.images[this.uuid]=r),r}}function Hd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?i1.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let r1=0;const Gd=new Y;class Ln extends xo{constructor(e=Ln.DEFAULT_IMAGE,i=Ln.DEFAULT_MAPPING,r=Qr,l=Qr,c=Ki,h=Jr,d=Pi,g=$i,m=Ln.DEFAULT_ANISOTROPY,v=cr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:r1++}),this.uuid=Aa(),this.name="",this.source=new Em(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=c,this.minFilter=h,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=g,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Gd).x}get height(){return this.source.getSize(Gd).y}get depth(){return this.source.getSize(Gd).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const r=e[i];if(r===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}l&&r&&l.isVector2&&r.isVector2||l&&r&&l.isVector3&&r.isVector3||l&&r&&l.isMatrix3&&r.isMatrix3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zc:e.x=e.x-Math.floor(e.x);break;case Qr:e.x=e.x<0?0:1;break;case Np:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zc:e.y=e.y-Math.floor(e.y);break;case Qr:e.y=e.y<0?0:1;break;case Np:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=hx;Ln.DEFAULT_ANISOTROPY=1;class sn{constructor(e=0,i=0,r=0,l=1){sn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,l){return this.x=e,this.y=i,this.z=r,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,c=this.w,h=e.elements;return this.x=h[0]*i+h[4]*r+h[8]*l+h[12]*c,this.y=h[1]*i+h[5]*r+h[9]*l+h[13]*c,this.z=h[2]*i+h[6]*r+h[10]*l+h[14]*c,this.w=h[3]*i+h[7]*r+h[11]*l+h[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,l,c;const g=e.elements,m=g[0],v=g[4],p=g[8],y=g[1],S=g[5],E=g[9],T=g[2],M=g[6],x=g[10];if(Math.abs(v-y)<.01&&Math.abs(p-T)<.01&&Math.abs(E-M)<.01){if(Math.abs(v+y)<.1&&Math.abs(p+T)<.1&&Math.abs(E+M)<.1&&Math.abs(m+S+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const N=(m+1)/2,D=(S+1)/2,F=(x+1)/2,z=(v+y)/4,P=(p+T)/4,G=(E+M)/4;return N>D&&N>F?N<.01?(r=0,l=.707106781,c=.707106781):(r=Math.sqrt(N),l=z/r,c=P/r):D>F?D<.01?(r=.707106781,l=0,c=.707106781):(l=Math.sqrt(D),r=z/l,c=G/l):F<.01?(r=.707106781,l=.707106781,c=0):(c=Math.sqrt(F),r=P/c,l=G/c),this.set(r,l,c,i),this}let O=Math.sqrt((M-E)*(M-E)+(p-T)*(p-T)+(y-v)*(y-v));return Math.abs(O)<.001&&(O=1),this.x=(M-E)/O,this.y=(p-T)/O,this.z=(y-v)/O,this.w=Math.acos((m+S+x-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=_e(this.x,e.x,i.x),this.y=_e(this.y,e.y,i.y),this.z=_e(this.z,e.z,i.z),this.w=_e(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=_e(this.x,e,i),this.y=_e(this.y,e,i),this.z=_e(this.z,e,i),this.w=_e(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(_e(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class s1 extends xo{constructor(e=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ki,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=r.depth,this.scissor=new sn(0,0,e,i),this.scissorTest=!1,this.viewport=new sn(0,0,e,i);const l={width:e,height:i,depth:r.depth},c=new Ln(l);this.textures=[];const h=r.count;for(let d=0;d<h;d++)this.textures[d]=c.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(e={}){const i={minFilter:Ki,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=r,this.textures[l].isArrayTexture=this.textures[l].image.depth>1;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new Em(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ts extends s1{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class Ex extends Ln{constructor(e=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=fi,this.minFilter=fi,this.wrapR=Qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class o1 extends Ln{constructor(e=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=fi,this.minFilter=fi,this.wrapR=Qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class es{constructor(e=new Y(1/0,1/0,1/0),i=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Ui.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Ui.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Ui.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const c=r.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=c.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Ui):Ui.fromBufferAttribute(c,h),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),cc.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),cc.copy(r.boundingBox)),cc.applyMatrix4(e.matrixWorld),this.union(cc)}const l=e.children;for(let c=0,h=l.length;c<h;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pl),fc.subVectors(this.max,pl),qs.subVectors(e.a,pl),Ys.subVectors(e.b,pl),Ws.subVectors(e.c,pl),ar.subVectors(Ys,qs),rr.subVectors(Ws,Ys),Hr.subVectors(qs,Ws);let i=[0,-ar.z,ar.y,0,-rr.z,rr.y,0,-Hr.z,Hr.y,ar.z,0,-ar.x,rr.z,0,-rr.x,Hr.z,0,-Hr.x,-ar.y,ar.x,0,-rr.y,rr.x,0,-Hr.y,Hr.x,0];return!Vd(i,qs,Ys,Ws,fc)||(i=[1,0,0,0,1,0,0,0,1],!Vd(i,qs,Ys,Ws,fc))?!1:(hc.crossVectors(ar,rr),i=[hc.x,hc.y,hc.z],Vd(i,qs,Ys,Ws,fc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_a[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_a[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_a[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_a[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_a[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_a[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_a[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_a[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_a),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const _a=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Ui=new Y,cc=new es,qs=new Y,Ys=new Y,Ws=new Y,ar=new Y,rr=new Y,Hr=new Y,pl=new Y,fc=new Y,hc=new Y,Gr=new Y;function Vd(o,e,i,r,l){for(let c=0,h=o.length-3;c<=h;c+=3){Gr.fromArray(o,c);const d=l.x*Math.abs(Gr.x)+l.y*Math.abs(Gr.y)+l.z*Math.abs(Gr.z),g=e.dot(Gr),m=i.dot(Gr),v=r.dot(Gr);if(Math.max(-Math.max(g,m,v),Math.min(g,m,v))>d)return!1}return!0}const l1=new es,ml=new Y,Xd=new Y;class ns{constructor(e=new Y,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):l1.setFromPoints(e).getCenter(r);let l=0;for(let c=0,h=e.length;c<h;c++)l=Math.max(l,r.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ml.subVectors(e,this.center);const i=ml.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(ml,l/r),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ml.copy(e.center).add(Xd)),this.expandByPoint(ml.copy(e.center).sub(Xd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ya=new Y,kd=new Y,dc=new Y,sr=new Y,qd=new Y,pc=new Y,Yd=new Y;class Tm{constructor(e=new Y,i=new Y(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ya)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=ya.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(ya.copy(this.origin).addScaledVector(this.direction,i),ya.distanceToSquared(e))}distanceSqToSegment(e,i,r,l){kd.copy(e).add(i).multiplyScalar(.5),dc.copy(i).sub(e).normalize(),sr.copy(this.origin).sub(kd);const c=e.distanceTo(i)*.5,h=-this.direction.dot(dc),d=sr.dot(this.direction),g=-sr.dot(dc),m=sr.lengthSq(),v=Math.abs(1-h*h);let p,y,S,E;if(v>0)if(p=h*g-d,y=h*d-g,E=c*v,p>=0)if(y>=-E)if(y<=E){const T=1/v;p*=T,y*=T,S=p*(p+h*y+2*d)+y*(h*p+y+2*g)+m}else y=c,p=Math.max(0,-(h*y+d)),S=-p*p+y*(y+2*g)+m;else y=-c,p=Math.max(0,-(h*y+d)),S=-p*p+y*(y+2*g)+m;else y<=-E?(p=Math.max(0,-(-h*c+d)),y=p>0?-c:Math.min(Math.max(-c,-g),c),S=-p*p+y*(y+2*g)+m):y<=E?(p=0,y=Math.min(Math.max(-c,-g),c),S=y*(y+2*g)+m):(p=Math.max(0,-(h*c+d)),y=p>0?c:Math.min(Math.max(-c,-g),c),S=-p*p+y*(y+2*g)+m);else y=h>0?-c:c,p=Math.max(0,-(h*y+d)),S=-p*p+y*(y+2*g)+m;return r&&r.copy(this.origin).addScaledVector(this.direction,p),l&&l.copy(kd).addScaledVector(dc,y),S}intersectSphere(e,i){ya.subVectors(e.center,this.origin);const r=ya.dot(this.direction),l=ya.dot(ya)-r*r,c=e.radius*e.radius;if(l>c)return null;const h=Math.sqrt(c-l),d=r-h,g=r+h;return g<0?null:d<0?this.at(g,i):this.at(d,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,l,c,h,d,g;const m=1/this.direction.x,v=1/this.direction.y,p=1/this.direction.z,y=this.origin;return m>=0?(r=(e.min.x-y.x)*m,l=(e.max.x-y.x)*m):(r=(e.max.x-y.x)*m,l=(e.min.x-y.x)*m),v>=0?(c=(e.min.y-y.y)*v,h=(e.max.y-y.y)*v):(c=(e.max.y-y.y)*v,h=(e.min.y-y.y)*v),r>h||c>l||((c>r||isNaN(r))&&(r=c),(h<l||isNaN(l))&&(l=h),p>=0?(d=(e.min.z-y.z)*p,g=(e.max.z-y.z)*p):(d=(e.max.z-y.z)*p,g=(e.min.z-y.z)*p),r>g||d>l)||((d>r||r!==r)&&(r=d),(g<l||l!==l)&&(l=g),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(e){return this.intersectBox(e,ya)!==null}intersectTriangle(e,i,r,l,c){qd.subVectors(i,e),pc.subVectors(r,e),Yd.crossVectors(qd,pc);let h=this.direction.dot(Yd),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;sr.subVectors(this.origin,e);const g=d*this.direction.dot(pc.crossVectors(sr,pc));if(g<0)return null;const m=d*this.direction.dot(qd.cross(sr));if(m<0||g+m>h)return null;const v=-d*sr.dot(Yd);return v<0?null:this.at(v/h,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qe{constructor(e,i,r,l,c,h,d,g,m,v,p,y,S,E,T,M){qe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,l,c,h,d,g,m,v,p,y,S,E,T,M)}set(e,i,r,l,c,h,d,g,m,v,p,y,S,E,T,M){const x=this.elements;return x[0]=e,x[4]=i,x[8]=r,x[12]=l,x[1]=c,x[5]=h,x[9]=d,x[13]=g,x[2]=m,x[6]=v,x[10]=p,x[14]=y,x[3]=S,x[7]=E,x[11]=T,x[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qe().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,r=e.elements,l=1/js.setFromMatrixColumn(e,0).length(),c=1/js.setFromMatrixColumn(e,1).length(),h=1/js.setFromMatrixColumn(e,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*c,i[5]=r[5]*c,i[6]=r[6]*c,i[7]=0,i[8]=r[8]*h,i[9]=r[9]*h,i[10]=r[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,l=e.y,c=e.z,h=Math.cos(r),d=Math.sin(r),g=Math.cos(l),m=Math.sin(l),v=Math.cos(c),p=Math.sin(c);if(e.order==="XYZ"){const y=h*v,S=h*p,E=d*v,T=d*p;i[0]=g*v,i[4]=-g*p,i[8]=m,i[1]=S+E*m,i[5]=y-T*m,i[9]=-d*g,i[2]=T-y*m,i[6]=E+S*m,i[10]=h*g}else if(e.order==="YXZ"){const y=g*v,S=g*p,E=m*v,T=m*p;i[0]=y+T*d,i[4]=E*d-S,i[8]=h*m,i[1]=h*p,i[5]=h*v,i[9]=-d,i[2]=S*d-E,i[6]=T+y*d,i[10]=h*g}else if(e.order==="ZXY"){const y=g*v,S=g*p,E=m*v,T=m*p;i[0]=y-T*d,i[4]=-h*p,i[8]=E+S*d,i[1]=S+E*d,i[5]=h*v,i[9]=T-y*d,i[2]=-h*m,i[6]=d,i[10]=h*g}else if(e.order==="ZYX"){const y=h*v,S=h*p,E=d*v,T=d*p;i[0]=g*v,i[4]=E*m-S,i[8]=y*m+T,i[1]=g*p,i[5]=T*m+y,i[9]=S*m-E,i[2]=-m,i[6]=d*g,i[10]=h*g}else if(e.order==="YZX"){const y=h*g,S=h*m,E=d*g,T=d*m;i[0]=g*v,i[4]=T-y*p,i[8]=E*p+S,i[1]=p,i[5]=h*v,i[9]=-d*v,i[2]=-m*v,i[6]=S*p+E,i[10]=y-T*p}else if(e.order==="XZY"){const y=h*g,S=h*m,E=d*g,T=d*m;i[0]=g*v,i[4]=-p,i[8]=m*v,i[1]=y*p+T,i[5]=h*v,i[9]=S*p-E,i[2]=E*p-S,i[6]=d*v,i[10]=T*p+y}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(u1,e,c1)}lookAt(e,i,r){const l=this.elements;return li.subVectors(e,i),li.lengthSq()===0&&(li.z=1),li.normalize(),or.crossVectors(r,li),or.lengthSq()===0&&(Math.abs(r.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),or.crossVectors(r,li)),or.normalize(),mc.crossVectors(li,or),l[0]=or.x,l[4]=mc.x,l[8]=li.x,l[1]=or.y,l[5]=mc.y,l[9]=li.y,l[2]=or.z,l[6]=mc.z,l[10]=li.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,c=this.elements,h=r[0],d=r[4],g=r[8],m=r[12],v=r[1],p=r[5],y=r[9],S=r[13],E=r[2],T=r[6],M=r[10],x=r[14],O=r[3],N=r[7],D=r[11],F=r[15],z=l[0],P=l[4],G=l[8],w=l[12],C=l[1],V=l[5],it=l[9],ot=l[13],ct=l[2],ht=l[6],q=l[10],ft=l[14],J=l[3],St=l[7],Et=l[11],Nt=l[15];return c[0]=h*z+d*C+g*ct+m*J,c[4]=h*P+d*V+g*ht+m*St,c[8]=h*G+d*it+g*q+m*Et,c[12]=h*w+d*ot+g*ft+m*Nt,c[1]=v*z+p*C+y*ct+S*J,c[5]=v*P+p*V+y*ht+S*St,c[9]=v*G+p*it+y*q+S*Et,c[13]=v*w+p*ot+y*ft+S*Nt,c[2]=E*z+T*C+M*ct+x*J,c[6]=E*P+T*V+M*ht+x*St,c[10]=E*G+T*it+M*q+x*Et,c[14]=E*w+T*ot+M*ft+x*Nt,c[3]=O*z+N*C+D*ct+F*J,c[7]=O*P+N*V+D*ht+F*St,c[11]=O*G+N*it+D*q+F*Et,c[15]=O*w+N*ot+D*ft+F*Nt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],l=e[8],c=e[12],h=e[1],d=e[5],g=e[9],m=e[13],v=e[2],p=e[6],y=e[10],S=e[14],E=e[3],T=e[7],M=e[11],x=e[15];return E*(+c*g*p-l*m*p-c*d*y+r*m*y+l*d*S-r*g*S)+T*(+i*g*S-i*m*y+c*h*y-l*h*S+l*m*v-c*g*v)+M*(+i*m*p-i*d*S-c*h*p+r*h*S+c*d*v-r*m*v)+x*(-l*d*v-i*g*p+i*d*y+l*h*p-r*h*y+r*g*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],h=e[4],d=e[5],g=e[6],m=e[7],v=e[8],p=e[9],y=e[10],S=e[11],E=e[12],T=e[13],M=e[14],x=e[15],O=p*M*m-T*y*m+T*g*S-d*M*S-p*g*x+d*y*x,N=E*y*m-v*M*m-E*g*S+h*M*S+v*g*x-h*y*x,D=v*T*m-E*p*m+E*d*S-h*T*S-v*d*x+h*p*x,F=E*p*g-v*T*g-E*d*y+h*T*y+v*d*M-h*p*M,z=i*O+r*N+l*D+c*F;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/z;return e[0]=O*P,e[1]=(T*y*c-p*M*c-T*l*S+r*M*S+p*l*x-r*y*x)*P,e[2]=(d*M*c-T*g*c+T*l*m-r*M*m-d*l*x+r*g*x)*P,e[3]=(p*g*c-d*y*c-p*l*m+r*y*m+d*l*S-r*g*S)*P,e[4]=N*P,e[5]=(v*M*c-E*y*c+E*l*S-i*M*S-v*l*x+i*y*x)*P,e[6]=(E*g*c-h*M*c-E*l*m+i*M*m+h*l*x-i*g*x)*P,e[7]=(h*y*c-v*g*c+v*l*m-i*y*m-h*l*S+i*g*S)*P,e[8]=D*P,e[9]=(E*p*c-v*T*c-E*r*S+i*T*S+v*r*x-i*p*x)*P,e[10]=(h*T*c-E*d*c+E*r*m-i*T*m-h*r*x+i*d*x)*P,e[11]=(v*d*c-h*p*c-v*r*m+i*p*m+h*r*S-i*d*S)*P,e[12]=F*P,e[13]=(v*T*l-E*p*l+E*r*y-i*T*y-v*r*M+i*p*M)*P,e[14]=(E*d*l-h*T*l-E*r*g+i*T*g+h*r*M-i*d*M)*P,e[15]=(h*p*l-v*d*l+v*r*g-i*p*g-h*r*y+i*d*y)*P,this}scale(e){const i=this.elements,r=e.x,l=e.y,c=e.z;return i[0]*=r,i[4]*=l,i[8]*=c,i[1]*=r,i[5]*=l,i[9]*=c,i[2]*=r,i[6]*=l,i[10]*=c,i[3]*=r,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),l=Math.sin(i),c=1-r,h=e.x,d=e.y,g=e.z,m=c*h,v=c*d;return this.set(m*h+r,m*d-l*g,m*g+l*d,0,m*d+l*g,v*d+r,v*g-l*h,0,m*g-l*d,v*g+l*h,c*g*g+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,l,c,h){return this.set(1,r,c,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,r){const l=this.elements,c=i._x,h=i._y,d=i._z,g=i._w,m=c+c,v=h+h,p=d+d,y=c*m,S=c*v,E=c*p,T=h*v,M=h*p,x=d*p,O=g*m,N=g*v,D=g*p,F=r.x,z=r.y,P=r.z;return l[0]=(1-(T+x))*F,l[1]=(S+D)*F,l[2]=(E-N)*F,l[3]=0,l[4]=(S-D)*z,l[5]=(1-(y+x))*z,l[6]=(M+O)*z,l[7]=0,l[8]=(E+N)*P,l[9]=(M-O)*P,l[10]=(1-(y+T))*P,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,r){const l=this.elements;let c=js.set(l[0],l[1],l[2]).length();const h=js.set(l[4],l[5],l[6]).length(),d=js.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),e.x=l[12],e.y=l[13],e.z=l[14],Ni.copy(this);const m=1/c,v=1/h,p=1/d;return Ni.elements[0]*=m,Ni.elements[1]*=m,Ni.elements[2]*=m,Ni.elements[4]*=v,Ni.elements[5]*=v,Ni.elements[6]*=v,Ni.elements[8]*=p,Ni.elements[9]*=p,Ni.elements[10]*=p,i.setFromRotationMatrix(Ni),r.x=c,r.y=h,r.z=d,this}makePerspective(e,i,r,l,c,h,d=Ji,g=!1){const m=this.elements,v=2*c/(i-e),p=2*c/(r-l),y=(i+e)/(i-e),S=(r+l)/(r-l);let E,T;if(g)E=c/(h-c),T=h*c/(h-c);else if(d===Ji)E=-(h+c)/(h-c),T=-2*h*c/(h-c);else if(d===Qc)E=-h/(h-c),T=-h*c/(h-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=v,m[4]=0,m[8]=y,m[12]=0,m[1]=0,m[5]=p,m[9]=S,m[13]=0,m[2]=0,m[6]=0,m[10]=E,m[14]=T,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,i,r,l,c,h,d=Ji,g=!1){const m=this.elements,v=2/(i-e),p=2/(r-l),y=-(i+e)/(i-e),S=-(r+l)/(r-l);let E,T;if(g)E=1/(h-c),T=h/(h-c);else if(d===Ji)E=-2/(h-c),T=-(h+c)/(h-c);else if(d===Qc)E=-1/(h-c),T=-c/(h-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=v,m[4]=0,m[8]=0,m[12]=y,m[1]=0,m[5]=p,m[9]=0,m[13]=S,m[2]=0,m[6]=0,m[10]=E,m[14]=T,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const js=new Y,Ni=new qe,u1=new Y(0,0,0),c1=new Y(1,1,1),or=new Y,mc=new Y,li=new Y,ay=new qe,ry=new Pl;class ta{constructor(e=0,i=0,r=0,l=ta.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,l=this._order){return this._x=e,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const l=e.elements,c=l[0],h=l[4],d=l[8],g=l[1],m=l[5],v=l[9],p=l[2],y=l[6],S=l[10];switch(i){case"XYZ":this._y=Math.asin(_e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,S),this._z=Math.atan2(-h,c)):(this._x=Math.atan2(y,m),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,S),this._z=Math.atan2(g,m)):(this._y=Math.atan2(-p,c),this._z=0);break;case"ZXY":this._x=Math.asin(_e(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-p,S),this._z=Math.atan2(-h,m)):(this._y=0,this._z=Math.atan2(g,c));break;case"ZYX":this._y=Math.asin(-_e(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(y,S),this._z=Math.atan2(g,c)):(this._x=0,this._z=Math.atan2(-h,m));break;case"YZX":this._z=Math.asin(_e(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(-v,m),this._y=Math.atan2(-p,c)):(this._x=0,this._y=Math.atan2(d,S));break;case"XZY":this._z=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(y,m),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-v,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return ay.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ay,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return ry.setFromEuler(this),this.setFromQuaternion(ry,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ta.DEFAULT_ORDER="XYZ";class Tx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let f1=0;const sy=new Y,Zs=new Pl,xa=new qe,gc=new Y,gl=new Y,h1=new Y,d1=new Pl,oy=new Y(1,0,0),ly=new Y(0,1,0),uy=new Y(0,0,1),cy={type:"added"},p1={type:"removed"},Ks={type:"childadded",child:null},Wd={type:"childremoved",child:null};class gn extends xo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:f1++}),this.uuid=Aa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gn.DEFAULT_UP.clone();const e=new Y,i=new ta,r=new Pl,l=new Y(1,1,1);function c(){r.setFromEuler(i,!1)}function h(){i.setFromQuaternion(r,void 0,!1)}i._onChange(c),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new qe},normalMatrix:{value:new pe}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=gn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Zs.setFromAxisAngle(e,i),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(e,i){return Zs.setFromAxisAngle(e,i),this.quaternion.premultiply(Zs),this}rotateX(e){return this.rotateOnAxis(oy,e)}rotateY(e){return this.rotateOnAxis(ly,e)}rotateZ(e){return this.rotateOnAxis(uy,e)}translateOnAxis(e,i){return sy.copy(e).applyQuaternion(this.quaternion),this.position.add(sy.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(oy,e)}translateY(e){return this.translateOnAxis(ly,e)}translateZ(e){return this.translateOnAxis(uy,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xa.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?gc.copy(e):gc.set(e,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),gl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xa.lookAt(gl,gc,this.up):xa.lookAt(gc,gl,this.up),this.quaternion.setFromRotationMatrix(xa),l&&(xa.extractRotation(l.matrixWorld),Zs.setFromRotationMatrix(xa),this.quaternion.premultiply(Zs.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cy),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(p1),Wd.child=e,this.dispatchEvent(Wd),Wd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xa.multiply(e.parent.matrixWorld)),e.applyMatrix4(xa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cy),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const h=this.children[r].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gl,e,h1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gl,d1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function c(d,g){return d[g.uuid]===void 0&&(d[g.uuid]=g.toJSON(e)),g.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const g=d.shapes;if(Array.isArray(g))for(let m=0,v=g.length;m<v;m++){const p=g[m];c(e.shapes,p)}else c(e.shapes,g)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let g=0,m=this.material.length;g<m;g++)d.push(c(e.materials,this.material[g]));l.material=d}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const g=this.animations[d];l.animations.push(c(e.animations,g))}}if(i){const d=h(e.geometries),g=h(e.materials),m=h(e.textures),v=h(e.images),p=h(e.shapes),y=h(e.skeletons),S=h(e.animations),E=h(e.nodes);d.length>0&&(r.geometries=d),g.length>0&&(r.materials=g),m.length>0&&(r.textures=m),v.length>0&&(r.images=v),p.length>0&&(r.shapes=p),y.length>0&&(r.skeletons=y),S.length>0&&(r.animations=S),E.length>0&&(r.nodes=E)}return r.object=l,r;function h(d){const g=[];for(const m in d){const v=d[m];delete v.metadata,g.push(v)}return g}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const l=e.children[r];this.add(l.clone())}return this}}gn.DEFAULT_UP=new Y(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Li=new Y,Sa=new Y,jd=new Y,Ma=new Y,Qs=new Y,Js=new Y,fy=new Y,Zd=new Y,Kd=new Y,Qd=new Y,Jd=new sn,$d=new sn,tp=new sn;class ci{constructor(e=new Y,i=new Y,r=new Y){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,l){l.subVectors(r,i),Li.subVectors(e,i),l.cross(Li);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,r,l,c){Li.subVectors(l,i),Sa.subVectors(r,i),jd.subVectors(e,i);const h=Li.dot(Li),d=Li.dot(Sa),g=Li.dot(jd),m=Sa.dot(Sa),v=Sa.dot(jd),p=h*m-d*d;if(p===0)return c.set(0,0,0),null;const y=1/p,S=(m*g-d*v)*y,E=(h*v-d*g)*y;return c.set(1-S-E,E,S)}static containsPoint(e,i,r,l){return this.getBarycoord(e,i,r,l,Ma)===null?!1:Ma.x>=0&&Ma.y>=0&&Ma.x+Ma.y<=1}static getInterpolation(e,i,r,l,c,h,d,g){return this.getBarycoord(e,i,r,l,Ma)===null?(g.x=0,g.y=0,"z"in g&&(g.z=0),"w"in g&&(g.w=0),null):(g.setScalar(0),g.addScaledVector(c,Ma.x),g.addScaledVector(h,Ma.y),g.addScaledVector(d,Ma.z),g)}static getInterpolatedAttribute(e,i,r,l,c,h){return Jd.setScalar(0),$d.setScalar(0),tp.setScalar(0),Jd.fromBufferAttribute(e,i),$d.fromBufferAttribute(e,r),tp.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(Jd,c.x),h.addScaledVector($d,c.y),h.addScaledVector(tp,c.z),h}static isFrontFacing(e,i,r,l){return Li.subVectors(r,i),Sa.subVectors(e,i),Li.cross(Sa).dot(l)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,l){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,r,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Li.subVectors(this.c,this.b),Sa.subVectors(this.a,this.b),Li.cross(Sa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ci.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return ci.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,l,c){return ci.getInterpolation(e,this.a,this.b,this.c,i,r,l,c)}containsPoint(e){return ci.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ci.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,l=this.b,c=this.c;let h,d;Qs.subVectors(l,r),Js.subVectors(c,r),Zd.subVectors(e,r);const g=Qs.dot(Zd),m=Js.dot(Zd);if(g<=0&&m<=0)return i.copy(r);Kd.subVectors(e,l);const v=Qs.dot(Kd),p=Js.dot(Kd);if(v>=0&&p<=v)return i.copy(l);const y=g*p-v*m;if(y<=0&&g>=0&&v<=0)return h=g/(g-v),i.copy(r).addScaledVector(Qs,h);Qd.subVectors(e,c);const S=Qs.dot(Qd),E=Js.dot(Qd);if(E>=0&&S<=E)return i.copy(c);const T=S*m-g*E;if(T<=0&&m>=0&&E<=0)return d=m/(m-E),i.copy(r).addScaledVector(Js,d);const M=v*E-S*p;if(M<=0&&p-v>=0&&S-E>=0)return fy.subVectors(c,l),d=(p-v)/(p-v+(S-E)),i.copy(l).addScaledVector(fy,d);const x=1/(M+T+y);return h=T*x,d=y*x,i.copy(r).addScaledVector(Qs,h).addScaledVector(Js,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const bx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},lr={h:0,s:0,l:0},vc={h:0,s:0,l:0};function ep(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class xe{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Ti){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ue.colorSpaceToWorking(this,i),this}setRGB(e,i,r,l=Ue.workingColorSpace){return this.r=e,this.g=i,this.b=r,Ue.colorSpaceToWorking(this,l),this}setHSL(e,i,r,l=Ue.workingColorSpace){if(e=Mm(e,1),i=_e(i,0,1),r=_e(r,0,1),i===0)this.r=this.g=this.b=r;else{const c=r<=.5?r*(1+i):r+i-r*i,h=2*r-c;this.r=ep(h,c,e+1/3),this.g=ep(h,c,e),this.b=ep(h,c,e-1/3)}return Ue.colorSpaceToWorking(this,l),this}setStyle(e,i=Ti){function r(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Ti){const r=bx[e.toLowerCase()];return r!==void 0?this.setHex(r,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ra(e.r),this.g=Ra(e.g),this.b=Ra(e.b),this}copyLinearToSRGB(e){return this.r=ho(e.r),this.g=ho(e.g),this.b=ho(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ti){return Ue.workingToColorSpace(Bn.copy(this),e),Math.round(_e(Bn.r*255,0,255))*65536+Math.round(_e(Bn.g*255,0,255))*256+Math.round(_e(Bn.b*255,0,255))}getHexString(e=Ti){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Ue.workingColorSpace){Ue.workingToColorSpace(Bn.copy(this),i);const r=Bn.r,l=Bn.g,c=Bn.b,h=Math.max(r,l,c),d=Math.min(r,l,c);let g,m;const v=(d+h)/2;if(d===h)g=0,m=0;else{const p=h-d;switch(m=v<=.5?p/(h+d):p/(2-h-d),h){case r:g=(l-c)/p+(l<c?6:0);break;case l:g=(c-r)/p+2;break;case c:g=(r-l)/p+4;break}g/=6}return e.h=g,e.s=m,e.l=v,e}getRGB(e,i=Ue.workingColorSpace){return Ue.workingToColorSpace(Bn.copy(this),i),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=Ti){Ue.workingToColorSpace(Bn.copy(this),e);const i=Bn.r,r=Bn.g,l=Bn.b;return e!==Ti?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(e,i,r){return this.getHSL(lr),this.setHSL(lr.h+e,lr.s+i,lr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(lr),e.getHSL(vc);const r=bl(lr.h,vc.h,i),l=bl(lr.s,vc.s,i),c=bl(lr.l,vc.l,i);return this.setHSL(r,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*r+c[6]*l,this.g=c[1]*i+c[4]*r+c[7]*l,this.b=c[2]*i+c[5]*r+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bn=new xe;xe.NAMES=bx;let m1=0;class mr extends xo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:m1++}),this.uuid=Aa(),this.name="",this.type="Material",this.blending=co,this.side=dr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sp,this.blendDst=Mp,this.blendEquation=Zr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=po,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Q_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xs,this.stencilZFail=Xs,this.stencilZPass=Xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==co&&(r.blending=this.blending),this.side!==dr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Sp&&(r.blendSrc=this.blendSrc),this.blendDst!==Mp&&(r.blendDst=this.blendDst),this.blendEquation!==Zr&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==po&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Q_&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xs&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Xs&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Xs&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(c){const h=[];for(const d in c){const g=c[d];delete g.metadata,h.push(g)}return h}if(i){const c=l(e.textures),h=l(e.images);c.length>0&&(r.textures=c),h.length>0&&(r.images=h)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let c=0;c!==l;++c)r[c]=i[c].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ax extends mr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ta,this.combine=fx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const mn=new Y,_c=new Jt;let g1=0;class hi{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:g1++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=om,this.updateRanges=[],this.gpuType=Qi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[r+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)_c.fromBufferAttribute(this,i),_c.applyMatrix3(e),this.setXY(i,_c.x,_c.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)mn.fromBufferAttribute(this,i),mn.applyMatrix3(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)mn.fromBufferAttribute(this,i),mn.applyMatrix4(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)mn.fromBufferAttribute(this,i),mn.applyNormalMatrix(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)mn.fromBufferAttribute(this,i),mn.transformDirection(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=zi(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=He(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=zi(i,this.array)),i}setX(e,i){return this.normalized&&(i=He(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=zi(i,this.array)),i}setY(e,i){return this.normalized&&(i=He(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=zi(i,this.array)),i}setZ(e,i){return this.normalized&&(i=He(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=zi(i,this.array)),i}setW(e,i){return this.normalized&&(i=He(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=He(i,this.array),r=He(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,l){return e*=this.itemSize,this.normalized&&(i=He(i,this.array),r=He(r,this.array),l=He(l,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this}setXYZW(e,i,r,l,c){return e*=this.itemSize,this.normalized&&(i=He(i,this.array),r=He(r,this.array),l=He(l,this.array),c=He(c,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==om&&(e.usage=this.usage),e}}class Rx extends hi{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class Cx extends hi{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class on extends hi{constructor(e,i,r){super(new Float32Array(e),i,r)}}let v1=0;const Ei=new qe,np=new gn,$s=new Y,ui=new es,vl=new es,bn=new Y;class An extends xo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:v1++}),this.uuid=Aa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mx(e)?Cx:Rx)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const c=new pe().getNormalMatrix(e);r.applyNormalMatrix(c),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ei.makeRotationFromQuaternion(e),this.applyMatrix4(Ei),this}rotateX(e){return Ei.makeRotationX(e),this.applyMatrix4(Ei),this}rotateY(e){return Ei.makeRotationY(e),this.applyMatrix4(Ei),this}rotateZ(e){return Ei.makeRotationZ(e),this.applyMatrix4(Ei),this}translate(e,i,r){return Ei.makeTranslation(e,i,r),this.applyMatrix4(Ei),this}scale(e,i,r){return Ei.makeScale(e,i,r),this.applyMatrix4(Ei),this}lookAt(e){return np.lookAt(e),np.updateMatrix(),this.applyMatrix4(np.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,c=e.length;l<c;l++){const h=e[l];r.push(h.x,h.y,h.z||0)}this.setAttribute("position",new on(r,3))}else{const r=Math.min(e.length,i.count);for(let l=0;l<r;l++){const c=e[l];i.setXYZ(l,c.x,c.y,c.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new es);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,l=i.length;r<l;r++){const c=i[r];ui.setFromBufferAttribute(c),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ns);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){const r=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),i)for(let c=0,h=i.length;c<h;c++){const d=i[c];vl.setFromBufferAttribute(d),this.morphTargetsRelative?(bn.addVectors(ui.min,vl.min),ui.expandByPoint(bn),bn.addVectors(ui.max,vl.max),ui.expandByPoint(bn)):(ui.expandByPoint(vl.min),ui.expandByPoint(vl.max))}ui.getCenter(r);let l=0;for(let c=0,h=e.count;c<h;c++)bn.fromBufferAttribute(e,c),l=Math.max(l,r.distanceToSquared(bn));if(i)for(let c=0,h=i.length;c<h;c++){const d=i[c],g=this.morphTargetsRelative;for(let m=0,v=d.count;m<v;m++)bn.fromBufferAttribute(d,m),g&&($s.fromBufferAttribute(e,m),bn.add($s)),l=Math.max(l,r.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hi(new Float32Array(4*r.count),4));const h=this.getAttribute("tangent"),d=[],g=[];for(let G=0;G<r.count;G++)d[G]=new Y,g[G]=new Y;const m=new Y,v=new Y,p=new Y,y=new Jt,S=new Jt,E=new Jt,T=new Y,M=new Y;function x(G,w,C){m.fromBufferAttribute(r,G),v.fromBufferAttribute(r,w),p.fromBufferAttribute(r,C),y.fromBufferAttribute(c,G),S.fromBufferAttribute(c,w),E.fromBufferAttribute(c,C),v.sub(m),p.sub(m),S.sub(y),E.sub(y);const V=1/(S.x*E.y-E.x*S.y);isFinite(V)&&(T.copy(v).multiplyScalar(E.y).addScaledVector(p,-S.y).multiplyScalar(V),M.copy(p).multiplyScalar(S.x).addScaledVector(v,-E.x).multiplyScalar(V),d[G].add(T),d[w].add(T),d[C].add(T),g[G].add(M),g[w].add(M),g[C].add(M))}let O=this.groups;O.length===0&&(O=[{start:0,count:e.count}]);for(let G=0,w=O.length;G<w;++G){const C=O[G],V=C.start,it=C.count;for(let ot=V,ct=V+it;ot<ct;ot+=3)x(e.getX(ot+0),e.getX(ot+1),e.getX(ot+2))}const N=new Y,D=new Y,F=new Y,z=new Y;function P(G){F.fromBufferAttribute(l,G),z.copy(F);const w=d[G];N.copy(w),N.sub(F.multiplyScalar(F.dot(w))).normalize(),D.crossVectors(z,w);const V=D.dot(g[G])<0?-1:1;h.setXYZW(G,N.x,N.y,N.z,V)}for(let G=0,w=O.length;G<w;++G){const C=O[G],V=C.start,it=C.count;for(let ot=V,ct=V+it;ot<ct;ot+=3)P(e.getX(ot+0)),P(e.getX(ot+1)),P(e.getX(ot+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new hi(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let y=0,S=r.count;y<S;y++)r.setXYZ(y,0,0,0);const l=new Y,c=new Y,h=new Y,d=new Y,g=new Y,m=new Y,v=new Y,p=new Y;if(e)for(let y=0,S=e.count;y<S;y+=3){const E=e.getX(y+0),T=e.getX(y+1),M=e.getX(y+2);l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,T),h.fromBufferAttribute(i,M),v.subVectors(h,c),p.subVectors(l,c),v.cross(p),d.fromBufferAttribute(r,E),g.fromBufferAttribute(r,T),m.fromBufferAttribute(r,M),d.add(v),g.add(v),m.add(v),r.setXYZ(E,d.x,d.y,d.z),r.setXYZ(T,g.x,g.y,g.z),r.setXYZ(M,m.x,m.y,m.z)}else for(let y=0,S=i.count;y<S;y+=3)l.fromBufferAttribute(i,y+0),c.fromBufferAttribute(i,y+1),h.fromBufferAttribute(i,y+2),v.subVectors(h,c),p.subVectors(l,c),v.cross(p),r.setXYZ(y+0,v.x,v.y,v.z),r.setXYZ(y+1,v.x,v.y,v.z),r.setXYZ(y+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)bn.fromBufferAttribute(e,i),bn.normalize(),e.setXYZ(i,bn.x,bn.y,bn.z)}toNonIndexed(){function e(d,g){const m=d.array,v=d.itemSize,p=d.normalized,y=new m.constructor(g.length*v);let S=0,E=0;for(let T=0,M=g.length;T<M;T++){d.isInterleavedBufferAttribute?S=g[T]*d.data.stride+d.offset:S=g[T]*v;for(let x=0;x<v;x++)y[E++]=m[S++]}return new hi(y,v,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new An,r=this.index.array,l=this.attributes;for(const d in l){const g=l[d],m=e(g,r);i.setAttribute(d,m)}const c=this.morphAttributes;for(const d in c){const g=[],m=c[d];for(let v=0,p=m.length;v<p;v++){const y=m[v],S=e(y,r);g.push(S)}i.morphAttributes[d]=g}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,g=h.length;d<g;d++){const m=h[d];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const g=this.parameters;for(const m in g)g[m]!==void 0&&(e[m]=g[m]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const g in r){const m=r[g];e.data.attributes[g]=m.toJSON(e.data)}const l={};let c=!1;for(const g in this.morphAttributes){const m=this.morphAttributes[g],v=[];for(let p=0,y=m.length;p<y;p++){const S=m[p];v.push(S.toJSON(e.data))}v.length>0&&(l[g]=v,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const l=e.attributes;for(const m in l){const v=l[m];this.setAttribute(m,v.clone(i))}const c=e.morphAttributes;for(const m in c){const v=[],p=c[m];for(let y=0,S=p.length;y<S;y++)v.push(p[y].clone(i));this.morphAttributes[m]=v}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let m=0,v=h.length;m<v;m++){const p=h[m];this.addGroup(p.start,p.count,p.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const g=e.boundingSphere;return g!==null&&(this.boundingSphere=g.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const hy=new qe,Vr=new Tm,yc=new ns,dy=new Y,xc=new Y,Sc=new Y,Mc=new Y,ip=new Y,Ec=new Y,py=new Y,Tc=new Y;class Qn extends gn{constructor(e=new An,i=new Ax){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(e,i){const r=this.geometry,l=r.attributes.position,c=r.morphAttributes.position,h=r.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(c&&d){Ec.set(0,0,0);for(let g=0,m=c.length;g<m;g++){const v=d[g],p=c[g];v!==0&&(ip.fromBufferAttribute(p,e),h?Ec.addScaledVector(ip,v):Ec.addScaledVector(ip.sub(i),v))}i.add(Ec)}return i}raycast(e,i){const r=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),yc.copy(r.boundingSphere),yc.applyMatrix4(c),Vr.copy(e.ray).recast(e.near),!(yc.containsPoint(Vr.origin)===!1&&(Vr.intersectSphere(yc,dy)===null||Vr.origin.distanceToSquared(dy)>(e.far-e.near)**2))&&(hy.copy(c).invert(),Vr.copy(e.ray).applyMatrix4(hy),!(r.boundingBox!==null&&Vr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,Vr)))}_computeIntersections(e,i,r){let l;const c=this.geometry,h=this.material,d=c.index,g=c.attributes.position,m=c.attributes.uv,v=c.attributes.uv1,p=c.attributes.normal,y=c.groups,S=c.drawRange;if(d!==null)if(Array.isArray(h))for(let E=0,T=y.length;E<T;E++){const M=y[E],x=h[M.materialIndex],O=Math.max(M.start,S.start),N=Math.min(d.count,Math.min(M.start+M.count,S.start+S.count));for(let D=O,F=N;D<F;D+=3){const z=d.getX(D),P=d.getX(D+1),G=d.getX(D+2);l=bc(this,x,e,r,m,v,p,z,P,G),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,S.start),T=Math.min(d.count,S.start+S.count);for(let M=E,x=T;M<x;M+=3){const O=d.getX(M),N=d.getX(M+1),D=d.getX(M+2);l=bc(this,h,e,r,m,v,p,O,N,D),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(g!==void 0)if(Array.isArray(h))for(let E=0,T=y.length;E<T;E++){const M=y[E],x=h[M.materialIndex],O=Math.max(M.start,S.start),N=Math.min(g.count,Math.min(M.start+M.count,S.start+S.count));for(let D=O,F=N;D<F;D+=3){const z=D,P=D+1,G=D+2;l=bc(this,x,e,r,m,v,p,z,P,G),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,S.start),T=Math.min(g.count,S.start+S.count);for(let M=E,x=T;M<x;M+=3){const O=M,N=M+1,D=M+2;l=bc(this,h,e,r,m,v,p,O,N,D),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function _1(o,e,i,r,l,c,h,d){let g;if(e.side===Jn?g=r.intersectTriangle(h,c,l,!0,d):g=r.intersectTriangle(l,c,h,e.side===dr,d),g===null)return null;Tc.copy(d),Tc.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(Tc);return m<i.near||m>i.far?null:{distance:m,point:Tc.clone(),object:o}}function bc(o,e,i,r,l,c,h,d,g,m){o.getVertexPosition(d,xc),o.getVertexPosition(g,Sc),o.getVertexPosition(m,Mc);const v=_1(o,e,i,r,xc,Sc,Mc,py);if(v){const p=new Y;ci.getBarycoord(py,xc,Sc,Mc,p),l&&(v.uv=ci.getInterpolatedAttribute(l,d,g,m,p,new Jt)),c&&(v.uv1=ci.getInterpolatedAttribute(c,d,g,m,p,new Jt)),h&&(v.normal=ci.getInterpolatedAttribute(h,d,g,m,p,new Y),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const y={a:d,b:g,c:m,normal:new Y,materialIndex:0};ci.getNormal(xc,Sc,Mc,y.normal),v.face=y,v.barycoord=p}return v}class Il extends An{constructor(e=1,i=1,r=1,l=1,c=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:l,heightSegments:c,depthSegments:h};const d=this;l=Math.floor(l),c=Math.floor(c),h=Math.floor(h);const g=[],m=[],v=[],p=[];let y=0,S=0;E("z","y","x",-1,-1,r,i,e,h,c,0),E("z","y","x",1,-1,r,i,-e,h,c,1),E("x","z","y",1,1,e,r,i,l,h,2),E("x","z","y",1,-1,e,r,-i,l,h,3),E("x","y","z",1,-1,e,i,r,l,c,4),E("x","y","z",-1,-1,e,i,-r,l,c,5),this.setIndex(g),this.setAttribute("position",new on(m,3)),this.setAttribute("normal",new on(v,3)),this.setAttribute("uv",new on(p,2));function E(T,M,x,O,N,D,F,z,P,G,w){const C=D/P,V=F/G,it=D/2,ot=F/2,ct=z/2,ht=P+1,q=G+1;let ft=0,J=0;const St=new Y;for(let Et=0;Et<q;Et++){const Nt=Et*V-ot;for(let ae=0;ae<ht;ae++){const Se=ae*C-it;St[T]=Se*O,St[M]=Nt*N,St[x]=ct,m.push(St.x,St.y,St.z),St[T]=0,St[M]=0,St[x]=z>0?1:-1,v.push(St.x,St.y,St.z),p.push(ae/P),p.push(1-Et/G),ft+=1}}for(let Et=0;Et<G;Et++)for(let Nt=0;Nt<P;Nt++){const ae=y+Nt+ht*Et,Se=y+Nt+ht*(Et+1),B=y+(Nt+1)+ht*(Et+1),tt=y+(Nt+1)+ht*Et;g.push(ae,Se,tt),g.push(Se,B,tt),J+=6}d.addGroup(S,J,w),S+=J,y+=ft}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Il(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function _o(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const l=o[i][r];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=l.clone():Array.isArray(l)?e[i][r]=l.slice():e[i][r]=l}}return e}function qn(o){const e={};for(let i=0;i<o.length;i++){const r=_o(o[i]);for(const l in r)e[l]=r[l]}return e}function y1(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function wx(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ue.workingColorSpace}const x1={clone:_o,merge:qn};var S1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,M1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ea extends mr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=S1,this.fragmentShader=M1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_o(e.uniforms),this.uniformsGroups=y1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class Dx extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=Ji,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ur=new Y,my=new Jt,gy=new Jt;class Oi extends Dx{constructor(e=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Nl*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(fo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Nl*2*Math.atan(Math.tan(fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){ur.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ur.x,ur.y).multiplyScalar(-e/ur.z),ur.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(ur.x,ur.y).multiplyScalar(-e/ur.z)}getViewSize(e,i){return this.getViewBounds(e,my,gy),i.subVectors(gy,my)}setViewOffset(e,i,r,l,c,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(fo*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,c=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const g=h.fullWidth,m=h.fullHeight;c+=h.offsetX*l/g,i-=h.offsetY*r/m,l*=h.width/g,r*=h.height/m}const d=this.filmOffset;d!==0&&(c+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const to=-90,eo=1;class E1 extends gn{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Oi(to,eo,e,i);l.layers=this.layers,this.add(l);const c=new Oi(to,eo,e,i);c.layers=this.layers,this.add(c);const h=new Oi(to,eo,e,i);h.layers=this.layers,this.add(h);const d=new Oi(to,eo,e,i);d.layers=this.layers,this.add(d);const g=new Oi(to,eo,e,i);g.layers=this.layers,this.add(g);const m=new Oi(to,eo,e,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,l,c,h,d,g]=i;for(const m of i)this.remove(m);if(e===Ji)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),g.up.set(0,1,0),g.lookAt(0,0,-1);else if(e===Qc)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),g.up.set(0,-1,0),g.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of i)this.add(m),m.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,h,d,g,m,v]=this.children,p=e.getRenderTarget(),y=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const T=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,l),e.render(i,c),e.setRenderTarget(r,1,l),e.render(i,h),e.setRenderTarget(r,2,l),e.render(i,d),e.setRenderTarget(r,3,l),e.render(i,g),e.setRenderTarget(r,4,l),e.render(i,m),r.texture.generateMipmaps=T,e.setRenderTarget(r,5,l),e.render(i,v),e.setRenderTarget(p,y,S),e.xr.enabled=E,r.texture.needsPMREMUpdate=!0}}class Ux extends Ln{constructor(e=[],i=mo,r,l,c,h,d,g,m,v){super(e,i,r,l,c,h,d,g,m,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class T1 extends ts{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},l=[r,r,r,r,r,r];this.texture=new Ux(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},l=new Il(5,5,5),c=new ea({name:"CubemapFromEquirect",uniforms:_o(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Jn,blending:fr});c.uniforms.tEquirect.value=i;const h=new Qn(l,c),d=i.minFilter;return i.minFilter===Jr&&(i.minFilter=Ki),new E1(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,r=!0,l=!0){const c=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,r,l);e.setRenderTarget(c)}}class ba extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const b1={type:"move"};class ap{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ba,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ba,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ba,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let l=null,c=null,h=null;const d=this._targetRay,g=this._grip,m=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(m&&e.hand){h=!0;for(const T of e.hand.values()){const M=i.getJointPose(T,r),x=this._getHandJoint(m,T);M!==null&&(x.matrix.fromArray(M.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=M.radius),x.visible=M!==null}const v=m.joints["index-finger-tip"],p=m.joints["thumb-tip"],y=v.position.distanceTo(p.position),S=.02,E=.005;m.inputState.pinching&&y>S+E?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&y<=S-E&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else g!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,r),c!==null&&(g.matrix.fromArray(c.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,c.linearVelocity?(g.hasLinearVelocity=!0,g.linearVelocity.copy(c.linearVelocity)):g.hasLinearVelocity=!1,c.angularVelocity?(g.hasAngularVelocity=!0,g.angularVelocity.copy(c.angularVelocity)):g.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,r),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(b1)))}return d!==null&&(d.visible=l!==null),g!==null&&(g.visible=c!==null),m!==null&&(m.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new ba;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}class A1 extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ta,this.environmentIntensity=1,this.environmentRotation=new ta,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class R1{constructor(e,i){this.isInterleavedBuffer=!0,this.array=e,this.stride=i,this.count=e!==void 0?e.length/i:0,this.usage=om,this.updateRanges=[],this.version=0,this.uuid=Aa()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,i,r){e*=this.stride,r*=i.stride;for(let l=0,c=this.stride;l<c;l++)this.array[e+l]=i.array[r+l];return this}set(e,i=0){return this.array.set(e,i),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Aa()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Aa()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const kn=new Y;class Jc{constructor(e,i,r,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=i,this.offset=r,this.normalized=l}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let i=0,r=this.data.count;i<r;i++)kn.fromBufferAttribute(this,i),kn.applyMatrix4(e),this.setXYZ(i,kn.x,kn.y,kn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)kn.fromBufferAttribute(this,i),kn.applyNormalMatrix(e),this.setXYZ(i,kn.x,kn.y,kn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)kn.fromBufferAttribute(this,i),kn.transformDirection(e),this.setXYZ(i,kn.x,kn.y,kn.z);return this}getComponent(e,i){let r=this.array[e*this.data.stride+this.offset+i];return this.normalized&&(r=zi(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=He(r,this.array)),this.data.array[e*this.data.stride+this.offset+i]=r,this}setX(e,i){return this.normalized&&(i=He(i,this.array)),this.data.array[e*this.data.stride+this.offset]=i,this}setY(e,i){return this.normalized&&(i=He(i,this.array)),this.data.array[e*this.data.stride+this.offset+1]=i,this}setZ(e,i){return this.normalized&&(i=He(i,this.array)),this.data.array[e*this.data.stride+this.offset+2]=i,this}setW(e,i){return this.normalized&&(i=He(i,this.array)),this.data.array[e*this.data.stride+this.offset+3]=i,this}getX(e){let i=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(i=zi(i,this.array)),i}getY(e){let i=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(i=zi(i,this.array)),i}getZ(e){let i=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(i=zi(i,this.array)),i}getW(e){let i=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(i=zi(i,this.array)),i}setXY(e,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(i=He(i,this.array),r=He(r,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=r,this}setXYZ(e,i,r,l){return e=e*this.data.stride+this.offset,this.normalized&&(i=He(i,this.array),r=He(r,this.array),l=He(l,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=r,this.data.array[e+2]=l,this}setXYZW(e,i,r,l,c){return e=e*this.data.stride+this.offset,this.normalized&&(i=He(i,this.array),r=He(r,this.array),l=He(l,this.array),c=He(c,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=r,this.data.array[e+2]=l,this.data.array[e+3]=c,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let r=0;r<this.count;r++){const l=r*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)i.push(this.data.array[l+c])}return new hi(new this.array.constructor(i),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Jc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let r=0;r<this.count;r++){const l=r*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)i.push(this.data.array[l+c])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Nx extends mr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let no;const _l=new Y,io=new Y,ao=new Y,ro=new Jt,yl=new Jt,Lx=new qe,Ac=new Y,xl=new Y,Rc=new Y,vy=new Jt,rp=new Jt,_y=new Jt;class yy extends gn{constructor(e=new Nx){if(super(),this.isSprite=!0,this.type="Sprite",no===void 0){no=new An;const i=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new R1(i,5);no.setIndex([0,1,2,0,2,3]),no.setAttribute("position",new Jc(r,3,0,!1)),no.setAttribute("uv",new Jc(r,2,3,!1))}this.geometry=no,this.material=e,this.center=new Jt(.5,.5),this.count=1}raycast(e,i){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),io.setFromMatrixScale(this.matrixWorld),Lx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ao.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&io.multiplyScalar(-ao.z);const r=this.material.rotation;let l,c;r!==0&&(c=Math.cos(r),l=Math.sin(r));const h=this.center;Cc(Ac.set(-.5,-.5,0),ao,h,io,l,c),Cc(xl.set(.5,-.5,0),ao,h,io,l,c),Cc(Rc.set(.5,.5,0),ao,h,io,l,c),vy.set(0,0),rp.set(1,0),_y.set(1,1);let d=e.ray.intersectTriangle(Ac,xl,Rc,!1,_l);if(d===null&&(Cc(xl.set(-.5,.5,0),ao,h,io,l,c),rp.set(0,1),d=e.ray.intersectTriangle(Ac,Rc,xl,!1,_l),d===null))return;const g=e.ray.origin.distanceTo(_l);g<e.near||g>e.far||i.push({distance:g,point:_l.clone(),uv:ci.getInterpolation(_l,Ac,xl,Rc,vy,rp,_y,new Jt),face:null,object:this})}copy(e,i){return super.copy(e,i),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Cc(o,e,i,r,l,c){ro.subVectors(o,i).addScalar(.5).multiply(r),l!==void 0?(yl.x=c*ro.x-l*ro.y,yl.y=l*ro.x+c*ro.y):yl.copy(ro),o.copy(e),o.x+=yl.x,o.y+=yl.y,o.applyMatrix4(Lx)}class C1 extends Ln{constructor(e=null,i=1,r=1,l,c,h,d,g,m=fi,v=fi,p,y){super(null,h,d,g,m,v,l,c,p,y),this.isDataTexture=!0,this.image={data:e,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xy extends hi{constructor(e,i,r,l=1){super(e,i,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const so=new qe,Sy=new qe,wc=[],My=new es,w1=new qe,Sl=new Qn,Ml=new ns;class ow extends Qn{constructor(e,i,r){super(e,i),this.isInstancedMesh=!0,this.instanceMatrix=new xy(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let l=0;l<r;l++)this.setMatrixAt(l,w1)}computeBoundingBox(){const e=this.geometry,i=this.count;this.boundingBox===null&&(this.boundingBox=new es),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<i;r++)this.getMatrixAt(r,so),My.copy(e.boundingBox).applyMatrix4(so),this.boundingBox.union(My)}computeBoundingSphere(){const e=this.geometry,i=this.count;this.boundingSphere===null&&(this.boundingSphere=new ns),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<i;r++)this.getMatrixAt(r,so),Ml.copy(e.boundingSphere).applyMatrix4(so),this.boundingSphere.union(Ml)}copy(e,i){return super.copy(e,i),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,i){i.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,i){i.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,i){const r=i.morphTargetInfluences,l=this.morphTexture.source.data.data,c=r.length+1,h=e*c+1;for(let d=0;d<r.length;d++)r[d]=l[h+d]}raycast(e,i){const r=this.matrixWorld,l=this.count;if(Sl.geometry=this.geometry,Sl.material=this.material,Sl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ml.copy(this.boundingSphere),Ml.applyMatrix4(r),e.ray.intersectsSphere(Ml)!==!1))for(let c=0;c<l;c++){this.getMatrixAt(c,so),Sy.multiplyMatrices(r,so),Sl.matrixWorld=Sy,Sl.raycast(e,wc);for(let h=0,d=wc.length;h<d;h++){const g=wc[h];g.instanceId=c,g.object=this,i.push(g)}wc.length=0}}setColorAt(e,i){this.instanceColor===null&&(this.instanceColor=new xy(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),i.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,i){i.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,i){const r=i.morphTargetInfluences,l=r.length+1;this.morphTexture===null&&(this.morphTexture=new C1(new Float32Array(l*this.count),l,this.count,_m,Qi));const c=this.morphTexture.source.data.data;let h=0;for(let m=0;m<r.length;m++)h+=r[m];const d=this.geometry.morphTargetsRelative?1:1-h,g=l*e;c[g]=d,c.set(r,g+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const sp=new Y,D1=new Y,U1=new pe;class Yr{constructor(e=new Y(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,l){return this.normal.set(e,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const l=sp.subVectors(r,i).cross(D1.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta(sp),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(e.start).addScaledVector(r,c)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||U1.getNormalMatrix(e),l=this.coplanarPoint(sp).applyMatrix4(e),c=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Xr=new ns,N1=new Jt(.5,.5),Dc=new Y;class bm{constructor(e=new Yr,i=new Yr,r=new Yr,l=new Yr,c=new Yr,h=new Yr){this.planes=[e,i,r,l,c,h]}set(e,i,r,l,c,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(r),d[3].copy(l),d[4].copy(c),d[5].copy(h),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=Ji,r=!1){const l=this.planes,c=e.elements,h=c[0],d=c[1],g=c[2],m=c[3],v=c[4],p=c[5],y=c[6],S=c[7],E=c[8],T=c[9],M=c[10],x=c[11],O=c[12],N=c[13],D=c[14],F=c[15];if(l[0].setComponents(m-h,S-v,x-E,F-O).normalize(),l[1].setComponents(m+h,S+v,x+E,F+O).normalize(),l[2].setComponents(m+d,S+p,x+T,F+N).normalize(),l[3].setComponents(m-d,S-p,x-T,F-N).normalize(),r)l[4].setComponents(g,y,M,D).normalize(),l[5].setComponents(m-g,S-y,x-M,F-D).normalize();else if(l[4].setComponents(m-g,S-y,x-M,F-D).normalize(),i===Ji)l[5].setComponents(m+g,S+y,x+M,F+D).normalize();else if(i===Qc)l[5].setComponents(g,y,M,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Xr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xr)}intersectsSprite(e){Xr.center.set(0,0,0);const i=N1.distanceTo(e.center);return Xr.radius=.7071067811865476+i,Xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xr)}intersectsSphere(e){const i=this.planes,r=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(r)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(Dc.x=l.normal.x>0?e.max.x:e.min.x,Dc.y=l.normal.y>0?e.max.y:e.min.y,Dc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Dc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class lm extends mr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const $c=new Y,tf=new Y,Ey=new qe,El=new Tm,Uc=new ns,op=new Y,Ty=new Y;class um extends gn{constructor(e=new An,i=new lm){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[0];for(let l=1,c=i.count;l<c;l++)$c.fromBufferAttribute(i,l-1),tf.fromBufferAttribute(i,l),r[l]=r[l-1],r[l]+=$c.distanceTo(tf);e.setAttribute("lineDistance",new on(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const r=this.geometry,l=this.matrixWorld,c=e.params.Line.threshold,h=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Uc.copy(r.boundingSphere),Uc.applyMatrix4(l),Uc.radius+=c,e.ray.intersectsSphere(Uc)===!1)return;Ey.copy(l).invert(),El.copy(e.ray).applyMatrix4(Ey);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),g=d*d,m=this.isLineSegments?2:1,v=r.index,y=r.attributes.position;if(v!==null){const S=Math.max(0,h.start),E=Math.min(v.count,h.start+h.count);for(let T=S,M=E-1;T<M;T+=m){const x=v.getX(T),O=v.getX(T+1),N=Nc(this,e,El,g,x,O,T);N&&i.push(N)}if(this.isLineLoop){const T=v.getX(E-1),M=v.getX(S),x=Nc(this,e,El,g,T,M,E-1);x&&i.push(x)}}else{const S=Math.max(0,h.start),E=Math.min(y.count,h.start+h.count);for(let T=S,M=E-1;T<M;T+=m){const x=Nc(this,e,El,g,T,T+1,T);x&&i.push(x)}if(this.isLineLoop){const T=Nc(this,e,El,g,E-1,S,E-1);T&&i.push(T)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function Nc(o,e,i,r,l,c,h){const d=o.geometry.attributes.position;if($c.fromBufferAttribute(d,l),tf.fromBufferAttribute(d,c),i.distanceSqToSegment($c,tf,op,Ty)>r)return;op.applyMatrix4(o.matrixWorld);const m=e.ray.origin.distanceTo(op);if(!(m<e.near||m>e.far))return{distance:m,point:Ty.clone().applyMatrix4(o.matrixWorld),index:h,face:null,faceIndex:null,barycoord:null,object:o}}const by=new Y,Ay=new Y;class L1 extends um{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[];for(let l=0,c=i.count;l<c;l+=2)by.fromBufferAttribute(i,l),Ay.fromBufferAttribute(i,l+1),r[l]=l===0?0:r[l-1],r[l+1]=r[l]+by.distanceTo(Ay);e.setAttribute("lineDistance",new on(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ox extends mr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Ry=new qe,cm=new Tm,Lc=new ns,Oc=new Y;class Cy extends gn{constructor(e=new An,i=new Ox){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,i){const r=this.geometry,l=this.matrixWorld,c=e.params.Points.threshold,h=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Lc.copy(r.boundingSphere),Lc.applyMatrix4(l),Lc.radius+=c,e.ray.intersectsSphere(Lc)===!1)return;Ry.copy(l).invert(),cm.copy(e.ray).applyMatrix4(Ry);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),g=d*d,m=r.index,p=r.attributes.position;if(m!==null){const y=Math.max(0,h.start),S=Math.min(m.count,h.start+h.count);for(let E=y,T=S;E<T;E++){const M=m.getX(E);Oc.fromBufferAttribute(p,M),wy(Oc,M,g,l,e,i,this)}}else{const y=Math.max(0,h.start),S=Math.min(p.count,h.start+h.count);for(let E=y,T=S;E<T;E++)Oc.fromBufferAttribute(p,E),wy(Oc,E,g,l,e,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function wy(o,e,i,r,l,c,h){const d=cm.distanceSqToPoint(o);if(d<i){const g=new Y;cm.closestPointToPoint(o,g),g.applyMatrix4(r);const m=l.ray.origin.distanceTo(g);if(m<l.near||m>l.far)return;c.push({distance:m,distanceToRay:Math.sqrt(d),point:g,index:e,face:null,faceIndex:null,barycoord:null,object:h})}}class O1 extends Ln{constructor(e,i,r,l,c,h,d,g,m){super(e,i,r,l,c,h,d,g,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class zx extends Ln{constructor(e,i,r=$r,l,c,h,d=fi,g=fi,m,v=Dl,p=1){if(v!==Dl&&v!==Ul)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const y={width:e,height:i,depth:p};super(y,l,c,h,d,g,v,r,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Em(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class Px extends Ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ix extends An{constructor(e=1,i=1,r=1,l=32,c=1,h=!1,d=0,g=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:r,radialSegments:l,heightSegments:c,openEnded:h,thetaStart:d,thetaLength:g};const m=this;l=Math.floor(l),c=Math.floor(c);const v=[],p=[],y=[],S=[];let E=0;const T=[],M=r/2;let x=0;O(),h===!1&&(e>0&&N(!0),i>0&&N(!1)),this.setIndex(v),this.setAttribute("position",new on(p,3)),this.setAttribute("normal",new on(y,3)),this.setAttribute("uv",new on(S,2));function O(){const D=new Y,F=new Y;let z=0;const P=(i-e)/r;for(let G=0;G<=c;G++){const w=[],C=G/c,V=C*(i-e)+e;for(let it=0;it<=l;it++){const ot=it/l,ct=ot*g+d,ht=Math.sin(ct),q=Math.cos(ct);F.x=V*ht,F.y=-C*r+M,F.z=V*q,p.push(F.x,F.y,F.z),D.set(ht,P,q).normalize(),y.push(D.x,D.y,D.z),S.push(ot,1-C),w.push(E++)}T.push(w)}for(let G=0;G<l;G++)for(let w=0;w<c;w++){const C=T[w][G],V=T[w+1][G],it=T[w+1][G+1],ot=T[w][G+1];(e>0||w!==0)&&(v.push(C,V,ot),z+=3),(i>0||w!==c-1)&&(v.push(V,it,ot),z+=3)}m.addGroup(x,z,0),x+=z}function N(D){const F=E,z=new Jt,P=new Y;let G=0;const w=D===!0?e:i,C=D===!0?1:-1;for(let it=1;it<=l;it++)p.push(0,M*C,0),y.push(0,C,0),S.push(.5,.5),E++;const V=E;for(let it=0;it<=l;it++){const ct=it/l*g+d,ht=Math.cos(ct),q=Math.sin(ct);P.x=w*q,P.y=M*C,P.z=w*ht,p.push(P.x,P.y,P.z),y.push(0,C,0),z.x=ht*.5+.5,z.y=q*.5*C+.5,S.push(z.x,z.y),E++}for(let it=0;it<l;it++){const ot=F+it,ct=V+it;D===!0?v.push(ct,ct+1,ot):v.push(ct+1,ct,ot),G+=3}m.addGroup(x,G,D===!0?1:2),x+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ix(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}const zc=new Y,Pc=new Y,lp=new Y,Ic=new ci;class lw extends An{constructor(e=null,i=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:i},e!==null){const l=Math.pow(10,4),c=Math.cos(fo*i),h=e.getIndex(),d=e.getAttribute("position"),g=h?h.count:d.count,m=[0,0,0],v=["a","b","c"],p=new Array(3),y={},S=[];for(let E=0;E<g;E+=3){h?(m[0]=h.getX(E),m[1]=h.getX(E+1),m[2]=h.getX(E+2)):(m[0]=E,m[1]=E+1,m[2]=E+2);const{a:T,b:M,c:x}=Ic;if(T.fromBufferAttribute(d,m[0]),M.fromBufferAttribute(d,m[1]),x.fromBufferAttribute(d,m[2]),Ic.getNormal(lp),p[0]=`${Math.round(T.x*l)},${Math.round(T.y*l)},${Math.round(T.z*l)}`,p[1]=`${Math.round(M.x*l)},${Math.round(M.y*l)},${Math.round(M.z*l)}`,p[2]=`${Math.round(x.x*l)},${Math.round(x.y*l)},${Math.round(x.z*l)}`,!(p[0]===p[1]||p[1]===p[2]||p[2]===p[0]))for(let O=0;O<3;O++){const N=(O+1)%3,D=p[O],F=p[N],z=Ic[v[O]],P=Ic[v[N]],G=`${D}_${F}`,w=`${F}_${D}`;w in y&&y[w]?(lp.dot(y[w].normal)<=c&&(S.push(z.x,z.y,z.z),S.push(P.x,P.y,P.z)),y[w]=null):G in y||(y[G]={index0:m[O],index1:m[N],normal:lp.clone()})}}for(const E in y)if(y[E]){const{index0:T,index1:M}=y[E];zc.fromBufferAttribute(d,T),Pc.fromBufferAttribute(d,M),S.push(zc.x,zc.y,zc.z),S.push(Pc.x,Pc.y,Pc.z)}this.setAttribute("position",new on(S,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class wa{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,i){const r=this.getUtoTmapping(e);return this.getPoint(r,i)}getPoints(e=5){const i=[];for(let r=0;r<=e;r++)i.push(this.getPoint(r/e));return i}getSpacedPoints(e=5){const i=[];for(let r=0;r<=e;r++)i.push(this.getPointAt(r/e));return i}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const i=[];let r,l=this.getPoint(0),c=0;i.push(0);for(let h=1;h<=e;h++)r=this.getPoint(h/e),c+=r.distanceTo(l),i.push(c),l=r;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,i=null){const r=this.getLengths();let l=0;const c=r.length;let h;i?h=i:h=e*r[c-1];let d=0,g=c-1,m;for(;d<=g;)if(l=Math.floor(d+(g-d)/2),m=r[l]-h,m<0)d=l+1;else if(m>0)g=l-1;else{g=l;break}if(l=g,r[l]===h)return l/(c-1);const v=r[l],y=r[l+1]-v,S=(h-v)/y;return(l+S)/(c-1)}getTangent(e,i){let l=e-1e-4,c=e+1e-4;l<0&&(l=0),c>1&&(c=1);const h=this.getPoint(l),d=this.getPoint(c),g=i||(h.isVector2?new Jt:new Y);return g.copy(d).sub(h).normalize(),g}getTangentAt(e,i){const r=this.getUtoTmapping(e);return this.getTangent(r,i)}computeFrenetFrames(e,i=!1){const r=new Y,l=[],c=[],h=[],d=new Y,g=new qe;for(let S=0;S<=e;S++){const E=S/e;l[S]=this.getTangentAt(E,new Y)}c[0]=new Y,h[0]=new Y;let m=Number.MAX_VALUE;const v=Math.abs(l[0].x),p=Math.abs(l[0].y),y=Math.abs(l[0].z);v<=m&&(m=v,r.set(1,0,0)),p<=m&&(m=p,r.set(0,1,0)),y<=m&&r.set(0,0,1),d.crossVectors(l[0],r).normalize(),c[0].crossVectors(l[0],d),h[0].crossVectors(l[0],c[0]);for(let S=1;S<=e;S++){if(c[S]=c[S-1].clone(),h[S]=h[S-1].clone(),d.crossVectors(l[S-1],l[S]),d.length()>Number.EPSILON){d.normalize();const E=Math.acos(_e(l[S-1].dot(l[S]),-1,1));c[S].applyMatrix4(g.makeRotationAxis(d,E))}h[S].crossVectors(l[S],c[S])}if(i===!0){let S=Math.acos(_e(c[0].dot(c[e]),-1,1));S/=e,l[0].dot(d.crossVectors(c[0],c[e]))>0&&(S=-S);for(let E=1;E<=e;E++)c[E].applyMatrix4(g.makeRotationAxis(l[E],S*E)),h[E].crossVectors(l[E],c[E])}return{tangents:l,normals:c,binormals:h}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Bx extends wa{constructor(e=0,i=0,r=1,l=1,c=0,h=Math.PI*2,d=!1,g=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=i,this.xRadius=r,this.yRadius=l,this.aStartAngle=c,this.aEndAngle=h,this.aClockwise=d,this.aRotation=g}getPoint(e,i=new Jt){const r=i,l=Math.PI*2;let c=this.aEndAngle-this.aStartAngle;const h=Math.abs(c)<Number.EPSILON;for(;c<0;)c+=l;for(;c>l;)c-=l;c<Number.EPSILON&&(h?c=0:c=l),this.aClockwise===!0&&!h&&(c===l?c=-l:c=c-l);const d=this.aStartAngle+e*c;let g=this.aX+this.xRadius*Math.cos(d),m=this.aY+this.yRadius*Math.sin(d);if(this.aRotation!==0){const v=Math.cos(this.aRotation),p=Math.sin(this.aRotation),y=g-this.aX,S=m-this.aY;g=y*v-S*p+this.aX,m=y*p+S*v+this.aY}return r.set(g,m)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class z1 extends Bx{constructor(e,i,r,l,c,h){super(e,i,r,r,l,c,h),this.isArcCurve=!0,this.type="ArcCurve"}}function Am(){let o=0,e=0,i=0,r=0;function l(c,h,d,g){o=c,e=d,i=-3*c+3*h-2*d-g,r=2*c-2*h+d+g}return{initCatmullRom:function(c,h,d,g,m){l(h,d,m*(d-c),m*(g-h))},initNonuniformCatmullRom:function(c,h,d,g,m,v,p){let y=(h-c)/m-(d-c)/(m+v)+(d-h)/v,S=(d-h)/v-(g-h)/(v+p)+(g-d)/p;y*=v,S*=v,l(h,d,y,S)},calc:function(c){const h=c*c,d=h*c;return o+e*c+i*h+r*d}}}const Bc=new Y,up=new Am,cp=new Am,fp=new Am;class P1 extends wa{constructor(e=[],i=!1,r="centripetal",l=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=i,this.curveType=r,this.tension=l}getPoint(e,i=new Y){const r=i,l=this.points,c=l.length,h=(c-(this.closed?0:1))*e;let d=Math.floor(h),g=h-d;this.closed?d+=d>0?0:(Math.floor(Math.abs(d)/c)+1)*c:g===0&&d===c-1&&(d=c-2,g=1);let m,v;this.closed||d>0?m=l[(d-1)%c]:(Bc.subVectors(l[0],l[1]).add(l[0]),m=Bc);const p=l[d%c],y=l[(d+1)%c];if(this.closed||d+2<c?v=l[(d+2)%c]:(Bc.subVectors(l[c-1],l[c-2]).add(l[c-1]),v=Bc),this.curveType==="centripetal"||this.curveType==="chordal"){const S=this.curveType==="chordal"?.5:.25;let E=Math.pow(m.distanceToSquared(p),S),T=Math.pow(p.distanceToSquared(y),S),M=Math.pow(y.distanceToSquared(v),S);T<1e-4&&(T=1),E<1e-4&&(E=T),M<1e-4&&(M=T),up.initNonuniformCatmullRom(m.x,p.x,y.x,v.x,E,T,M),cp.initNonuniformCatmullRom(m.y,p.y,y.y,v.y,E,T,M),fp.initNonuniformCatmullRom(m.z,p.z,y.z,v.z,E,T,M)}else this.curveType==="catmullrom"&&(up.initCatmullRom(m.x,p.x,y.x,v.x,this.tension),cp.initCatmullRom(m.y,p.y,y.y,v.y,this.tension),fp.initCatmullRom(m.z,p.z,y.z,v.z,this.tension));return r.set(up.calc(g),cp.calc(g),fp.calc(g)),r}copy(e){super.copy(e),this.points=[];for(let i=0,r=e.points.length;i<r;i++){const l=e.points[i];this.points.push(l.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let i=0,r=this.points.length;i<r;i++){const l=this.points[i];e.points.push(l.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let i=0,r=e.points.length;i<r;i++){const l=e.points[i];this.points.push(new Y().fromArray(l))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Dy(o,e,i,r,l){const c=(r-e)*.5,h=(l-i)*.5,d=o*o,g=o*d;return(2*i-2*r+c+h)*g+(-3*i+3*r-2*c-h)*d+c*o+i}function I1(o,e){const i=1-o;return i*i*e}function B1(o,e){return 2*(1-o)*o*e}function F1(o,e){return o*o*e}function Al(o,e,i,r){return I1(o,e)+B1(o,i)+F1(o,r)}function H1(o,e){const i=1-o;return i*i*i*e}function G1(o,e){const i=1-o;return 3*i*i*o*e}function V1(o,e){return 3*(1-o)*o*o*e}function X1(o,e){return o*o*o*e}function Rl(o,e,i,r,l){return H1(o,e)+G1(o,i)+V1(o,r)+X1(o,l)}class k1 extends wa{constructor(e=new Jt,i=new Jt,r=new Jt,l=new Jt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=i,this.v2=r,this.v3=l}getPoint(e,i=new Jt){const r=i,l=this.v0,c=this.v1,h=this.v2,d=this.v3;return r.set(Rl(e,l.x,c.x,h.x,d.x),Rl(e,l.y,c.y,h.y,d.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class q1 extends wa{constructor(e=new Y,i=new Y,r=new Y,l=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=i,this.v2=r,this.v3=l}getPoint(e,i=new Y){const r=i,l=this.v0,c=this.v1,h=this.v2,d=this.v3;return r.set(Rl(e,l.x,c.x,h.x,d.x),Rl(e,l.y,c.y,h.y,d.y),Rl(e,l.z,c.z,h.z,d.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Y1 extends wa{constructor(e=new Jt,i=new Jt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=i}getPoint(e,i=new Jt){const r=i;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,i){return this.getPoint(e,i)}getTangent(e,i=new Jt){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,i){return this.getTangent(e,i)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class W1 extends wa{constructor(e=new Y,i=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=i}getPoint(e,i=new Y){const r=i;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,i){return this.getPoint(e,i)}getTangent(e,i=new Y){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,i){return this.getTangent(e,i)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class j1 extends wa{constructor(e=new Jt,i=new Jt,r=new Jt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=i,this.v2=r}getPoint(e,i=new Jt){const r=i,l=this.v0,c=this.v1,h=this.v2;return r.set(Al(e,l.x,c.x,h.x),Al(e,l.y,c.y,h.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Rm extends wa{constructor(e=new Y,i=new Y,r=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=i,this.v2=r}getPoint(e,i=new Y){const r=i,l=this.v0,c=this.v1,h=this.v2;return r.set(Al(e,l.x,c.x,h.x),Al(e,l.y,c.y,h.y),Al(e,l.z,c.z,h.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Z1 extends wa{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,i=new Jt){const r=i,l=this.points,c=(l.length-1)*e,h=Math.floor(c),d=c-h,g=l[h===0?h:h-1],m=l[h],v=l[h>l.length-2?l.length-1:h+1],p=l[h>l.length-3?l.length-1:h+2];return r.set(Dy(d,g.x,m.x,v.x,p.x),Dy(d,g.y,m.y,v.y,p.y)),r}copy(e){super.copy(e),this.points=[];for(let i=0,r=e.points.length;i<r;i++){const l=e.points[i];this.points.push(l.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let i=0,r=this.points.length;i<r;i++){const l=this.points[i];e.points.push(l.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let i=0,r=e.points.length;i<r;i++){const l=e.points[i];this.points.push(new Jt().fromArray(l))}return this}}var K1=Object.freeze({__proto__:null,ArcCurve:z1,CatmullRomCurve3:P1,CubicBezierCurve:k1,CubicBezierCurve3:q1,EllipseCurve:Bx,LineCurve:Y1,LineCurve3:W1,QuadraticBezierCurve:j1,QuadraticBezierCurve3:Rm,SplineCurve:Z1});class Bl extends An{constructor(e=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:l};const c=e/2,h=i/2,d=Math.floor(r),g=Math.floor(l),m=d+1,v=g+1,p=e/d,y=i/g,S=[],E=[],T=[],M=[];for(let x=0;x<v;x++){const O=x*y-h;for(let N=0;N<m;N++){const D=N*p-c;E.push(D,-O,0),T.push(0,0,1),M.push(N/d),M.push(1-x/g)}}for(let x=0;x<g;x++)for(let O=0;O<d;O++){const N=O+m*x,D=O+m*(x+1),F=O+1+m*(x+1),z=O+1+m*x;S.push(N,D,z),S.push(D,F,z)}this.setIndex(S),this.setAttribute("position",new on(E,3)),this.setAttribute("normal",new on(T,3)),this.setAttribute("uv",new on(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bl(e.width,e.height,e.widthSegments,e.heightSegments)}}class Cm extends An{constructor(e=1,i=32,r=16,l=0,c=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:r,phiStart:l,phiLength:c,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));const g=Math.min(h+d,Math.PI);let m=0;const v=[],p=new Y,y=new Y,S=[],E=[],T=[],M=[];for(let x=0;x<=r;x++){const O=[],N=x/r;let D=0;x===0&&h===0?D=.5/i:x===r&&g===Math.PI&&(D=-.5/i);for(let F=0;F<=i;F++){const z=F/i;p.x=-e*Math.cos(l+z*c)*Math.sin(h+N*d),p.y=e*Math.cos(h+N*d),p.z=e*Math.sin(l+z*c)*Math.sin(h+N*d),E.push(p.x,p.y,p.z),y.copy(p).normalize(),T.push(y.x,y.y,y.z),M.push(z+D,1-N),O.push(m++)}v.push(O)}for(let x=0;x<r;x++)for(let O=0;O<i;O++){const N=v[x][O+1],D=v[x][O],F=v[x+1][O],z=v[x+1][O+1];(x!==0||h>0)&&S.push(N,D,z),(x!==r-1||g<Math.PI)&&S.push(D,F,z)}this.setIndex(S),this.setAttribute("position",new on(E,3)),this.setAttribute("normal",new on(T,3)),this.setAttribute("uv",new on(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cm(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Fx extends An{constructor(e=1,i=.4,r=12,l=48,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:i,radialSegments:r,tubularSegments:l,arc:c},r=Math.floor(r),l=Math.floor(l);const h=[],d=[],g=[],m=[],v=new Y,p=new Y,y=new Y;for(let S=0;S<=r;S++)for(let E=0;E<=l;E++){const T=E/l*c,M=S/r*Math.PI*2;p.x=(e+i*Math.cos(M))*Math.cos(T),p.y=(e+i*Math.cos(M))*Math.sin(T),p.z=i*Math.sin(M),d.push(p.x,p.y,p.z),v.x=e*Math.cos(T),v.y=e*Math.sin(T),y.subVectors(p,v).normalize(),g.push(y.x,y.y,y.z),m.push(E/l),m.push(S/r)}for(let S=1;S<=r;S++)for(let E=1;E<=l;E++){const T=(l+1)*S+E-1,M=(l+1)*(S-1)+E-1,x=(l+1)*(S-1)+E,O=(l+1)*S+E;h.push(T,M,O),h.push(M,x,O)}this.setIndex(h),this.setAttribute("position",new on(d,3)),this.setAttribute("normal",new on(g,3)),this.setAttribute("uv",new on(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fx(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Hx extends An{constructor(e=new Rm(new Y(-1,-1,0),new Y(-1,1,0),new Y(1,1,0)),i=64,r=1,l=8,c=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:i,radius:r,radialSegments:l,closed:c};const h=e.computeFrenetFrames(i,c);this.tangents=h.tangents,this.normals=h.normals,this.binormals=h.binormals;const d=new Y,g=new Y,m=new Jt;let v=new Y;const p=[],y=[],S=[],E=[];T(),this.setIndex(E),this.setAttribute("position",new on(p,3)),this.setAttribute("normal",new on(y,3)),this.setAttribute("uv",new on(S,2));function T(){for(let N=0;N<i;N++)M(N);M(c===!1?i:0),O(),x()}function M(N){v=e.getPointAt(N/i,v);const D=h.normals[N],F=h.binormals[N];for(let z=0;z<=l;z++){const P=z/l*Math.PI*2,G=Math.sin(P),w=-Math.cos(P);g.x=w*D.x+G*F.x,g.y=w*D.y+G*F.y,g.z=w*D.z+G*F.z,g.normalize(),y.push(g.x,g.y,g.z),d.x=v.x+r*g.x,d.y=v.y+r*g.y,d.z=v.z+r*g.z,p.push(d.x,d.y,d.z)}}function x(){for(let N=1;N<=i;N++)for(let D=1;D<=l;D++){const F=(l+1)*(N-1)+(D-1),z=(l+1)*N+(D-1),P=(l+1)*N+D,G=(l+1)*(N-1)+D;E.push(F,z,G),E.push(z,P,G)}}function O(){for(let N=0;N<=i;N++)for(let D=0;D<=l;D++)m.x=N/i,m.y=D/l,S.push(m.x,m.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Hx(new K1[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Q1 extends mr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xx,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ta,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class uw extends Q1{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Jt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+.4*i)/(1-.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class J1 extends mr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=AT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class $1 extends mr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const hp={enabled:!1,files:{},add:function(o,e){this.enabled!==!1&&(this.files[o]=e)},get:function(o){if(this.enabled!==!1)return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};class tb{constructor(e,i,r){const l=this;let c=!1,h=0,d=0,g;const m=[];this.onStart=void 0,this.onLoad=e,this.onProgress=i,this.onError=r,this.abortController=new AbortController,this.itemStart=function(v){d++,c===!1&&l.onStart!==void 0&&l.onStart(v,h,d),c=!0},this.itemEnd=function(v){h++,l.onProgress!==void 0&&l.onProgress(v,h,d),h===d&&(c=!1,l.onLoad!==void 0&&l.onLoad())},this.itemError=function(v){l.onError!==void 0&&l.onError(v)},this.resolveURL=function(v){return g?g(v):v},this.setURLModifier=function(v){return g=v,this},this.addHandler=function(v,p){return m.push(v,p),this},this.removeHandler=function(v){const p=m.indexOf(v);return p!==-1&&m.splice(p,2),this},this.getHandler=function(v){for(let p=0,y=m.length;p<y;p+=2){const S=m[p],E=m[p+1];if(S.global&&(S.lastIndex=0),S.test(v))return E}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const eb=new tb;class wm{constructor(e){this.manager=e!==void 0?e:eb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,i){const r=this;return new Promise(function(l,c){r.load(e,l,i,c)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}wm.DEFAULT_MATERIAL_NAME="__DEFAULT";const oo=new WeakMap;class nb extends wm{constructor(e){super(e)}load(e,i,r,l){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const c=this,h=hp.get(`image:${e}`);if(h!==void 0){if(h.complete===!0)c.manager.itemStart(e),setTimeout(function(){i&&i(h),c.manager.itemEnd(e)},0);else{let p=oo.get(h);p===void 0&&(p=[],oo.set(h,p)),p.push({onLoad:i,onError:l})}return h}const d=Ll("img");function g(){v(),i&&i(this);const p=oo.get(this)||[];for(let y=0;y<p.length;y++){const S=p[y];S.onLoad&&S.onLoad(this)}oo.delete(this),c.manager.itemEnd(e)}function m(p){v(),l&&l(p),hp.remove(`image:${e}`);const y=oo.get(this)||[];for(let S=0;S<y.length;S++){const E=y[S];E.onError&&E.onError(p)}oo.delete(this),c.manager.itemError(e),c.manager.itemEnd(e)}function v(){d.removeEventListener("load",g,!1),d.removeEventListener("error",m,!1)}return d.addEventListener("load",g,!1),d.addEventListener("error",m,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(d.crossOrigin=this.crossOrigin),hp.add(`image:${e}`,d),c.manager.itemStart(e),d.src=e,d}}class ib extends wm{constructor(e){super(e)}load(e,i,r,l){const c=new Ln,h=new nb(this.manager);return h.setCrossOrigin(this.crossOrigin),h.setPath(this.path),h.load(e,function(d){c.image=d,c.needsUpdate=!0,i!==void 0&&i(c)},r,l),c}}class Gx extends gn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class cw extends Gx{constructor(e,i,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const dp=new qe,Uy=new Y,Ny=new Y;class ab{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.mapType=$i,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bm,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,r=this.matrix;Uy.setFromMatrixPosition(e.matrixWorld),i.position.copy(Uy),Ny.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(Ny),i.updateMatrixWorld(),dp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dp,i.coordinateSystem,i.reversedDepth),i.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(dp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Dm extends Dx{constructor(e=-1,i=1,r=1,l=-1,c=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=l,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,l,c,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=r-e,h=r+e,d=l+i,g=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,h=c+m*this.view.width,d-=v*this.view.offsetY,g=d-v*this.view.height}this.projectionMatrix.makeOrthographic(c,h,d,g,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class rb extends ab{constructor(){super(new Dm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class fw extends Gx{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new rb}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class sb extends Oi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function Ly(o,e,i,r){const l=ob(r);switch(i){case vx:return o*e;case _m:return o*e/l.components*l.byteLength;case ym:return o*e/l.components*l.byteLength;case yx:return o*e*2/l.components*l.byteLength;case xm:return o*e*2/l.components*l.byteLength;case _x:return o*e*3/l.components*l.byteLength;case Pi:return o*e*4/l.components*l.byteLength;case Sm:return o*e*4/l.components*l.byteLength;case Vc:case Xc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case kc:case qc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Op:case Pp:return Math.max(o,16)*Math.max(e,8)/4;case Lp:case zp:return Math.max(o,8)*Math.max(e,8)/2;case Ip:case Bp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Fp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Hp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Gp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Vp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Xp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case kp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case qp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Yp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Wp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case jp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Zp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Kp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Qp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Jp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case $p:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case tm:case em:case nm:return Math.ceil(o/4)*Math.ceil(e/4)*16;case im:case am:return Math.ceil(o/4)*Math.ceil(e/4)*8;case rm:case sm:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function ob(o){switch(o){case $i:case dx:return{byteLength:1,components:1};case Cl:case px:case zl:return{byteLength:2,components:1};case gm:case vm:return{byteLength:2,components:4};case $r:case mm:case Qi:return{byteLength:4,components:1};case mx:case gx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:pm}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=pm);function Vx(){let o=null,e=!1,i=null,r=null;function l(c,h){i(c,h),r=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(r=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function lb(o){const e=new WeakMap;function i(d,g){const m=d.array,v=d.usage,p=m.byteLength,y=o.createBuffer();o.bindBuffer(g,y),o.bufferData(g,m,v),d.onUploadCallback();let S;if(m instanceof Float32Array)S=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)S=o.HALF_FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?S=o.HALF_FLOAT:S=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)S=o.SHORT;else if(m instanceof Uint32Array)S=o.UNSIGNED_INT;else if(m instanceof Int32Array)S=o.INT;else if(m instanceof Int8Array)S=o.BYTE;else if(m instanceof Uint8Array)S=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)S=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:y,type:S,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:p}}function r(d,g,m){const v=g.array,p=g.updateRanges;if(o.bindBuffer(m,d),p.length===0)o.bufferSubData(m,0,v);else{p.sort((S,E)=>S.start-E.start);let y=0;for(let S=1;S<p.length;S++){const E=p[y],T=p[S];T.start<=E.start+E.count+1?E.count=Math.max(E.count,T.start+T.count-E.start):(++y,p[y]=T)}p.length=y+1;for(let S=0,E=p.length;S<E;S++){const T=p[S];o.bufferSubData(m,T.start*v.BYTES_PER_ELEMENT,v,T.start,T.count)}g.clearUpdateRanges()}g.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const g=e.get(d);g&&(o.deleteBuffer(g.buffer),e.delete(d))}function h(d,g){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=e.get(d);if(m===void 0)e.set(d,i(d,g));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,d,g),m.version=d.version}}return{get:l,remove:c,update:h}}var ub=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cb=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,fb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,db=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mb=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,gb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vb=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,_b=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sb=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Mb=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Eb=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Tb=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,bb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ab=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Db=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ub=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Nb=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Lb=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ob=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,zb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ib=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Vb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xb=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,kb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Yb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kb=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Qb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$b=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tA=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,eA=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,nA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,iA=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,aA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rA=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sA=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,oA=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lA=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,uA=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cA=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,_A=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,SA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,MA=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,EA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,TA=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,bA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,AA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,RA=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,CA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,DA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,UA=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,NA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,LA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,OA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,PA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,IA=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,BA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,FA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,HA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,GA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,VA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,XA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kA=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,qA=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,YA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,WA=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,jA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ZA=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,KA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,QA=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,JA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$A=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tR=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,eR=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,nR=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,iR=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,aR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,rR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,sR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,oR=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const lR=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uR=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fR=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dR=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pR=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,mR=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,gR=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,vR=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,_R=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yR=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xR=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,SR=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,MR=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ER=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,TR=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bR=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,AR=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,RR=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,CR=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,wR=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,DR=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,UR=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,NR=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,LR=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,OR=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zR=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,PR=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,IR=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,BR=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,FR=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,HR=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,GR=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,me={alphahash_fragment:ub,alphahash_pars_fragment:cb,alphamap_fragment:fb,alphamap_pars_fragment:hb,alphatest_fragment:db,alphatest_pars_fragment:pb,aomap_fragment:mb,aomap_pars_fragment:gb,batching_pars_vertex:vb,batching_vertex:_b,begin_vertex:yb,beginnormal_vertex:xb,bsdfs:Sb,iridescence_fragment:Mb,bumpmap_pars_fragment:Eb,clipping_planes_fragment:Tb,clipping_planes_pars_fragment:bb,clipping_planes_pars_vertex:Ab,clipping_planes_vertex:Rb,color_fragment:Cb,color_pars_fragment:wb,color_pars_vertex:Db,color_vertex:Ub,common:Nb,cube_uv_reflection_fragment:Lb,defaultnormal_vertex:Ob,displacementmap_pars_vertex:zb,displacementmap_vertex:Pb,emissivemap_fragment:Ib,emissivemap_pars_fragment:Bb,colorspace_fragment:Fb,colorspace_pars_fragment:Hb,envmap_fragment:Gb,envmap_common_pars_fragment:Vb,envmap_pars_fragment:Xb,envmap_pars_vertex:kb,envmap_physical_pars_fragment:eA,envmap_vertex:qb,fog_vertex:Yb,fog_pars_vertex:Wb,fog_fragment:jb,fog_pars_fragment:Zb,gradientmap_pars_fragment:Kb,lightmap_pars_fragment:Qb,lights_lambert_fragment:Jb,lights_lambert_pars_fragment:$b,lights_pars_begin:tA,lights_toon_fragment:nA,lights_toon_pars_fragment:iA,lights_phong_fragment:aA,lights_phong_pars_fragment:rA,lights_physical_fragment:sA,lights_physical_pars_fragment:oA,lights_fragment_begin:lA,lights_fragment_maps:uA,lights_fragment_end:cA,logdepthbuf_fragment:fA,logdepthbuf_pars_fragment:hA,logdepthbuf_pars_vertex:dA,logdepthbuf_vertex:pA,map_fragment:mA,map_pars_fragment:gA,map_particle_fragment:vA,map_particle_pars_fragment:_A,metalnessmap_fragment:yA,metalnessmap_pars_fragment:xA,morphinstance_vertex:SA,morphcolor_vertex:MA,morphnormal_vertex:EA,morphtarget_pars_vertex:TA,morphtarget_vertex:bA,normal_fragment_begin:AA,normal_fragment_maps:RA,normal_pars_fragment:CA,normal_pars_vertex:wA,normal_vertex:DA,normalmap_pars_fragment:UA,clearcoat_normal_fragment_begin:NA,clearcoat_normal_fragment_maps:LA,clearcoat_pars_fragment:OA,iridescence_pars_fragment:zA,opaque_fragment:PA,packing:IA,premultiplied_alpha_fragment:BA,project_vertex:FA,dithering_fragment:HA,dithering_pars_fragment:GA,roughnessmap_fragment:VA,roughnessmap_pars_fragment:XA,shadowmap_pars_fragment:kA,shadowmap_pars_vertex:qA,shadowmap_vertex:YA,shadowmask_pars_fragment:WA,skinbase_vertex:jA,skinning_pars_vertex:ZA,skinning_vertex:KA,skinnormal_vertex:QA,specularmap_fragment:JA,specularmap_pars_fragment:$A,tonemapping_fragment:tR,tonemapping_pars_fragment:eR,transmission_fragment:nR,transmission_pars_fragment:iR,uv_pars_fragment:aR,uv_pars_vertex:rR,uv_vertex:sR,worldpos_vertex:oR,background_vert:lR,background_frag:uR,backgroundCube_vert:cR,backgroundCube_frag:fR,cube_vert:hR,cube_frag:dR,depth_vert:pR,depth_frag:mR,distanceRGBA_vert:gR,distanceRGBA_frag:vR,equirect_vert:_R,equirect_frag:yR,linedashed_vert:xR,linedashed_frag:SR,meshbasic_vert:MR,meshbasic_frag:ER,meshlambert_vert:TR,meshlambert_frag:bR,meshmatcap_vert:AR,meshmatcap_frag:RR,meshnormal_vert:CR,meshnormal_frag:wR,meshphong_vert:DR,meshphong_frag:UR,meshphysical_vert:NR,meshphysical_frag:LR,meshtoon_vert:OR,meshtoon_frag:zR,points_vert:PR,points_frag:IR,shadow_vert:BR,shadow_frag:FR,sprite_vert:HR,sprite_frag:GR},Bt={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},Zi={basic:{uniforms:qn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:qn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new xe(0)}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:qn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:qn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:qn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new xe(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:qn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:qn([Bt.points,Bt.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:qn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:qn([Bt.common,Bt.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:qn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:qn([Bt.sprite,Bt.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distanceRGBA:{uniforms:qn([Bt.common,Bt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distanceRGBA_vert,fragmentShader:me.distanceRGBA_frag},shadow:{uniforms:qn([Bt.lights,Bt.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};Zi.physical={uniforms:qn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};const Fc={r:0,b:0,g:0},kr=new ta,VR=new qe;function XR(o,e,i,r,l,c,h){const d=new xe(0);let g=c===!0?0:1,m,v,p=null,y=0,S=null;function E(N){let D=N.isScene===!0?N.background:null;return D&&D.isTexture&&(D=(N.backgroundBlurriness>0?i:e).get(D)),D}function T(N){let D=!1;const F=E(N);F===null?x(d,g):F&&F.isColor&&(x(F,1),D=!0);const z=o.xr.getEnvironmentBlendMode();z==="additive"?r.buffers.color.setClear(0,0,0,1,h):z==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,h),(o.autoClear||D)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(N,D){const F=E(D);F&&(F.isCubeTexture||F.mapping===ef)?(v===void 0&&(v=new Qn(new Il(1,1,1),new ea({name:"BackgroundCubeMaterial",uniforms:_o(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(z,P,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),kr.copy(D.backgroundRotation),kr.x*=-1,kr.y*=-1,kr.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(kr.y*=-1,kr.z*=-1),v.material.uniforms.envMap.value=F,v.material.uniforms.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(VR.makeRotationFromEuler(kr)),v.material.toneMapped=Ue.getTransfer(F.colorSpace)!==ke,(p!==F||y!==F.version||S!==o.toneMapping)&&(v.material.needsUpdate=!0,p=F,y=F.version,S=o.toneMapping),v.layers.enableAll(),N.unshift(v,v.geometry,v.material,0,0,null)):F&&F.isTexture&&(m===void 0&&(m=new Qn(new Bl(2,2),new ea({name:"BackgroundMaterial",uniforms:_o(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:dr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(m)),m.material.uniforms.t2D.value=F,m.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,m.material.toneMapped=Ue.getTransfer(F.colorSpace)!==ke,F.matrixAutoUpdate===!0&&F.updateMatrix(),m.material.uniforms.uvTransform.value.copy(F.matrix),(p!==F||y!==F.version||S!==o.toneMapping)&&(m.material.needsUpdate=!0,p=F,y=F.version,S=o.toneMapping),m.layers.enableAll(),N.unshift(m,m.geometry,m.material,0,0,null))}function x(N,D){N.getRGB(Fc,wx(o)),r.buffers.color.setClear(Fc.r,Fc.g,Fc.b,D,h)}function O(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return d},setClearColor:function(N,D=1){d.set(N),g=D,x(d,g)},getClearAlpha:function(){return g},setClearAlpha:function(N){g=N,x(d,g)},render:T,addToRenderList:M,dispose:O}}function kR(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},l=y(null);let c=l,h=!1;function d(C,V,it,ot,ct){let ht=!1;const q=p(ot,it,V);c!==q&&(c=q,m(c.object)),ht=S(C,ot,it,ct),ht&&E(C,ot,it,ct),ct!==null&&e.update(ct,o.ELEMENT_ARRAY_BUFFER),(ht||h)&&(h=!1,D(C,V,it,ot),ct!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(ct).buffer))}function g(){return o.createVertexArray()}function m(C){return o.bindVertexArray(C)}function v(C){return o.deleteVertexArray(C)}function p(C,V,it){const ot=it.wireframe===!0;let ct=r[C.id];ct===void 0&&(ct={},r[C.id]=ct);let ht=ct[V.id];ht===void 0&&(ht={},ct[V.id]=ht);let q=ht[ot];return q===void 0&&(q=y(g()),ht[ot]=q),q}function y(C){const V=[],it=[],ot=[];for(let ct=0;ct<i;ct++)V[ct]=0,it[ct]=0,ot[ct]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:it,attributeDivisors:ot,object:C,attributes:{},index:null}}function S(C,V,it,ot){const ct=c.attributes,ht=V.attributes;let q=0;const ft=it.getAttributes();for(const J in ft)if(ft[J].location>=0){const Et=ct[J];let Nt=ht[J];if(Nt===void 0&&(J==="instanceMatrix"&&C.instanceMatrix&&(Nt=C.instanceMatrix),J==="instanceColor"&&C.instanceColor&&(Nt=C.instanceColor)),Et===void 0||Et.attribute!==Nt||Nt&&Et.data!==Nt.data)return!0;q++}return c.attributesNum!==q||c.index!==ot}function E(C,V,it,ot){const ct={},ht=V.attributes;let q=0;const ft=it.getAttributes();for(const J in ft)if(ft[J].location>=0){let Et=ht[J];Et===void 0&&(J==="instanceMatrix"&&C.instanceMatrix&&(Et=C.instanceMatrix),J==="instanceColor"&&C.instanceColor&&(Et=C.instanceColor));const Nt={};Nt.attribute=Et,Et&&Et.data&&(Nt.data=Et.data),ct[J]=Nt,q++}c.attributes=ct,c.attributesNum=q,c.index=ot}function T(){const C=c.newAttributes;for(let V=0,it=C.length;V<it;V++)C[V]=0}function M(C){x(C,0)}function x(C,V){const it=c.newAttributes,ot=c.enabledAttributes,ct=c.attributeDivisors;it[C]=1,ot[C]===0&&(o.enableVertexAttribArray(C),ot[C]=1),ct[C]!==V&&(o.vertexAttribDivisor(C,V),ct[C]=V)}function O(){const C=c.newAttributes,V=c.enabledAttributes;for(let it=0,ot=V.length;it<ot;it++)V[it]!==C[it]&&(o.disableVertexAttribArray(it),V[it]=0)}function N(C,V,it,ot,ct,ht,q){q===!0?o.vertexAttribIPointer(C,V,it,ct,ht):o.vertexAttribPointer(C,V,it,ot,ct,ht)}function D(C,V,it,ot){T();const ct=ot.attributes,ht=it.getAttributes(),q=V.defaultAttributeValues;for(const ft in ht){const J=ht[ft];if(J.location>=0){let St=ct[ft];if(St===void 0&&(ft==="instanceMatrix"&&C.instanceMatrix&&(St=C.instanceMatrix),ft==="instanceColor"&&C.instanceColor&&(St=C.instanceColor)),St!==void 0){const Et=St.normalized,Nt=St.itemSize,ae=e.get(St);if(ae===void 0)continue;const Se=ae.buffer,B=ae.type,tt=ae.bytesPerElement,k=B===o.INT||B===o.UNSIGNED_INT||St.gpuType===mm;if(St.isInterleavedBufferAttribute){const Q=St.data,_t=Q.stride,At=St.offset;if(Q.isInstancedInterleavedBuffer){for(let xt=0;xt<J.locationSize;xt++)x(J.location+xt,Q.meshPerAttribute);C.isInstancedMesh!==!0&&ot._maxInstanceCount===void 0&&(ot._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let xt=0;xt<J.locationSize;xt++)M(J.location+xt);o.bindBuffer(o.ARRAY_BUFFER,Se);for(let xt=0;xt<J.locationSize;xt++)N(J.location+xt,Nt/J.locationSize,B,Et,_t*tt,(At+Nt/J.locationSize*xt)*tt,k)}else{if(St.isInstancedBufferAttribute){for(let Q=0;Q<J.locationSize;Q++)x(J.location+Q,St.meshPerAttribute);C.isInstancedMesh!==!0&&ot._maxInstanceCount===void 0&&(ot._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Q=0;Q<J.locationSize;Q++)M(J.location+Q);o.bindBuffer(o.ARRAY_BUFFER,Se);for(let Q=0;Q<J.locationSize;Q++)N(J.location+Q,Nt/J.locationSize,B,Et,Nt*tt,Nt/J.locationSize*Q*tt,k)}}else if(q!==void 0){const Et=q[ft];if(Et!==void 0)switch(Et.length){case 2:o.vertexAttrib2fv(J.location,Et);break;case 3:o.vertexAttrib3fv(J.location,Et);break;case 4:o.vertexAttrib4fv(J.location,Et);break;default:o.vertexAttrib1fv(J.location,Et)}}}}O()}function F(){G();for(const C in r){const V=r[C];for(const it in V){const ot=V[it];for(const ct in ot)v(ot[ct].object),delete ot[ct];delete V[it]}delete r[C]}}function z(C){if(r[C.id]===void 0)return;const V=r[C.id];for(const it in V){const ot=V[it];for(const ct in ot)v(ot[ct].object),delete ot[ct];delete V[it]}delete r[C.id]}function P(C){for(const V in r){const it=r[V];if(it[C.id]===void 0)continue;const ot=it[C.id];for(const ct in ot)v(ot[ct].object),delete ot[ct];delete it[C.id]}}function G(){w(),h=!0,c!==l&&(c=l,m(c.object))}function w(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:G,resetDefaultState:w,dispose:F,releaseStatesOfGeometry:z,releaseStatesOfProgram:P,initAttributes:T,enableAttribute:M,disableUnusedAttributes:O}}function qR(o,e,i){let r;function l(m){r=m}function c(m,v){o.drawArrays(r,m,v),i.update(v,r,1)}function h(m,v,p){p!==0&&(o.drawArraysInstanced(r,m,v,p),i.update(v,r,p))}function d(m,v,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,v,0,p);let S=0;for(let E=0;E<p;E++)S+=v[E];i.update(S,r,1)}function g(m,v,p,y){if(p===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let E=0;E<m.length;E++)h(m[E],v[E],y[E]);else{S.multiDrawArraysInstancedWEBGL(r,m,0,v,0,y,0,p);let E=0;for(let T=0;T<p;T++)E+=v[T]*y[T];i.update(E,r,1)}}this.setMode=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=g}function YR(o,e,i,r){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(P){return!(P!==Pi&&r.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(P){const G=P===zl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==$i&&r.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Qi&&!G)}function g(P){if(P==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const v=g(m);v!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",v,"instead."),m=v);const p=i.logarithmicDepthBuffer===!0,y=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),S=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),x=o.getParameter(o.MAX_VERTEX_ATTRIBS),O=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),N=o.getParameter(o.MAX_VARYING_VECTORS),D=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),F=E>0,z=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:g,textureFormatReadable:h,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:p,reversedDepthBuffer:y,maxTextures:S,maxVertexTextures:E,maxTextureSize:T,maxCubemapSize:M,maxAttributes:x,maxVertexUniforms:O,maxVaryings:N,maxFragmentUniforms:D,vertexTextures:F,maxSamples:z}}function WR(o){const e=this;let i=null,r=0,l=!1,c=!1;const h=new Yr,d=new pe,g={value:null,needsUpdate:!1};this.uniform=g,this.numPlanes=0,this.numIntersection=0,this.init=function(p,y){const S=p.length!==0||y||r!==0||l;return l=y,r=p.length,S},this.beginShadows=function(){c=!0,v(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(p,y){i=v(p,y,0)},this.setState=function(p,y,S){const E=p.clippingPlanes,T=p.clipIntersection,M=p.clipShadows,x=o.get(p);if(!l||E===null||E.length===0||c&&!M)c?v(null):m();else{const O=c?0:r,N=O*4;let D=x.clippingState||null;g.value=D,D=v(E,y,N,S);for(let F=0;F!==N;++F)D[F]=i[F];x.clippingState=D,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=O}};function m(){g.value!==i&&(g.value=i,g.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(p,y,S,E){const T=p!==null?p.length:0;let M=null;if(T!==0){if(M=g.value,E!==!0||M===null){const x=S+T*4,O=y.matrixWorldInverse;d.getNormalMatrix(O),(M===null||M.length<x)&&(M=new Float32Array(x));for(let N=0,D=S;N!==T;++N,D+=4)h.copy(p[N]).applyMatrix4(O,d),h.normal.toArray(M,D),M[D+3]=h.constant}g.value=M,g.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,M}}function jR(o){let e=new WeakMap;function i(h,d){return d===Dp?h.mapping=mo:d===Up&&(h.mapping=go),h}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===Dp||d===Up)if(e.has(h)){const g=e.get(h).texture;return i(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const m=new T1(g.height);return m.fromEquirectangularTexture(o,h),e.set(h,m),h.addEventListener("dispose",l),i(m.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function c(){e=new WeakMap}return{get:r,dispose:c}}const uo=4,Oy=[.125,.215,.35,.446,.526,.582],Kr=20,pp=new Dm,zy=new xe;let mp=null,gp=0,vp=0,_p=!1;const Wr=(1+Math.sqrt(5))/2,lo=1/Wr,Py=[new Y(-Wr,lo,0),new Y(Wr,lo,0),new Y(-lo,0,Wr),new Y(lo,0,Wr),new Y(0,Wr,-lo),new Y(0,Wr,lo),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)],ZR=new Y;class Iy{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,r=.1,l=100,c={}){const{size:h=256,position:d=ZR}=c;mp=this._renderer.getRenderTarget(),gp=this._renderer.getActiveCubeFace(),vp=this._renderer.getActiveMipmapLevel(),_p=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const g=this._allocateTargets();return g.depthBuffer=!0,this._sceneToCubeUV(e,r,l,g,d),i>0&&this._blur(g,0,0,i),this._applyPMREM(g),this._cleanup(g),g}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hy(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fy(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(mp,gp,vp),this._renderer.xr.enabled=_p,e.scissorTest=!1,Hc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===mo||e.mapping===go?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),mp=this._renderer.getRenderTarget(),gp=this._renderer.getActiveCubeFace(),vp=this._renderer.getActiveMipmapLevel(),_p=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:Ki,minFilter:Ki,generateMipmaps:!1,type:zl,format:Pi,colorSpace:vo,depthBuffer:!1},l=By(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=By(e,i,r);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=KR(c)),this._blurMaterial=QR(c,e,i)}return l}_compileMaterial(e){const i=new Qn(this._lodPlanes[0],e);this._renderer.compile(i,pp)}_sceneToCubeUV(e,i,r,l,c){const g=new Oi(90,1,i,r),m=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],p=this._renderer,y=p.autoClear,S=p.toneMapping;p.getClearColor(zy),p.toneMapping=hr,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(l),p.clearDepth(),p.setRenderTarget(null));const T=new Ax({name:"PMREM.Background",side:Jn,depthWrite:!1,depthTest:!1}),M=new Qn(new Il,T);let x=!1;const O=e.background;O?O.isColor&&(T.color.copy(O),e.background=null,x=!0):(T.color.copy(zy),x=!0);for(let N=0;N<6;N++){const D=N%3;D===0?(g.up.set(0,m[N],0),g.position.set(c.x,c.y,c.z),g.lookAt(c.x+v[N],c.y,c.z)):D===1?(g.up.set(0,0,m[N]),g.position.set(c.x,c.y,c.z),g.lookAt(c.x,c.y+v[N],c.z)):(g.up.set(0,m[N],0),g.position.set(c.x,c.y,c.z),g.lookAt(c.x,c.y,c.z+v[N]));const F=this._cubeSize;Hc(l,D*F,N>2?F:0,F,F),p.setRenderTarget(l),x&&p.render(M,g),p.render(e,g)}M.geometry.dispose(),M.material.dispose(),p.toneMapping=S,p.autoClear=y,e.background=O}_textureToCubeUV(e,i){const r=this._renderer,l=e.mapping===mo||e.mapping===go;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hy()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fy());const c=l?this._cubemapMaterial:this._equirectMaterial,h=new Qn(this._lodPlanes[0],c),d=c.uniforms;d.envMap.value=e;const g=this._cubeSize;Hc(i,0,0,3*g,2*g),r.setRenderTarget(i),r.render(h,pp)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const h=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),d=Py[(l-c-1)%Py.length];this._blur(e,c-1,c,h,d)}i.autoClear=r}_blur(e,i,r,l,c){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,r,l,"latitudinal",c),this._halfBlur(h,e,r,r,l,"longitudinal",c)}_halfBlur(e,i,r,l,c,h,d){const g=this._renderer,m=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,p=new Qn(this._lodPlanes[l],m),y=m.uniforms,S=this._sizeLods[r]-1,E=isFinite(c)?Math.PI/(2*S):2*Math.PI/(2*Kr-1),T=c/E,M=isFinite(c)?1+Math.floor(v*T):Kr;M>Kr&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${Kr}`);const x=[];let O=0;for(let P=0;P<Kr;++P){const G=P/T,w=Math.exp(-G*G/2);x.push(w),P===0?O+=w:P<M&&(O+=2*w)}for(let P=0;P<x.length;P++)x[P]=x[P]/O;y.envMap.value=e.texture,y.samples.value=M,y.weights.value=x,y.latitudinal.value=h==="latitudinal",d&&(y.poleAxis.value=d);const{_lodMax:N}=this;y.dTheta.value=E,y.mipInt.value=N-r;const D=this._sizeLods[l],F=3*D*(l>N-uo?l-N+uo:0),z=4*(this._cubeSize-D);Hc(i,F,z,3*D,2*D),g.setRenderTarget(i),g.render(p,pp)}}function KR(o){const e=[],i=[],r=[];let l=o;const c=o-uo+1+Oy.length;for(let h=0;h<c;h++){const d=Math.pow(2,l);i.push(d);let g=1/d;h>o-uo?g=Oy[h-o+uo-1]:h===0&&(g=0),r.push(g);const m=1/(d-2),v=-m,p=1+m,y=[v,v,p,v,p,p,v,v,p,p,v,p],S=6,E=6,T=3,M=2,x=1,O=new Float32Array(T*E*S),N=new Float32Array(M*E*S),D=new Float32Array(x*E*S);for(let z=0;z<S;z++){const P=z%3*2/3-1,G=z>2?0:-1,w=[P,G,0,P+2/3,G,0,P+2/3,G+1,0,P,G,0,P+2/3,G+1,0,P,G+1,0];O.set(w,T*E*z),N.set(y,M*E*z);const C=[z,z,z,z,z,z];D.set(C,x*E*z)}const F=new An;F.setAttribute("position",new hi(O,T)),F.setAttribute("uv",new hi(N,M)),F.setAttribute("faceIndex",new hi(D,x)),e.push(F),l>uo&&l--}return{lodPlanes:e,sizeLods:i,sigmas:r}}function By(o,e,i){const r=new ts(o,e,i);return r.texture.mapping=ef,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Hc(o,e,i,r,l){o.viewport.set(e,i,r,l),o.scissor.set(e,i,r,l)}function QR(o,e,i){const r=new Float32Array(Kr),l=new Y(0,1,0);return new ea({name:"SphericalGaussianBlur",defines:{n:Kr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Um(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:fr,depthTest:!1,depthWrite:!1})}function Fy(){return new ea({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Um(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:fr,depthTest:!1,depthWrite:!1})}function Hy(){return new ea({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Um(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fr,depthTest:!1,depthWrite:!1})}function Um(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function JR(o){let e=new WeakMap,i=null;function r(d){if(d&&d.isTexture){const g=d.mapping,m=g===Dp||g===Up,v=g===mo||g===go;if(m||v){let p=e.get(d);const y=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==y)return i===null&&(i=new Iy(o)),p=m?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{const S=d.image;return m&&S&&S.height>0||v&&S&&l(S)?(i===null&&(i=new Iy(o)),p=m?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",c),p.texture):null}}}return d}function l(d){let g=0;const m=6;for(let v=0;v<m;v++)d[v]!==void 0&&g++;return g===m}function c(d){const g=d.target;g.removeEventListener("dispose",c);const m=e.get(g);m!==void 0&&(e.delete(g),m.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function $R(o){const e={};function i(r){if(e[r]!==void 0)return e[r];let l;switch(r){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(r)}return e[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&Ol("THREE.WebGLRenderer: "+r+" extension not supported."),l}}}function tC(o,e,i,r){const l={},c=new WeakMap;function h(p){const y=p.target;y.index!==null&&e.remove(y.index);for(const E in y.attributes)e.remove(y.attributes[E]);y.removeEventListener("dispose",h),delete l[y.id];const S=c.get(y);S&&(e.remove(S),c.delete(y)),r.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,i.memory.geometries--}function d(p,y){return l[y.id]===!0||(y.addEventListener("dispose",h),l[y.id]=!0,i.memory.geometries++),y}function g(p){const y=p.attributes;for(const S in y)e.update(y[S],o.ARRAY_BUFFER)}function m(p){const y=[],S=p.index,E=p.attributes.position;let T=0;if(S!==null){const O=S.array;T=S.version;for(let N=0,D=O.length;N<D;N+=3){const F=O[N+0],z=O[N+1],P=O[N+2];y.push(F,z,z,P,P,F)}}else if(E!==void 0){const O=E.array;T=E.version;for(let N=0,D=O.length/3-1;N<D;N+=3){const F=N+0,z=N+1,P=N+2;y.push(F,z,z,P,P,F)}}else return;const M=new(Mx(y)?Cx:Rx)(y,1);M.version=T;const x=c.get(p);x&&e.remove(x),c.set(p,M)}function v(p){const y=c.get(p);if(y){const S=p.index;S!==null&&y.version<S.version&&m(p)}else m(p);return c.get(p)}return{get:d,update:g,getWireframeAttribute:v}}function eC(o,e,i){let r;function l(y){r=y}let c,h;function d(y){c=y.type,h=y.bytesPerElement}function g(y,S){o.drawElements(r,S,c,y*h),i.update(S,r,1)}function m(y,S,E){E!==0&&(o.drawElementsInstanced(r,S,c,y*h,E),i.update(S,r,E))}function v(y,S,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,S,0,c,y,0,E);let M=0;for(let x=0;x<E;x++)M+=S[x];i.update(M,r,1)}function p(y,S,E,T){if(E===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let x=0;x<y.length;x++)m(y[x]/h,S[x],T[x]);else{M.multiDrawElementsInstancedWEBGL(r,S,0,c,y,0,T,0,E);let x=0;for(let O=0;O<E;O++)x+=S[O]*T[O];i.update(x,r,1)}}this.setMode=l,this.setIndex=d,this.render=g,this.renderInstances=m,this.renderMultiDraw=v,this.renderMultiDrawInstances=p}function nC(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(c,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(c/3);break;case o.LINES:i.lines+=d*(c/2);break;case o.LINE_STRIP:i.lines+=d*(c-1);break;case o.LINE_LOOP:i.lines+=d*c;break;case o.POINTS:i.points+=d*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:r}}function iC(o,e,i){const r=new WeakMap,l=new sn;function c(h,d,g){const m=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,p=v!==void 0?v.length:0;let y=r.get(d);if(y===void 0||y.count!==p){let w=function(){P.dispose(),r.delete(d),d.removeEventListener("dispose",w)};y!==void 0&&y.texture.dispose();const S=d.morphAttributes.position!==void 0,E=d.morphAttributes.normal!==void 0,T=d.morphAttributes.color!==void 0,M=d.morphAttributes.position||[],x=d.morphAttributes.normal||[],O=d.morphAttributes.color||[];let N=0;S===!0&&(N=1),E===!0&&(N=2),T===!0&&(N=3);let D=d.attributes.position.count*N,F=1;D>e.maxTextureSize&&(F=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);const z=new Float32Array(D*F*4*p),P=new Ex(z,D,F,p);P.type=Qi,P.needsUpdate=!0;const G=N*4;for(let C=0;C<p;C++){const V=M[C],it=x[C],ot=O[C],ct=D*F*4*C;for(let ht=0;ht<V.count;ht++){const q=ht*G;S===!0&&(l.fromBufferAttribute(V,ht),z[ct+q+0]=l.x,z[ct+q+1]=l.y,z[ct+q+2]=l.z,z[ct+q+3]=0),E===!0&&(l.fromBufferAttribute(it,ht),z[ct+q+4]=l.x,z[ct+q+5]=l.y,z[ct+q+6]=l.z,z[ct+q+7]=0),T===!0&&(l.fromBufferAttribute(ot,ht),z[ct+q+8]=l.x,z[ct+q+9]=l.y,z[ct+q+10]=l.z,z[ct+q+11]=ot.itemSize===4?l.w:1)}}y={count:p,texture:P,size:new Jt(D,F)},r.set(d,y),d.addEventListener("dispose",w)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)g.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let S=0;for(let T=0;T<m.length;T++)S+=m[T];const E=d.morphTargetsRelative?1:1-S;g.getUniforms().setValue(o,"morphTargetBaseInfluence",E),g.getUniforms().setValue(o,"morphTargetInfluences",m)}g.getUniforms().setValue(o,"morphTargetsTexture",y.texture,i),g.getUniforms().setValue(o,"morphTargetsTextureSize",y.size)}return{update:c}}function aC(o,e,i,r){let l=new WeakMap;function c(g){const m=r.render.frame,v=g.geometry,p=e.get(g,v);if(l.get(p)!==m&&(e.update(p),l.set(p,m)),g.isInstancedMesh&&(g.hasEventListener("dispose",d)===!1&&g.addEventListener("dispose",d),l.get(g)!==m&&(i.update(g.instanceMatrix,o.ARRAY_BUFFER),g.instanceColor!==null&&i.update(g.instanceColor,o.ARRAY_BUFFER),l.set(g,m))),g.isSkinnedMesh){const y=g.skeleton;l.get(y)!==m&&(y.update(),l.set(y,m))}return p}function h(){l=new WeakMap}function d(g){const m=g.target;m.removeEventListener("dispose",d),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:c,dispose:h}}const Xx=new Ln,Gy=new zx(1,1),kx=new Ex,qx=new o1,Yx=new Ux,Vy=[],Xy=[],ky=new Float32Array(16),qy=new Float32Array(9),Yy=new Float32Array(4);function So(o,e,i){const r=o[0];if(r<=0||r>0)return o;const l=e*i;let c=Vy[l];if(c===void 0&&(c=new Float32Array(l),Vy[l]=c),e!==0){r.toArray(c,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(c,d)}return c}function xn(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function Sn(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function nf(o,e){let i=Xy[e];i===void 0&&(i=new Int32Array(e),Xy[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function rC(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function sC(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(xn(i,e))return;o.uniform2fv(this.addr,e),Sn(i,e)}}function oC(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(xn(i,e))return;o.uniform3fv(this.addr,e),Sn(i,e)}}function lC(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(xn(i,e))return;o.uniform4fv(this.addr,e),Sn(i,e)}}function uC(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(xn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),Sn(i,e)}else{if(xn(i,r))return;Yy.set(r),o.uniformMatrix2fv(this.addr,!1,Yy),Sn(i,r)}}function cC(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(xn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),Sn(i,e)}else{if(xn(i,r))return;qy.set(r),o.uniformMatrix3fv(this.addr,!1,qy),Sn(i,r)}}function fC(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(xn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),Sn(i,e)}else{if(xn(i,r))return;ky.set(r),o.uniformMatrix4fv(this.addr,!1,ky),Sn(i,r)}}function hC(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function dC(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(xn(i,e))return;o.uniform2iv(this.addr,e),Sn(i,e)}}function pC(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(xn(i,e))return;o.uniform3iv(this.addr,e),Sn(i,e)}}function mC(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(xn(i,e))return;o.uniform4iv(this.addr,e),Sn(i,e)}}function gC(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function vC(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(xn(i,e))return;o.uniform2uiv(this.addr,e),Sn(i,e)}}function _C(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(xn(i,e))return;o.uniform3uiv(this.addr,e),Sn(i,e)}}function yC(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(xn(i,e))return;o.uniform4uiv(this.addr,e),Sn(i,e)}}function xC(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l);let c;this.type===o.SAMPLER_2D_SHADOW?(Gy.compareFunction=Sx,c=Gy):c=Xx,i.setTexture2D(e||c,l)}function SC(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(e||qx,l)}function MC(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(e||Yx,l)}function EC(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(e||kx,l)}function TC(o){switch(o){case 5126:return rC;case 35664:return sC;case 35665:return oC;case 35666:return lC;case 35674:return uC;case 35675:return cC;case 35676:return fC;case 5124:case 35670:return hC;case 35667:case 35671:return dC;case 35668:case 35672:return pC;case 35669:case 35673:return mC;case 5125:return gC;case 36294:return vC;case 36295:return _C;case 36296:return yC;case 35678:case 36198:case 36298:case 36306:case 35682:return xC;case 35679:case 36299:case 36307:return SC;case 35680:case 36300:case 36308:case 36293:return MC;case 36289:case 36303:case 36311:case 36292:return EC}}function bC(o,e){o.uniform1fv(this.addr,e)}function AC(o,e){const i=So(e,this.size,2);o.uniform2fv(this.addr,i)}function RC(o,e){const i=So(e,this.size,3);o.uniform3fv(this.addr,i)}function CC(o,e){const i=So(e,this.size,4);o.uniform4fv(this.addr,i)}function wC(o,e){const i=So(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function DC(o,e){const i=So(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function UC(o,e){const i=So(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function NC(o,e){o.uniform1iv(this.addr,e)}function LC(o,e){o.uniform2iv(this.addr,e)}function OC(o,e){o.uniform3iv(this.addr,e)}function zC(o,e){o.uniform4iv(this.addr,e)}function PC(o,e){o.uniform1uiv(this.addr,e)}function IC(o,e){o.uniform2uiv(this.addr,e)}function BC(o,e){o.uniform3uiv(this.addr,e)}function FC(o,e){o.uniform4uiv(this.addr,e)}function HC(o,e,i){const r=this.cache,l=e.length,c=nf(i,l);xn(r,c)||(o.uniform1iv(this.addr,c),Sn(r,c));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||Xx,c[h])}function GC(o,e,i){const r=this.cache,l=e.length,c=nf(i,l);xn(r,c)||(o.uniform1iv(this.addr,c),Sn(r,c));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||qx,c[h])}function VC(o,e,i){const r=this.cache,l=e.length,c=nf(i,l);xn(r,c)||(o.uniform1iv(this.addr,c),Sn(r,c));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||Yx,c[h])}function XC(o,e,i){const r=this.cache,l=e.length,c=nf(i,l);xn(r,c)||(o.uniform1iv(this.addr,c),Sn(r,c));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||kx,c[h])}function kC(o){switch(o){case 5126:return bC;case 35664:return AC;case 35665:return RC;case 35666:return CC;case 35674:return wC;case 35675:return DC;case 35676:return UC;case 5124:case 35670:return NC;case 35667:case 35671:return LC;case 35668:case 35672:return OC;case 35669:case 35673:return zC;case 5125:return PC;case 36294:return IC;case 36295:return BC;case 36296:return FC;case 35678:case 36198:case 36298:case 36306:case 35682:return HC;case 35679:case 36299:case 36307:return GC;case 35680:case 36300:case 36308:case 36293:return VC;case 36289:case 36303:case 36311:case 36292:return XC}}class qC{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=TC(i.type)}}class YC{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=kC(i.type)}}class WC{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const l=this.seq;for(let c=0,h=l.length;c!==h;++c){const d=l[c];d.setValue(e,i[d.id],r)}}}const yp=/(\w+)(\])?(\[|\.)?/g;function Wy(o,e){o.seq.push(e),o.map[e.id]=e}function jC(o,e,i){const r=o.name,l=r.length;for(yp.lastIndex=0;;){const c=yp.exec(r),h=yp.lastIndex;let d=c[1];const g=c[2]==="]",m=c[3];if(g&&(d=d|0),m===void 0||m==="["&&h+2===l){Wy(i,m===void 0?new qC(d,o,e):new YC(d,o,e));break}else{let p=i.map[d];p===void 0&&(p=new WC(d),Wy(i,p)),i=p}}}class Yc{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<r;++l){const c=e.getActiveUniform(i,l),h=e.getUniformLocation(i,c.name);jC(c,h,this)}}setValue(e,i,r,l){const c=this.map[i];c!==void 0&&c.setValue(e,r,l)}setOptional(e,i,r){const l=i[r];l!==void 0&&this.setValue(e,r,l)}static upload(e,i,r,l){for(let c=0,h=i.length;c!==h;++c){const d=i[c],g=r[d.id];g.needsUpdate!==!1&&d.setValue(e,g.value,l)}}static seqWithValue(e,i){const r=[];for(let l=0,c=e.length;l!==c;++l){const h=e[l];h.id in i&&r.push(h)}return r}}function jy(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const ZC=37297;let KC=0;function QC(o,e){const i=o.split(`
`),r=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let h=l;h<c;h++){const d=h+1;r.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return r.join(`
`)}const Zy=new pe;function JC(o){Ue._getMatrix(Zy,Ue.workingColorSpace,o);const e=`mat3( ${Zy.elements.map(i=>i.toFixed(4))} )`;switch(Ue.getTransfer(o)){case Kc:return[e,"LinearTransferOETF"];case ke:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Ky(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),c=(o.getShaderInfoLog(e)||"").trim();if(r&&c==="")return"";const h=/ERROR: 0:(\d+)/.exec(c);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+c+`

`+QC(o.getShaderSource(e),d)}else return c}function $C(o,e){const i=JC(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function t2(o,e){let i;switch(e){case _T:i="Linear";break;case yT:i="Reinhard";break;case xT:i="Cineon";break;case ST:i="ACESFilmic";break;case ET:i="AgX";break;case TT:i="Neutral";break;case MT:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Gc=new Y;function e2(){Ue.getLuminanceCoefficients(Gc);const o=Gc.x.toFixed(4),e=Gc.y.toFixed(4),i=Gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n2(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tl).join(`
`)}function i2(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function a2(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const c=o.getActiveAttrib(e,l),h=c.name;let d=1;c.type===o.FLOAT_MAT2&&(d=2),c.type===o.FLOAT_MAT3&&(d=3),c.type===o.FLOAT_MAT4&&(d=4),i[h]={type:c.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function Tl(o){return o!==""}function Qy(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Jy(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const r2=/^[ \t]*#include +<([\w\d./]+)>/gm;function fm(o){return o.replace(r2,o2)}const s2=new Map;function o2(o,e){let i=me[e];if(i===void 0){const r=s2.get(e);if(r!==void 0)i=me[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return fm(i)}const l2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $y(o){return o.replace(l2,u2)}function u2(o,e,i,r){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function tx(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function c2(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===cx?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===QE?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ea&&(e="SHADOWMAP_TYPE_VSM"),e}function f2(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case mo:case go:e="ENVMAP_TYPE_CUBE";break;case ef:e="ENVMAP_TYPE_CUBE_UV";break}return e}function h2(o){let e="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===go&&(e="ENVMAP_MODE_REFRACTION"),e}function d2(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case fx:e="ENVMAP_BLENDING_MULTIPLY";break;case gT:e="ENVMAP_BLENDING_MIX";break;case vT:e="ENVMAP_BLENDING_ADD";break}return e}function p2(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function m2(o,e,i,r){const l=o.getContext(),c=i.defines;let h=i.vertexShader,d=i.fragmentShader;const g=c2(i),m=f2(i),v=h2(i),p=d2(i),y=p2(i),S=n2(i),E=i2(c),T=l.createProgram();let M,x,O=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Tl).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Tl).join(`
`),x.length>0&&(x+=`
`)):(M=[tx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tl).join(`
`),x=[tx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+v:"",i.envMap?"#define "+p:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==hr?"#define TONE_MAPPING":"",i.toneMapping!==hr?me.tonemapping_pars_fragment:"",i.toneMapping!==hr?t2("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,$C("linearToOutputTexel",i.outputColorSpace),e2(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Tl).join(`
`)),h=fm(h),h=Qy(h,i),h=Jy(h,i),d=fm(d),d=Qy(d,i),d=Jy(d,i),h=$y(h),d=$y(d),i.isRawShaderMaterial!==!0&&(O=`#version 300 es
`,M=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",i.glslVersion===J_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===J_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const N=O+M+h,D=O+x+d,F=jy(l,l.VERTEX_SHADER,N),z=jy(l,l.FRAGMENT_SHADER,D);l.attachShader(T,F),l.attachShader(T,z),i.index0AttributeName!==void 0?l.bindAttribLocation(T,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(T,0,"position"),l.linkProgram(T);function P(V){if(o.debug.checkShaderErrors){const it=l.getProgramInfoLog(T)||"",ot=l.getShaderInfoLog(F)||"",ct=l.getShaderInfoLog(z)||"",ht=it.trim(),q=ot.trim(),ft=ct.trim();let J=!0,St=!0;if(l.getProgramParameter(T,l.LINK_STATUS)===!1)if(J=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,T,F,z);else{const Et=Ky(l,F,"vertex"),Nt=Ky(l,z,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(T,l.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+ht+`
`+Et+`
`+Nt)}else ht!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ht):(q===""||ft==="")&&(St=!1);St&&(V.diagnostics={runnable:J,programLog:ht,vertexShader:{log:q,prefix:M},fragmentShader:{log:ft,prefix:x}})}l.deleteShader(F),l.deleteShader(z),G=new Yc(l,T),w=a2(l,T)}let G;this.getUniforms=function(){return G===void 0&&P(this),G};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let C=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=l.getProgramParameter(T,ZC)),C},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(T),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=KC++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=F,this.fragmentShader=z,this}let g2=0;class v2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(r),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(c)===!1&&(h.add(c),c.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new _2(e),i.set(e,r)),r}}class _2{constructor(e){this.id=g2++,this.code=e,this.usedTimes=0}}function y2(o,e,i,r,l,c,h){const d=new Tx,g=new v2,m=new Set,v=[],p=l.logarithmicDepthBuffer,y=l.vertexTextures;let S=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(w){return m.add(w),w===0?"uv":`uv${w}`}function M(w,C,V,it,ot){const ct=it.fog,ht=ot.geometry,q=w.isMeshStandardMaterial?it.environment:null,ft=(w.isMeshStandardMaterial?i:e).get(w.envMap||q),J=ft&&ft.mapping===ef?ft.image.height:null,St=E[w.type];w.precision!==null&&(S=l.getMaxPrecision(w.precision),S!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",S,"instead."));const Et=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,Nt=Et!==void 0?Et.length:0;let ae=0;ht.morphAttributes.position!==void 0&&(ae=1),ht.morphAttributes.normal!==void 0&&(ae=2),ht.morphAttributes.color!==void 0&&(ae=3);let Se,B,tt,k;if(St){const Te=Zi[St];Se=Te.vertexShader,B=Te.fragmentShader}else Se=w.vertexShader,B=w.fragmentShader,g.update(w),tt=g.getVertexShaderID(w),k=g.getFragmentShaderID(w);const Q=o.getRenderTarget(),_t=o.state.buffers.depth.getReversed(),At=ot.isInstancedMesh===!0,xt=ot.isBatchedMesh===!0,vt=!!w.map,Gt=!!w.matcap,I=!!ft,Ge=!!w.aoMap,oe=!!w.lightMap,Qt=!!w.bumpMap,Ot=!!w.normalMap,re=!!w.displacementMap,Ht=!!w.emissiveMap,le=!!w.metalnessMap,Ye=!!w.roughnessMap,je=w.anisotropy>0,U=w.clearcoat>0,A=w.dispersion>0,rt=w.iridescence>0,mt=w.sheen>0,Mt=w.transmission>0,dt=je&&!!w.anisotropyMap,kt=U&&!!w.clearcoatMap,wt=U&&!!w.clearcoatNormalMap,jt=U&&!!w.clearcoatRoughnessMap,Kt=rt&&!!w.iridescenceMap,Rt=rt&&!!w.iridescenceThicknessMap,zt=mt&&!!w.sheenColorMap,ie=mt&&!!w.sheenRoughnessMap,Zt=!!w.specularMap,Pt=!!w.specularColorMap,fe=!!w.specularIntensityMap,X=Mt&&!!w.transmissionMap,Ct=Mt&&!!w.thicknessMap,Ut=!!w.gradientMap,Xt=!!w.alphaMap,Tt=w.alphaTest>0,yt=!!w.alphaHash,Wt=!!w.extensions;let ce=hr;w.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(ce=o.toneMapping);const Ve={shaderID:St,shaderType:w.type,shaderName:w.name,vertexShader:Se,fragmentShader:B,defines:w.defines,customVertexShaderID:tt,customFragmentShaderID:k,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:S,batching:xt,batchingColor:xt&&ot._colorsTexture!==null,instancing:At,instancingColor:At&&ot.instanceColor!==null,instancingMorph:At&&ot.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:Q===null?o.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:vo,alphaToCoverage:!!w.alphaToCoverage,map:vt,matcap:Gt,envMap:I,envMapMode:I&&ft.mapping,envMapCubeUVHeight:J,aoMap:Ge,lightMap:oe,bumpMap:Qt,normalMap:Ot,displacementMap:y&&re,emissiveMap:Ht,normalMapObjectSpace:Ot&&w.normalMapType===CT,normalMapTangentSpace:Ot&&w.normalMapType===xx,metalnessMap:le,roughnessMap:Ye,anisotropy:je,anisotropyMap:dt,clearcoat:U,clearcoatMap:kt,clearcoatNormalMap:wt,clearcoatRoughnessMap:jt,dispersion:A,iridescence:rt,iridescenceMap:Kt,iridescenceThicknessMap:Rt,sheen:mt,sheenColorMap:zt,sheenRoughnessMap:ie,specularMap:Zt,specularColorMap:Pt,specularIntensityMap:fe,transmission:Mt,transmissionMap:X,thicknessMap:Ct,gradientMap:Ut,opaque:w.transparent===!1&&w.blending===co&&w.alphaToCoverage===!1,alphaMap:Xt,alphaTest:Tt,alphaHash:yt,combine:w.combine,mapUv:vt&&T(w.map.channel),aoMapUv:Ge&&T(w.aoMap.channel),lightMapUv:oe&&T(w.lightMap.channel),bumpMapUv:Qt&&T(w.bumpMap.channel),normalMapUv:Ot&&T(w.normalMap.channel),displacementMapUv:re&&T(w.displacementMap.channel),emissiveMapUv:Ht&&T(w.emissiveMap.channel),metalnessMapUv:le&&T(w.metalnessMap.channel),roughnessMapUv:Ye&&T(w.roughnessMap.channel),anisotropyMapUv:dt&&T(w.anisotropyMap.channel),clearcoatMapUv:kt&&T(w.clearcoatMap.channel),clearcoatNormalMapUv:wt&&T(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:jt&&T(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Kt&&T(w.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&T(w.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&T(w.sheenColorMap.channel),sheenRoughnessMapUv:ie&&T(w.sheenRoughnessMap.channel),specularMapUv:Zt&&T(w.specularMap.channel),specularColorMapUv:Pt&&T(w.specularColorMap.channel),specularIntensityMapUv:fe&&T(w.specularIntensityMap.channel),transmissionMapUv:X&&T(w.transmissionMap.channel),thicknessMapUv:Ct&&T(w.thicknessMap.channel),alphaMapUv:Xt&&T(w.alphaMap.channel),vertexTangents:!!ht.attributes.tangent&&(Ot||je),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,pointsUvs:ot.isPoints===!0&&!!ht.attributes.uv&&(vt||Xt),fog:!!ct,useFog:w.fog===!0,fogExp2:!!ct&&ct.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:_t,skinning:ot.isSkinnedMesh===!0,morphTargets:ht.morphAttributes.position!==void 0,morphNormals:ht.morphAttributes.normal!==void 0,morphColors:ht.morphAttributes.color!==void 0,morphTargetsCount:Nt,morphTextureStride:ae,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:w.dithering,shadowMapEnabled:o.shadowMap.enabled&&V.length>0,shadowMapType:o.shadowMap.type,toneMapping:ce,decodeVideoTexture:vt&&w.map.isVideoTexture===!0&&Ue.getTransfer(w.map.colorSpace)===ke,decodeVideoTextureEmissive:Ht&&w.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(w.emissiveMap.colorSpace)===ke,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ta,flipSided:w.side===Jn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Wt&&w.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&w.extensions.multiDraw===!0||xt)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ve.vertexUv1s=m.has(1),Ve.vertexUv2s=m.has(2),Ve.vertexUv3s=m.has(3),m.clear(),Ve}function x(w){const C=[];if(w.shaderID?C.push(w.shaderID):(C.push(w.customVertexShaderID),C.push(w.customFragmentShaderID)),w.defines!==void 0)for(const V in w.defines)C.push(V),C.push(w.defines[V]);return w.isRawShaderMaterial===!1&&(O(C,w),N(C,w),C.push(o.outputColorSpace)),C.push(w.customProgramCacheKey),C.join()}function O(w,C){w.push(C.precision),w.push(C.outputColorSpace),w.push(C.envMapMode),w.push(C.envMapCubeUVHeight),w.push(C.mapUv),w.push(C.alphaMapUv),w.push(C.lightMapUv),w.push(C.aoMapUv),w.push(C.bumpMapUv),w.push(C.normalMapUv),w.push(C.displacementMapUv),w.push(C.emissiveMapUv),w.push(C.metalnessMapUv),w.push(C.roughnessMapUv),w.push(C.anisotropyMapUv),w.push(C.clearcoatMapUv),w.push(C.clearcoatNormalMapUv),w.push(C.clearcoatRoughnessMapUv),w.push(C.iridescenceMapUv),w.push(C.iridescenceThicknessMapUv),w.push(C.sheenColorMapUv),w.push(C.sheenRoughnessMapUv),w.push(C.specularMapUv),w.push(C.specularColorMapUv),w.push(C.specularIntensityMapUv),w.push(C.transmissionMapUv),w.push(C.thicknessMapUv),w.push(C.combine),w.push(C.fogExp2),w.push(C.sizeAttenuation),w.push(C.morphTargetsCount),w.push(C.morphAttributeCount),w.push(C.numDirLights),w.push(C.numPointLights),w.push(C.numSpotLights),w.push(C.numSpotLightMaps),w.push(C.numHemiLights),w.push(C.numRectAreaLights),w.push(C.numDirLightShadows),w.push(C.numPointLightShadows),w.push(C.numSpotLightShadows),w.push(C.numSpotLightShadowsWithMaps),w.push(C.numLightProbes),w.push(C.shadowMapType),w.push(C.toneMapping),w.push(C.numClippingPlanes),w.push(C.numClipIntersection),w.push(C.depthPacking)}function N(w,C){d.disableAll(),C.supportsVertexTextures&&d.enable(0),C.instancing&&d.enable(1),C.instancingColor&&d.enable(2),C.instancingMorph&&d.enable(3),C.matcap&&d.enable(4),C.envMap&&d.enable(5),C.normalMapObjectSpace&&d.enable(6),C.normalMapTangentSpace&&d.enable(7),C.clearcoat&&d.enable(8),C.iridescence&&d.enable(9),C.alphaTest&&d.enable(10),C.vertexColors&&d.enable(11),C.vertexAlphas&&d.enable(12),C.vertexUv1s&&d.enable(13),C.vertexUv2s&&d.enable(14),C.vertexUv3s&&d.enable(15),C.vertexTangents&&d.enable(16),C.anisotropy&&d.enable(17),C.alphaHash&&d.enable(18),C.batching&&d.enable(19),C.dispersion&&d.enable(20),C.batchingColor&&d.enable(21),C.gradientMap&&d.enable(22),w.push(d.mask),d.disableAll(),C.fog&&d.enable(0),C.useFog&&d.enable(1),C.flatShading&&d.enable(2),C.logarithmicDepthBuffer&&d.enable(3),C.reversedDepthBuffer&&d.enable(4),C.skinning&&d.enable(5),C.morphTargets&&d.enable(6),C.morphNormals&&d.enable(7),C.morphColors&&d.enable(8),C.premultipliedAlpha&&d.enable(9),C.shadowMapEnabled&&d.enable(10),C.doubleSided&&d.enable(11),C.flipSided&&d.enable(12),C.useDepthPacking&&d.enable(13),C.dithering&&d.enable(14),C.transmission&&d.enable(15),C.sheen&&d.enable(16),C.opaque&&d.enable(17),C.pointsUvs&&d.enable(18),C.decodeVideoTexture&&d.enable(19),C.decodeVideoTextureEmissive&&d.enable(20),C.alphaToCoverage&&d.enable(21),w.push(d.mask)}function D(w){const C=E[w.type];let V;if(C){const it=Zi[C];V=x1.clone(it.uniforms)}else V=w.uniforms;return V}function F(w,C){let V;for(let it=0,ot=v.length;it<ot;it++){const ct=v[it];if(ct.cacheKey===C){V=ct,++V.usedTimes;break}}return V===void 0&&(V=new m2(o,C,w,c),v.push(V)),V}function z(w){if(--w.usedTimes===0){const C=v.indexOf(w);v[C]=v[v.length-1],v.pop(),w.destroy()}}function P(w){g.remove(w)}function G(){g.dispose()}return{getParameters:M,getProgramCacheKey:x,getUniforms:D,acquireProgram:F,releaseProgram:z,releaseShaderCache:P,programs:v,dispose:G}}function x2(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function r(h){o.delete(h)}function l(h,d,g){o.get(h)[d]=g}function c(){o=new WeakMap}return{has:e,get:i,remove:r,update:l,dispose:c}}function S2(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function ex(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function nx(){const o=[];let e=0;const i=[],r=[],l=[];function c(){e=0,i.length=0,r.length=0,l.length=0}function h(p,y,S,E,T,M){let x=o[e];return x===void 0?(x={id:p.id,object:p,geometry:y,material:S,groupOrder:E,renderOrder:p.renderOrder,z:T,group:M},o[e]=x):(x.id=p.id,x.object=p,x.geometry=y,x.material=S,x.groupOrder=E,x.renderOrder=p.renderOrder,x.z=T,x.group=M),e++,x}function d(p,y,S,E,T,M){const x=h(p,y,S,E,T,M);S.transmission>0?r.push(x):S.transparent===!0?l.push(x):i.push(x)}function g(p,y,S,E,T,M){const x=h(p,y,S,E,T,M);S.transmission>0?r.unshift(x):S.transparent===!0?l.unshift(x):i.unshift(x)}function m(p,y){i.length>1&&i.sort(p||S2),r.length>1&&r.sort(y||ex),l.length>1&&l.sort(y||ex)}function v(){for(let p=e,y=o.length;p<y;p++){const S=o[p];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:i,transmissive:r,transparent:l,init:c,push:d,unshift:g,finish:v,sort:m}}function M2(){let o=new WeakMap;function e(r,l){const c=o.get(r);let h;return c===void 0?(h=new nx,o.set(r,[h])):l>=c.length?(h=new nx,c.push(h)):h=c[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function E2(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new Y,color:new xe};break;case"SpotLight":i={position:new Y,direction:new Y,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new Y,color:new xe,distance:0,decay:0};break;case"HemisphereLight":i={direction:new Y,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":i={color:new xe,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return o[e.id]=i,i}}}function T2(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let b2=0;function A2(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function R2(o){const e=new E2,i=T2(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)r.probe.push(new Y);const l=new Y,c=new qe,h=new qe;function d(m){let v=0,p=0,y=0;for(let w=0;w<9;w++)r.probe[w].set(0,0,0);let S=0,E=0,T=0,M=0,x=0,O=0,N=0,D=0,F=0,z=0,P=0;m.sort(A2);for(let w=0,C=m.length;w<C;w++){const V=m[w],it=V.color,ot=V.intensity,ct=V.distance,ht=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)v+=it.r*ot,p+=it.g*ot,y+=it.b*ot;else if(V.isLightProbe){for(let q=0;q<9;q++)r.probe[q].addScaledVector(V.sh.coefficients[q],ot);P++}else if(V.isDirectionalLight){const q=e.get(V);if(q.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const ft=V.shadow,J=i.get(V);J.shadowIntensity=ft.intensity,J.shadowBias=ft.bias,J.shadowNormalBias=ft.normalBias,J.shadowRadius=ft.radius,J.shadowMapSize=ft.mapSize,r.directionalShadow[S]=J,r.directionalShadowMap[S]=ht,r.directionalShadowMatrix[S]=V.shadow.matrix,O++}r.directional[S]=q,S++}else if(V.isSpotLight){const q=e.get(V);q.position.setFromMatrixPosition(V.matrixWorld),q.color.copy(it).multiplyScalar(ot),q.distance=ct,q.coneCos=Math.cos(V.angle),q.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),q.decay=V.decay,r.spot[T]=q;const ft=V.shadow;if(V.map&&(r.spotLightMap[F]=V.map,F++,ft.updateMatrices(V),V.castShadow&&z++),r.spotLightMatrix[T]=ft.matrix,V.castShadow){const J=i.get(V);J.shadowIntensity=ft.intensity,J.shadowBias=ft.bias,J.shadowNormalBias=ft.normalBias,J.shadowRadius=ft.radius,J.shadowMapSize=ft.mapSize,r.spotShadow[T]=J,r.spotShadowMap[T]=ht,D++}T++}else if(V.isRectAreaLight){const q=e.get(V);q.color.copy(it).multiplyScalar(ot),q.halfWidth.set(V.width*.5,0,0),q.halfHeight.set(0,V.height*.5,0),r.rectArea[M]=q,M++}else if(V.isPointLight){const q=e.get(V);if(q.color.copy(V.color).multiplyScalar(V.intensity),q.distance=V.distance,q.decay=V.decay,V.castShadow){const ft=V.shadow,J=i.get(V);J.shadowIntensity=ft.intensity,J.shadowBias=ft.bias,J.shadowNormalBias=ft.normalBias,J.shadowRadius=ft.radius,J.shadowMapSize=ft.mapSize,J.shadowCameraNear=ft.camera.near,J.shadowCameraFar=ft.camera.far,r.pointShadow[E]=J,r.pointShadowMap[E]=ht,r.pointShadowMatrix[E]=V.shadow.matrix,N++}r.point[E]=q,E++}else if(V.isHemisphereLight){const q=e.get(V);q.skyColor.copy(V.color).multiplyScalar(ot),q.groundColor.copy(V.groundColor).multiplyScalar(ot),r.hemi[x]=q,x++}}M>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Bt.LTC_FLOAT_1,r.rectAreaLTC2=Bt.LTC_FLOAT_2):(r.rectAreaLTC1=Bt.LTC_HALF_1,r.rectAreaLTC2=Bt.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=p,r.ambient[2]=y;const G=r.hash;(G.directionalLength!==S||G.pointLength!==E||G.spotLength!==T||G.rectAreaLength!==M||G.hemiLength!==x||G.numDirectionalShadows!==O||G.numPointShadows!==N||G.numSpotShadows!==D||G.numSpotMaps!==F||G.numLightProbes!==P)&&(r.directional.length=S,r.spot.length=T,r.rectArea.length=M,r.point.length=E,r.hemi.length=x,r.directionalShadow.length=O,r.directionalShadowMap.length=O,r.pointShadow.length=N,r.pointShadowMap.length=N,r.spotShadow.length=D,r.spotShadowMap.length=D,r.directionalShadowMatrix.length=O,r.pointShadowMatrix.length=N,r.spotLightMatrix.length=D+F-z,r.spotLightMap.length=F,r.numSpotLightShadowsWithMaps=z,r.numLightProbes=P,G.directionalLength=S,G.pointLength=E,G.spotLength=T,G.rectAreaLength=M,G.hemiLength=x,G.numDirectionalShadows=O,G.numPointShadows=N,G.numSpotShadows=D,G.numSpotMaps=F,G.numLightProbes=P,r.version=b2++)}function g(m,v){let p=0,y=0,S=0,E=0,T=0;const M=v.matrixWorldInverse;for(let x=0,O=m.length;x<O;x++){const N=m[x];if(N.isDirectionalLight){const D=r.directional[p];D.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(M),p++}else if(N.isSpotLight){const D=r.spot[S];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(M),D.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(M),S++}else if(N.isRectAreaLight){const D=r.rectArea[E];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(M),h.identity(),c.copy(N.matrixWorld),c.premultiply(M),h.extractRotation(c),D.halfWidth.set(N.width*.5,0,0),D.halfHeight.set(0,N.height*.5,0),D.halfWidth.applyMatrix4(h),D.halfHeight.applyMatrix4(h),E++}else if(N.isPointLight){const D=r.point[y];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(M),y++}else if(N.isHemisphereLight){const D=r.hemi[T];D.direction.setFromMatrixPosition(N.matrixWorld),D.direction.transformDirection(M),T++}}}return{setup:d,setupView:g,state:r}}function ix(o){const e=new R2(o),i=[],r=[];function l(v){m.camera=v,i.length=0,r.length=0}function c(v){i.push(v)}function h(v){r.push(v)}function d(){e.setup(i)}function g(v){e.setupView(i,v)}const m={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:m,setupLights:d,setupLightsView:g,pushLight:c,pushShadow:h}}function C2(o){let e=new WeakMap;function i(l,c=0){const h=e.get(l);let d;return h===void 0?(d=new ix(o),e.set(l,[d])):c>=h.length?(d=new ix(o),h.push(d)):d=h[c],d}function r(){e=new WeakMap}return{get:i,dispose:r}}const w2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function U2(o,e,i){let r=new bm;const l=new Jt,c=new Jt,h=new sn,d=new J1({depthPacking:RT}),g=new $1,m={},v=i.maxTextureSize,p={[dr]:Jn,[Jn]:dr,[Ta]:Ta},y=new ea({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:w2,fragmentShader:D2}),S=y.clone();S.defines.HORIZONTAL_PASS=1;const E=new An;E.setAttribute("position",new hi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new Qn(E,y),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cx;let x=this.type;this.render=function(z,P,G){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||z.length===0)return;const w=o.getRenderTarget(),C=o.getActiveCubeFace(),V=o.getActiveMipmapLevel(),it=o.state;it.setBlending(fr),it.buffers.depth.getReversed()===!0?it.buffers.color.setClear(0,0,0,0):it.buffers.color.setClear(1,1,1,1),it.buffers.depth.setTest(!0),it.setScissorTest(!1);const ot=x!==Ea&&this.type===Ea,ct=x===Ea&&this.type!==Ea;for(let ht=0,q=z.length;ht<q;ht++){const ft=z[ht],J=ft.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",ft,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;l.copy(J.mapSize);const St=J.getFrameExtents();if(l.multiply(St),c.copy(J.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(c.x=Math.floor(v/St.x),l.x=c.x*St.x,J.mapSize.x=c.x),l.y>v&&(c.y=Math.floor(v/St.y),l.y=c.y*St.y,J.mapSize.y=c.y)),J.map===null||ot===!0||ct===!0){const Nt=this.type!==Ea?{minFilter:fi,magFilter:fi}:{};J.map!==null&&J.map.dispose(),J.map=new ts(l.x,l.y,Nt),J.map.texture.name=ft.name+".shadowMap",J.camera.updateProjectionMatrix()}o.setRenderTarget(J.map),o.clear();const Et=J.getViewportCount();for(let Nt=0;Nt<Et;Nt++){const ae=J.getViewport(Nt);h.set(c.x*ae.x,c.y*ae.y,c.x*ae.z,c.y*ae.w),it.viewport(h),J.updateMatrices(ft,Nt),r=J.getFrustum(),D(P,G,J.camera,ft,this.type)}J.isPointLightShadow!==!0&&this.type===Ea&&O(J,G),J.needsUpdate=!1}x=this.type,M.needsUpdate=!1,o.setRenderTarget(w,C,V)};function O(z,P){const G=e.update(T);y.defines.VSM_SAMPLES!==z.blurSamples&&(y.defines.VSM_SAMPLES=z.blurSamples,S.defines.VSM_SAMPLES=z.blurSamples,y.needsUpdate=!0,S.needsUpdate=!0),z.mapPass===null&&(z.mapPass=new ts(l.x,l.y)),y.uniforms.shadow_pass.value=z.map.texture,y.uniforms.resolution.value=z.mapSize,y.uniforms.radius.value=z.radius,o.setRenderTarget(z.mapPass),o.clear(),o.renderBufferDirect(P,null,G,y,T,null),S.uniforms.shadow_pass.value=z.mapPass.texture,S.uniforms.resolution.value=z.mapSize,S.uniforms.radius.value=z.radius,o.setRenderTarget(z.map),o.clear(),o.renderBufferDirect(P,null,G,S,T,null)}function N(z,P,G,w){let C=null;const V=G.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(V!==void 0)C=V;else if(C=G.isPointLight===!0?g:d,o.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const it=C.uuid,ot=P.uuid;let ct=m[it];ct===void 0&&(ct={},m[it]=ct);let ht=ct[ot];ht===void 0&&(ht=C.clone(),ct[ot]=ht,P.addEventListener("dispose",F)),C=ht}if(C.visible=P.visible,C.wireframe=P.wireframe,w===Ea?C.side=P.shadowSide!==null?P.shadowSide:P.side:C.side=P.shadowSide!==null?P.shadowSide:p[P.side],C.alphaMap=P.alphaMap,C.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,C.map=P.map,C.clipShadows=P.clipShadows,C.clippingPlanes=P.clippingPlanes,C.clipIntersection=P.clipIntersection,C.displacementMap=P.displacementMap,C.displacementScale=P.displacementScale,C.displacementBias=P.displacementBias,C.wireframeLinewidth=P.wireframeLinewidth,C.linewidth=P.linewidth,G.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const it=o.properties.get(C);it.light=G}return C}function D(z,P,G,w,C){if(z.visible===!1)return;if(z.layers.test(P.layers)&&(z.isMesh||z.isLine||z.isPoints)&&(z.castShadow||z.receiveShadow&&C===Ea)&&(!z.frustumCulled||r.intersectsObject(z))){z.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,z.matrixWorld);const ot=e.update(z),ct=z.material;if(Array.isArray(ct)){const ht=ot.groups;for(let q=0,ft=ht.length;q<ft;q++){const J=ht[q],St=ct[J.materialIndex];if(St&&St.visible){const Et=N(z,St,w,C);z.onBeforeShadow(o,z,P,G,ot,Et,J),o.renderBufferDirect(G,null,ot,Et,z,J),z.onAfterShadow(o,z,P,G,ot,Et,J)}}}else if(ct.visible){const ht=N(z,ct,w,C);z.onBeforeShadow(o,z,P,G,ot,ht,null),o.renderBufferDirect(G,null,ot,ht,z,null),z.onAfterShadow(o,z,P,G,ot,ht,null)}}const it=z.children;for(let ot=0,ct=it.length;ot<ct;ot++)D(it[ot],P,G,w,C)}function F(z){z.target.removeEventListener("dispose",F);for(const G in m){const w=m[G],C=z.target.uuid;C in w&&(w[C].dispose(),delete w[C])}}}const N2={[Ep]:Tp,[bp]:Cp,[Ap]:wp,[po]:Rp,[Tp]:Ep,[Cp]:bp,[wp]:Ap,[Rp]:po};function L2(o,e){function i(){let X=!1;const Ct=new sn;let Ut=null;const Xt=new sn(0,0,0,0);return{setMask:function(Tt){Ut!==Tt&&!X&&(o.colorMask(Tt,Tt,Tt,Tt),Ut=Tt)},setLocked:function(Tt){X=Tt},setClear:function(Tt,yt,Wt,ce,Ve){Ve===!0&&(Tt*=ce,yt*=ce,Wt*=ce),Ct.set(Tt,yt,Wt,ce),Xt.equals(Ct)===!1&&(o.clearColor(Tt,yt,Wt,ce),Xt.copy(Ct))},reset:function(){X=!1,Ut=null,Xt.set(-1,0,0,0)}}}function r(){let X=!1,Ct=!1,Ut=null,Xt=null,Tt=null;return{setReversed:function(yt){if(Ct!==yt){const Wt=e.get("EXT_clip_control");yt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),Ct=yt;const ce=Tt;Tt=null,this.setClear(ce)}},getReversed:function(){return Ct},setTest:function(yt){yt?Q(o.DEPTH_TEST):_t(o.DEPTH_TEST)},setMask:function(yt){Ut!==yt&&!X&&(o.depthMask(yt),Ut=yt)},setFunc:function(yt){if(Ct&&(yt=N2[yt]),Xt!==yt){switch(yt){case Ep:o.depthFunc(o.NEVER);break;case Tp:o.depthFunc(o.ALWAYS);break;case bp:o.depthFunc(o.LESS);break;case po:o.depthFunc(o.LEQUAL);break;case Ap:o.depthFunc(o.EQUAL);break;case Rp:o.depthFunc(o.GEQUAL);break;case Cp:o.depthFunc(o.GREATER);break;case wp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Xt=yt}},setLocked:function(yt){X=yt},setClear:function(yt){Tt!==yt&&(Ct&&(yt=1-yt),o.clearDepth(yt),Tt=yt)},reset:function(){X=!1,Ut=null,Xt=null,Tt=null,Ct=!1}}}function l(){let X=!1,Ct=null,Ut=null,Xt=null,Tt=null,yt=null,Wt=null,ce=null,Ve=null;return{setTest:function(Te){X||(Te?Q(o.STENCIL_TEST):_t(o.STENCIL_TEST))},setMask:function(Te){Ct!==Te&&!X&&(o.stencilMask(Te),Ct=Te)},setFunc:function(Te,tn,vn){(Ut!==Te||Xt!==tn||Tt!==vn)&&(o.stencilFunc(Te,tn,vn),Ut=Te,Xt=tn,Tt=vn)},setOp:function(Te,tn,vn){(yt!==Te||Wt!==tn||ce!==vn)&&(o.stencilOp(Te,tn,vn),yt=Te,Wt=tn,ce=vn)},setLocked:function(Te){X=Te},setClear:function(Te){Ve!==Te&&(o.clearStencil(Te),Ve=Te)},reset:function(){X=!1,Ct=null,Ut=null,Xt=null,Tt=null,yt=null,Wt=null,ce=null,Ve=null}}}const c=new i,h=new r,d=new l,g=new WeakMap,m=new WeakMap;let v={},p={},y=new WeakMap,S=[],E=null,T=!1,M=null,x=null,O=null,N=null,D=null,F=null,z=null,P=new xe(0,0,0),G=0,w=!1,C=null,V=null,it=null,ot=null,ct=null;const ht=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,ft=0;const J=o.getParameter(o.VERSION);J.indexOf("WebGL")!==-1?(ft=parseFloat(/^WebGL (\d)/.exec(J)[1]),q=ft>=1):J.indexOf("OpenGL ES")!==-1&&(ft=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),q=ft>=2);let St=null,Et={};const Nt=o.getParameter(o.SCISSOR_BOX),ae=o.getParameter(o.VIEWPORT),Se=new sn().fromArray(Nt),B=new sn().fromArray(ae);function tt(X,Ct,Ut,Xt){const Tt=new Uint8Array(4),yt=o.createTexture();o.bindTexture(X,yt),o.texParameteri(X,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(X,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Wt=0;Wt<Ut;Wt++)X===o.TEXTURE_3D||X===o.TEXTURE_2D_ARRAY?o.texImage3D(Ct,0,o.RGBA,1,1,Xt,0,o.RGBA,o.UNSIGNED_BYTE,Tt):o.texImage2D(Ct+Wt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Tt);return yt}const k={};k[o.TEXTURE_2D]=tt(o.TEXTURE_2D,o.TEXTURE_2D,1),k[o.TEXTURE_CUBE_MAP]=tt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[o.TEXTURE_2D_ARRAY]=tt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),k[o.TEXTURE_3D]=tt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),h.setClear(1),d.setClear(0),Q(o.DEPTH_TEST),h.setFunc(po),Qt(!1),Ot(j_),Q(o.CULL_FACE),Ge(fr);function Q(X){v[X]!==!0&&(o.enable(X),v[X]=!0)}function _t(X){v[X]!==!1&&(o.disable(X),v[X]=!1)}function At(X,Ct){return p[X]!==Ct?(o.bindFramebuffer(X,Ct),p[X]=Ct,X===o.DRAW_FRAMEBUFFER&&(p[o.FRAMEBUFFER]=Ct),X===o.FRAMEBUFFER&&(p[o.DRAW_FRAMEBUFFER]=Ct),!0):!1}function xt(X,Ct){let Ut=S,Xt=!1;if(X){Ut=y.get(Ct),Ut===void 0&&(Ut=[],y.set(Ct,Ut));const Tt=X.textures;if(Ut.length!==Tt.length||Ut[0]!==o.COLOR_ATTACHMENT0){for(let yt=0,Wt=Tt.length;yt<Wt;yt++)Ut[yt]=o.COLOR_ATTACHMENT0+yt;Ut.length=Tt.length,Xt=!0}}else Ut[0]!==o.BACK&&(Ut[0]=o.BACK,Xt=!0);Xt&&o.drawBuffers(Ut)}function vt(X){return E!==X?(o.useProgram(X),E=X,!0):!1}const Gt={[Zr]:o.FUNC_ADD,[$E]:o.FUNC_SUBTRACT,[tT]:o.FUNC_REVERSE_SUBTRACT};Gt[eT]=o.MIN,Gt[nT]=o.MAX;const I={[iT]:o.ZERO,[aT]:o.ONE,[rT]:o.SRC_COLOR,[Sp]:o.SRC_ALPHA,[fT]:o.SRC_ALPHA_SATURATE,[uT]:o.DST_COLOR,[oT]:o.DST_ALPHA,[sT]:o.ONE_MINUS_SRC_COLOR,[Mp]:o.ONE_MINUS_SRC_ALPHA,[cT]:o.ONE_MINUS_DST_COLOR,[lT]:o.ONE_MINUS_DST_ALPHA,[hT]:o.CONSTANT_COLOR,[dT]:o.ONE_MINUS_CONSTANT_COLOR,[pT]:o.CONSTANT_ALPHA,[mT]:o.ONE_MINUS_CONSTANT_ALPHA};function Ge(X,Ct,Ut,Xt,Tt,yt,Wt,ce,Ve,Te){if(X===fr){T===!0&&(_t(o.BLEND),T=!1);return}if(T===!1&&(Q(o.BLEND),T=!0),X!==JE){if(X!==M||Te!==w){if((x!==Zr||D!==Zr)&&(o.blendEquation(o.FUNC_ADD),x=Zr,D=Zr),Te)switch(X){case co:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case jr:o.blendFunc(o.ONE,o.ONE);break;case Z_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case K_:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case co:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case jr:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case Z_:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case K_:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}O=null,N=null,F=null,z=null,P.set(0,0,0),G=0,M=X,w=Te}return}Tt=Tt||Ct,yt=yt||Ut,Wt=Wt||Xt,(Ct!==x||Tt!==D)&&(o.blendEquationSeparate(Gt[Ct],Gt[Tt]),x=Ct,D=Tt),(Ut!==O||Xt!==N||yt!==F||Wt!==z)&&(o.blendFuncSeparate(I[Ut],I[Xt],I[yt],I[Wt]),O=Ut,N=Xt,F=yt,z=Wt),(ce.equals(P)===!1||Ve!==G)&&(o.blendColor(ce.r,ce.g,ce.b,Ve),P.copy(ce),G=Ve),M=X,w=!1}function oe(X,Ct){X.side===Ta?_t(o.CULL_FACE):Q(o.CULL_FACE);let Ut=X.side===Jn;Ct&&(Ut=!Ut),Qt(Ut),X.blending===co&&X.transparent===!1?Ge(fr):Ge(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),h.setFunc(X.depthFunc),h.setTest(X.depthTest),h.setMask(X.depthWrite),c.setMask(X.colorWrite);const Xt=X.stencilWrite;d.setTest(Xt),Xt&&(d.setMask(X.stencilWriteMask),d.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),d.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Ht(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?Q(o.SAMPLE_ALPHA_TO_COVERAGE):_t(o.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(X){C!==X&&(X?o.frontFace(o.CW):o.frontFace(o.CCW),C=X)}function Ot(X){X!==ZE?(Q(o.CULL_FACE),X!==V&&(X===j_?o.cullFace(o.BACK):X===KE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):_t(o.CULL_FACE),V=X}function re(X){X!==it&&(q&&o.lineWidth(X),it=X)}function Ht(X,Ct,Ut){X?(Q(o.POLYGON_OFFSET_FILL),(ot!==Ct||ct!==Ut)&&(o.polygonOffset(Ct,Ut),ot=Ct,ct=Ut)):_t(o.POLYGON_OFFSET_FILL)}function le(X){X?Q(o.SCISSOR_TEST):_t(o.SCISSOR_TEST)}function Ye(X){X===void 0&&(X=o.TEXTURE0+ht-1),St!==X&&(o.activeTexture(X),St=X)}function je(X,Ct,Ut){Ut===void 0&&(St===null?Ut=o.TEXTURE0+ht-1:Ut=St);let Xt=Et[Ut];Xt===void 0&&(Xt={type:void 0,texture:void 0},Et[Ut]=Xt),(Xt.type!==X||Xt.texture!==Ct)&&(St!==Ut&&(o.activeTexture(Ut),St=Ut),o.bindTexture(X,Ct||k[X]),Xt.type=X,Xt.texture=Ct)}function U(){const X=Et[St];X!==void 0&&X.type!==void 0&&(o.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function A(){try{o.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function rt(){try{o.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function mt(){try{o.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Mt(){try{o.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function dt(){try{o.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function kt(){try{o.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function wt(){try{o.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function jt(){try{o.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Kt(){try{o.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Rt(){try{o.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function zt(X){Se.equals(X)===!1&&(o.scissor(X.x,X.y,X.z,X.w),Se.copy(X))}function ie(X){B.equals(X)===!1&&(o.viewport(X.x,X.y,X.z,X.w),B.copy(X))}function Zt(X,Ct){let Ut=m.get(Ct);Ut===void 0&&(Ut=new WeakMap,m.set(Ct,Ut));let Xt=Ut.get(X);Xt===void 0&&(Xt=o.getUniformBlockIndex(Ct,X.name),Ut.set(X,Xt))}function Pt(X,Ct){const Xt=m.get(Ct).get(X);g.get(Ct)!==Xt&&(o.uniformBlockBinding(Ct,Xt,X.__bindingPointIndex),g.set(Ct,Xt))}function fe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},St=null,Et={},p={},y=new WeakMap,S=[],E=null,T=!1,M=null,x=null,O=null,N=null,D=null,F=null,z=null,P=new xe(0,0,0),G=0,w=!1,C=null,V=null,it=null,ot=null,ct=null,Se.set(0,0,o.canvas.width,o.canvas.height),B.set(0,0,o.canvas.width,o.canvas.height),c.reset(),h.reset(),d.reset()}return{buffers:{color:c,depth:h,stencil:d},enable:Q,disable:_t,bindFramebuffer:At,drawBuffers:xt,useProgram:vt,setBlending:Ge,setMaterial:oe,setFlipSided:Qt,setCullFace:Ot,setLineWidth:re,setPolygonOffset:Ht,setScissorTest:le,activeTexture:Ye,bindTexture:je,unbindTexture:U,compressedTexImage2D:A,compressedTexImage3D:rt,texImage2D:Kt,texImage3D:Rt,updateUBOMapping:Zt,uniformBlockBinding:Pt,texStorage2D:wt,texStorage3D:jt,texSubImage2D:mt,texSubImage3D:Mt,compressedTexSubImage2D:dt,compressedTexSubImage3D:kt,scissor:zt,viewport:ie,reset:fe}}function O2(o,e,i,r,l,c,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Jt,v=new WeakMap;let p;const y=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(U,A){return S?new OffscreenCanvas(U,A):Ll("canvas")}function T(U,A,rt){let mt=1;const Mt=je(U);if((Mt.width>rt||Mt.height>rt)&&(mt=rt/Math.max(Mt.width,Mt.height)),mt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const dt=Math.floor(mt*Mt.width),kt=Math.floor(mt*Mt.height);p===void 0&&(p=E(dt,kt));const wt=A?E(dt,kt):p;return wt.width=dt,wt.height=kt,wt.getContext("2d").drawImage(U,0,0,dt,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+dt+"x"+kt+")."),wt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),U;return U}function M(U){return U.generateMipmaps}function x(U){o.generateMipmap(U)}function O(U){return U.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?o.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function N(U,A,rt,mt,Mt=!1){if(U!==null){if(o[U]!==void 0)return o[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let dt=A;if(A===o.RED&&(rt===o.FLOAT&&(dt=o.R32F),rt===o.HALF_FLOAT&&(dt=o.R16F),rt===o.UNSIGNED_BYTE&&(dt=o.R8)),A===o.RED_INTEGER&&(rt===o.UNSIGNED_BYTE&&(dt=o.R8UI),rt===o.UNSIGNED_SHORT&&(dt=o.R16UI),rt===o.UNSIGNED_INT&&(dt=o.R32UI),rt===o.BYTE&&(dt=o.R8I),rt===o.SHORT&&(dt=o.R16I),rt===o.INT&&(dt=o.R32I)),A===o.RG&&(rt===o.FLOAT&&(dt=o.RG32F),rt===o.HALF_FLOAT&&(dt=o.RG16F),rt===o.UNSIGNED_BYTE&&(dt=o.RG8)),A===o.RG_INTEGER&&(rt===o.UNSIGNED_BYTE&&(dt=o.RG8UI),rt===o.UNSIGNED_SHORT&&(dt=o.RG16UI),rt===o.UNSIGNED_INT&&(dt=o.RG32UI),rt===o.BYTE&&(dt=o.RG8I),rt===o.SHORT&&(dt=o.RG16I),rt===o.INT&&(dt=o.RG32I)),A===o.RGB_INTEGER&&(rt===o.UNSIGNED_BYTE&&(dt=o.RGB8UI),rt===o.UNSIGNED_SHORT&&(dt=o.RGB16UI),rt===o.UNSIGNED_INT&&(dt=o.RGB32UI),rt===o.BYTE&&(dt=o.RGB8I),rt===o.SHORT&&(dt=o.RGB16I),rt===o.INT&&(dt=o.RGB32I)),A===o.RGBA_INTEGER&&(rt===o.UNSIGNED_BYTE&&(dt=o.RGBA8UI),rt===o.UNSIGNED_SHORT&&(dt=o.RGBA16UI),rt===o.UNSIGNED_INT&&(dt=o.RGBA32UI),rt===o.BYTE&&(dt=o.RGBA8I),rt===o.SHORT&&(dt=o.RGBA16I),rt===o.INT&&(dt=o.RGBA32I)),A===o.RGB&&(rt===o.UNSIGNED_INT_5_9_9_9_REV&&(dt=o.RGB9_E5),rt===o.UNSIGNED_INT_10F_11F_11F_REV&&(dt=o.R11F_G11F_B10F)),A===o.RGBA){const kt=Mt?Kc:Ue.getTransfer(mt);rt===o.FLOAT&&(dt=o.RGBA32F),rt===o.HALF_FLOAT&&(dt=o.RGBA16F),rt===o.UNSIGNED_BYTE&&(dt=kt===ke?o.SRGB8_ALPHA8:o.RGBA8),rt===o.UNSIGNED_SHORT_4_4_4_4&&(dt=o.RGBA4),rt===o.UNSIGNED_SHORT_5_5_5_1&&(dt=o.RGB5_A1)}return(dt===o.R16F||dt===o.R32F||dt===o.RG16F||dt===o.RG32F||dt===o.RGBA16F||dt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),dt}function D(U,A){let rt;return U?A===null||A===$r||A===wl?rt=o.DEPTH24_STENCIL8:A===Qi?rt=o.DEPTH32F_STENCIL8:A===Cl&&(rt=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===$r||A===wl?rt=o.DEPTH_COMPONENT24:A===Qi?rt=o.DEPTH_COMPONENT32F:A===Cl&&(rt=o.DEPTH_COMPONENT16),rt}function F(U,A){return M(U)===!0||U.isFramebufferTexture&&U.minFilter!==fi&&U.minFilter!==Ki?Math.log2(Math.max(A.width,A.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?A.mipmaps.length:1}function z(U){const A=U.target;A.removeEventListener("dispose",z),G(A),A.isVideoTexture&&v.delete(A)}function P(U){const A=U.target;A.removeEventListener("dispose",P),C(A)}function G(U){const A=r.get(U);if(A.__webglInit===void 0)return;const rt=U.source,mt=y.get(rt);if(mt){const Mt=mt[A.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&w(U),Object.keys(mt).length===0&&y.delete(rt)}r.remove(U)}function w(U){const A=r.get(U);o.deleteTexture(A.__webglTexture);const rt=U.source,mt=y.get(rt);delete mt[A.__cacheKey],h.memory.textures--}function C(U){const A=r.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),r.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(A.__webglFramebuffer[mt]))for(let Mt=0;Mt<A.__webglFramebuffer[mt].length;Mt++)o.deleteFramebuffer(A.__webglFramebuffer[mt][Mt]);else o.deleteFramebuffer(A.__webglFramebuffer[mt]);A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer[mt])}else{if(Array.isArray(A.__webglFramebuffer))for(let mt=0;mt<A.__webglFramebuffer.length;mt++)o.deleteFramebuffer(A.__webglFramebuffer[mt]);else o.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&o.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let mt=0;mt<A.__webglColorRenderbuffer.length;mt++)A.__webglColorRenderbuffer[mt]&&o.deleteRenderbuffer(A.__webglColorRenderbuffer[mt]);A.__webglDepthRenderbuffer&&o.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const rt=U.textures;for(let mt=0,Mt=rt.length;mt<Mt;mt++){const dt=r.get(rt[mt]);dt.__webglTexture&&(o.deleteTexture(dt.__webglTexture),h.memory.textures--),r.remove(rt[mt])}r.remove(U)}let V=0;function it(){V=0}function ot(){const U=V;return U>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+l.maxTextures),V+=1,U}function ct(U){const A=[];return A.push(U.wrapS),A.push(U.wrapT),A.push(U.wrapR||0),A.push(U.magFilter),A.push(U.minFilter),A.push(U.anisotropy),A.push(U.internalFormat),A.push(U.format),A.push(U.type),A.push(U.generateMipmaps),A.push(U.premultiplyAlpha),A.push(U.flipY),A.push(U.unpackAlignment),A.push(U.colorSpace),A.join()}function ht(U,A){const rt=r.get(U);if(U.isVideoTexture&&le(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&rt.__version!==U.version){const mt=U.image;if(mt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(rt,U,A);return}}else U.isExternalTexture&&(rt.__webglTexture=U.sourceTexture?U.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,rt.__webglTexture,o.TEXTURE0+A)}function q(U,A){const rt=r.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&rt.__version!==U.version){k(rt,U,A);return}i.bindTexture(o.TEXTURE_2D_ARRAY,rt.__webglTexture,o.TEXTURE0+A)}function ft(U,A){const rt=r.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&rt.__version!==U.version){k(rt,U,A);return}i.bindTexture(o.TEXTURE_3D,rt.__webglTexture,o.TEXTURE0+A)}function J(U,A){const rt=r.get(U);if(U.version>0&&rt.__version!==U.version){Q(rt,U,A);return}i.bindTexture(o.TEXTURE_CUBE_MAP,rt.__webglTexture,o.TEXTURE0+A)}const St={[Zc]:o.REPEAT,[Qr]:o.CLAMP_TO_EDGE,[Np]:o.MIRRORED_REPEAT},Et={[fi]:o.NEAREST,[bT]:o.NEAREST_MIPMAP_NEAREST,[uc]:o.NEAREST_MIPMAP_LINEAR,[Ki]:o.LINEAR,[Id]:o.LINEAR_MIPMAP_NEAREST,[Jr]:o.LINEAR_MIPMAP_LINEAR},Nt={[wT]:o.NEVER,[zT]:o.ALWAYS,[DT]:o.LESS,[Sx]:o.LEQUAL,[UT]:o.EQUAL,[OT]:o.GEQUAL,[NT]:o.GREATER,[LT]:o.NOTEQUAL};function ae(U,A){if(A.type===Qi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Ki||A.magFilter===Id||A.magFilter===uc||A.magFilter===Jr||A.minFilter===Ki||A.minFilter===Id||A.minFilter===uc||A.minFilter===Jr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(U,o.TEXTURE_WRAP_S,St[A.wrapS]),o.texParameteri(U,o.TEXTURE_WRAP_T,St[A.wrapT]),(U===o.TEXTURE_3D||U===o.TEXTURE_2D_ARRAY)&&o.texParameteri(U,o.TEXTURE_WRAP_R,St[A.wrapR]),o.texParameteri(U,o.TEXTURE_MAG_FILTER,Et[A.magFilter]),o.texParameteri(U,o.TEXTURE_MIN_FILTER,Et[A.minFilter]),A.compareFunction&&(o.texParameteri(U,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(U,o.TEXTURE_COMPARE_FUNC,Nt[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===fi||A.minFilter!==uc&&A.minFilter!==Jr||A.type===Qi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||r.get(A).__currentAnisotropy){const rt=e.get("EXT_texture_filter_anisotropic");o.texParameterf(U,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,l.getMaxAnisotropy())),r.get(A).__currentAnisotropy=A.anisotropy}}}function Se(U,A){let rt=!1;U.__webglInit===void 0&&(U.__webglInit=!0,A.addEventListener("dispose",z));const mt=A.source;let Mt=y.get(mt);Mt===void 0&&(Mt={},y.set(mt,Mt));const dt=ct(A);if(dt!==U.__cacheKey){Mt[dt]===void 0&&(Mt[dt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,rt=!0),Mt[dt].usedTimes++;const kt=Mt[U.__cacheKey];kt!==void 0&&(Mt[U.__cacheKey].usedTimes--,kt.usedTimes===0&&w(A)),U.__cacheKey=dt,U.__webglTexture=Mt[dt].texture}return rt}function B(U,A,rt){return Math.floor(Math.floor(U/rt)/A)}function tt(U,A,rt,mt){const dt=U.updateRanges;if(dt.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,A.width,A.height,rt,mt,A.data);else{dt.sort((Rt,zt)=>Rt.start-zt.start);let kt=0;for(let Rt=1;Rt<dt.length;Rt++){const zt=dt[kt],ie=dt[Rt],Zt=zt.start+zt.count,Pt=B(ie.start,A.width,4),fe=B(zt.start,A.width,4);ie.start<=Zt+1&&Pt===fe&&B(ie.start+ie.count-1,A.width,4)===Pt?zt.count=Math.max(zt.count,ie.start+ie.count-zt.start):(++kt,dt[kt]=ie)}dt.length=kt+1;const wt=o.getParameter(o.UNPACK_ROW_LENGTH),jt=o.getParameter(o.UNPACK_SKIP_PIXELS),Kt=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,A.width);for(let Rt=0,zt=dt.length;Rt<zt;Rt++){const ie=dt[Rt],Zt=Math.floor(ie.start/4),Pt=Math.ceil(ie.count/4),fe=Zt%A.width,X=Math.floor(Zt/A.width),Ct=Pt,Ut=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,fe),o.pixelStorei(o.UNPACK_SKIP_ROWS,X),i.texSubImage2D(o.TEXTURE_2D,0,fe,X,Ct,Ut,rt,mt,A.data)}U.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,wt),o.pixelStorei(o.UNPACK_SKIP_PIXELS,jt),o.pixelStorei(o.UNPACK_SKIP_ROWS,Kt)}}function k(U,A,rt){let mt=o.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(mt=o.TEXTURE_2D_ARRAY),A.isData3DTexture&&(mt=o.TEXTURE_3D);const Mt=Se(U,A),dt=A.source;i.bindTexture(mt,U.__webglTexture,o.TEXTURE0+rt);const kt=r.get(dt);if(dt.version!==kt.__version||Mt===!0){i.activeTexture(o.TEXTURE0+rt);const wt=Ue.getPrimaries(Ue.workingColorSpace),jt=A.colorSpace===cr?null:Ue.getPrimaries(A.colorSpace),Kt=A.colorSpace===cr||wt===jt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let Rt=T(A.image,!1,l.maxTextureSize);Rt=Ye(A,Rt);const zt=c.convert(A.format,A.colorSpace),ie=c.convert(A.type);let Zt=N(A.internalFormat,zt,ie,A.colorSpace,A.isVideoTexture);ae(mt,A);let Pt;const fe=A.mipmaps,X=A.isVideoTexture!==!0,Ct=kt.__version===void 0||Mt===!0,Ut=dt.dataReady,Xt=F(A,Rt);if(A.isDepthTexture)Zt=D(A.format===Ul,A.type),Ct&&(X?i.texStorage2D(o.TEXTURE_2D,1,Zt,Rt.width,Rt.height):i.texImage2D(o.TEXTURE_2D,0,Zt,Rt.width,Rt.height,0,zt,ie,null));else if(A.isDataTexture)if(fe.length>0){X&&Ct&&i.texStorage2D(o.TEXTURE_2D,Xt,Zt,fe[0].width,fe[0].height);for(let Tt=0,yt=fe.length;Tt<yt;Tt++)Pt=fe[Tt],X?Ut&&i.texSubImage2D(o.TEXTURE_2D,Tt,0,0,Pt.width,Pt.height,zt,ie,Pt.data):i.texImage2D(o.TEXTURE_2D,Tt,Zt,Pt.width,Pt.height,0,zt,ie,Pt.data);A.generateMipmaps=!1}else X?(Ct&&i.texStorage2D(o.TEXTURE_2D,Xt,Zt,Rt.width,Rt.height),Ut&&tt(A,Rt,zt,ie)):i.texImage2D(o.TEXTURE_2D,0,Zt,Rt.width,Rt.height,0,zt,ie,Rt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){X&&Ct&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Xt,Zt,fe[0].width,fe[0].height,Rt.depth);for(let Tt=0,yt=fe.length;Tt<yt;Tt++)if(Pt=fe[Tt],A.format!==Pi)if(zt!==null)if(X){if(Ut)if(A.layerUpdates.size>0){const Wt=Ly(Pt.width,Pt.height,A.format,A.type);for(const ce of A.layerUpdates){const Ve=Pt.data.subarray(ce*Wt/Pt.data.BYTES_PER_ELEMENT,(ce+1)*Wt/Pt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,ce,Pt.width,Pt.height,1,zt,Ve)}A.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,0,Pt.width,Pt.height,Rt.depth,zt,Pt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Tt,Zt,Pt.width,Pt.height,Rt.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?Ut&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,0,Pt.width,Pt.height,Rt.depth,zt,ie,Pt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Tt,Zt,Pt.width,Pt.height,Rt.depth,0,zt,ie,Pt.data)}else{X&&Ct&&i.texStorage2D(o.TEXTURE_2D,Xt,Zt,fe[0].width,fe[0].height);for(let Tt=0,yt=fe.length;Tt<yt;Tt++)Pt=fe[Tt],A.format!==Pi?zt!==null?X?Ut&&i.compressedTexSubImage2D(o.TEXTURE_2D,Tt,0,0,Pt.width,Pt.height,zt,Pt.data):i.compressedTexImage2D(o.TEXTURE_2D,Tt,Zt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?Ut&&i.texSubImage2D(o.TEXTURE_2D,Tt,0,0,Pt.width,Pt.height,zt,ie,Pt.data):i.texImage2D(o.TEXTURE_2D,Tt,Zt,Pt.width,Pt.height,0,zt,ie,Pt.data)}else if(A.isDataArrayTexture)if(X){if(Ct&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Xt,Zt,Rt.width,Rt.height,Rt.depth),Ut)if(A.layerUpdates.size>0){const Tt=Ly(Rt.width,Rt.height,A.format,A.type);for(const yt of A.layerUpdates){const Wt=Rt.data.subarray(yt*Tt/Rt.data.BYTES_PER_ELEMENT,(yt+1)*Tt/Rt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,yt,Rt.width,Rt.height,1,zt,ie,Wt)}A.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Rt.width,Rt.height,Rt.depth,zt,ie,Rt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,Zt,Rt.width,Rt.height,Rt.depth,0,zt,ie,Rt.data);else if(A.isData3DTexture)X?(Ct&&i.texStorage3D(o.TEXTURE_3D,Xt,Zt,Rt.width,Rt.height,Rt.depth),Ut&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Rt.width,Rt.height,Rt.depth,zt,ie,Rt.data)):i.texImage3D(o.TEXTURE_3D,0,Zt,Rt.width,Rt.height,Rt.depth,0,zt,ie,Rt.data);else if(A.isFramebufferTexture){if(Ct)if(X)i.texStorage2D(o.TEXTURE_2D,Xt,Zt,Rt.width,Rt.height);else{let Tt=Rt.width,yt=Rt.height;for(let Wt=0;Wt<Xt;Wt++)i.texImage2D(o.TEXTURE_2D,Wt,Zt,Tt,yt,0,zt,ie,null),Tt>>=1,yt>>=1}}else if(fe.length>0){if(X&&Ct){const Tt=je(fe[0]);i.texStorage2D(o.TEXTURE_2D,Xt,Zt,Tt.width,Tt.height)}for(let Tt=0,yt=fe.length;Tt<yt;Tt++)Pt=fe[Tt],X?Ut&&i.texSubImage2D(o.TEXTURE_2D,Tt,0,0,zt,ie,Pt):i.texImage2D(o.TEXTURE_2D,Tt,Zt,zt,ie,Pt);A.generateMipmaps=!1}else if(X){if(Ct){const Tt=je(Rt);i.texStorage2D(o.TEXTURE_2D,Xt,Zt,Tt.width,Tt.height)}Ut&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,zt,ie,Rt)}else i.texImage2D(o.TEXTURE_2D,0,Zt,zt,ie,Rt);M(A)&&x(mt),kt.__version=dt.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function Q(U,A,rt){if(A.image.length!==6)return;const mt=Se(U,A),Mt=A.source;i.bindTexture(o.TEXTURE_CUBE_MAP,U.__webglTexture,o.TEXTURE0+rt);const dt=r.get(Mt);if(Mt.version!==dt.__version||mt===!0){i.activeTexture(o.TEXTURE0+rt);const kt=Ue.getPrimaries(Ue.workingColorSpace),wt=A.colorSpace===cr?null:Ue.getPrimaries(A.colorSpace),jt=A.colorSpace===cr||kt===wt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);const Kt=A.isCompressedTexture||A.image[0].isCompressedTexture,Rt=A.image[0]&&A.image[0].isDataTexture,zt=[];for(let yt=0;yt<6;yt++)!Kt&&!Rt?zt[yt]=T(A.image[yt],!0,l.maxCubemapSize):zt[yt]=Rt?A.image[yt].image:A.image[yt],zt[yt]=Ye(A,zt[yt]);const ie=zt[0],Zt=c.convert(A.format,A.colorSpace),Pt=c.convert(A.type),fe=N(A.internalFormat,Zt,Pt,A.colorSpace),X=A.isVideoTexture!==!0,Ct=dt.__version===void 0||mt===!0,Ut=Mt.dataReady;let Xt=F(A,ie);ae(o.TEXTURE_CUBE_MAP,A);let Tt;if(Kt){X&&Ct&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Xt,fe,ie.width,ie.height);for(let yt=0;yt<6;yt++){Tt=zt[yt].mipmaps;for(let Wt=0;Wt<Tt.length;Wt++){const ce=Tt[Wt];A.format!==Pi?Zt!==null?X?Ut&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Wt,0,0,ce.width,ce.height,Zt,ce.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Wt,fe,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?Ut&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Wt,0,0,ce.width,ce.height,Zt,Pt,ce.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Wt,fe,ce.width,ce.height,0,Zt,Pt,ce.data)}}}else{if(Tt=A.mipmaps,X&&Ct){Tt.length>0&&Xt++;const yt=je(zt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Xt,fe,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(Rt){X?Ut&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,zt[yt].width,zt[yt].height,Zt,Pt,zt[yt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,fe,zt[yt].width,zt[yt].height,0,Zt,Pt,zt[yt].data);for(let Wt=0;Wt<Tt.length;Wt++){const Ve=Tt[Wt].image[yt].image;X?Ut&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Wt+1,0,0,Ve.width,Ve.height,Zt,Pt,Ve.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Wt+1,fe,Ve.width,Ve.height,0,Zt,Pt,Ve.data)}}else{X?Ut&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,Zt,Pt,zt[yt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,fe,Zt,Pt,zt[yt]);for(let Wt=0;Wt<Tt.length;Wt++){const ce=Tt[Wt];X?Ut&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Wt+1,0,0,Zt,Pt,ce.image[yt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Wt+1,fe,Zt,Pt,ce.image[yt])}}}M(A)&&x(o.TEXTURE_CUBE_MAP),dt.__version=Mt.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function _t(U,A,rt,mt,Mt,dt){const kt=c.convert(rt.format,rt.colorSpace),wt=c.convert(rt.type),jt=N(rt.internalFormat,kt,wt,rt.colorSpace),Kt=r.get(A),Rt=r.get(rt);if(Rt.__renderTarget=A,!Kt.__hasExternalTextures){const zt=Math.max(1,A.width>>dt),ie=Math.max(1,A.height>>dt);Mt===o.TEXTURE_3D||Mt===o.TEXTURE_2D_ARRAY?i.texImage3D(Mt,dt,jt,zt,ie,A.depth,0,kt,wt,null):i.texImage2D(Mt,dt,jt,zt,ie,0,kt,wt,null)}i.bindFramebuffer(o.FRAMEBUFFER,U),Ht(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,mt,Mt,Rt.__webglTexture,0,re(A)):(Mt===o.TEXTURE_2D||Mt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,mt,Mt,Rt.__webglTexture,dt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function At(U,A,rt){if(o.bindRenderbuffer(o.RENDERBUFFER,U),A.depthBuffer){const mt=A.depthTexture,Mt=mt&&mt.isDepthTexture?mt.type:null,dt=D(A.stencilBuffer,Mt),kt=A.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,wt=re(A);Ht(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,wt,dt,A.width,A.height):rt?o.renderbufferStorageMultisample(o.RENDERBUFFER,wt,dt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,dt,A.width,A.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,kt,o.RENDERBUFFER,U)}else{const mt=A.textures;for(let Mt=0;Mt<mt.length;Mt++){const dt=mt[Mt],kt=c.convert(dt.format,dt.colorSpace),wt=c.convert(dt.type),jt=N(dt.internalFormat,kt,wt,dt.colorSpace),Kt=re(A);rt&&Ht(A)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Kt,jt,A.width,A.height):Ht(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Kt,jt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,jt,A.width,A.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function xt(U,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,U),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const mt=r.get(A.depthTexture);mt.__renderTarget=A,(!mt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),ht(A.depthTexture,0);const Mt=mt.__webglTexture,dt=re(A);if(A.depthTexture.format===Dl)Ht(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Mt,0,dt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Mt,0);else if(A.depthTexture.format===Ul)Ht(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Mt,0,dt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Mt,0);else throw new Error("Unknown depthTexture format")}function vt(U){const A=r.get(U),rt=U.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==U.depthTexture){const mt=U.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),mt){const Mt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,mt.removeEventListener("dispose",Mt)};mt.addEventListener("dispose",Mt),A.__depthDisposeCallback=Mt}A.__boundDepthTexture=mt}if(U.depthTexture&&!A.__autoAllocateDepthBuffer){if(rt)throw new Error("target.depthTexture not supported in Cube render targets");const mt=U.texture.mipmaps;mt&&mt.length>0?xt(A.__webglFramebuffer[0],U):xt(A.__webglFramebuffer,U)}else if(rt){A.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[mt]),A.__webglDepthbuffer[mt]===void 0)A.__webglDepthbuffer[mt]=o.createRenderbuffer(),At(A.__webglDepthbuffer[mt],U,!1);else{const Mt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,dt=A.__webglDepthbuffer[mt];o.bindRenderbuffer(o.RENDERBUFFER,dt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Mt,o.RENDERBUFFER,dt)}}else{const mt=U.texture.mipmaps;if(mt&&mt.length>0?i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=o.createRenderbuffer(),At(A.__webglDepthbuffer,U,!1);else{const Mt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,dt=A.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,dt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Mt,o.RENDERBUFFER,dt)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Gt(U,A,rt){const mt=r.get(U);A!==void 0&&_t(mt.__webglFramebuffer,U,U.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),rt!==void 0&&vt(U)}function I(U){const A=U.texture,rt=r.get(U),mt=r.get(A);U.addEventListener("dispose",P);const Mt=U.textures,dt=U.isWebGLCubeRenderTarget===!0,kt=Mt.length>1;if(kt||(mt.__webglTexture===void 0&&(mt.__webglTexture=o.createTexture()),mt.__version=A.version,h.memory.textures++),dt){rt.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(A.mipmaps&&A.mipmaps.length>0){rt.__webglFramebuffer[wt]=[];for(let jt=0;jt<A.mipmaps.length;jt++)rt.__webglFramebuffer[wt][jt]=o.createFramebuffer()}else rt.__webglFramebuffer[wt]=o.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){rt.__webglFramebuffer=[];for(let wt=0;wt<A.mipmaps.length;wt++)rt.__webglFramebuffer[wt]=o.createFramebuffer()}else rt.__webglFramebuffer=o.createFramebuffer();if(kt)for(let wt=0,jt=Mt.length;wt<jt;wt++){const Kt=r.get(Mt[wt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=o.createTexture(),h.memory.textures++)}if(U.samples>0&&Ht(U)===!1){rt.__webglMultisampledFramebuffer=o.createFramebuffer(),rt.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,rt.__webglMultisampledFramebuffer);for(let wt=0;wt<Mt.length;wt++){const jt=Mt[wt];rt.__webglColorRenderbuffer[wt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,rt.__webglColorRenderbuffer[wt]);const Kt=c.convert(jt.format,jt.colorSpace),Rt=c.convert(jt.type),zt=N(jt.internalFormat,Kt,Rt,jt.colorSpace,U.isXRRenderTarget===!0),ie=re(U);o.renderbufferStorageMultisample(o.RENDERBUFFER,ie,zt,U.width,U.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+wt,o.RENDERBUFFER,rt.__webglColorRenderbuffer[wt])}o.bindRenderbuffer(o.RENDERBUFFER,null),U.depthBuffer&&(rt.__webglDepthRenderbuffer=o.createRenderbuffer(),At(rt.__webglDepthRenderbuffer,U,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(dt){i.bindTexture(o.TEXTURE_CUBE_MAP,mt.__webglTexture),ae(o.TEXTURE_CUBE_MAP,A);for(let wt=0;wt<6;wt++)if(A.mipmaps&&A.mipmaps.length>0)for(let jt=0;jt<A.mipmaps.length;jt++)_t(rt.__webglFramebuffer[wt][jt],U,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+wt,jt);else _t(rt.__webglFramebuffer[wt],U,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);M(A)&&x(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(kt){for(let wt=0,jt=Mt.length;wt<jt;wt++){const Kt=Mt[wt],Rt=r.get(Kt);let zt=o.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(zt=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(zt,Rt.__webglTexture),ae(zt,Kt),_t(rt.__webglFramebuffer,U,Kt,o.COLOR_ATTACHMENT0+wt,zt,0),M(Kt)&&x(zt)}i.unbindTexture()}else{let wt=o.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(wt=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(wt,mt.__webglTexture),ae(wt,A),A.mipmaps&&A.mipmaps.length>0)for(let jt=0;jt<A.mipmaps.length;jt++)_t(rt.__webglFramebuffer[jt],U,A,o.COLOR_ATTACHMENT0,wt,jt);else _t(rt.__webglFramebuffer,U,A,o.COLOR_ATTACHMENT0,wt,0);M(A)&&x(wt),i.unbindTexture()}U.depthBuffer&&vt(U)}function Ge(U){const A=U.textures;for(let rt=0,mt=A.length;rt<mt;rt++){const Mt=A[rt];if(M(Mt)){const dt=O(U),kt=r.get(Mt).__webglTexture;i.bindTexture(dt,kt),x(dt),i.unbindTexture()}}}const oe=[],Qt=[];function Ot(U){if(U.samples>0){if(Ht(U)===!1){const A=U.textures,rt=U.width,mt=U.height;let Mt=o.COLOR_BUFFER_BIT;const dt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,kt=r.get(U),wt=A.length>1;if(wt)for(let Kt=0;Kt<A.length;Kt++)i.bindFramebuffer(o.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Kt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,kt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Kt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer);const jt=U.texture.mipmaps;jt&&jt.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,kt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Kt=0;Kt<A.length;Kt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(Mt|=o.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(Mt|=o.STENCIL_BUFFER_BIT)),wt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,kt.__webglColorRenderbuffer[Kt]);const Rt=r.get(A[Kt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Rt,0)}o.blitFramebuffer(0,0,rt,mt,0,0,rt,mt,Mt,o.NEAREST),g===!0&&(oe.length=0,Qt.length=0,oe.push(o.COLOR_ATTACHMENT0+Kt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(oe.push(dt),Qt.push(dt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,Qt)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,oe))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),wt)for(let Kt=0;Kt<A.length;Kt++){i.bindFramebuffer(o.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Kt,o.RENDERBUFFER,kt.__webglColorRenderbuffer[Kt]);const Rt=r.get(A[Kt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,kt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Kt,o.TEXTURE_2D,Rt,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&g){const A=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[A])}}}function re(U){return Math.min(l.maxSamples,U.samples)}function Ht(U){const A=r.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function le(U){const A=h.render.frame;v.get(U)!==A&&(v.set(U,A),U.update())}function Ye(U,A){const rt=U.colorSpace,mt=U.format,Mt=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||rt!==vo&&rt!==cr&&(Ue.getTransfer(rt)===ke?(mt!==Pi||Mt!==$i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",rt)),A}function je(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(m.width=U.naturalWidth||U.width,m.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(m.width=U.displayWidth,m.height=U.displayHeight):(m.width=U.width,m.height=U.height),m}this.allocateTextureUnit=ot,this.resetTextureUnits=it,this.setTexture2D=ht,this.setTexture2DArray=q,this.setTexture3D=ft,this.setTextureCube=J,this.rebindTextures=Gt,this.setupRenderTarget=I,this.updateRenderTargetMipmap=Ge,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Ht}function z2(o,e){function i(r,l=cr){let c;const h=Ue.getTransfer(l);if(r===$i)return o.UNSIGNED_BYTE;if(r===gm)return o.UNSIGNED_SHORT_4_4_4_4;if(r===vm)return o.UNSIGNED_SHORT_5_5_5_1;if(r===mx)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===gx)return o.UNSIGNED_INT_10F_11F_11F_REV;if(r===dx)return o.BYTE;if(r===px)return o.SHORT;if(r===Cl)return o.UNSIGNED_SHORT;if(r===mm)return o.INT;if(r===$r)return o.UNSIGNED_INT;if(r===Qi)return o.FLOAT;if(r===zl)return o.HALF_FLOAT;if(r===vx)return o.ALPHA;if(r===_x)return o.RGB;if(r===Pi)return o.RGBA;if(r===Dl)return o.DEPTH_COMPONENT;if(r===Ul)return o.DEPTH_STENCIL;if(r===_m)return o.RED;if(r===ym)return o.RED_INTEGER;if(r===yx)return o.RG;if(r===xm)return o.RG_INTEGER;if(r===Sm)return o.RGBA_INTEGER;if(r===Vc||r===Xc||r===kc||r===qc)if(h===ke)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(r===Vc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Xc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===kc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===qc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(r===Vc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Xc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===kc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===qc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Lp||r===Op||r===zp||r===Pp)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(r===Lp)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Op)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===zp)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Pp)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Ip||r===Bp||r===Fp)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(r===Ip||r===Bp)return h===ke?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(r===Fp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Hp||r===Gp||r===Vp||r===Xp||r===kp||r===qp||r===Yp||r===Wp||r===jp||r===Zp||r===Kp||r===Qp||r===Jp||r===$p)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(r===Hp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Gp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Vp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Xp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===kp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===qp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Yp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Wp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===jp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Zp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Kp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Qp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Jp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===$p)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===tm||r===em||r===nm)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(r===tm)return h===ke?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===em)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===nm)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===im||r===am||r===rm||r===sm)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(r===im)return c.COMPRESSED_RED_RGTC1_EXT;if(r===am)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===rm)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===sm)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===wl?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}const P2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,I2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class B2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const r=new Px(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new ea({vertexShader:P2,fragmentShader:I2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Qn(new Bl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class F2 extends xo{constructor(e,i){super();const r=this;let l=null,c=1,h=null,d="local-floor",g=1,m=null,v=null,p=null,y=null,S=null,E=null;const T=typeof XRWebGLBinding<"u",M=new B2,x={},O=i.getContextAttributes();let N=null,D=null;const F=[],z=[],P=new Jt;let G=null;const w=new Oi;w.viewport=new sn;const C=new Oi;C.viewport=new sn;const V=[w,C],it=new sb;let ot=null,ct=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let Q=F[k];return Q===void 0&&(Q=new ap,F[k]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(k){let Q=F[k];return Q===void 0&&(Q=new ap,F[k]=Q),Q.getGripSpace()},this.getHand=function(k){let Q=F[k];return Q===void 0&&(Q=new ap,F[k]=Q),Q.getHandSpace()};function ht(k){const Q=z.indexOf(k.inputSource);if(Q===-1)return;const _t=F[Q];_t!==void 0&&(_t.update(k.inputSource,k.frame,m||h),_t.dispatchEvent({type:k.type,data:k.inputSource}))}function q(){l.removeEventListener("select",ht),l.removeEventListener("selectstart",ht),l.removeEventListener("selectend",ht),l.removeEventListener("squeeze",ht),l.removeEventListener("squeezestart",ht),l.removeEventListener("squeezeend",ht),l.removeEventListener("end",q),l.removeEventListener("inputsourceschange",ft);for(let k=0;k<F.length;k++){const Q=z[k];Q!==null&&(z[k]=null,F[k].disconnect(Q))}ot=null,ct=null,M.reset();for(const k in x)delete x[k];e.setRenderTarget(N),S=null,y=null,p=null,l=null,D=null,tt.stop(),r.isPresenting=!1,e.setPixelRatio(G),e.setSize(P.width,P.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){c=k,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){d=k,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||h},this.setReferenceSpace=function(k){m=k},this.getBaseLayer=function(){return y!==null?y:S},this.getBinding=function(){return p===null&&T&&(p=new XRWebGLBinding(l,i)),p},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(k){if(l=k,l!==null){if(N=e.getRenderTarget(),l.addEventListener("select",ht),l.addEventListener("selectstart",ht),l.addEventListener("selectend",ht),l.addEventListener("squeeze",ht),l.addEventListener("squeezestart",ht),l.addEventListener("squeezeend",ht),l.addEventListener("end",q),l.addEventListener("inputsourceschange",ft),O.xrCompatible!==!0&&await i.makeXRCompatible(),G=e.getPixelRatio(),e.getSize(P),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,At=null,xt=null;O.depth&&(xt=O.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,_t=O.stencil?Ul:Dl,At=O.stencil?wl:$r);const vt={colorFormat:i.RGBA8,depthFormat:xt,scaleFactor:c};p=this.getBinding(),y=p.createProjectionLayer(vt),l.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),D=new ts(y.textureWidth,y.textureHeight,{format:Pi,type:$i,depthTexture:new zx(y.textureWidth,y.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:O.stencil,colorSpace:e.outputColorSpace,samples:O.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}else{const _t={antialias:O.antialias,alpha:!0,depth:O.depth,stencil:O.stencil,framebufferScaleFactor:c};S=new XRWebGLLayer(l,i,_t),l.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),D=new ts(S.framebufferWidth,S.framebufferHeight,{format:Pi,type:$i,colorSpace:e.outputColorSpace,stencilBuffer:O.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(g),m=null,h=await l.requestReferenceSpace(d),tt.setContext(l),tt.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function ft(k){for(let Q=0;Q<k.removed.length;Q++){const _t=k.removed[Q],At=z.indexOf(_t);At>=0&&(z[At]=null,F[At].disconnect(_t))}for(let Q=0;Q<k.added.length;Q++){const _t=k.added[Q];let At=z.indexOf(_t);if(At===-1){for(let vt=0;vt<F.length;vt++)if(vt>=z.length){z.push(_t),At=vt;break}else if(z[vt]===null){z[vt]=_t,At=vt;break}if(At===-1)break}const xt=F[At];xt&&xt.connect(_t)}}const J=new Y,St=new Y;function Et(k,Q,_t){J.setFromMatrixPosition(Q.matrixWorld),St.setFromMatrixPosition(_t.matrixWorld);const At=J.distanceTo(St),xt=Q.projectionMatrix.elements,vt=_t.projectionMatrix.elements,Gt=xt[14]/(xt[10]-1),I=xt[14]/(xt[10]+1),Ge=(xt[9]+1)/xt[5],oe=(xt[9]-1)/xt[5],Qt=(xt[8]-1)/xt[0],Ot=(vt[8]+1)/vt[0],re=Gt*Qt,Ht=Gt*Ot,le=At/(-Qt+Ot),Ye=le*-Qt;if(Q.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(Ye),k.translateZ(le),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),xt[10]===-1)k.projectionMatrix.copy(Q.projectionMatrix),k.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const je=Gt+le,U=I+le,A=re-Ye,rt=Ht+(At-Ye),mt=Ge*I/U*je,Mt=oe*I/U*je;k.projectionMatrix.makePerspective(A,rt,mt,Mt,je,U),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function Nt(k,Q){Q===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(Q.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(l===null)return;let Q=k.near,_t=k.far;M.texture!==null&&(M.depthNear>0&&(Q=M.depthNear),M.depthFar>0&&(_t=M.depthFar)),it.near=C.near=w.near=Q,it.far=C.far=w.far=_t,(ot!==it.near||ct!==it.far)&&(l.updateRenderState({depthNear:it.near,depthFar:it.far}),ot=it.near,ct=it.far),it.layers.mask=k.layers.mask|6,w.layers.mask=it.layers.mask&3,C.layers.mask=it.layers.mask&5;const At=k.parent,xt=it.cameras;Nt(it,At);for(let vt=0;vt<xt.length;vt++)Nt(xt[vt],At);xt.length===2?Et(it,w,C):it.projectionMatrix.copy(w.projectionMatrix),ae(k,it,At)};function ae(k,Q,_t){_t===null?k.matrix.copy(Q.matrixWorld):(k.matrix.copy(_t.matrixWorld),k.matrix.invert(),k.matrix.multiply(Q.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(Q.projectionMatrix),k.projectionMatrixInverse.copy(Q.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Nl*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return it},this.getFoveation=function(){if(!(y===null&&S===null))return g},this.setFoveation=function(k){g=k,y!==null&&(y.fixedFoveation=k),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=k)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(it)},this.getCameraTexture=function(k){return x[k]};let Se=null;function B(k,Q){if(v=Q.getViewerPose(m||h),E=Q,v!==null){const _t=v.views;S!==null&&(e.setRenderTargetFramebuffer(D,S.framebuffer),e.setRenderTarget(D));let At=!1;_t.length!==it.cameras.length&&(it.cameras.length=0,At=!0);for(let I=0;I<_t.length;I++){const Ge=_t[I];let oe=null;if(S!==null)oe=S.getViewport(Ge);else{const Ot=p.getViewSubImage(y,Ge);oe=Ot.viewport,I===0&&(e.setRenderTargetTextures(D,Ot.colorTexture,Ot.depthStencilTexture),e.setRenderTarget(D))}let Qt=V[I];Qt===void 0&&(Qt=new Oi,Qt.layers.enable(I),Qt.viewport=new sn,V[I]=Qt),Qt.matrix.fromArray(Ge.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(Ge.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(oe.x,oe.y,oe.width,oe.height),I===0&&(it.matrix.copy(Qt.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale)),At===!0&&it.cameras.push(Qt)}const xt=l.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&T){p=r.getBinding();const I=p.getDepthInformation(_t[0]);I&&I.isValid&&I.texture&&M.init(I,l.renderState)}if(xt&&xt.includes("camera-access")&&T){e.state.unbindTexture(),p=r.getBinding();for(let I=0;I<_t.length;I++){const Ge=_t[I].camera;if(Ge){let oe=x[Ge];oe||(oe=new Px,x[Ge]=oe);const Qt=p.getCameraImage(Ge);oe.sourceTexture=Qt}}}}for(let _t=0;_t<F.length;_t++){const At=z[_t],xt=F[_t];At!==null&&xt!==void 0&&xt.update(At,Q,m||h)}Se&&Se(k,Q),Q.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:Q}),E=null}const tt=new Vx;tt.setAnimationLoop(B),this.setAnimationLoop=function(k){Se=k},this.dispose=function(){}}}const qr=new ta,H2=new qe;function G2(o,e){function i(M,x){M.matrixAutoUpdate===!0&&M.updateMatrix(),x.value.copy(M.matrix)}function r(M,x){x.color.getRGB(M.fogColor.value,wx(o)),x.isFog?(M.fogNear.value=x.near,M.fogFar.value=x.far):x.isFogExp2&&(M.fogDensity.value=x.density)}function l(M,x,O,N,D){x.isMeshBasicMaterial||x.isMeshLambertMaterial?c(M,x):x.isMeshToonMaterial?(c(M,x),p(M,x)):x.isMeshPhongMaterial?(c(M,x),v(M,x)):x.isMeshStandardMaterial?(c(M,x),y(M,x),x.isMeshPhysicalMaterial&&S(M,x,D)):x.isMeshMatcapMaterial?(c(M,x),E(M,x)):x.isMeshDepthMaterial?c(M,x):x.isMeshDistanceMaterial?(c(M,x),T(M,x)):x.isMeshNormalMaterial?c(M,x):x.isLineBasicMaterial?(h(M,x),x.isLineDashedMaterial&&d(M,x)):x.isPointsMaterial?g(M,x,O,N):x.isSpriteMaterial?m(M,x):x.isShadowMaterial?(M.color.value.copy(x.color),M.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function c(M,x){M.opacity.value=x.opacity,x.color&&M.diffuse.value.copy(x.color),x.emissive&&M.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(M.map.value=x.map,i(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.bumpMap&&(M.bumpMap.value=x.bumpMap,i(x.bumpMap,M.bumpMapTransform),M.bumpScale.value=x.bumpScale,x.side===Jn&&(M.bumpScale.value*=-1)),x.normalMap&&(M.normalMap.value=x.normalMap,i(x.normalMap,M.normalMapTransform),M.normalScale.value.copy(x.normalScale),x.side===Jn&&M.normalScale.value.negate()),x.displacementMap&&(M.displacementMap.value=x.displacementMap,i(x.displacementMap,M.displacementMapTransform),M.displacementScale.value=x.displacementScale,M.displacementBias.value=x.displacementBias),x.emissiveMap&&(M.emissiveMap.value=x.emissiveMap,i(x.emissiveMap,M.emissiveMapTransform)),x.specularMap&&(M.specularMap.value=x.specularMap,i(x.specularMap,M.specularMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest);const O=e.get(x),N=O.envMap,D=O.envMapRotation;N&&(M.envMap.value=N,qr.copy(D),qr.x*=-1,qr.y*=-1,qr.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(qr.y*=-1,qr.z*=-1),M.envMapRotation.value.setFromMatrix4(H2.makeRotationFromEuler(qr)),M.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=x.reflectivity,M.ior.value=x.ior,M.refractionRatio.value=x.refractionRatio),x.lightMap&&(M.lightMap.value=x.lightMap,M.lightMapIntensity.value=x.lightMapIntensity,i(x.lightMap,M.lightMapTransform)),x.aoMap&&(M.aoMap.value=x.aoMap,M.aoMapIntensity.value=x.aoMapIntensity,i(x.aoMap,M.aoMapTransform))}function h(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,x.map&&(M.map.value=x.map,i(x.map,M.mapTransform))}function d(M,x){M.dashSize.value=x.dashSize,M.totalSize.value=x.dashSize+x.gapSize,M.scale.value=x.scale}function g(M,x,O,N){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.size.value=x.size*O,M.scale.value=N*.5,x.map&&(M.map.value=x.map,i(x.map,M.uvTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function m(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.rotation.value=x.rotation,x.map&&(M.map.value=x.map,i(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function v(M,x){M.specular.value.copy(x.specular),M.shininess.value=Math.max(x.shininess,1e-4)}function p(M,x){x.gradientMap&&(M.gradientMap.value=x.gradientMap)}function y(M,x){M.metalness.value=x.metalness,x.metalnessMap&&(M.metalnessMap.value=x.metalnessMap,i(x.metalnessMap,M.metalnessMapTransform)),M.roughness.value=x.roughness,x.roughnessMap&&(M.roughnessMap.value=x.roughnessMap,i(x.roughnessMap,M.roughnessMapTransform)),x.envMap&&(M.envMapIntensity.value=x.envMapIntensity)}function S(M,x,O){M.ior.value=x.ior,x.sheen>0&&(M.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),M.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(M.sheenColorMap.value=x.sheenColorMap,i(x.sheenColorMap,M.sheenColorMapTransform)),x.sheenRoughnessMap&&(M.sheenRoughnessMap.value=x.sheenRoughnessMap,i(x.sheenRoughnessMap,M.sheenRoughnessMapTransform))),x.clearcoat>0&&(M.clearcoat.value=x.clearcoat,M.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(M.clearcoatMap.value=x.clearcoatMap,i(x.clearcoatMap,M.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,i(x.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(M.clearcoatNormalMap.value=x.clearcoatNormalMap,i(x.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Jn&&M.clearcoatNormalScale.value.negate())),x.dispersion>0&&(M.dispersion.value=x.dispersion),x.iridescence>0&&(M.iridescence.value=x.iridescence,M.iridescenceIOR.value=x.iridescenceIOR,M.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(M.iridescenceMap.value=x.iridescenceMap,i(x.iridescenceMap,M.iridescenceMapTransform)),x.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=x.iridescenceThicknessMap,i(x.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),x.transmission>0&&(M.transmission.value=x.transmission,M.transmissionSamplerMap.value=O.texture,M.transmissionSamplerSize.value.set(O.width,O.height),x.transmissionMap&&(M.transmissionMap.value=x.transmissionMap,i(x.transmissionMap,M.transmissionMapTransform)),M.thickness.value=x.thickness,x.thicknessMap&&(M.thicknessMap.value=x.thicknessMap,i(x.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=x.attenuationDistance,M.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(M.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(M.anisotropyMap.value=x.anisotropyMap,i(x.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=x.specularIntensity,M.specularColor.value.copy(x.specularColor),x.specularColorMap&&(M.specularColorMap.value=x.specularColorMap,i(x.specularColorMap,M.specularColorMapTransform)),x.specularIntensityMap&&(M.specularIntensityMap.value=x.specularIntensityMap,i(x.specularIntensityMap,M.specularIntensityMapTransform))}function E(M,x){x.matcap&&(M.matcap.value=x.matcap)}function T(M,x){const O=e.get(x).light;M.referencePosition.value.setFromMatrixPosition(O.matrixWorld),M.nearDistance.value=O.shadow.camera.near,M.farDistance.value=O.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function V2(o,e,i,r){let l={},c={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function g(O,N){const D=N.program;r.uniformBlockBinding(O,D)}function m(O,N){let D=l[O.id];D===void 0&&(E(O),D=v(O),l[O.id]=D,O.addEventListener("dispose",M));const F=N.program;r.updateUBOMapping(O,F);const z=e.render.frame;c[O.id]!==z&&(y(O),c[O.id]=z)}function v(O){const N=p();O.__bindingPointIndex=N;const D=o.createBuffer(),F=O.__size,z=O.usage;return o.bindBuffer(o.UNIFORM_BUFFER,D),o.bufferData(o.UNIFORM_BUFFER,F,z),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,N,D),D}function p(){for(let O=0;O<d;O++)if(h.indexOf(O)===-1)return h.push(O),O;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(O){const N=l[O.id],D=O.uniforms,F=O.__cache;o.bindBuffer(o.UNIFORM_BUFFER,N);for(let z=0,P=D.length;z<P;z++){const G=Array.isArray(D[z])?D[z]:[D[z]];for(let w=0,C=G.length;w<C;w++){const V=G[w];if(S(V,z,w,F)===!0){const it=V.__offset,ot=Array.isArray(V.value)?V.value:[V.value];let ct=0;for(let ht=0;ht<ot.length;ht++){const q=ot[ht],ft=T(q);typeof q=="number"||typeof q=="boolean"?(V.__data[0]=q,o.bufferSubData(o.UNIFORM_BUFFER,it+ct,V.__data)):q.isMatrix3?(V.__data[0]=q.elements[0],V.__data[1]=q.elements[1],V.__data[2]=q.elements[2],V.__data[3]=0,V.__data[4]=q.elements[3],V.__data[5]=q.elements[4],V.__data[6]=q.elements[5],V.__data[7]=0,V.__data[8]=q.elements[6],V.__data[9]=q.elements[7],V.__data[10]=q.elements[8],V.__data[11]=0):(q.toArray(V.__data,ct),ct+=ft.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,it,V.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function S(O,N,D,F){const z=O.value,P=N+"_"+D;if(F[P]===void 0)return typeof z=="number"||typeof z=="boolean"?F[P]=z:F[P]=z.clone(),!0;{const G=F[P];if(typeof z=="number"||typeof z=="boolean"){if(G!==z)return F[P]=z,!0}else if(G.equals(z)===!1)return G.copy(z),!0}return!1}function E(O){const N=O.uniforms;let D=0;const F=16;for(let P=0,G=N.length;P<G;P++){const w=Array.isArray(N[P])?N[P]:[N[P]];for(let C=0,V=w.length;C<V;C++){const it=w[C],ot=Array.isArray(it.value)?it.value:[it.value];for(let ct=0,ht=ot.length;ct<ht;ct++){const q=ot[ct],ft=T(q),J=D%F,St=J%ft.boundary,Et=J+St;D+=St,Et!==0&&F-Et<ft.storage&&(D+=F-Et),it.__data=new Float32Array(ft.storage/Float32Array.BYTES_PER_ELEMENT),it.__offset=D,D+=ft.storage}}}const z=D%F;return z>0&&(D+=F-z),O.__size=D,O.__cache={},this}function T(O){const N={boundary:0,storage:0};return typeof O=="number"||typeof O=="boolean"?(N.boundary=4,N.storage=4):O.isVector2?(N.boundary=8,N.storage=8):O.isVector3||O.isColor?(N.boundary=16,N.storage=12):O.isVector4?(N.boundary=16,N.storage=16):O.isMatrix3?(N.boundary=48,N.storage=48):O.isMatrix4?(N.boundary=64,N.storage=64):O.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",O),N}function M(O){const N=O.target;N.removeEventListener("dispose",M);const D=h.indexOf(N.__bindingPointIndex);h.splice(D,1),o.deleteBuffer(l[N.id]),delete l[N.id],delete c[N.id]}function x(){for(const O in l)o.deleteBuffer(l[O]);h=[],l={},c={}}return{bind:g,update:m,dispose:x}}class X2{constructor(e={}){const{canvas:i=t1(),context:r=null,depth:l=!0,stencil:c=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:g=!0,preserveDrawingBuffer:m=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let S;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=r.getContextAttributes().alpha}else S=h;const E=new Uint32Array(4),T=new Int32Array(4);let M=null,x=null;const O=[],N=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const D=this;let F=!1;this._outputColorSpace=Ti;let z=0,P=0,G=null,w=-1,C=null;const V=new sn,it=new sn;let ot=null;const ct=new xe(0);let ht=0,q=i.width,ft=i.height,J=1,St=null,Et=null;const Nt=new sn(0,0,q,ft),ae=new sn(0,0,q,ft);let Se=!1;const B=new bm;let tt=!1,k=!1;const Q=new qe,_t=new Y,At=new sn,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let vt=!1;function Gt(){return G===null?J:1}let I=r;function Ge(R,$){return i.getContext(R,$)}try{const R={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:g,preserveDrawingBuffer:m,powerPreference:v,failIfMajorPerformanceCaveat:p};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${pm}`),i.addEventListener("webglcontextlost",Ut,!1),i.addEventListener("webglcontextrestored",Xt,!1),i.addEventListener("webglcontextcreationerror",Tt,!1),I===null){const $="webgl2";if(I=Ge($,R),I===null)throw Ge($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let oe,Qt,Ot,re,Ht,le,Ye,je,U,A,rt,mt,Mt,dt,kt,wt,jt,Kt,Rt,zt,ie,Zt,Pt,fe;function X(){oe=new $R(I),oe.init(),Zt=new z2(I,oe),Qt=new YR(I,oe,e,Zt),Ot=new L2(I,oe),Qt.reversedDepthBuffer&&y&&Ot.buffers.depth.setReversed(!0),re=new nC(I),Ht=new x2,le=new O2(I,oe,Ot,Ht,Qt,Zt,re),Ye=new jR(D),je=new JR(D),U=new lb(I),Pt=new kR(I,U),A=new tC(I,U,re,Pt),rt=new aC(I,A,U,re),Rt=new iC(I,Qt,le),wt=new WR(Ht),mt=new y2(D,Ye,je,oe,Qt,Pt,wt),Mt=new G2(D,Ht),dt=new M2,kt=new C2(oe),Kt=new XR(D,Ye,je,Ot,rt,S,g),jt=new U2(D,rt,Qt),fe=new V2(I,re,Qt,Ot),zt=new qR(I,oe,re),ie=new eC(I,oe,re),re.programs=mt.programs,D.capabilities=Qt,D.extensions=oe,D.properties=Ht,D.renderLists=dt,D.shadowMap=jt,D.state=Ot,D.info=re}X();const Ct=new F2(D,I);this.xr=Ct,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const R=oe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=oe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(R){R!==void 0&&(J=R,this.setSize(q,ft,!1))},this.getSize=function(R){return R.set(q,ft)},this.setSize=function(R,$,lt=!0){if(Ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=R,ft=$,i.width=Math.floor(R*J),i.height=Math.floor($*J),lt===!0&&(i.style.width=R+"px",i.style.height=$+"px"),this.setViewport(0,0,R,$)},this.getDrawingBufferSize=function(R){return R.set(q*J,ft*J).floor()},this.setDrawingBufferSize=function(R,$,lt){q=R,ft=$,J=lt,i.width=Math.floor(R*lt),i.height=Math.floor($*lt),this.setViewport(0,0,R,$)},this.getCurrentViewport=function(R){return R.copy(V)},this.getViewport=function(R){return R.copy(Nt)},this.setViewport=function(R,$,lt,ut){R.isVector4?Nt.set(R.x,R.y,R.z,R.w):Nt.set(R,$,lt,ut),Ot.viewport(V.copy(Nt).multiplyScalar(J).round())},this.getScissor=function(R){return R.copy(ae)},this.setScissor=function(R,$,lt,ut){R.isVector4?ae.set(R.x,R.y,R.z,R.w):ae.set(R,$,lt,ut),Ot.scissor(it.copy(ae).multiplyScalar(J).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(R){Ot.setScissorTest(Se=R)},this.setOpaqueSort=function(R){St=R},this.setTransparentSort=function(R){Et=R},this.getClearColor=function(R){return R.copy(Kt.getClearColor())},this.setClearColor=function(){Kt.setClearColor(...arguments)},this.getClearAlpha=function(){return Kt.getClearAlpha()},this.setClearAlpha=function(){Kt.setClearAlpha(...arguments)},this.clear=function(R=!0,$=!0,lt=!0){let ut=0;if(R){let et=!1;if(G!==null){const bt=G.texture.format;et=bt===Sm||bt===xm||bt===ym}if(et){const bt=G.texture.type,It=bt===$i||bt===$r||bt===Cl||bt===wl||bt===gm||bt===vm,Ft=Kt.getClearColor(),Dt=Kt.getClearAlpha(),qt=Ft.r,ne=Ft.g,te=Ft.b;It?(E[0]=qt,E[1]=ne,E[2]=te,E[3]=Dt,I.clearBufferuiv(I.COLOR,0,E)):(T[0]=qt,T[1]=ne,T[2]=te,T[3]=Dt,I.clearBufferiv(I.COLOR,0,T))}else ut|=I.COLOR_BUFFER_BIT}$&&(ut|=I.DEPTH_BUFFER_BIT),lt&&(ut|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Ut,!1),i.removeEventListener("webglcontextrestored",Xt,!1),i.removeEventListener("webglcontextcreationerror",Tt,!1),Kt.dispose(),dt.dispose(),kt.dispose(),Ht.dispose(),Ye.dispose(),je.dispose(),rt.dispose(),Pt.dispose(),fe.dispose(),mt.dispose(),Ct.dispose(),Ct.removeEventListener("sessionstart",vn),Ct.removeEventListener("sessionend",On),na.stop()};function Ut(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function Xt(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;const R=re.autoReset,$=jt.enabled,lt=jt.autoUpdate,ut=jt.needsUpdate,et=jt.type;X(),re.autoReset=R,jt.enabled=$,jt.autoUpdate=lt,jt.needsUpdate=ut,jt.type=et}function Tt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function yt(R){const $=R.target;$.removeEventListener("dispose",yt),Wt($)}function Wt(R){ce(R),Ht.remove(R)}function ce(R){const $=Ht.get(R).programs;$!==void 0&&($.forEach(function(lt){mt.releaseProgram(lt)}),R.isShaderMaterial&&mt.releaseShaderCache(R))}this.renderBufferDirect=function(R,$,lt,ut,et,bt){$===null&&($=xt);const It=et.isMesh&&et.matrixWorld.determinant()<0,Ft=Gl(R,$,lt,ut,et);Ot.setMaterial(ut,It);let Dt=lt.index,qt=1;if(ut.wireframe===!0){if(Dt=A.getWireframeAttribute(lt),Dt===void 0)return;qt=2}const ne=lt.drawRange,te=lt.attributes.position;let ye=ne.start*qt,ze=(ne.start+ne.count)*qt;bt!==null&&(ye=Math.max(ye,bt.start*qt),ze=Math.min(ze,(bt.start+bt.count)*qt)),Dt!==null?(ye=Math.max(ye,0),ze=Math.min(ze,Dt.count)):te!=null&&(ye=Math.max(ye,0),ze=Math.min(ze,te.count));const Je=ze-ye;if(Je<0||Je===1/0)return;Pt.setup(et,ut,Ft,lt,Dt);let Ne,Ce=zt;if(Dt!==null&&(Ne=U.get(Dt),Ce=ie,Ce.setIndex(Ne)),et.isMesh)ut.wireframe===!0?(Ot.setLineWidth(ut.wireframeLinewidth*Gt()),Ce.setMode(I.LINES)):Ce.setMode(I.TRIANGLES);else if(et.isLine){let ee=ut.linewidth;ee===void 0&&(ee=1),Ot.setLineWidth(ee*Gt()),et.isLineSegments?Ce.setMode(I.LINES):et.isLineLoop?Ce.setMode(I.LINE_LOOP):Ce.setMode(I.LINE_STRIP)}else et.isPoints?Ce.setMode(I.POINTS):et.isSprite&&Ce.setMode(I.TRIANGLES);if(et.isBatchedMesh)if(et._multiDrawInstances!==null)Ol("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ce.renderMultiDrawInstances(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount,et._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))Ce.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{const ee=et._multiDrawStarts,Le=et._multiDrawCounts,ge=et._multiDrawCount,_n=Dt?U.get(Dt).bytesPerElement:1,$n=Ht.get(ut).currentProgram.getUniforms();for(let we=0;we<ge;we++)$n.setValue(I,"_gl_DrawID",we),Ce.render(ee[we]/_n,Le[we])}else if(et.isInstancedMesh)Ce.renderInstances(ye,Je,et.count);else if(lt.isInstancedBufferGeometry){const ee=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,Le=Math.min(lt.instanceCount,ee);Ce.renderInstances(ye,Je,Le)}else Ce.render(ye,Je)};function Ve(R,$,lt){R.transparent===!0&&R.side===Ta&&R.forceSinglePass===!1?(R.side=Jn,R.needsUpdate=!0,di(R,$,lt),R.side=dr,R.needsUpdate=!0,di(R,$,lt),R.side=Ta):di(R,$,lt)}this.compile=function(R,$,lt=null){lt===null&&(lt=R),x=kt.get(lt),x.init($),N.push(x),lt.traverseVisible(function(et){et.isLight&&et.layers.test($.layers)&&(x.pushLight(et),et.castShadow&&x.pushShadow(et))}),R!==lt&&R.traverseVisible(function(et){et.isLight&&et.layers.test($.layers)&&(x.pushLight(et),et.castShadow&&x.pushShadow(et))}),x.setupLights();const ut=new Set;return R.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;const bt=et.material;if(bt)if(Array.isArray(bt))for(let It=0;It<bt.length;It++){const Ft=bt[It];Ve(Ft,lt,et),ut.add(Ft)}else Ve(bt,lt,et),ut.add(bt)}),x=N.pop(),ut},this.compileAsync=function(R,$,lt=null){const ut=this.compile(R,$,lt);return new Promise(et=>{function bt(){if(ut.forEach(function(It){Ht.get(It).currentProgram.isReady()&&ut.delete(It)}),ut.size===0){et(R);return}setTimeout(bt,10)}oe.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Te=null;function tn(R){Te&&Te(R)}function vn(){na.stop()}function On(){na.start()}const na=new Vx;na.setAnimationLoop(tn),typeof self<"u"&&na.setContext(self),this.setAnimationLoop=function(R){Te=R,Ct.setAnimationLoop(R),R===null?na.stop():na.start()},Ct.addEventListener("sessionstart",vn),Ct.addEventListener("sessionend",On),this.render=function(R,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Ct.enabled===!0&&Ct.isPresenting===!0&&(Ct.cameraAutoUpdate===!0&&Ct.updateCamera($),$=Ct.getCamera()),R.isScene===!0&&R.onBeforeRender(D,R,$,G),x=kt.get(R,N.length),x.init($),N.push(x),Q.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),B.setFromProjectionMatrix(Q,Ji,$.reversedDepth),k=this.localClippingEnabled,tt=wt.init(this.clippingPlanes,k),M=dt.get(R,O.length),M.init(),O.push(M),Ct.enabled===!0&&Ct.isPresenting===!0){const bt=D.xr.getDepthSensingMesh();bt!==null&&Mo(bt,$,-1/0,D.sortObjects)}Mo(R,$,0,D.sortObjects),M.finish(),D.sortObjects===!0&&M.sort(St,Et),vt=Ct.enabled===!1||Ct.isPresenting===!1||Ct.hasDepthSensing()===!1,vt&&Kt.addToRenderList(M,R),this.info.render.frame++,tt===!0&&wt.beginShadows();const lt=x.state.shadowsArray;jt.render(lt,R,$),tt===!0&&wt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ut=M.opaque,et=M.transmissive;if(x.setupLights(),$.isArrayCamera){const bt=$.cameras;if(et.length>0)for(let It=0,Ft=bt.length;It<Ft;It++){const Dt=bt[It];gr(ut,et,R,Dt)}vt&&Kt.render(R);for(let It=0,Ft=bt.length;It<Ft;It++){const Dt=bt[It];Hl(M,R,Dt,Dt.viewport)}}else et.length>0&&gr(ut,et,R,$),vt&&Kt.render(R),Hl(M,R,$);G!==null&&P===0&&(le.updateMultisampleRenderTarget(G),le.updateRenderTargetMipmap(G)),R.isScene===!0&&R.onAfterRender(D,R,$),Pt.resetDefaultState(),w=-1,C=null,N.pop(),N.length>0?(x=N[N.length-1],tt===!0&&wt.setGlobalState(D.clippingPlanes,x.state.camera)):x=null,O.pop(),O.length>0?M=O[O.length-1]:M=null};function Mo(R,$,lt,ut){if(R.visible===!1)return;if(R.layers.test($.layers)){if(R.isGroup)lt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update($);else if(R.isLight)x.pushLight(R),R.castShadow&&x.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||B.intersectsSprite(R)){ut&&At.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Q);const It=rt.update(R),Ft=R.material;Ft.visible&&M.push(R,It,Ft,lt,At.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||B.intersectsObject(R))){const It=rt.update(R),Ft=R.material;if(ut&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),At.copy(R.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),At.copy(It.boundingSphere.center)),At.applyMatrix4(R.matrixWorld).applyMatrix4(Q)),Array.isArray(Ft)){const Dt=It.groups;for(let qt=0,ne=Dt.length;qt<ne;qt++){const te=Dt[qt],ye=Ft[te.materialIndex];ye&&ye.visible&&M.push(R,It,ye,lt,At.z,te)}}else Ft.visible&&M.push(R,It,Ft,lt,At.z,null)}}const bt=R.children;for(let It=0,Ft=bt.length;It<Ft;It++)Mo(bt[It],$,lt,ut)}function Hl(R,$,lt,ut){const et=R.opaque,bt=R.transmissive,It=R.transparent;x.setupLightsView(lt),tt===!0&&wt.setGlobalState(D.clippingPlanes,lt),ut&&Ot.viewport(V.copy(ut)),et.length>0&&ia(et,$,lt),bt.length>0&&ia(bt,$,lt),It.length>0&&ia(It,$,lt),Ot.buffers.depth.setTest(!0),Ot.buffers.depth.setMask(!0),Ot.buffers.color.setMask(!0),Ot.setPolygonOffset(!1)}function gr(R,$,lt,ut){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[ut.id]===void 0&&(x.state.transmissionRenderTarget[ut.id]=new ts(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float")?zl:$i,minFilter:Jr,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ue.workingColorSpace}));const bt=x.state.transmissionRenderTarget[ut.id],It=ut.viewport||V;bt.setSize(It.z*D.transmissionResolutionScale,It.w*D.transmissionResolutionScale);const Ft=D.getRenderTarget(),Dt=D.getActiveCubeFace(),qt=D.getActiveMipmapLevel();D.setRenderTarget(bt),D.getClearColor(ct),ht=D.getClearAlpha(),ht<1&&D.setClearColor(16777215,.5),D.clear(),vt&&Kt.render(lt);const ne=D.toneMapping;D.toneMapping=hr;const te=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),x.setupLightsView(ut),tt===!0&&wt.setGlobalState(D.clippingPlanes,ut),ia(R,lt,ut),le.updateMultisampleRenderTarget(bt),le.updateRenderTargetMipmap(bt),oe.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let ze=0,Je=$.length;ze<Je;ze++){const Ne=$[ze],Ce=Ne.object,ee=Ne.geometry,Le=Ne.material,ge=Ne.group;if(Le.side===Ta&&Ce.layers.test(ut.layers)){const _n=Le.side;Le.side=Jn,Le.needsUpdate=!0,vr(Ce,lt,ut,ee,Le,ge),Le.side=_n,Le.needsUpdate=!0,ye=!0}}ye===!0&&(le.updateMultisampleRenderTarget(bt),le.updateRenderTargetMipmap(bt))}D.setRenderTarget(Ft,Dt,qt),D.setClearColor(ct,ht),te!==void 0&&(ut.viewport=te),D.toneMapping=ne}function ia(R,$,lt){const ut=$.isScene===!0?$.overrideMaterial:null;for(let et=0,bt=R.length;et<bt;et++){const It=R[et],Ft=It.object,Dt=It.geometry,qt=It.group;let ne=It.material;ne.allowOverride===!0&&ut!==null&&(ne=ut),Ft.layers.test(lt.layers)&&vr(Ft,$,lt,Dt,ne,qt)}}function vr(R,$,lt,ut,et,bt){R.onBeforeRender(D,$,lt,ut,et,bt),R.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),et.onBeforeRender(D,$,lt,ut,R,bt),et.transparent===!0&&et.side===Ta&&et.forceSinglePass===!1?(et.side=Jn,et.needsUpdate=!0,D.renderBufferDirect(lt,$,ut,et,R,bt),et.side=dr,et.needsUpdate=!0,D.renderBufferDirect(lt,$,ut,et,R,bt),et.side=Ta):D.renderBufferDirect(lt,$,ut,et,R,bt),R.onAfterRender(D,$,lt,ut,et,bt)}function di(R,$,lt){$.isScene!==!0&&($=xt);const ut=Ht.get(R),et=x.state.lights,bt=x.state.shadowsArray,It=et.state.version,Ft=mt.getParameters(R,et.state,bt,$,lt),Dt=mt.getProgramCacheKey(Ft);let qt=ut.programs;ut.environment=R.isMeshStandardMaterial?$.environment:null,ut.fog=$.fog,ut.envMap=(R.isMeshStandardMaterial?je:Ye).get(R.envMap||ut.environment),ut.envMapRotation=ut.environment!==null&&R.envMap===null?$.environmentRotation:R.envMapRotation,qt===void 0&&(R.addEventListener("dispose",yt),qt=new Map,ut.programs=qt);let ne=qt.get(Dt);if(ne!==void 0){if(ut.currentProgram===ne&&ut.lightsStateVersion===It)return Da(R,Ft),ne}else Ft.uniforms=mt.getUniforms(R),R.onBeforeCompile(Ft,D),ne=mt.acquireProgram(Ft,Dt),qt.set(Dt,ne),ut.uniforms=Ft.uniforms;const te=ut.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(te.clippingPlanes=wt.uniform),Da(R,Ft),ut.needsLights=Vl(R),ut.lightsStateVersion=It,ut.needsLights&&(te.ambientLightColor.value=et.state.ambient,te.lightProbe.value=et.state.probe,te.directionalLights.value=et.state.directional,te.directionalLightShadows.value=et.state.directionalShadow,te.spotLights.value=et.state.spot,te.spotLightShadows.value=et.state.spotShadow,te.rectAreaLights.value=et.state.rectArea,te.ltc_1.value=et.state.rectAreaLTC1,te.ltc_2.value=et.state.rectAreaLTC2,te.pointLights.value=et.state.point,te.pointLightShadows.value=et.state.pointShadow,te.hemisphereLights.value=et.state.hemi,te.directionalShadowMap.value=et.state.directionalShadowMap,te.directionalShadowMatrix.value=et.state.directionalShadowMatrix,te.spotShadowMap.value=et.state.spotShadowMap,te.spotLightMatrix.value=et.state.spotLightMatrix,te.spotLightMap.value=et.state.spotLightMap,te.pointShadowMap.value=et.state.pointShadowMap,te.pointShadowMatrix.value=et.state.pointShadowMatrix),ut.currentProgram=ne,ut.uniformsList=null,ne}function _r(R){if(R.uniformsList===null){const $=R.currentProgram.getUniforms();R.uniformsList=Yc.seqWithValue($.seq,R.uniforms)}return R.uniformsList}function Da(R,$){const lt=Ht.get(R);lt.outputColorSpace=$.outputColorSpace,lt.batching=$.batching,lt.batchingColor=$.batchingColor,lt.instancing=$.instancing,lt.instancingColor=$.instancingColor,lt.instancingMorph=$.instancingMorph,lt.skinning=$.skinning,lt.morphTargets=$.morphTargets,lt.morphNormals=$.morphNormals,lt.morphColors=$.morphColors,lt.morphTargetsCount=$.morphTargetsCount,lt.numClippingPlanes=$.numClippingPlanes,lt.numIntersection=$.numClipIntersection,lt.vertexAlphas=$.vertexAlphas,lt.vertexTangents=$.vertexTangents,lt.toneMapping=$.toneMapping}function Gl(R,$,lt,ut,et){$.isScene!==!0&&($=xt),le.resetTextureUnits();const bt=$.fog,It=ut.isMeshStandardMaterial?$.environment:null,Ft=G===null?D.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:vo,Dt=(ut.isMeshStandardMaterial?je:Ye).get(ut.envMap||It),qt=ut.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,ne=!!lt.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),te=!!lt.morphAttributes.position,ye=!!lt.morphAttributes.normal,ze=!!lt.morphAttributes.color;let Je=hr;ut.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Je=D.toneMapping);const Ne=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,Ce=Ne!==void 0?Ne.length:0,ee=Ht.get(ut),Le=x.state.lights;if(tt===!0&&(k===!0||R!==C)){const nn=R===C&&ut.id===w;wt.setState(ut,R,nn)}let ge=!1;ut.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==Le.state.version||ee.outputColorSpace!==Ft||et.isBatchedMesh&&ee.batching===!1||!et.isBatchedMesh&&ee.batching===!0||et.isBatchedMesh&&ee.batchingColor===!0&&et.colorTexture===null||et.isBatchedMesh&&ee.batchingColor===!1&&et.colorTexture!==null||et.isInstancedMesh&&ee.instancing===!1||!et.isInstancedMesh&&ee.instancing===!0||et.isSkinnedMesh&&ee.skinning===!1||!et.isSkinnedMesh&&ee.skinning===!0||et.isInstancedMesh&&ee.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&ee.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&ee.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&ee.instancingMorph===!1&&et.morphTexture!==null||ee.envMap!==Dt||ut.fog===!0&&ee.fog!==bt||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==wt.numPlanes||ee.numIntersection!==wt.numIntersection)||ee.vertexAlphas!==qt||ee.vertexTangents!==ne||ee.morphTargets!==te||ee.morphNormals!==ye||ee.morphColors!==ze||ee.toneMapping!==Je||ee.morphTargetsCount!==Ce)&&(ge=!0):(ge=!0,ee.__version=ut.version);let _n=ee.currentProgram;ge===!0&&(_n=di(ut,$,et));let $n=!1,we=!1,Ua=!1;const Ze=_n.getUniforms(),Fn=ee.uniforms;if(Ot.useProgram(_n.program)&&($n=!0,we=!0,Ua=!0),ut.id!==w&&(w=ut.id,we=!0),$n||C!==R){Ot.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ze.setValue(I,"projectionMatrix",R.projectionMatrix),Ze.setValue(I,"viewMatrix",R.matrixWorldInverse);const zn=Ze.map.cameraPosition;zn!==void 0&&zn.setValue(I,_t.setFromMatrixPosition(R.matrixWorld)),Qt.logarithmicDepthBuffer&&Ze.setValue(I,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&Ze.setValue(I,"isOrthographic",R.isOrthographicCamera===!0),C!==R&&(C=R,we=!0,Ua=!0)}if(et.isSkinnedMesh){Ze.setOptional(I,et,"bindMatrix"),Ze.setOptional(I,et,"bindMatrixInverse");const nn=et.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Ze.setValue(I,"boneTexture",nn.boneTexture,le))}et.isBatchedMesh&&(Ze.setOptional(I,et,"batchingTexture"),Ze.setValue(I,"batchingTexture",et._matricesTexture,le),Ze.setOptional(I,et,"batchingIdTexture"),Ze.setValue(I,"batchingIdTexture",et._indirectTexture,le),Ze.setOptional(I,et,"batchingColorTexture"),et._colorsTexture!==null&&Ze.setValue(I,"batchingColorTexture",et._colorsTexture,le));const cn=lt.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&Rt.update(et,lt,_n),(we||ee.receiveShadow!==et.receiveShadow)&&(ee.receiveShadow=et.receiveShadow,Ze.setValue(I,"receiveShadow",et.receiveShadow)),ut.isMeshGouraudMaterial&&ut.envMap!==null&&(Fn.envMap.value=Dt,Fn.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),ut.isMeshStandardMaterial&&ut.envMap===null&&$.environment!==null&&(Fn.envMapIntensity.value=$.environmentIntensity),we&&(Ze.setValue(I,"toneMappingExposure",D.toneMappingExposure),ee.needsLights&&af(Fn,Ua),bt&&ut.fog===!0&&Mt.refreshFogUniforms(Fn,bt),Mt.refreshMaterialUniforms(Fn,ut,J,ft,x.state.transmissionRenderTarget[R.id]),Yc.upload(I,_r(ee),Fn,le)),ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(Yc.upload(I,_r(ee),Fn,le),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&Ze.setValue(I,"center",et.center),Ze.setValue(I,"modelViewMatrix",et.modelViewMatrix),Ze.setValue(I,"normalMatrix",et.normalMatrix),Ze.setValue(I,"modelMatrix",et.matrixWorld),ut.isShaderMaterial||ut.isRawShaderMaterial){const nn=ut.uniformsGroups;for(let zn=0,is=nn.length;zn<is;zn++){const Ii=nn[zn];fe.update(Ii,_n),fe.bind(Ii,_n)}}return _n}function af(R,$){R.ambientLightColor.needsUpdate=$,R.lightProbe.needsUpdate=$,R.directionalLights.needsUpdate=$,R.directionalLightShadows.needsUpdate=$,R.pointLights.needsUpdate=$,R.pointLightShadows.needsUpdate=$,R.spotLights.needsUpdate=$,R.spotLightShadows.needsUpdate=$,R.rectAreaLights.needsUpdate=$,R.hemisphereLights.needsUpdate=$}function Vl(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(R,$,lt){const ut=Ht.get(R);ut.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ut.__autoAllocateDepthBuffer===!1&&(ut.__useRenderToTexture=!1),Ht.get(R.texture).__webglTexture=$,Ht.get(R.depthTexture).__webglTexture=ut.__autoAllocateDepthBuffer?void 0:lt,ut.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,$){const lt=Ht.get(R);lt.__webglFramebuffer=$,lt.__useDefaultFramebuffer=$===void 0};const Eo=I.createFramebuffer();this.setRenderTarget=function(R,$=0,lt=0){G=R,z=$,P=lt;let ut=!0,et=null,bt=!1,It=!1;if(R){const Dt=Ht.get(R);if(Dt.__useDefaultFramebuffer!==void 0)Ot.bindFramebuffer(I.FRAMEBUFFER,null),ut=!1;else if(Dt.__webglFramebuffer===void 0)le.setupRenderTarget(R);else if(Dt.__hasExternalTextures)le.rebindTextures(R,Ht.get(R.texture).__webglTexture,Ht.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const te=R.depthTexture;if(Dt.__boundDepthTexture!==te){if(te!==null&&Ht.has(te)&&(R.width!==te.image.width||R.height!==te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(R)}}const qt=R.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(It=!0);const ne=Ht.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ne[$])?et=ne[$][lt]:et=ne[$],bt=!0):R.samples>0&&le.useMultisampledRTT(R)===!1?et=Ht.get(R).__webglMultisampledFramebuffer:Array.isArray(ne)?et=ne[lt]:et=ne,V.copy(R.viewport),it.copy(R.scissor),ot=R.scissorTest}else V.copy(Nt).multiplyScalar(J).floor(),it.copy(ae).multiplyScalar(J).floor(),ot=Se;if(lt!==0&&(et=Eo),Ot.bindFramebuffer(I.FRAMEBUFFER,et)&&ut&&Ot.drawBuffers(R,et),Ot.viewport(V),Ot.scissor(it),Ot.setScissorTest(ot),bt){const Dt=Ht.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+$,Dt.__webglTexture,lt)}else if(It){const Dt=$;for(let qt=0;qt<R.textures.length;qt++){const ne=Ht.get(R.textures[qt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+qt,ne.__webglTexture,lt,Dt)}}else if(R!==null&&lt!==0){const Dt=Ht.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Dt.__webglTexture,lt)}w=-1},this.readRenderTargetPixels=function(R,$,lt,ut,et,bt,It,Ft=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Ht.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&It!==void 0&&(Dt=Dt[It]),Dt){Ot.bindFramebuffer(I.FRAMEBUFFER,Dt);try{const qt=R.textures[Ft],ne=qt.format,te=qt.type;if(!Qt.textureFormatReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qt.textureTypeReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=R.width-ut&&lt>=0&&lt<=R.height-et&&(R.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ft),I.readPixels($,lt,ut,et,Zt.convert(ne),Zt.convert(te),bt))}finally{const qt=G!==null?Ht.get(G).__webglFramebuffer:null;Ot.bindFramebuffer(I.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(R,$,lt,ut,et,bt,It,Ft=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Ht.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&It!==void 0&&(Dt=Dt[It]),Dt)if($>=0&&$<=R.width-ut&&lt>=0&&lt<=R.height-et){Ot.bindFramebuffer(I.FRAMEBUFFER,Dt);const qt=R.textures[Ft],ne=qt.format,te=qt.type;if(!Qt.textureFormatReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qt.textureTypeReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ye=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ye),I.bufferData(I.PIXEL_PACK_BUFFER,bt.byteLength,I.STREAM_READ),R.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ft),I.readPixels($,lt,ut,et,Zt.convert(ne),Zt.convert(te),0);const ze=G!==null?Ht.get(G).__webglFramebuffer:null;Ot.bindFramebuffer(I.FRAMEBUFFER,ze);const Je=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await e1(I,Je,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ye),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,bt),I.deleteBuffer(ye),I.deleteSync(Je),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,$=null,lt=0){const ut=Math.pow(2,-lt),et=Math.floor(R.image.width*ut),bt=Math.floor(R.image.height*ut),It=$!==null?$.x:0,Ft=$!==null?$.y:0;le.setTexture2D(R,0),I.copyTexSubImage2D(I.TEXTURE_2D,lt,0,0,It,Ft,et,bt),Ot.unbindTexture()};const yr=I.createFramebuffer(),rf=I.createFramebuffer();this.copyTextureToTexture=function(R,$,lt=null,ut=null,et=0,bt=null){bt===null&&(et!==0?(Ol("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),bt=et,et=0):bt=0);let It,Ft,Dt,qt,ne,te,ye,ze,Je;const Ne=R.isCompressedTexture?R.mipmaps[bt]:R.image;if(lt!==null)It=lt.max.x-lt.min.x,Ft=lt.max.y-lt.min.y,Dt=lt.isBox3?lt.max.z-lt.min.z:1,qt=lt.min.x,ne=lt.min.y,te=lt.isBox3?lt.min.z:0;else{const cn=Math.pow(2,-et);It=Math.floor(Ne.width*cn),Ft=Math.floor(Ne.height*cn),R.isDataArrayTexture?Dt=Ne.depth:R.isData3DTexture?Dt=Math.floor(Ne.depth*cn):Dt=1,qt=0,ne=0,te=0}ut!==null?(ye=ut.x,ze=ut.y,Je=ut.z):(ye=0,ze=0,Je=0);const Ce=Zt.convert($.format),ee=Zt.convert($.type);let Le;$.isData3DTexture?(le.setTexture3D($,0),Le=I.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(le.setTexture2DArray($,0),Le=I.TEXTURE_2D_ARRAY):(le.setTexture2D($,0),Le=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,$.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,$.unpackAlignment);const ge=I.getParameter(I.UNPACK_ROW_LENGTH),_n=I.getParameter(I.UNPACK_IMAGE_HEIGHT),$n=I.getParameter(I.UNPACK_SKIP_PIXELS),we=I.getParameter(I.UNPACK_SKIP_ROWS),Ua=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ne.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ne.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,qt),I.pixelStorei(I.UNPACK_SKIP_ROWS,ne),I.pixelStorei(I.UNPACK_SKIP_IMAGES,te);const Ze=R.isDataArrayTexture||R.isData3DTexture,Fn=$.isDataArrayTexture||$.isData3DTexture;if(R.isDepthTexture){const cn=Ht.get(R),nn=Ht.get($),zn=Ht.get(cn.__renderTarget),is=Ht.get(nn.__renderTarget);Ot.bindFramebuffer(I.READ_FRAMEBUFFER,zn.__webglFramebuffer),Ot.bindFramebuffer(I.DRAW_FRAMEBUFFER,is.__webglFramebuffer);for(let Ii=0;Ii<Dt;Ii++)Ze&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ht.get(R).__webglTexture,et,te+Ii),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ht.get($).__webglTexture,bt,Je+Ii)),I.blitFramebuffer(qt,ne,It,Ft,ye,ze,It,Ft,I.DEPTH_BUFFER_BIT,I.NEAREST);Ot.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(et!==0||R.isRenderTargetTexture||Ht.has(R)){const cn=Ht.get(R),nn=Ht.get($);Ot.bindFramebuffer(I.READ_FRAMEBUFFER,yr),Ot.bindFramebuffer(I.DRAW_FRAMEBUFFER,rf);for(let zn=0;zn<Dt;zn++)Ze?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,cn.__webglTexture,et,te+zn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,cn.__webglTexture,et),Fn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,nn.__webglTexture,bt,Je+zn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,nn.__webglTexture,bt),et!==0?I.blitFramebuffer(qt,ne,It,Ft,ye,ze,It,Ft,I.COLOR_BUFFER_BIT,I.NEAREST):Fn?I.copyTexSubImage3D(Le,bt,ye,ze,Je+zn,qt,ne,It,Ft):I.copyTexSubImage2D(Le,bt,ye,ze,qt,ne,It,Ft);Ot.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Fn?R.isDataTexture||R.isData3DTexture?I.texSubImage3D(Le,bt,ye,ze,Je,It,Ft,Dt,Ce,ee,Ne.data):$.isCompressedArrayTexture?I.compressedTexSubImage3D(Le,bt,ye,ze,Je,It,Ft,Dt,Ce,Ne.data):I.texSubImage3D(Le,bt,ye,ze,Je,It,Ft,Dt,Ce,ee,Ne):R.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,bt,ye,ze,It,Ft,Ce,ee,Ne.data):R.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,bt,ye,ze,Ne.width,Ne.height,Ce,Ne.data):I.texSubImage2D(I.TEXTURE_2D,bt,ye,ze,It,Ft,Ce,ee,Ne);I.pixelStorei(I.UNPACK_ROW_LENGTH,ge),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,_n),I.pixelStorei(I.UNPACK_SKIP_PIXELS,$n),I.pixelStorei(I.UNPACK_SKIP_ROWS,we),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ua),bt===0&&$.generateMipmaps&&I.generateMipmap(Le),Ot.unbindTexture()},this.initRenderTarget=function(R){Ht.get(R).__webglFramebuffer===void 0&&le.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?le.setTextureCube(R,0):R.isData3DTexture?le.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?le.setTexture2DArray(R,0):le.setTexture2D(R,0),Ot.unbindTexture()},this.resetState=function(){z=0,P=0,G=null,Ot.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Ue._getDrawingBufferColorSpace(e),i.unpackColorSpace=Ue._getUnpackColorSpace()}}const hm=Math.PI,Wc=Y,k2=(o,e)=>new Wc().setFromSphericalCoords(1.01,(90-o)*hm/180,e*hm/180),q2="varying vec2 coord;varying vec3 n;void main(){coord=uv+vec2(.25,0.);n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",Y2=`
varying vec2 coord;varying vec3 n;uniform sampler2D atlas;uniform float time,mode;
float hash(vec2 v){return fract(sin(dot(v,vec2(43.1,78.27)))*43758.54);}
float field(vec2 st){
 vec2 p=floor(st),f=fract(st);f=f*f*(3.-2.*f);
 return mix(mix(hash(p),hash(p+vec2(1,0)),f.x),mix(hash(p+vec2(0,1)),hash(p+1.),f.x),f.y);
}
void main(){
 vec3 N=normalize(n);
 float z=max(0.,N.z), rim=1.-z;
 vec3 raw=texture2D(atlas,coord,-.65).rgb;
 float lights=smoothstep(.009,.45,raw.r-raw.b*.45);
 float land=smoothstep(.035,.27,raw.b);
 float sun=clamp(dot(N,normalize(vec3(-.65+.07*sin(time*.23),.83,-.18)))+.14,.0,1.);
 vec2 p=coord*vec2(85.,42.)+vec2(.023*time,.065*sin(time*.17));
 p+=vec2(field(p*.33+time*.008),field(p*.44+8.))*3.;
 float vapor=field(p)*.45+field(p*2.)*.27+field(p*4.)*.17+field(p*12.)*.11;
 float clouds=smoothstep(.46,.8,vapor);
 vec3 silver=vec3(.69,.814,1.);
 vec3 color=vec3(.004,.022,.04)+vec3(.044,.082,.14)*land;
 color+=silver*(.21*sun*land+.082*land)*raw.b*2.7;
 color+=silver*clouds*(.03+.34*sun*sun+.25*rim);
 color+=vec3(1.35,.77,.32)*pow(lights,.47)*(mode==2.?.05:1.);
 color+=silver*(.055+.79*sun)*pow(rim,2.4)+vec3(.35,.59,.93)*pow(rim,6.)*.65;
 float dawn=pow(max(0.,dot(N,normalize(vec3(.75,.72+.055*sin(time*.31),.1)))),8.);
 color+=vec3(1.,.49,.17)*dawn*pow(rim,1.8);
 gl_FragColor=vec4(color,1.);
}`,ax=()=>({yaw:.61,pitch:.37,zoom:1,mode:1,last:-1/0}),jc=[["North Bay, Ontario, Canada",46.3,-79.46],["India",22.5,79],["London",51,0],["Tokyo",35,139],["São Paulo",-23,-46],["Vancouver",49,-123],["Lagos",6,3],["Singapore",1,104],["Sydney",-34,151],["Cape Town",-34,18],["Mexico City",19,-99],["New York",41,-74],["Paris",49,2],["Lima",-12,-77],["Dakar",15,-17],["Los Angeles",34,-118]];async function W2(o,e,i){const r=o.querySelector("canvas"),l=r.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"});if(!l)throw Error("Use static scene");const c=new X2({canvas:r,context:l,alpha:!0,antialias:!0}),h=new A1,d=new Dm(-3,3,1.8,-1.8,.1,30);d.position.z=9;const g=await new ib().loadAsync("/night.webp").catch(tt=>{throw c.dispose(),tt});g.wrapS=Zc;const m={atlas:{value:g},time:{value:0},mode:{value:e.mode}},v=new ba,p=new ba;h.add(p),p.add(v),p.position.y=.12,v.add(new Qn(new Cm(1,112,72),new ea({uniforms:m,vertexShader:q2,fragmentShader:Y2})));function y(tt){const k=document.createElement("canvas");return k.width=k.height=256,tt(k.getContext("2d")),new O1(k)}const S=y(tt=>{const k=tt.createRadialGradient(128,128,0,128,128,128);["#fff","#e7f3ffbf","#cee4ff27","#008cff00"].forEach((Q,_t)=>k.addColorStop([0,.14,.5,1][_t],Q)),tt.fillStyle=k,tt.fillRect(0,0,256,256)});function E(tt,k,Q,_t,At,xt=1){const vt=new yy(new Nx({map:S,transparent:!0,opacity:xt,blending:jr,depthWrite:!1}));return vt.scale.set(k,Q,1),vt.position.set(0,_t,At),tt.add(vt),vt}const T=new Qn(new Bl(2.6,2.6),new ea({uniforms:{time:m.time},transparent:!0,depthWrite:!1,blending:jr,vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float time;varying vec2 p;void main(){float d=length(p)-1.;float sun=clamp(.52+.6*dot(p,vec2(-.65,.8)),.12,1.);float a=(.87*exp(-d*78.)+.33*exp(-d*14.))*sun;float k=pow(max(0.,dot(normalize(p),normalize(vec2(.72,.69+.055*sin(time*.31))))),5.);gl_FragColor=vec4(mix(vec3(.52,.73,1.),vec3(1.,.68,.4),k),a+k*(1.+.1*sin(time*.47))*(1.3*exp(-d*34.)+.42*exp(-d*10.)));}"}));T.position.z=-.01,p.add(T);function M(tt,k,Q){tt.add(new um(new An().setFromPoints(k),new lm({color:13755903,transparent:!0,opacity:Q,blending:jr,depthWrite:!1})))}const x=new ba;p.add(x),x.visible=e.mode===1,x.position.y=.225;const O=(tt,k,Q)=>new Wc(Math.cos(tt)*k,-Math.sin(tt)*Q,Math.sin(tt)*k).applyAxisAngle(new Wc(0,0,1),.28);for(const[tt,k,Q]of[[1.55,.44,.36],[1.54,.45,.12],[1.49,.48,.16],[1.39,.81,.105]])M(x,Array.from({length:257},(_t,At)=>O(At*hm/128,tt,k)),Q);const N=[3.53,.41,1.6].map((tt,k)=>{const Q=new ba;x.add(Q);for(const[_t,At]of[[.28,.28],[.29,.028],[.042,.042]]){const xt=E(Q,_t,At,0,0,.93);xt.material.rotation=k===0?1.14:.52,xt.material.color.set(k===1?16768701:12639743)}return{group:Q,a:tt}}),D=o.querySelectorAll("line"),F=new ba;v.add(F);const z=jc.map(([,tt,k])=>k2(tt,k)),P=Array.from(o.querySelectorAll(".node")),G=[],w=z.flatMap((tt,k)=>z.map((Q,_t)=>({q:Q,j:_t})).filter(({q:Q,j:_t})=>_t>k&&tt.distanceTo(Q)<1.23).map(({q:Q})=>{const _t=new Rm(tt,tt.clone().add(Q).normalize().multiplyScalar(1.11+tt.distanceToSquared(Q)*.28),Q),At=_t.getPoints(40);for(let xt=1;xt<At.length;xt++)G.push(At[xt-1],At[xt]);return _t}));F.add(new L1(new An().setFromPoints(G),new lm({color:13165055,opacity:.26,transparent:!0,blending:jr,depthWrite:!1})));const C=new hi(new Float32Array(w.length*3),3).setUsage(PT),V=new Ox({map:S,transparent:!0,size:14,depthWrite:!1,blending:jr,sizeAttenuation:!1}),it=new Cy(new An().setAttribute("position",C),V);it.frustumCulled=!1,F.add(it);let ot=!0,ct=0,ht=0,q=0,ft=Math.min(devicePixelRatio,innerWidth<720?1.4:1.5),J=0;function St(){const tt=o.clientWidth,k=o.clientHeight;if(!k)return;d.right=1.8*tt/k,d.left=-d.right,x.scale.x=Math.min(1,d.right/2.28),d.updateProjectionMatrix();const Q=ft;V.size=Math.max(9,Math.min(21,k*.031))*Q,c.setDrawingBufferSize(tt,k,Q),e.invalidate?.()}const Et=new ResizeObserver(St);Et.observe(o),St(),v.rotation.y=e.yaw,v.rotation.x=e.pitch,v.rotation.order="XYZ";const Nt=new Wc;function ae(tt){if(ct=requestAnimationFrame(ae),tt-ht<1e3/65)return;const k=Math.min(.06,(tt-ht)/1e3);ht=tt,k>.036&&++J>55&&ft>1&&(ft=1,St()),q+=k;const Q=$T.smoothstep(tt-e.last,3e3,4050);e.yaw+=k*.021*Q;const _t=1-Math.exp(-k*10);v.rotation.x+=(e.pitch-v.rotation.x)*_t,v.rotation.y+=(e.yaw-v.rotation.y)*_t,p.scale.setScalar(p.scale.x+(e.zoom-p.scale.x)*_t),p.position.y=0;const At=Math.min(scrollY/innerHeight,1);if(d.zoom=1.425+.09*At,d.position.x=At*.23,d.updateProjectionMatrix(),p.rotation.z=Math.min(scrollY/innerHeight,.8)*.26,x.visible=e.mode===1,x.rotation.z=.048*Math.sin(q*.5),x.visible)for(const{group:xt,a:vt}of N)xt.position.copy(O(vt+q*.026,1.55,.44));m.time.value=q,m.mode.value=e.mode,F.visible=e.mode===1,F.visible&&(w.forEach((xt,vt)=>{xt.getPoint((q*(.14+vt%4*.026)+vt*.173)%1,Nt),C.setXYZ(vt,Nt.x,Nt.y,Nt.z)}),C.needsUpdate=!0),c.render(h,d),P.forEach((xt,vt)=>{if(vt>1&&!F.visible){xt.hidden=!0;return}if(Nt.copy(z[vt]).applyMatrix4(v.matrixWorld),xt.hidden=Nt.z<.035||vt>1&&e.mode!==1,vt<2&&(D[vt].style.opacity=xt.hidden?"0":"1"),!xt.hidden){if(Nt.project(d),Math.abs(Nt.x)>.985||Math.abs(Nt.y)>.985){xt.hidden=!0,vt<2&&(D[vt].style.opacity="0");return}if(vt<2){const Gt=D[vt];Gt.setAttribute("x1",vt?"85%":"24%"),Gt.setAttribute("y1",vt?"56%":"23%"),Gt.setAttribute("x2",(Nt.x+1)*50+"%"),Gt.setAttribute("y2",(1-Nt.y)*50+"%")}xt.style.left=(Nt.x+1)*50+"%",xt.style.top=(1-Nt.y)*50+"%"}})}const Se=new IntersectionObserver(([tt])=>{ot=tt.isIntersecting,B()});function B(){cancelAnimationFrame(ct),ct=0,ot&&!document.hidden&&(ct=requestAnimationFrame(ae))}return e.invalidate=()=>{!ct&&ot&&!document.hidden&&(ct=requestAnimationFrame(ae))},Se.observe(o),document.addEventListener("visibilitychange",B),B(),i(!0),()=>{cancelAnimationFrame(ct),e.invalidate=void 0,Et.disconnect(),Se.disconnect(),document.removeEventListener("visibilitychange",B),h.traverse(tt=>{(tt instanceof Qn||tt instanceof um||tt instanceof Cy||tt instanceof yy)&&(tt.geometry.dispose(),tt.material.dispose())}),[g,S,c].forEach(tt=>tt.dispose())}}function j2(){return j.jsxs("svg",{className:"india-flag","aria-hidden":"true",viewBox:"0 0 90 60",children:[j.jsx("path",{fill:"#ff9933",d:"M0 0h90v20H0z"}),j.jsx("path",{fill:"#fff",d:"M0 20h90v20H0z"}),j.jsx("path",{fill:"#138808",d:"M0 40h90v20H0z"}),j.jsxs("g",{transform:"translate(45 30)",fill:"#000080",children:[j.jsx("circle",{r:"8.85",fill:"none",stroke:"#000080",strokeWidth:"1.1"}),j.jsx("circle",{r:"1.65"}),Array.from({length:24},(o,e)=>j.jsx("path",{transform:`rotate(${15*e})`,d:"M0 -8.7 L.35 -3.2 L.14 -1 H-.14 L-.35 -3.2 Z"},e))]})]})}function Z2({poster:o}){const e=un.useRef(null),i=un.useRef(ax()),r=i.current,[l,c]=un.useState(!1),[h,d]=un.useState(!1),g=un.useRef(new Map).current;un.useEffect(()=>{let E,T=!1;const M=e.current.querySelector("canvas");function x(){E?.(),E=void 0,c(!1),d(!0)}return M.addEventListener("webglcontextlost",x),W2(e.current,r,c).then(O=>T?O():E=O).catch(()=>d(!0)),()=>{T=!0,M.removeEventListener("webglcontextlost",x),E?.()}},[]);function m(){r.last=performance.now(),r.invalidate?.()}function v(E){m(),r.zoom=Math.min(1.32,Math.max(.73,r.zoom+E))}function p(E,T){m(),r.yaw+=E,r.pitch=Math.min(1.4,Math.max(-1.4,r.pitch+T))}function y(E){if(m(),E>=0){const[,T,M]=jc[E];r.yaw+=Math.atan2(Math.sin(-M*Math.PI/180-r.yaw),Math.cos(-M*Math.PI/180-r.yaw)),r.pitch=T*Math.PI/180}}function S(){let[E,T]=Array.from(g.values());return Math.hypot(E[0]-T[0],E[1]-T[1])}return j.jsxs("div",{className:"stage original-earth",children:[j.jsx("img",{alt:"","data-poster":o,loading:"lazy"}),j.jsxs("div",{className:"space "+(l?"ready":""),ref:e,children:[j.jsx("canvas",{"aria-hidden":!0}),h&&j.jsx("img",{src:o,className:"earth-backup",alt:"Earth at night"}),j.jsxs("svg",{className:"leaders","aria-hidden":!0,children:[j.jsx("line",{}),j.jsx("line",{})]}),jc.slice(0,2).map(([E],T)=>j.jsxs("button",{className:"location glass loc"+T,onClick:()=>y(T),"aria-label":"Focus "+E,children:[T?j.jsx(j2,{}):j.jsx("i",{"aria-hidden":!0,children:"🍁"}),j.jsxs("span",{children:[T?"India":"North Bay, ON",!T&&j.jsx("small",{children:"Canada"})]})]},E)),l&&j.jsx("div",{className:"drag",role:"group","aria-label":"Rotate globe with arrows, zoom with plus or minus",tabIndex:0,onKeyDown:E=>{let T=E.key;T==="Escape"&&y(-1),T.startsWith("Arrow")&&(E.preventDefault(),p(T==="ArrowLeft"?-.25:T==="ArrowRight"?.25:0,T==="ArrowUp"?-.18:T==="ArrowDown"?.18:0)),(T==="+"||T==="=")&&v(.12),T==="-"&&v(-.12)},onPointerDown:E=>{E.currentTarget.setPointerCapture(E.pointerId),g.set(E.pointerId,[E.clientX,E.clientY]),m(),r.last=1/0},onPointerMove:E=>{let T=g.get(E.pointerId);if(!T)return;let M=g.size>1?S():0;g.set(E.pointerId,[E.clientX,E.clientY]),M?v((S()-M)*.006):p((E.clientX-T[0])*.012,(E.clientY-T[1])*.012),r.last=1/0},onLostPointerCapture:E=>{g.delete(E.pointerId),m(),g.size&&(r.last=1/0)}}),jc.map(([E],T)=>j.jsx("button",{hidden:!0,tabIndex:-1,className:"node "+(T<2?"pin":""),"aria-label":E,"data-label":E,title:E,onClick:()=>y(T)},E)),j.jsx("div",{className:"toolbar controls",role:"group","aria-label":"Globe controls",children:l&&j.jsxs(j.Fragment,{children:[j.jsx("button",{"aria-label":"Zoom out",onClick:()=>v(-.15),children:j.jsx(sx,{})}),j.jsx("button",{"aria-label":"Zoom in",onClick:()=>v(.15),children:j.jsx(ox,{})}),j.jsx("button",{"aria-label":"Reset Earth",onClick:()=>{Object.assign(r,ax()),r.invalidate?.()},children:j.jsx(lx,{})})]})})]})]})}const Wx=["/0.webp","/1.webp","/2.webp","/3.webp","/4.webp","/5.webp"];function Fl({i:o,children:e}){return j.jsxs("div",{className:"stage",children:[j.jsx("img",{loading:"lazy",alt:"","data-poster":Wx[o]}),e]})}function K2(){return j.jsxs("section",{id:"journey",children:[j.jsx("span",{"aria-hidden":"true",className:"floor"}),j.jsxs("div",{className:"copy",children:[j.jsx("h2",{children:"From India to Canada."}),j.jsxs("ul",{children:[j.jsx("li",{children:j.jsx("b",{children:"2019 — Moved from India to Canada."})}),j.jsxs("li",{children:[j.jsx("b",{children:"Canadore College"}),"Computer Systems Networking Technician Diploma"]}),j.jsxs("li",{children:[j.jsx("b",{children:"Nipissing University"}),"BSc Honours Specialization in Computer Science studies"]})]})]}),j.jsx(Fl,{i:1})]})}const Q2=["CPU","RAM","Cooling","GPU","Storage"],J2=["The processor fetches and executes instructions.","RAM holds the data and code in active use.","Fans move air across heat sinks to carry heat away.","The GPU processes many operations in parallel to render graphics.","An M.2 SSD keeps files in flash memory when power is off."];function $2(){const[o,e]=un.useState(-1);return j.jsxs("section",{id:"work",children:[j.jsx("span",{className:"floor","aria-hidden":"true"}),j.jsxs("div",{className:"copy",children:[j.jsx("h2",{children:"Hands-on technology."}),j.jsx("div",{className:"dash"}),j.jsxs("p",{children:[j.jsx("b",{children:"Former IT Technician"}),j.jsx("br",{}),"North Bay Computer Services Inc."]}),j.jsxs("p",{children:[j.jsx("b",{children:"User Support Representative"}),j.jsx("br",{}),"Sto & Go Mini Storage"]}),j.jsx("small",{children:"Hardware diagnostics, repairs, troubleshooting, networking and technical support."})]}),j.jsx(Fl,{i:2,children:j.jsxs("div",{className:"parts",children:[j.jsx("div",{className:"toolbar",children:Q2.map((i,r)=>j.jsx("button",{"aria-pressed":o===r,onClick:()=>{Ca.part=o===r?-1:r,e(Ca.part),yo()},children:i},i))}),j.jsx("output",{children:J2[o]})]})})]})}function tw(){const[o,e]=un.useState(3),[i,r]=un.useState(!1),l=un.useRef(0);function c(h,d=!1){clearTimeout(l.current),e(h),r(d),Ca.count=h,Ca.failed=d?h-1:-1,yo(),d&&(l.current=window.setTimeout(()=>c(h),2200))}return j.jsxs("section",{id:"lab",children:[j.jsxs("div",{className:"copy",children:[j.jsx("span",{className:"eyebrow",children:"Academic projects · Simulations"}),j.jsx("h2",{children:"Engineering lab."}),j.jsx("h3",{children:"Kubernetes reconciliation"}),j.jsx("p",{children:"What happens when a node fails? Choose a replica count, take a node offline and watch the controller restore the missing replica."})]}),j.jsx(Fl,{i:3,children:j.jsxs("div",{className:"cluster",children:[j.jsxs("div",{className:"toolbar",children:[j.jsx("span",{children:"Scale"}),j.jsx("button",{disabled:o<=1||i,"aria-label":"Decrease replicas",onClick:()=>c(o-1),children:j.jsx(sx,{})}),j.jsx("strong",{children:o}),j.jsx("button",{disabled:o>=5||i,"aria-label":"Increase replicas",onClick:()=>c(o+1),children:j.jsx(ox,{})}),j.jsxs("button",{disabled:i,onClick:()=>c(o,!0),children:[j.jsx(jE,{})," Fail node"]}),j.jsx("button",{"aria-label":"Reset cluster",onClick:()=>c(3),children:j.jsx(lx,{})})]}),j.jsxs("output",{children:[o-Number(i)," of ",o," running ·"," ",i?"Replacing failed replica…":"Desired state reached"]})]})})]})}function ew(){const[o,e]=un.useState("cafe"),[i,r]=un.useState(""),l=JSON.stringify({from:"alvitt",text:o}),c=new TextEncoder().encode(l),h=new Uint8Array(4+c.length),d=new DataView(h.buffer);d.setUint32(0,c.length,!1),h.set(c,4);const g=[...h.slice(0,4)].map(p=>p.toString(16).padStart(2,"0")).join(" "),m=i.startsWith("Sending")||i.startsWith("Received");function v(){Ca.sent=performance.now(),yo(),r("Sending "+h.length+" bytes…"),setTimeout(()=>{const p=d.getUint32(0,!1);r("Received "+p+" payload bytes"),setTimeout(()=>{const y=JSON.parse(new TextDecoder().decode(h.subarray(4,4+p)));r("Decoded · "+y.from+" says “"+y.text+"”")},820)},950)}return j.jsxs("section",{id:"packet",children:[j.jsxs("div",{className:"copy",children:[j.jsx("span",{className:"eyebrow",children:"Academic simulation"}),j.jsx("h3",{children:"Distributed systems."}),j.jsx("p",{children:"Try sending “cafe” and then “café”. The four-byte prefix tells the receiver how many UTF-8 bytes to read. One accent changes that count."}),j.jsxs("label",{children:["Message",j.jsx("input",{disabled:m,value:o,onChange:p=>{r(""),e(p.target.value)},maxLength:16})]})]}),j.jsxs(Fl,{i:4,children:[j.jsxs("div",{className:"frame",children:[j.jsxs("span",{children:["4-byte prefix",j.jsx("br",{}),"(big-endian)",j.jsx("code",{children:g})]}),j.jsxs("span",{children:["JSON · ",c.length," bytes",j.jsx("code",{children:l})]})]}),j.jsxs("div",{className:"send",children:[j.jsxs("button",{onClick:v,disabled:m||!o.trim(),children:[j.jsx(WE,{}),"Send packet"]}),j.jsx("output",{children:i})]})]})]})}function nw(){const[o,e]=un.useState(-1);function i(r){Ca.item=r,Ca.turn=r===0?.78:r===2?-.33:.33,e(r),yo()}return j.jsxs("section",{id:"life",children:[j.jsx("span",{className:"floor","aria-hidden":"true"}),j.jsxs("div",{className:"copy",children:[j.jsx("h2",{children:"Beyond technology."}),j.jsx("div",{className:"dash"}),j.jsx("p",{children:"I play soccer, enjoy music and movies, and I’m exploring boxing."}),j.jsx("output",{children:["Soccer","Boxing","Music","Movies"][o]})]}),j.jsx(Fl,{i:5,children:["Soccer","Boxing","Music","Movies"].map((r,l)=>j.jsx("button",{className:"object controls item"+l,"aria-label":r,"aria-pressed":o===l,onPointerEnter:c=>{c.pointerType==="mouse"&&i(l)},onPointerLeave:c=>{c.pointerType==="mouse"&&i(-1)},onFocus:()=>i(l),onBlur:()=>i(-1),onClick:()=>i(l)},r))})]})}function iw(){const o=un.useRef(null);return j.jsxs(j.Fragment,{children:[j.jsxs("header",{children:[j.jsx("a",{href:"#top","aria-label":"Alvitt Jijo, home",className:"logo",children:"AJ"}),j.jsxs("nav",{"aria-label":"Main",children:[j.jsx("a",{href:"#journey",children:"Journey"}),j.jsx("a",{href:"#work",children:"Work"}),j.jsx("a",{href:"#lab",children:"Lab"}),j.jsx("a",{href:"#contact",children:"Contact"})]}),j.jsxs("button",{"aria-haspopup":"dialog",className:"quick-link",onClick:()=>o.current?.showModal(),children:["Quick View ",j.jsx(Pd,{"aria-hidden":!0})]}),j.jsx("div",{className:"progress","aria-hidden":"true"})]}),j.jsx("dialog",{ref:o,"aria-labelledby":"quick-title",onClick:e=>{e.target===o.current&&o.current.close()},children:j.jsxs("article",{children:[j.jsx("button",{onClick:()=>o.current?.close(),children:"Close ×"}),j.jsx("span",{className:"eyebrow",children:"Quick View"}),j.jsx("h2",{id:"quick-title",children:"Alvitt Jijo"}),j.jsx("p",{children:"I learn by taking systems apart and testing what happens next. Here are two experiments you can run in your browser."}),j.jsxs("nav",{"aria-label":"Interactive experiments",onClick:()=>o.current?.close(),children:[j.jsxs("a",{href:"#lab",children:[j.jsxs("span",{children:[j.jsx("b",{children:"Kubernetes reconciliation"}),j.jsx("small",{children:"Fail a node and watch the controller restore a replica."})]}),j.jsx(Pd,{"aria-hidden":!0})]}),j.jsxs("a",{href:"#packet",children:[j.jsxs("span",{children:[j.jsx("b",{children:"Message framing"}),j.jsx("small",{children:"Send a message and see how the receiver knows where it ends."})]}),j.jsx(Pd,{"aria-hidden":!0})]})]}),j.jsx("h3",{children:"Education"}),j.jsx("p",{children:"Canadore College — Computer Systems Networking Technician Diploma"}),j.jsx("p",{children:"Nipissing University — BSc Honours Specialization in Computer Science studies"}),j.jsx("h3",{children:"Experience"}),j.jsx("p",{children:"Former IT Technician — North Bay Computer Services Inc."}),j.jsx("p",{children:"User Support Representative — Sto & Go Mini Storage"})]})})]})}const xp=[["Networking","Networking and infrastructure","My networking diploma and IT support work taught me to trace a connection from the physical cable to the service at the other end."],["Cybersecurity","Cybersecurity","I’m learning how sign-in logs and network activity can help distinguish a routine access problem from a security incident."],["Cloud","Cloud computing","I’m exploring how replica placement affects availability when a server or a whole cloud zone goes offline."],["OT security","Operational technology security","I’m interested in how teams monitor industrial networks while keeping physical processes running safely."],["Neural networks","Artificial neural networks","In my computer science studies, I’ve explored how neural networks learn patterns from training examples."],["Databases","Databases","My academic work includes database management. I’m interested in how a schema and its constraints keep related records consistent."]];function aw(){const[o,e]=un.useState(0);function i(r){Ca.topic=r,e(r),yo()}return j.jsxs("section",{id:"explore",children:[j.jsxs("div",{className:"copy",children:[j.jsx("span",{className:"eyebrow",children:"Studies and interests"}),j.jsx("h2",{children:"Always exploring."}),j.jsxs("div",{"aria-live":"polite",children:[j.jsx("h3",{children:xp[o][1]}),j.jsx("p",{children:xp[o][2]})]})]}),j.jsx("div",{className:"stage sky",role:"group","aria-label":"Areas of interest",children:xp.map(([r],l)=>j.jsx("button",{className:"topic","aria-pressed":o===l,onMouseEnter:()=>i(l),onFocus:()=>i(l),onClick:()=>i(l),children:r},r))})]})}function rw(){return un.useEffect(()=>{const o=document.querySelector("canvas");function e(){document.body.classList.add("flat"),document.querySelectorAll("[data-poster]").forEach(l=>l.src=l.dataset.poster)}o.addEventListener("webglcontextlost",e);let i,r=!0;return UE(()=>import("./gallery-BEIlMzmX.js"),[]).then(l=>{r&&(i=l.start(o))}).catch(l=>{console.error(l),e()}),()=>{r=!1,i?.(),o.removeEventListener("webglcontextlost",e)}},[]),j.jsxs(j.Fragment,{children:[j.jsx("canvas",{"aria-hidden":"true"}),j.jsxs("main",{children:[j.jsx("div",{className:"notice",children:"3D is unavailable. Showing still views with interactive simulations."}),j.jsx(iw,{}),j.jsxs("section",{id:"top",children:[j.jsxs("div",{className:"copy",children:[j.jsx("span",{className:"eyebrow",children:"A World Within a Signal."}),j.jsxs("h1",{children:["Alvitt",j.jsx("br",{}),"Jijo"]}),j.jsx("div",{className:"dash"}),j.jsx("b",{children:"Computer Systems & IT Professional"}),j.jsx("br",{}),"North Bay, Ontario, Canada",j.jsxs("div",{className:"hero-links",children:[j.jsx("a",{className:"start",href:"#lab",children:"Try the lab ↓"}),j.jsx("a",{className:"start",href:"#journey",children:"My journey ↓"})]})]}),j.jsx(Z2,{poster:Wx[0]}),j.jsx("small",{className:"sim",children:"Simulated network routes"})]}),j.jsx(K2,{}),j.jsx($2,{}),j.jsx(tw,{}),j.jsx(ew,{}),j.jsx(aw,{}),j.jsx(nw,{}),j.jsxs("footer",{id:"contact",children:[j.jsxs("h2",{children:["Always curious.",j.jsx("br",{}),"Always learning."]}),j.jsxs("nav",{children:[j.jsxs("a",{target:"_blank",rel:"noopener noreferrer",href:"https://ca.linkedin.com/in/alvitt-jijo-454435190",children:[j.jsx(YE,{}),"LinkedIn"]}),j.jsxs("a",{target:"_blank",rel:"noopener noreferrer",href:"https://www.instagram.com/dslayer_007/",children:[j.jsx(qE,{}),"Instagram"]})]}),j.jsx("a",{className:"logo",id:"end",href:"#top","aria-label":"Back to top",children:"AJ"})]})]})]})}GE.createRoot(document.getElementById("root")).render(j.jsx(rw,{}));export{jr as A,Il as B,O1 as C,Ta as D,Dp as E,on as F,ba as G,cw as H,ow as I,L1 as L,Q1 as M,co as N,Dm as O,Iy as P,Zc as R,Ti as S,Hx as T,Y as V,X2 as W,An as a,hi as b,yy as c,Nx as d,xe as e,qe as f,$T as g,P1 as h,Ax as i,Cy as j,Ox as k,lm as l,Qn as m,uw as n,Ix as o,Cm as p,lw as q,Fx as r,A1 as s,fw as t,ea as u,sw as v,Ln as w,Ca as x};
